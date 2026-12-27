import { ImagePresetProvider } from './demo/image-preset';
import { Benchmarks } from './components/Benchmarks';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HostMatrix } from './components/HostMatrix';
import { LiveDemo } from './components/LiveDemo';
import { Nav } from './components/Nav';
import { Strengths } from './components/Strengths';
import { Usage } from './components/Usage';

export default function App() {
  return (
    <>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <ImagePresetProvider>
          <Hero />
          <LiveDemo />
        </ImagePresetProvider>
        <Usage />
        <Benchmarks />
        <Strengths />
        <HostMatrix />
      </main>
      <Footer />
    </>
  );
}
