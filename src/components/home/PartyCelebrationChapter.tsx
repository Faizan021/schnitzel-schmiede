'use client';

import React from 'react';
import Link from 'next/link';
import { PartyPopper, Users, MessageSquare, ArrowRight, Phone, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../providers/LanguageContext';
import { getKitchenWhatsAppNumber } from '@/lib/utils/whatsapp';

export function PartyCelebrationChapter() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const whatsappPhone = getKitchenWhatsAppNumber();

  const partyWhatsAppUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
    '🔥 [SCHNITZEL SCHMIEDE MÖNCHENGLADBACH · Dohler Str. 269]\n\nHallo Team der Schnitzelschmiede, ich plane eine Feier / Veranstaltung und möchte mich unverbindlich über eure Konditionen und Preise für ein Schnitzel-Catering erkundigen:'
  )}`;

  const features = [
    isEn ? 'Freshly souffléed craft schnitzels of your choice (Pork, Turkey, or Tender Veal)' : 'Frisch ausgebackene Schnitzel nach Wahl (Schwein, Geflügel oder zartes Kalb)',
    isEn ? 'Crispy sides: Rustic fries, golden croquettes & pan-fried potatoes' : 'Knusprige Beilagen: Rustikale Pommes, goldene Kroketten & feine Bratkartoffeln',
    isEn ? 'Signature homemade sauces traveling separately for maximum crunch' : 'Hausgemachte Schmiede-Saucen stets separat verpackt für garantierte Knusprigkeit',
    isEn ? 'Fresh market salads, homemade coleslaw and gourmet dips' : 'Frische Marktsalate, hausgemachter Krautsalat und passende Dips',
    isEn ? 'Hot delivery in professional thermo containers & chafing dishes' : 'Heiß und pünktlich geliefert in Thermo-Transportbehältern & Chafing Dishes',
    isEn ? 'Flexible from 10 to 200+ guests tailored to your budget' : 'Flexibel für 10 bis 200+ Gäste – passgenau kalkuliert für Ihr Event',
  ];

  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-[#faf7f2] via-[#f5efe6] to-[#faf7f2] border-t border-[#e8d5be]/70 relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e8d5be] bg-white/90 backdrop-blur-md px-4 py-1.5 text-xs font-mono font-bold text-[#b45309] mb-3 shadow-sm">
            <PartyPopper className="h-3.5 w-3.5 text-[#d99036]" />
            <span>{isEn ? 'CELEBRATIONS, EVENTS & CATERING' : 'FÜR IHRE FEIER & EVENTS RESERVIERT'}</span>
          </div>

          <p className="text-xl sm:text-2xl font-serif italic text-[#b45309] mb-2">
            {isEn ? '“Celebrate with genuine craft crunch…”' : '„Feiern mit echtem Schmiede-Crunch…“'}
          </p>

          <h2 className="text-3xl sm:text-5xl font-black text-[#16202a] font-serif tracking-tight">
            {isEn ? 'Schnitzel Party & Event Catering' : 'Die Schnitzel-Party & Partyservice'}
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#4b3b2f] leading-relaxed">
            {isEn
              ? 'Whether a birthday, company jubilee, club celebration, or wedding: We deliver our freshly fried craft schnitzels on steaming thermal platters hot and crisp to your venue in Mönchengladbach.'
              : 'Ob runder Geburtstag, Firmenjubiläum, Vereinsfest oder Familienfeier: Wir liefern unsere handpanierten Schnitzel frisch aus der Pfanne heiß und knusprig zu Ihrem Veranstaltungsort in Mönchengladbach und Umgebung.'}
          </p>
        </div>

        {/* Unified Single Party & Catering Showcase Box */}
        <div className="rounded-3xl bg-gradient-to-br from-white via-[#fffdfa] to-[#fffaf2] border-2 border-[#e8d5be] hover:border-[#d99036] shadow-xl shadow-[#16202a]/5 p-6 sm:p-10 transition-all duration-300 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40 bg-[#d99036]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Details & Checklist */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffedd5] text-[#9a3412] text-xs font-bold font-mono border border-[#fed7aa]">
                <Users className="h-3.5 w-3.5 text-[#d99036]" />
                <span>{isEn ? 'Individual Guest Count (10 – 200+ Guests)' : 'Individuelle Gästeanzahl (10 – 200+ Personen)'}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-[#16202a] font-serif">
                {isEn ? 'Craft Buffets Made to Measure' : 'Maßgeschneiderte Buffets & Party-Pakete'}
              </h3>

              <p className="text-xs sm:text-sm text-[#4b3b2f] leading-relaxed">
                {isEn
                  ? 'Tell us your occasion and guest count. We prepare an individual offer with warm delivery, side dishes, sauces, and buffet equipment.'
                  : 'Nennen Sie uns Ihren Anlass, Ihre Wunsch-Schnitzel und Gästezahl. Wir schnüren Ihnen ein individuelles Angebot mit heißer Lieferung, Wunschbeilagen, Chafing Dishes und Vorlegebesteck.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-[#4b3b2f]">
                    <CheckCircle2 className="h-4 w-4 text-[#d99036] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Inquiry Call-to-Action Card */}
            <div className="lg:col-span-5 rounded-2xl bg-[#fffbf5] border border-[#e8d5be] p-6 space-y-4 shadow-sm text-center">
              <span className="text-[11px] font-mono font-bold text-[#b45309] uppercase tracking-wider block">
                {isEn ? 'PRICE & AVAILABILITY ON REQUEST' : 'PREISE & VERFÜGBARKEIT AUF ANFRAGE'}
              </span>

              <h4 className="text-lg sm:text-xl font-bold font-serif text-[#16202a]">
                {isEn ? 'Request Your Custom Offer' : 'Jetzt unverbindlich anfragen'}
              </h4>

              <p className="text-xs text-[#4b3b2f] leading-relaxed">
                {isEn
                  ? 'Direct reply from owner Umar Jabbar via WhatsApp or phone in < 30 minutes.'
                  : 'Schnelle Antwort direkt von Inhaber Umar Jabbar per WhatsApp oder Telefon in unter 30 Minuten.'}
              </p>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <a
                  href={partyWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-black text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white active:scale-98"
                >
                  <MessageSquare className="h-4 w-4 fill-white text-white" />
                  <span>{isEn ? 'WhatsApp Inquiry · 0176 70341602' : 'Per WhatsApp anfragen · 0176 70341602'}</span>
                </a>

                <a
                  href="tel:+4921669786951"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer bg-white hover:bg-[#ffedd5] text-[#16202a] border border-[#e8d5be] shadow-sm active:scale-98"
                >
                  <Phone className="h-4 w-4 text-[#4b3b2f]" />
                  <span>{isEn ? 'Call: 02166 9786951' : '02166 9786951 anrufen'}</span>
                </a>

                <Link
                  href="/catering"
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-bold text-[#b45309] hover:text-[#9a3412] hover:underline"
                >
                  <span>{isEn ? 'Or use our Detailed Catering Form' : 'Oder Catering-Formular nutzen'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
