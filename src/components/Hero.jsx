import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera, Environment, Center, OrbitControls } from '@react-three/drei';
import { useGSAP } from '@gsap/react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { Model as IsometricRoom } from './IsometricRoom';
import Fireflies from './Fireflies';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

const Hero = () => {
    const [wordIndex, setWordIndex] = useState(0);
    const words = ["Ideas", "Creative"];

    useEffect(() => {
        const interval = setInterval(() => {
            setWordIndex((prev) => (prev + 1) % words.length);
        }, 2500);
        return () => clearInterval(interval);
    }, []);

    useGSAP(() => {
        gsap.from('#hero-text', {
            y: 50,
            duration: 1.5,
            ease: 'power3.out',
            delay: 0.2
        });
        gsap.from('#hero-button', {
            y: 20,
            duration: 1,
            ease: 'power3.out',
            delay: 1
        });
    }, []);

    return (
        <section className="w-full min-h-screen relative bg-black flex flex-col lg:flex-row items-center justify-center px-6 pt-32 pb-20 lg:p-10 lg:pb-10">

            {/* Text Content */}
            <div className="w-full lg:w-1/2 flex flex-col items-start justify-center gap-6 z-10 pl-6 lg:pl-28">
                <div id="hero-text">
                    <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
                        Shaping
                        <span className="inline-flex items-center justify-center bg-white text-black rounded-full px-3 h-10 min-w-[120px] text-2xl lg:text-3xl align-middle mx-2 mb-1 overflow-hidden relative">
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={words[wordIndex]}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    exit={{ y: -20, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="block"
                                >
                                    {words[wordIndex]}
                                </motion.span>
                            </AnimatePresence>
                        </span>
                        <br />
                        into Real Projects <br />
                        that Deliver Results
                    </h1>
                    <p className="text-gray-400 text-sm lg:text-base font-medium max-w-md mt-2">
                        Hi, I'm Andi, a developer based in Indonesia with a passion for code.
                    </p>
                </div>

                <motion.a
                    href="#work"
                    id="hero-button"
                    className="px-6 py-3 bg-white text-black rounded-full font-bold text-sm hover:bg-gray-200 transition-all flex items-center gap-2 transform hover:scale-105"
                    whileHover="hover"
                >
                    See My Work
                    <motion.span
                        variants={{
                            hover: {
                                y: [0, 4, 0],
                                transition: {
                                    duration: 1,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }
                            }
                        }}
                        className="text-lg inline-block"
                    >
                        ↓
                    </motion.span>
                </motion.a>
            </div>

            {/* 3D Content in Dark Container */}
            <div className="w-full lg:w-1/2 relative flex items-center justify-center mt-10 lg:mt-20 p-4 lg:p-0">
                <div className="w-full aspect-square lg:aspect-[4/3] max-h-[600px] bg-zinc-900/50 rounded-[2rem] border border-white/5 overflow-hidden shadow-2xl relative">
                    <Canvas className="w-full h-full">
                        <Suspense fallback={null}>
                            {/* 
                                SAFE MODE CAMERA: 
                                Standard Perspective Camera (FOV 50).
                                Positioned closer [10, 5, 10] to ensure visibility.
                            */}
                            <PerspectiveCamera makeDefault position={[10, 5, 10]} fov={50} />

                            {/* USER CONTROL: Allowed to find the model if it's off-screen */}
                            <OrbitControls enableZoom={true} enablePan={true} maxPolarAngle={Math.PI / 2} />

                            {/* BRIGHT LIGHTING: High intensity to guarantee nothing is hidden in shadow */}
                            <ambientLight intensity={1.5} color="#ffffff" />

                            <pointLight position={[10, 10, 10]} intensity={10} color="#ffffff" />

                            <Environment preset="city" />

                            <Fireflies count={80} />

                            <Center>
                                <group position={[0, -1, 0]}>
                                    <IsometricRoom scale={2.5} />
                                </group>
                            </Center>

                            <EffectComposer>
                                <Bloom
                                    luminanceThreshold={0.9}
                                    luminanceSmoothing={0.5}
                                    intensity={0.4}
                                />
                            </EffectComposer>
                        </Suspense>
                    </Canvas>
                </div>
            </div>

        </section>
    )
}

export default Hero
