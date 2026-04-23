import React from "react";
import {
 FaFacebookF,
 FaLinkedinIn,
 FaTwitter,
 FaInstagram,
 FaYoutube
} from "react-icons/fa";import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full bg-slate-900 lg:bg-slate-50 font-sans pb-8 pt-12 sm:pt-16 lg:pb-10 lg:pt-20">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">

                {/* ===================== */}
                {/* TOP ROW */}
                {/* ===================== */}
                <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10 lg:gap-0 pb-10 lg:pb-12 text-center lg:text-left">

                    {/* Top Left: Logo & Socials */}
                    <div className="flex flex-col items-center lg:items-start">
                        {/* Logo */}
                        <Link href="/" className="flex flex-col decoration-transparent group">
                            <span className="text-white lg:text-[#0052cc] font-bold text-3xl tracking-tight leading-none group-hover:opacity-90 transition-opacity">
                                accredian
                            </span>
                            <span className="text-slate-400 lg:text-slate-500 text-[11px] font-medium tracking-wide mt-1 ml-0.5 uppercase">
                                credentials that matter
                            </span>
                        </Link>

                        {/* Social Icons */}
                        <div className="flex items-center space-x-5 mt-8 lg:mt-6">
                            <a href="#" className="text-slate-300 lg:text-slate-500 hover:text-white lg:hover:text-[#0052cc] transition-colors"><FaFacebookF className="w-5 h-5 stroke-[1.5] fill-current" /></a>
                            <a href="#" className="text-slate-300 lg:text-slate-500 hover:text-white lg:hover:text-[#0052cc] transition-colors"><FaLinkedinIn className="w-5 h-5 stroke-[1.5] fill-current" /></a>
                            <a href="#" className="text-slate-300 lg:text-slate-500 hover:text-white lg:hover:text-[#0052cc] transition-colors"><FaTwitter className="w-5 h-5 stroke-[1.5] fill-current" /></a>
                            <a href="#" className="text-slate-300 lg:text-slate-500 hover:text-white lg:hover:text-[#0052cc] transition-colors"><FaInstagram className="w-5 h-5 stroke-[1.5]" /></a>
                            <a href="#" className="text-slate-300 lg:text-slate-500 hover:text-white lg:hover:text-[#0052cc] transition-colors"><FaYoutube className="w-6 h-6 stroke-[1.5]" /></a>
                        </div>
                    </div>

                    {/* Top Right: CTA */}
                    <div className="flex flex-col items-center lg:items-end">
                        <button className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 mb-3 w-64 sm:w-72 lg:w-auto text-lg hover:-translate-y-0.5">
                            Enquire Now
                        </button>
                        <p className="text-sm font-medium text-slate-400 lg:text-slate-500">
                            Speak with our Advisor
                        </p>
                    </div>
                </div>

                {/* ===================== */}
                {/* FIRST DIVIDER */}
                {/* ===================== */}
                <hr className="border-slate-800 lg:border-slate-200" />

                {/* ===================== */}
                {/* MIDDLE ROW */}
                {/* ===================== */}
                <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-24 py-10 lg:py-14 text-center lg:text-left">

                    {/* Middle Left: Accredian Links */}
                    <div className="flex flex-col lg:w-1/3">
                        <h4 className="text-white lg:text-slate-900 font-bold text-lg mb-6 tracking-wide">
                            Accredian
                        </h4>
                        <div className="flex flex-col space-y-4">
                            <Link href="#" className="text-slate-300 lg:text-slate-600 hover:text-white lg:hover:text-[#0052cc] transition-colors font-medium">
                                About
                            </Link>
                            <Link href="#" className="text-slate-300 lg:text-slate-600 hover:text-white lg:hover:text-[#0052cc] transition-colors font-medium">
                                Blog
                            </Link>
                            <Link href="#" className="text-slate-300 lg:text-slate-600 hover:text-white lg:hover:text-[#0052cc] transition-colors font-medium">
                                Why Accredian
                            </Link>
                        </div>
                    </div>

                    {/* Middle Right: Contact Us */}
                    <div className="flex flex-col lg:w-2/3">
                        <h4 className="text-white lg:text-slate-900 font-bold text-lg mb-6 tracking-wide">
                            Contact Us
                        </h4>
                        <div className="flex flex-col space-y-5 text-slate-300 lg:text-slate-600 font-medium">
                            <p>
                                Email us: <a href="mailto:enterprise@accredian.com" className="text-blue-500 hover:text-blue-400 lg:hover:text-blue-700 transition-colors">enterprise@accredian.com</a>
                            </p>
                            <div className="max-w-md mx-auto lg:mx-0">
                                <p>Office Address:</p>
                                <p className="mt-1 leading-relaxed text-slate-400 lg:text-slate-500">
                                    4th Floor, 250, Phase IV, Udyog Vihar,<br className="hidden sm:block" /> Sector 18, Gurugram, Haryana
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

                {/* ===================== */}
                {/* SECOND DIVIDER */}
                {/* ===================== */}
                <hr className="border-slate-800 lg:border-slate-200" />

                {/* ===================== */}
                {/* BOTTOM ROW */}
                {/* ===================== */}
                <div className="pt-8 text-center">
                    <p className="text-sm font-medium text-slate-400 lg:text-slate-500 leading-relaxed max-w-2xl mx-auto">
                        © 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved
                    </p>
                </div>

            </div>
        </footer>
    );
}
