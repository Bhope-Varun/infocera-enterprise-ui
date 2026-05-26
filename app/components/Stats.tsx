import {
  FaReact,
  FaNodeJs,
  FaAws,
  FaPython,
  FaDocker,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiMongodb,
  SiTypescript,
} from "react-icons/si";

const tech = [
  { name: "React", icon: <FaReact /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "AWS", icon: <FaAws /> },
  { name: "Python", icon: <FaPython /> },
  { name: "Docker", icon: <FaDocker /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "TypeScript", icon: <SiTypescript /> },
];

export default function Technologies() {
  return (
    <section
      id="technologies"
      className="py-24 bg-[#020617]"
    >

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16 fade-up">

          <p className="text-violet-400 uppercase tracking-widest text-sm">
            Technologies
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Enterprise Technology Stack
          </h2>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {tech.map((item, i) => (

            <div
              key={i}
              className="glass glow premium-hover rounded-2xl p-6 text-center"
            >

              <div className="text-4xl text-violet-400 flex justify-center">

                {item.icon}

              </div>

              <h3 className="mt-4 text-lg font-semibold">
                {item.name}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}