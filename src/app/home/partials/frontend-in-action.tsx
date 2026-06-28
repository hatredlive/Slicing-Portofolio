'use client';

import Image from 'next/image';
import buttonRight from '@/assets/Components/Frontend in Action/Button Right.png';
import portfolioImage1 from '@/assets/Components/Frontend in Action/Portofolio Image 1.png';
import portfolioImage2 from '@/assets/Components/Frontend in Action/Portofolio Image 2.png';
import portfolioImage3 from '@/assets/Components/Frontend in Action/Portofolio Image 3.png';

const portfolioItems = [
  {
    title: 'Portofolio 1',
    year: '2025',
    image: portfolioImage1,
  },
  {
    title: 'Portofolio 2',
    year: '2025',
    image: portfolioImage2,
  },
  {
    title: 'Portofolio 3',
    year: '2025',
    image: portfolioImage3,
  },
];

const FrontendInAction = () => {
  return (
    <section
      id='frontend-in-action'
      className='w-full bg-[#0A0D12] text-[#FDFDFD]'
      aria-label='frontend-in-action'
    >
      <div className='mx-auto flex w-full max-w-[393px] flex-col items-center gap-[24px] px-4 py-[40px] sm:max-w-[640px] sm:px-8 lg:max-w-[1440px] lg:gap-[64px] lg:px-[120px] lg:py-[80px]'>
        <div className='flex w-full max-w-[361px] flex-col items-center gap-[16px] lg:max-w-[1200px]'>
          <h2 className='font-raleway text-center text-[28px] font-[700] leading-[38px] tracking-[-0.02em] text-white lg:text-[48px] lg:leading-[60px] lg:tracking-[-0.03em]'>
            Frontend in Action
          </h2>
          <p className='font-raleway text-center text-[14px] font-[400] leading-[28px] tracking-[-0.03em] text-[#A4A7AE] lg:text-[16px] lg:leading-[30px] lg:tracking-[-0.02em]'>
            These are hands-on projects where I delivered clean, responsive user
            interfaces.
          </p>
        </div>

        <div className='flex w-full max-w-[361px] flex-col items-center gap-[20px] xl:max-w-[1159px] xl:flex-row xl:items-start'>
          {portfolioItems.map((item) => (
            <div
              key={item.title}
              className='group flex w-full max-w-[373px] flex-col gap-[24px] rounded-[8px] bg-[#0A0D12] p-[16px] transition-transform duration-300 hover:-translate-y-1'
            >
              <div className='neon-border overflow-hidden rounded-[8px] border border-[#22252B] transition-all duration-300 ease-out group-hover:border-[#8B5CF6] group-hover:shadow-[0_0_0_1px_rgba(139,92,246,0.25),0_0_24px_rgba(139,92,246,0.35)]'>
                <Image
                  src={item.image}
                  alt={item.title}
                  width={373}
                  height={373}
                  className='h-[373px] w-[373px] object-cover rounded-[8px]'
                />
              </div>
              <div className='flex w-full items-center justify-between gap-[4px]'>
                <div className='flex w-[333px] flex-col gap-[4px]'>
                  <p className='font-raleway text-[28px] font-[700] leading-[38px] tracking-[-0.02em] text-white'>
                    {item.title}
                  </p>
                  <p className='font-raleway text-[16px] font-[400] leading-[30px] tracking-[-0.03em] text-[#A4A7AE]'>
                    {item.year}
                  </p>
                </div>
                <button
                  type='button'
                  className='group/arrow flex h-[40px] w-[40px] items-center justify-center rounded-full bg-transparent transition-all duration-300 hover:scale-105'
                  aria-label={`View ${item.title}`}
                >
                  <div className='flex h-[40px] w-[40px] items-center justify-center rounded-full transition-all duration-300 group-hover/arrow:shadow-[0_0_18px_rgba(139,92,246,0.45)]'>
                    <Image
                      src={buttonRight}
                      alt='Arrow right'
                      width={40}
                      height={40}
                      className='h-[40px] w-[40px] object-contain transition-all duration-300 group-hover/arrow:drop-shadow-[0_0_10px_rgba(139,92,246,0.75)]'
                    />
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FrontendInAction;
