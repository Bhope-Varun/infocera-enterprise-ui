import {
  FaLinkedin,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="py-20 bg-black/30 border-t border-white/10">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-12">

          {/* Brand */}
          <div>

            <h2 className="text-3xl font-bold">
              INFO<span className="gradient-text">CERA</span>
            </h2>

            <p className="text-gray-400 mt-6 leading-relaxed">

              Leading enterprise IT solutions provider specializing
              in AI systems, cloud infrastructure, cybersecurity
              and digital transformation.

            </p>

          </div>

          {/* Company */}
          <div>

            <h3 className="text-xl font-semibold mb-6">
              Company
            </h3>

            <div className="space-y-4 text-gray-400">

              <p className="hover:text-white transition cursor-pointer">
                About
              </p>

              <p className="hover:text-white transition cursor-pointer">
                Services
              </p>

              <p className="hover:text-white transition cursor-pointer">
                Careers
              </p>

              <p className="hover:text-white transition cursor-pointer">
                Contact
              </p>

            </div>

          </div>

          {/* Solutions */}
          <div>

            <h3 className="text-xl font-semibold mb-6">
              Solutions
            </h3>

            <div className="space-y-4 text-gray-400">

              <p className="hover:text-white transition cursor-pointer">
                AI Systems
              </p>

              <p className="hover:text-white transition cursor-pointer">
                Cloud Infrastructure
              </p>

              <p className="hover:text-white transition cursor-pointer">
                Cybersecurity
              </p>

              <p className="hover:text-white transition cursor-pointer">
                Data Engineering
              </p>

            </div>

          </div>

          {/* Social */}
          <div>

            <h3 className="text-xl font-semibold mb-6">
              Connect
            </h3>

            <div className="flex gap-4">

              <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center hover:scale-110 transition cursor-pointer">

                <FaLinkedin />

              </div>

              <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center hover:scale-110 transition cursor-pointer">

                <FaInstagram />

              </div>

              <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center hover:scale-110 transition cursor-pointer">

                <FaXTwitter />

              </div>

            </div>

          </div>

        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center text-gray-500">

          © 2026 Infocera Technologies. All rights reserved.

        </div>

      </div>

    </footer>
  );
}