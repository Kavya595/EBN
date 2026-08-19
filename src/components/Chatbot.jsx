import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';
import { chatKb } from '../data/content';

const suggestions = ['Pricing?', 'Site visit', 'EMI options', 'Office address'];

function botReply(text) {
  const t = text.toLowerCase();
  const hit = chatKb.find((item) => item.k.some((k) => t.includes(k)));
  return hit
    ? hit.a
    : "That's a great question — our advisory team can give you a precise answer. Would you like to book a call, or ask about pricing, location, EMI or site visits?";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(false);
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const bodyRef = useRef(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const openPanel = () => {
    setOpen((v) => !v);
    if (!opened) {
      setOpened(true);
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        setMessages([{ who: 'bot', text: "Welcome to EBN Infra 👋 I'm here to help with projects, pricing, site visits and more." }]);
      }, 900);
    }
  };

  const send = (text) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { who: 'user', text }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { who: 'bot', text: botReply(text) }]);
    }, 900 + Math.random() * 500);
  };

  return (
    <>
      <motion.button
        onClick={openPanel}
        whileHover={{ scale: 1.07 }}
        aria-label="Open chat"
        className="fixed right-7 bottom-7 z-[950] w-16 h-16 rounded-full bg-red-gradient flex items-center justify-center shadow-[0_18px_36px_-12px_rgba(183,32,46,0.6)]"
      >
        <span className="absolute inset-0 rounded-full border-2 border-red animate-ping-slow" />
        {open ? <X size={24} className="text-white relative z-10" /> : <MessageCircle size={24} className="text-white relative z-10" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-7 bottom-[6.5rem] z-[950] w-[378px] max-w-[90vw] h-[540px] max-h-[75vh] bg-white/92 backdrop-blur-xl rounded-3xl border border-white/60 shadow-lux flex flex-col overflow-hidden"
          >
            <div className="bg-gradient-to-r from-navy to-navy-2 text-white px-5 py-4 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(52,211,153,0.25)]" />
              <div>
                <h4 className="text-white text-[14.5px] font-display leading-tight">EBN Assist</h4>
                <span className="text-[11.5px] text-white/60">Usually replies instantly</span>
              </div>
            </div>

            <div ref={bodyRef} className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[82%] px-4 py-3 rounded-2xl text-[13.5px] leading-relaxed ${
                    m.who === 'bot'
                      ? 'bg-paper text-ink self-start rounded-bl-md'
                      : 'bg-navy text-white self-end rounded-br-md'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {typing && (
                <div className="flex gap-1 px-4 py-3.5 bg-paper rounded-2xl rounded-bl-md self-start w-fit">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="w-1.5 h-1.5 rounded-full bg-slate animate-bounce" style={{ animationDelay: `${d * 0.15}s` }} />
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2 px-4 pb-3">
              {suggestions.map((s) => (
                <button key={s} onClick={() => send(s)} className="text-xs px-3.5 py-2 rounded-full bg-navy text-white hover:bg-red transition-colors">
                  {s}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); send(input); }}
              className="flex items-center gap-2 p-3 border-t border-navy/10"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question…"
                className="flex-1 bg-paper rounded-full px-4 py-2.5 text-[13.5px] focus:outline-none"
              />
              <button type="submit" aria-label="Send" className="w-10 h-10 rounded-full bg-red flex items-center justify-center text-white shrink-0">
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
