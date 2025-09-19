"use client";
import React from "react";

const HomePage = () => {
  return (
    <section className="relative text-center">
      <img
        src="https://images.unsplash.com/photo-1518972559570-0bfe8b9d1a5f"
        alt="Stage spotlight"
        className="rounded-3xl shadow-2xl w-full max-w-6xl mx-auto"
      />
      <div className="absolute inset-0 bg-black/50 rounded-3xl"></div>
      <h2 className="absolute inset-0 flex flex-col items-center justify-center text-5xl font-extrabold text-red-500 drop-shadow-2xl">
        The Stage is Yours
        <span className="text-xl text-gray-200 mt-4">Unleash Your Inner Star</span>
      </h2>

      <p className="mt-10 text-lg max-w-2xl mx-auto leading-relaxed">
        Welcome to StageStar — where every performance tells a story. Built with Next.js 15 and TailwindCSS.
      </p>
    </section>
  );
};

export default HomePage;
