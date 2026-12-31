"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { homePageStyles, spotlightStyles } from "@/public/dummyStyles";
import { Spotlight } from "@/components/ui/Spotlight";
import { Cover } from "@/components/ui/cover";
import { PointerHighlight } from "@/components/ui/pointer-highlight";
import ScrollReveal from "@/components/ScrollReveal";

export default function HomePage(): React.ReactElement {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((e) => {
        console.log("Autoplay Prevented ", e);
      });
    }
  }, []);

  return (
    <>
      <div className={`${homePageStyles.container} page-home`}>
        <div
          className={cn(
            homePageStyles.backgroundGrid.wrapper,
            homePageStyles.backgroundGrid.pattern,
          )}
        />

        <Spotlight className={spotlightStyles.position} fill="#7dd3fc" />

        <div className={homePageStyles.gradientOverlay}/>
          <section className={homePageStyles.heroSection}>
            <div className="relative">

              <h1 className={homePageStyles.h1}>
                Hey I&apos;m{" "}
               <span className={homePageStyles.spanWithMargin}>
                <Cover>Anshul</Cover>
              </span>
              </h1>
              
              <h2 className={homePageStyles.h2}>
                <span className="font-mono text-sky-400" aria-hidden="true">&lt;/&gt;</span>
                Backend{" "}
                <span className={homePageStyles.spanInline}>
                    <span className="relative z-10">Engineer</span>
                </span>
              </h2>

              <div className="mb-6">
                <div className={homePageStyles.calloutCard.wrapper}>
                  <div className={homePageStyles.calloutCard.innerContainer}>
                    <div className={homePageStyles.calloutCard.textContainer}>
                      <svg
                        className={homePageStyles.calloutCard.icon}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        aria-hidden
                      >
                        <path d="M4 12h15m-7-7 7 7-7 7" strokeWidth="1.8" />
                      </svg>

                      <div className={homePageStyles.calloutCard.text}>
                        Connect with me on LinkedIn
                      </div>
                    </div>
                  <a
                    href="https://www.linkedin.com/in/anshul-verma-72085435b"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Follow on LinkedIn"
                    className={homePageStyles.calloutCard.button}
                  >
                    Follow
                  </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-4 flex items-center gap-5 md:mb-6">
              <h2 className="shrink-0 font-mono text-sm font-bold uppercase tracking-[0.24em] text-sky-400 sm:text-base">// About me</h2>
              <span className="h-px flex-1 bg-gradient-to-r from-sky-500/50 to-transparent" />
            </div>
            <p className={homePageStyles.paragraph}>
              I build scalable web applications using <span className="text-sky-400">Java, Spring Boot</span>, and <span className="text-sky-400">Next.js</span>.
              <br className="hidden sm:block" /> Passionate about backend engineering, system design, and AI-powered applications.
              <br className="hidden sm:block" /> Always learning and building real-world projects. <span className="animate-pulse text-sky-400">_</span>
            </p>

            <ScrollReveal className="mt-8" delay={0.12} hover={false}>
            <article className={homePageStyles.article.wrapper}>
              <div className={homePageStyles.article.videoContainer}>
                <video
                  ref={videoRef}
                  className={homePageStyles.article.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  disablePictureInPicture
                  disableRemotePlayback
                  style={homePageStyles.article.videoStyles}
                >
                  <source src="/homevideo.webm" type="video/webm"/>
                  Your browser does not support video tag
                </video>
              </div>

              <div className={homePageStyles.article.content}>
                <div className={homePageStyles.article.header}>
                  <svg
                    className={homePageStyles.article.headerIcon}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>

                  <span>Featured Work</span>
                </div>
                <h3 className={homePageStyles.article.title}>
                  My 2026: Shippings, signal and a few uncomfortable rules
                </h3>

                <p className={homePageStyles.article.description}>
                  Opsly is a Smart Operations Management Platform that hanldes Multiple Works At a Time.
                </p>

                <div className={homePageStyles.article.linkContainer}>
                  <Link
                    href="/projects"
                    className={homePageStyles.article.link}
                  >
                    <span>See my Projects </span>

                    <svg
                      className={homePageStyles.article.linkIcon}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
            </ScrollReveal>

          </section>
        
        </div>
    </>
  );
}
