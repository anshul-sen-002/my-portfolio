"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { sidebarStyles as s } from "@/public/dummyStyles";

type IconProps = React.SVGProps<SVGSVGElement>;
const iconPaths = {
  home: "m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  projects: "M3.5 4.5h7v7h-7zM13.5 12.5h7v7h-7zM13.5 4.5h7v5h-7zM3.5 14.5h7v5h-7z",
  experience: "M8 4V3a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1m-13 0h18v16H3zM3 10h18M10 10v2h4v-2",
  education: "M2 9l10-5 10 5-10 5L2 9zm4 2.5V16c3.2 2.5 8.8 2.5 12 0v-4.5M22 9v6",
  tools: "M14.5 6.5a5 5 0 0 0-6.8 6.8l-5.2 5.2 3 3 5.2-5.2a5 5 0 0 0 6.8-6.8l-3.2 3.2-3-3z",
  about: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  contact: "M3 5h18v14H3zM3 6l9 7 9-7",
};
const navItems = [
  ["/", "Home", iconPaths.home], ["/projects", "Projects", iconPaths.projects],
  ["/experience", "Experience", iconPaths.experience], ["/education", "Education", iconPaths.education],
  ["/tools", "Tools", iconPaths.tools],
  ["/about", "About", iconPaths.about], ["/contact", "Contact", iconPaths.contact],
] as const;
const bottomNavItems = [
  ["/", "Home", iconPaths.home],
  ["/projects", "Projects", iconPaths.projects],
  ["/experience", "Experience", iconPaths.experience],
  ["/education", "Education", iconPaths.education],
  ["/about", "About", iconPaths.about],
  ["/contact", "Contact", iconPaths.contact],
] as const;
const socials = [
  
  ["LinkedIn", "https://www.linkedin.com/in/anshul-verma-72085435b", "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455zM5.337 7.433a2.064 2.064 0 1 1 0-4.128 2.064 2.064 0 0 1 0 4.128zM3.555 9h3.564v11.452H3.555z"],
  ["X (Twitter)", "https://x.com/Ans_hul__verma", "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231z"],
  ["GitHub", "https://github.com/anshul-sen-002", "M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.3c0 .32.2.69.8.58A12 12 0 0 0 24 12C24 5.37 18.63 0 12 0Z"],
  ["Instagram", "https://www.instagram.com/divine_yo_ga_", "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm6.5-1.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z"],
] as const;

function Icon({ d, className }: IconProps & { d: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d={d}/></svg>;
}

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const identity = (mobile = false) => <div className={mobile ? s.mobileAvatarContainer : s.desktopAvatarContainer}>
    <div className={mobile ? s.mobileAvatar : s.desktopAvatar}><Image src="/Hexagonal.png" alt="Anshul avatar" width={48} height={48} className={mobile ? s.mobileAvatarImage : s.desktopAvatarImage} priority/></div>
    <div><div className={mobile ? s.mobileName : s.desktopName}>Anshul Verma</div><TypingAnimation className={mobile ? s.mobileTyping : s.desktopTyping} words={["Java Developer", "Backend Developer", "Frontend Developer", "Full Stack Developer"]} loop/></div>
  </div>;
  const goToPage = () => {
    setOpen(false);
    window.scrollTo(0, 0);
  };
  const nav = (mobile = false) => <ul className={mobile ? s.mobileNavList : s.navList}>{navItems.map(([href,label,d]) => <li key={href}><Link href={href} onClick={goToPage} className={`${mobile ? s.mobileNavItem : s.navItem} ${pathname === href ? s.navItemActive : s.navItemInactive}`} aria-current={pathname === href ? "page" : undefined}><Icon d={d} className={mobile ? s.mobileNavIcon : s.navIcon}/><span className={mobile ? s.mobileNavLabel : s.navLabel}>{label}</span></Link></li>)}</ul>;
  const socialLinks = (mobile = false) => socials.map(([label,href,d]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={mobile ? s.mobileSocialItem : s.socialItem}><svg viewBox="0 0 24 24" fill="currentColor" fillRule={label === "Instagram" ? "evenodd" : undefined} className={mobile ? s.mobileSocialIcon : s.socialIcon} aria-hidden="true"><path d={d}/></svg><span className={mobile ? s.mobileSocialText : s.socialLabel}>{label}</span></a>);

  return <>
    {pathname === "/" && <>
      <div className={s.mobileTopNav}>
        <div className={s.mobileTopNavInner}>
          {identity(true)}
          <button
            className="mobile-menu-toggle"
            onClick={() => setOpen((wasOpen) => !wasOpen)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>
      <div className={s.mobileSpacer}/>
    </>}
    <aside className={s.desktopSidebar}>{identity(false)}<nav className={s.navContainer} aria-label="Primary navigation">{nav()}<div className={s.connectLabel}>Connect</div><ul className={s.socialList}>{socialLinks()}</ul></nav><div className={s.footerText}>Made By Anshul | © 2026</div></aside>
    <div className={`${s.mobileOverlay} ${open ? s.mobileOverlayVisible : s.mobileOverlayHidden}`} onClick={() => setOpen(false)} aria-hidden={!open} inert={!open}>
      <div className={`${s.mobileOverlayBg} ${open ? s.mobileOverlayBgVisible : s.mobileOverlayBgHidden}`} aria-hidden="true" />
      <div className={`${s.mobileSidebar} ${open ? s.mobileSidebarVisible : s.mobileSidebarHidden}`} onClick={event => event.stopPropagation()}>
        <div className={s.mobileSidebarHeader}>{identity(true)}<button onClick={() => setOpen(false)} className={s.mobileCloseButton} aria-label="Close menu">×</button></div>
        <div className={s.mobileContent}><div className={s.mobileSectionLabel}>Menu</div>{nav(true)}<div className={`${s.mobileSectionLabel} mt-8`}>Connect</div><div className={s.mobileSocialList}>{socialLinks(true)}</div></div>
        <div className={s.mobileFooter}><div className={s.mobileFooterText}>Made by Anshul · © 2026</div></div>
      </div>
    </div>
    {pathname !== "/" && <nav className={s.bottomNav} aria-label="Quick navigation">
        <div className={s.bottomNavContainer}>
          <div className={s.bottomNavInner}>
            <div className={s.bottomNavBar}>
              <div className={s.bottomNavGrid}>
                {bottomNavItems.map(([href, label, d]) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={goToPage}
                    className={`${s.bottomNavLink} ${pathname === href ? s.bottomNavLinkActive : s.bottomNavLinkInactive}`}
                    aria-label={label}
                    aria-current={pathname === href ? "page" : undefined}
                  >
                    <Icon d={d} className={s.bottomNavIcon} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>}
  </>;
}
