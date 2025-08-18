/**
 * Components
 */
import { Button } from '@/components/ui/Button';

/**
 * Assets
 */
import booksIcon from '@/assets/icons/books-icon.png';
import arrow1Icon from '@/assets/icons/arrow-icon-1.png';
import planetIcon from '@/assets/icons/planet-icon.png';

export const Features = () => {
  return (
    <div className='bg-accent border-2 border-t-0'>
      <div className='container'>
        <div className='relative grid grid-cols-[45%_55%]'>
          <div className='border-r-2 p-16 py-28'>
            <div className='group relative isolate w-fit'>
              <img
                src='https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
                alt='Business meeting'
                className='border-2 transition-all duration-150 ease-in group-hover:translate-x-[10px] group-hover:translate-y-[10px]'
              />
              <div className='bg-secondary absolute inset-0 -z-10 translate-x-[10px] translate-y-[10px] border-2' />
            </div>
          </div>
          <div className='p-16 py-28 pt-36'>
            <h2 className='neubrutalism-text-sm word-spacing-wide text-5xl leading-20 font-extrabold text-[#FF9A04]'>
              WHY BRAINWAVE ?
            </h2>
            <p className='mb-5 text-xl text-pretty'>
              Whether you're an eager learner ready to turbocharge your career
              or a forward-thinking enterprise aiming to supercharge
              productivity, we're here to blast through the barriers holding you
              back. We're on a mission to elevate the education workforce
              worldwide, and it all begins by making your learning and work
              smarter, swifter, and more satisfying, so you have plenty to cheer
              about.
            </p>
            <Button>Learn more</Button>
          </div>
          <img
            src={booksIcon}
            alt='Books Icon'
            className='absolute top-5 size-24'
          />
          <img
            src={arrow1Icon}
            alt='Arrow Icon'
            className='absolute top-28 left-[43%] size-16 scale-x-[-1] -rotate-12'
          />
          <img
            src={planetIcon}
            alt='Planet Icon'
            className='absolute right-0 bottom-5 size-20'
          />
        </div>
      </div>
    </div>
  );
};
