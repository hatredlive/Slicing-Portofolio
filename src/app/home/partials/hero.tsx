'use client';

import { Icon } from '@iconify/react';
import Image from 'next/image';
import Link from 'next/link';
import gradientWallpapers from '@/assets/Components/Gradient Wallpapers.png';
import gradientWallpapersMobile from '@/assets/Components/Gradient Wallpapers Mobile.png';
import frameIcon from '@/assets/Components/Frame 120x120.png';
import rotatingBadge from '@/assets/Components/Frontend Developer Expert for.png';
import leeImage from '@/assets/Components/Lee.png';
import facebookIcon from '@/assets/Social Media/Type=Facebook.png';
import instagramIcon from '@/assets/Social Media/Type=Instagram.png';
import linkedinIcon from '@/assets/Social Media/Type=Linkedin.png';
import tiktokIcon from '@/assets/Social Media/Type=Tik Tok.png';

const socialLinks = [
  { href: 'https://www.facebook.com', label: 'Facebook', icon: facebookIcon },
  {
    href: 'https://www.instagram.com',
    label: 'Instagram',
    icon: instagramIcon,
  },
  { href: 'https://www.linkedin.com', label: 'LinkedIn', icon: linkedinIcon },
  { href: 'https://www.tiktok.com', label: 'TikTok', icon: tiktokIcon },
];

const Hero = () => {
  return (
    <section
      id='hero'
      className='relative isolate min-h-[945px] overflow-hidden bg-[#3A0764] text-white lg:min-h-[945px]'
      aria-label='hero-heading'
    >
      {/* Background */}
      <div className='absolute inset-0 overflow-hidden'>
        <div className='absolute inset-0 flex items-center justify-center'>
          {/* Desktop Background */}
          <Image
            src={gradientWallpapers}
            alt=''
            width={1440}
            height={945}
            priority
            className='hidden h-auto w-full max-w-none object-contain opacity-90 lg:block'
            aria-hidden='true'
          />

          {/* Mobile Background */}
          <Image
            src={gradientWallpapersMobile}
            alt=''
            width={393}
            height={852}
            priority
            className='block h-full w-full max-w-none object-cover object-bottom opacity-90 lg:hidden'
            aria-hidden='true'
          />
        </div>
      </div>

      {/* Desktop Layout */}
      <div className='relative z-10 hidden h-[945px] w-full max-w-[1440px] flex-col py-6 lg:mx-auto lg:flex'>
        <div className='relative h-full w-full'>
          <div className='absolute left-[172px] top-[393px] z-10 w-[520px]'>
            <h1 className='font-raleway text-[64px] font-[700] leading-[91px] tracking-[-0.02em] text-white sm:text-[80px] lg:text-[80px]'>
              <span className='block'>EDWIN</span>
              <span className='block'>ANDERSON</span>
            </h1>
          </div>

          <div className='absolute left-[529px] top-[268px] z-0 h-[496px] w-[384px]'>
            <div className='relative h-full w-full overflow-hidden rounded-[9999px_9999px_0_0] bg-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.38)] motion-safe:animate-[float_4.5s_ease-in-out_infinite]'>
              <Image
                src={leeImage}
                alt='Lee portrait'
                fill
                sizes='(max-width: 1024px) 100vw, 384px'
                priority
                className='object-cover object-center'
              />
            </div>

            <div className='absolute right-[-28px] top-[18px] h-[110px] w-[110px] overflow-hidden rounded-full bg-transparent'>
              <Image
                src={frameIcon}
                alt='Frame icon'
                fill
                sizes='120px'
                className='object-contain'
              />
            </div>

            <div className='absolute right-[-42px] top-[420px] flex h-[110px] w-[110px] items-center justify-center rounded-full bg-white/90 shadow-[0_16px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl'>
              <Icon
                icon='fluent:globe-48-regular'
                className='relative z-10 text-[38px] text-[#0A0D12]'
              />
              <div className='absolute inset-[15.7px] animate-spin-slow'>
                <Image
                  src={rotatingBadge}
                  alt='Frontend Developer Expert for'
                  fill
                  sizes='120px'
                  className='rounded-full object-contain'
                />
              </div>
            </div>
          </div>

          <div className='absolute right-[122px] top-[393px] z-10 flex w-[328px] flex-col items-start'>
            <h2 className='font-raleway text-[32px] font-[700] leading-[42px] tracking-[-0.04em] text-white'>
              About me
            </h2>
            <p className='mt-2 font-raleway text-[16px] font-[600] leading-[30px] tracking-[-0.03em] text-[#FDFDFD]'>
              Passionate about frontend development, I focus on crafting digital
              products.
            </p>

            <div className='mt-10 flex items-center gap-4'>
              {socialLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  target='_blank'
                  rel='noreferrer'
                  className='flex h-[48px] w-[48px] items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-xl transition hover:scale-105 hover:bg-black/70'
                  aria-label={item.label}
                >
                  <Image
                    src={item.icon}
                    alt={item.label}
                    width={60}
                    height={60}
                    className='object-contain'
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className='relative z-10 mx-auto flex h-[852px] w-full max-w-[393px] flex-col items-start justify-start px-4 pt-[70px] sm:px-8 lg:hidden'>
        {/* Profile Image Section */}
        <div className='relative mx-auto mb-6 mt-[88px] h-[414px] w-[319px]'>
          <div className='relative h-full w-full overflow-hidden rounded-[9999px_9999px_0_0] bg-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.38)] motion-safe:animate-[float_4.5s_ease-in-out_infinite]'>
            <Image
              src={leeImage}
              alt='Lee portrait'
              width={319}
              height={414}
              priority
              className='h-full w-full object-cover object-center'
            />
          </div>

          <div className='absolute right-[-18px] top-[18px] h-[81px] w-[81px] overflow-hidden'>
            <Image
              src={frameIcon}
              alt='Frame icon'
              fill
              sizes='81px'
              className='object-contain'
            />
          </div>

          <div className='absolute right-[-42px] top-[384px] flex h-[110px] w-[110px] items-center justify-center rounded-full bg-white/90 shadow-[0_16px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl'>
            <Icon
              icon='fluent:globe-48-regular'
              className='relative z-10 text-[28px] text-[#0A0D12]'
            />
            <div className='absolute inset-[10px] animate-spin-slow'>
              <Image
                src={rotatingBadge}
                alt='Frontend Developer Expert for'
                fill
                sizes='120px'
                className='rounded-full object-contain'
              />
            </div>
          </div>
        </div>

        {/* Name */}
        <div className='-mt-8 mb-3 w-full max-w-[361px]'>
          <h1 className='w-[217px] h-[108px] space-y-[-4px] font-raleway text-[40px] font-[700] leading-[56px] tracking-[-0.05em] text-white text-left'>
            <span className='block'>EDWIN</span>
            <span className='block'>ANDERSON</span>
          </h1>
        </div>

        {/* About me section */}
        <div className='w-full max-w-[361px] text-left'>
          <h2 className='font-raleway text-[18px] font-[700] leading-[32px] text-white mb-2'>
            About me
          </h2>
          <p className='font-raleway text-[14px] font-[400] leading-[26px] tracking-[-0.02em] text-[#FDFDFD]'>
            Passionate about frontend development, I focus on crafting digital
            products.
          </p>
        </div>

        {/* Social Icons */}
        <div className='flex items-center gap-3 mt-[24px] mb-12 justify-start'>
          {socialLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              target='_blank'
              rel='noreferrer'
              className='flex h-[40px] w-[40px] items-center justify-center rounded-full border border-white/30 bg-transparent text-white backdrop-blur-xl transition hover:scale-105 hover:bg-white/10'
              aria-label={item.label}
            >
              <Image
                src={item.icon}
                alt={item.label}
                width={60}
                height={60}
                className='object-contain'
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
