'use client';

import { useState, useEffect, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Paperclip } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function ProjectChat({ projectId, userId }: { projectId: string, userId: string }) {
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const supabase = createClient();

  useEffect(() => {
    // Fetch initial messages
    const fetchMessages = async () => {
      const { data } = await supabase
        .from('messages')
        .select('*, profiles(display_name, avatar_url)')
        .eq('project_id', projectId)
        .order('created_at', { ascending: true });
      if (data) setMessages(data);
    };

    fetchMessages();

    // Subscribe to new messages
    const channel = supabase
      .channel(`project-chat-${projectId}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `project_id=eq.${projectId}`
      }, async (payload) => {
        const { data: profile } = await supabase
          .from('profiles')
          .select('display_name, avatar_url')
          .eq('id', payload.new.sender_id)
          .single();

        const messageWithProfile = { ...payload.new, profiles: profile };
        setMessages((prev) => [...prev, messageWithProfile]);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [projectId, supabase]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const messageToPulse = {
      project_id: projectId,
      sender_id: userId,
      content: newMessage,
    };

    const { error } = await supabase.from('messages').insert(messageToPulse);
    if (error) {
      console.error(error);
    } else {
      setNewMessage('');
    }
  };

  return (
    <div className="flex flex-col h-[600px] border rounded-2xl bg-card overflow-hidden">
      <div className="p-4 border-b bg-secondary/10">
        <h3 className="font-bold">Team Chat</h3>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-8 text-muted-foreground text-sm">
              No messages yet. Start the conversation!
            </div>
          )}
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 ${msg.sender_id === userId ? 'flex-row-reverse' : ''}`}>
              <Avatar className="h-8 w-8 shrink-0">
                <AvatarImage src={msg.profiles?.avatar_url} />
                <AvatarFallback>{msg.profiles?.display_name?.[0] || 'U'}</AvatarFallback>
              </Avatar>
              <div className={`max-w-[70%] space-y-1 ${msg.sender_id === userId ? 'items-end' : ''}`}>
                <div className={`p-3 rounded-2xl text-sm ${
                  msg.sender_id === userId
                    ? 'bg-primary text-white rounded-tr-none'
                    : 'bg-secondary text-foreground rounded-tl-none'
                }`}>
                  {msg.content}
                </div>
                <p className="text-[10px] text-muted-foreground px-1">
                  {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      <form onSubmit={sendMessage} className="p-4 border-t flex gap-2">
        <Button type="button" variant="ghost" size="icon" className="shrink-0">
          <Paperclip className="h-5 w-5" />
        </Button>
        <Input
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="flex-1"
        />
        <Button type="submit" size="icon" className="btn-primary shrink-0">
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
