import PartnersMarquee from "../components/PartnersMarquee";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CountUp from "react-countup";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  ShieldCheck,
  Truck,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const productBg = "/images/products/pdct-bg.png";

const Home = () => {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const btnRef = useRef<HTMLDivElement | null>(null);

  const overviewSectionRef = useRef<HTMLElement | null>(null);
  const overviewImageWrapRef = useRef<HTMLDivElement | null>(null);
  const overviewImageRef = useRef<HTMLImageElement | null>(null);

  const slides = useMemo(
    () => [
      {
        image: "/videos/moms-love-poster.jpg",
        video: "/videos/moms-love-coconut.mp4",
        eyebrow: "New in Oman",
        title: (
          <>
            Mom&apos;s Love{" "}
            <span className="text-brand-red">Tender Coconut Water</span>
          </>
        ),
        description:
          "100% natural, naturally hydrating, with zero added sugar and no chemical preservatives. Now available in 200 ml and 1 L bottles at leading stores across Oman.",
        ctaLabel: "View Product",
        primaryCta: "/brands",
        secondaryCta: "/contact",
      },
      {
        image: "/images/hero/1.jpg",
        eyebrow: "Trusted FMCG distribution across Oman",
        title: (
          <>
            Premium <span className="text-brand-red">food brands</span> with
            stronger retail reach.
          </>
        ),
        description:
          "From Bodhini spices and pantry essentials to everyday food products, Masar Al Khaleej helps brands grow across Muscat and Dhofar with disciplined market execution.",
        ctaLabel: "Explore More",
        primaryCta: "/brands",
        secondaryCta: "/contact",
      },
      {
        image: "/videos/moms-love-supermarket-poster.jpg",
        video: "/videos/moms-love-supermarket.mp4",
        eyebrow: "Mom's Love is on the shelves",
        title: (
          <>
            No sugar. <span className="text-brand-red">No preservatives.</span>
          </>
        ),
        description:
          "Pure, refreshing Tender Coconut Water is now available at supermarkets across Oman, in 200 ml and 1 L bottles.",
        ctaLabel: "View Product",
        primaryCta: "/brands",
        secondaryCta: "/contact",
      },
      {
        image: "/images/hero/2.jpg",
        eyebrow: "Household & Kitchen Essentials",
        title: (
          <>
            Everyday Essentials Built for{" "}
            <span className="text-brand-red">Modern Living</span>
          </>
        ),
        description:
          "From cookware and kadai to flasks, plates, and practical home solutions, explore reliable products crafted for daily use and modern retail demand.",
        ctaLabel: "Explore Products",
        primaryCta: "/brands",
        secondaryCta: "/contact",
      },
      {
        image: "/images/hero/3.jpg",
        eyebrow: "Home Ambience",
        title: (
          <>
            Premium <span className="text-brand-red">Fragrance Collections</span>{" "}
            for Every Space
          </>
        ),
        description:
          "Discover KOVI air fresheners and authentic bakhoor selections designed to bring long-lasting freshness and elegance to homes, offices, and retail shelves.",
        ctaLabel: "Explore Fragrances",
        primaryCta: "/brands",
        secondaryCta: "/contact",
      },
      {
        image: "/images/hero/4.jpg",
        eyebrow: "Reliable supply chain support",
        title: (
          <>
            Faster <span className="text-brand-red">logistics</span>, execution,
            and market movement.
          </>
        ),
        description:
          "Our distribution network supports timely delivery, retail replenishment, and smooth movement of consumer goods across key Oman regions.",
        ctaLabel: "Explore More",
        primaryCta: "/logistics",
        secondaryCta: "/contact",
      },
    ],
    [],
  );

  const [activeSlide, setActiveSlide] = useState(0);

  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isVideoSlide = Boolean(slides[activeSlide].video);

  useEffect(() => {
    // The video slide advances when the video ends, so no timer for it.
    if (isVideoSlide) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length, activeSlide, isVideoSlide]);

  // If the browser blocks autoplay (e.g. low-power mode), don't get stuck.
  useEffect(() => {
    if (!isVideoSlide) return;
    const fallback = setTimeout(() => {
      const v = videoRef.current;
      if (!v || v.paused) {
        setActiveSlide((prev) => (prev + 1) % slides.length);
      }
    }, 4000);
    return () => clearTimeout(fallback);
  }, [isVideoSlide, activeSlide, slides.length]);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      subtitleRef.current,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
    )
      .fromTo(
        titleRef.current,
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power4.out" },
        "-=0.15",
      )
      .fromTo(
        descRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" },
        "-=0.3",
      )
      .fromTo(
        btnRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
        "-=0.2",
      );

    return () => {
      tl.kill();
    };
  }, [activeSlide]);

  // Scroll-based animations run ONCE. (They used to re-run on every hero slide
  // change, which made the whole page jump/bounce every few seconds.)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((elem) => {
        gsap.fromTo(
          elem,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: elem,
              start: "top 84%",
              once: true,
            },
          },
        );
      });

      if (overviewSectionRef.current && overviewImageRef.current) {
        gsap.to(overviewImageRef.current, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: overviewSectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const goPrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const [activeProduct, setActiveProduct] = useState(0);

  const products = [
    "/images/products/product-8.jpg", // Mom's Love Tender Coconut Water (new)
    "/images/products/product-1.webp",
    "/images/products/product-2.webp",
    "/images/products/product-3.webp",
    "/images/products/product-4.webp",
    "/images/products/product-5.webp",
    "/images/products/product-6.jpg",
    "/images/products/product-7.jpg",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveProduct((prev) => (prev + 1) % products.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [products.length]);

  return (
    <div className="overflow-hidden">
      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <img
              key={slide.image}
              src={slide.image}
              alt={`Hero slide ${index + 1}`}
              loading={index === activeSlide ? "eager" : "lazy"}
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                index === activeSlide ? "opacity-100" : "opacity-0"
              } ${slides[index].video ? "scale-110 blur-2xl" : ""}`}
            />
          ))}

          {isVideoSlide && (
            <div className="absolute inset-0 overflow-hidden xl:z-[5] xl:inset-auto xl:right-24 xl:top-1/2 xl:h-[72vh] xl:-translate-y-1/2 xl:aspect-[9/16] xl:rounded-xl xl:shadow-2xl 2xl:right-40">
              <video
                key={slides[activeSlide].video}
                ref={videoRef}
                src={slides[activeSlide].video}
                poster={slides[activeSlide].image}
                autoPlay
                muted={muted}
                playsInline
                preload="auto"
                onEnded={goNext}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          {isVideoSlide && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute hidden xl:z-[4] xl:block xl:right-[calc(6rem+40.5vh+2.5rem)] xl:top-1/2 xl:h-[52vh] xl:-translate-y-1/2 2xl:right-[calc(10rem+40.5vh+4rem)]"
            >
              <div className="absolute left-1/2 top-1/2 h-[135%] w-[230%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(163,230,53,0.38),rgba(132,204,22,0.14)_55%,transparent_78%)]" />
              <img
                src="/images/hero/coconut-bottles.webp"
                alt=""
                className="relative h-full w-auto drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)]"
              />
            </div>
          )}
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/40 to-black/15" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-28 pb-16">
          <div className={isVideoSlide ? "max-w-3xl xl:max-w-md 2xl:max-w-xl" : "max-w-3xl"}>
            <p
              ref={subtitleRef}
              className="mb-5 text-[11px] font-bold uppercase tracking-[0.38em] text-brand-red md:text-xs"
            >
              {slides[activeSlide].eyebrow}
            </p>

            <h1
              ref={titleRef}
              className={`max-w-3xl text-4xl font-extrabold leading-[1.02] tracking-tight text-white md:text-6xl ${
                isVideoSlide ? "xl:text-6xl" : "xl:text-7xl"
              }`}
            >
              {slides[activeSlide].title}
            </h1>

            <p
              ref={descRef}
              className="mt-6 max-w-2xl text-sm leading-7 text-white/80 md:text-base md:leading-8"
            >
              {slides[activeSlide].description}
            </p>

            <div ref={btnRef} className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to={slides[activeSlide].primaryCta}
                className="group inline-flex items-center justify-center gap-3 bg-brand-red px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-brand-red-dark"
              >
                {slides[activeSlide].ctaLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to={slides[activeSlide].secondaryCta}
                className="inline-flex items-center justify-center border border-white/25 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-white hover:text-brand-dark"
              >
                Partner With Us
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-3">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    index === activeSlide
                      ? "w-8 bg-brand-red"
                      : "w-2.5 bg-white/45 hover:bg-white/70"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {isVideoSlide && (
          <button
            onClick={() => setMuted((m) => !m)}
            className="absolute bottom-6 right-6 z-20 flex items-center gap-2 rounded-full border border-white/25 bg-black/40 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition hover:bg-black/60 xl:bottom-[calc(50%-36vh+1rem)] xl:right-28 2xl:right-44"
            aria-label={muted ? "Unmute video" : "Mute video"}
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            {muted ? "Sound on" : "Mute"}
          </button>
        )}

        <button
          onClick={goPrev}
          className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/25 p-3 text-white backdrop-blur-sm transition hover:bg-black/50 md:flex"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          onClick={goNext}
          className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/25 p-3 text-white backdrop-blur-sm transition hover:bg-black/50 md:flex"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 items-start gap-10 border-t border-b border-brand-dark/8 py-12 text-center lg:grid-cols-4 lg:gap-16">
            <div className="reveal space-y-3">
              <h3 className="text-4xl font-extrabold tracking-tight text-brand-dark md:text-5xl">
                <CountUp end={800} duration={2} />
                <span className="text-brand-red">+</span>
              </h3>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-dark/45 md:text-xs">
                Retailers Covered
              </p>
            </div>

            <div className="reveal space-y-3">
              <h3 className="text-4xl font-extrabold tracking-tight text-brand-dark md:text-5xl">
                <CountUp end={65} duration={2} />
                <span className="text-brand-red">/</span>
                <CountUp end={35} duration={2} />
              </h3>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-dark/45 md:text-xs">
                Modern Trade / General Trade
              </p>
            </div>

            <div className="reveal space-y-3">
              <h3 className="text-4xl font-extrabold tracking-tight text-brand-dark md:text-5xl">
                <CountUp end={2022} duration={2} />
              </h3>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-dark/45 md:text-xs">
                Established in Oman
              </p>
            </div>

            <div className="reveal space-y-3">
              <h3 className="text-4xl font-extrabold tracking-tight text-brand-dark md:text-5xl">
                <CountUp end={2} duration={2} />
              </h3>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-dark/45 md:text-xs">
                Key Regions: Muscat & Dhofar
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={overviewSectionRef}
        className="relative overflow-hidden bg-[#f7f5f1] py-20 md:py-24"
      >
        <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(circle_at_center,rgba(0,0,0,0.08)_1px,transparent_1px)] [background-size:32px_32px]" />

        <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(135deg,transparent_0%,transparent_38%,rgba(0,0,0,0.05)_38%,rgba(0,0,0,0.05)_39%,transparent_39%,transparent_61%,rgba(0,0,0,0.05)_61%,rgba(0,0,0,0.05)_62%,transparent_62%,transparent_100%)]" />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="reveal space-y-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-red">
              Company overview
            </p>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-brand-dark md:text-4xl xl:text-5xl">
              Building brand presence with{" "}
              <span className="text-brand-red">faster market access.</span>
            </h2>

            <p className="max-w-xl text-base leading-8 text-brand-dark/70 md:text-[17px]">
              Masar Al Khaleej distributes high-quality FMCG products through a
              growing retail network in Oman. The portfolio includes foods,
              beverages, dates, homecare, fragrance, and specialty consumer
              products.
            </p>

            <div className="grid gap-5 pt-3 sm:grid-cols-2">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-white text-brand-red shadow-sm">
                  📈
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-brand-dark">
                    Launch support
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-brand-dark/55">
                    Quick introductions backed by sales, marketing, and retail
                    execution.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-white text-brand-red shadow-sm">
                  🚚
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-brand-dark">
                    Distribution agility
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-brand-dark/55">
                    Coverage across modern trade, general trade, wholesalers,
                    and institutions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            ref={overviewImageWrapRef}
            className="reveal overflow-hidden rounded-md shadow-lg"
          >
            <img
              ref={overviewImageRef}
              src="/images/company.png"
              alt="Company Overview"
              loading="lazy"
              decoding="async"
              className="h-72 w-full scale-[1.03] object-cover sm:h-96 md:h-[500px] lg:h-[560px]"
            />
          </div>
        </div>
      </section>

      <section
        className="py-24 md:py-28 overflow-hidden bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: `url(${productBg})`,
        }}
      >
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-brand-red">
              Explore our products
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1e3a5f] md:text-5xl">
              Discover our product range
            </h2>
          </div>

          <div className="relative mx-auto max-w-6xl">
            {/* Fixed-size stage: items only move with transform/opacity, so
                nothing reflows and the page never jumps. */}
            <div className="relative mx-auto h-56 md:h-80">
              {products.map((image, index) => {
                const n = products.length;
                const half = Math.floor(n / 2);
                const d = ((index - activeProduct + n + half) % n) - half;
                const abs = Math.abs(d);
                const scale = abs === 0 ? 1.05 : abs === 1 ? 0.75 : 0.58;
                const opacity = abs === 0 ? 1 : abs === 1 ? 0.75 : abs === 2 ? 0.4 : 0;

                return (
                  <div
                    key={index}
                    onClick={() => setActiveProduct(index)}
                    className="absolute bottom-0 left-1/2 flex h-48 w-[150px] items-end justify-center transition-[transform,opacity] duration-500 ease-in-out will-change-transform [--step:95px] sm:w-[200px] sm:[--step:165px] md:h-72 md:w-[270px] md:[--step:235px]"
                    style={{
                      transform: `translateX(calc(-50% + ${d} * var(--step))) scale(${scale})`,
                      transformOrigin: "bottom center",
                      opacity,
                      zIndex: 10 - abs,
                      pointerEvents: abs > 2 ? "none" : "auto",
                    }}
                  >
                    <img
                      src={image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className={`h-full w-full cursor-pointer select-none object-contain ${
                        image.endsWith("product-8.jpg")
                          ? "rounded-xl shadow-xl"
                          : ""
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex justify-center gap-2">
              {products.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveProduct(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeProduct
                      ? "w-7 bg-brand-red"
                      : "w-2 bg-brand-dark/25"
                  }`}
                  aria-label={`Go to product ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f5f1] py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-brand-red">
              Our Capabilities
            </p>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-brand-dark md:text-4xl">
              Comprehensive Distribution Solutions
            </h2>
            <p className="mt-5 text-base leading-7 text-brand-dark/65">
              We provide end-to-end support for brands looking to penetrate and
              grow in the Omani market.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {[
              {
                icon: Globe,
                title: "Modern Trade Reach",
                text: "65% reach across major chains like Lulu, Al Meera, Spar And Noor.",
              },
              {
                icon: Truck,
                title: "Logistics Excellence",
                text: "Quick product launches enabled by our robust logistics and warehousing infrastructure.",
              },
              {
                icon: ShieldCheck,
                title: "Trade Execution",
                text: "Superior in-store marketing, shelf displays, and promotion management.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group reveal bg-[#ececec] p-8 transition-colors duration-300 hover:bg-brand-red"
              >
                <div className="mb-10 inline-flex h-20 w-20 items-center justify-center bg-white/70 text-brand-red transition-colors duration-300 group-hover:bg-white/15 group-hover:text-white">
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-extrabold tracking-tight text-brand-dark transition-colors duration-300 group-hover:text-white md:text-4xl">
                  {item.title}
                </h3>
                <p className="mt-6 text-xs leading-7 text-brand-dark/50 transition-colors duration-300 group-hover:text-white/80 md:text-sm">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <PartnersMarquee />
        </div>
      </section>
    </div>
  );
};

export default Home;
