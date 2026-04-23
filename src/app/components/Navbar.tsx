"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Stats", href: "#stats" },
    { name: "Clients", href: "#clients" },
    { name: "Accredian Edge", href: "#edge" },
    { name: "CAT", href: "#cat" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "FAQs", href: "#faqs" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);

      if (window.scrollY <= 10) {
        setActiveSection("home");
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    const observerOptions = {
      rootMargin: "-100px 0px -45% 0px",
      threshold: 0.2,
    };

    const observer = new IntersectionObserver((entries) => {
      const visibleEntry = entries.find((entry) => entry.isIntersecting);

      if (visibleEntry) {
        setActiveSection(visibleEntry.target.id);
      }
    }, observerOptions);

    const sections = navLinks.map((link) => link.href.replace("#", ""));

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setIsOpen(false);

    const targetId = href.replace("#", "");

    if (targetId === "home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    const target = document.getElementById(targetId);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 bg-white ${
        scrolled
          ? "shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)]"
          : "border-b border-gray-100"
      } h-[80px]`}
    >
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="#home"
          onClick={handleLogoClick}
          className="flex flex-col group"
        >
          <span className="text-[#0052cc] font-bold text-[28px] leading-none">
            accredian
          </span>
          <span className="text-gray-500 text-[11px] font-medium mt-1">
            credentials that matter
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-7">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`relative py-1 text-[15px] transition-colors ${
                  isActive
                    ? "text-[#0052cc] font-medium"
                    : "text-gray-800 hover:text-[#0052cc]"
                }`}
              >
                {link.name}

                {isActive && (
                  <span className="absolute left-0 bottom-[-4px] w-full h-[2px] bg-[#0052cc] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-1 text-gray-800"
          onClick={() => setIsOpen(true)}
        >
          <Menu className="w-8 h-8" />
        </button>
      </div>

      {/* Backdrop */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-black/40 z-[60] transition-opacity lg:hidden ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[85%] max-w-[340px] bg-white shadow-2xl z-[70] rounded-l-2xl transform transition-transform duration-300 lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <Link
            href="#home"
            onClick={handleLogoClick}
            className="flex flex-col"
          >
            <span className="text-[#0052cc] font-bold text-[28px] leading-none">
              accredian
            </span>
            <span className="text-gray-500 text-[11px] mt-1">
              credentials that matter
            </span>
          </Link>

          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-full bg-gray-50"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Drawer Links */}
        <div className="p-6">
          <nav className="flex flex-col space-y-7">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`relative w-fit text-lg transition-colors ${
                    isActive
                      ? "text-[#0052cc] font-semibold"
                      : "text-gray-800 font-medium"
                  }`}
                >
                  {link.name}

                  {isActive && (
                    <span className="absolute left-0 bottom-[-6px] w-[40%] h-[3px] bg-[#0052cc] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}