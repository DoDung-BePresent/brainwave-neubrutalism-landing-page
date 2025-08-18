/**
 * Components
 */
import { Button } from '@/components/ui/Button';
import { Card, type CardProps } from '@/components/shared/Card';

/**
 * Assets
 */
import image1 from '@/assets/images/image-1.jpg';

const images: CardProps[] = [
  {
    src: image1,
    alt: 'Robot',
    tag: 'technology',
    title: 'Advance Robotics',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. At, provident ducimus maiores iste fugit tempora.',
  },
  {
    src: image1,
    alt: 'Robot',
    tag: 'technology',
    title: 'Advance Robotics',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. At, provident ducimus maiores iste fugit tempora.',
  },
  {
    src: image1,
    alt: 'Robot',
    tag: 'technology',
    title: 'Advance Robotics',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. At, provident ducimus maiores iste fugit tempora.',
  },
  {
    src: image1,
    alt: 'Robot',
    tag: 'technology',
    title: 'Advance Robotics',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. At, provident ducimus maiores iste fugit tempora.',
  },
  {
    src: image1,
    alt: 'Robot',
    tag: 'technology',
    title: 'Advance Robotics',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. At, provident ducimus maiores iste fugit tempora.',
  },
  {
    src: image1,
    alt: 'Robot',
    tag: 'technology',
    title: 'Advance Robotics',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. At, provident ducimus maiores iste fugit tempora.',
  },
  {
    src: image1,
    alt: 'Robot',
    tag: 'technology',
    title: 'Advance Robotics',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. At, provident ducimus maiores iste fugit tempora.',
  },
  {
    src: image1,
    alt: 'Robot',
    tag: 'technology',
    title: 'Advance Robotics',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. At, provident ducimus maiores iste fugit tempora.',
  },
];

export const Courses = () => {
  return (
    <div className='bg-secondary border-2 border-t-0 py-16'>
      <div className='container'>
        <div className='mb-7 flex items-center justify-between'>
          <h2 className='text-2xl text-white'>Discover new courses</h2>
          <Button variant='secondary'>Expore more</Button>
        </div>
        <div className='flex flex-wrap justify-between gap-7'>
          {images.map((image) => (
            <Card
              key={image.alt}
              src={image.src}
              tag={image.tag}
              title={image.title}
              alt={image.alt}
              description={image.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
