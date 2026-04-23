import React from "react";
import { BarChart3, Monitor, MonitorPlay } from "lucide-react";

export default function DeliverResults() {
    const steps = [
        {
            id: 1,
            title: "Skill Gap Analysis",
            description: "Assess team skill gaps and developmental needs.",
            icon: <BarChart3 className="w-8 h-8 text-white" />,
        },
        {
            id: 2,
            title: "Customized Training Plan",
            description: "Create a tailored roadmap addressing organizational goals.",
            icon: <Monitor className="w-8 h-8 text-white" />,
        },
        {
            id: 3,
            title: "Flexible Program Delivery",
            description: "Deliver adaptable programs aligned with industry and organizational needs.",
            icon: <MonitorPlay className="w-8 h-8 text-white" />,
        },
    ];

    return (
        <section className="w-full bg-white py-16 lg:py-24 font-sans px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">

                {/* Header Section */}
                <div className="text-center mb-16 lg:mb-24">
                    <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4 px-2">
                        How We <span className="text-blue-600">Deliver Results</span> That Matter?
                    </h2>
                    <p className="text-lg lg:text-xl text-slate-600 font-medium px-2">
                        A Structured Three-Step Approach to <span className="text-blue-600">Skill Development</span>
                    </p>
                </div>

                {/* Cards Layout */}
                <div className="flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-8 max-w-5xl mx-auto pt-8">
                    {steps.map((step) => (
                        <div
                            key={step.id}
                            className="relative w-full max-w-sm lg:flex-1 bg-slate-50 border border-blue-200 rounded-2xl shadow-[0_8px_30px_-5px_rgba(37,99,235,0.1)] hover:shadow-[0_12px_40px_-5px_rgba(37,99,235,0.2)] hover:-translate-y-2 transition-all duration-300 p-8 pt-14 flex flex-col items-center text-center group"
                        >
                            {/* Left Accent Bar */}
                            <div className="absolute inset-y-6 left-0 w-1 bg-blue-500 rounded-r-md opacity-30 group-hover:opacity-100 transition-opacity duration-300" />

                            {/* Right Accent Bar */}
                            <div className="absolute inset-y-6 right-0 w-1 bg-blue-500 rounded-l-md opacity-30 group-hover:opacity-100 transition-opacity duration-300" />

                            {/* Top-left Number Badge */}
                            <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-sm shadow-sm">
                                0{step.id}
                            </div>

                            {/* Top-center Floating Icon */}
                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-blue-600 border-[6px] border-white shadow-md flex items-center justify-center group-hover:bg-blue-700 transition-colors duration-300">
                                {step.icon}
                            </div>

                            {/* Card Content */}
                            <h3 className="text-xl lg:text-2xl font-bold text-slate-800 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                                {step.title}
                            </h3>
                            <p className="text-slate-600 font-medium leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
