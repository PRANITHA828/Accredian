"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, AlertCircle } from "lucide-react";

export default function LeadCapture() {
    const [formData, setFormData] = useState({
        fullName: "",
        workEmail: "",
        phoneNumber: "",
        companyName: "",
        teamSize: "",
        message: "",
    });

    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");

        try {
            const response = await fetch("/api/leads", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to submit request.");
            }

            setStatus("success");
            setFormData({
                fullName: "",
                workEmail: "",
                phoneNumber: "",
                companyName: "",
                teamSize: "",
                message: "",
            });
        } catch (error: any) {
            setErrorMessage(error.message);
            setStatus("error");
        }
    };

    return (
        <section className="w-full bg-slate-50 py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">

                {/* Left Side Content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex-1 text-center lg:text-left"
                >
                    <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                        Transform Your Workforce with <span className="text-blue-600">Accredian</span>
                    </h2>
                    <p className="text-lg lg:text-xl text-slate-600 font-medium mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                        Equip your team with cutting-edge skills in AI, Product, and Strategy. Book a customized demo tailored to your operational goals.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start items-center lg:items-start text-left">
                        <div className="flex items-center gap-3">
                            <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
                            <span className="text-slate-700 font-medium">Customized Curriculums</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
                            <span className="text-slate-700 font-medium">Industry Expert Led</span>
                        </div>
                    </div>
                </motion.div>

                {/* Right Side Form Card */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex-1 w-full max-w-xl bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 p-8 sm:p-10"
                >
                    <div className="mb-8 text-center">
                        <h3 className="text-2xl font-bold text-slate-900">Request a Demo</h3>
                        <p className="text-slate-500 mt-2">Our advisors will contact you shortly.</p>
                    </div>

                    {status === "success" ? (
                        <div className="flex flex-col items-center justify-center text-center py-10">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                                <CheckCircle className="w-10 h-10 text-green-600" />
                            </div>
                            <h4 className="text-2xl font-bold text-slate-900 mb-2">Request Received!</h4>
                            <p className="text-slate-600 mb-8">Thank you. One of our enterprise advisors will be in touch with you shortly.</p>
                            <button
                                onClick={() => setStatus("idle")}
                                className="text-blue-600 font-semibold hover:text-blue-700 transition"
                            >
                                Submit another request
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="space-y-1.5">
                                    <label htmlFor="fullName" className="text-sm font-semibold text-slate-700">Full Name *</label>
                                    <input required type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 outline-none transition-all" placeholder="John Doe" />
                                </div>
                                <div className="space-y-1.5">
                                    <label htmlFor="workEmail" className="text-sm font-semibold text-slate-700">Work Email *</label>
                                    <input required type="email" id="workEmail" name="workEmail" value={formData.workEmail} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 outline-none transition-all" placeholder="john@company.com" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="space-y-1.5">
                                    <label htmlFor="phoneNumber" className="text-sm font-semibold text-slate-700">Phone Number *</label>
                                    <input required type="tel" id="phoneNumber" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 outline-none transition-all" placeholder="+1 (555) 000-0000" />
                                </div>
                                <div className="space-y-1.5">
                                    <label htmlFor="companyName" className="text-sm font-semibold text-slate-700">Company Name *</label>
                                    <input required type="text" id="companyName" name="companyName" value={formData.companyName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 outline-none transition-all" placeholder="Acme Corp" />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="teamSize" className="text-sm font-semibold text-slate-700">Team Size *</label>
                                <select required id="teamSize" name="teamSize" value={formData.teamSize} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 outline-none transition-all bg-white appearance-none">
                                    <option value="" disabled>Select team size</option>
                                    <option value="1-50">1 - 50</option>
                                    <option value="51-200">51 - 200</option>
                                    <option value="201-1000">201 - 1,000</option>
                                    <option value="1000+">1,000+</option>
                                </select>
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="message" className="text-sm font-semibold text-slate-700">Message (Optional)</label>
                                <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={3} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 outline-none transition-all resize-none" placeholder="Tell us about your learning objectives..."></textarea>
                            </div>

                            {status === "error" && (
                                <div className="p-3 bg-red-50 text-red-600 text-sm font-medium rounded-lg flex items-center gap-2">
                                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                    {errorMessage}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={status === "loading"}
                                className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-[0_4px_15px_rgba(37,99,235,0.3)] hover:shadow-[0_8px_25px_rgba(37,99,235,0.4)] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:pointer-events-none mt-2"
                            >
                                {status === "loading" ? "Submitting..." : "Request Demo"}
                                {status !== "loading" && <Send className="w-4 h-4" />}
                            </button>
                        </form>
                    )}
                </motion.div>
            </div>
        </section>
    );
}
