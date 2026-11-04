"use client";

import * as React from "react";
import { Compass, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroSlide } from "@prisma/client";
import Link from "next/link";

interface HeroProps {
    slides: HeroSlide[];
    themeColor?: string;
    isMaintenanceActive?: boolean;
}

export function Hero({ slides, themeColor = "#0038a8", isMaintenanceActive = false }: HeroProps) {
    const [current, setCurrent] = React.useState(0);

    const defaultSlides: HeroSlide[] = React.useMemo(() => [
        {
            id: "default-slide-1",
            title: "Empowering Citizens Through Digital Governance",
            subtitle: null,
            tagline: "Welcome to the Official E-LGU Portal",
            imageUrl: "/images/lgu-seal-full.jpg",
            primaryBtnText: "Explore Online Services",
            primaryBtnLink: "#services",
            secondaryBtnText: "Municipal Leadership",
            secondaryBtnLink: "#leadership",
            barangay: null,
            order: 1,
            isActive: true,
            createdAt: new Date(),
            updatedAt: new Date(),
        },
        {
            id: "default-slide-2",
            title: "Fast, Transparent & Efficient Public Services",
            subtitle: null,
            tagline: "Local Government Unit Services",
            imageUrl: "/images/lgu-logo.png",
            primaryBtnText: "Apply for Permits",
            primaryBtnLink: "/user/services",
            secondaryBtnText: "Track Applications",
            secondaryBtnLink: "/user/services/requests",
            barangay: null,
            order: 2,
            isActive: true,
            createdAt: new Date(),
            updatedAt: new Date(),
        },
        {
            id: "default-slide-3",
            title: "24/7 Civic Safety & Emergency Response",
            subtitle: null,
            tagline: "Public Order & Disaster Response",
            imageUrl: "/images/lgu-seal-full.jpg",
            primaryBtnText: "Report Emergency",
            primaryBtnLink: "#emergency",
            secondaryBtnText: "Emergency Hotlines",
            secondaryBtnLink: "#emergency",
            barangay: null,
            order: 3,
            isActive: true,
            createdAt: new Date(),
            updatedAt: new Date(),
        },
    ], []);

    const effectiveSlides = React.useMemo(() => {
        return (slides && slides.length > 0) ? slides : defaultSlides;
    }, [slides, defaultSlides]);

    const next = React.useCallback(() => {
        setCurrent((prev) => (prev + 1) % effectiveSlides.length);
    }, [effectiveSlides.length]);

    const prev = React.useCallback(() => {
        setCurrent((prev) => (prev - 1 + effectiveSlides.length) % effectiveSlides.length);
    }, [effectiveSlides.length]);

    React.useEffect(() => {
        if (current >= effectiveSlides.length) {
            setCurrent(0);
        }
    }, [effectiveSlides.length, current]);

    React.useEffect(() => {
        if (effectiveSlides.length <= 1) return;
        const timer = setInterval(next, 5000);
        return () => clearInterval(timer);
    }, [effectiveSlides.length, next]);

    const [heroImageError, setHeroImageError] = React.useState<Record<string, boolean>>({});

    // Inline self-bootstrapping carousel script so auto-play and next/prev buttons
    // work immediately on the DOM even before or without React client hydration.
    const inlineCarouselScript = `
(function() {
    function initHeroCarousel() {
        var root = document.getElementById("hero-carousel-root");
        if (!root || root.dataset.carouselInit === "1") return;
        root.dataset.carouselInit = "1";

        var slides = root.querySelectorAll("[data-hero-slide]");
        var contents = root.querySelectorAll("[data-hero-content]");
        var dots = root.querySelectorAll("[data-hero-dot]");
        var prevBtn = root.querySelector("[data-hero-prev]");
        var nextBtn = root.querySelector("[data-hero-next]");
        var count = slides.length;
        if (count <= 1) return;

        var idx = 0;
        var themeColor = root.dataset.themeColor || "#0038a8";
        var timer = null;

        function showSlide(nextIdx) {
            idx = ((nextIdx % count) + count) % count;
            for (var i = 0; i < count; i++) {
                var isActive = i === idx;
                if (slides[i]) {
                    slides[i].style.opacity = isActive ? "1" : "0";
                    slides[i].style.zIndex = isActive ? "10" : "0";
                    slides[i].style.pointerEvents = isActive ? "auto" : "none";
                    var img = slides[i].querySelector("img");
                    if (img) {
                        img.style.transform = isActive ? "scale(1.05)" : "scale(1)";
                    }
                }
                if (contents[i]) {
                    contents[i].style.opacity = isActive ? "1" : "0";
                    contents[i].style.transform = isActive ? "translateY(0)" : "translateY(12px)";
                    contents[i].style.pointerEvents = isActive ? "auto" : "none";
                    contents[i].style.position = isActive ? "relative" : "absolute";
                    contents[i].style.inset = isActive ? "auto" : "0";
                    contents[i].style.visibility = isActive ? "visible" : "hidden";
                }
                if (dots[i]) {
                    dots[i].style.width = isActive ? "2.5rem" : "0.75rem";
                    dots[i].style.backgroundColor = isActive ? themeColor : "rgba(255,255,255,0.3)";
                }
            }
        }

        function startTimer() {
            if (timer) clearInterval(timer);
            timer = setInterval(function() {
                showSlide(idx + 1);
            }, 5000);
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", function(e) {
                e.preventDefault();
                showSlide(idx - 1);
                startTimer();
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener("click", function(e) {
                e.preventDefault();
                showSlide(idx + 1);
                startTimer();
            });
        }
        for (var d = 0; d < dots.length; d++) {
            (function(dotIndex) {
                dots[dotIndex].addEventListener("click", function(e) {
                    e.preventDefault();
                    showSlide(dotIndex);
                    startTimer();
                });
            })(d);
        }

        startTimer();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initHeroCarousel);
    } else {
        initHeroCarousel();
    }
    setTimeout(initHeroCarousel, 150);
})();
`;

    return (
        <section
            id="hero-carousel-root"
            data-theme-color={themeColor}
            className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-slate-950"
        >
            {/* Stacked Slide Backgrounds with Smooth CSS Crossfade */}
            {effectiveSlides.map((slide, index) => {
                const isCurrent = index === current;
                const slideImageUrl = heroImageError[slide.id]
                    ? "/images/lgu-seal-full.jpg"
                    : (slide.imageUrl || "/images/lgu-seal-full.jpg");

                return (
                    <div
                        key={slide.id || index}
                        data-hero-slide={index}
                        style={{
                            opacity: isCurrent ? 1 : 0,
                            zIndex: isCurrent ? 10 : 0,
                            pointerEvents: isCurrent ? "auto" : "none",
                        }}
                        className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
                        aria-hidden={!isCurrent}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={slideImageUrl}
                            alt={slide.title || "Hero Slide"}
                            onError={() => setHeroImageError((prevErr) => ({ ...prevErr, [slide.id]: true }))}
                            style={{
                                transform: isCurrent ? "scale(1.05)" : "scale(1)",
                            }}
                            className="absolute inset-0 w-full h-full object-cover filter brightness-90 transition-transform duration-[6000ms] ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/50 to-slate-950/90 z-10" />
                        <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay z-10" />
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent z-10 pointer-events-none" />
                    </div>
                );
            })}

            {/* Stacked Slide Foreground Content */}
            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 text-center w-full">
                {effectiveSlides.map((slide, index) => {
                    const isCurrent = index === current;
                    return (
                        <div
                            key={slide.id || index}
                            data-hero-content={index}
                            style={{
                                opacity: isCurrent ? 1 : 0,
                                transform: isCurrent ? "translateY(0)" : "translateY(12px)",
                                pointerEvents: isCurrent ? "auto" : "none",
                                position: isCurrent ? "relative" : "absolute",
                                inset: isCurrent ? "auto" : 0,
                                visibility: isCurrent ? "visible" : "hidden",
                            }}
                            className="space-y-6 md:space-y-10 max-w-5xl mx-auto transition-all duration-700 ease-out"
                        >
                            <div className="space-y-3 md:space-y-5">
                                {slide.tagline && (
                                    <span
                                        className="inline-block px-4 py-1.5 backdrop-blur-xl rounded-full text-[9px] sm:text-[11px] font-black uppercase tracking-[0.25em] md:tracking-[0.35em] text-white shadow-[0_0_20px_rgba(0,56,168,0.4)] border border-white/20"
                                        style={{ backgroundColor: `${themeColor}44` }}
                                    >
                                        {slide.tagline}
                                    </span>
                                )}
                                <h1 className="text-3xl xs:text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase italic tracking-tighter leading-[0.95] md:leading-[0.88] break-words max-w-4xl mx-auto drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)]">
                                    {(slide.title || "").replace(/-/g, "\u2011")}
                                </h1>
                            </div>

                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                                {slide.primaryBtnText && !isMaintenanceActive && (
                                    <Link href={slide.primaryBtnLink || "#"}>
                                        <Button
                                            className="px-6 py-3 md:px-10 md:py-5 h-auto text-white rounded-[2rem] font-black uppercase tracking-widest text-[8px] md:text-[10px] transition-all shadow-xl active:scale-95 flex items-center gap-2 md:gap-3 border-none hover:opacity-90"
                                            style={{ backgroundColor: themeColor, boxShadow: `0 20px 25px -5px ${themeColor}44` }}
                                        >
                                            <Compass className="w-4 h-4 md:w-5 md:h-5" />
                                            {slide.primaryBtnText}
                                        </Button>
                                    </Link>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Navigation Controls */}
            {effectiveSlides.length > 1 && (
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-30 flex justify-between px-4 md:px-10 pointer-events-none">
                    <button
                        type="button"
                        data-hero-prev="true"
                        onClick={prev}
                        aria-label="Previous slide"
                        className="w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white backdrop-blur-md transition-all pointer-events-auto cursor-pointer active:scale-90"
                    >
                        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                    </button>
                    <button
                        type="button"
                        data-hero-next="true"
                        onClick={next}
                        aria-label="Next slide"
                        className="w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white backdrop-blur-md transition-all pointer-events-auto cursor-pointer active:scale-90"
                    >
                        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                    </button>
                </div>
            )}

            {/* Slide Indicators */}
            {effectiveSlides.length > 1 && (
                <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30 flex gap-3">
                    {effectiveSlides.map((slide, i) => (
                        <button
                            key={slide.id || i}
                            type="button"
                            data-hero-dot={i}
                            onClick={() => setCurrent(i)}
                            aria-label={`Go to slide ${i + 1}`}
                            className={cn(
                                "h-1.5 transition-all rounded-full outline-none border-none cursor-pointer",
                                current === i ? "w-10" : "w-3 bg-white/30 hover:bg-white/50"
                            )}
                            style={{
                                width: current === i ? "2.5rem" : "0.75rem",
                                backgroundColor: current === i ? themeColor : "rgba(255,255,255,0.3)",
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Bottom Fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-slate-950 to-transparent z-20 pointer-events-none" />

            {/* Floating Indicators */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-4 pointer-events-none">
                <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/50 vertical-text">Scroll</span>
            </div>

            {/* Self-executing DOM controller so carousel works immediately */}
            <script dangerouslySetInnerHTML={{ __html: inlineCarouselScript }} />
        </section>
    );
}


function cn(...classes: any[]) {
    return classes.filter(Boolean).join(" ");
}
