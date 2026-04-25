import React, { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: "How long does shipping take?",
    a: "Standard shipping usually takes 3-5 business days. Express shipping options are available at checkout for most locations.",
  },
  {
    q: "Can I return worn sneakers?",
    a: "Returns are accepted within 30 days for unworn pairs in original packaging. For fit issues, we recommend trying the pair indoors first.",
  },
  {
    q: "Do you restock sold out colors?",
    a: "Popular colorways are restocked in small batches. Join the newsletter in the footer to get notified before public release.",
  },
  {
    q: "How do I choose the right size?",
    a: "Our sneakers run true-to-size for most users. If you prefer extra room or wear thicker socks, consider going half a size up.",
  },
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const itemsRef = useRef([]);

  useGSAP(() => {
    gsap.fromTo(
      headingRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      itemsRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 68%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section id="faq" ref={sectionRef} className="w-screen bg-gradient-to-b from-black to-[#101010] text-white px-4 sm:px-6 md:px-10 py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <div ref={headingRef}>
          <p className="text-white/60 uppercase tracking-[0.2em] text-xs">Need answers?</p>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase mt-3 mb-8 md:mb-10">FAQs</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((item, index) => {
            const isOpen = index === openIndex;

            return (
              <article
                key={item.q}
                ref={(el) => {
                  itemsRef.current[index] = el;
                }}
                className="rounded-2xl border border-white/15 bg-white/[0.02] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  className="w-full px-5 md:px-7 py-4 md:py-5 min-h-12 text-left flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  <span className="font-semibold text-base sm:text-lg">{item.q}</span>
                  <span className="w-8 h-8 inline-flex items-center justify-center rounded-full border border-white/20 text-xl text-white/80">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div id={`faq-panel-${index}`} className="px-5 md:px-7 pb-6 text-white/70 leading-7 text-sm md:text-base">
                    {item.a}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
