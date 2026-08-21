import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { PDFParse } from 'pdf-parse';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import OpenAI from 'openai';
import path from 'path';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'placeholder-key',
});

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json({ success: false, error: 'No file provided' }, { status: 400 });
    }

    if (file.type !== 'application/pdf') {
      return NextResponse.json({ success: false, error: 'Only PDF files are supported' }, { status: 400 });
    }

    // Convert the File to a Buffer for pdf-parse
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Configure pdf-parse worker using an absolute path
    const workerPath = path.resolve('node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs');
    PDFParse.setWorker(workerPath);

    // Parse the PDF text
    const parser = new PDFParse({ data: buffer });
    const pdfData = await parser.getText();
    const text = pdfData.text;

    if (!text || text.trim() === '') {
      return NextResponse.json({ success: false, error: 'Could not extract text from PDF' }, { status: 400 });
    }

    // Split text into chunks
    const textSplitter = new RecursiveCharacterTextSplitter({
      chunkSize: 1000,
      chunkOverlap: 200,
    });
    
    const chunks = await textSplitter.createDocuments([text]);
    
    // Process chunks in batches to avoid overwhelming the OpenAI API
    const batchSize = 10;
    let insertedCount = 0;

    for (let i = 0; i < chunks.length; i += batchSize) {
      const batch = chunks.slice(i, i + batchSize);
      
      // Get embeddings for this batch
      const embeddingResponse = await openai.embeddings.create({
        model: 'text-embedding-3-small',
        input: batch.map(chunk => chunk.pageContent),
      });

      // Prepare records for Supabase insertion
      const records = batch.map((chunk, index) => ({
        document_name: file.name,
        content: chunk.pageContent,
        embedding: embeddingResponse.data[index].embedding,
      }));

      // Insert into Supabase
      const { error } = await supabase.from('document_chunks').insert(records);
      
      if (error) {
        console.error('Supabase insertion error:', error);
        throw error;
      }
      
      insertedCount += records.length;
    }

    return NextResponse.json({ 
      success: true, 
      message: `Successfully processed ${file.name} into ${insertedCount} chunks and stored embeddings.` 
    });
    
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
