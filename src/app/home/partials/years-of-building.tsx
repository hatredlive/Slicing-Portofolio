'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import frameGradient from '@/assets/Components/Proven Numbers Real Impact/Frame Gradient.png';
import airbnbLogo from '@/assets/Company Logo/Company logo_airbnb.png';
import coinbaseLogo from '@/assets/Company Logo/Company logo_coinbase.png';
import webflowLogo from '@/assets/Company Logo/Company logo_webflow.png';
import dribbbleLogo from '@/assets/Company Logo/Company logo_dribbble.png';
import slackLogo from '@/assets/Company Logo/Company logo_slack.png';
import spotifyLogo from '@/assets/Company Logo/Company logo_spotify.png';
import netflixLogo from '@/assets/Company Logo/Company logo_netflix.png';
import notionLogo from '@/assets/Company Logo/Company logo_notion.png';
import zoomLogo from '@/assets/Company Logo/Company logo_zoom.png';

type ExperienceCard = {
  name: string;
  logo: StaticImageData;
};

type ExperienceGroup = {
  period: string;
  cards: ExperienceCard[];
};

const groups: ExperienceGroup[] = [
  {
    period: '2025 - Present',
    cards: [
      { name: 'Airbnb', logo: airbnbLogo },
      { name: 'Coinbase', logo: coinbaseLogo },
      { name: 'Webflow', logo: webflowLogo },
    ],
  },
  {
    period: '2025 - Present',
    cards: [
      { name: 'Dribbble', logo: dribbbleLogo },
      { name: 'Slack', logo: slackLogo },
      { name: 'Spotify', logo: spotifyLogo },
    ],
  },
  {
    period: '2025 - Present',
    cards: [
      { name: 'Netflix', logo: netflixLogo },
      { name: 'Notion', logo: notionLogo },
      { name: 'Zoom', logo: zoomLogo },
    ],
  },
];

const highlights = [
  'Develop responsive and user-friendly web interfaces using modern frontend technologies.',
  'Collaborate with UI/UX designers to turn design mockups into functional components.',
  'Optimize web applications for maximum speed and scalability.',
  'Ensure cross-browser and cross-platform compatibility.',
  'Implement reusable code and component libraries for future use.',
];

const YearsOfBuilding = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id='years-of-building'
      className='w-full bg-[#0A0D12] text-[#FDFDFD]'
      aria-label='years-of-building'
    >
      <div className='mx-auto flex w-full max-w-[393px] flex-col items-center gap-[24px] px-4 py-[40px] sm:max-w-[640px] sm:px-8 lg:max-w-[1440px] lg:gap-[64px] lg:px-[120px] lg:py-[80px]'>
        <div className='flex w-full max-w-[1200px] flex-col items-center gap-[16px]'>
          <h2 className='font-raleway text-center text-[28px] font-[700] leading-[38px] tracking-[-0.02em] text-white lg:text-[48px] lg:leading-[60px] lg:tracking-[-0.03em]'>
            Years of Building, Learning, and Shipping
          </h2>
          <p className='font-raleway text-center text-[16px] font-[400] leading-[30px] tracking-[-0.03em] text-[#A4A7AE] lg:text-[18px] lg:leading-[32px] lg:tracking-[-0.02em]'>
            Each role has sharpened my ability to build better digital
            experiences, faster.
          </p>
        </div>

        <div className='grid w-full max-w-[1200px] gap-[24px]'>
          <div className='hidden lg:grid lg:grid-cols-[72px_1fr] lg:gap-[24px]'>
            <div className='relative flex flex-col gap-[24px]'>
              <div className='absolute left-1/2 z-0 h-[calc(100%-270px)] w-px -translate-x-1/2 bg-[#22252B] top-[16px]' />

              {groups.map((group, index) => {
                const isActive = activeIndex === index;
                return (
                  <div
                    key={index}
                    className='flex h-[262px] items-start justify-center pt-[16px]'
                  >
                    <motion.button
                      type='button'
                      onClick={() => setActiveIndex(index)}
                      className='relative z-10 flex items-center justify-center rounded-full'
                      whileTap={{ scale: 0.95 }}
                      whileHover={{ scale: 1.08 }}
                      animate={{ scale: isActive ? 1.02 : 1 }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 22,
                      }}
                      aria-pressed={isActive}
                    >
                      <motion.span
                        className={`flex items-center justify-center rounded-full transition-all duration-200 ${
                          isActive
                            ? 'h-[32px] w-[32px] bg-[#8E36A0]'
                            : 'h-[20px] w-[20px] bg-[#4A4D57]'
                        }`}
                        animate={{ scale: isActive ? 1.08 : 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <motion.span
                          className={`rounded-full transition-all duration-200 ${
                            isActive
                              ? 'h-[19.2px] w-[19.2px] bg-[#FF8CEB]'
                              : 'h-[10px] w-[10px] bg-[#B0B3BD]'
                          }`}
                          animate={{ scale: isActive ? 1.15 : 0.85 }}
                          transition={{ duration: 0.2 }}
                        />
                      </motion.span>
                    </motion.button>
                  </div>
                );
              })}
            </div>

            <div className='flex flex-1 flex-col gap-[24px]'>
              <AnimatePresence mode='wait'>
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35 }}
                  className='grid gap-[24px]'
                >
                  {groups[activeIndex].cards.map((card, cardIndex) => {
                    const isFirstCard = cardIndex === 0;
                    return (
                      <motion.div
                        key={card.name}
                        layout
                        className={`flex h-[262px] items-start gap-[24px] rounded-[16px] border border-[#252B37] p-[24px] ${
                          isFirstCard
                            ? 'bg-[radial-gradient(38.32%_45.14%_at_13.99%_-1.51%,#34144C_0%,rgba(52,20,76,0)_100%)]'
                            : 'bg-[#0A0D12]'
                        }`}
                      >
                        <div className='flex w-[128px] flex-col gap-[8px]'>
                          <p className='font-raleway text-[18px] font-[700] leading-[32px] text-[#FDFDFD] whitespace-nowrap'>
                            {groups[activeIndex].period}
                          </p>
                          <div className='flex h-[48px] w-[128px] items-center justify-center'>
                            <Image
                              src={card.logo}
                              alt={`${card.name} logo`}
                              width={128}
                              height={48}
                              className='h-[48px] w-[128px] object-contain'
                            />
                          </div>
                        </div>

                        <div className='h-full w-px bg-[#22252B]' />

                        <div className='flex flex-1 flex-col gap-[16px]'>
                          {highlights.map((highlight) => (
                            <div
                              key={highlight}
                              className='flex h-[30px] items-center gap-[8px]'
                            >
                              <div className='flex h-[30px] w-[30px] items-center justify-center'>
                                <Image
                                  src={frameGradient}
                                  alt='bullet icon'
                                  width={30}
                                  height={30}
                                  className='h-[30px] w-[30px] object-contain'
                                  aria-hidden='true'
                                />
                              </div>
                              <p className='font-raleway text-[16px] font-[400] leading-[30px] tracking-[-0.03em] text-[#FDFDFD]'>
                                {highlight}
                              </p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className='relative grid lg:hidden gap-[20px]'>
            <div className='absolute left-[10px] top-[12px] bottom-[16px] w-px bg-[#22252B] z-0' />
            {groups[activeIndex].cards.map((card, cardIndex) => {
              const isActive = activeIndex === cardIndex;
              return (
                <div
                  key={card.name}
                  className='grid w-full grid-cols-[32px_minmax(0,1fr)] items-start gap-[10px]'
                >
                  <div className='relative z-10 flex items-start justify-center pt-[8px]'>
                    <motion.button
                      type='button'
                      onClick={() => setActiveIndex(cardIndex)}
                      className='relative z-10 flex items-center justify-center rounded-full'
                      whileTap={{ scale: 0.95 }}
                      whileHover={{ scale: 1.08 }}
                      animate={{ scale: isActive ? 1.02 : 1 }}
                      initial={false}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 22,
                      }}
                      aria-pressed={isActive}
                    >
                      <motion.span
                        className={`flex items-center justify-center rounded-full transition-all duration-200 ${
                          isActive
                            ? 'h-[32px] w-[32px] bg-[#8E36A0]'
                            : 'h-[20px] w-[20px] bg-[#4A4D57]'
                        }`}
                        initial={false}
                        animate={{ scale: isActive ? 1.08 : 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <motion.span
                          className={`rounded-full transition-all duration-200 ${
                            isActive
                              ? 'h-[19.2px] w-[19.2px] bg-[#FF8CEB]'
                              : 'h-[10px] w-[10px] bg-[#B0B3BD]'
                          }`}
                          initial={false}
                          animate={{ scale: isActive ? 1.15 : 0.85 }}
                          transition={{ duration: 0.2 }}
                        />
                      </motion.span>
                    </motion.button>
                  </div>

                  <AnimatePresence mode='wait'>
                    <motion.div
                      key={`${activeIndex}-${card.name}`}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.35 }}
                      className={`flex w-full flex-col gap-[16px] rounded-[16px] border border-[#252B37] p-[24px] ${
                        cardIndex === 0
                          ? 'bg-[radial-gradient(38.32%_45.14%_at_13.99%_-1.51%,#34144C_0%,rgba(52,20,76,0)_100%)]'
                          : 'bg-[#0A0D12]'
                      }`}
                    >
                      <div className='flex flex-col gap-[8px] lg:w-[128px]'>
                        <p className='font-raleway text-[14px] font-[700] leading-[24px] text-[#FDFDFD] whitespace-nowrap lg:text-[18px] lg:leading-[32px]'>
                          {groups[activeIndex].period}
                        </p>
                        <div className='flex h-[40px] w-full items-center justify-start lg:h-[48px] lg:w-[128px]'>
                          <Image
                            src={card.logo}
                            alt={`${card.name} logo`}
                            width={112}
                            height={40}
                            className='h-[40px] w-auto object-contain lg:h-[48px] lg:w-[128px]'
                          />
                        </div>
                      </div>

                      <div className='w-full h-px bg-[#22252B]' />

                      <div className='flex flex-1 flex-col gap-[12px] lg:gap-[16px]'>
                        {highlights.map((highlight) => (
                          <div
                            key={highlight}
                            className='flex min-h-[24px] items-start gap-[8px]'
                          >
                            <div className='flex h-[24px] w-[24px] items-center justify-center lg:h-[30px] lg:w-[30px]'>
                              <Image
                                src={frameGradient}
                                alt='bullet icon'
                                width={24}
                                height={24}
                                className='h-[24px] w-[24px] object-contain lg:h-[30px] lg:w-[30px]'
                                aria-hidden='true'
                              />
                            </div>
                            <p className='font-raleway text-[14px] font-[400] leading-[24px] tracking-[-0.03em] text-[#FDFDFD] lg:text-[16px] lg:leading-[30px]'>
                              {highlight}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              );
            })}
          </div>{' '}
        </div>
      </div>
    </section>
  );
};

export default YearsOfBuilding;
