import { useEffect, useRef } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';

export default function App() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    let mx = 0, my = 0, fx = 0, fy = 0;

    function onMove(e) {
      mx = e.clientX; my = e.clientY;
      if (cursor) cursor.style.transform = `translate(${mx - 5}px, ${my - 5}px)`;
    }
    function animate() {
      fx += (mx - fx) * 0.12;
      fy += (my - fy) * 0.12;
      if (follower) follower.style.transform = `translate(${fx - 17}px, ${fy - 17}px)`;
      requestAnimationFrame(animate);
    }
    window.addEventListener('mousemove', onMove);
    animate();
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <>
      <div className="noise" aria-hidden="true" />
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-follower" ref={followerRef} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
