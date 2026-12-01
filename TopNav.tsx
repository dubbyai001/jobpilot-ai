import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AppRoute } from "../../types/career";
import { buildPathForRoute } from "../../services/router";
import { AppLink } from "../common/AppLink";

interface TopNavProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const NAV_ITEMS: { route: AppRoute; label: string }[] = [
  { route: "landing", label: "Home" },
  { route: "dashboard", label: "Dashboard" },
  { route: "jobs", label: "Discover Jobs" },
  { route: "assistant", label: "Assistant" },
  { route: "tracker", label: "Tracker" },
];

export function TopNav({ currentRoute, onNavigate }: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isNavActive = (route: AppRoute) => {
    if (route === "jobs" && currentRoute === "job-detail") return true;
    return currentRoute === route;
  };

  const handleSelect = (route: AppRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E6E3DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <AppLink
          href={buildPathForRoute("landing")}
          onNavigate={() => handleSelect("landing")}
          className="text-xl font-black tracking-tight text-[#0F2342] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
        >
          JobPilot AI
        </AppLink>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-bold text-[#475569]"
        >
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.route);
            return (
              <AppLink
                key={item.route}
                href={buildPathForRoute(item.route)}
                onNavigate={() => handleSelect(item.route)}
                className={`relative py-5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                  active
                    ? "text-[#0F2342]"
                    : "text-[#475569] hover:text-[#0F2342]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-[#1D4ED8]"
                  />
                )}
              </AppLink>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <AppLink
            href={buildPathForRoute("profile")}
            onNavigate={() => handleSelect("profile")}
            className={`hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-bold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
              currentRoute === "profile"
                ? "bg-[#1D4ED8] text-white"
                : "bg-[#0F2342] text-white hover:bg-[#16325C]"
            }`}
          >
            My Profile
          </AppLink>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#0F2342] hover:bg-[#F4F2EC] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#E6E3DA] px-4 py-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.route);
            return (
              <AppLink
                key={item.route}
                href={buildPathForRoute(item.route)}
                onNavigate={() => handleSelect(item.route)}
                className={`block w-full text-left px-3 py-2.5 rounded-md text-sm font-bold transition-colors ${
                  active
                    ? "bg-[#F4F2EC] text-[#0F2342]"
                    : "text-[#475569] hover:bg-[#FAF9F6] hover:text-[#0F2342]"
                }`}
              >
                {item.label}
              </AppLink>
            );
          })}
          <div className="pt-2 border-t border-[#E6E3DA]">
            <AppLink
              href={buildPathForRoute("profile")}
              onNavigate={() => handleSelect("profile")}
              className="block w-full text-center px-4 py-2.5 rounded-md text-sm font-bold bg-[#0F2342] text-white hover:bg-[#16325C] transition-colors"
            >
              My Profile
            </AppLink>
          </div>
        </div>
      )}
    </header>
  );
}
