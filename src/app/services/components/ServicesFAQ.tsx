'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const faqs = [
  {
    question: 'How do I know which service is right for me?',
    answer:
      'During your free initial consultation, your counsellor will listen to your situation and suggest the most appropriate service. There is no pressure — you can always change direction as your needs evolve.',
  },
  {
    question: 'Are sessions truly confidential?',
    answer:
      'Absolutely. Everything discussed in your sessions remains strictly private. The only exceptions are situations where there is an immediate risk to your safety or others — which your counsellor will explain clearly at the start.',
  },
  {
    question: 'How many sessions will I need?',
    answer:
      'Every journey is different. Some people feel significant relief after 4–6 sessions; others benefit from longer-term support. You are always in control of how long you continue, and we will review your progress together regularly.',
  },
  {
    question: 'Do you offer online sessions?',
    answer:
      'Yes. We offer secure, private video sessions for those who prefer to speak from the comfort of their own home. Online sessions are just as effective as in-person for most counselling needs.',
  },
  {
    question: 'What if I feel nervous about my first session?',
    answer:
      'That is completely normal — and we would expect it. Your first session is simply a gentle conversation. There is no pressure to share anything you are not ready to share. Many clients say they feel lighter just from that first hour.',
  },
];

export default function ServicesFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-secondary">
      <div className="w-full px-6 md:px-12 lg:px-20">
        <div className="text-center mb-14">
          <p
            data-aos="fade-down"
            data-aos-duration="700"
            className="section-label mb-4"
          >
            Common Questions
          </p>
          <h2
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay="100"
            className="font-display text-4xl md:text-5xl font-light text-foreground tracking-tight leading-tight"
          >
            You may be wondering...
          </h2>
        </div>

        <div className="space-y-3">
          {faqs?.map((faq, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay={`${index * 80}`}
              className="bg-card rounded-3xl border border-border overflow-hidden transition-all duration-500"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left transition-colors duration-300 hover:bg-muted/30"
                aria-expanded={openIndex === index}
              >
                <span className="text-base font-semibold text-foreground pr-4">
                  {faq?.question}
                </span>
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center transition-transform duration-500 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                >
                  <Icon name="ChevronDownIcon" size={16} className="text-primary" />
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ease-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="px-6 pb-6 text-muted-foreground leading-relaxed text-sm">
                  {faq?.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}