/**
 * Components
 */
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { LogoTicker } from '@/components/LogoTicker';
import { Courses } from '@/components/Courses';
import { Features } from '@/components/Features';

const App = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <LogoTicker />
      <Courses />
      <Features />
    </main>
  );
};

export default App;
