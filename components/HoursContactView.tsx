'use client';

import Image from 'next/image';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import diningFireplaceImg from '@/src/assets/original/dining_fireplace.jpg';
import { BUSINESS_HOURS, RESTAURANT_INFO } from '@/lib/restaurant-data';

export default function HoursContactView() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-[#f7f7f5] border border-[#e5e5e0] rounded-2xl overflow-hidden">
        <div className="relative h-56 sm:h-72 w-full bg-[#eaeae4]">
          <Image
            src={diningFireplaceImg}
            alt="Cozy fireplace dining room inside Larkspur Pizzeria and Café"
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            referrerPolicy="no-referrer"
            className="object-cover"
          />
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-[#1e7f43]/10 text-[#1e7f43] rounded-full mx-auto flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <p className="text-xs font-semibold text-[#1e7f43]">
              Business Hours &amp; Contact
            </p>
            <h1 className="font-display text-3xl font-bold text-[#111111]">
              {RESTAURANT_INFO.name}
            </h1>
            <p className="text-sm text-[#555555]">
              {RESTAURANT_INFO.addressLine1} · {RESTAURANT_INFO.addressLine2}
            </p>
          </div>

          {/* Hours Table */}
          <div className="border-t border-[#e2e2de] pt-6 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#555555]">
              Hours
            </h2>
            <div className="divide-y divide-[#e5e5e0] text-sm">
              {BUSINESS_HOURS.map((row) => (
                <div
                  key={row.day}
                  className={`py-2.5 flex items-center justify-between gap-4 ${
                    row.isFriday ? 'text-[#1e7f43] font-semibold' : ''
                  }`}
                >
                  <span>
                    {row.day}
                    {row.note ? ` (${row.note})` : ''}
                  </span>
                  <span
                    className={`tabular-nums ${
                      row.isClosed ? 'text-[#555555]' : ''
                    }`}
                  >
                    {row.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact & Actions */}
          <div className="border-t border-[#e2e2de] pt-6 space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 bg-[#111111] hover:bg-[#222222] text-white font-semibold py-3 px-6 rounded-full text-sm transition-colors w-full sm:w-auto whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#6ee7b7]" />
                <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
              </a>

              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#1e7f43] hover:bg-[#165f32] text-white font-semibold py-3 px-6 rounded-full text-sm transition-colors w-full sm:w-auto whitespace-nowrap"
              >
                <MapPin className="w-4 h-4" />
                <span>Get Directions</span>
              </a>

              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#eaeae4] border border-[#dcdcd6] text-[#111111] font-semibold py-3 px-5 rounded-full text-sm transition-colors w-full sm:w-auto whitespace-nowrap"
              >
                <Mail className="w-4 h-4 text-[#1e7f43]" />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
