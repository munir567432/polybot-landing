'use client';

import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    num: '01',
    tag: 'ARBITRAGE INTELLIGENCE',
    title: 'Real-Time Arbitrage Intelligence',
    desc: 'Discover price discrepancies across exchanges instantly and capitalize on arbitrage opportunities.',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z'
  },
  {
    num: '02',
    tag: 'DETECTION ENGINE',
    title: 'Advanced Opportunity Detection Engine',
    desc: 'AI-powered algorithms scan markets 24/7 to identify profitable trading opportunities.',
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
  },
  {
    num: '03',
    tag: 'HIGH-SPEED EXECUTION',
    title: 'Seamless High-Speed Trade Execution',
    desc: 'Execute trades in milliseconds with our optimized infrastructure and direct market access.',
    icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6'
  },
  {
    num: '04',
    tag: 'INSTANT SYNC',
    title: 'Instant Market Synchronization',
    desc: 'Real-time market data synchronized across all platforms for instant decision-making.',
    icon: 'M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4'
  },
  {
    num: '05',
    tag: 'PROFESSIONAL GRADE',
    title: 'Built for Professional-Grade Trading',
    desc: 'Enterprise-level infrastructure built for serious traders who demand reliability and performance.',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
  }
];

const faqs = [
  {
    q: 'What is PolyArb and how does it work?',
    a: 'PolyArb is an arbitrage trading bot that operates directly inside Telegram. It scans Polymarket in real time to detect price discrepancies across markets and executes trades on your behalf — no app switching, no manual execution.'
  },
  {
    q: 'How does PolyArb find arbitrage opportunities?',
    a: 'PolyArb continuously monitors Polymarket for price inefficiencies — situations where the same event is mispriced across outcomes or books. When a profitable spread is detected above your threshold, it alerts you and can auto-execute instantly.'
  },
  {
    q: 'What are the fees?',
    a: 'PolyArb charges a transparent 1% flat fee on successful trades only. You never pay for missed opportunities or failed executions.'
  },
  {
    q: 'Is my wallet safe? Who controls my funds?',
    a: 'You retain full custody. PolyArb uses a non-custodial Safe smart wallet created during onboarding. Your signer keys authorize each trade — PolyArb never holds your funds directly.'
  },
  {
    q: 'How fast are PolyArb trades executed?',
    a: 'Execution is near-instant. Market orders fill immediately at the best available price. Limit orders trigger automatically when the spread reaches your target. Funds settle after on-chain confirmation, typically within seconds on Polygon.'
  },
  {
    q: 'What is the minimum deposit to start?',
    a: 'You can start with as little as $1. PolyArb supports cross-chain deposits from Polygon, Solana, Base, Ethereum, Bitcoin, and BNB — with no gas fees required to trade.'
  },
];

export default function PolyBotLanding() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showMouseGlow, setShowMouseGlow] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const featuresRef = useRef<HTMLElement>(null);
  const page2Ref = useRef<HTMLElement>(null);
  const page3Ref = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      let inFeatures = false;
      if (featuresRef.current) {
        const rect = featuresRef.current.getBoundingClientRect();
        inFeatures = rect.top <= window.innerHeight && rect.bottom >= 0;
      }
      let inLaterSections = false;
      const refsToCheck = [page2Ref, page3Ref, faqRef, ctaRef];
      for (const ref of refsToCheck) {
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect();
          if (rect.top <= window.innerHeight && rect.bottom >= 0) {
            inLaterSections = true;
            break;
          }
        }
      }
      setShowMouseGlow(!inFeatures && !inLaterSections);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const isLast = index === cardRefs.current.length - 1;
        gsap.to(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 120px',
            end: isLast ? 'bottom top' : 'bottom 120px',
            scrub: 1,
            pin: true,
            pinSpacing: false,
            onEnter: () => {
              card.classList.add('animate-subtle-shake');
              setTimeout(() => card.classList.remove('animate-subtle-shake'), 300);
            },
            onUpdate: (self) => {
              const p = self.progress;
              gsap.to(card, {
                scale: 1 - p * 0.1,
                opacity: 1 - p * 0.3,
                filter: `blur(${p * 5}px)`,
                duration: 0.1,
                ease: 'none'
              });
            }
          }
        });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans antialiased overflow-x-hidden">

      {/* Mouse Glow */}
      <div
        className="fixed pointer-events-none z-0 transition-all duration-700 ease-out"
        style={{ left: mousePosition.x, top: mousePosition.y, transform: 'translate(-50%,-50%)', opacity: showMouseGlow ? 1 : 0 }}
      >
        <div className="w-[500px] h-[500px] bg-gradient-to-r from-purple-500/60 via-blue-500/60 to-teal-500/60 rounded-full blur-[100px] opacity-70" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#050505]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <img src="/polybot-logo.png" alt="PolyArb" style={{ width: 126, height: 48 }} />
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold">
            <a href="#features" className="text-gray-300 hover:text-white transition-colors duration-200">Features</a>
            <a href="#how" className="text-gray-300 hover:text-white transition-colors duration-200">How it works</a>
            <a href="#faq" className="text-gray-300 hover:text-white transition-colors duration-200">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://t.me/polyarb" target="_blank" rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-sm hover:bg-white/15 transition-all duration-200">
              <MessageCircle size={16} /><span className="hidden lg:inline">Community</span>
            </a>
            <a href="https://t.me/polyarbtradebot" target="_blank" rel="noopener noreferrer"
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-full text-sm font-medium transition-all duration-200 shadow-lg shadow-blue-600/20">
              Start Trading
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <main className="relative pt-32 pb-20 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            <div className="text-left lg:text-right order-2 lg:order-1">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                News<br />moves<br />markets.
              </h1>
            </div>
            <div className="flex justify-center order-1 lg:order-2">
              <img src="/iphone-mockup.png" alt="PolyArb" className="w-[260px] sm:w-[300px] md:w-[340px] drop-shadow-[0_28px_60px_rgba(8,15,33,0.45)]" />
            </div>
            <div className="text-left order-3">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-blue-500">
                Move first.
              </h1>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-16">
            <a href="https://t.me/polyarbtradebot" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-full text-lg font-medium transition-all duration-200 shadow-xl shadow-blue-600/20 w-full sm:w-auto">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.869 4.326-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.829.941z"/>
              </svg>
              Start Trading
            </a>
            <a href="#how"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-white/30 hover:border-white hover:bg-white/10 rounded-full text-lg font-medium transition-all duration-200 w-full sm:w-auto">
              See How It Works
            </a>
          </div>
        </div>
      </main>

      {/* Features */}
      <section ref={featuresRef} id="features" className="relative py-32 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">Trade without leaving Telegram</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">All the power. None of the app-switching.</p>
          </div>
          <div ref={cardsContainerRef} className="relative max-w-4xl mx-auto">
            {cards.map((card, i) => (
              <div
                key={i}
                ref={(el) => { cardRefs.current[i] = el; }}
                className="card-smoke rounded-[36px] border border-white/10 bg-white/[0.035] shadow-[0_44px_120px_rgba(8,12,32,0.55)] backdrop-blur-md px-8 py-12 sm:px-12 mb-20"
              >
                <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.05] flex-shrink-0">
                      <svg className="h-7 w-7 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d={card.icon} />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="mb-2 text-xs uppercase tracking-wider text-white/60">{card.tag}</div>
                      <h3 className="text-2xl font-bold mb-3">{card.title}</h3>
                      <p className="text-gray-400">{card.desc}</p>
                    </div>
                  </div>
                  <span className="font-mono text-sm text-white/60 flex-shrink-0">{card.num}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Page 2 - Fund Wallet */}
      <section ref={page2Ref} id="how" className="relative py-32 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="mb-8 relative">
                <div className="absolute -top-10 right-20 w-2 h-2 rounded-full bg-blue-500 dot-1" />
                <div className="absolute -top-5 left-10 w-1.5 h-1.5 rounded-full bg-blue-400 dot-2" />
                <div className="absolute top-5 -right-5 w-1 h-1 rounded-full bg-blue-600 dot-3" />
                <span className="text-8xl md:text-9xl font-bold bg-gradient-to-b from-white/80 via-white/40 to-white/10 bg-clip-text text-transparent"
                  style={{ WebkitTextStroke: '2px rgba(255,255,255,0.05)', filter: 'drop-shadow(0 0 60px rgba(59,130,246,0.2))' }}>01</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Fund your wallet</h2>
              <p className="text-xl text-gray-400 mb-8">Deposit from Polygon, Solana, Base, Ethereum, Bitcoin, or BNB. Scan the QR, send funds, and you're live in minutes.</p>
              <p className="text-gray-500">Cross-chain deposits • Min $1 • No gas needed to trade</p>
            </div>
            <div className="flex justify-center order-1 lg:order-2">
              <img src="/iphone-mockup-2.png" alt="Fund your wallet" className="w-[210px] md:w-[280px] drop-shadow-[0_28px_60px_rgba(8,15,33,0.45)]" />
            </div>
          </div>
        </div>
      </section>

      {/* Page 3 - Start Trading */}
      <section ref={page3Ref} className="relative py-32 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="flex justify-center">
              <img src="/iphone-mockup-2.png" alt="Start trading" className="w-[210px] md:w-[280px] drop-shadow-[0_28px_60px_rgba(8,15,33,0.45)]" />
            </div>
            <div>
              <div className="mb-8 relative">
                <div className="absolute -top-10 right-20 w-2 h-2 rounded-full bg-blue-500 dot-1" />
                <div className="absolute -top-5 left-10 w-1.5 h-1.5 rounded-full bg-blue-400 dot-2" />
                <div className="absolute top-5 -right-5 w-1 h-1 rounded-full bg-blue-600 dot-3" />
                <span className="text-8xl md:text-9xl font-bold bg-gradient-to-b from-white/80 via-white/40 to-white/10 bg-clip-text text-transparent"
                  style={{ WebkitTextStroke: '2px rgba(255,255,255,0.05)', filter: 'drop-shadow(0 0 60px rgba(59,130,246,0.2))' }}>02</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Start trading instantly</h2>
              <p className="text-xl text-gray-400 mb-8">Access real-time arbitrage opportunities, check your balance, and manage positions—all from Telegram.</p>
              <div className="space-y-4 text-gray-400">
                {['/trendingarb — check arb opportunities real time', '/wallet — check your balance', '/positions — see your opened positions'].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section ref={faqRef} id="faq" className="relative py-32 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-20 items-start">
            <div className="lg:sticky lg:top-32">
              <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-white/70 border border-white/20 rounded-full px-3 py-1 bg-white/5 mb-6 inline-block">SUPPORT</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-5 leading-tight">Your PolyArb<br />playbook</h2>
              <p className="text-gray-400 text-lg leading-relaxed max-w-xs">Everything you need to trade with confidence, from safe setup to execution details.</p>
            </div>
            <div className="flex flex-col gap-3">
              {faqs.map((item, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={i} onClick={() => setOpenFaq(isOpen ? null : i)}
                    className={`rounded-2xl border cursor-pointer transition-all duration-300 overflow-hidden hover:border-white/20 ${i === faqs.length - 1 ? 'border-blue-500/50 bg-blue-950/20' : 'border-white/[0.08] bg-white/[0.03]'}`}>
                    <div className="flex items-center justify-between px-6 py-5">
                      <span className="font-semibold text-white text-[15px] pr-4">{item.q}</span>
                      <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center border transition-all duration-300 ${isOpen ? 'border-white/30 bg-white/10' : 'border-white/10 bg-white/5'}`}>
                        <svg className={`w-3 h-3 text-white/70 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
                      <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4">{item.a}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaRef} className="relative px-6 pb-16 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-10 py-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4">LET'S TRADE</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">Bring Telegram and<br />Polymarket together</h2>
              <p className="text-gray-400 text-base leading-relaxed">Open PolyArb, connect your Safe, and fill the next market without leaving chat.</p>
            </div>
            <a href="https://t.me/polyarbtradebot" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium text-sm transition-all duration-200 shadow-lg shadow-blue-600/20 flex-shrink-0">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.869 4.326-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.829.941z"/>
              </svg>
              Open in Telegram
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative px-6 pt-16 pb-10 z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr] gap-12 mb-16">
            <div>
              <h3 className="text-xl font-bold mb-4">PolyArb</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-6">Trade prediction markets directly from Telegram with your Safe wallet.</p>
              <a href="https://t.me/polyarb" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/[0.08] border border-white/10 flex items-center justify-center hover:bg-white/15 transition-all duration-200">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.869 4.326-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.829.941z"/>
                </svg>
              </a>
            </div>
            <div>
              <h4 className="text-xs font-bold tracking-[0.15em] uppercase text-white mb-5">PRODUCT</h4>
              <ul className="space-y-3">
                <li><a href="#features" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Features</a></li>
                <li><a href="#faq" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold tracking-[0.15em] uppercase text-white mb-5">RESOURCES</h4>
              <ul className="space-y-3">
                <li><a href="https://t.me/polyarb" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">PolyArb on Telegram</a></li>
                <li><a href="https://t.me/polyarbtradebot" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">Start Trading Bot</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-xs">© 2026 PolyArb. All rights reserved.</p>
            <p className="text-gray-600 text-xs text-center sm:text-right">Not investment advice. Not available in certain jurisdictions. Check your local laws.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
