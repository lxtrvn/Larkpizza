'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronRight,
  ExternalLink,
  Mail,
  MapPin,
  Menu as MenuIcon,
  Phone,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import HomeView from '@/components/HomeView';
import MenuView from '@/components/MenuView';
import FishFryView from '@/components/FishFryView';
import DeliveryView from '@/components/DeliveryView';
import HoursContactView from '@/components/HoursContactView';
import {
  DOORDASH_NEIGHBORHOODS,
  NavTab,
  RESTAURANT_INFO,
} from '@/lib/restaurant-data';

const NAV_ITEMS: { id: NavTab; label: string; mobileLabel: string }[] = [
  { id: 'home', label: 'Home', mobileLabel: 'Home' },
  { id: 'menu', label: 'Menu', mobileLabel: 'Full Menu & Beer/Wine' },
  { id: 'friday_fish_fry', label: 'Walleye', mobileLabel: 'Walleye Friday Fish Fry' },
  { id: 'order', label: 'Delivery', mobileLabel: 'Delivery & Take Out' },
  { id: 'reservations', label: 'Hours', mobileLabel: 'Business Hours & Contact' },
];

export default function LarkspurShell() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [hasNavigated, setHasNavigated] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigate = (tab: NavTab) => {
    setHasNavigated(true);
    setActiveTab(tab);
    setMobileMenuOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView onNavigate={handleNavigate} />;
      case 'menu':
        return <MenuView />;
      case 'friday_fish_fry':
        return <FishFryView onViewHours={() => handleNavigate('reservations')} />;
      case 'order':
        return <DeliveryView onGoToMenu={() => handleNavigate('menu')} />;
      case 'reservations':
        return <HoursContactView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111] pb-14 md:pb-0">
      {/* Top Friday Special Announcement Ribbon (non-sticky) */}
      <div className="bg-[#111111] text-[#f7f7f5] px-4 py-2 text-xs sm:text-sm text-center">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span className="font-semibold text-[#6ee7b7]">
            Friday Night Special
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Join us on Fridays for our Walleye Friday Night Fish Fry from Red
            Lake, Minnesota!
          </span>
          <button
            type="button"
            onClick={() => handleNavigate('friday_fish_fry')}
            className="underline font-semibold text-white hover:text-[#6ee7b7] cursor-pointer whitespace-nowrap"
          >
            Click here to learn more!
          </button>
        </div>
      </div>

      {/* Main Sticky Navigation Header (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b-2 border-[#1e7f43]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#111111] hover:text-[#1e7f43] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e7f43]"
          >
            Larkspur Pizzeria &amp; Café
          </button>

          {/* Zone 2: Clean Typography Nav Links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`py-1 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-[#1e7f43] text-[#111111] font-semibold'
                      : 'border-transparent text-[#555555] hover:text-[#111111] hover:border-[#d6d6ce]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action (+ Mobile Drawer Toggle) */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={RESTAURANT_INFO.toastOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 bg-[#b81d24] hover:bg-[#93151b] text-white font-semibold px-4 py-2 rounded-full text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0"
            >
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span>Order Online</span>
              <ExternalLink className="w-3 h-3 opacity-90" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg text-[#111111] hover:bg-[#f7f7f5] cursor-pointer"
              aria-label="Toggle Navigation"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <MenuIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#f7f7f5] border-t border-[#e5e5e0] px-4 py-3 space-y-1 text-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'bg-[#1e7f43] text-white font-semibold'
                      : 'text-[#111111] hover:bg-[#eaeae4]'
                  }`}
                >
                  <span>{item.mobileLabel}</span>
                  <ChevronRight className="w-4 h-4 opacity-70" />
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {hasNavigated ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderActiveView()}
            </motion.div>
          </AnimatePresence>
        ) : (
          <div>{renderActiveView()}</div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-[#1e7f43] bg-[#111111] text-[#d6d6d2] text-sm pt-12 pb-16 md:pb-12 px-4 sm:px-6 mt-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <h3 className="font-display text-white text-lg font-bold">
              {RESTAURANT_INFO.name}
            </h3>
            <p className="text-xs text-[#b5b5ad] leading-relaxed">
              {RESTAURANT_INFO.owners} and our amazing staff are proud to be a
              part of the long-standing history surrounding Larkspur, Colorado.
            </p>
            <div className="pt-1 flex items-center gap-2.5 text-white">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="p-2 bg-[#222222] rounded-full hover:bg-[#1e7f43] transition-colors"
                aria-label="Call Larkspur Pizzeria"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="p-2 bg-[#222222] rounded-full hover:bg-[#1e7f43] transition-colors"
                aria-label="Email Larkspur Pizzeria"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-[#222222] rounded-full hover:bg-[#1e7f43] transition-colors"
                aria-label="Get GPS Directions"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-white font-bold text-xs tracking-wider uppercase">
              Hours
            </h4>
            <div className="text-xs space-y-1.5 text-[#b5b5ad] tabular-nums">
              <p className="flex justify-between gap-2">
                <span>Mon:</span>
                <span>Closed</span>
              </p>
              <p className="flex justify-between gap-2">
                <span>Tue – Thu:</span>
                <span className="text-white">3:00 PM – 8:00 PM</span>
              </p>
              <p className="flex justify-between gap-2 font-semibold text-[#6ee7b7]">
                <span>Fri (Walleye Fry!):</span>
                <span>11:00 AM – 9:00 PM</span>
              </p>
              <p className="flex justify-between gap-2">
                <span>Sat – Sun:</span>
                <span className="text-white">11:00 AM – 9:00 PM</span>
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-white font-bold text-xs tracking-wider uppercase">
              Dine In, Take Out &amp; Delivery
            </h4>
            <ul className="text-xs space-y-1.5 text-[#b5b5ad]">
              <li>· Dine in with the entire family</li>
              <li>· Call 303-681-2090 for take out</li>
              <li>· Online ordering via Toast Tab</li>
              <li>· DoorDash to {DOORDASH_NEIGHBORHOODS.join(', ')}</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-white font-bold text-xs tracking-wider uppercase">
              Location &amp; Contact
            </h4>
            <p className="text-xs text-[#b5b5ad] leading-relaxed">
              {RESTAURANT_INFO.addressLine1}
              <br />
              {RESTAURANT_INFO.addressLine2}
            </p>
            <p className="text-xs text-white font-medium pt-1">
              Phone:{' '}
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="text-[#6ee7b7] font-bold hover:underline tabular-nums"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto border-t border-[#2a2a28] mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#a8a8a2] gap-3">
          <p>{RESTAURANT_INFO.copyright}</p>
          <p className="text-[11px] text-[#8e8e88]">
            {RESTAURANT_INFO.fullAddress} · {RESTAURANT_INFO.phoneDisplay}
          </p>
        </div>
      </footer>

      {/* Compact Mobile Bottom Action Bar (<= 15% mobile viewport cap) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-12 bg-[#111111] border-t border-[#2a2a28] px-3 flex items-center gap-2">
        <a
          href={RESTAURANT_INFO.phoneHref}
          className="flex-1 h-9 rounded-lg bg-white text-[#111111] font-semibold text-xs flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[#1e7f43]" />
          <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
        </a>
        <a
          href={RESTAURANT_INFO.toastOrderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-9 rounded-lg bg-[#b81d24] text-white font-semibold text-xs flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <UtensilsCrossed className="w-3.5 h-3.5" />
          <span>Order Online</span>
        </a>
      </div>
    </div>
  );
}
