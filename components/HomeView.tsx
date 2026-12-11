'use client';

import Image from 'next/image';
import {
  ArrowRight,
  Clock,
  ExternalLink,
  Fish,
  MapPin,
  Phone,
  Truck,
  UtensilsCrossed,
  Wine,
} from 'lucide-react';
import pizzaBoxImg from '@/src/assets/original/pizza_box.jpg';
import walleyeDinnerImg from '@/src/assets/original/walleye_dinner.jpg';
import ownersImg from '@/src/assets/original/owners_matthew_heather.jpg';
import calzoneImg from '@/src/assets/original/calzone.jpg';
import wineBottlesImg from '@/src/assets/original/wine_bottles.jpg';
import {
  DOORDASH_NEIGHBORHOODS,
  NavTab,
  RESTAURANT_INFO,
} from '@/lib/restaurant-data';

interface HomeViewProps {
  onNavigate: (tab: NavTab) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <div className="space-y-16">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
          <p className="text-xs font-semibold tracking-wide text-[#1e7f43]">
            Larkspur, Colorado · 8815 Spruce Mountain Road
          </p>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#111111] leading-[1.12] text-balance max-w-2xl">
            Come experience our pizza, pasta, and other Italian favorites with
            the entire family!
          </h1>

          <p className="text-[#555555] text-base sm:text-lg leading-relaxed max-w-2xl">
            Whether you are looking to dine in, grab some take out, or just
            wanting a delivery, we have what you&apos;re looking for! Come in
            today for a taste of Larkspur comfort! We are ready to Serve you!
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={RESTAURANT_INFO.toastOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#b81d24] hover:bg-[#93151b] text-white font-semibold px-6 py-3 rounded-full text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b81d24]"
            >
              <span>Order Online</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => onNavigate('friday_fish_fry')}
              className="inline-flex items-center justify-center gap-2 bg-[#f7f7f5] hover:bg-[#ecece7] border border-[#dcdcd6] text-[#111111] font-semibold px-5 py-3 rounded-full text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e7f43]"
            >
              <Fish className="w-4 h-4 text-[#1e7f43]" />
              <span>Friday Walleye Fish Fry</span>
            </button>
          </div>
        </div>

        {/* Hero Original Pizza Photograph */}
        <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] lg:min-h-full rounded-2xl overflow-hidden bg-[#f7f7f5] border border-[#e5e5e0]">
          <Image
            src={pizzaBoxImg}
            alt="Freshly baked pizza from Larkspur Pizzeria and Café"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            referrerPolicy="no-referrer"
            className="object-cover object-center"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-5 text-white">
            <p className="text-sm font-semibold tracking-tight">
              What We Serve!
            </p>
            <p className="text-xs text-white/90 mt-0.5 leading-relaxed">
              We serve a large variety of pizza, pasta, sandwiches, salads,
              calzones, and appetizers!
            </p>
          </div>
        </div>
      </section>

      {/* Full-Width Practical Info Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-y border-[#e5e5e0] py-6">
        <a
          href={RESTAURANT_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#f7f7f5] transition-colors group"
        >
          <MapPin className="w-5 h-5 text-[#1e7f43] shrink-0 mt-0.5" />
          <div>
            <span className="block text-xs font-semibold text-[#555555]">
              Directions
            </span>
            <span className="block text-sm font-semibold text-[#111111] group-hover:underline">
              8815 Spruce Mountain Rd
            </span>
            <span className="block text-xs text-[#555555]">
              Larkspur, CO 80118
            </span>
          </div>
        </a>

        <a
          href={RESTAURANT_INFO.phoneHref}
          className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#f7f7f5] transition-colors group"
        >
          <Phone className="w-5 h-5 text-[#b81d24] shrink-0 mt-0.5" />
          <div>
            <span className="block text-xs font-semibold text-[#555555]">
              Call for Take Out
            </span>
            <span className="block text-sm font-semibold text-[#111111] tabular-nums group-hover:underline">
              {RESTAURANT_INFO.phoneDisplay}
            </span>
            <span className="block text-xs text-[#555555]">
              Let us know your pickup time
            </span>
          </div>
        </a>

        <button
          type="button"
          onClick={() => onNavigate('reservations')}
          className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#f7f7f5] transition-colors text-left cursor-pointer group"
        >
          <Clock className="w-5 h-5 text-[#1e7f43] shrink-0 mt-0.5" />
          <div>
            <span className="block text-xs font-semibold text-[#555555]">
              Business Hours
            </span>
            <span className="block text-sm font-semibold text-[#111111] tabular-nums group-hover:underline">
              Tue–Thu 3–8 PM · Fri–Sun 11–9
            </span>
            <span className="block text-xs text-[#555555]">Monday Closed</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('order')}
          className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#f7f7f5] transition-colors text-left cursor-pointer group"
        >
          <Truck className="w-5 h-5 text-[#1e7f43] shrink-0 mt-0.5" />
          <div>
            <span className="block text-xs font-semibold text-[#555555]">
              DoorDash Delivery
            </span>
            <span className="block text-sm font-semibold text-[#111111] group-hover:underline">
              5 Nearby Neighborhoods
            </span>
            <span className="block text-xs text-[#555555] line-clamp-1">
              {DOORDASH_NEIGHBORHOODS.join(', ')}
            </span>
          </div>
        </button>
      </section>

      {/* What We Serve Highlights */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold text-[#1e7f43]">
              What We Serve!
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
              A Taste of Larkspur Comfort
            </h2>
            <p className="text-sm text-[#555555]">
              We serve a large variety of pizza, pasta, sandwiches, salads, and
              appetizers — plus our famous Friday Walleye fish fry!
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e7f43] hover:text-[#165f32] cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Browse Full Menu</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured Friday Walleye Card */}
          <div className="lg:col-span-6 bg-[#f7f7f5] border border-[#e5e5e0] rounded-2xl overflow-hidden flex flex-col">
            <div className="relative h-60 sm:h-72 w-full bg-[#eaeae4]">
              <Image
                src={walleyeDinnerImg}
                alt="Red Lake Minnesota Walleye Fish Fry Dinner at Larkspur Pizzeria"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#1e7f43]">
                  Fridays Only · Red Lake, Minnesota
                </p>
                <h3 className="font-display text-xl font-bold text-[#111111]">
                  Walleye Friday Night Fish Fry
                </h3>
                <p className="text-sm text-[#555555] leading-relaxed">
                  Walleye from Red Lake in Minnesota breaded in saltine cracker
                  crumbs with two freshly prepared sides ($24.95), or as a
                  Walleye Po Boy ($16.95).
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('friday_fish_fry')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e7f43] hover:underline cursor-pointer"
                >
                  <span>Click here to learn more!</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Stacked Cards with Original Calzone & Wine Photos */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-6">
            <div className="bg-[#f7f7f5] border border-[#e5e5e0] rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 relative min-h-[180px] bg-[#eaeae4]">
                <Image
                  src={calzoneImg}
                  alt="Baked calzone served with marinara at Larkspur Pizzeria"
                  fill
                  sizes="(max-width: 640px) 100vw, 20vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1e7f43]">
                    <UtensilsCrossed className="w-4 h-4" />
                    <span>18&quot; · 14&quot; · 10&quot; &amp; Gluten Free</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#111111]">
                    Specialty &amp; Create Your Own Pizza
                  </h3>
                  <p className="text-sm text-[#555555] leading-relaxed">
                    From Mama Mia, Prime Time Philly Cheesesteak, and Pesto
                    Chicken to Margherita, Gluten Free crust, and golden
                    calzones.
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('menu')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e7f43] hover:underline cursor-pointer"
                  >
                    <span>View Pizza &amp; Calzones</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-[#f7f7f5] border border-[#e5e5e0] rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 relative min-h-[180px] bg-[#eaeae4]">
                <Image
                  src={wineBottlesImg}
                  alt="Torrigiani Chianti and Colterris Malbec wine selection at Larkspur Pizzeria"
                  fill
                  sizes="(max-width: 640px) 100vw, 20vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#1e7f43]">
                    <Wine className="w-4 h-4" />
                    <span>Pasta · Sandwiches · Beer &amp; Wine</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#111111]">
                    Italian Favorites, Drinks &amp; Desserts
                  </h3>
                  <p className="text-sm text-[#555555] leading-relaxed">
                    Homemade Gnocchi, Five-Layer Meat Lasagna, Italian Style
                    Sandwiches, salads, craft draft beer, and red &amp; white
                    wines.
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('menu')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e7f43] hover:underline cursor-pointer"
                  >
                    <span>See Pasta, Beer &amp; Wine Lists</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Owners' Welcome Section with Original Owners Photo */}
      <section className="bg-[#f7f7f5] border border-[#e5e5e0] rounded-2xl p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 relative aspect-[4/3] rounded-xl overflow-hidden bg-[#eaeae4]">
            <Image
              src={ownersImg}
              alt="Matthew and Heather Brooks of Larkspur Pizzeria and Café"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              referrerPolicy="no-referrer"
              className="object-cover object-top"
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold text-[#1e7f43]">
              Larkspur Pizzeria &amp; Cafe&apos;
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
              A Warm Welcome from Matthew &amp; Heather Brooks
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-[#444444] leading-relaxed">
              <p>
                Matthew and Heather Brooks and the rest of our amazing staff at
                the Larkspur Pizzeria &amp; Cafe&apos; are proud to be a part of
                the long-standing history surrounding Larkspur, Colorado.
              </p>
              <p>
                We are dedicated to providing you the best possible dining
                experience and service with a friendly smile and a warm welcome!
                If you are looking to dine in, grab some take out, or just
                wanting a delivery, we have what you&apos;re looking for!
              </p>
              <p className="font-semibold text-[#1e7f43]">
                Come in today for a taste of Larkspur comfort! We are ready to
                Serve you!
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#555555]">
              <span>Dine In</span>
              <span aria-hidden="true">·</span>
              <span>Take Out</span>
              <span aria-hidden="true">·</span>
              <span>DoorDash Delivery</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
