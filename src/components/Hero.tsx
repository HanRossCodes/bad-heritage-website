"use client";
import logoImg from "@/assets/Bad Heritage-4.jpg";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const scrollToContent = () => {
    const nextSection = document.getElementById("main-content");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full h-screen bg-black text-white">
      <div className="fixed inset-0 w-full h-full z-0">
        <Image
          src={logoImg}
          alt="Bad Heritage Logo"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <button
        onClick={scrollToContent}
        className="group absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-zinc-400 hover:text-white transition-colors duration-200 focus:outline-none"
      >
        <span className="text-[10px] tracking-[0.2em] font-medium uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out">
          Scroll
        </span>
        <ChevronDown className="w-15 h-15 animate-bounce hover:cursor-pointer" />
      </button>
    </section>
  );
}
