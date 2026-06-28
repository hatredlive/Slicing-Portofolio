'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import contentGradient from '@/assets/Components/Choose Wisely Get Quality Results/Content Gradient Box.png';
import xCloseIcon from '@/assets/Components/Choose Wisely Get Quality Results/x-close.png';
import frameIcon from '@/assets/Components/Frame.png';

const qualities = [
  'React Expert',
  'Pixel Perfect',
  'TypeScript Proficiency',
  'Clean, Maintainable Code',
  'Performance Optimization',
  'Responsive Website',
  'UI Design Proficiency (Figma)',
];

const ChooseWisely = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [trigger, setTrigger] = useState(0);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            setTrigger((prev) => prev + 1);
          } else {
            setIsVisible(false);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id='choose-wisely'
      className='w-full bg-[#0A0D12] text-[#FDFDFD]'
      aria-label='choose-wisely'
    >
      <div className='mx-auto flex min-h-[872px] w-full max-w-[393px] flex-col items-center gap-[24px] px-4 py-[40px] sm:px-8 lg:mx-auto lg:max-w-[1440px] lg:gap-[64px] lg:px-[120px] lg:py-[80px]'>
        <div className='flex w-full max-w-[361px] flex-col items-center gap-[16px] lg:max-w-[1200px]'>
          <h2 className='font-raleway text-center text-[28px] font-[700] leading-[38px] tracking-[-0.02em] text-white lg:text-[48px] lg:leading-[60px] lg:tracking-[-0.03em]'>
            Choose Wisely, Get Quality Results
          </h2>
          <p className='font-raleway text-center text-[16px] font-[400] leading-[30px] tracking-[-0.03em] text-[#A4A7AE] lg:text-[18px] lg:leading-[32px] lg:tracking-[-0.02em]'>
            Make the right choice for interfaces that are fast, reliable, and
            visually sharp.
          </p>
        </div>

        <div className='flex w-full flex-col gap-[20px] lg:max-w-[1200px] lg:flex-row lg:items-start lg:gap-[20px]'>
          <div className='relative flex h-[540px] w-full flex-col overflow-hidden rounded-[16px] bg-[#000000] p-[24px] lg:flex-1 lg:w-auto'>
            <Image
              src={contentGradient}
              alt=''
              fill
              className='object-cover opacity-80'
              aria-hidden='true'
            />
            <div className='relative z-10 flex h-full flex-col'>
              <h3 className='font-raleway text-[24px] font-[600] leading-[36px] tracking-[-0.04em] text-[#FDFDFD]'>
                With Me
              </h3>

              <div className='mt-[16px] flex flex-1 flex-col gap-[8px]'>
                {qualities.map((item, index) => (
                  <div
                    key={item}
                    className={`flex h-[56px] w-full items-center gap-[8px] rounded-[8px] border border-white/10 bg-black/20 px-[16px] py-[12px] backdrop-blur-[12px] transition-all duration-[1100ms] ease-out ${
                      isVisible
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-6 opacity-0'
                    }`}
                    style={{ transitionDelay: `${index * 140}ms` }}
                  >
                    <div className='flex h-[30px] w-[30px] shrink-0 items-center justify-center'>
                      <Image
                        src={frameIcon}
                        alt=''
                        width={30}
                        height={30}
                        className='h-[30px] w-[30px] object-contain'
                        aria-hidden='true'
                      />
                    </div>
                    <span className='flex-1 font-raleway text-[16px] font-[400] leading-[30px] tracking-[-0.03em] text-[#FDFDFD]'>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className='flex h-[540px] w-full flex-col rounded-[16px] border border-[#22252B] bg-[#000000] p-[24px] lg:flex-1 lg:w-auto'>
            <h3 className='font-raleway text-[24px] font-[600] leading-[36px] tracking-[-0.04em] text-[#FDFDFD]'>
              Other
            </h3>

            <div className='mt-[16px] flex flex-1 flex-col gap-[8px]'>
              {qualities.map((item, index) => (
                <div
                  key={`${item}-other`}
                  className={`flex h-[56px] w-full items-center gap-[8px] rounded-[8px] bg-[#22252B] px-[16px] py-[12px] transition-all duration-[1100ms] ease-out ${
                    isVisible
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-6 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 140 + 180}ms` }}
                >
                  <div className='flex h-[30px] w-[30px] shrink-0 items-center justify-center'>
                    <Image
                      src={xCloseIcon}
                      alt=''
                      width={24}
                      height={24}
                      className='h-[24px] w-[24px] object-contain'
                      aria-hidden='true'
                    />
                  </div>
                  <span className='flex-1 font-raleway text-[16px] font-[400] leading-[30px] tracking-[-0.03em] text-[#717680]'>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChooseWisely;
