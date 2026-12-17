import type { AnchorHTMLAttributes } from "react";

interface LogoProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> {
  variant?: "dark" | "light";
  size?: "md" | "lg";
  withTagline?: boolean;
}

export default function Logo({
  variant = "dark",
  size = "md",
  withTagline = true,
  className = "",
  ...anchorProps
}: LogoProps) {
  return (
    <a
      href="#top"
      className={`logo logo--${variant} logo--${size} ${className}`.trim()}
      {...anchorProps}
    >
      <svg className="logoMark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
        <path
          className="logoStar"
          d="M20 1.8 24.3 15.7 38.2 20 24.3 24.3 20 38.2 15.7 24.3 1.8 20 15.7 15.7Z"
        />
        <path
          className="logoStarInner"
          d="M20 10.2 22.8 17.2 29.8 20 22.8 22.8 20 29.8 17.2 22.8 10.2 20 17.2 17.2Z"
        />
        <circle className="logoDot" cx="20" cy="20" r="2.2" />
      </svg>
      <span className="logoText">
        <span className="logoWord">Din Casa Mare</span>
        {withTagline ? <span className="logoTag">Cusut în Moldova</span> : null}
      </span>
    </a>
  );
}
