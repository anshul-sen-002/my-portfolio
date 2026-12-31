"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { TextHoverEffect } from "./ui/text-hover-effect";

const formatTime = () => new Date().toDateString();

const Footer = () => {
  const [timeNow, setTimeNow] = useState<string>("");

  useEffect(() => {
    const initialId = window.setTimeout(() => setTimeNow(formatTime()), 0);
    const intervalId = window.setInterval(() => setTimeNow(formatTime()), 1000);

    return () => {
      window.clearTimeout(initialId);
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <footer className="relative mx-auto mt-auto pb-12 md:pb-0 max-w-303 bg-zinc-950 border-t border-zinc-800 text-zinc-300 overflow-hidden">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-20 py-5">
        <Link href="/contact" className="text-lg cursor-pointer transition-colors hover:text-sky-300">Reach out &#8594;</Link>
        <TextHoverEffect text="ANSHUL" />
        <div className="text-lg">{timeNow}</div>
      </div>
    </footer>
  );
};

export default Footer;

