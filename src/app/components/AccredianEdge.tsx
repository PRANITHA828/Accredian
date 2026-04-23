import React from "react";
import { Settings, Trophy, Lightbulb, Monitor, Layers, TrendingUp, Clock } from "lucide-react";

const features = [
    {
        icon: <Settings className="w-5 h-5 lg:w-6 lg:h-6" />,
        title: "Tailored Solutions",
        description: "Programs customized to your organization's goals and challenges.",
    },
    {
        icon: <Trophy className="w-5 h-5 lg:w-6 lg:h-6" />,
        title: "Expert Guidance",
        description: "Learn from industry leaders with real-world success.",
    },
    {
        icon: <Lightbulb className="w-5 h-5 lg:w-6 lg:h-6" />,
        title: "Innovative Framework",
        description: "Proprietary methods for impactful, application-driven results.",
    },
    {
        icon: <Monitor className="w-5 h-5 lg:w-6 lg:h-6" />,
        title: "Advanced Technology",
        description: "State-of-the-art LMS for seamless learning experiences.",
    },
    {
        icon: <Layers className="w-5 h-5 lg:w-6 lg:h-6" />,
        title: "Diverse Offerings",
        description: "Courses across industries, skill levels, and emerging fields.",
    },
    {
        icon: <TrendingUp className="w-5 h-5 lg:w-6 lg:h-6" />,
        title: "Proven Impact",
        description: "Trusted by leading organizations for measurable ROI.",
    },
    {
        icon: <Clock className="w-5 h-5 lg:w-6 lg:h-6" />,
        title: "Flexible Delivery",
        description: "Online and offline options tailored to your needs.",
    },
];

export default function AccredianEdge() {
    return (
        <div className="w-full bg-white py-16 lg:py-24 font-sans overflow-hidden">

            {/* Header */}
            <div className="text-center mb-16 lg:mb-24 px-6">
                <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                    The <span className="text-blue-600">Accredian Edge</span>
                </h2>
                <p className="text-lg lg:text-xl text-slate-600 font-medium max-w-2xl mx-auto">
                    Key Aspects of <span className="text-blue-600">Our Strategic Training</span>
                </p>
            </div>

            <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative w-full">

                {/* ======================= */}
                {/* DESKTOP TIMELINE LAYOUT */}
                {/* ======================= */}
                <div className="hidden lg:flex relative items-center justify-between w-full h-[360px]">
                    {/* Main Connector Line */}
                    <div className="absolute top-1/2 left-[2%] right-[2%] h-[4px] bg-gradient-to-r from-blue-100 via-blue-300 to-blue-100 -translate-y-1/2 z-0 rounded-full" />

                    {features.map((item, idx) => {
                        const isTop = idx % 2 === 0;

                        return (
                            <div key={idx} className="relative z-10 flex flex-col items-center group w-48">

                                {/* Content above for even elements */}
                                <div
                                    className={`absolute w-56 p-5 bg-white border border-slate-100 rounded-2xl shadow-xl transition-all duration-300 opacity-90 group-hover:opacity-100 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] text-center ${isTop ? "bottom-14" : "hidden"
                                        }`}
                                >
                                    <h3 className="text-blue-900 font-bold text-base mb-2">{item.title}</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>

                                    {/* Decorative pointer arrow */}
                                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b border-r border-slate-100 rounded-sm transform rotate-45" />
                                </div>

                                {/* The Node */}
                                <div className="w-[66px] h-[66px] rounded-full bg-blue-50 border-[6px] border-white flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.2)] z-10 relative cursor-pointer group-hover:scale-110 group-hover:bg-blue-100 transition-all duration-300">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white shadow-inner">
                                        {item.icon}
                                    </div>
                                </div>

                                {/* Content below for odd elements */}
                                <div
                                    className={`absolute w-56 p-5 bg-white border border-slate-100 rounded-2xl shadow-xl transition-all duration-300 opacity-90 group-hover:opacity-100 group-hover:translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] text-center ${!isTop ? "top-14" : "hidden"
                                        }`}
                                >
                                    {/* Decorative pointer arrow */}
                                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-t border-l border-slate-100 rounded-sm transform rotate-45" />

                                    <h3 className="text-blue-900 font-bold text-base mb-2">{item.title}</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
                                </div>

                            </div>
                        );
                    })}
                </div>

                {/* ===================== */}
                {/* MOBILE WHEEL LAYOUT   */}
                {/* ===================== */}
              <div className="lg:hidden relative w-full h-[560px] sm:h-[620px]  overflow-hidden">
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="relative w-[320px] h-[320px] sm:w-[380px] sm:h-[380px]">

      {/* Rings */}
      <div className="absolute inset-10 border border-slate-200 rounded-full" />
      <div className="absolute inset-0 border border-dashed border-blue-100 rounded-full" />

      {/* Center Circle */}
      <div className="absolute left-1/2 top-1/2 w-28 h-28 sm:w-32 sm:h-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 border-4 border-white shadow-xl flex flex-col items-center justify-center z-20">
        <span className="text-white font-extrabold tracking-widest text-lg sm:text-xl">
          OUR
        </span>
        <span className="text-blue-200 font-extrabold tracking-widest text-lg sm:text-xl">
          USPS
        </span>
      </div>

      {features.map((item, idx) => {
        const angle = (360 / features.length) * idx - 90;
        const rad = (angle * Math.PI) / 180;

        const iconRadius = 110;

        // more spacing for text
        const textRadius = 182;

        const ix = Math.cos(rad) * iconRadius;
        const iy = Math.sin(rad) * iconRadius;

        const tx = Math.cos(rad) * textRadius;
        const ty = Math.sin(rad) * textRadius;

        // alignment by side
        const isLeft = tx < -30;
        const isRight = tx > 30;
        const isTop = ty < -120;
        const isBottom = ty > 120;

        return (
          <React.Fragment key={idx}>
            {/* Icon */}
            <div
              className="absolute left-1/2 top-1/2 z-10"
              style={{
                transform: `translate(${ix}px, ${iy}px) translate(-50%, -50%)`,
              }}
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center text-blue-600">
                {item.icon}
              </div>
            </div>

            {/* Text */}
            <div
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `translate(${tx}px, ${ty}px) translate(-50%, -50%)`,
                width: "92px",
              }}
            >
              <h4
                className={`text-[10px] font-bold text-slate-900 leading-tight ${
                  isLeft
                    ? "text-right"
                    : isRight
                    ? "text-left"
                    : "text-center"
                }`}
              >
                {item.title}
              </h4>

              <p
                className={`text-[8px] text-slate-500 leading-tight mt-1 ${
                  isLeft
                    ? "text-right"
                    : isRight
                    ? "text-left"
                    : "text-center"
                }`}
              >
                {item.description}
              </p>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  </div>
</div>
            </div>
        </div>
    );
}
