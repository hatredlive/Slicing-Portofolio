'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import frameIcon from '@/assets/Components/Frame.png';
import menuIcon from '@/assets/Components/menu-01.png';

const navItems = ['Home', 'About', 'Skill', 'Projects', 'FAQ'];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const menuTimeout = useRef<number | null>(null);

  const openMobileMenu = () => {
    if (menuTimeout.current) {
      window.clearTimeout(menuTimeout.current);
      menuTimeout.current = null;
    }
    setMenuVisible(true);
    setMobileMenuOpen(true);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen && menuVisible) {
      menuTimeout.current = window.setTimeout(() => {
        setMenuVisible(false);
        menuTimeout.current = null;
      }, 600);
    }

    return () => {
      if (menuTimeout.current) {
        window.clearTimeout(menuTimeout.current);
        menuTimeout.current = null;
      }
    };
  }, [mobileMenuOpen, menuVisible]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 z-[100] h-[80px] w-full px-4 transition-all duration-300 sm:px-8 lg:px-[120px] ${
        mobileMenuOpen
          ? 'bg-black'
          : isScrolled
            ? 'bg-[rgba(0,0,0,0.5)] backdrop-blur-[20px]'
            : 'bg-transparent backdrop-blur-0'
      }`}
    >
      <div className='relative mx-auto flex h-full w-full max-w-[393px] items-center justify-between lg:max-w-[1440px]'>
        <Link
          href='#hero'
          className='flex items-center gap-2 text-white lg:ml-[128px]'
        >
          <div className='relative h-[43px] w-[43px] overflow-hidden rounded-full'>
            <Image
              src={frameIcon}
              alt='Frame icon'
              fill
              className='object-cover'
            />
          </div>
          <span className='font-raleway text-[20px] font-[700] leading-[28px]'>
            Edwin
          </span>
        </Link>

        <nav className='absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center lg:flex'>
          <ul className='flex items-center justify-center gap-[24px]'>
            {navItems.map((item) => (
              <li key={item} className='flex items-center justify-center'>
                <Link
                  href={`#${item.toLowerCase()}`}
                  className='font-raleway text-[16px] font-[500] leading-[30px] tracking-[-0.03em] text-white/90 transition hover:text-white'
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type='button'
          className='mr-[8px] inline-flex h-[24px] w-[24px] items-center justify-center lg:hidden'
          aria-label={mobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
          onClick={mobileMenuOpen ? closeMobileMenu : openMobileMenu}
        >
          <Image
            src={menuIcon}
            alt='Menu icon'
            width={24}
            height={24}
            className='object-contain'
          />
        </button>

        <Link
          href='#contact'
          className='hidden mr-[120px] neon-border items-center justify-center rounded-[8px] bg-white font-raleway text-[14px] font-[600] leading-[28px] text-[#0A0D12] lg:flex h-[44px] w-[167px]'
        >
          Get in Touch
        </Link>
      </div>

      {menuVisible && (
        <div
          className={`fixed inset-x-0 top-[80px] bottom-0 z-40 bg-black lg:hidden px-4 py-6 transition-opacity duration-500 ${mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        >
          <div className='mx-auto flex h-full w-full max-w-[393px] flex-col justify-start gap-6'>
            <div className='flex flex-col gap-4'>
              {navItems.map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={closeMobileMenu}
                  className='flex h-[46px] w-full items-center rounded-lg px-3 text-[16px] font-medium text-white'
                >
                  {item}
                </Link>
              ))}
            </div>

            <Link
              href='#contact'
              onClick={closeMobileMenu}
              className='neon-border flex h-[44px] w-full items-center justify-center rounded-[8px] bg-white text-[14px] font-[600] text-[#0A0D12] transition duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(255,255,255,0.25)]'
            >
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
