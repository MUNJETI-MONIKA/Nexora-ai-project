import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      question: "How does Nexora AI predict startup runway and financial metrics?",
      answer: "Nexora AI constructs a dynamic mathematical engine of your company by ingesting revenue streams, cost structures, hiring plans, and customer retention profiles. When you simulate a scenario, the engine calculates 12-month P&L shifts, cash runway changes, burn rates, and unit economics with 99.4% predictive baseline accuracy."
    },
    {
      question: "What AI model powers the Nexora Strategy Engine?",
      answer: "Our system leverages Google's Gemini 3.6 Flash model server-side to analyze financial telemetry, evaluate strategic trade-offs, and synthesize clear executive guidance. It functions as a 24/7 AI Chief Strategy Officer in your board room."
    },
    {
      question: "What are Monte Carlo stress-test simulations and why do they matter?",
      answer: "Monte Carlo simulations run 100 stochastic trials introducing realistic market shocks—such as a 20% drop in sales conversion, a 15% churn spike, or 3-month delayed fundraising. This reveals your true tail-risk and Cash Out Probability under volatile market conditions."
    },
    {
      question: "Can I test fundraising, Series A valuation, and cap-table dilution?",
      answer: "Yes! The Investor Matching & Dilution module allows you to input round size targets, pre-money valuations, and option pool requirements to calculate founder dilution, pro-rata ownership, and investor readiness benchmarks before opening your data room."
    },
    {
      question: "Is our startup's sensitive financial data kept secure and private?",
      answer: "Absolutely. All telemetry is encrypted in transit and at rest using bank-grade AES-256 encryption. Your financial models and strategic decisions are never used to train public LLM models."
    },
    {
      question: "How quickly can I spin up a Digital Twin on Nexora AI?",
      answer: "In less than 2 minutes! You can choose from pre-populated industry templates (SaaS, FinTech, E-Commerce, Marketplaces) or manually enter your ARR, cash reserves, and monthly burn to activate your live twin immediately."
    }
  ];

  return (
    <section className="relative py-24 px-4 lg:px-8 bg-white border-t border-slate-200">
      
      <div className="relative z-10 mx-auto max-w-4xl">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-mono text-blue-700 font-bold">
            <HelpCircle className="h-3.5 w-3.5 text-purple-600" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Got Questions? <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              We Have Answers.
            </span>
          </h2>
          <p className="text-slate-600 text-sm">
            Everything you need to know about the Nexora AI platform and startup intelligence engine.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`glass rounded-2xl border transition-all overflow-hidden ${
                  isOpen ? 'border-blue-500/40 bg-white shadow-md' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100/50'
                }`}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900 pr-4">
                    {faq.question}
                  </span>
                  <div className={`p-1.5 rounded-lg shrink-0 transition-transform ${isOpen ? 'rotate-180 bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
