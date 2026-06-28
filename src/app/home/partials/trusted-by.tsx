'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import Image from 'next/image';
import airbnbLogo from '@/assets/Company Logo/Company logo_airbnb.png';
import coinbaseLogo from '@/assets/Company Logo/Company logo_coinbase.png';
import webflowLogo from '@/assets/Company Logo/Company logo_webflow.png';
import dribbbleLogo from '@/assets/Company Logo/Company logo_dribbble.png';
import slackLogo from '@/assets/Company Logo/Company logo_slack.png';
import spotifyLogo from '@/assets/Company Logo/Company logo_spotify.png';
import netflixLogo from '@/assets/Company Logo/Company logo_netflix.png';
import notionLogo from '@/assets/Company Logo/Company logo_notion.png';
import zoomLogo from '@/assets/Company Logo/Company logo_zoom.png';
import { useMemo, useState } from 'react';

const cardsPerSlide = 3;

const testimonials = [
  {
    id: 'airbnb',
    logo: airbnbLogo,
    quote:
      '“Edwin delivered clean and efficient code that made our app faster and feel smoother.”',
    author: 'Sarah Liem',
    role: 'Product Manager at Techlynk',
    rating: 5,
  },
  {
    id: 'coinbase',
    logo: coinbaseLogo,
    quote:
      '“Edwin turned our product vision into a polished experience with strong attention to detail and performance.”',
    author: 'Maya Hart',
    role: 'Head of Growth',
    rating: 5,
  },
  {
    id: 'webflow',
    logo: webflowLogo,
    quote:
      '“The collaboration was seamless, from prototyping to delivery. The final product exceeded our expectations.”',
    author: 'Tomas Reed',
    role: 'Design Lead',
    rating: 5,
  },
  {
    id: 'dribbble',
    logo: dribbbleLogo,
    quote:
      '“Edwin brought clarity to a complex brief and shipped a beautiful interface that users love.”',
    author: 'Alia Nolan',
    role: 'Creative Director',
    rating: 5,
  },
  {
    id: 'slack',
    logo: slackLogo,
    quote:
      '“The team appreciated how quickly Edwin adapted to our workflows and delivered quality code on time.”',
    author: 'Nikhil Das',
    role: 'Engineering Manager',
    rating: 5,
  },
  {
    id: 'spotify',
    logo: spotifyLogo,
    quote:
      '“He helped us move fast without sacrificing polish. The product feels premium and intuitive.”',
    author: 'Jasmine Lee',
    role: 'Product Owner',
    rating: 5,
  },
  {
    id: 'netflix',
    logo: netflixLogo,
    quote:
      '“The delivery quality and collaborative energy were outstanding. Everything came together beautifully.”',
    author: 'Eric Johnson',
    role: 'Senior Product Manager',
    rating: 5,
  },
  {
    id: 'notion',
    logo: notionLogo,
    quote:
      '“The result is a sleek and reliable experience that aligns perfectly with our product goals.”',
    author: 'Cara Martin',
    role: 'UX Strategist',
    rating: 5,
  },
  {
    id: 'zoom',
    logo: zoomLogo,
    quote:
      '“Everything was delivered with care and precision — the UI feels refined and very polished.”',
    author: 'Julian Park',
    role: 'Operations Lead',
    rating: 5,
  },
];

const TrustedBy = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const desktopSlides = useMemo(() => {
    const result = [];
    for (let i = 0; i < testimonials.length; i += cardsPerSlide) {
      result.push(testimonials.slice(i, i + cardsPerSlide));
    }
    return result;
  }, []);

  const mobileSlides = testimonials.slice(0, 3);

  return (
    <section
      id='trusted-by'
      className='w-full bg-[#0A0D12] text-white'
      aria-label='trusted by teams'
    >
      <div className='mx-auto flex w-full max-w-[393px] flex-col items-center gap-[24px] px-4 py-[40px] sm:max-w-[640px] sm:px-8 lg:max-w-[1440px] lg:gap-[64px] lg:px-[120px] lg:py-[80px]'>
        <div className='flex w-full max-w-[361px] flex-col items-center gap-[16px] lg:max-w-[1200px]'>
          <h2 className='font-raleway text-center text-[28px] font-[700] leading-[38px] tracking-[-0.02em] text-white lg:text-[48px] lg:leading-[60px] lg:tracking-[-0.03em]'>
            Trusted by Teams, Valued by Clients
          </h2>
          <p className='font-raleway text-center text-[14px] font-[400] leading-[28px] tracking-[-0.03em] text-[#A4A7AE] lg:text-[18px] lg:leading-[32px] lg:tracking-[-0.02em]'>
            A few kind words from the people behind the projects Edwin helped
            bring to life.
          </p>
        </div>

        <div className='relative w-full max-w-[361px] lg:max-w-[1200px]'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={`mobile-${activeIndex}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.4 }}
              className='grid gap-[24px] lg:hidden'
            >
              {[mobileSlides[activeIndex]].map((testimonial) => (
                <div
                  key={testimonial.id}
                  className='flex w-[387px] h-[395px] flex-col items-start gap-[40px] rounded-[16px] border border-[#22252B] bg-[radial-gradient(38.32%_45.14%_at_13.99%_-1.51%,#34144C_0%,rgba(52,20,76,0)_100%)] p-[20px]'
                >
                  <div className='flex w-[346.67px] flex-col items-start gap-[32px]'>
                    <div className='h-[48px] w-[128px] overflow-hidden'>
                      <Image
                        src={testimonial.logo}
                        alt={`${testimonial.id} logo`}
                        width={128}
                        height={48}
                        className='h-full w-full object-contain filter brightness-0 invert'
                      />
                    </div>

                    <div className='flex h-[24px] w-[136px] items-center gap-[4px]'>
                      {Array.from({ length: testimonial.rating }).map(
                        (_, starIndex) => (
                          <Icon
                            key={starIndex}
                            icon='line-md:star-filled'
                            className='h-[24px] w-[24px] text-[#F3B64C]'
                          />
                        )
                      )}
                    </div>
                  </div>

                  <div className='flex w-[346.67px] flex-col gap-[60px]'>
                    <p className='w-[346.67px] font-raleway text-[18px] font-[500] leading-[32px] text-[#FDFDFD]'>
                      {testimonial.quote}
                    </p>

                    <div className='flex w-[234px] flex-col gap-[2px]'>
                      <p className='font-raleway text-[16px] font-[700] leading-[30px] text-[#FDFDFD]'>
                        {testimonial.author}
                      </p>
                      <p className='font-raleway text-[16px] font-[400] leading-[30px] text-[#717680]'>
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className='hidden lg:block'>
            <AnimatePresence mode='wait'>
              <motion.div
                key={`desktop-${activeIndex}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.4 }}
                className='grid gap-[24px] lg:grid-cols-3'
              >
                {desktopSlides[activeIndex].map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className='flex w-[387px] h-[395px] flex-col items-start gap-[40px] rounded-[16px] border border-[#22252B] bg-[radial-gradient(38.32%_45.14%_at_13.99%_-1.51%,#34144C_0%,rgba(52,20,76,0)_100%)] p-[20px]'
                  >
                    <div className='flex w-[346.67px] flex-col items-start gap-[32px]'>
                      <div className='h-[48px] w-[128px] overflow-hidden'>
                        <Image
                          src={testimonial.logo}
                          alt={`${testimonial.id} logo`}
                          width={128}
                          height={48}
                          className='h-full w-full object-contain filter brightness-0 invert'
                        />
                      </div>

                      <div className='flex h-[24px] w-[136px] items-center gap-[4px]'>
                        {Array.from({ length: testimonial.rating }).map(
                          (_, starIndex) => (
                            <Icon
                              key={starIndex}
                              icon='line-md:star-filled'
                              className='h-[24px] w-[24px] text-[#F3B64C]'
                            />
                          )
                        )}
                      </div>
                    </div>

                    <div className='flex w-[346.67px] flex-col gap-[60px]'>
                      <p className='w-[346.67px] font-raleway text-[18px] font-[500] leading-[32px] text-[#FDFDFD]'>
                        {testimonial.quote}
                      </p>

                      <div className='flex w-[234px] flex-col gap-[2px]'>
                        <p className='font-raleway text-[16px] font-[700] leading-[30px] text-[#FDFDFD]'>
                          {testimonial.author}
                        </p>
                        <p className='font-raleway text-[16px] font-[400] leading-[30px] text-[#717680]'>
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className='mt-6 flex justify-center gap-[6px]'>
            {desktopSlides.map((_, index) => (
              <button
                key={index}
                type='button'
                onClick={() => setActiveIndex(index)}
                className={`h-[12px] rounded-full transition-all duration-200 ${
                  activeIndex === index
                    ? 'w-[48px] bg-[#682D9B]'
                    : 'w-[24px] bg-[#252B37]'
                }`}
                aria-label={`Go to testimonial slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
