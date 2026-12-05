const partners = [
  { name: "Lulu Hypermarket", logo: "/partners/lulu.png" },
  { name: "Fathima", logo: "/partners/fathima.png" },
  { name: "MS Max", logo: "/partners/ms-max.png" },
  { name: "Makkah", logo: "/partners/makkah.png" },
  { name: "SPAR", logo: "/partners/spar.png" },
  { name: "Alfouz", logo: "/partners/alfouz.png" },
  { name: "Al Meera", logo: "/partners/al-meera.png" },
  { name: "Noor Shopping", logo: "/partners/noor-shopping.png" },
  { name: "Saihooth International", logo: "/partners/saihooth.png" },
  { name: "Mark & Save", logo: "/partners/mark-and-save.png" },
  { name: "Almandoos", logo: "/partners/almandoos.png" },
  { name: "Souq Sohar", logo: "/partners/souq.png" },
];

// Two identical halves so the -50% scroll loops without a visible jump.
const half = [...partners, ...partners];
const loop = [...half, ...half];

const PartnersMarquee = () => (
  <div className="mt-20">
    <p className="text-center text-[11px] font-bold uppercase tracking-[0.32em] text-brand-red">
      Our Retail Partners
    </p>

    <div
      className="partner-marquee relative mt-8 overflow-hidden py-6"
      aria-label="Our retail partners"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f7f5f1] to-transparent md:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f7f5f1] to-transparent md:w-32" />

      <div className="animate-partner-scroll flex w-max items-center">
        {loop.map((partner, index) => (
          <div
            key={`${partner.name}-${index}`}
            className="flex h-28 w-[300px] shrink-0 items-center justify-center px-6"
            aria-hidden={index >= partners.length}
          >
            <img
              src={partner.logo}
              alt={partner.name}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default PartnersMarquee;
