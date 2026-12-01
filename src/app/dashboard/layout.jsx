"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";

const roleConfigs = {
  seeker: {
    portalTitle: "Seeker Portal",
    subtitleUnderLogo: "",
    roleSubtitle: "Job Seeker",
    badgeText: "Professional Tier",
    showBottomProfile: false,
    ctaLabel: "Post Resume",
    ctaHref: "/dashboard/seeker/resume",
    links: [
      { label: "Dashboard", href: "/dashboard/seeker", icon: "grid" },
      { label: "Jobs", href: "/jobs", icon: "briefcase" },
      { label: "Saved Jobs", href: "/dashboard/seeker/saved", icon: "bookmark" },
      { label: "Applications", href: "/dashboard/seeker/applications", icon: "file" },
      { label: "Billing", href: "/dashboard/seeker/billing", icon: "cash" },
      { label: "Settings", href: "/dashboard/seeker/settings", icon: "gear" },
    ],
  },
  recruiter: {
    portalTitle: "Recruiter Portal",
    subtitleUnderLogo: "",
    roleSubtitle: "Recruiter",
    badgeText: "Premium account",
    showBottomProfile: false,
    ctaLabel: "Post a Job",
    ctaHref: "/dashboard/recruiter/post-job",
    links: [
      { label: "Dashboard", href: "/dashboard/recruiter", icon: "grid" },
      { label: "Manage Jobs", href: "/dashboard/recruiter/jobs", icon: "briefcase" },
      { label: "Applications", href: "/dashboard/recruiter/applicants", icon: "file" },
      { label: "Settings", href: "/dashboard/recruiter/settings", icon: "gear" },
    ],
  },
  admin: {
    portalTitle: "Admin Console",
    subtitleUnderLogo: "Admin Console",
    roleSubtitle: "Super Admin",
    badgeText: "",
    showBottomProfile: true,
    ctaLabel: "",
    ctaHref: "",
    links: [
      { label: "Dashboard", href: "/dashboard/admin", icon: "grid" },
      { label: "Users", href: "/dashboard/admin/users", icon: "users" },
      { label: "Companies", href: "/dashboard/admin/companies", icon: "building" },
      { label: "Jobs", href: "/dashboard/admin/jobs", icon: "briefcase" },
      { label: "Payments", href: "/dashboard/admin/payments", icon: "cash" },
      { label: "Settings", href: "/dashboard/admin/settings", icon: "gear" },
    ],
  },
};

function NavIcon({ type }) {
  switch (type) {
    case "grid":
      return (
        <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    case "users":
      return (
        <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "building":
      return (
        <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="4" y="3" width="16" height="18" rx="1" />
          <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3" />
        </svg>
      );
    case "briefcase":
      return (
        <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      );
    case "bookmark":
      return (
        <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1z" />
        </svg>
      );
    case "file":
      return (
        <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
          <path d="M14 3v6h6M8 13h8M8 17h5" />
        </svg>
      );
    case "cash":
      return (
        <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      );
    default:
      return (
        <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
  }
}

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();

  let currentRole = "seeker";
  if (pathname?.startsWith("/dashboard/recruiter")) {
    currentRole = "recruiter";
  } else if (pathname?.startsWith("/dashboard/admin")) {
    currentRole = "admin";
  }

  const config = roleConfigs[currentRole];
  const displayName =
    session?.user?.name ||
    (currentRole === "recruiter"
      ? "Alex Sterling"
      : currentRole === "admin"
        ? "Alex Rivera"
        : config.portalTitle);

  const handleLogout = async () => {
    await signOut();
    router.push("/sign-in");
    router.refresh();
  };

  return (
    <div className="drawer lg:drawer-open min-h-screen bg-[#070709] text-white">
      <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />

      {/* Main Content Area */}
      <div className="drawer-content flex flex-col min-w-0">
        <nav className="navbar w-full bg-[#0c0c10] border-b border-white/10 px-4">
          <label
            htmlFor="my-drawer-4"
            aria-label="toggle sidebar"
            className="btn btn-square btn-ghost drawer-button text-gray-200 hover:bg-white/10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2"
              fill="none"
              stroke="currentColor"
              className="my-1.5 inline-block size-4"
            >
              <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" />
              <path d="M9 4v16" />
              <path d="M14 10l2 2l-2 2" />
            </svg>
          </label>
          <div className="px-3 text-sm sm:text-base font-semibold text-white">
            {config.portalTitle}
          </div>
        </nav>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>

      {/* Left Sidebar Drawer */}
      <aside className="drawer-side is-drawer-close:overflow-visible z-40">
        <label
          htmlFor="my-drawer-4"
          aria-label="close sidebar"
          className="drawer-overlay"
        />

        <div className="flex min-h-full flex-col justify-between bg-[#070709] border-r border-white/10 is-drawer-close:w-16 is-drawer-open:w-64 transition-all">
          <div className="p-3 space-y-4">
            {/* Brand Logo + Optional Subtitle (Admin Console) */}
            <div className="px-1 pt-1">
              <Link href="/" className="inline-flex items-center">
                <Image
                  src="/images/logo.png"
                  alt="HireLoop Logo"
                  width={120}
                  height={30}
                  style={{ width: "auto" }}
                  className="h-7 object-contain is-drawer-close:hidden"
                />
                <span className="hidden is-drawer-close:inline-flex size-8 items-center justify-center rounded-lg bg-[#665df5] text-xs font-bold text-white">
                  H
                </span>
              </Link>
              {config.subtitleUnderLogo && (
                <p className="mt-1.5 text-xs text-gray-500 is-drawer-close:hidden">
                  {config.subtitleUnderLogo}
                </p>
              )}
            </div>

            {/* Top Profile Card for Seeker & Recruiter */}
            {!config.showBottomProfile && (
              <div className="flex items-center gap-3 rounded-xl bg-[#111115] border border-white/10 p-2.5 is-drawer-close:justify-center is-drawer-close:p-1.5">
                <div className="size-10 rounded-full bg-[#24242c] overflow-hidden flex items-center justify-center text-xs font-semibold text-white shrink-0">
                  {displayName.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 is-drawer-close:hidden">
                  <p className="text-sm font-semibold text-white truncate">
                    {displayName}
                  </p>
                  <p className="text-xs text-gray-400 truncate">
                    {config.roleSubtitle}
                  </p>
                  {config.badgeText && (
                    <span className="mt-1 inline-block rounded-md bg-[#231d47] px-2 py-0.5 text-[11px] font-medium text-[#9b8eff]">
                      {config.badgeText}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Sidebar Links */}
            <nav aria-label="Dashboard Sidebar">
              <ul className="menu w-full p-0 gap-1">
                {config.links.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        data-tip={item.label}
                        className={`relative is-drawer-close:tooltip is-drawer-close:tooltip-right flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-[#191920] text-white"
                            : "text-gray-400 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r bg-[#665df5]"
                          />
                        )}
                        <NavIcon type={item.icon} />
                        <span className="is-drawer-close:hidden">
                          {item.label}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Bottom Area: Role CTA (Seeker/Recruiter) or Bottom Profile Card (Admin) + Logout */}
          <div className="p-3 border-t border-white/10 space-y-2.5">
            {config.showBottomProfile ? (
              <div className="flex items-center gap-3 rounded-xl bg-[#111115] border border-white/10 p-2.5 is-drawer-close:justify-center is-drawer-close:p-1.5">
                <div className="size-9 rounded-full bg-[#1e293b] text-[#38bdf8] flex items-center justify-center text-xs font-bold shrink-0">
                  {displayName.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 is-drawer-close:hidden">
                  <p className="text-xs font-semibold text-white truncate">
                    {displayName}
                  </p>
                  <p className="text-[11px] text-gray-400 truncate">
                    {config.roleSubtitle}
                  </p>
                </div>
              </div>
            ) : (
              config.ctaHref && (
                <Link
                  href={config.ctaHref}
                  className="btn w-full h-10 rounded-xl bg-white hover:bg-gray-200 text-[#0c0c10] border-0 font-semibold normal-case shadow-none is-drawer-close:px-0"
                >
                  <span className="is-drawer-close:hidden">
                    {config.ctaLabel}
                  </span>
                  <span className="hidden is-drawer-close:inline">+</span>
                </Link>
              )
            )}

            <button
              type="button"
              onClick={handleLogout}
              className="btn btn-ghost w-full h-10 rounded-xl justify-start gap-3 px-3 text-sm font-normal text-gray-400 hover:bg-white/5 hover:text-white normal-case is-drawer-close:justify-center is-drawer-close:px-0"
            >
              <svg
                className="size-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
              </svg>
              <span className="is-drawer-close:hidden">Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}