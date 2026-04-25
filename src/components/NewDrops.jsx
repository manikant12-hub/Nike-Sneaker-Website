import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const drops = [
  {
    id: 1,
    title: "Nike Zoom Spiral",
    label: "New",
    price: "$189",
    image: "/images/jordan.png",
    bg: "from-[#101010] via-[#1f1f1f] to-[#2f2f2f]",
  },
  {
    id: 2,
    title: "Air Sonic 9",
    label: "Limited",
    price: "$249",
    image: "/images/tempo.png",
    bg: "from-[#1e1a10] via-[#3b2f12] to-[#6a5016]",
  },
  {
    id: 3,
    title: "Jordan Flux One",
    label: "Hot",
    price: "$219",
    image: "/images/dtmax.png",
    bg: "from-[#1a0d0d] via-[#3c1212] to-[#6a1010]",
  },
];

const NewDrops = ({ onAddToCart }) => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);

  useGSAP(() => {
    gsap.fromTo(
      headingRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      cardsRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section id="drops" ref={sectionRef} className="w-screen bg-black text-white px-4 sm:px-6 md:px-10 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div ref={headingRef} className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 md:gap-6 mb-10 md:mb-12">
          <div>
            <p className="text-white/60 uppercase tracking-[0.2em] text-xs">Fresh line-up</p>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase leading-tight mt-3">
              New drops this week
            </h2>
          </div>
          <a
            href="#features"
            className="self-start md:self-auto border border-white/30 hover:border-white px-6 py-3 min-h-11 rounded-full uppercase tracking-[0.15em] text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Explore features
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {drops.map((item) => (
            <article
              key={item.id}
              ref={(el) => {
                cardsRef.current[item.id - 1] = el;
              }}
              className={`rounded-3xl bg-gradient-to-br ${item.bg} p-5 sm:p-6 md:p-7 border border-white/10 hover:border-white/40 transition-all duration-300 group min-h-[360px] md:min-h-[380px] flex flex-col`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] bg-white text-black font-bold px-3 py-1 rounded-full">
                  {item.label}
                </span>
                <span className="text-sm text-white/70">{item.price}</span>
              </div>

              <div className="relative flex-1 flex items-center justify-center my-5 md:my-6">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-[85%] md:w-[95%] rotate-[-18deg] group-hover:rotate-[-10deg] group-hover:scale-105 transition-all duration-500"
                  style={{ filter: "drop-shadow(0 25px 40px rgba(0,0,0,0.6))" }}
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wide">{item.title}</h3>
                <button
                  type="button"
                  aria-label={`Add ${item.title} to cart`}
                  onClick={() => onAddToCart?.(item)}
                  className="text-xs uppercase tracking-[0.12em] border border-white/30 px-4 py-2 min-h-11 rounded-full hover:bg-white hover:text-black transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  Add to bag
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewDrops;
