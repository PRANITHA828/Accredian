import React from "react";
import { Lightbulb, Brain, Users, BarChart3, Settings, Globe, CreditCard } from "lucide-react";

const expertiseDomains = [
    {
        title: "Product & Innovation Hub",
        icon: <Lightbulb className="w-8 h-8 lg:w-10 lg:h-10 stroke-[1.5]" />,
    },
    {
        title: "Gen-AI Mastery",
        icon: <Brain className="w-8 h-8 lg:w-10 lg:h-10 stroke-[1.5]" />,
    },
    {
        title: "Leadership Elevation",
        icon: <Users className="w-8 h-8 lg:w-10 lg:h-10 stroke-[1.5]" />,
    },
    {
        title: "Tech & Data Insights",
        icon: <BarChart3 className="w-8 h-8 lg:w-10 lg:h-10 stroke-[1.5]" />,
    },
    {
        title: "Operations Excellence",
        icon: <Settings className="w-8 h-8 lg:w-10 lg:h-10 stroke-[1.5]" />,
    },
    {
        title: "Digital Enterprise",
        icon: <Globe className="w-8 h-8 lg:w-10 lg:h-10 stroke-[1.5]" />,
    },
    {
        title: "Fintech Innovation Lab",
        icon: <CreditCard className="w-8 h-8 lg:w-10 lg:h-10 stroke-[1.5]" />,
    },
];

export default function DomainExpertise() {
    return (
        <section className="w-full bg-slate-50 py-16 lg:py-24 font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="text-center mb-12 lg:mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                        Our <span className="text-blue-600">Domain Expertise</span>
                    </h2>
                    <p className="text-lg lg:text-xl text-slate-600 font-medium">
                        <span className="text-blue-600">Specialized Programs</span> Designed to Fuel Innovation
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto">
                    {expertiseDomains.map((domain, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center justify-center p-6 lg:p-8 bg-white border border-slate-200 rounded-xl shadow-[0_4px_20px_-10px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_-10px_rgba(37,99,235,0.15)] hover:-translate-y-1.5 transition-all duration-300 w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.5rem)] group cursor-pointer"
                        >
                            <div className="w-16 h-16 lg:w-20 lg:h-20 mb-5 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                                {domain.icon}
                            </div>
                            <h3 className="text-center font-bold text-slate-800 text-sm sm:text-base lg:text-lg leading-snug group-hover:text-blue-600 transition-colors duration-300">
                                {domain.title}
                            </h3>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
