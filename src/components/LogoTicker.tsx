/**
 * Assets
 */
import dribbbleLogo from '@/assets/dribbble.svg';
import googleLogo from '@/assets/google.svg';
import microsoftLogo from '@/assets/microsoft.svg';
import stripeLogo from '@/assets/stripe.svg';
import zoomLogo from '@/assets/zoom.svg';
import mailchimpLogo from '@/assets/mailchimp.svg';
import dropboxLogo from '@/assets/dropbox.svg';

const brands = [
  {
    src: dribbbleLogo,
    alt: 'Dribbble Logo',
  },
  {
    src: googleLogo,
    alt: 'Google Logo',
  },
  {
    src: microsoftLogo,
    alt: 'Microsoft Logo',
  },
  {
    src: stripeLogo,
    alt: 'Stripe Logo',
  },
  {
    src: zoomLogo,
    alt: 'Zoom Logo',
  },
  {
    src: mailchimpLogo,
    alt: 'Mailchimp Logo',
  },
  {
    src: dropboxLogo,
    alt: 'Dropbox Logo',
  },
];

export const LogoTicker = () => {
  return (
    <div className='bg-primary border-2 border-t-0 py-12 pb-9'>
      <div className='container'>
        <p className='mb-5 text-center text-2xl'>
          Trusted by over <strong>3000 companies</strong> and thousand of
          learners around the world
        </p>
        <div className='flex h-20 items-center justify-between'>
          {brands.map((brand) => (
            <img
              src={brand.src}
              alt={brand.alt}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
