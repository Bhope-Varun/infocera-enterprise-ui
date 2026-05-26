"use client";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden bg-grid pt-24 pb-16"
    >

      {/* Background Glow */}
      <div className="absolute w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-violet-600/20 blur-[120px] rounded-full top-0 left-0"></div>

      <div className="absolute w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-blue-500/20 blur-[120px] rounded-full bottom-0 right-0"></div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">

        {/* LEFT */}
        <div className="fade-up text-center lg:text-left">

          <p className="text-violet-400 uppercase tracking-[0.25em] text-xs md:text-sm mb-5">

            Seamless Connections

          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">

            Architecting
            <span className="gradient-text">
              {" "}Enterprise Systems
            </span>

            <br />

            for the Intelligent Future

          </h1>

          <p className="text-gray-400 mt-6 text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">

            Leading IT services provider delivering innovative
            technology solutions that drive business growth
            and digital transformation.

          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-8">

            <button className="bg-gradient-to-r from-violet-600 to-blue-500 hover:scale-105 active:scale-95 transition px-6 py-3 rounded-2xl glow font-medium">

              Book Consultation

            </button>

            <button className="border border-white/10 hover:bg-white/10 transition px-6 py-3 rounded-2xl">

              Explore Services

            </button>

          </div>

          {/* Stats */}
          <div className="flex justify-center lg:justify-start gap-10 mt-10">

            <div>

              <h3 className="text-2xl md:text-3xl font-bold gradient-text">
                120+
              </h3>

              <p className="text-gray-400 text-sm mt-1">
                Projects
              </p>

            </div>

            <div>

              <h3 className="text-2xl md:text-3xl font-bold gradient-text">
                98%
              </h3>

              <p className="text-gray-400 text-sm mt-1">
                Satisfaction
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT */}
        <div className="relative fade-up fade-delay-2 max-w-xl mx-auto">

          {/* Top Floating Card */}
          <div className="absolute -top-4 md:-top-6 -left-2 md:-left-6 glass glow rounded-2xl p-3 md:p-4 floating z-20">

            <p className="text-[10px] md:text-xs text-gray-400">
              AI Processing
            </p>

            <h3 className="text-lg md:text-xl font-bold mt-1">
              99.9%
            </h3>

          </div>

          {/* Main Image */}
          <div className="glass glow premium-hover rounded-[28px] p-3 md:p-4 floating overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop"
              alt="dashboard"
              className="rounded-2xl w-full h-[260px] sm:h-[340px] md:h-[420px] object-cover"
            />

          </div>

          {/* Bottom Card */}
          <div className="absolute -bottom-4 md:-bottom-6 right-0 glass glow rounded-2xl p-3 md:p-4 floating-slow z-20">

            <p className="text-[10px] md:text-xs text-gray-400">
              Cloud Uptime
            </p>

            <h3 className="text-lg md:text-xl font-bold mt-1">
              24/7
            </h3>

          </div>

        </div>

      </div>

    </section>
  );
}