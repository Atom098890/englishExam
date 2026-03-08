interface LogoMarkProps {
  size?: number;
}

export function LogoMark({ size = 32 }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#f0c930" />
      <path
        d="M9 12 L14.5 28 L20 15 L25.5 28 L31 12"
        stroke="#1a1a1a"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface LogoWordmarkProps {
  size?: "sm" | "md" | "lg";
}

export function LogoWordmark({ size = "md" }: LogoWordmarkProps) {
  const textClass =
    size === "sm"
      ? "text-sm font-semibold"
      : size === "lg"
        ? "text-2xl font-semibold"
        : "text-[15px] font-semibold";

  return (
    <span className={`${textClass} tracking-[-0.01em] select-none`}>
      <span>IELTS</span>
      <span className="text-muted-foreground font-normal"> Trainer</span>
    </span>
  );
}
