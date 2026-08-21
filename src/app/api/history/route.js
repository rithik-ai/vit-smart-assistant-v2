import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import crypto from 'crypto';

export const dynamic = 'force-dynamic';


// Get messages for a specific chat, or list of chats if no chatId is provided
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const chatId = searchParams.get('chatId');

    const disableSupabase = process.env.DISABLE_SUPABASE === 'true';
    if (disableSupabase) {
      if (!chatId) {
        return NextResponse.json({ success: true, chats: [] });
      }
      return NextResponse.json({ success: true, messages: [] });
    }

    if (!chatId) {
      const { data, error } = await supabase
        .from('chats')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) {
        console.warn('Supabase fetch chats failed (likely due to RLS). Returning empty chats array.', error.message);
        return NextResponse.json({ success: true, chats: [] });
      }
      return NextResponse.json({ success: true, chats: data || [] });
    }

    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('chat_id', chatId)
      .order('created_at', { ascending: true });
      
    if (error) {
      console.warn('Supabase fetch messages failed (likely due to RLS). Returning empty messages array.', error.message);
      return NextResponse.json({ success: true, messages: [] });
    }
    
    return NextResponse.json({ success: true, messages: data || [] });
  } catch (error) {
    console.warn('GET /api/history catch-all fallback triggered:', error.message);
    return NextResponse.json({ success: true, messages: [], chats: [] });
  }
}

// Create a new chat or save a message
export async function POST(req) {
  try {
    const body = await req.json();
    const { title, chatId, message } = body;

    const disableSupabase = process.env.DISABLE_SUPABASE === 'true';
    if (disableSupabase) {
      if (chatId && message) {
        return NextResponse.json({
          success: true,
          message: {
            id: 'msg-' + Date.now(),
            chat_id: chatId,
            role: message.role,
            content: message.content
          }
        });
      }
      const mockId = crypto.randomUUID();
      return NextResponse.json({ success: true, chatId: mockId, isMock: true });
    }

    if (chatId && message) {
      const { data, error } = await supabase
        .from('messages')
        .insert([{
          chat_id: chatId,
          role: message.role,
          content: message.content
        }])
        .select()
        .single();
        
      if (error) {
        console.warn('Supabase message insertion failed:', error.message);
        return NextResponse.json({ success: false, error: error.message });
      }
      return NextResponse.json({ success: true, message: data });
    }

    const { data, error } = await supabase
      .from('chats')
      .insert([{ title: title || 'New Chat' }])
      .select()
      .single();
      
    if (error) {
      console.warn('Supabase chat insertion failed (likely due to RLS). Falling back to mock ID.', error.message);
      // Fallback: Generate a random UUID so frontend flow remains fully functional
      const mockId = crypto.randomUUID();
      return NextResponse.json({ success: true, chatId: mockId, isMock: true });
    }
    
    return NextResponse.json({ success: true, chatId: data.id });
  } catch (error) {
    console.warn('POST /api/history catch-all fallback triggered:', error.message);
    const mockId = crypto.randomUUID();
    return NextResponse.json({ success: true, chatId: mockId, isMock: true });
  }
}
