"use client";

import { useEffect, useState } from "react";

export default function Loader() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);

  }, []);

  if (!loading) return null;

  return (

    <div className="fixed inset-0 bg-[#020617] z-[9999] flex items-center justify-center">

      <div className="text-center">

        <div className="w-24 h-24 border-4 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

        <h1 className="text-4xl font-bold mt-8 tracking-widest">
          INFO<span className="gradient-text">CERA</span>
        </h1>

        <p className="text-gray-400 mt-4">
          Initializing Enterprise Systems...
        </p>

      </div>

    </div>

  );
}