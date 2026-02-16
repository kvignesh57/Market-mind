
import React, { useState, useRef, useEffect } from 'react';
import { chatWithData } from '../services/geminiService';
import { Send, User, Bot, Loader2, Sparkles } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! I am MarketMind AI, your dedicated strategic advisor. How can I help you analyze your sales performance or market trends today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      // Simplistic mock context for demo
      const context = "Q3 Revenue: $340k, Customer Count: 2845, Growth: 12.5% QoQ, Segments: VIP Whales, Loyal Mid-Tier, Bargain Hunters.";
      const response = await chatWithData(userMsg, context);
      setMessages(prev => [...prev, { role: 'assistant', content: response || "I couldn't process that request." }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "An error occurred while connecting to my knowledge base." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)] flex flex-col animate-in fade-in duration-500">
      <div className="flex-1 overflow-y-auto px-4 space-y-6 pb-8">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[80%] gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm ${
                msg.role === 'user' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-emerald-400'
              }`}>
                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              <div className={`p-5 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200/50' 
                  : 'bg-white border border-slate-200 text-slate-800 shadow-sm'
              }`}>
                {msg.content}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="flex max-w-[80%] gap-4">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center flex-shrink-0">
                <Bot size={20} className="animate-pulse" />
              </div>
              <div className="p-5 rounded-2xl bg-white border border-slate-200 flex items-center gap-2">
                <Loader2 className="animate-spin text-emerald-600" size={18} />
                <span className="text-sm font-medium text-slate-500">Processing insights...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      <div className="p-4 bg-white border border-slate-200 rounded-3xl shadow-xl mx-4 mb-4">
        <div className="flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything about your business data..."
            className="flex-1 bg-transparent border-none focus:ring-0 outline-none text-sm text-slate-800 px-4"
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="p-3 bg-slate-900 text-emerald-400 rounded-2xl hover:bg-slate-800 disabled:opacity-50 transition-all shadow-lg"
          >
            <Send size={20} />
          </button>
        </div>
        <div className="flex gap-4 mt-3 px-4">
          <button 
            onClick={() => setInput("What's our projected revenue for Q4?")}
            className="text-[10px] uppercase tracking-wider font-bold text-slate-400 flex items-center gap-1 hover:text-emerald-500 transition-colors"
          >
            <Sparkles size={10} /> Revenue Forecast
          </button>
          <button 
            onClick={() => setInput("Suggest a strategy for churn reduction.")}
            className="text-[10px] uppercase tracking-wider font-bold text-slate-400 flex items-center gap-1 hover:text-emerald-500 transition-colors"
          >
            <Sparkles size={10} /> Churn Analysis
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
