'use client';

import { FormEvent, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import conversationImage from '@/assets/Components/Start A Conversation/Lee 2.png';
import backgroundImage from '@/assets/Components/Start A Conversation/Background Start a Conversation.png';
import successImage from '@/assets/Components/Start A Conversation/Message Sent Successfully.png';
import errorImage from '@/assets/Components/Start A Conversation/Send Failed.png';

interface ModalPortalProps {
  status: 'success' | 'error' | null;
  onClose: () => void;
  modalVariants: Variants;
}

const ModalPortal: React.FC<ModalPortalProps> = ({
  status,
  onClose,
  modalVariants,
}) => {
  if (!status) return null;

  return createPortal(
    <div className='fixed inset-0 z-[100000] flex items-center justify-center bg-black/70 px-6 py-6'>
      <motion.div
        variants={modalVariants}
        initial='hidden'
        animate={status === 'error' ? ['visible', 'error'] : 'visible'}
        className='relative flex h-[320px] w-[461px] max-w-[461px] flex-col items-center justify-center gap-[32px] overflow-visible rounded-[16px] bg-[#000000] px-[24px] pb-[24px] pt-[88px] text-center'
        style={{ height: status === 'error' ? 290 : 320 }}
      >
        <div
          className='absolute left-1/2 z-10 h-[129px] w-[129px] -translate-x-1/2'
          style={{ top: -49 }}
        >
          <Image
            src={status === 'success' ? successImage : errorImage}
            alt={
              status === 'success' ? 'Message sent successfully' : 'Send failed'
            }
            fill
            className='object-contain'
          />
        </div>
        <div className='flex flex-col gap-[8px]'>
          <p className='font-raleway text-[20px] font-[700] leading-[28px] text-[#FDFDFD]'>
            {status === 'success'
              ? 'Message Sent Successfully!'
              : 'Send Failed'}
          </p>
          <p className='max-w-[413px] font-raleway text-[16px] font-[400] leading-[30px] tracking-[-0.03em] text-[#A4A7AE]'>
            {status === 'success'
              ? "Thank you for reaching out. I'll get back to you as soon as possible."
              : "Something broke along the way. Let's try resending it."}
          </p>
        </div>
        <button
          type='button'
          onClick={onClose}
          className='neon-border flex h-[48px] w-full max-w-[413px] items-center justify-center rounded-[8px] bg-white text-[16px] font-[600] leading-[30px] text-[#000000]'
        >
          {status === 'success' ? 'Back to Home' : 'Try Again'}
        </button>
      </motion.div>
    </div>,
    document.body
  );
};

const StartConversation = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'success' | 'error' | null>(null);

  const isEmailValid = (value: string) =>
    /^[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(value);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !name.trim() ||
      !email.trim() ||
      !message.trim() ||
      !isEmailValid(email)
    ) {
      setStatus('error');
      return;
    }

    setStatus('success');
  };

  const closeModal = () => {
    setStatus(null);
    if (status === 'success') {
      setName('');
      setEmail('');
      setMessage('');
    }
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: 'spring' as const, duration: 0.45 },
    },
    error: {
      x: [0, -10, 10, -10, 10, 0],
      transition: { duration: 0.4 },
    },
  };

  return (
    <section className='relative isolate w-full min-h-[1082px] bg-[#0A0D12] px-4 pt-[40px] pb-[80px] text-white sm:px-8 lg:min-h-0 lg:px-[120px] lg:pt-[80px] lg:pb-0'>
      <div className='absolute inset-0 z-0 overflow-hidden'>
        <Image
          src={backgroundImage}
          alt='Background Start a Conversation'
          fill
          className='object-cover'
          priority={false}
        />
      </div>

      <div className='relative z-10 mx-auto flex w-full max-w-[393px] flex-col items-center gap-[24px] sm:max-w-[640px] lg:max-w-[1440px] lg:items-center lg:justify-center'>
        <div className='flex w-full flex-col gap-[24px] lg:flex-row lg:items-center lg:justify-center lg:gap-0'>
          <div className='w-full max-w-[361px] overflow-hidden rounded-[16px_16px_0_0] bg-[#000000] h-[386px] lg:h-[642px] lg:w-[600px] lg:max-w-[600px] lg:rounded-[16px_0_0_16px]'>
            <Image
              src={conversationImage}
              alt='Person working on laptop'
              width={600}
              height={642}
              className='h-full w-full object-cover'
            />
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className='mx-auto lg:mx-0 flex w-full max-w-[361px] flex-col justify-between rounded-[0_0_16px_16px] border border-[#22252B] border-t-0 bg-black/80 p-[24px] shadow-[0_0_64px_rgba(0,0,0,0.16)] backdrop-blur-[40px] lg:h-[642px] lg:max-w-[600px] lg:border-l-0 lg:border-t-0 lg:rounded-[0_16px_16px_0] lg:p-[32px_20px] lg:shadow-none'
          >
            <div>
              <div className='flex flex-col gap-[16px]'>
                <h2 className='font-raleway text-[28px] font-[700] leading-[38px] tracking-[-0.02em] text-white lg:text-[48px] lg:leading-[60px] lg:tracking-[-0.03em]'>
                  Start a Conversation
                </h2>
                <p className='font-raleway text-[16px] font-[400] leading-[30px] tracking-[-0.03em] text-[#A4A7AE] lg:text-[18px] lg:leading-[32px] lg:tracking-[-0.02em]'>
                  I&apos;m open to freelance gigs, collaborations, or even just
                  a casual chat.
                </p>
              </div>

              <div className='mt-[32px] flex flex-col gap-[24px]'>
                <div className='flex flex-col gap-[12px] text-white'>
                  <span className='font-raleway text-[16px] font-[700] leading-[30px] text-[#FDFDFD]'>
                    Name<span className='text-[#EE1D52]'>*</span>
                  </span>
                  <div className='flex items-center gap-[8px] border-b border-[#22252B] h-[64px] px-[16px]'>
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder='What should I call you?...'
                      className='h-full w-full bg-transparent text-[18px] text-[#FDFDFD] placeholder:text-[#717680] outline-none'
                    />
                  </div>
                </div>

                <div className='flex flex-col gap-[12px] text-white'>
                  <span className='font-raleway text-[16px] font-[700] leading-[30px] text-[#FDFDFD]'>
                    Email<span className='text-[#EE1D52]'>*</span>
                  </span>
                  <div className='flex items-center gap-[8px] border-b border-[#22252B] h-[64px] px-[16px]'>
                    <input
                      type='email'
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder='Where can I reach you? ...'
                      className='h-full w-full bg-transparent text-[18px] text-[#FDFDFD] placeholder:text-[#717680] outline-none'
                    />
                  </div>
                </div>

                <div className='flex flex-col gap-[12px] text-white'>
                  <span className='font-raleway text-[16px] font-[700] leading-[30px] text-[#FDFDFD]'>
                    Message<span className='text-[#EE1D52]'>*</span>
                  </span>
                  <div className='flex items-center gap-[8px] border-b border-[#22252B] h-[64px] px-[16px]'>
                    <textarea
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder='Tell me about your project or just say hi :) ...'
                      className='h-full w-full resize-none bg-transparent text-[18px] text-[#FDFDFD] placeholder:text-[#717680] outline-none'
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              type='submit'
              className='neon-border flex h-[48px] w-full items-center justify-center rounded-[8px] bg-white text-[16px] font-[600] leading-[30px] text-[#000000]'
            >
              Let&apos;s Build Something
            </button>
          </form>
        </div>
      </div>

      <div className='mt-[120px]' />

      <footer className='flex h-[62px] items-center justify-center border-t border-white/10 px-4 py-0 text-center sm:px-8 lg:h-[78px] lg:px-[120px]'>
        <p className='m-0 text-center text-[12px] font-[400] leading-[20px] text-[#A4A7AE] mix-blend-mode-normal lg:text-[16px] lg:leading-[30px]'>
          © 2025 Edwin Anderson. All rights reserved.
        </p>
      </footer>

      <ModalPortal
        status={status}
        onClose={closeModal}
        modalVariants={modalVariants}
      />
    </section>
  );
};

export default StartConversation;
