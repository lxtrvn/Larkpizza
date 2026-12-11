'use client';

import Image from 'next/image';
import { Calendar, ExternalLink, Phone } from 'lucide-react';
import walleyeFryImg from '@/src/assets/images/friday_walleye_fry_1796983131220.jpg';
import { RESTAURANT_INFO, WALLEYE_OPTIONS } from '@/lib/restaurant-data';

interface FishFryViewProps {
  onViewHours: () => void;
}

export default function FishFryView({ onViewHours }: FishFryViewProps) {
  return (
    <div className="space-y-12">
      {/* Editorial Story Hero */}
      <section className="bg-[#f7f7f5] border border-[#e5e5e0] rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-5">
            <p className="text-xs font-semibold text-[#1e7f43]">
              Friday Tradition · Red Lake, Minnesota
            </p>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight leading-[1.15] text-balance">
              Join us for our Walleye Friday Night Fish Fry!
            </h1>

            <p className="text-sm sm:text-base text-[#444444] leading-relaxed">
              On Friday nights at Larkspur Pizzeria we serve Walleye from Red
              Lake in Minnesota! The previous owners were from Grand Rapids, MN
              and International Falls, MN, and started the tradition of the
              Minnesota Walleye Fish Fry here in Larkspur over a decade ago! We
              have continued the tradition here as new owners and follow the
              same recipes and amazing Walleye that have been offered since the
              beginning!
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#555555]">
              <span>Friday Nights</span>
              <span aria-hidden="true">·</span>
              <span>Open Fridays 11:00 AM – 9:00 PM</span>
              <span aria-hidden="true">·</span>
              <span>Served with homemade tartar sauce &amp; lemons</span>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={RESTAURANT_INFO.toastOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#b81d24] hover:bg-[#93151b] text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>Order Online on Toast</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onViewHours}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#eaeae4] border border-[#dcdcd6] text-[#111111] font-semibold px-5 py-3 rounded-full text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Calendar className="w-4 h-4 text-[#1e7f43]" />
                <span>Hours &amp; Contact</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#eaeae4]">
            <Image
              src={walleyeFryImg}
              alt="Walleye Dinner with mashed potatoes, wild rice, lemon wedges, and homemade tartar sauce"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Walleye Options */}
      <section className="space-y-6">
        <div className="border-b-2 border-[#1e7f43] pb-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111111]">
            Friday Walleye Options
          </h2>
          <p className="text-xs sm:text-sm text-[#555555]">
            Both options come with our homemade tartar sauce and lemons!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WALLEYE_OPTIONS.map((item) => (
            <article
              key={item.id}
              className="bg-[#f7f7f5] border border-[#e5e5e0] rounded-2xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-2">
                {item.note && (
                  <p className="text-xs font-semibold text-[#1e7f43]">
                    {item.note}
                  </p>
                )}
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111111]">
                    {item.name}
                  </h3>
                  <span className="font-bold text-xl text-[#b81d24] tabular-nums shrink-0">
                    {item.priceDisplay}
                  </span>
                </div>
                <p className="text-sm text-[#555555] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-[#e2e2de] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#555555]">
                  Homemade tartar sauce &amp; lemons included
                </span>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 bg-[#111111] hover:bg-[#222222] text-white font-semibold px-4 py-2 rounded-full text-xs transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-3.5 h-3.5 text-[#6ee7b7]" />
                  <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
