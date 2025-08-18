/**
 * Components
 */
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

/**
 * Assets
 */
import saveIcon from '@/assets/icons/save-icon.svg';

/**
 * Types
 */
export interface CardProps {
  src: string;
  tag: string;
  alt: string;
  title: string;
  description: string;
}

export const Card = ({ tag, title, description, src, alt }: CardProps) => {
  return (
    <div className='group relative isolate max-w-[23%]'>
      <div className='animation-[translate] cursor-pointer border-2 duration-150 ease-in group-hover:translate-x-[8px] group-hover:translate-y-[8px]'>
        <img
          src={src}
          alt={alt}
          className='bg-accent h-56 w-full object-cover'
        />
        <div className='bg-accent space-y-2 border-t-4 p-4 px-2'>
          <Badge>{tag}</Badge>
          <div className=''>
            <h3 className='text-xl font-medium'>{title}</h3>
            <p>{description}</p>
          </div>
          <Button>Start Learning</Button>
        </div>
      </div>
      <img
        src={saveIcon}
        alt='Save Icon'
        className='absolute top-0 right-3 size-8 duration-150 ease-in group-hover:translate-x-[8px] group-hover:translate-y-[8px]'
      />
      <div className='bg-primary absolute inset-0 -z-10 translate-x-[8px] translate-y-[8px] border-2' />
    </div>
  );
};
