"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "motion/react";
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
    <MotionConfig reducedMotion="user">
      <motion.footer
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: [0.22, 0.72, 0.22, 1] }}
        className="relative mx-auto mt-auto pb-12 md:pb-0 max-w-303 bg-zinc-950 border-t border-zinc-800 text-zinc-300 overflow-hidden"
      >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-20 py-5">
        <Link href="/contact" className="text-lg cursor-pointer transition-colors hover:text-sky-300">Reach out &#8594;</Link>
        <TextHoverEffect text="ANSHUL" />
        <div className="text-lg">{timeNow}</div>
      </div>
      </motion.footer>
    </MotionConfig>
  );
};

export default Footer;

