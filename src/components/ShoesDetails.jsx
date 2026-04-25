import React from "react";

const ShoesDetails = () => {
  const featureRows = [
    {
      id: "feature-shank",
      title: ["3d shaped", "midfoot shank"],
      image: "/images/tempo-sole.png",
      imageClass: "w-[220px] sm:w-[280px] md:w-[360px]",
      reverse: false,
      text: "Designed for grip under pressure, the textured rubber outsole offers reliable traction and long-lasting durability. A precision-crafted outsole ensures confident footing, combining durability with responsive ground control.",
    },
    {
      id: "feature-midsole",
      title: ["phylon-injected", "midsole"],
      image: "/images/tempo-2.png",
      imageClass: "w-[230px] sm:w-[290px] md:w-[380px]",
      reverse: true,
      text: "Phylon-injected cushioning absorbs impact while maintaining a lightweight, responsive ride. Built for movement, this midsole delivers consistent comfort and smooth, stable transitions.",
    },
    {
      id: "feature-mesh",
      title: ["mesh", "innersleeve"],
      image: "/images/tempo-3.png",
      imageClass: "w-[230px] sm:w-[290px] md:w-[360px]",
      reverse: false,
      text: "A breathable mesh inner sleeve wraps the foot for a snug, sock-like fit and all-day comfort. Engineered mesh enhances airflow while maintaining a secure, adaptive feel during movement.",
    },
  ];

  const performanceTags = [
    "Traction Grip",
    "Ultra Light",
    "Eco Build",
    "Impact Foam",
    "Strong Stitch",
    "Rapid Dry",
  ];

  return (
    <section id="features" className="w-screen rounded-t-3xl md:rounded-t-4xl bg-gradient-to-br from-[#fafafa] via-[#e5e5e5] to-[#404040] px-4 sm:px-6 md:px-10 py-16 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl space-y-16 md:space-y-24">
        {featureRows.map((feature) => (
          <article
            key={feature.id}
            className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center ${feature.reverse ? "md:[&>div:first-child]:order-2" : ""}`}
          >
            <div className="flex justify-center md:justify-start">
              <img
                className={`${feature.imageClass} drop-shadow-[0_24px_30px_rgba(0,0,0,0.35)]`}
                src={feature.image}
                alt={feature.title.join(" ")}
              />
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl md:text-6xl uppercase text-black/90 font-black leading-[1.05]">
                {feature.title[0]}
                <br />
                {feature.title[1]}
              </h2>
              <p className="font-light max-w-xl leading-7 mt-5 text-black/85 text-sm sm:text-base">
                {feature.text}
              </p>
            </div>
          </article>
        ))}

        <div className="rounded-3xl bg-white/65 border border-black/5 p-6 sm:p-8 md:p-10">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black leading-[1.05] text-black/90">
            Performance <br /> that proves.
          </h2>

          <div className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-center">
            <div className="flex items-center justify-center lg:justify-start">
              <img className="w-[120px] sm:w-[160px] md:w-[220px]" src="/images/nike-logo.png" alt="Nike logo" />
            </div>

            <div className="flex justify-center lg:justify-end">
              <img
                className="w-[260px] sm:w-[340px] md:w-[440px] lg:w-[520px] rotate-[8deg] drop-shadow-[0_28px_36px_rgba(0,0,0,0.35)]"
                src="/images/tempo-4.png"
                alt="Nike performance sneaker"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {performanceTags.map((tag) => (
              <span
                key={tag}
                className="bg-white rounded-full px-4 py-2 shadow-md inline-flex text-sm sm:text-base font-black text-black/90"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShoesDetails;
