"use client";

import { useEffect, useState } from "react";

export default function CursorGlow() {

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {

    const moveCursor = (e: MouseEvent) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };

  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-[300px] h-[300px] rounded-full pointer-events-none z-0"
      style={{
        background:
          "radial-gradient(circle, rgba(124,58,237,0.15) 0%, rgba(59,130,246,0.05) 40%, transparent 70%)",

        transform: `translate(${position.x - 150}px, ${position.y - 150}px)`,

        transition: "transform 0.1s linear",
      }}
    />
  );
}