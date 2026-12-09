import Link from "next/link";
import Image from "next/image";
import Navbar from "./components/Navbar";
import { createClient } from "@/lib/supabase/server";
import { calculateShowcaseRate } from "@/lib/leasing/calculator";
import { visibleBadge } from "@/lib/listings/badge";
import HeroSearch, { type HeroListing } from "./components/HeroSearch";
import { categoryPath } from "@/lib/config/categories";
import CategoryStrip from "./components/CategoryStrip";
import FaqSection from "./components/FaqSection";
import Reveal from "./components/Reveal";
import ThreeWays from "./components/ThreeWays";
import CtaBand from "./components/CtaBand";
import WhyFidens from "./components/WhyFidens";
import Reviews from "./components/Reviews";
import SiteFooter from "./components/SiteFooter";
import { PAWILONY } from "@/lib/pawilony/catalog";
import { getActiveSlides } from "@/lib/config/hero-slides";
import SectionHeading from "./components/SectionHeading";

interface FeaturedListing {
  id: string;
  slug: string;
  title: string;
  year: number | null;
  mileage_km: number | null;
  fuel: string | null;
  transmission: string | null;
  rate: number | null;
  badge: string | null;
  cover_url: string | null;
  is_marza: boolean;
}

interface LatestListing {
  id: string;
  slug: string;
  title: string;
  year: number | null;
  mileage_km: number | null;
  vehicle_type: string | null;
  fuel: string | null;
  power_hp: number | null;
  engine_cc: number | null;
  transmission: string | null;
  rate: number | null;
  badge: string | null;
  cover_url: string | null;
  is_marza: boolean;
}

export default async function Home() {
  const supabase = await createClient();

  const { data: featuredData } = await supabase
    .from("listings")
    .select("id, slug, title, year, mileage_km, fuel, transmission, price_pln, vat_type, badge, listing_images(url, is_cover)")
    .eq("status", "active")
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const featuredRaw = featuredData as { id: string; slug: string; title: string; year: number | null; mileage_km: number | null; fuel: string | null; transmission: string | null; price_pln: number | null; vat_type: string | null; badge: string | null; listing_images: { url: string; is_cover: boolean }[] | null } | null;
  const featured: FeaturedListing | null = featuredRaw
    ? {
        id: featuredRaw.id,
        slug: featuredRaw.slug,
        title: featuredRaw.title,
        year: featuredRaw.year,
        mileage_km: featuredRaw.mileage_km,
        fuel: featuredRaw.fuel,
        transmission: featuredRaw.transmission,
        rate: featuredRaw.price_pln ? calculateShowcaseRate(featuredRaw.price_pln, featuredRaw.vat_type === "marza") : null,
        badge: featuredRaw.badge,
        cover_url: extractCoverUrl(featuredRaw.listing_images),
        is_marza: featuredRaw.vat_type === "marza",
      }
    : null;

  let latestQuery = supabase
    .from("listings")
    .select("id, slug, title, year, mileage_km, fuel, engine_cc, power_hp, transmission, vehicle_type, price_pln, vat_type, badge, created_at, listing_images(url, is_cover)")
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .limit(3);

  if (featured) {
    latestQuery = latestQuery.neq("id", featured.id);
  }

  const { data: latestData } = await latestQuery;
  const latest: LatestListing[] = (latestData || []).map((row: { id: string; slug: string; title: string; year: number | null; mileage_km: number | null; fuel: string | null; engine_cc: number | null; power_hp: number | null; transmission: string | null; vehicle_type: string | null; price_pln: number | null; vat_type: string | null; badge: string | null; created_at: string; listing_images: { url: string; is_cover: boolean }[] | null }) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    year: row.year,
    mileage_km: row.mileage_km,
    vehicle_type: row.vehicle_type,
    fuel: row.fuel,
    power_hp: row.power_hp,
    engine_cc: row.engine_cc,
    transmission: row.transmission,
    rate: row.price_pln ? calculateShowcaseRate(row.price_pln, row.vat_type === "marza") : null,
    badge: visibleBadge(row.badge, row.created_at),
    cover_url: extractCoverUrl(row.listing_images),
    is_marza: row.vat_type === "marza",
  }));

  const { data: heroData } = await supabase
    .from("listings")
    .select("brand, model, price_pln, vat_type")
    .eq("status", "active")
    .eq("vehicle_type", "osobowe_dostawcze");
  const heroListings: HeroListing[] = (
    (heroData || []) as { brand: string | null; model: string | null; price_pln: number | null; vat_type: string | null }[]
  )
    .filter((row) => row.brand && row.model && row.price_pln)
    .map((row) => ({
      b: row.brand as string,
      m: row.model as string,
      p: row.price_pln as number,
      v: row.vat_type === "marza",
    }));
  const heroSlides = getActiveSlides();

  // Liczba aktywnych ofert w kazdej kategorii (prawdziwe dane, pokazywane na kafelkach)
  const { data: countData } = await supabase.from("listings").select("vehicle_type").eq("status", "active");
  const categoryCounts: Record<string, number> = { "/pawilony": Object.keys(PAWILONY).length };
  for (const row of (countData || []) as { vehicle_type: string }[]) {
    const key = categoryPath(row.vehicle_type);
    categoryCounts[key] = (categoryCounts[key] || 0) + 1;
  }

  return (
    <main className="min-h-screen" style={{ backgroundColor: "#f8f9fb" }}>

      <Navbar />

      {/* HERO */}
      <HeroSearch slides={heroSlides} listings={heroListings} />

      {/* KATEGORIE */}
      <ul
        className="px-4 py-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-1.5 text-[13px] list-none m-0"
        style={{ backgroundColor: "#ffffff", color: "#5b6475", borderBottom: "1px solid #e8eaed" }}
      >
        {["Bezpłatna kalkulacja leasingu", "Leasing dla firmy", "Zajmujemy się całym procesem"].map((t) => (
          <li key={t} className="flex items-center gap-2">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F0A500" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12l5 5L20 7" />
            </svg>
            {t}
          </li>
        ))}
      </ul>
      <ThreeWays />
      <CategoryStrip counts={categoryCounts} />

      {/* OGŁOSZENIE TYGODNIA */}
      {featured && (
        <section className="px-4 sm:px-6 py-10 sm:py-12" style={{ backgroundColor: "#ffffff" }}>
          <Reveal>
<div className="max-w-[1100px] mx-auto">
            <div className="flex items-end gap-3 mb-5 flex-wrap">
              <SectionHeading eyebrow="Polecane" title="Ogłoszenie tygodnia" />
              <span className="text-[11px] font-bold py-[3px] px-[10px] rounded-full" style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}>
                Wyróżnione
              </span>
            </div>

            <Link
              href={"/ogloszenia/" + featured.slug}
              className="group rounded-xl overflow-hidden flex flex-col lg:flex-row transition-all duration-300 hover:-translate-y-1 hover:shadow-lg block"
              style={{ backgroundColor: "#f8f9fb", border: "1px solid #e8eaed" }}
            >
              <div className="relative w-full lg:w-[400px] h-48 sm:h-64 lg:h-auto flex-shrink-0 flex items-center justify-center overflow-hidden" style={{ backgroundColor: "#e8eaed" }}>
                {featured.cover_url ? (
                  <Image src={featured.cover_url} alt={featured.title} fill sizes="(max-width: 1024px) 100vw, 400px" className="object-cover transition-transform duration-500 group-hover:scale-110" priority />
                ) : (
                  <span className="text-sm" style={{ color: "#aaa" }}>Brak zdjęcia</span>
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col">
                <div className="text-[11px] font-bold py-[3px] px-[10px] rounded-[3px] inline-block mb-3 self-start" style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}>
                  Ogłoszenie tygodnia
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-[28px] font-bold mb-2 [overflow-wrap:anywhere]" style={{ color: "#1B2A4A" }}>
                  {featured.title}
                </h3>
                <p className="text-sm mb-5" style={{ color: "#5f6b7a" }}>
                  {[
                    featured.year,
                    featured.mileage_km ? formatNumber(featured.mileage_km) + " km" : null,
                    featured.fuel ? capitalize(featured.fuel) : null,
                    featured.transmission ? capitalize(featured.transmission) : null,
                  ].filter(Boolean).join(" \u00B7 ")}
                </p>
                {featured.rate && (
                  <div className="text-[28px] sm:text-3xl lg:text-[36px] font-bold mb-5" style={{ color: "#1B2A4A" }}>
                    od {formatNumber(Math.round(featured.rate))} zł <span className="text-base font-normal" style={{ color: "#5f6b7a" }}>/miesiąc{!featured.is_marza && " netto"}</span>
                  </div>
                )}
                <span className="font-bold rounded-lg py-3.5 px-6 sm:px-8 text-sm sm:text-[15px] self-start" style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}>
                  Sprawdź ofertę &rarr;
                </span>
              </div>
            </Link>
          </div>
</Reveal>
        </section>
      )}

      {/* NAJNOWSZE OFERTY */}
      {latest.length > 0 && (
        <section className="px-4 sm:px-6 py-10 sm:py-12">
          <Reveal>
<div className="max-w-[1100px] mx-auto">
            <div className="flex justify-between items-end mb-6 gap-4">
              <SectionHeading eyebrow="Aktualna oferta" title="Dostępne od ręki" />
              <Link href="/ogloszenia" className="text-sm font-semibold hover:underline" style={{ color: "#8F5F00" }}>
                Zobacz wszystkie &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {latest.map((auto) => (
                <Link
                  key={auto.id}
                  href={"/ogloszenia/" + auto.slug}
                  className="group rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col"
                  style={{ backgroundColor: "#ffffff", border: "1px solid #e8eaed" }}
                >
                  <div className="relative h-44 sm:h-48 flex items-center justify-center overflow-hidden" style={{ backgroundColor:"#e8eaed" }}>
                    {auto.cover_url ? (
                      <Image src={auto.cover_url} alt={auto.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                    ) : (
                      <span className="text-sm" style={{ color: "#aaa" }}>Brak zdjęcia</span>
                    )}
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    {auto.badge && (
                      <div className="text-[10px] py-0.5 px-2 rounded-[3px] inline-block self-start mb-2"
                        style={{
                          backgroundColor: auto.badge === "Promocja" ? "#fff3e0" : "#e8f4e8",
                          color: auto.badge === "Promocja" ? "#b34700" : "#2a7a2a"
                        }}>
                        {auto.badge}
                      </div>
                    )}
                    <div className="text-base font-bold mb-1 line-clamp-2 [overflow-wrap:anywhere]" style={{ color: "#1B2A4A" }} title={auto.title}>{auto.title}</div>
                    <div className="flex items-center gap-3 text-[13px] mb-3" style={{ color: "#5f6b7a" }}>
                      {auto.year && (
                        <span className="flex items-center gap-1">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#F0A500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                            <path d="M16 2v4M8 2v4M3 10h18"></path>
                          </svg>
                          {auto.year}
                        </span>
                      )}
                      {auto.mileage_km ? (
                        <span className="flex items-center gap-1">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#F0A500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 18a8 8 0 1 1 16 0"></path>
                            <path d="M12 18l4-6"></path>
                          </svg>
                          {formatNumber(auto.mileage_km)} km
                        </span>
                      ) : null}
                    </div>
                    {specLine(auto.fuel, auto.engine_cc, auto.power_hp, auto.transmission) ? <div className="text-[13px] mb-3" style={{ color: "#555" }}>{specLine(auto.fuel, auto.engine_cc, auto.power_hp, auto.transmission)}</div> : null}
                    <div className="mt-auto pt-3 flex flex-wrap items-end justify-between gap-x-3 gap-y-2" style={{ borderTop: "1px solid #eef0f3" }}>
                      <div className="min-w-0">
                        {auto.rate ? (
                          <>
                          <div className="text-[12px] leading-none mb-1.5" style={{ color: "#5f6b7a" }}>Rata od</div>
                      <div className="text-[30px] font-bold leading-none" style={{ color: "#1B2A4A" }}>
                            {formatNumber(Math.round(auto.rate))} zł <span className="text-[12px] font-normal" style={{ color: "#5f6b7a" }}>/msc{!auto.is_marza && " netto"}</span>
                          </div>
                          <div className="text-[11px] leading-snug mt-1.5" style={{ color: "#5f6b7a" }}>Rata podglądowa, nie stanowi oferty.</div>
                          </>
                        ) : (
                          <div className="text-[13px]" style={{ color: "#5f6b7a" }}>Cena na zapytanie</div>
                        )}
                      </div>
                      <span className="shrink-0 rounded-lg px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors duration-300 group-hover:bg-[#1B2A4A] group-hover:text-white" style={{ backgroundColor: "#F0A500", color: "#1B2A4A" }}>Zobacz ofert&#281;</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
</Reveal>
        </section>
      )}

      {/* DLACZEGO FIDENS */}
      <WhyFidens />

      {/* OD ZAPYTANIA DO ODBIORU */}
      <section className="relative overflow-hidden px-4 sm:px-6 py-14 sm:py-20" style={{ backgroundColor: "#1B2A4A" }}>
        <div
          className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[600px] -translate-x-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(240,165,0,0.12) 0%, rgba(240,165,0,0) 70%)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-[1100px] mx-auto">
          <Reveal>
            <SectionHeading center onDark eyebrow="Proces" title="Od zapytania do odbioru" subtitle="Pięć kroków, które przechodzimy razem z Tobą." className="mb-14 sm:mb-16" />
          </Reveal>
          <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-4 gap-y-12 lg:gap-x-4">
            <div
              className="pointer-events-none absolute left-[10%] right-[10%] top-0 hidden lg:block"
              style={{ borderTop: "2px dashed rgba(240,165,0,0.35)" }}
              aria-hidden="true"
            />
            {[
              { nr: "1", tekst: "Złóż zapytanie online", icon: "M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8zM14 3v5h5M9 13h6M9 17h4" },
              { nr: "2", tekst: "Przygotowujemy propozycję finansowania", icon: "M5 3h14a1 1 0 011 1v16a1 1 0 01-1 1H5a1 1 0 01-1-1V4a1 1 0 011-1zM8 7h8M8 11h8M8 15h3" },
              { nr: "3", tekst: "Podpisz umowę", icon: "M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" },
              { nr: "4", tekst: "Wpłać opłatę wstępną", icon: "M3 6h18v12H3zM3 10h18M7 15h3" },
              { nr: "5", tekst: "Rejestrujemy, ubezpieczamy i wydajemy pojazd", icon: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4" },
            ].map((krok, i) => (
              <li key={krok.nr} className="relative">
                <Reveal delay={i * 80} className="h-full">
                  <div
                    className="relative h-full rounded-2xl px-4 pt-10 pb-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#F0A500]"
                    style={{ backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)" }}
                  >
                    <div
                      className="absolute -top-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full"
                      style={{ backgroundColor: "#F0A500", border: "4px solid #1B2A4A" }}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B2A4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={krok.icon} />
                      </svg>
                      <span
                        className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold"
                        style={{ backgroundColor: "#1B2A4A", color: "#F0A500", border: "1px solid rgba(240,165,0,0.6)" }}
                      >
                        {krok.nr}
                      </span>
                    </div>
                    <p className="text-[14px] font-semibold leading-snug text-white">{krok.tekst}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* OPINIE (ukryte, dopoki brak prawdziwych) */}
      <Reviews />

      {/* FAQ */}
      <FaqSection />


      <CtaBand />

      {/* STOPKA */}
      <SiteFooter />

    </main>
  );
}

function specLine(fuel: string | null, cc: number | null, power: number | null, transmission: string | null): string {
  return [
    fuel ? fuel.charAt(0).toUpperCase() + fuel.slice(1) : null,
    cc ? (cc / 1000).toFixed(1).replace(".", ",") + " l" : null,
    power ? power + " KM" : null,
    transmission ? transmission.charAt(0).toUpperCase() + transmission.slice(1) : null,
  ].filter(Boolean).join(" \u00B7 ")
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function formatNumber(n: number): string {
  return n.toLocaleString("pl-PL").replace(/,/g, " ");
}

function extractCoverUrl(images: { url: string; is_cover: boolean }[] | null | undefined): string | null {
  if (!images || images.length === 0) return null;
  const cover = images.find((img) => img.is_cover === true);
  return cover ? cover.url : images[0].url;
}

