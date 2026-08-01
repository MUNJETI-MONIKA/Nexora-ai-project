import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, DigitalTwin } from '../../types/twin';
import { Bot, Send, Sparkles, User, RefreshCw, Zap, ArrowRight, CornerDownLeft } from 'lucide-react';

interface CopilotViewProps {
  activeTwin: DigitalTwin;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
}

export const CopilotView: React.FC<CopilotViewProps> = ({
  activeTwin,
  messages,
  onSendMessage,
  isLoading
}) => {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    `How do we accelerate ${activeTwin.name} from $${(activeTwin.arr/1000000).toFixed(2)}M ARR to $5M ARR?`,
    `Analyze our $${(activeTwin.monthlyBurn/1000).toFixed(0)}k/mo burn rate and ${activeTwin.runwayMonths} months runway.`,
    `What is our strongest pitch narrative for Series A VCs?`,
    `Should we increase pricing by 25% or focus purely on customer acquisition?`
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText);
    setInputText('');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 p-4">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 p-0.5 text-white">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              AI CHIEF STRATEGY OFFICER & BOARD CO-PILOT
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-bold">
                GEMINI 3.6 FLASH
              </span>
            </h3>
            <p className="text-xs text-slate-600 font-medium">Contextually aware of {activeTwin.name} financials & unit economics</p>
          </div>
        </div>

        <div className="text-right font-mono text-xs hidden sm:block">
          <span className="text-slate-500 font-medium">Runway Context: </span>
          <span className="font-bold text-blue-700">{activeTwin.runwayMonths} mo</span>
        </div>
      </div>

      {/* Quick Prompts Bar */}
      <div className="border-b border-slate-100 bg-slate-50/40 p-3 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max">
          <span className="text-[10px] font-mono font-bold text-blue-700 uppercase flex items-center gap-1 shrink-0">
            <Sparkles className="h-3 w-3" />
            QUICK STRATEGY PROMPTS:
          </span>
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => onSendMessage(prompt)}
              className="text-[11px] font-medium text-slate-700 bg-white hover:bg-slate-100 hover:text-slate-900 px-3 py-1 rounded-xl border border-slate-200 transition-all shrink-0 shadow-xs cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 max-w-3xl ${
              msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
            }`}
          >
            <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
              msg.sender === 'user' 
                ? 'bg-blue-600 text-white' 
                : 'bg-indigo-600 text-white'
            }`}>
              {msg.sender === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
            </div>

            <div className={`rounded-2xl p-4 text-xs leading-relaxed ${
              msg.sender === 'user'
                ? 'bg-blue-600 text-white rounded-tr-none'
                : 'bg-slate-50 text-slate-800 border border-slate-200 rounded-tl-none'
            }`}>
              <div className={`flex items-center justify-between gap-4 font-mono text-[10px] mb-1 ${
                msg.sender === 'user' ? 'text-blue-100' : 'text-slate-500'
              }`}>
                <span>{msg.sender === 'user' ? 'YOU (FOUNDER)' : `AI TWIN STRATEGIST (${activeTwin.name})`}</span>
                <span>{msg.timestamp}</span>
              </div>
              
              <div className="whitespace-pre-wrap">{msg.text}</div>

              {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                <div className="mt-3 pt-3 border-t border-slate-200 space-y-1.5">
                  <span className="text-[10px] font-mono font-bold text-blue-700 block uppercase">SUGGESTED NEXT ACTIONS:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {msg.suggestedActions.map((act, i) => (
                      <button
                        key={i}
                        onClick={() => onSendMessage(act)}
                        className="text-[10px] font-mono font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-lg border border-blue-200 flex items-center gap-1 cursor-pointer"
                      >
                        {act} <ArrowRight className="h-3 w-3" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-blue-700 font-mono font-bold p-3 bg-blue-50 rounded-2xl w-max border border-blue-200">
            <RefreshCw className="h-4 w-4 animate-spin text-blue-600" />
            AI Digital Twin Strategy Engine analyzing financials...
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <div className="border-t border-slate-100 bg-slate-50/80 p-3">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={`Ask AI Strategy Advisor about ${activeTwin.name}...`}
            className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none font-medium"
          />
          <button
            type="submit"
            disabled={isLoading || !inputText.trim()}
            className="flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-xs font-bold text-white hover:bg-blue-700 transition-all disabled:opacity-40 cursor-pointer shadow-xs"
          >
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">SEND</span>
          </button>
        </form>
      </div>

    </div>
  );
};
