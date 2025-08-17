import { cn } from '@/lib/tailwind';
import { forwardRef, type ButtonHTMLAttributes } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'reverse';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => {
    const baseStyles =
      'px-3.5 py-1.5 text-sm border-2 hover:translate-x-[5px] hover:translate-y-[5px] animation-[translate] duration-150 ease-in';
    const variants = {
      primary: 'bg-secondary text-white',
      secondary: 'bg-accent text-black',
      reverse: '',
    };

    return (
      <div className='relative isolate !z-10'>
        <button
          ref={ref}
          className={cn(baseStyles, variants[variant], className)}
          {...props}
        >
          {children}
        </button>
        <div className='absolute inset-0 -z-10 translate-x-[5px] translate-y-[5px] border-2' />
      </div>
    );
  },
);
