import {
  FaGoogle,
  FaMicrosoft,
  FaAmazon,
  FaMeta,
} from "react-icons/fa6";

export default function Trusted() {
  return (
    <section className="py-16 bg-[#020617] overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-10 fade-up">

          <p className="text-gray-500 uppercase tracking-[0.3em] text-sm">

            Trusted Enterprise Ecosystem

          </p>

        </div>

        {/* Logos */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {/* Google */}
          <div className="glass glow premium-hover p-6 rounded-2xl text-center">

            <FaGoogle className="text-4xl mx-auto text-white" />

            <h3 className="mt-4 text-lg font-semibold">
              Google
            </h3>

          </div>

          {/* Microsoft */}
          <div className="glass glow premium-hover p-6 rounded-2xl text-center">

            <FaMicrosoft className="text-4xl mx-auto text-white" />

            <h3 className="mt-4 text-lg font-semibold">
              Microsoft
            </h3>

          </div>

          {/* Amazon */}
          <div className="glass glow premium-hover p-6 rounded-2xl text-center">

            <FaAmazon className="text-4xl mx-auto text-white" />

            <h3 className="mt-4 text-lg font-semibold">
              Amazon
            </h3>

          </div>

          {/* Meta */}
          <div className="glass glow premium-hover p-6 rounded-2xl text-center">

            <FaMeta className="text-4xl mx-auto text-white" />

            <h3 className="mt-4 text-lg font-semibold">
              Meta
            </h3>

          </div>

        </div>

      </div>

    </section>
  );
}