import { Logo } from '@/components/ui/Logo';
import { ChevronDown } from 'lucide-react';
import { Button } from './ui/Button';

interface navLinkType {
  label: string;
  href: string;
  hasSubMenu: boolean;
}

const navLinks: navLinkType[] = [
  {
    label: 'Home',
    href: '#',
    hasSubMenu: false,
  },
  {
    label: 'Browse',
    href: '#',
    hasSubMenu: true,
  },
  {
    label: 'Career',
    href: '#',
    hasSubMenu: false,
  },
  {
    label: 'Resources',
    href: '#',
    hasSubMenu: true,
  },
  {
    label: 'About Us',
    href: '#',
    hasSubMenu: false,
  },
];

export const Navbar = () => {
  return (
    <div className='bg-primary border-2 border-b-0 py-3'>
      <div className='container'>
        <div className='flex items-center justify-between'>
          <Logo />
          <div className='flex items-center'>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className='inline-flex min-w-20 items-center justify-center gap-1 px-2 py-1'
              >
                {link.label}
                {link.hasSubMenu && <ChevronDown className='mt-0.5 size-4.5' />}
              </a>
            ))}
          </div>
          <div className='flex items-center gap-4'>
            <Button variant='secondary'>Login</Button>
            <Button>Get Started</Button>
          </div>
        </div>
      </div>
    </div>
  );
};
