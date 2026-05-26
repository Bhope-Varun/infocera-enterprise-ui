const testimonials = [
  {
    name: "David Miller",
    role: "CTO, NexaCloud",
    image:
      "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Infocera transformed our cloud infrastructure with enterprise-grade AI systems and automation.",
  },

  {
    name: "Sophia Anderson",
    role: "Director, CyberNova",
    image:
      "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "The team delivered exceptional cybersecurity and scalable enterprise architecture solutions.",
  },

  {
    name: "James Wilson",
    role: "Founder, AIVerse",
    image:
      "https://randomuser.me/api/portraits/men/68.jpg",
    review:
      "Their AI-powered infrastructure dramatically improved our operational efficiency.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-[#020617]">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-20 fade-up">

          <p className="text-violet-400 uppercase tracking-widest text-sm">
            Testimonials
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-4">
            Trusted By Enterprise Leaders
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Hear from business leaders and enterprise teams
            building intelligent systems with Infocera.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item, i) => (

            <div
              key={i}
              className="glass glow premium-hover rounded-[30px] p-8"
            >

              {/* User */}
              <div className="flex items-center gap-4">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-violet-500"
                />

                <div>

                  <h3 className="text-xl font-semibold">
                    {item.name}
                  </h3>

                  <p className="text-gray-400 text-sm mt-1">
                    {item.role}
                  </p>

                </div>

              </div>

              {/* Review */}
              <p className="text-gray-300 mt-8 leading-relaxed">
                “{item.review}”
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}