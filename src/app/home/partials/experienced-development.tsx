import Image, { type StaticImageData } from 'next/image';
import gradientBox from '@/assets/Components/Experienced in Web & App Development/Gradient Box.png';
import htmlIcon from '@/assets/Tech Icon/Tech Icon_HTML.png';
import cssIcon from '@/assets/Tech Icon/Tech Icon_CSS.png';
import javascriptIcon from '@/assets/Tech Icon/Tech Icon_Javascript.png';
import typescriptIcon from '@/assets/Tech Icon/Tech Icon_TypeScript.png';
import sequelizeIcon from '@/assets/Tech Icon/Tech Icon_Sequalize.png';
import mongoIcon from '@/assets/Tech Icon/Tech Icon_Mongo DB.png';

type Skill = {
  name: string;
  image: StaticImageData;
};

const skills: Skill[] = [
  { name: 'HTML', image: htmlIcon },
  { name: 'CSS', image: cssIcon },
  { name: 'Javascript', image: javascriptIcon },
  { name: 'Typescript', image: typescriptIcon },
  { name: 'Sequalize', image: sequelizeIcon },
  { name: 'Mongo DB', image: mongoIcon },
];

const ExperiencedDevelopment = () => {
  return (
    <section
      id='experienced-development'
      className='w-full bg-[#0A0D12] text-[#FDFDFD]'
      aria-label='experienced-development'
    >
      <div className='mx-auto flex w-full max-w-[393px] flex-col items-start gap-[24px] px-4 py-[40px] sm:px-8 lg:mx-auto lg:min-h-[777px] lg:max-w-[1440px] lg:items-center lg:gap-[64px] lg:px-[120px] lg:py-[80px]'>
        <div className='flex w-full max-w-[361px] flex-col items-center gap-[16px] lg:max-w-[1200px]'>
          <h2 className='font-raleway text-center text-[28px] font-[700] leading-[38px] tracking-[-0.02em] text-white lg:text-[48px] lg:leading-[60px] lg:tracking-[-0.03em]'>
            Experienced in Web & App Development
          </h2>
          <p className='font-raleway text-center text-[16px] font-[400] leading-[30px] tracking-[-0.03em] text-[#A4A7AE] lg:text-[18px] lg:leading-[32px] lg:tracking-[-0.02em]'>
            I create user-focused websites that look good, work well, and feel
            right.
          </p>
        </div>

        <div className='flex w-full flex-col gap-[16px] lg:max-w-[1200px] lg:flex-row lg:items-start lg:justify-between lg:gap-[17px]'>
          <div className='grid w-full grid-cols-2 gap-[16px] lg:flex lg:w-[674px] lg:flex-wrap lg:content-start lg:items-start lg:justify-start'>
            {skills.map((skill) => (
              <div
                key={skill.name}
                className='group flex h-[172px] w-full flex-col items-center justify-center gap-[8px] rounded-[16px] border border-[#22252B] p-[8px] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#8B5CF6] hover:shadow-[0_0_0_1px_rgba(139,92,246,0.25),0_0_24px_rgba(139,92,246,0.35)] lg:h-[214px] lg:w-[214px]'
              >
                <div className='flex h-[90px] w-[90px] items-center justify-center rounded-full bg-[#11151C]'>
                  <Image
                    src={skill.image}
                    alt={skill.name}
                    width={90}
                    height={90}
                    className='h-[90px] w-[90px] object-contain'
                  />
                </div>
                <p className='font-raleway text-[16px] font-[500] leading-[30px] text-white lg:text-[18px] lg:leading-[32px]'>
                  {skill.name}
                </p>
              </div>
            ))}
          </div>

          <div className='relative h-[303px] w-full overflow-hidden rounded-[16px] border border-[#22252B] bg-[#3A0764] lg:h-[445px] lg:w-[509px]'>
            <Image
              src={gradientBox}
              alt=''
              fill
              className='object-cover opacity-80'
              aria-hidden='true'
            />
            <div className='relative flex h-full flex-col justify-between p-[24px]'>
              <div className='flex flex-col gap-[12px]'>
                <p className='max-w-[329px] font-raleway text-[20px] font-[700] leading-[28px] tracking-[-0.04em] text-white lg:max-w-[461px] lg:text-[32px] lg:leading-[42px]'>
                  “Programming is the art of telling another human what you want
                  the computer to do.”
                </p>
                <p className='mt-[60px] font-raleway text-[16px] font-[400] leading-[30px] tracking-[-0.03em] text-white'>
                  — Donald Knuth
                </p>
              </div>

              <button className='neon-border mx-auto flex h-[48px] w-full max-w-[329px] items-center justify-center rounded-[8px] bg-white font-raleway text-[16px] font-[600] leading-[30px] tracking-[-0.03em] text-[#000000] lg:max-w-[461px]'>
                Let’s Build Something
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperiencedDevelopment;
