import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer className="w-full bg-black text-white pt-20 pb-10 relative overflow-hidden">
            {/* Top Gradient Divider */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-500 to-transparent opacity-30" />

            {/* Glow Effects */}
            <div className="absolute top-[-50%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-900/20 rounded-full blur-[100px] -z-10 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-10 flex flex-col items-center justify-center">

                {/* Main CTA / Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-b from-white to-zinc-600 bg-clip-text text-transparent">
                        Let's Build Something Amazing.
                    </h2>
                    <p className="text-zinc-400 max-w-lg mx-auto leading-relaxed">
                        Open for collaborations and new opportunities. Reach out and let's turn your ideas into reality.
                    </p>
                    <a
                        href="https://wa.me/6282152173510"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-8 px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                    >
                        Let's Connect via WhatsApp
                    </a>
                </motion.div>

                {/* Social Links & Copyright */}
                <div className="w-full border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-500">
                    <div className="flex gap-6">
                        <a href="https://github.com/Andy12zulhair" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors uppercase tracking-wider text-xs">
                            GitHub
                        </a>
                        <a href="https://www.linkedin.com/in/andi-zulhair-66b4911b6/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors uppercase tracking-wider text-xs">
                            LinkedIn
                        </a>
                        <a href="https://www.instagram.com/andizulhair/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors uppercase tracking-wider text-xs">
                            Instagram
                        </a>
                        <a href="https://x.com/andy_zulhair" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors uppercase tracking-wider text-xs">
                            Twitter
                        </a>
                    </div>

                    <p>&copy; {new Date().getFullYear()} Andi Zulhair. All Rights Reserved.</p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
