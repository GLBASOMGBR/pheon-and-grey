import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Linkedin, Mail, ShieldCheck, X } from 'lucide-react';
import content from './content.json';

function PheonLogo({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Pheon & Grey Heraldic Arrowhead"
    >
      <path
        d="M50 92L14 22L36 34L50 12L64 34L86 22L50 92Z"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path
        d="M50 76L32 38L50 46L68 38L50 76Z"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="52" r="4" fill="currentColor" />
    </svg>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [contactOpen, setContactOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const navigateTo = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 font-sans selection:bg-slate-900 selection:text-white flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-3.5 text-left group focus:outline-none shrink-0"
          >
            <PheonLogo className="w-9 h-9 text-slate-900 transition-transform duration-300 group-hover:scale-105" />
            <div>
              <span className="block font-serif text-xl tracking-tight text-slate-900 leading-none">
                {content.brand.name}
              </span>
              <span className="block text-[11px] uppercase tracking-[0.2em] text-slate-500 mt-1">
                {content.brand.tagline}
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            <button
              onClick={() => navigateTo('home')}
              className={`transition-colors hover:text-slate-900 ${
                activeTab === 'home' ? 'text-slate-900 font-semibold' : ''
              }`}
            >
              {content.navigation.homeLabel}
            </button>
            <button
              onClick={() => navigateTo('gareth')}
              className={`transition-colors hover:text-slate-900 ${
                activeTab === 'gareth' ? 'text-slate-900 font-semibold' : ''
              }`}
            >
              {content.navigation.garethLabel}
            </button>
            <button
              onClick={() => navigateTo('heritage')}
              className={`transition-colors hover:text-slate-900 ${
                activeTab === 'heritage' ? 'text-slate-900 font-semibold' : ''
              }`}
            >
              {content.navigation.heritageLabel}
            </button>
            <button
              onClick={() => navigateTo('contact')}
              className={`transition-colors hover:text-slate-900 ${
                activeTab === 'contact' ? 'text-slate-900 font-semibold' : ''
              }`}
            >
              {content.navigation.contactLabel}
            </button>
          </nav>

          {/* Compact Navigation for Mobile & Tablet */}
          <div className="flex lg:hidden items-center gap-4 text-xs font-medium overflow-x-auto">
            <button
              onClick={() => navigateTo('home')}
              className={`whitespace-nowrap ${activeTab === 'home' ? 'text-slate-900 underline' : 'text-slate-600'}`}
            >
              {content.navigation.homeLabel}
            </button>
            <button
              onClick={() => navigateTo('gareth')}
              className={`whitespace-nowrap ${activeTab === 'gareth' ? 'text-slate-900 underline' : 'text-slate-600'}`}
            >
              Gareth Lloyd
            </button>
            <button
              onClick={() => navigateTo('heritage')}
              className={`whitespace-nowrap ${activeTab === 'heritage' ? 'text-slate-900 underline' : 'text-slate-600'}`}
            >
              {content.navigation.heritageLabel}
            </button>
            <button
              onClick={() => navigateTo('contact')}
              className={`whitespace-nowrap ${activeTab === 'contact' ? 'text-slate-900 underline' : 'text-slate-600'}`}
            >
              {content.navigation.contactLabel}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <>
            {/* Hero */}
            <section className="py-20 md:py-28 max-w-6xl mx-auto px-6 border-b border-slate-200/80">
              <div className="max-w-3xl">
                <h1 className="font-serif text-4xl sm:text-5xl md:text-[54px] text-slate-900 leading-[1.12] tracking-tight">
                  {content.homePage.headline}
                </h1>
                <div className="mt-8 space-y-5 text-lg text-slate-600 leading-relaxed">
                  {content.homePage.introParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>
            </section>

            {/* Our expertise */}
            <section className="py-20 max-w-6xl mx-auto px-6 border-b border-slate-200/80">
              <div className="max-w-3xl">
                <h2 className="font-serif text-3xl text-slate-900">
                  {content.homePage.expertise.heading}
                </h2>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  {content.homePage.expertise.intro}
                </p>
              </div>

              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                {content.homePage.expertise.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-8 bg-white border border-slate-200/90 rounded-sm shadow-2xs"
                  >
                    <h3 className="font-serif text-xl text-slate-900">{item.title}</h3>
                    <p className="mt-3 text-slate-600 leading-relaxed text-sm">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Confidentiality */}
            <section className="py-20 max-w-6xl mx-auto px-6 border-b border-slate-200/80">
              <div className="max-w-3xl">
                <h2 className="font-serif text-3xl text-slate-900">
                  {content.homePage.confidentiality.heading}
                </h2>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  {content.homePage.confidentiality.intro}
                </p>
                <ul className="mt-6 space-y-3 text-slate-700 list-disc pl-5 leading-relaxed">
                  {content.homePage.confidentiality.items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Contact CTA */}
            <section className="py-20 max-w-6xl mx-auto px-6">
              <div className="max-w-3xl">
                <h2 className="font-serif text-3xl text-slate-900">
                  {content.homePage.ctaSection.heading}
                </h2>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  {content.homePage.ctaSection.body}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    onClick={() => navigateTo('contact')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-900 text-white text-sm font-medium rounded-sm hover:bg-slate-800 transition-colors"
                  >
                    {content.homePage.ctaSection.buttonLabel}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => navigateTo('gareth')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-white border border-slate-300 text-slate-800 text-sm font-medium rounded-sm hover:border-slate-400 transition-colors"
                  >
                    {content.navigation.garethLabel}
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {activeTab === 'gareth' && (
          <section className="py-16 md:py-24 max-w-4xl mx-auto px-6">
            <h1 className="font-serif text-4xl sm:text-5xl text-slate-900 leading-tight">
              {content.garethPage.heading}
            </h1>

            <div className="mt-8 space-y-5 text-slate-700 leading-relaxed">
              <p className="text-lg text-slate-900 leading-relaxed">
                {content.garethPage.leadParagraph}
              </p>
              <p>{content.garethPage.secondParagraph}</p>
            </div>

            {/* Record of transformational impact */}
            <div className="mt-14 pt-10 border-t border-slate-200">
              <h2 className="font-serif text-2xl sm:text-3xl text-slate-900">
                {content.garethPage.impactSection.heading}
