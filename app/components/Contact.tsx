export default function Contact() {
  return (
    <section
      id="contact"
      className="py-32 bg-[#020617]"
    >

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div className="fade-up">

            <p className="text-violet-400 uppercase tracking-widest text-sm">
              Contact Us
            </p>

            <h2 className="text-5xl md:text-6xl font-bold mt-6 leading-tight">
              Let’s Build The Future Together
            </h2>

            <p className="text-gray-400 mt-8 text-lg leading-relaxed">

              Leading IT services provider delivering innovative
              technology solutions that drive business growth
              and digital transformation.

            </p>

            <div className="space-y-6 mt-10">

              {/* Email */}
              <div className="glass p-5 rounded-2xl">

                <p className="text-gray-400 text-sm">
                  Email
                </p>

                <h3 className="text-xl font-semibold mt-2">
                  info@infocera.in
                </h3>

              </div>

              {/* Phone */}
              <div className="glass p-5 rounded-2xl">

                <p className="text-gray-400 text-sm">
                  Phone
                </p>

                <h3 className="text-xl font-semibold mt-2">
                  +91 8882824948
                </h3>

              </div>

              {/* Address */}
              <div className="glass p-5 rounded-2xl">

                <p className="text-gray-400 text-sm">
                  Headquarters
                </p>

                <h3 className="text-lg font-semibold mt-2 leading-relaxed">

                  First Floor, L29-L34, Block L,
                  Connaught Place, New Delhi,
                  Delhi - 110001

                </h3>

              </div>

            </div>

          </div>

          {/* RIGHT */}
          <div className="glass glow premium-hover rounded-[40px] p-8 fade-up fade-delay-2">

            <div className="space-y-6">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-white/10 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="email"
                placeholder="Business Email"
                className="w-full bg-white/10 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="text"
                placeholder="Company Name"
                className="w-full bg-white/10 border border-white/10 rounded-2xl px-5 py-4 outline-none"
              />

              <textarea
                placeholder="Tell us about your project..."
                className="w-full h-40 bg-white/10 border border-white/10 rounded-2xl px-5 py-4 outline-none resize-none"
              ></textarea>

              <button className="w-full bg-gradient-to-r from-violet-600 to-blue-500 hover:scale-[1.02] transition py-4 rounded-2xl font-semibold glow">

                Book Enterprise Consultation

              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}