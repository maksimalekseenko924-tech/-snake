import { Send, User, Bot, Loader2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { GoogleGenAI } from '@google/genai';
import { cn } from '../lib/utils';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Привіт! Я твій ШІ-помічник EliteStore. Чим я можу тобі сьогодні допомогти?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const model = 'gemini-3-flash-preview';
      
      const chatHistory = messages.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }));

      const response = await ai.models.generateContent({
        model,
        contents: [...chatHistory, { role: 'user', parts: [{ text: userMessage }] }],
        config: {
          systemInstruction: "You are the AI Assistant for EliteStore Professional, a marketplace for virtual pets. Be helpful, professional, and speak in Ukrainian. You help users with pet prices, trading tips, and general questions about the store."
        }
      });

      const aiResponse = response.text || "Вибачте, сталася помилка. Спробуйте ще раз.";
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    } catch (error) {
      console.error('Gemini Error:', error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Вибачте, я зараз недоступний. Будь ласка, спробуйте пізніше або зверніться до підтримки." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] max-w-3xl mx-auto bg-[#0d1117] border border-[#30363d] rounded-3xl overflow-hidden shadow-2xl">
      <div className="p-4 border-b border-[#30363d] bg-[#161b22] flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#7b6ef6]/20 flex items-center justify-center">
          <Bot className="text-[#7b6ef6]" size={24} />
        </div>
        <div>
          <h3 className="font-bold text-white">ШІ Помічник</h3>
          <p className="text-xs text-green-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            В мережі
          </p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-[#30363d] scrollbar-track-transparent">
        <AnimatePresence initial={false}>
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex items-start gap-4 max-w-[85%]",
                message.role === 'user' ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm",
                message.role === 'assistant' ? "bg-[#7b6ef6] text-white" : "bg-[#30363d] text-gray-300"
              )}>
                {message.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
              </div>
              <div className={cn(
                "px-4 py-3 rounded-2xl text-sm leading-relaxed",
                message.role === 'assistant' 
                  ? "bg-[#161b22] text-gray-100 border border-[#30363d] rounded-tl-none" 
                  : "bg-[#7b6ef6] text-white rounded-tr-none"
              )}>
                <div className="prose prose-invert prose-sm max-w-none">
                  <ReactMarkdown>
                    {message.content}
                  </ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-gray-500 text-xs italic">
            <Loader2 className="animate-spin" size={14} />
            ШІ пише відповідь...
          </motion.div>
        )}
      </div>

      <div className="p-4 bg-[#161b22] border-t border-[#30363d]">
        <div className="relative flex items-center gap-2">
          <input
            type="text"
            placeholder="Запитайте будь-що про пети..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-[#0d1117] border border-[#30363d] rounded-2xl py-3 px-5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#7b6ef6] transition-all"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="p-3 bg-[#7b6ef6] text-white rounded-2xl hover:bg-[#6c5ee0] disabled:opacity-50 disabled:hover:bg-[#7b6ef6] transition-all shadow-lg shadow-[#7b6ef6]/20"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
