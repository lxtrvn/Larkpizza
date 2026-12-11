'use client';

import Image from 'next/image';
import { ArrowLeft, ExternalLink, MapPin, Phone, Truck } from 'lucide-react';
import larkspurLogoImg from '@/src/assets/original/larkspur_logo.png';
import { DOORDASH_NEIGHBORHOODS, RESTAURANT_INFO } from '@/lib/restaurant-data';

interface DeliveryViewProps {
  onGoToMenu: () => void;
}

export default function DeliveryView({ onGoToMenu }: DeliveryViewProps) {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-[#f7f7f5] border border-[#e5e5e0] rounded-2xl p-6 sm:p-10 space-y-8">
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <div className="flex justify-center pb-1">
            <Image
              src={larkspurLogoImg}
              alt="Larkspur Pizzeria & Café official logo"
              width={132}
              height={101}
              referrerPolicy="no-referrer"
              className="h-20 w-auto object-contain"
            />
          </div>
          <p className="text-xs font-semibold text-[#1e7f43]">
            Take Out &amp; Delivery
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight">
            We Offer Take Out and Delivery Options!
          </h1>
          <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
            For take out call{' '}
            <strong className="text-[#111111]">303-681-2090</strong> to place
            your order! Let us know what time you want it ready by and we will
            do our best to accommodate your wishes! Or place your order online
            through Toast Tab.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={RESTAURANT_INFO.toastOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#b81d24] hover:bg-[#93151b] text-white font-semibold px-7 py-3.5 rounded-full text-sm sm:text-base transition-colors w-full sm:w-auto whitespace-nowrap"
          >
            <span>Order Online on Toast</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <a
            href={RESTAURANT_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 bg-[#111111] hover:bg-[#222222] text-white font-semibold px-6 py-3.5 rounded-full text-sm transition-colors w-full sm:w-auto whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#6ee7b7]" />
            <span>Call for Take Out: 303-681-2090</span>
          </a>
        </div>

        <div className="border-t border-[#e2e2de] pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-[#555555]">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-bold text-[#111111]">
              <MapPin className="w-4 h-4 text-[#1e7f43]" />
              <span>Take Out Pickup</span>
            </div>
            <p className="leading-relaxed">
              {RESTAURANT_INFO.fullAddress}. Call{' '}
              <strong className="text-[#111111]">303-681-2090</strong> and let
              us know what time you want your order ready!
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 font-bold text-[#111111]">
              <Truck className="w-4 h-4 text-[#1e7f43]" />
              <span>We Deliver via DoorDash</span>
            </div>
            <p className="text-[#333333] font-medium">
              We deliver via DOORDASH to the following neighborhoods:
            </p>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs sm:text-sm text-[#555555] pt-1">
              {DOORDASH_NEIGHBORHOODS.map((area) => (
                <li key={area}>· {area}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center pt-2">
          <button
            type="button"
            onClick={onGoToMenu}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e7f43] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Browse the Full Menu First</span>
          </button>
        </div>
      </div>
    </div>
  );
}
