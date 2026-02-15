import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera, OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import GitLogo from './GitLogo';
import FigmaLogo from './FigmaLogo';
import ViteLogo from './ViteLogo';
import ReactLogo from './ReactLogo';
import TailwindLogo from './TailwindLogo';
import GSAPLogo from './GSAPLogo';
import TSLogo from './TSLogo';
import NodeLogo from './NodeLogo';
import PostgreSQLLogo from './PostgreSQLLogo';

const skills = [
    {
        category: "Frontend",
        items: [
            { name: "React", level: "Expert" },
            { name: "Tailwind CSS", level: "Expert" },
            { name: "Three.js", level: "Advanced" },
            { name: "GSAP", level: "Advanced" },
            { name: "TypeScript", level: "Intermediate" },
        ]
    },
    {
        category: "Backend",
        items: [
            { name: "Node.js", level: "Intermediate" },
            { name: "PostgreSQL", level: "Basic" },
        ]
    },
    {
        category: "Tools",
        items: [
            { name: "Git", level: "Advanced" },
            { name: "Figma", level: "Intermediate" },
            { name: "Vite", level: "Advanced" },
        ]
    }
];

const Skills = () => {
    const [activeLogo, setActiveLogo] = useState(0);

    // Auto-cycle logos every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveLogo((prev) => (prev + 1) % 9); // 9 Logos total
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const getLogoName = (index) => {
        switch (index) {
            case 0: return { name: 'React', color: 'text-[#61DAFB]' };
            case 1: return { name: 'Tailwind CSS', color: 'text-[#38BDF8]' };
            case 2: return { name: 'GSAP Animation', color: 'text-[#88CE02]' };
            case 3: return { name: 'TypeScript', color: 'text-[#3178C6]' };
            case 4: return { name: 'Node.js Backend', color: 'text-[#339933]' };
            case 5: return { name: 'PostgreSQL Database', color: 'text-[#336791]' };
            case 6: return { name: 'Git Version Control', color: 'text-[#F05032]' };
            case 7: return { name: 'Figma Design', color: 'text-[#A259FF]' };
            case 8: return { name: 'Vite Build Tool', color: 'text-[#FFD21E]' };
            default: return { name: 'Skill', color: 'text-white' };
        }
    }

    const currentLogo = getLogoName(activeLogo);

    return (
        <section id="skills" className="w-full min-h-screen bg-black text-white px-10 py-20 relative overflow-hidden flex flex-col items-center">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto w-full">
                <h2 className="text-5xl font-bold mb-16 text-center">
                    Technical <span className="text-zinc-500">Proficiency</span>
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                    {/* LEFT: 3D Showcase (Carousel) */}
                    <div className="w-full h-[400px] lg:h-[600px] bg-zinc-900/20 rounded-3xl border border-white/5 relative overflow-hidden flex items-center justify-center shadow-2xl">
                        <div className="absolute top-6 left-8 text-xl font-bold text-zinc-500 z-10 transition-all duration-500">
                            Featured Skill:
                            <span className={`ml-2 transition-colors duration-500 ${currentLogo.color}`}>
                                {currentLogo.name}
                            </span>
                        </div>

                        {/* 3D Canvas */}
                        <Canvas className="w-full h-full">
                            <ambientLight intensity={1} />
                            <pointLight position={[10, 10, 10]} intensity={10} color="#ffaa00" />
                            <pointLight position={[-10, -10, -10]} intensity={5} color="#00aaff" />
                            <PerspectiveCamera makeDefault position={[0, 0, 6]} />

                            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={3} enablePan={false} />

                            {/* Render Active Logo with Transitions */}
                            <group visible={activeLogo === 0}>
                                <ReactLogo scale={1.2} />
                            </group>
                            <group visible={activeLogo === 1}>
                                <TailwindLogo scale={1.2} />
                            </group>
                            <group visible={activeLogo === 2}>
                                <GSAPLogo scale={1.2} />
                            </group>
                            <group visible={activeLogo === 3}>
                                <TSLogo scale={1.1} />
                            </group>

                            {/* Backend Group */}
                            <group visible={activeLogo === 4}>
                                <NodeLogo scale={1.1} />
                            </group>
                            <group visible={activeLogo === 5}>
                                <PostgreSQLLogo scale={1.3} />
                            </group>

                            {/* Tools Group */}
                            <group visible={activeLogo === 6}>
                                <GitLogo scale={1.0} />
                            </group>
                            <group visible={activeLogo === 7}>
                                <FigmaLogo scale={0.6} />
                            </group>
                            <group visible={activeLogo === 8}>
                                <ViteLogo scale={0.8} />
                            </group>

                        </Canvas>
                    </div>

                    {/* RIGHT: Skills Grid */}
                    <div className="grid grid-cols-1 gap-6">
                        {skills.map((category, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: idx * 0.2 }}
                                viewport={{ once: true }}
                                className="bg-zinc-900/30 backdrop-blur-sm border border-white/5 rounded-2xl p-8 hover:border-white/20 transition-all duration-500 group"
                            >
                                <h3 className="text-2xl font-bold mb-6 text-zinc-300 group-hover:text-white transition-colors">
                                    {category.category}
                                </h3>

                                <div className="space-y-4">
                                    {category.items.map((skill, sIdx) => (
                                        <div key={sIdx} className="w-full">
                                            <div className="flex justify-between items-end mb-2">
                                                <span className="font-semibold text-zinc-400 group-hover:text-zinc-200 transition-colors">
                                                    {skill.name}
                                                </span>
                                                <span className="text-xs text-zinc-600 group-hover:text-zinc-400">
                                                    {skill.level}
                                                </span>
                                            </div>
                                            <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ scaleX: 0 }}
                                                    whileInView={{ scaleX: 1 }}
                                                    transition={{ duration: 1, delay: 0.5 + (sIdx * 0.1) }}
                                                    viewport={{ once: true }}
                                                    className={`h-full bg-white origin-left`}
                                                    style={{
                                                        width: skill.level === 'Expert' ? '95%' : skill.level === 'Advanced' ? '85%' : skill.level === 'Intermediate' ? '70%' : '50%',
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Skills;
