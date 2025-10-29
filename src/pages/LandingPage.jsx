import { useState } from "react";
import {
  FaTicketAlt,
  FaLock,
  FaChartBar,
  FaMoon,
  FaSun,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaBars,
} from "react-icons/fa";
import "@fontsource/inter";

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  return (
    <div
      className={`relative min-h-screen max-w-[1440px] mx-auto font-inter overflow-hidden transition-colors duration-500 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-100"
          : "bg-gradient-to-br from-indigo-100 via-white to-indigo-200 text-gray-900"
      }`}
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className={`w-full h-full ${
            darkMode
              ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
              : "bg-gradient-to-br from-indigo-100 via-white to-indigo-200"
          } animate-gradientMove`}
        ></div>
      </div>

      {/* Navbar */}
      <nav
        className={`flex items-center justify-between px-6 py-4 ${
          darkMode ? "bg-gray-900/60" : "bg-white/60"
        } backdrop-blur-lg shadow-lg fixed w-full left-0 top-0 z-20`}
      >
        <div className="flex items-center gap-2">
          <span
            className={`inline-block w-8 h-8 ${
              darkMode ? "bg-indigo-400" : "bg-indigo-500"
            } rounded-full mr-2 animate-pulse`}
          ></span>
          <span className="text-2xl font-bold text-indigo-700 tracking-tight">
            TicketApp
          </span>
        </div>
        <div className="hidden md:flex gap-8 font-medium">
          <a href="/" className="hover:text-indigo-500 transition no-underline">
            Home
          </a>
          <a
            href="/auth/login"
            className="hover:text-indigo-500 transition no-underline"
          >
            Login
          </a>
          <a
            href="/auth/signup"
            className="hover:text-indigo-500 transition no-underline"
          >
            Get Started
          </a>
        </div>
        <div className="flex items-center gap-2">
          {/* Only show dark mode toggle on desktop */}
          <button
            aria-label={
              darkMode ? "Switch to light mode" : "Switch to dark mode"
            }
            className="p-2 rounded-full border border-indigo-300 bg-white/80 hover:bg-indigo-100 transition focus:outline-none focus:ring-2 focus:ring-indigo-400 hidden md:inline-flex"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? (
              <FaSun className="text-yellow-400 text-xl" />
            ) : (
              <FaMoon className="text-indigo-700 text-xl" />
            )}
          </button>
          {/* Menu button for mobile */}
          <button
            className="md:hidden p-2"
            aria-label="Open menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <FaBars className="text-3xl text-indigo-700" />
          </button>
        </div>
        {menuOpen && (
          <div
            className={`absolute right-6 top-16 ${
              darkMode ? "bg-gray-900" : "bg-white"
            } rounded-lg shadow-lg py-4 px-6 flex flex-col gap-4 md:hidden animate-slideIn`}
          >
            <a
              href="/"
              className="hover:text-indigo-500 transition no-underline"
            >
              Home
            </a>
            <a
              href="/auth/login"
              className="hover:text-indigo-500 transition no-underline"
            >
              Login
            </a>
            <a
              href="/auth/signup"
              className="hover:text-indigo-500 transition no-underline"
            >
              Get Started
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 flex flex-col items-center justify-center text-center relative z-10">
        {/* Hero Illustration */}
        <div className="mb-8">
          <img
            src="/assets/hero-wave.svg"
            alt="Hero wave"
            className="w-[400px] mx-auto drop-shadow-xl"
          />
        </div>
        {/* Animated Circles */}
        <div className="absolute left-10 top-32 w-40 h-40 bg-indigo-300 rounded-full blur-2xl opacity-40 animate-bounce"></div>
        <div className="absolute right-24 top-56 w-24 h-24 bg-indigo-400 rounded-full blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[90vw] h-32 z-0 pointer-events-none">
          <svg
            viewBox="0 0 1440 320"
            className="w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="waveGradient" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#818cf8" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <path
              fill="url(#waveGradient)"
              d="M0,224L48,202.7C96,181,192,139,288,144C384,149,480,203,576,229.3C672,256,768,256,864,229.3C960,203,1056,149,1152,122.7C1248,96,1344,96,1392,96L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
          </svg>
        </div>
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 text-indigo-700 drop-shadow-lg font-inter">
          Modern Ticket Management
        </h1>
        <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto font-inter">
          Collaborate, track, and resolve tickets with a beautiful, secure, and
          responsive platform for teams.
        </p>
        <div className="flex flex-row gap-12 justify-center mb-12">
          <a
            href="/auth/login"
            className="px-8 py-4 border-2 border-indigo-600 bg-gradient-to-r from-indigo-500 to-indigo-700 text-white rounded-xl shadow-xl font-semibold text-lg transition-all duration-200 hover:bg-indigo-800 hover:border-indigo-800 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-300 no-underline"
          >
            Login
          </a>
          <a
            href="/auth/signup"
            className="px-8 py-4 border-2 border-indigo-600 bg-white/80 text-indigo-700 rounded-xl shadow-xl font-semibold text-lg transition-all duration-200 hover:bg-indigo-100 hover:text-indigo-900 hover:border-indigo-800 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-300 no-underline"
          >
            Get Started
          </a>
        </div>
        {/* Feature Cards - Glassmorphism & Interactive */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 w-full max-w-5xl mx-auto">
          <div className="bg-white/60 backdrop-blur-lg rounded-2xl shadow-xl p-8 flex flex-col items-center border border-indigo-100 hover:scale-105 hover:bg-indigo-100 transition cursor-pointer">
            <span className="w-14 h-14 bg-indigo-200 rounded-full flex items-center justify-center mb-3 text-3xl">
              <FaTicketAlt className="text-indigo-600" />
            </span>
            <h2 className="font-semibold text-xl mb-2 text-indigo-700 font-inter">
              Easy Ticketing
            </h2>
            <p className="text-gray-600 text-base font-inter">
              Create, view, and manage tickets with a streamlined workflow.
            </p>
          </div>
          <div className="bg-white/60 backdrop-blur-lg rounded-2xl shadow-xl p-8 flex flex-col items-center border border-indigo-100 hover:scale-105 hover:bg-indigo-100 transition cursor-pointer">
            <span className="w-14 h-14 bg-indigo-200 rounded-full flex items-center justify-center mb-3 text-3xl">
              <FaLock className="text-indigo-600" />
            </span>
            <h2 className="font-semibold text-xl mb-2 text-indigo-700 font-inter">
              Secure Auth
            </h2>
            <p className="text-gray-600 text-base font-inter">
              Session-based authentication keeps your data safe and private.
            </p>
          </div>
          <div className="bg-white/60 backdrop-blur-lg rounded-2xl shadow-xl p-8 flex flex-col items-center border border-indigo-100 hover:scale-105 hover:bg-indigo-100 transition cursor-pointer">
            <span className="w-14 h-14 bg-indigo-200 rounded-full flex items-center justify-center mb-3 text-3xl">
              <FaChartBar className="text-indigo-600" />
            </span>
            <h2 className="font-semibold text-xl mb-2 text-indigo-700 font-inter">
              Insightful Dashboard
            </h2>
            <p className="text-gray-600 text-base font-inter">
              Track ticket stats and team performance with beautiful analytics.
            </p>
          </div>
        </div>
        {/* CTA Section */}
        <div className="mt-16 w-full max-w-3xl mx-auto bg-white/80 dark:bg-gray-900/80 rounded-2xl shadow-lg p-8 flex flex-col md:flex-row items-center justify-between gap-8 border border-indigo-100">
          <div className="flex-1 text-left">
            <h3 className="text-2xl font-bold text-indigo-700 mb-2 font-inter">
              Ready to get started?
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4 font-inter">
              Sign up now and experience seamless ticket management for your
              team.
            </p>
          </div>
          <a
            href="/auth/signup"
            className="px-8 py-3 border-2 border-indigo-600 bg-gradient-to-r from-indigo-500 to-indigo-700 text-white rounded-xl shadow-xl font-semibold text-lg transition-all duration-200 hover:bg-indigo-800 hover:border-indigo-800 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-300 no-underline"
          >
            Get Started
          </a>
        </div>
        {/* Testimonials/Partners Placeholder */}
        <div className="mt-16 w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/70 dark:bg-gray-900/70 rounded-xl shadow p-6 flex flex-col items-center">
            <p className="text-lg italic mb-2 font-inter">
              “TicketApp transformed our workflow. The dashboard is a game
              changer!”
            </p>
            
          </div>
          <div className="bg-white/70 dark:bg-gray-900/70 rounded-xl shadow p-6 flex flex-col items-center">
            <p className="text-lg italic mb-2 font-inter">
              “The authentication and security features give us peace of mind.”
            </p>
            
          </div>
        </div>
      </section>

      {/* Accessibility: Skip to Content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only absolute top-2 left-2 bg-indigo-600 text-white px-4 py-2 rounded"
      >
        Skip to Content
      </a>
    </div>
  );
}
