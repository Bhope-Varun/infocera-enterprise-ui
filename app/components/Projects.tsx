const projects = [
  {
    title: "AI Analytics Suite",
    desc: "Enterprise AI dashboard with real-time analytics.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
  },

  {
    title: "SecureGuard Enterprise",
    desc: "AI-powered cybersecurity and enterprise protection.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
  },

  {
    title: "CloudSync Pro",
    desc: "Scalable cloud-native infrastructure ecosystem.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-[#020617]"
    >

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16 fade-up">

          <p className="text-violet-400 uppercase tracking-widest text-sm">
            Enterprise Products
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Intelligent Product Ecosystem
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Explore scalable enterprise platforms powering
            intelligent digital transformation.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">

          {projects.map((project, i) => (

            <div
              key={i}
              className="glass glow premium-hover rounded-[24px] overflow-hidden"
            >

              {/* Image */}
              <div className="overflow-hidden">

                <img
                  src={project.image}
                  alt={project.title}
                  className="h-52 w-full object-cover hover:scale-110 transition duration-700"
                />

              </div>

              {/* Content */}
              <div className="p-6">

                <h3 className="text-xl font-semibold">
                  {project.title}
                </h3>

                <p className="text-gray-400 mt-4 leading-relaxed text-sm">
                  {project.desc}
                </p>

                <button className="mt-6 bg-gradient-to-r from-violet-600 to-blue-500 px-4 py-2 rounded-xl glow hover:scale-105 transition text-sm">

                  View Platform

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}