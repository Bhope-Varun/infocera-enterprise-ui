import {
  FaCloud,
  FaShieldHalved,
  FaRobot,
} from "react-icons/fa6";

import { HiCodeBracket } from "react-icons/hi2";

import { BsDatabaseGear } from "react-icons/bs";

const services = [
  {
    title: "AI & ML Solutions",
    desc: "Enterprise-grade artificial intelligence and machine learning systems.",
    icon: <FaRobot />,
  },

  {
    title: "Cloud Infrastructure",
    desc: "Scalable cloud-native architecture and deployment systems.",
    icon: <FaCloud />,
  },

  {
    title: "Cybersecurity",
    desc: "Advanced enterprise protection and security monitoring solutions.",
    icon: <FaShieldHalved />,
  },

  {
    title: "Web Platforms",
    desc: "Modern scalable web applications and digital platforms.",
    icon: <HiCodeBracket />,
  },

  {
    title: "Data Engineering",
    desc: "Big data processing, analytics and real-time intelligence pipelines.",
    icon: <BsDatabaseGear />,
  },

  {
    title: "Enterprise Consulting",
    desc: "Strategic enterprise digital transformation and automation consulting.",
    icon: <HiCodeBracket />,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-32 bg-[#020617] text-white"
    >

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20 fade-up">

          <p className="text-violet-400 uppercase tracking-widest text-sm">
            Services
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mt-4">
            Future Ready Digital Solutions
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">

            Enterprise-grade services designed for scalability,
            security and AI-driven transformation.

          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {services.map((service, i) => (

            <div
              key={i}
              className="group glass glow premium-hover p-8 rounded-[30px] transition duration-500 cursor-pointer overflow-hidden relative"
            >

              <div className="relative z-10">

                <div className="w-16 h-16 rounded-2xl bg-violet-600/20 flex items-center justify-center mb-8 text-3xl text-violet-400">

                  {service.icon}

                </div>

                <h3 className="text-2xl font-semibold">
                  {service.title}
                </h3>

                <p className="text-gray-400 mt-5 leading-relaxed">
                  {service.desc}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}