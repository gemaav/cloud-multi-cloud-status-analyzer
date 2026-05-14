import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, AlertCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { api } from '@/lib/api-client';
interface Message {
  role: 'user' | 'assistant';
  content: string;
}
export function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! I am your CirsaCloud Health Assistant. Ask me about any service status, like "EC2 status" or "What is the health of Azure SQL?"' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);
  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    try {
      const response = await api<{ message: string }>('/api/chat/query', {
        method: 'POST',
        body: JSON.stringify({ message: text }),
      });
      setMessages(prev => [...prev, { role: 'assistant', content: response.message }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I encountered an error connecting to the health registry." }]);
    } finally {
      setIsTyping(false);
    }
  };
  const quickActions = [
    "AWS EC2 Status",
    "Azure SQL Health",
    "Show Degraded Services",
    "Networking Status"
  ];
  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] max-w-4xl mx-auto w-full">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Consulta AI</h1>
        <p className="text-muted-foreground">Natural language status advisor for CirsaCloud infrastructure.</p>
      </div>
      <Card className="flex-1 flex flex-col border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden shadow-xl">
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md border shadow ${msg.role === 'assistant' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                  {msg.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
                </div>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${msg.role === 'assistant' ? 'bg-muted/50 border border-border' : 'bg-primary text-primary-foreground'}`}>
                  {msg.content}
                </div>
              </motion.div>
            ))}
            {isTyping && (
              <div className="flex gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-md border bg-primary text-primary-foreground">
                  <Bot size={16} />
                </div>
                <div className="bg-muted/50 border border-border rounded-2xl px-4 py-2.5 flex gap-1 items-center">
                  <span className="w-1 h-1 bg-foreground/40 rounded-full animate-bounce" />
                  <span className="w-1 h-1 bg-foreground/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1 h-1 bg-foreground/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>
        <div className="p-4 border-t border-border/50 bg-muted/20">
          <div className="flex flex-wrap gap-2 mb-4">
            {quickActions.map(action => (
              <Button
                key={action}
                variant="outline"
                size="sm"
                className="text-[10px] uppercase font-mono tracking-wider bg-background/50 hover:bg-primary hover:text-primary-foreground transition-all"
                onClick={() => handleSend(action)}
              >
                {action}
              </Button>
            ))}
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="relative flex items-center"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about infrastructure..."
              className="pr-12 bg-background/50"
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-1 h-8 w-8"
              disabled={!input.trim() || isTyping}
            >
              <Send size={16} />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}