'use client';

import { useEffect, useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import frameGradient from '@/assets/Components/Proven Numbers Real Impact/Frame Gradient.png';
import yearsExperienceImage from '@/assets/Components/Proven Numbers Real Impact/Years Experience.png';
import clientSatisfactionImage from '@/assets/Components/Proven Numbers Real Impact/Client Satisfaction.png';
import projectDeliveredImage from '@/assets/Components/Proven Numbers Real Impact/Project Delivered.png';

type Stat = {
  value: number;
  suffix: string;
  label: string;
  image: StaticImageData;
};

const stats: Stat[] = [
  {
    value: 2,
    suffix: '+',
    label: 'Years\nExperience',
    image: yearsExperienceImage,
  },
  {
    value: 99,
    suffix: '%',
    label: 'Client\nSatisfaction',
    image: clientSatisfactionImage,
  },
  {
    value: 12,
    suffix: '+',
    label: 'Project\nDelivered',
    image: projectDeliveredImage,
  },
];

function AnimatedNumber({
  to,
  suffix,
  isVisible,
  trigger,
}: {
  to: number;
  suffix: string;
  isVisible: boolean;
  trigger: number;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    let frameId = 0;
    let startTime: number | null = null;
    const duration = 1400;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(to * eased));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);

    return () => window.cancelAnimationFrame(frameId);
  }, [to, isVisible, trigger]);

  return (
    <span className='font-raleway text-[48px] font-[700] leading-[56px] tracking-[-0.02em] text-white lg:text-[80px] lg:leading-[86px]'>
      {value}
      {suffix}
    </span>
  );
}

const ProvenNumbers = () => {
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
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id='proven-numbers'
      className='w-full bg-[#0A0D12] text-[#FDFDFD]'
      aria-label='proven-numbers'
    >
      <div className='mx-auto flex w-full max-w-[393px] flex-col gap-[24px] px-4 py-[40px] sm:px-8 lg:mx-auto lg:max-w-[1440px] lg:gap-[64px] lg:px-[120px] lg:py-[80px]'>
        <div className='flex w-full flex-col gap-[8px] lg:gap-[16px]'>
          <h2 className='font-raleway font-[700] text-[28px] leading-[38px] tracking-[-0.02em] text-[#FDFDFD] lg:text-[48px] lg:leading-[60px] lg:tracking-[-0.03em]'>
            Proven Numbers. Real Impact.
          </h2>
          <p className='font-raleway font-[400] text-[16px] leading-[30px] tracking-[-0.03em] text-[#A4A7AE] lg:text-[18px] lg:leading-[32px] lg:tracking-[-0.02em]'>
            From shipped products to years of experience
          </p>
        </div>

        <div className='flex w-full flex-col gap-[24px]'>
          {stats.map((item, index) => (
            <div
              key={item.label}
              className={`flex w-full items-start gap-[10px] py-[24px] ${
                index < stats.length - 1 ? 'border-b border-[#22252B]' : ''
              } lg:items-center lg:gap-[24px] lg:py-[32px]`}
            >
              <div className='flex h-[86px] w-[110px] flex-row items-center justify-start gap-[8px] lg:min-w-[220px] lg:flex-row lg:items-center lg:justify-start'>
                <div className='flex h-[40px] w-[40px] items-center justify-center lg:h-[44px] lg:w-[44px]'>
                  <Image
                    src={frameGradient}
                    alt=''
                    width={44}
                    height={44}
                    className='h-[40px] w-[40px] lg:h-[44px] lg:w-[44px] object-contain'
                    aria-hidden='true'
                  />
                </div>

                <div className='flex h-[46px] min-w-0 items-center justify-start lg:h-[86px] lg:w-[120px] lg:justify-start'>
                  <AnimatedNumber
                    to={item.value}
                    suffix={item.suffix}
                    isVisible={isVisible}
                    trigger={trigger}
                  />
                </div>
              </div>

              <div className='flex-1 flex items-start justify-start pl-[40px] lg:pl-[280px] lg:flex-1 lg:px-0'>
                <p className='font-raleway whitespace-pre-line text-[16px] leading-[30px] tracking-[-0.03em] text-[#FDFDFD] text-left lg:text-left lg:text-[32px] lg:leading-[44px] lg:tracking-[-0.02em]'>
                  {item.label}
                </p>
              </div>

              <div className='flex h-[80px] w-[80px] items-center justify-center rounded-[16px] bg-[#11151C] lg:h-[120px] lg:w-[120px]'>
                <Image
                  src={item.image}
                  alt={item.label}
                  width={120}
                  height={120}
                  className='rounded-[16px] object-cover'
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProvenNumbers;
