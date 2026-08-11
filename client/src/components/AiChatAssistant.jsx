import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, AlertTriangle, BookOpen, User, CheckCircle } from 'lucide-react';
import { fetchJson } from '../api/client';

/**
 * Renders formatted text with bold, bullets, and headings cleanly
 */
function renderFormattedMessage(text) {
  if (!text) return null;

  // Split lines
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 leading-relaxed">
      {lines.map((line, idx) => {
        if (!line.trim()) return <div key={idx} className="h-1" />;

        // Header ###
        if (line.startsWith('### ')) {
          return (
            <h4 key={idx} className="text-xs font-bold text-sky-400 border-b border-slate-800 pb-1 mt-1">
              {line.replace('### ', '')}
            </h4>
          );
        }

        // Emergency banner inside text
        if (line.includes('CRITICAL MEDICAL EMERGENCY ALERT')) {
          return (
            <div key={idx} className="p-2.5 bg-rose-950/90 border border-rose-500/50 rounded-xl text-rose-200 font-bold text-[11px] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 animate-pulse" />
              <span>{line.replace(/[*🚨]/g, '')}</span>
            </div>
          );
        }

        // Bullet point • or -
        const isBullet = line.trim().startsWith('•') || line.trim().startsWith('- ');
        const cleanLine = isBullet ? line.trim().replace(/^[•\-]\s*/, '') : line;

        // Parse bold text **bold**
        const parts = cleanLine.split(/(\*\*.*?\*\*)/g);
        const parsedContent = parts.map((part, pIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={pIdx} className="font-semibold text-slate-100">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return part;
        });

        if (isBullet) {
          return (
            <div key={idx} className="flex items-start gap-1.5 pl-1">
              <span className="text-sky-400 font-bold">•</span>
              <span className="text-slate-300">{parsedContent}</span>
            </div>
          );
        }

        return <p key={idx} className="text-slate-300">{parsedContent}</p>;
      })}
    </div>
  );
}

export default function AiChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputQuery, setInputQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Hello! I am your **AI Medical Test & Research Assistant**.\n\nAsk me anything about laboratory tests, reference intervals, specimen requirements, fasting rules, or interpret lab values.',
      citations: [],
      isEmergency: false
    }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (queryText) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim()) return;

    const userMsg = { sender: 'user', text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setLoading(true);

    try {
      const res = await fetchJson('/ai/chat', {
        method: 'POST',
        body: JSON.stringify({ query: textToSend })
      });

      const aiData = res.data || {};
      const aiMsg = {
        sender: 'ai',
        text: aiData.answer || 'No response generated.',
        citations: aiData.citations || aiData.sources || [],
        isEmergency: aiData.isEmergency || aiData.emergencyTriggered || false,
        aiEngine: aiData.aiEngine || 'Medical RAG Engine'
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `Error connecting to AI service: ${err.message}. Please try again.`,
          citations: [],
          isEmergency: false
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const sampleQuestions = [
    'What is the difference between CBC and CMP?',
    'Why is TSH high while Free T4 is normal?',
    'What fasting rules apply to a Lipid Profile?',
    'How do lab reference intervals differ by age?'
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-3 rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 text-slate-950 font-bold text-xs shadow-2xl shadow-sky-500/30 flex items-center gap-2 hover:scale-105 transition-all cursor-pointer"
        >
          <Bot className="w-5 h-5 text-slate-950" />
          <span>AI Research Assistant</span>
          <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping"></span>
        </button>
      )}

      {/* Chat Drawer Window */}
      {isOpen && (
        <div className="w-[90vw] sm:w-[440px] h-[580px] glass-panel rounded-3xl border border-slate-700/80 shadow-2xl flex flex-col overflow-hidden bg-slate-950/95 backdrop-blur-xl">
          {/* Header */}
          <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-500/30 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                  AI Medical Assistant <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                </h3>
                <p className="text-[10px] text-slate-400">Grounded in CDC, WHO & NIH MedlinePlus</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs scrollbar-thin">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-6 h-6 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] p-3 rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-sky-500 text-slate-950 font-medium rounded-tr-none'
                      : msg.isEmergency
                      ? 'bg-rose-950/90 border border-rose-500/60 text-rose-200 rounded-tl-none'
                      : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                  }`}
                >
                  {renderFormattedMessage(msg.text)}

                  {/* Engine Tag & Citations Box */}
                  {msg.sender === 'ai' && (
                    <div className="mt-2.5 pt-2 border-t border-slate-800/80 space-y-1.5 text-[10px]">
                      {msg.aiEngine && (
                        <span className="inline-block font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                          Engine: {msg.aiEngine}
                        </span>
                      )}

                      {msg.citations && msg.citations.length > 0 && (
                        <div className="space-y-1 text-slate-400">
                          <strong className="text-sky-400 font-semibold block flex items-center gap-1">
                            <BookOpen className="w-3 h-3 text-sky-400" /> Grounded Source Citations:
                          </strong>
                          {msg.citations.map((c, cIdx) => (
                            <a
                              key={cIdx}
                              href={c.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block truncate text-slate-300 hover:text-sky-400 transition-colors"
                            >
                              • {c.title} ({c.organization})
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex gap-2.5 items-center text-xs text-slate-400">
                <Bot className="w-4 h-4 animate-bounce text-sky-400" />
                <span>Searching verified medical knowledge base...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Sample Prompts */}
          {messages.length === 1 && (
            <div className="px-4 py-2 border-t border-slate-800/60 bg-slate-950/60 space-y-1.5">
              <span className="text-[10px] font-semibold text-slate-400">Suggested Questions:</span>
              <div className="flex flex-wrap gap-1.5">
                {sampleQuestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(q)}
                    className="text-[10px] bg-slate-900 hover:bg-slate-800 text-sky-300 px-2.5 py-1 rounded-lg border border-slate-800 text-left truncate max-w-full cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask medical test question..."
              className="flex-1 bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500"
            />
            <button
              type="submit"
              disabled={loading || !inputQuery.trim()}
              className="p-2.5 bg-sky-500 hover:bg-sky-400 disabled:opacity-40 text-slate-950 rounded-xl font-bold shadow-md transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
