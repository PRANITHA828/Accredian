import React from "react";
import { Lightbulb, Monitor, Settings } from "lucide-react";

export default function CATFramework() {
    const steps = [
        {
            id: 1,
            title: "Concept",
            icon: <Lightbulb className="w-5 h-5 sm:w-8 sm:h-8 lg:w-12 lg:h-12 text-blue-600 mb-1 lg:mb-3 stroke-[1.5]" />,
            desc: "Foundational knowledge for deep subject understanding.",
            dotPos: "top-[-6px] lg:top-[-10px] left-1/2 -translate-x-1/2", // Dot position on the loop
        },
        {
            id: 2,
            title: "Application",
            icon: <Monitor className="w-5 h-5 sm:w-8 sm:h-8 lg:w-12 lg:h-12 text-blue-600 mb-1 lg:mb-3 stroke-[1.5]" />,
            desc: "Practical implementation through real-world scenarios.",
            dotPos: "bottom-[-6px] lg:bottom-[-10px] left-1/2 -translate-x-1/2",
        },
        {
            id: 3,
            title: "Tools",
            icon: <Settings className="w-5 h-5 sm:w-8 sm:h-8 lg:w-12 lg:h-12 text-blue-600 mb-1 lg:mb-3 stroke-[1.5]" />,
            desc: "Resources and techniques for effective skill mastery.",
            dotPos: "top-[-6px] lg:top-[-10px] left-1/2 -translate-x-1/2",
        },
    ];

    return (
        <section className="w-full bg-gradient-to-b from-slate-50 to-slate-100/50 py-12 sm:py-16 lg:py-24 font-sans overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-2 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="text-center mb-10 sm:mb-16 lg:mb-20 px-4">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-3 sm:mb-4">
                        The <span className="text-blue-600">CAT Framework</span>
                    </h2>
                    <p className="text-sm sm:text-lg lg:text-xl text-slate-600 font-medium">
                        Our Proven Approach to <span className="text-blue-600">Learning Excellence</span>
                    </p>
                </div>

                {/* Framework Roadmap Diagram */}
                <div className="relative w-full flex items-center justify-between lg:justify-center lg:gap-16 px-1 sm:px-4">

                    {/* Curved Connector SVG Path Background */}
                    <div className="absolute top-1/2 left-0 right-0 h-full -translate-y-1/2 z-0 opacity-40 pointer-events-none px-[15%] hidden lg:block">
                        <svg width="100%" height="100%" viewBox="0 0 1000 200" preserveAspectRatio="none" className="overflow-visible">
                            <path
                                d="M 0,100 C 250,200 250,0 500,100 C 750,200 750,0 1000,100"
                                fill="none"
                                stroke="#3B82F6"
                                strokeWidth="4"
                                strokeDasharray="12 12"
                            />
                        </svg>
                    </div>

                    {/* Simple Mobile Connector Line */}
                    <div className="absolute top-1/2 left-[10%] right-[10%] h-[3px] lg:h-[4px] bg-blue-300 border-dashed border-t-2 border-blue-400 z-0 lg:hidden -translate-y-1/2 opacity-60" />

                    {/* Circles */}
                    {steps.map((step) => (
                        <div
                            key={step.id}
                            className="relative z-10 w-[31%] max-w-[280px] aspect-square flex flex-col items-center justify-center p-1 sm:p-4 lg:p-8 rounded-full border-[3px] sm:border-[4px] lg:border-[8px] border-blue-500 bg-white shadow-[0_10px_30px_-10px_rgba(37,99,235,0.2)] hover:shadow-[0_15px_40px_-5px_rgba(37,99,235,0.3)] transition-all duration-300 group cursor-default hover:scale-105"
                        >
                            {/* Endpoint Dot on Loop */}
                            <div className={`absolute ${step.dotPos} w-2.5 h-2.5 sm:w-3 sm:h-3 lg:w-5 lg:h-5 bg-blue-600 rounded-full border-2 border-white shadow-sm ring-2 ring-blue-200 transition-transform duration-300 group-hover:scale-150`} />

                            {/* Content Box */}
                            <div className="w-full flex flex-col items-center justify-center text-center">
                                {step.icon}
                                <h3 className="font-extrabold text-[12px] sm:text-base lg:text-2xl text-slate-900 mb-0.5 sm:mb-1 lg:mb-2 uppercase tracking-wide group-hover:text-blue-600 transition-colors">
                                    {step.title}
                                </h3>
                                <p className="text-[8px] sm:text-[11px] lg:text-[15px] leading-[1.2] sm:leading-snug lg:leading-relaxed text-slate-500 font-medium px-1 lg:px-4">
                                    {step.desc}
                                </p>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}
