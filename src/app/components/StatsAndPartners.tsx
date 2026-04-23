import React from "react";

const stats = [
    { value: "10K+", text: "Professionals Trained For Exceptional Career Success" },
    { value: "200+", text: "Sessions Delivered With Unmatched Learning Excellence" },
    { value: "5K+", text: "Active Learners Engaged In Dynamic Courses" },
];

const partners = [
  { name: "Reliance", logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/rel.png" },
  { name: "HCL", logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/hcl.png" },
  { name: "IBM", logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/ibm.png" },
  { name: "CRF", logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/crif.png" },
  { name: "ADP", logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/adp.svg" },
  { name: "Bayer", logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/bayer.svg" },
];

export default function StatsAndPartners() {
    return (
        <div className="w-full bg-white py-16 lg:py-24 font-sans overflow-hidden">
            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes marquee-ltr {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee-ltr {
          animation: marquee-ltr 20s linear infinite;
        }
        @media (min-width: 1024px) {
           .lg\\:animate-none { animation: none !important; transform: none !important; }
        }
      `}} />

            {/* Section 1: Track Record */}
            <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-20 lg:mb-32">
                <div className="text-center mb-12 lg:mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                        Our <span className="text-blue-600">Track Record</span>
                    </h2>
                    <p className="text-lg lg:text-xl text-slate-600 font-medium">
                        The Numbers Behind <span className="text-blue-600">Our Success</span>
                    </p>
                </div>

                {/* Stats Container: Desktop 3 columns with vertical dividers, Mobile stacked with horizontal dividers */}
                <div className="flex flex-col lg:flex-row items-center lg:items-stretch lg:justify-center divide-y lg:divide-y-0 lg:divide-x divide-slate-200 border border-slate-100 rounded-[2rem] shadow-sm bg-slate-50/50 p-6 lg:p-0">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center p-8 lg:p-14 lg:flex-1 w-full group">
                            <div className="bg-blue-600 text-white rounded-full px-7 py-2.5 text-2xl lg:text-3xl font-bold mb-6 shadow-md transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                                {stat.value}
                            </div>
                            <p className="text-base lg:text-lg text-slate-700 font-medium max-w-[200px] lg:max-w-[260px] leading-relaxed">
                                {stat.text}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Section 2: Proven Partnerships */}
           {/* Section 2: Proven Partnerships */}
<section className="w-full relative">
  <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center mb-10 lg:mb-14">
    <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
      Our Proven <span className="text-blue-600">Partnerships</span>
    </h2>

    <p className="text-lg lg:text-xl text-slate-600 font-medium">
      Successful Collaborations With the{" "}
      <span className="text-blue-600">Industry’s Best</span>
    </p>
  </div>

  {/* Logos Marquee Container */}
  <div className="w-full overflow-hidden relative">
    <div className="lg:max-w-7xl lg:mx-auto lg:px-8">
      <div className="flex lg:justify-center items-center gap-6 sm:gap-8 lg:gap-14 w-max lg:w-full animate-marquee-ltr lg:animate-none">

        {/* Original Set */}
        {partners.map((partner, idx) => (
          <div
            key={idx}
            className="flex-shrink-0 flex items-center justify-center bg-white shadow-[0_2px_15px_-3px_rgba(0,0,0,0.06)] border border-slate-100 rounded-2xl px-8 py-5 min-w-[150px] lg:min-w-0 transition-all duration-300 hover:shadow-[0_8px_25px_-5px_rgba(0,0,0,0.1)] hover:-translate-y-1"
          >
            <img
              src={partner.logo}
              alt={partner.name}
              className="h-10 lg:h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>
        ))}

        {/* Duplicate Set for Mobile Marquee */}
        {partners.map((partner, idx) => (
          <div
            key={`dup-${idx}`}
            className="lg:hidden flex-shrink-0 flex items-center justify-center bg-white shadow-[0_2px_15px_-3px_rgba(0,0,0,0.06)] border border-slate-100 rounded-2xl px-8 py-5 min-w-[150px] transition-all duration-300"
          >
            <img
              src={partner.logo}
              alt={partner.name}
              className="h-10 w-auto object-contain grayscale"
            />
          </div>
        ))}
      </div>
    </div>

    {/* Edge Gradients for Smooth Fade */}
    <div className="absolute top-0 left-0 w-16 md:w-32 h-full bg-gradient-to-r from-white to-transparent lg:hidden pointer-events-none" />
    <div className="absolute top-0 right-0 w-16 md:w-32 h-full bg-gradient-to-l from-white to-transparent lg:hidden pointer-events-none" />
  </div>
</section>
        </div>
    );
}
