"use client";

import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 80,
            damping: 20,
            mass: 1,
        },
    },
};

const rightContentVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.2, // Smoother timing for entrance
        },
    },
};

export default function Hero() {
    return (
        <section className="relative w-full bg-white overflow-hidden py-16 lg:py-24">
            {/* Subtle Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
                <motion.div
                    animate={{
                        y: [0, -20, 0],
                        x: [0, 15, 0],
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[-10%] sm:top-[-20%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-50/80 blur-[80px]"
                />
                <motion.div
                    animate={{
                        y: [0, 20, 0],
                        x: [0, -15, 0],
                    }}
                    transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-50/80 blur-[80px]"
                />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-16">
                    {/* Left Column: Text Content */}
                    <motion.div
                        className="flex-1 w-full text-center lg:text-left z-10 flex flex-col items-center lg:items-start lg:pt-8"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                    >
                        {/* Headline */}
                        <motion.h1
                            variants={itemVariants}
                            className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight mb-6"
                        >
                            Next-Gen <span className="text-blue-600">Expertise</span>
                            <br />
                            For Your <span className="text-blue-600">Enterprise</span>
                        </motion.h1>

                        {/* Supporting Paragraph */}
                        <motion.p
                            variants={itemVariants}
                            className="text-lg md:text-xl lg:text-2xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8"
                        >
                            Cultivate high-performance teams
                            <br className="hidden sm:block" />
                            through expert learning.
                        </motion.p>

                        {/* Features Row */}
                        <motion.div
                            variants={itemVariants}
                            className="flex flex-col sm:flex-row flex-wrap items-center lg:items-start justify-center lg:justify-start gap-4 sm:gap-6 lg:gap-8 mb-10 w-full"
                        >
                            {[
                                "Tailored Solutions",
                                "Industry Insights",
                                "Expert Guidance",
                            ].map((feature, i) => (
                                <div key={i} className="flex items-center justify-center gap-3 text-slate-800 font-medium text-base sm:text-lg">
                                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                                        <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </motion.div>

                        {/* CTA Button */}
                        <motion.div variants={itemVariants} className="w-full sm:w-auto mt-2">
                            <motion.button
                                whileHover={{ scale: 1.03, boxShadow: "0 10px 25px -5px rgba(37, 99, 235, 0.4)" }}
                                whileTap={{ scale: 0.97 }}
                                className="w-full sm:w-auto px-10 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl shadow-lg transition-all duration-200"
                            >
                                Enquire Now
                            </motion.button>
                        </motion.div>
                    </motion.div>

                    {/* Right Column: Premium Animated Dashboard Illustration */}
                    <motion.div
                        className="flex-1 w-full max-w-md mx-auto lg:max-w-none relative z-10 mt-8 lg:mt-0"
                        variants={rightContentVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                    >
                        {/* Monitor & floating elements container */}
                        <motion.div
                            animate={{ y: [-8, 8, -8] }}
                            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                            className="relative w-full aspect-[4/3] flex items-center justify-center lg:p-8"
                        >
                            {/* Decorative soft blurred background blobs specific to right side */}
                            <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
                                {/* Desktop complex blobs */}
                                <motion.div animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} className="hidden md:block absolute w-[60%] h-[60%] bg-blue-300/30 rounded-full blur-3xl right-[10%] top-[10%]" />
                                <motion.div animate={{ scale: [1, 1.1, 1], rotate: [0, -5, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} className="hidden md:block absolute w-[50%] h-[50%] bg-indigo-300/20 rounded-full blur-3xl left-[10%] bottom-[10%]" />

                                {/* Mobile simplified static blob */}
                                <div className="absolute w-[80%] h-[80%] bg-blue-300/20 rounded-full blur-2xl md:hidden" />
                            </div>

                            {/* Center Monitor Screen */}
                            <motion.div
                                className="relative w-full h-full bg-white rounded-2xl shadow-xl lg:shadow-2xl overflow-hidden border-4 lg:border-[6px] border-slate-100 z-10 flex flex-col"
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                            >
                                {/* Monitor Header (macOS style dots) */}
                                <div className="h-6 lg:h-8 bg-slate-50 border-b border-slate-100 flex items-center px-3 lg:px-4 gap-1.5 lg:gap-2 shrink-0">
                                    <div className="w-2 lg:w-2.5 h-2 lg:h-2.5 rounded-full bg-slate-300" />
                                    <div className="w-2 lg:w-2.5 h-2 lg:h-2.5 rounded-full bg-slate-300" />
                                    <div className="w-2 lg:w-2.5 h-2 lg:h-2.5 rounded-full bg-slate-300" />
                                </div>

                                {/* Dashboard Content */}
                                <div className="flex-1 p-3 sm:p-5 lg:p-6 bg-slate-50/50 flex flex-col gap-3 lg:gap-4">
                                    {/* Top Metrics Row */}
                                    <div className="flex gap-3 lg:gap-4 h-12 lg:h-16 shrink-0">
                                        <div className="flex-1 bg-white rounded-lg lg:rounded-xl shadow-sm border border-slate-100 p-2 lg:p-3 flex flex-col justify-between">
                                            <div className="h-1.5 lg:h-2 w-6 lg:w-8 bg-slate-200 rounded-full" />
                                            <div className="h-2 lg:h-3 w-12 lg:w-16 bg-blue-600 rounded-full" />
                                        </div>
                                        <div className="flex-1 bg-white rounded-lg lg:rounded-xl shadow-sm border border-slate-100 p-2 lg:p-3 flex flex-col justify-between">
                                            <div className="h-1.5 lg:h-2 w-6 lg:w-8 bg-slate-200 rounded-full" />
                                            <div className="h-2 lg:h-3 w-10 lg:w-12 bg-indigo-500 rounded-full" />
                                        </div>
                                        <div className="flex-1 hidden md:flex bg-white rounded-lg lg:rounded-xl shadow-sm border border-slate-100 p-2 lg:p-3 flex-col justify-between">
                                            <div className="h-1.5 lg:h-2 w-6 lg:w-8 bg-slate-200 rounded-full" />
                                            <div className="h-2 lg:h-3 w-10 lg:w-14 bg-purple-500 rounded-full" />
                                        </div>
                                    </div>

                                    {/* Main Chart Area */}
                                    <div className="flex-1 flex gap-3 lg:gap-4">
                                        {/* Line Graph Area */}
                                        <div className="flex-[2] md:flex-[2] bg-white rounded-lg lg:rounded-xl shadow-sm border border-slate-100 p-3 lg:p-4 relative overflow-hidden flex flex-col">
                                            <div className="h-2 lg:h-2.5 w-16 lg:w-24 bg-slate-200 rounded-full mb-2 lg:mb-4 shrink-0" />
                                            <div className="flex-1 w-full relative mt-2 lg:mt-2">
                                                {/* Live Graph Line Animation */}
                                                <svg viewBox="0 0 100 50" className="absolute inset-0 w-full h-full text-blue-600 overflow-visible" preserveAspectRatio="none">
                                                    {/* Background gradient under line */}
                                                    <motion.path
                                                        d="M0,45 Q15,25 30,35 T60,20 T80,25 T100,5 L100,50 L0,50 Z"
                                                        fill="url(#chart-gradient)"
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        transition={{ duration: 1, delay: 0.5 }}
                                                    />
                                                    <defs>
                                                        <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
                                                            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                                                        </linearGradient>
                                                    </defs>

                                                    {/* The Animated Line */}
                                                    <motion.path
                                                        d="M0,45 Q15,25 30,35 T60,20 T80,25 T100,5"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="3.5"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        initial={{ pathLength: 0 }}
                                                        animate={{ pathLength: 1 }}
                                                        transition={{
                                                            duration: 4,
                                                            repeat: Infinity,
                                                            repeatDelay: 1,
                                                            ease: "easeInOut"
                                                        }}
                                                    />
                                                </svg>
                                            </div>
                                        </div>

                                        {/* Sidebar Chart Area */}
                                        <div className="flex-1 flex flex-col gap-3 lg:gap-4">
                                            {/* Bar Chart */}
                                            <div className="flex-1 bg-white rounded-lg lg:rounded-xl shadow-sm border border-slate-100 p-2 flex flex-col justify-end gap-1 items-center">
                                                <div className="w-full h-full flex items-end justify-between px-1 gap-1">
                                                    <motion.div animate={{ height: ["30%", "60%", "30%"] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="w-full bg-blue-200 rounded-t-sm" />
                                                    <motion.div animate={{ height: ["40%", "80%", "40%"] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }} className="w-full bg-blue-500 rounded-t-sm" />
                                                    <motion.div animate={{ height: ["50%", "30%", "50%"] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }} className="w-full bg-indigo-400 rounded-t-sm" />
                                                </div>
                                            </div>

                                            {/* Pie Chart */}
                                            <div className="flex-1 bg-white rounded-lg lg:rounded-xl shadow-sm border border-slate-100 p-2 flex items-center justify-center relative overflow-hidden">
                                                <motion.div
                                                    animate={{ rotate: 360 }}
                                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                                    className="w-10 lg:w-12 h-10 lg:h-12 rounded-full border-[3px] lg:border-4 border-slate-100 border-t-indigo-500 border-r-indigo-500 relative flex items-center justify-center transform"
                                                >
                                                    <div className="w-5 lg:w-6 h-5 lg:h-6 bg-blue-50 rounded-full" />
                                                </motion.div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Floating Mini Card on Right (Hidden on mobile for clarity) */}
                            <motion.div
                                animate={{ y: [-5, 5, -5] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute -right-4 sm:-right-8 top-1/4 w-32 sm:w-40 bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-slate-100 p-3 z-20 hidden md:flex flex-col gap-2 pointer-events-none"
                            >
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                                        <svg className="w-3 h-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                        </svg>
                                    </div>
                                    <div className="h-2 w-12 bg-slate-200 rounded-full" />
                                </div>
                                <div className="h-3 w-16 bg-slate-800 rounded-full" />
                                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mt-1">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: "85%" }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
                                        className="h-full bg-green-500"
                                    />
                                </div>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
