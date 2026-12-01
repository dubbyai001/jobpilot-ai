import { AppRoute } from "../../types/career";
import { buildPathForRoute } from "../../services/router";
import { AppLink } from "../common/AppLink";

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#E6E3DA] bg-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="max-w-md space-y-2">
            <AppLink
              href={buildPathForRoute("landing")}
              onNavigate={() => onNavigate("landing")}
              className="text-lg font-black tracking-tight text-[#0F2342] hover:text-[#1D4ED8] transition-colors"
            >
              JobPilot AI
            </AppLink>
            <p className="text-sm text-[#475569] leading-relaxed">
              Human-centred career planning, honest vacancy evaluation, and truthful
              application drafting.
            </p>
            <p className="text-xs text-[#64748B] pt-1">
              Prototype notice: Sample vacancies and candidate records are displayed for
              product workflow demonstration and do not represent live employer listings.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="space-y-2.5">
              <p className="font-bold text-[#0F2342]">Workspace</p>
              <ul className="space-y-2 text-[#475569]">
                <li>
                  <AppLink
                    href={buildPathForRoute("dashboard")}
                    onNavigate={() => onNavigate("dashboard")}
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    Candidate Dashboard
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href={buildPathForRoute("profile")}
                    onNavigate={() => onNavigate("profile")}
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    My Profile
                  </AppLink>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-bold text-[#0F2342]">Opportunities</p>
              <ul className="space-y-2 text-[#475569]">
                <li>
                  <AppLink
                    href={buildPathForRoute("jobs")}
                    onNavigate={() => onNavigate("jobs")}
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    Discover Jobs
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href={buildPathForRoute("assistant")}
                    onNavigate={() => onNavigate("assistant")}
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    Application Assistant
                  </AppLink>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-bold text-[#0F2342]">Management</p>
              <ul className="space-y-2 text-[#475569]">
                <li>
                  <AppLink
                    href={buildPathForRoute("tracker")}
                    onNavigate={() => onNavigate("tracker")}
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    Application Tracker
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href={buildPathForRoute("landing")}
                    onNavigate={() => onNavigate("landing")}
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    Platform Overview
                  </AppLink>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E6E3DA] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <span>JobPilot AI · Built with React, TypeScript &amp; Tailwind CSS</span>
          <span>Candidate-first data architecture</span>
        </div>
      </div>
    </footer>
  );
}
