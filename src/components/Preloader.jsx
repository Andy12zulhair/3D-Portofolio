import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = ({ setLoading }) => {

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-black text-white overflow-hidden"
        >
            <div className="text-center relative">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl md:text-6xl font-bold tracking-tighter"
                >
                    Andi Zulhair
                </motion.h1>

                <div className="mt-4 h-1 w-48 bg-zinc-800 rounded-full mx-auto overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        onAnimationComplete={() => setLoading(false)}
                        className="h-full bg-white"
                    />
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-2 text-xs text-zinc-500 uppercase tracking-widest"
                >
                    Loading Experience
                </motion.p>
            </div>
        </motion.div>
    );
};

export default Preloader;
