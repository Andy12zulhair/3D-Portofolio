import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import Grain from "./components/Grain";
import Preloader from "./components/Preloader";

const App = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const lenis = new Lenis({
            duration: 0.8, // Reduced duration for faster response
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Keep smooth but faster overall
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1.2, // Slightly more responsive to wheel
            smoothTouch: false,
            touchMultiplier: 2,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    return (
        <main className="bg-black text-white min-h-screen cursor-none">
            <CustomCursor />
            <Grain />

            <AnimatePresence mode='wait'>
                {isLoading && <Preloader setLoading={setIsLoading} />}
            </AnimatePresence>

            {!isLoading && (
                <>
                    <Navbar />
                    <Hero />
                    <Skills />
                    <Experience />
                    <Projects />
                    <Footer />
                </>
            )}
        </main>
    );
};

export default App;