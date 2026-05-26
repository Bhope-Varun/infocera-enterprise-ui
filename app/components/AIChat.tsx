"use client";

import { useState } from "react";

export default function AIChat() {

  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-50">

      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-16 h-16 rounded-full bg-gradient-to-r from-violet-600 to-blue-500 hover:scale-110 transition glow text-3xl"
      >
        ✦
      </button>

      {/* Popup */}
      {open && (

        <div className="absolute bottom-24 right-0 w-[340px] glass glow rounded-[30px] overflow-hidden">

          {/* Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between">

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-full bg-violet-600 flex items-center justify-center font-bold">
                AI
              </div>

              <div>

                <h3 className="font-semibold">
                  Infocera AI
                </h3>

                <p className="text-green-400 text-sm">
                  Online
                </p>

              </div>

            </div>

            <button
              onClick={() => setOpen(false)}
              className="text-gray-400 hover:text-white text-xl"
            >
              ×
            </button>

          </div>

          {/* Messages */}
          <div className="p-5 space-y-4">

            <div className="bg-white/10 p-4 rounded-2xl text-sm">
              Hello 👋 Welcome to Infocera enterprise systems.
            </div>

            <div className="bg-violet-600 p-4 rounded-2xl text-sm ml-10">
              We need AI cloud solutions.
            </div>

            <div className="bg-white/10 p-4 rounded-2xl text-sm">
              Great! Our AI infrastructure team can help scale your business.
            </div>

          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/10 flex gap-3">

            <input
              type="text"
              placeholder="Ask something..."
              className="flex-1 bg-white/10 border border-white/10 rounded-2xl px-4 py-3 outline-none"
            />

            <button className="bg-gradient-to-r from-violet-600 to-blue-500 px-5 rounded-2xl">
              Send
            </button>

          </div>

        </div>

      )}

    </div>
  );
}