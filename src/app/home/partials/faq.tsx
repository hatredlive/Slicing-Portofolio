'use client';

import { useState } from 'react';
import { Icon } from '@iconify/react';

const faqItems = [
  {
    question: 'What technologies do you work with?',
    answer:
      'I mainly work with HTML, CSS, JavaScript, and frameworks like React, Next.js, and Vue. I also have experience using Tailwind CSS, TypeScript, and working with APIs.',
  },
  {
    question: 'Can you help with UI design and implementation?',
    answer:
      'Yes. I can translate designs into responsive, accessible user interfaces while maintaining performance and consistency across devices.',
  },
  {
    question: 'How do you handle project communication?',
    answer:
      'I keep communication clear and frequent using tools like Slack, email, or project management platforms. I also provide regular updates and welcome feedback throughout the process.',
  },
  {
    question: 'Do you work with existing codebases?',
    answer:
      'Absolutely. I can join projects at any stage, audit existing code, and improve structure, performance, and maintainability without disrupting the current workflow.',
  },
  {
    question: 'What is your approach to deployment and support?',
    answer:
      'I help with production-ready deployments, environment setup, and post-launch support, including bug fixes, optimizations, and handoff documentation.',
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id='faq'
      className='w-full bg-[#0A0D12] text-white'
      aria-labelledby='faq-heading'
    >
      <div className='mx-auto flex w-full max-w-[393px] flex-col items-center gap-[24px] px-4 py-[40px] sm:max-w-[640px] sm:px-8 lg:max-w-[1440px] lg:gap-[64px] lg:px-[120px] lg:py-[80px]'>
        <div className='flex w-full max-w-[361px] flex-col items-center gap-[16px] lg:max-w-[1200px]'>
          <h2
            id='faq-heading'
            className='font-raleway text-center text-[28px] font-[700] leading-[38px] tracking-[-0.02em] text-white lg:text-[48px] lg:leading-[60px] lg:tracking-[-0.03em]'
          >
            Frequently Asked Questions
          </h2>
          <p className='font-raleway text-center text-[14px] font-[400] leading-[28px] tracking-[-0.03em] text-[#A4A7AE] lg:text-[18px] lg:leading-[32px] lg:tracking-[-0.02em]'>
            Got questions? Here are the answers to the ones we get asked the
            most.
          </p>
        </div>

        <div className='flex w-full max-w-[361px] flex-col lg:max-w-[1200px]'>
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className='w-full py-[32px]'>
                <button
                  type='button'
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className='flex w-full items-start gap-[16px] text-left'
                >
                  <Icon
                    icon='line-md:chevron-up'
                    className={`h-[24px] w-[24px] text-[#FDFDFD] transition-transform duration-300 ${
                      isOpen ? 'rotate-0' : '-rotate-180'
                    }`}
                  />
                  <div className='max-w-[1160px] flex-1'>
                    <p className='font-raleway text-[28px] font-[600] leading-[38px] tracking-[-0.04em] text-[#FDFDFD]'>
                      {item.question}
                    </p>
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'mt-[20px] max-h-[200px]' : 'mt-0 max-h-0'
                  }`}
                >
                  <p className='font-raleway text-[16px] font-[400] leading-[30px] tracking-[-0.03em] text-[#A4A7AE]'>
                    {item.answer}
                  </p>
                </div>

                {index !== faqItems.length - 1 && (
                  <div className='mt-[32px] h-px w-full bg-[#22252B]' />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;
