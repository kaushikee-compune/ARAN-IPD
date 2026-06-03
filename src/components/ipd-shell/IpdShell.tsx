"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentType, ReactNode } from "react";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  Activity,
  BedDouble,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Stethoscope,
  Users,
} from "lucide-react";

type ShellItem = {
  href: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
};

const NAV_ITEMS: ShellItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admissions", label: "Admissions", icon: Users },
  { href: "/dashboard/ward-board", label: "Ward Board", icon: BedDouble },
  { href: "/dashboard/rounds", label: "Rounds", icon: Stethoscope },
  { href: "/dashboard/discharge", label: "Discharge", icon: FileText },
  { href: "/dashboard/flow", label: "IPD Flow", icon: ClipboardList },
];

export function IpdShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const collapsed = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("storage", onStoreChange);
      window.addEventListener("aran-ipd-sidebar", onStoreChange);
      return () => {
        window.removeEventListener("storage", onStoreChange);
        window.removeEventListener("aran-ipd-sidebar", onStoreChange);
      };
    },
    () => window.localStorage.getItem("aran-ipd:sidebar") === "1",
    () => false
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  function toggleSidebar() {
    const next = !collapsed;
    window.localStorage.setItem("aran-ipd:sidebar", next ? "1" : "0");
    window.dispatchEvent(new Event("aran-ipd-sidebar"));
  }

  const activeItem = useMemo(() => {
    const exact = NAV_ITEMS.find((item) => item.href === pathname);
    if (exact) return exact;
    return NAV_ITEMS.find((item) => pathname?.startsWith(item.href)) ?? NAV_ITEMS[0];
  }, [pathname]);

  return (
    <div className="ipd-app-shell">
      <header className="ipd-topbar">
        <div className="ipd-topbar__brand">
          <div className="ipd-mark">A</div>
          <div>
            <p className="ipd-kicker">ARAN Hospital</p>
            <h1>IPD Staff Console</h1>
          </div>
        </div>

        <div className="ipd-topbar__status">
          <span className="ipd-pill">
            <Activity className="h-4 w-4" />
            Live Mock
          </span>
          <span className="ipd-pill ipd-pill--soft">
            <CalendarDays className="h-4 w-4" />
            Ward shift: Day
          </span>
          <button
            type="button"
            className="ipd-topbar__profile"
            onClick={() => {
              setMobileOpen(false);
              router.push("/");
            }}
          >
            <div className="ipd-avatar">D</div>
            <div className="ipd-topbar__profile-text">
              <strong>Staff</strong>
              <span>staff-ipd@email.com</span>
            </div>
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div className="ipd-body">
        <aside
          className={[
            "ipd-sidebar",
            collapsed ? "ipd-sidebar--collapsed" : "",
            mobileOpen ? "ipd-sidebar--mobile-open" : "",
          ].join(" ")}
        >
          <div className="ipd-sidebar__toggle">
            <button type="button" onClick={toggleSidebar} aria-label="Toggle navigation">
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
              {!collapsed ? <span>Collapse</span> : null}
            </button>
          </div>

          <nav className="ipd-nav" aria-label="IPD navigation">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  title={collapsed ? item.label : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={[
                    "ipd-nav__item",
                    active ? "ipd-nav__item--active" : "",
                    collapsed ? "ipd-nav__item--collapsed" : "",
                  ].join(" ")}
                >
                  <Icon className="h-4 w-4" />
                  {!collapsed ? <span>{item.label}</span> : null}
                </Link>
              );
            })}
          </nav>

          <div className="ipd-sidebar__footer">
            <div className="ipd-sidebar__note">
              <strong>{activeItem.label}</strong>
              <span>Mock inpatient workspace</span>
            </div>
          </div>
        </aside>

        <main className="ipd-main">
          <div className="ipd-mobile-bar">
            <button
              type="button"
              onClick={() => setMobileOpen((current) => !current)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span>{activeItem.label}</span>
          </div>
          {children}
        </main>

        {mobileOpen ? (
          <button
            type="button"
            aria-label="Close navigation"
            className="ipd-backdrop"
            onClick={() => setMobileOpen(false)}
          />
        ) : null}
      </div>
    </div>
  );
}
