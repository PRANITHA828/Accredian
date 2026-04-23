"use client";

import React, { useState, useEffect } from "react";
import { ChevronDown, ChevronUp, ArrowRight } from "lucide-react";

const faqData = [
    {
        id: "course",
        category: "About the Course",
        questions: [
            {
                q: "What types of corporate training programs does Accredian offer?",
                a: "Accredian provides industry-specific, customizable training programs tailored to organizational needs across leadership, tech, data, fintech, and digital business.",
            },
            {
                q: "What domain specializations are available?",
                a: "We offer expertise in Leadership Development, Tech & Data, Fintech, Digital Business, Product Innovation, Operations Management, and Generative AI.",
            },
            {
                q: "Can the courses be customized for specific industries or teams?",
                a: "Yes, programs can be tailored for industries, business units, and skill objectives.",
            },
        ],
    },
    {
        id: "delivery",
        category: "About the Delivery",
        questions: [
            {
                q: "Who are the instructors for these programs?",
                a: "Courses are delivered by industry leaders, experienced mentors, and domain experts with real-world insights.",
            },
            {
                q: "What formats are the programs delivered in?",
                a: "Programs are available online, offline, hybrid, cohort-based, and workshop formats.",
            },
            {
                q: "How is learner progress measured?",
                a: "Through assessments, projects, participation analytics, and completion reports.",
            },
        ],
    },
    {
        id: "misc",
        category: "Miscellaneous",
        questions: [
            {
                q: "Do you provide certifications?",
                a: "Yes, completion certificates are available for selected programs.",
            },
            {
                q: "How can we request a demo?",
                a: "Use the Enquire Now button to connect with our team.",
            },
            {
                q: "Is support available after training?",
                a: "Yes, post-training support and consultation can be provided.",
            },
        ],
    },
];

export default function FAQSection() {
    const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
    const [openQuestionIndex, setOpenQuestionIndex] = useState(0);

    // Reset to first question open whenever category changes
    useEffect(() => {
        setOpenQuestionIndex(0);
    }, [activeCategoryIndex]);

    const activeCategory = faqData[activeCategoryIndex];

    return (
        <section className="w-full bg-slate-50 py-16 lg:py-24 font-sans px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">

                {/* Header Section */}
                <div className="text-center mb-12 lg:mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4 px-2">
                        Frequently Asked <span className="text-blue-600">Questions</span>
                    </h2>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 max-w-6xl mx-auto">

                    {/* Left Side: Categories */}
                    <div className="lg:w-1/3 flex flex-col">
                        {/* Mobile Horizontal Tabs */}
                        <div className="lg:hidden w-full overflow-x-auto no-scrollbar scroll-smooth relative">
                            <div className="flex w-max space-x-3 px-1 pb-4">
                                {faqData.map((cat, idx) => (
                                    <button
                                        key={cat.id}
                                        onClick={() => setActiveCategoryIndex(idx)}
                                        className={`whitespace-nowrap px-6 py-3 rounded-xl font-bold transition-all duration-300 ${activeCategoryIndex === idx
                                                ? "bg-white text-blue-600 shadow-[0_4px_20px_-10px_rgba(37,99,235,0.2)] border border-blue-100"
                                                : "bg-transparent text-slate-500 border border-slate-200 hover:bg-slate-100"
                                            }`}
                                    >
                                        {cat.category}
                                    </button>
                                ))}
                            </div>
                            {/* Optional Right Arrow Indicator for Mobile Scroll */}
                            <div className="absolute right-0 top-0 bottom-4 w-12 bg-gradient-to-l from-slate-50 flex items-center justify-end pointer-events-none pr-1">
                                <ArrowRight className="w-4 h-4 text-slate-400 opacity-60" />
                            </div>
                        </div>

                        {/* Desktop Vertical Tabs */}
                        <div className="hidden lg:flex flex-col space-y-4">
                            {faqData.map((cat, idx) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveCategoryIndex(idx)}
                                    className={`text-left px-8 py-5 rounded-2xl font-bold text-lg transition-all duration-300 w-full ${activeCategoryIndex === idx
                                            ? "bg-white text-blue-600 shadow-[0_10px_35px_-10px_rgba(37,99,235,0.15)] border border-blue-50/50"
                                            : "bg-transparent text-slate-500 border border-slate-200 hover:border-slate-300 hover:bg-slate-100/50"
                                        }`}
                                >
                                    {cat.category}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right Side: Accordion List */}
                    <div className="lg:w-2/3">
                        <div className="flex flex-col space-y-4">
                            {activeCategory.questions.map((faq, idx) => {
                                const isOpen = openQuestionIndex === idx;
                                return (
                                    <div
                                        key={idx}
                                        className={`bg-white border rounded-2xl transition-all duration-300 overflow-hidden ${isOpen ? "border-blue-200 shadow-sm" : "border-slate-200"
                                            }`}
                                    >
                                        <button
                                            onClick={() => setOpenQuestionIndex(isOpen ? -1 : idx)}
                                            className="w-full text-left px-6 py-5 lg:px-8 lg:py-6 flex items-center justify-between gap-4 focus:outline-none"
                                        >
                                            <h3 className={`font-bold text-base lg:text-lg transition-colors ${isOpen ? "text-blue-600" : "text-slate-800"
                                                }`}>
                                                {faq.q}
                                            </h3>
                                            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? "bg-blue-50 text-blue-600" : "bg-slate-50 text-slate-400"
                                                }`}>
                                                {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                            </div>
                                        </button>

                                        <div
                                            className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] pb-6 lg:pb-8 opacity-100" : "grid-rows-[0fr] opacity-0"
                                                }`}
                                        >
                                            <div className="overflow-hidden">
                                                <p className="px-6 lg:px-8 text-slate-600 font-medium leading-relaxed">
                                                    {faq.a}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                </div>

                {/* Bottom Enquire Now Button */}
                <div className="mt-16 flex justify-center">
                    <button className="w-full sm:w-auto px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full shadow-[0_4px_15px_rgba(37,99,235,0.3)] hover:shadow-[0_8px_25px_rgba(37,99,235,0.4)] transition-all duration-300 transform hover:-translate-y-1">
                        Enquire Now
                    </button>
                </div>

            </div>
        </section>
    );
}
