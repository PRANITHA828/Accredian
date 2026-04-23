import React from "react";
import { MonitorCheck, MonitorX, GraduationCap, Briefcase } from "lucide-react";

export default function StrategicSkillEnhancement() {
    const audienceTypes = [
        {
            icon: <MonitorCheck className="w-8 h-8 lg:w-10 lg:h-10 text-white stroke-[1.5]" />,
            title: "Tech Professionals",
            description: "Enhance expertise, embrace tech, drive innovation.",
        },
        {
            icon: <MonitorX className="w-8 h-8 lg:w-10 lg:h-10 text-white stroke-[1.5]" />,
            title: "Non-Tech Professionals",
            description: "Adapt digitally, collaborate in tech environments.",
        },
        {
            icon: <GraduationCap className="w-8 h-8 lg:w-10 lg:h-10 text-white stroke-[1.5]" />,
            title: "Emerging Professionals",
            description: "Develop powerful skills for rapid career growth.",
        },
        {
            icon: <Briefcase className="w-8 h-8 lg:w-10 lg:h-10 text-white stroke-[1.5]" />,
            title: "Senior Professionals",
            description: "Strengthen leadership, enhance strategic decisions.",
        },
    ];

    return (
        <section className="w-full bg-white py-16 lg:py-24 font-sans px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 rounded-[2.5rem] overflow-hidden shadow-2xl relative">

                    {/* Decorative background elements */}
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl pointer-events-none" />

                    {/* Two-column Layout inside Blue Container */}
                    <div className="flex flex-col lg:flex-row relative z-10 w-full h-full p-8 sm:p-12 lg:p-16">

                        {/* Left Side */}
                        <div className="flex flex-col flex-1 lg:pr-12 text-white">
                            <div className="mb-8 lg:mb-auto">
                                <span className="inline-block py-1.5 px-4 rounded-full bg-blue-600/50 text-blue-100 font-semibold text-sm mb-4 border border-blue-500/50 backdrop-blur-sm tracking-wide">
                                    Who Should Join?
                                </span>
                                <h2 className="text-4xl lg:text-[2.75rem] font-bold leading-tight mb-6">
                                    Strategic Skill Enhancement
                                </h2>
                                <p className="text-blue-100 text-lg lg:text-xl font-medium max-w-md leading-relaxed hidden lg:block">
                                    A program crafted to fuel continuous learning and equip varied professional segments with the essential skills to thrive and lead in today’s landscape.
                                </p>
                            </div>

                            {/* Large professional people image at bottom left (Desktop mostly, hidden on strict mobile, visible on mid sizes below content) */}
                            <div className="hidden sm:block mt-12 lg:mt-6 w-full max-w-md mx-auto lg:mx-0 relative h-64 lg:h-72 overflow-hidden rounded-2xl shadow-xl border border-blue-500/30">
                                {/* Fallback image if transparent PNG isn't provided, using nice unsplash placeholder */}
                                <img
                                    src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=800&auto=format&fit=crop"
                                    alt="Professionals collaborating"
                                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                                />
                                {/* Bottom inner fade gradient to blend in */}
                                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-blue-900/90 to-transparent pointer-events-none" />
                            </div>
                        </div>

                        {/* Right Side: 2x2 grid of audience cards */}
                        <div className="flex-1 mt-10 lg:mt-0">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 h-full">
                                {audienceTypes.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex flex-col justify-start p-6 lg:p-8 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 group cursor-pointer"
                                    >
                                        <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-xl bg-blue-500/40 flex items-center justify-center mb-5 lg:mb-6 shadow-sm border border-blue-400/50 group-hover:scale-110 transition-transform duration-300">
                                            {item.icon}
                                        </div>
                                        <h3 className="text-white text-xl font-bold mb-2 lg:mb-3">
                                            {item.title}
                                        </h3>
                                        <p className="text-blue-100 text-[15px] sm:text-base leading-relaxed font-medium">
                                            {item.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
