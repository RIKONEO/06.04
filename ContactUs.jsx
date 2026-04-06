import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useTheme } from '@/components/ui/ThemeProvider';
import { useLanguage } from '@/components/ui/LanguageProvider';
import { Mail, Phone, MapPin, Clock, Instagram, Facebook, ChevronRight } from 'lucide-react';

export default function ContactUs() {
  const { theme } = useTheme();
  const { t } = useLanguage();

  const dark = theme === 'dark';

  return (
    <div className={`min-h-screen ${dark ? 'bg-black text-white' : 'bg-white text-gray-900'}`}>

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className={`relative overflow-hidden py-28 md:py-40 px-6 text-center ${
        dark
          ? 'bg-gradient-to-b from-gray-950 via-black to-black'
          : 'bg-gradient-to-b from-gray-50 via-white to-white'
      }`}>
        {/* decorative ring */}
        <div className={`absolute inset-0 flex items-center justify-center pointer-events-none`}>
          <div className={`w-[600px] h-[600px] rounded-full border ${
            dark ? 'border-[#D4AF37]/5' : 'border-[#D4AF37]/10'
          }`} />
        </div>
        <div className={`absolute inset-0 flex items-center justify-center pointer-events-none`}>
          <div className={`w-[400px] h-[400px] rounded-full border ${
            dark ? 'border-[#D4AF37]/8' : 'border-[#D4AF37]/15'
          }`} />
        </div>

        <div className="relative max-w-3xl mx-auto">
          <p className="text-[#D4AF37] text-sm tracking-[0.25em] uppercase mb-6 font-medium">
            I Got Piercings GmbH
          </p>
          <h1 className={`text-5xl md:text-7xl font-light tracking-tight mb-6 ${dark ? 'text-white' : 'text-gray-900'}`}>
            Get in<br />
            <span className="text-[#D4AF37]">Touch</span>
          </h1>
          <p className={`text-lg md:text-xl font-light leading-relaxed max-w-xl mx-auto ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            We're here to help. Reach out via email, phone, or visit us in Flensburg.
          </p>
        </div>
      </section>

      {/* ── Three info cards ─────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-6">
        {[
          {
            icon: <Mail className="w-7 h-7 text-[#D4AF37]" />,
            title: 'Email Us',
            primary: 'rikardoxbusiness@gmail.com',
            href: 'mailto:rikardoxbusiness@gmail.com',
            sub: 'We reply within 24–48 hours on business days.',
          },
          {
            icon: <Phone className="w-7 h-7 text-[#D4AF37]" />,
            title: 'Call Us',
            primary: '+49 461 97888152',
            href: 'tel:+4946197888152',
            sub: 'Mon–Fri 10:00–18:00 · Sat 10:00–16:00',
          },
          {
            icon: <MapPin className="w-7 h-7 text-[#D4AF37]" />,
            title: 'Visit Us',
            primary: 'Große Straße 85, Flensburg',
            href: 'https://maps.google.com/?q=Große+Straße+85,+24937+Flensburg',
            sub: '24937 Flensburg, Germany',
          },
        ].map(({ icon, title, primary, href, sub }) => (
          <a
            key={title}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            className={`group relative block p-8 rounded-2xl border transition-all duration-300 ${
              dark
                ? 'bg-gray-900 border-gray-800 hover:border-[#D4AF37]/50 hover:bg-gray-900/80'
                : 'bg-gray-50 border-gray-200 hover:border-[#D4AF37]/60 hover:bg-white hover:shadow-lg'
            }`}
          >
            <div className={`inline-flex p-3 rounded-xl mb-5 ${dark ? 'bg-[#D4AF37]/10' : 'bg-[#D4AF37]/10'}`}>
              {icon}
            </div>
            <h3 className={`text-xs uppercase tracking-widest font-medium mb-2 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
              {title}
            </h3>
            <p className="text-[#D4AF37] font-medium text-lg mb-2 group-hover:underline">{primary}</p>
            <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{sub}</p>
            <ChevronRight className={`absolute top-8 right-8 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#D4AF37]`} />
          </a>
        ))}
      </section>

      {/* ── Opening hours + address full bleed ───────────────────────── */}
      <section className={`py-20 px-6 ${dark ? 'bg-gray-950' : 'bg-gray-50'}`}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">

          {/* Hours */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Clock className="w-6 h-6 text-[#D4AF37]" />
              <h2 className={`text-2xl font-light ${dark ? 'text-white' : 'text-gray-900'}`}>Opening Hours</h2>
            </div>
            <div className="space-y-0">
              {[
                { day: 'Monday',    hours: '10:00 – 18:00', open: true },
                { day: 'Tuesday',   hours: '10:00 – 18:00', open: true },
                { day: 'Wednesday', hours: '10:00 – 18:00', open: true },
                { day: 'Thursday',  hours: '10:00 – 18:00', open: true },
                { day: 'Friday',    hours: '10:00 – 18:00', open: true },
                { day: 'Saturday',  hours: '10:00 – 16:00', open: true },
                { day: 'Sunday',    hours: 'Closed',         open: false },
              ].map(({ day, hours, open }) => (
                <div
                  key={day}
                  className={`flex justify-between items-center py-4 border-b last:border-b-0 ${
                    dark ? 'border-gray-800' : 'border-gray-200'
                  }`}
                >
                  <span className={`font-medium ${dark ? 'text-gray-300' : 'text-gray-700'}`}>{day}</span>
                  <span className={`text-sm font-medium ${
                    open
                      ? 'text-[#D4AF37]'
                      : dark ? 'text-gray-600' : 'text-gray-400'
                  }`}>
                    {hours}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Address + map placeholder */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <MapPin className="w-6 h-6 text-[#D4AF37]" />
              <h2 className={`text-2xl font-light ${dark ? 'text-white' : 'text-gray-900'}`}>Our Location</h2>
            </div>

            {/* Map embed */}
            <div className={`rounded-2xl overflow-hidden mb-6 border ${dark ? 'border-gray-800' : 'border-gray-200'}`}>
              <iframe
                title="IGP Piercings Location"
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed/v1/place?key=AIzaSyD-9tSrke72PouQMnMX-a7eZSW0jkFMBWY&q=Große+Straße+85,+24937+Flensburg,+Germany"
              />
            </div>

            <div className={`p-6 rounded-xl ${dark ? 'bg-gray-900 border border-gray-800' : 'bg-white border border-gray-200'}`}>
              <p className={`font-semibold mb-1 ${dark ? 'text-white' : 'text-gray-900'}`}>I Got Piercings GmbH</p>
              <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                Große Straße 85<br />
                24937 Flensburg<br />
                Germany
              </p>
              <a
                href="https://maps.google.com/?q=Große+Straße+85,+24937+Flensburg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-4 text-sm text-[#D4AF37] hover:underline font-medium"
              >
                Get Directions <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Social / bottom CTA ──────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className={`rounded-3xl p-10 md:p-16 text-center ${
          dark
            ? 'bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800'
            : 'bg-gradient-to-br from-gray-50 to-white border border-gray-200'
        }`}>
          <h2 className={`text-3xl md:text-4xl font-light mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>
            Follow Our Journey
          </h2>
          <p className={`mb-8 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            Stay up to date with new arrivals, piercing inspo, and behind-the-scenes.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2.5 px-7 py-3.5 rounded-full border font-medium transition-all duration-200 ${
                dark
                  ? 'border-gray-700 text-white hover:border-[#D4AF37] hover:text-[#D4AF37]'
                  : 'border-gray-300 text-gray-700 hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }`}
            >
              <Instagram className="w-5 h-5" /> Instagram
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2.5 px-7 py-3.5 rounded-full border font-medium transition-all duration-200 ${
                dark
                  ? 'border-gray-700 text-white hover:border-[#D4AF37] hover:text-[#D4AF37]'
                  : 'border-gray-300 text-gray-700 hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }`}
            >
              <Facebook className="w-5 h-5" /> Facebook
            </a>
            <a
              href="mailto:rikardoxbusiness@gmail.com"
              className="flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D4AF37] text-black font-medium hover:bg-[#B8960F] transition-colors duration-200"
            >
              <Mail className="w-5 h-5" /> Email Us
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
