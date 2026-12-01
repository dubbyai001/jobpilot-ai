import { MouseEvent, ReactNode } from "react";

interface AppLinkProps {
  href: string;
  onNavigate: () => void;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}

export function AppLink({
  href,
  onNavigate,
  className,
  ariaLabel,
  children,
}: AppLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    onNavigate();
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </a>
  );
}
