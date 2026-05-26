export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">

      {/* Glow Background */}
      <div className="absolute w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-violet-600/20 blur-[120px] rounded-full top-0 left-0"></div>

      <div className="absolute w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-blue-500/20 blur-[120px] rounded-full bottom-0 right-0"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">

        <div className="glass glow premium-hover rounded-[32px] md:rounded-[40px] p-8 md:p-16 text-center">

          {/* Tag */}
          <p className="text-violet-400 uppercase tracking-widest text-xs md:text-sm">

            Enterprise Transformation

          </p>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mt-6 leading-tight">

            Ready To Transform
            <span className="gradient-text">
              {" "}Your Digital Infrastructure?
            </span>

          </h2>

          {/* Description */}
          <p className="text-gray-400 text-base md:text-lg mt-6 max-w-2xl mx-auto leading-relaxed">

            Partner with Infocera to architect scalable AI infrastructure,
            enterprise cloud systems and next-generation digital platforms.

          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">

            <button className="bg-gradient-to-r from-violet-600 to-blue-500 hover:scale-105 active:scale-95 transition px-8 py-4 rounded-2xl glow font-semibold">

              Book Consultation

            </button>

            <button className="border border-white/10 hover:bg-white/10 transition px-8 py-4 rounded-2xl">

              Explore Solutions

            </button>

          </div>

        </div>

      </div>

    </section>
  );
}