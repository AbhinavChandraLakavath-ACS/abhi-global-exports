'use client';

import React, { useState, useRef, useEffect } from 'react';
import { chillies } from '@/data/chillies';
import { X, Send, Bot, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
  actionLink?: { label: string; url: string };
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'ai',
      text: 'Welcome to ABHI GLOBAL EXPORTS (ipmchillies.com). I am your Chilli Export Concierge. Ask me about our 11 varieties, SHU/ASTA specs, zero-payment 1kg quality sample bookings, Incoterms (FOB/CIF/CNF/DDP), or container capacities!',
      time: 'Now',
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef(0);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, isTyping]);

  const getAIResponse = (input: string): { text: string; actionLink?: { label: string; url: string } } => {
    const text = input.toLowerCase().trim();

    // Check specific variety match from chillies.ts
    const matchedChilli = chillies.find(
      (c) =>
        text.includes(c.name.toLowerCase()) ||
        text.includes(c.id.toLowerCase()) ||
        text.includes(c.slug.replace('-', ' '))
    );

    if (matchedChilli) {
      return {
        text: `**${matchedChilli.name} (${matchedChilli.origin})**\n\n• **Heat:** ${matchedChilli.heat} (${matchedChilli.shu} SHU)\n• **Color Value:** ${matchedChilli.asta} ASTA\n• **MOQ:** ${matchedChilli.moq} | **20ft / 40ft:** ${matchedChilli.containerCapacity.fcl20} / ${matchedChilli.containerCapacity.fcl40}\n• **Available Forms:** ${matchedChilli.availableForms.join(', ').toUpperCase()}\n\n**Why Buyers Choose It:**\n${matchedChilli.advantages.map((a) => `• ${a}`).join('\n')}`,
        actionLink: {
          label: `Request Quote for ${matchedChilli.name}`,
          url: `/?quote=${matchedChilli.id}#rfq-section`,
        },
      };
    }

    if (
      text.includes('sample') ||
      text.includes('1kg') ||
      text.includes('1 kg') ||
      text.includes('test kit') ||
      text.includes('quality')
    ) {
      return {
        text: '**Zero-Payment 1kg Quality Evaluation Sample Booking:**\n\nBook a 1.0 kg vacuum-sealed quality sample kit for any of our 11 varieties with **zero upfront online payment**.\n\n• **Included:** 1 kg sealed lot + Official HPLC/ASTA Lab COA + DHL/FedEx air dispatch from Hyderabad (HYD).\n• **Process:** Submit your shipping address on any product page; our Export Director Lalu Lakavath (+91 9866353270) calls and confirms dispatch directly.',
        actionLink: { label: 'Book 1kg Sample on Product Page', url: '/products/teja-s17#sample-purchase-section' },
      };
    }

    if (
      text.includes('price') ||
      text.includes('quote') ||
      text.includes('rate') ||
      text.includes('container') ||
      text.includes('fob') ||
      text.includes('cif') ||
      text.includes('incoterm') ||
      text.includes('mt')
    ) {
      return {
        text: '**Bulk Container Pricing & Incoterms (FOB / CIF / CNF / DDP):**\n\n• **20ft FCL:** 9–14 MT (Whole Pods) or 16–19 MT (Powder/Flakes)\n• **40ft FCL:** 18–24 MT (Whole Pods) or 25–27 MT (Powder/Flakes)\n• **No Online Payment:** Submit your multi-variety RFQ in under 30 seconds and receive a signed Proforma Summary PDF after confirmation.\n\nTypical reference baselines range from ~$3,150/MT (334/Sannam S4) to ~$4,450/MT (Byadgi) and ~$6,400/MT (Organic Bird Eye).',
        actionLink: { label: 'Jump to Bulk Quote Form', url: '/#rfq-section' },
      };
    }

    if (
      text.includes('port') ||
      text.includes('telangana') ||
      text.includes('shipping') ||
      text.includes('transit') ||
      text.includes('hyderabad') ||
      text.includes('chennai')
    ) {
      return {
        text: '**Origin & Global Sea/Air Routes:**\n\n• **HQ & Sourcing:** Abhinav Spices Kothagudem, Telangana (sourcing from Guntur, Warangal, Byadgi & Mizoram)\n• **Air Freight:** Hyderabad Int. Airport (HYD)\n• **Ocean Gateway Ports:** Chennai & Krishnapatnam\n• **Transit:** Dubai 7–10d | Singapore 5–7d | Rotterdam 22–25d | New York/NJ 26–30d',
        actionLink: { label: 'Open Interactive Trade Map', url: '/export-destinations' },
      };
    }

    if (
      text.includes('iso') ||
      text.includes('haccp') ||
      text.includes('apeda') ||
      text.includes('fda') ||
      text.includes('halal') ||
      text.includes('kosher') ||
      text.includes('steam') ||
      text.includes('eto') ||
      text.includes('sortex')
    ) {
      return {
        text: '**Compliance & Non-ETO Processing:**\n\n• **Sterilization:** Continuous HTST Steam Sterilization (0.00 mg/kg ETO residue, EU compliant)\n• **Optical Sorting:** Buhler Sortex CCD separation (99%+ purity)\n• **Accreditations:** ISO 22000:2018, HACCP, APEDA, Spices Board RCMC, FSSAI, Halal, Kosher & US FDA.',
        actionLink: { label: 'Download Certificates & COAs', url: '/certifications' },
      };
    }

    if (text.includes('contact') || text.includes('phone') || text.includes('email') || text.includes('who')) {
      return {
        text: '**ABHI GLOBAL EXPORTS Direct Desk:**\n\n• **Director:** Lalu Lakavath (Abhinav IPM Spices)\n• **Call / WhatsApp:** +91 9866353270\n• **Email:** Abhinav.spices@ipmchillies.com\n• **HQ:** Abhinav Spices Kothagudem, Telangana, India',
        actionLink: { label: 'Submit Instant Booking', url: '/#rfq-section' },
      };
    }

    return {
      text: `We supply 11 export-grade Indian red chillies (Teja S17, Byadgi, Sannam S4, 341, 334, Guntur Sannam, Kashmiri, Mundu, Warangal Tomato, Bird Eye, and Wrinkle S12) in Whole, Stemless, Powder, Crushed, Flakes & Seeds.\n\nTell me which variety, SHU/ASTA target, or destination port you need!`,
      actionLink: { label: 'Jump to Quote Form', url: '/#rfq-section' },
    };
  };

  const handleSendMessage = (e?: React.FormEvent, customText?: string) => {
    if (e) e.preventDefault();
    const textToSend = customText || query;
    if (!textToSend.trim()) return;

    msgCounterRef.current += 1;
    const userMsg: ChatMessage = {
      id: `user-${msgCounterRef.current}`,
      sender: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setQuery('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getAIResponse(textToSend);
      msgCounterRef.current += 1;
      const aiMsg: ChatMessage = {
        id: `ai-${msgCounterRef.current}`,
        sender: 'ai',
        text: response.text,
        actionLink: response.actionLink,
        time: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 300);
  };

  const quickQuestions = [
    'Teja S17 specs & advantages',
    'Byadgi ASTA color',
    'How to book 1kg sample?',
    'FOB/CIF transit from Telangana',
    'Non-ETO HTST & ISO certs',
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 left-6 z-50 bg-brand-primary text-white p-3.5 rounded-full shadow-2xl hover:bg-brand-secondary hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center border border-white/15"
        aria-label="Toggle AI Chilli Export Concierge"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <div className="relative">
            <Bot className="h-6 w-6" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-accent"></span>
            </span>
          </div>
        )}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 left-4 right-4 sm:right-auto sm:left-6 z-50 sm:w-[410px] bg-white dark:bg-brand-surface border border-gray-200 dark:border-white/10 shadow-2xl rounded-3xl overflow-hidden flex flex-col h-[500px]">
          {/* Header */}
          <div className="bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-primary p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
                <Sparkles className="h-5 w-5 text-brand-accent" />
              </div>
              <div>
                <h4 className="font-black text-sm tracking-wide flex items-center gap-1.5">
                  CHILLI EXPORT CONCIERGE
                </h4>
                <span className="text-[10px] text-amber-200 font-bold uppercase tracking-widest block">
                  ABHI GLOBAL EXPORTS • ipmchillies.com
                </span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white p-1" aria-label="Close Concierge">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto no-scrollbar space-y-3 bg-brand-bg/50 dark:bg-brand-dark/40">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-2.5 items-start ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                {msg.sender === 'ai' && (
                  <div className="bg-brand-primary text-white p-1.5 rounded-xl shrink-0 mt-1">
                    <Bot className="h-4 w-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-brand-primary text-white rounded-tr-none font-medium shadow-sm'
                      : 'bg-white dark:bg-brand-surface border border-gray-100 dark:border-white/10 text-brand-text dark:text-white rounded-tl-none shadow-sm space-y-2'
                  }`}
                >
                  <div className="whitespace-pre-line">{msg.text}</div>

                  {msg.actionLink && (
                    <div className="pt-2 border-t border-gray-100 dark:border-white/10">
                      <Link
                        href={msg.actionLink.url}
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center gap-1.5 bg-brand-primary text-white text-[11px] font-extrabold px-3 py-1.5 rounded-xl hover:bg-brand-secondary transition-all"
                      >
                        <span>{msg.actionLink.label}</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  )}

                  <span
                    className={`text-[9px] font-bold block text-right mt-1 ${
                      msg.sender === 'user' ? 'text-white/70' : 'text-gray-400'
                    }`}
                  >
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 items-center text-xs text-gray-400 italic">
                <Bot className="h-3.5 w-3.5 text-brand-primary animate-bounce" />
                <span>Checking 2026 chilli specs...</span>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Quick Chips */}
          <div className="p-2 border-t border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-brand-surface/80 overflow-x-auto whitespace-nowrap no-scrollbar flex gap-1.5">
            {quickQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleSendMessage(undefined, q)}
                className="bg-white dark:bg-brand-dark border border-gray-200 dark:border-white/10 px-3 py-1 rounded-full text-[10px] font-bold text-brand-text/80 dark:text-white/80 hover:border-brand-primary hover:text-brand-primary transition-all shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-gray-100 dark:border-white/10 flex gap-2 bg-white dark:bg-brand-surface">
            <input
              type="text"
              placeholder="Ask about Teja S17, Byadgi, samples, FOB/CIF..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-brand-bg dark:bg-brand-dark px-3.5 py-2.5 border border-gray-200 dark:border-white/10 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-primary text-brand-text dark:text-white"
            />
            <button
              type="submit"
              className="bg-brand-primary hover:bg-brand-secondary text-white p-2.5 rounded-xl flex items-center justify-center transition-all shrink-0"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
