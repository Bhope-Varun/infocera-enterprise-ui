"use client";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-32 relative overflow-hidden bg-[#020617] bg-grid">

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-violet-600/20 blur-[120px] rounded-full top-10 left-10"></div>

      <div className="absolute w-[400px] h-[400px] bg-blue-500/20 blur-[120px] rounded-full bottom-10 right-10"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT CONTENT */}
        <div>

          <p className="text-violet-400 uppercase tracking-widest text-sm mb-6">
            AI Powered Digital Transformation
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Engineering Digital Infrastructure
            for the <span className="gradient-text">AI Era</span>
          </h1>

          <p className="text-gray-400 mt-6 text-lg leading-relaxed max-w-xl">
            We build scalable, intelligent and enterprise-grade digital systems
            for startups, enterprises and global organizations.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">

            <button className="bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-2xl transition glow">
              Book Consultation
            </button>

            <button className="border border-white/20 px-6 py-3 rounded-2xl hover:bg-white/10 transition">
              Explore Services
            </button>

          </div>

          {/* Mini Stats */}
          <div className="flex gap-8 mt-12">

            <div>
              <h3 className="text-3xl font-bold gradient-text">
                120+
              </h3>

              <p className="text-gray-400 mt-2">
                Enterprise Projects
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold gradient-text">
                98%
              </h3>

              <p className="text-gray-400 mt-2">
                Client Satisfaction
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="relative">

          {/* Floating Card */}
          <div className="absolute -top-10 -left-10 glass rounded-3xl p-5 glow floating z-20">

            <p className="text-sm text-gray-400">
              AI Processing
            </p>

            <h3 className="text-2xl font-bold mt-2">
              99.9%
            </h3>

          </div>

          {/* Main Dashboard */}
          <div className="glass rounded-3xl p-6 glow floating">

            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop"
              alt="dashboard"
              className="rounded-2xl"
            />

          </div>

          {/* Bottom Card */}
          <div className="absolute -bottom-10 right-0 glass rounded-3xl p-5 glow floating-slow z-20">

            <p className="text-sm text-gray-400">
              Cloud Uptime
            </p>

            <h3 className="text-2xl font-bold mt-2">
              24/7
            </h3>

          </div>

        </div>

      </div>

    </section>
  );
}