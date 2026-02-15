import React, { useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

const experiences = [
    {
        type: "Education",
        title: "Bachelor of Informatics Engineering",
        institution: "Universitas Teknologi Akba Makassar",
        period: "2017 - 2023",
        description: "Focused on Software Engineering, Web Development, and Algorithm Design. Graduated with a strong foundation in computer science principles.",
        color: "#61DAFB" // React Blue-ish
    },
    {
        type: "Work",
        title: "Freelance Web Developer",
        institution: "Self-Employed",
        period: "2023 - Present",
        description: "Developing modern, responsive websites for various clients. Specializing in React, Tailwind CSS, and 3D interactive experiences using Three.js.",
        color: "#F05032" // Git Orange-ish
    }
];

const Experience = () => {
    return (
        <section id="experience" className="w-full min-h-screen bg-black text-white px-10 py-20 relative overflow-hidden flex flex-col items-center">
            {/* Background Elements */}
            <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-indigo-900/20 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-pink-900/20 rounded-full blur-[120px] -z-10" />

            <div className="max-w-5xl mx-auto w-full">
                <h2 className="text-5xl font-bold mb-20 text-center">
                    My <span className="text-zinc-500">Journey</span>
                </h2>

                <div className="relative">
                    {/* Vertical Line */}
                    {/* Vertical Line */}
                    <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: '100%' }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        viewport={{ once: true }}
                        className="absolute left-0 md:left-1/2 w-1 bg-gradient-to-b from-transparent via-zinc-700 to-transparent -translate-x-1/2 hidden md:block"
                    />

                    <div className="space-y-16">
                        {experiences.map((exp, idx) => (
                            <div key={idx} className={`relative flex flex-col md:flex-row ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''} items-center w-full`}>

                                {/* Padding for the other side */}
                                <div className="flex-1 hidden md:block" />

                                {/* Center Dot */}
                                <div className="absolute left-0 md:left-1/2 w-6 h-6 rounded-full border-4 border-black z-10 -translate-x-1/2 mt-6 md:mt-0"
                                    style={{ backgroundColor: exp.color, top: '0%' }}
                                />

                                {/* Content Card */}
                                <div className="flex-1 w-full pl-10 md:pl-0 md:px-10">
                                    <div className="bg-zinc-900/50 backdrop-blur-md border border-white/5 p-8 rounded-2xl hover:border-white/20 transition-all duration-300 hover:transform hover:-translate-y-2 shadow-xl group">
                                        <div className="flex flex-col gap-2 mb-4">
                                            <span className="text-sm font-bold uppercase tracking-wider" style={{ color: exp.color }}>
                                                {exp.type}
                                            </span>
                                            <h3 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-400 transition-all">
                                                {exp.title}
                                            </h3>
                                            <div className="flex justify-between items-center text-zinc-400 text-sm">
                                                <span>{exp.institution}</span>
                                                <span>{exp.period}</span>
                                            </div>
                                        </div>
                                        <p className="text-zinc-400 leading-relaxed">
                                            {exp.description}
                                        </p>
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
