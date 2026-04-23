"use client";

import React, { useState } from "react";

const cardsData = [
    {
        id: 1,
        title: "Program Specific",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop",
        description: "Certificate, Executive, Post Graduate Certificate",
    },
    {
        id: 2,
        title: "Industry Specific",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=600&auto=format&fit=crop",
        description: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
    },
    {
        id: 3,
        title: "Topic Specific",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
        description: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
    },
    {
        id: 4,
        title: "Level Specific",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop",
        description: "Senior Leadership, Mid-Career Professionals, Freshers",
    },
];

export default function CourseSegmentation() {
    const [activeSlide, setActiveSlide] = useState(0);

    return (
        <section className="w-full bg-white py-16 lg:py-24 font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="text-center mb-12 lg:mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                        Tailored <span className="text-blue-600">Course Segmentation</span>
                    </h2>
                    <p className="text-lg lg:text-xl text-slate-600 font-medium">
                        Explore <span className="text-blue-600">Custom-fit Courses</span> Designed to Address Every Professional Focus
                    </p>
                </div>

                {/* Desktop Layout - 4 Column Grid */}
                <div className="hidden lg:grid lg:grid-cols-4 gap-8">
                    {cardsData.map((card) => (
                        <div
                            key={card.id}
                            className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-[0_4px_15px_-5px_rgba(0,0,0,0.08)] hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full"
                        >
                            <div className="w-full h-48 overflow-hidden relative">
                                <img
                                    src={card.image}
                                    alt={card.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6 text-center flex-grow flex flex-col justify-center items-center">
                                <h3 className="text-xl font-bold text-blue-700 mb-3 group-hover:text-blue-600 transition-colors">
                                    {card.title}
                                </h3>
                                <p className="text-slate-600 font-medium leading-relaxed">
                                    {card.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Mobile Layout - Slider / Carousel */}
                <div className="lg:hidden w-full relative">
                    <div className="overflow-hidden bg-transparent py-4">
                        <div
                            className="flex transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
                            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
                        >
                            {cardsData.map((card) => (
                                <div key={card.id} className="min-w-full w-full px-4 flex-shrink-0">
                                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-[0_8px_25px_-5px_rgba(0,0,0,0.1)] flex flex-col h-full mx-auto max-w-sm">
                                        <div className="w-full h-52 sm:h-60 overflow-hidden relative">
                                            <img
                                                src={card.image}
                                                alt={card.title}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="p-8 text-center flex-grow flex flex-col justify-center items-center">
                                            <h3 className="text-2xl sm:text-xl font-bold text-blue-700 mb-3">
                                                {card.title}
                                            </h3>
                                            <p className="text-slate-600 font-medium leading-relaxed">
                                                {card.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Dot Navigation */}
                    <div className="flex justify-center items-center space-x-3 mt-6">
                        {cardsData.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveSlide(index)}
                                aria-label={`Go to slide ${index + 1}`}
                                className={`w-3 h-3 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${activeSlide === index
                                        ? "bg-blue-600 w-8 sm:w-6"
                                        : "bg-slate-300 hover:bg-slate-400"
                                    }`}
                            />
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
