/**
 * Components
 */
import { Button } from '@/components/ui/Button';

/**
 * Assets
 */
import starsIcon from '@/assets/icons/stars-icon.png';
import earthImage from '@/assets/earth.svg';

export const Hero = () => {
  return (
    <div className='border-2 bg-[#FDF0C0]'>
      <div className='container'>
        <div className='relative overflow-clip'>
          <div className='relative z-10 flex flex-col items-center py-52'>
            {/* Note: text-black is correct but it looks so bad! */}
            <div className='relative'>
              <h1 className='neubrutalism-text word-spacing-wide text-center text-7xl leading-20 font-extrabold text-balance text-[#FF9A04]'>
                UNLEASH YOUR POTENTIAL <br /> WITH BRAINWAVE
              </h1>
              <img
                src={starsIcon}
                alt='Stars Icon'
                className='absolute -top-7 -right-8 size-14'
              />
            </div>
            <p className='mt-1 mb-8 w-3/5 text-center text-2xl'>
              Join thousands of learners. Empower yourself or your team to
              develop the skills critical to delivering on your career goals
            </p>
            <Button
              size='lg'
              className='w-40'
            >
              Get Started
            </Button>
          </div>
          <img
            src={earthImage}
            alt='Image of the earth'
            className='absolute -bottom-44 left-1/2 size-[600px] -translate-x-1/2'
          />
        </div>
      </div>
    </div>
  );
};
