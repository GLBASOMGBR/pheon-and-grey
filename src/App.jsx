import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, Linkedin, Mail, ShieldCheck, X } from 'lucide-react';
import content from './content.json';

const WEB3FORMS_ACCESS_KEY = '742e34f4-a330-40e8-a01b-1d5422b37a93';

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
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const navigateTo = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');

    const formData = new FormData(e.target);
    formData.append('access_key', WEB3FORMS_ACCESS_KEY);
    formData.append('subject', 'New Website Enquiry - Pheon & Grey');
    formData.append('from_name', 'Pheon & Grey Website');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
        e.target.reset();
      } else {
        setSubmitError(data.message || 'Unable to send message. Please email directly.');
      }
    } catch {
      setSubmitError('Network error. Please try again or email directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 font-sans selection:bg-slate-900 selection:text-white flex flex-col">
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

      <main className="flex-grow">
        {activeTab === 'home' && (
          <>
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

            <div className="mt-14 pt-10 border-t border-slate-200">
              <h2 className="font-serif text-2xl sm:text-3xl text-slate-900">
                {content.garethPage.impactSection.heading}
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {content.garethPage.impactSection.intro}
              </p>
              <ul className="mt-6 space-y-5 text-slate-700 list-disc pl-5 leading-relaxed">
                {content.garethPage.impactSection.items.map((item, idx) => (
                  <li key={idx}>
                    <strong className="font-semibold text-slate-900">{item.title}:</strong>{' '}
                    {item.description}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-14 pt-10 border-t border-slate-200">
              <h2 className="font-serif text-2xl sm:text-3xl text-slate-900">
                {content.garethPage.pedigreeSection.heading}
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {content.garethPage.pedigreeSection.intro}
              </p>
              <ul className="mt-6 space-y-4 text-slate-700 list-disc pl-5 leading-relaxed">
                {content.garethPage.pedigreeSection.items.map((item, idx) => (
                  <li key={idx}>
                    <strong className="font-semibold text-slate-900">{item.title}:</strong>{' '}
                    {item.description}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-14 pt-10 border-t border-slate-200">
              <h2 className="font-serif text-2xl sm:text-3xl text-slate-900">
                {content.garethPage.capacitiesSection.heading}
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {content.garethPage.capacitiesSection.intro}
              </p>
              <ul className="mt-6 space-y-4 text-slate-700 list-disc pl-5 leading-relaxed">
                {content.garethPage.capacitiesSection.items.map((item, idx) => (
                  <li key={idx}>
                    <strong className="font-semibold text-slate-900">{item.title}:</strong>{' '}
                    {item.description}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-slate-700 leading-relaxed">
                {content.garethPage.capacitiesSection.closingNote}
              </p>
              <div className="mt-6">
                <button
                  onClick={() => navigateTo('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white text-sm font-medium rounded-sm hover:bg-slate-800 transition-colors"
                >
                  {content.navigation.contactLabel}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'heritage' && (
          <section className="py-16 md:py-24 max-w-4xl mx-auto px-6">
            <h1 className="font-serif text-4xl sm:text-5xl text-slate-900">
              {content.heritagePage.heading}
            </h1>
            <p className="mt-3 text-xs uppercase tracking-wider text-slate-500">
              {content.heritagePage.metaDate} &nbsp;|&nbsp; {content.heritagePage.metaAuthor}
            </p>

            <div className="mt-10 pt-8 border-t border-slate-200 space-y-6 text-slate-700 leading-relaxed">
              <h2 className="font-serif text-2xl text-slate-900">
                {content.heritagePage.subheading}
              </h2>
              <p>{content.heritagePage.intro}</p>

              <ul className="space-y-4 list-disc pl-5">
                {content.heritagePage.nameMeanings.map((item, idx) => (
                  <li key={idx}>
                    <strong className="font-semibold text-slate-900">{item.term}:</strong>{' '}
                    {item.description}
                  </li>
                ))}
              </ul>

              <p>{content.heritagePage.mottoParagraph}</p>

              <p className="font-medium text-slate-900 pt-2">
                {content.heritagePage.emblemsHeading}
              </p>
              <ul className="space-y-4 list-disc pl-5">
                {content.heritagePage.emblems.map((item, idx) => (
                  <li key={idx}>
                    <strong className="font-semibold text-slate-900">{item.term}:</strong>{' '}
                    {item.description}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {activeTab === 'playground' && (
          <section className="py-16 md:py-24 max-w-6xl mx-auto px-6">
            <div className="max-w-3xl mb-10">
              <h1 className="font-serif text-4xl sm:text-5xl text-slate-900">
                {content.playgroundPage.heading}
              </h1>
              <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                {content.playgroundPage.intro}
              </p>
            </div>

            <div className="pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-white border border-slate-200/90 rounded-sm shadow-2xs flex flex-col justify-between">
                <div>
                  <span className="inline-block text-[11px] uppercase tracking-[0.18em] text-slate-500 mb-3">
                    Web App Prototype
                  </span>
                  <h2 className="font-serif text-2xl text-slate-900">
                    {content.playgroundPage.appTitle}
                  </h2>
                  <p className="mt-3 text-slate-600 leading-relaxed text-sm">
                    {content.playgroundPage.appDescription}
                  </p>
                </div>

                <div className="mt-8">
                  <a
                    href={content.playgroundPage.appUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white text-sm font-medium rounded-sm hover:bg-slate-800 transition-colors"
                  >
                    Launch WalkOn
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {content.playgroundPage.items?.map((item, idx) => (
                <div
                  key={idx}
                  className="p-8 bg-white border border-slate-200/90 rounded-sm shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block text-[11px] uppercase tracking-[0.18em] text-slate-500 mb-3">
                      PDF
                    </span>
                    <h2 className="font-serif text-2xl text-slate-900">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-slate-600 leading-relaxed text-sm">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-8">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white text-sm font-medium rounded-sm hover:bg-slate-800 transition-colors"
                    >
                      {item.label || 'Open PDF'}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'contact' && (
          <section className="py-16 md:py-24 max-w-4xl mx-auto px-6">
            <h1 className="font-serif text-4xl sm:text-5xl text-slate-900">
              {content.contactPage.heading}
            </h1>
            <p className="mt-6 text-lg text-slate-700 leading-relaxed">
              {content.contactPage.body}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`mailto:${content.contactPage.email}`}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-slate-900 text-white text-sm font-medium rounded-sm hover:bg-slate-800 transition-colors"
              >
                <Mail className="w-4 h-4" />
                {content.contactPage.email}
              </a>
              <a
                href={content.contactPage.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white border border-slate-300 text-slate-800 text-sm font-medium rounded-sm hover:border-slate-400 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <button
                onClick={() => setContactOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white border border-slate-300 text-slate-800 text-sm font-medium rounded-sm hover:border-slate-400 transition-colors"
              >
                Send a direct message
              </button>
            </div>

            <p className="mt-12 pt-8 border-t border-slate-200 text-sm text-slate-500">
              {content.contactPage.registrationNote}
            </p>
          </section>
        )}
      </main>

      <footer className="bg-slate-950 text-slate-400 py-14 border-t border-slate-900">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex items-center gap-3.5 text-white">
            <PheonLogo className="w-8 h-8 text-white" />
            <div>
              <span className="block font-serif text-lg leading-none">{content.brand.name}</span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-slate-400 mt-1">
                {content.brand.tagline}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-sm">
            <button onClick={() => navigateTo('home')} className="hover:text-white transition-colors">
              {content.navigation.homeLabel}
            </button>
            <button onClick={() => navigateTo('gareth')} className="hover:text-white transition-colors">
              {content.navigation.garethLabel}
            </button>
            <button onClick={() => navigateTo('heritage')} className="hover:text-white transition-colors">
              {content.navigation.heritageLabel}
            </button>
            <button onClick={() => navigateTo('playground')} className="hover:text-white transition-colors">
              {content.navigation.playgroundLabel}
            </button>
            <button onClick={() => navigateTo('contact')} className="hover:text-white transition-colors">
              {content.navigation.contactLabel}
            </button>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 mt-10 pt-6 border-t border-slate-800/80 text-xs text-slate-500">
          <span>{content.brand.companyRegistration}</span>
        </div>
      </footer>

      {contactOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-sm shadow-2xl border border-slate-200 p-8 relative">
            <button
              onClick={() => {
                setContactOpen(false);
                setSubmitted(false);
                setSubmitError('');
              }}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
                <h3 className="mt-4 font-serif text-2xl text-slate-900">Message Sent</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Thank you. Your enquiry has been sent to Pheon & Grey.
                </p>
              </div>
            ) : (
              <>
                <h3 className="font-serif text-2xl text-slate-900">
                  {content.contactPage.heading}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{content.contactPage.body}</p>

                <form onSubmit={handleFormSubmit} className="mt-6 space-y-4">
                  <input type="checkbox" name="botcheck" className="hidden" />
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="mt-1 w-full px-3.5 py-2.5 border border-slate-300 rounded-sm text-sm focus:outline-none focus:border-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="mt-1 w-full px-3.5 py-2.5 border border-slate-300 rounded-sm text-sm focus:outline-none focus:border-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      className="mt-1 w-full px-3.5 py-2.5 border border-slate-300 rounded-sm text-sm focus:outline-none focus:border-slate-900"
                    />
                  </div>
                  {submitError && (
                    <p className="text-xs text-red-700">{submitError}</p>
                  )}
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-slate-700 shrink-0" />
                    <span>All discussions are treated in strict confidence.</span>
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 bg-slate-900 text-white text-sm font-medium rounded-sm hover:bg-slate-800 transition-colors disabled:opacity-50"
                  >
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}