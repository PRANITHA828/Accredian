"use client";

import React, { useState } from "react";
import { Headset, ArrowRight, Quote } from "lucide-react";

const testimonials = [
    {
        id: 1,
        company: "ADP",
        quote: "We would like to thank Accredian for the wonderful support and beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the process.",
    },
    {
        id: 2,
        company: "Bayer",
        quote: "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are exceeded, providing reliable support and high-quality service throughout the journey.",
    },
    {
        id: 3,
        company: "HCL",
        quote: "A trusted learning partner that helped us scale impactful workforce development programs with measurable outcomes.",
    },
];

export default function TestimonialsCTA() {
    const [activeSlide, setActiveSlide] = useState(0);

    return (
        <section className="w-full bg-white py-16 lg:py-24 font-sans px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div className="max-w-7xl mx-auto">

                {/* ===================== */}
                {/* SECTION 1: TESTIMONIALS */}
                {/* ===================== */}
                <div className="mb-20 lg:mb-32">
                    {/* Heading */}
                    <div className="text-center mb-12 lg:mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4 px-2">
                            Testimonials from <span className="text-blue-600">Our Partners</span>
                        </h2>
                        <p className="text-lg lg:text-xl text-slate-600 font-medium px-2">
                            What <span className="text-blue-600">Our Clients</span> Are Saying
                        </p>
                    </div>

                    <div className="relative max-w-5xl mx-auto">

                        {/* Desktop Layout (Grid of 2, 3rd hidden or shown via slider) OR we can use responsive transform slider */}
                        <div className="overflow-hidden p-2 sm:p-4">
                            <div
                                className="flex transition-transform duration-500 ease-in-out gap-4 sm:gap-6 lg:gap-8"
                                style={{
                                    // Mobile: move 100% per slide. Desktop: move 50% per slide (plus gap calc, but we can just use 100% of container width via flex basis) 
                                    transform: `translateX(calc(-${activeSlide} * 100% - ${activeSlide} * 1.5rem))`
                                }}
                            >
                                {testimonials.map((t) => (
                                    <div
                                        key={t.id}
                                        className="w-full flex-shrink-0 lg:w-[calc(50%-1rem)] bg-white border border-slate-200 rounded-2xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.08)] p-8 sm:p-10 relative group"
                                    >
                                        <Quote className="absolute top-6 right-6 w-12 h-12 text-blue-50 opacity-50 group-hover:opacity-100 group-hover:text-blue-100 transition-colors duration-300 pointer-events-none" />

                                        {/* Logo Area */}
                                        <div className="mb-8">
                                            <span className="inline-block px-5 py-2 bg-slate-50 border border-slate-100 rounded-lg text-lg font-black text-slate-800 tracking-wider">
                                                {t.company}
                                            </span>
                                        </div>

                                        <p className="text-lg sm:text-xl text-slate-700 font-medium leading-relaxed italic relative z-10">
                                            "{t.quote}"
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Pagination Dots (Mobile 3 dots, Desktop 2 dots) */}
                        <div className="flex justify-center items-center space-x-3 mt-8">
                            {/* For mobile, we have 3 slides. For desktop, 2 slides fit in view, so we only need 2 positions to see all 3. */}
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveSlide(index)}
                                    className={`w-3 h-3 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${activeSlide === index
                                            ? "bg-blue-600 w-8 sm:w-6"
                                            : "bg-slate-300 hover:bg-slate-400"
                                        } ${index === 2 ? "lg:hidden" : ""}`} // Hide 3rd dot on desktop
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>


                {/* ===================== */}
                {/* SECTION 2: CTA BANNER */}
                {/* ===================== */}
                <div className="relative w-full bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 rounded-[2rem] p-8 sm:p-12 lg:px-16 overflow-hidden shadow-2xl">

                    {/* Abstract Circular Background Shapes */}
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 border-[40px] border-white/5 rounded-full pointer-events-none" />
                    <div className="absolute bottom-0 left-[10%] -mb-24 w-80 h-80 border-[30px] border-white/5 rounded-full pointer-events-none" />
                    <div className="absolute top-1/2 left-[40%] w-32 h-32 bg-blue-500/30 rounded-full blur-3xl pointer-events-none" />

                    {/* Banner Content Container */}
                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between text-center lg:text-left gap-8 lg:gap-12 w-full h-full">

                        {/* Left: Icon Box + Center: Text Content */}
                        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8 flex-1">
                            {/* Icon Box */}
                            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-inner flex-shrink-0">
                                <Headset className="w-10 h-10 sm:w-12 sm:h-12 text-white stroke-[1.5]" />
                            </div>

                            {/* Text Content */}
                            <div>
                                <h3 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-white mb-2 sm:mb-3 leading-tight">
                                    Want to Learn More About Our Training Solutions?
                                </h3>
                                <p className="text-blue-100 text-lg lg:text-xl font-medium">
                                    Get Expert Guidance for Your Team’s Success!
                                </p>
                            </div>
                        </div>

                        {/* Right: Button */}
                        <div className="flex-shrink-0 w-full lg:w-auto">
                            <button className="w-full sm:w-auto px-8 sm:px-10 py-4 bg-white text-blue-700 font-bold text-lg rounded-full shadow-[0_8px_25px_-5px_rgba(0,0,0,0.2)] hover:shadow-[0_15px_35px_-5px_rgba(0,0,0,0.3)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group">
                                Contact Us
                                <ArrowRight className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}
