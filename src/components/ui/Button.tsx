import { cn } from '@/lib/tailwind';
import { forwardRef, type ButtonHTMLAttributes } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'reverse';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = 'primary', size = 'md', children, ...props },
    ref,
  ) => {
    const baseStyles =
      'border-2 hover:translate-x-[5px] hover:translate-y-[5px] cursor-pointer animation-[translate] duration-150 ease-in';
    const variants = {
      primary: 'bg-secondary text-white',
      secondary: 'bg-accent text-black',
      reverse: '',
    };
    const sizes = {
      sm: 'px-2 py-1 text-xs',
      md: 'px-3.5 py-1.5 text-sm',
      lg: 'px-6 py-2 text-lg',
    };

    return (
      <div className='relative isolate !z-10 w-fit'>
        <button
          ref={ref}
          className={cn(baseStyles, variants[variant], sizes[size], className)}
          {...props}
        >
          {children}
        </button>
        <div className='bg-primary absolute inset-0 -z-10 translate-x-[5px] translate-y-[5px] border-2' />
      </div>
    );
  },
);
