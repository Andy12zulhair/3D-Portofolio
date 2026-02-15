import React from 'react';
import { motion } from 'framer-motion';

const projects = [
    {
        title: "E-Commerce Platform",
        image: "/Project/Ecommerce-Web.png",
        description: "A full-featured online store with cart functionality, payment gateway integration, and a responsive design for seamless shopping experiences.",
        tech: ["React", "Node.js", "PostgreSQL"]
    },
    {
        title: "TMS Elite System",
        image: "/Project/TMS-elite.png",
        description: "Transportation Management System designed to optimize logistics, track shipments in real-time, and manage fleet operations efficiently.",
        tech: ["Vue.js", "Express", "MongoDB"]
    },
    {
        title: "Data Analysis Dashboard",
        image: "/Project/data-analysis.png",
        description: "Interactive dashboard for visualizing complex datasets, featuring dynamic charts, filtering options, and export capabilities for data-driven decisions.",
        tech: ["Python", "Pandas", "D3.js"]
    },
    {
        title: "AI Face Editor",
        image: "/Project/face-editor.png",
        description: "AI-powered tool for facial feature editing and enhancement, allowing users to retouch photos with professional-grade results automatically.",
        tech: ["Python", "OpenCV", "TensorFlow"]
    }
];

const certificates = [
    "/Sertifikat/Sertifikat1.png",
    "/Sertifikat/Sertifikat2.png",
    "/Sertifikat/Sertifikat3.png",
    "/Sertifikat/Sertifikat4.png",
    "/Sertifikat/Sertifikat5.png"
];

const Projects = () => {
    // Duplicate certificates for seamless loop
    const loopedCertificates = [...certificates, ...certificates];

    return (
        <section id="projects" className="w-full min-h-screen bg-black text-white px-10 py-20 relative overflow-hidden flex flex-col items-center">
            {/* Anchor for 'Work' link */}
            <div id="work" className="absolute top-0" />

            {/* Animated Background Glows */}
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[10%] left-[20%] w-[400px] h-[400px] bg-green-900/20 rounded-full blur-[100px] -z-10"
            />
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-blue-900/20 rounded-full blur-[100px] -z-10"
            />

            <div className="max-w-5xl mx-auto w-full">

                {/* PROJECTS SECTION */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="mb-32"
                >
                    <h2 className="text-5xl font-bold mb-16 text-center">
                        Featured <span className="text-zinc-500">Projects</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {projects.map((project, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: idx * 0.1, ease: "easeOut" }}
                                whileHover={{ y: -5, scale: 1.02, transition: { duration: 0.1 } }}
                                className="group relative bg-zinc-900/50 border border-white/5 rounded-3xl overflow-hidden hover:border-blue-500/30 shadow-lg hover:shadow-blue-900/20"
                            >
                                {/* Image Container */}
                                <div className="h-[250px] overflow-hidden relative">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                            className="border border-white/30 px-8 py-3 rounded-full text-white hover:bg-white hover:text-black transition-colors font-semibold"
                                        >
                                            View Case Study
                                        </motion.button>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 relative">
                                    <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors duration-300">{project.title}</h3>
                                    <p className="text-zinc-400 mb-6 line-clamp-2">
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((t, i) => (
                                            <span key={i} className="text-xs font-medium px-3 py-1 bg-white/5 rounded-full border border-white/5 text-zinc-300 group-hover:border-blue-500/30 group-hover:text-blue-200 transition-colors duration-300">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* CERTIFICATES SECTION */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="overflow-hidden"
                >
                    <h2 className="text-4xl font-bold mb-12 text-center">
                        Certifications <span className="text-zinc-500">& Awards</span>
                    </h2>

                    {/* Infinite Marquee Container */}
                    <div className="relative w-full overflow-hidden mask-linear-gradient">
                        {/* Gradient Masks for edges */}
                        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-black to-transparent" />
                        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-black to-transparent" />

                        <motion.div
                            className="flex gap-6 w-max"
                            animate={{ x: ["0%", "-50%"] }}
                            transition={{
                                repeat: Infinity,
                                ease: "linear",
                                duration: 25 // Speed of scroll
                            }}
                        >
                            {loopedCertificates.map((cert, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ scale: 1.05, filter: "brightness(1.2)" }}
                                    className="relative shrink-0 w-[300px] aspect-[4/3] bg-zinc-800 rounded-xl overflow-hidden border border-white/5 hover:border-white/30 transition-all shadow-lg cursor-pointer"
                                >
                                    <img
                                        src={cert}
                                        alt={`Certificate ${idx + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                    {/* Reflection Shine Effect */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 hover:opacity-100 pointer-events-none transition-opacity duration-500" />
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Projects;
