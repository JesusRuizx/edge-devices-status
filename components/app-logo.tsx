import {
  APP_LOGO_ALT,
  APP_LOGO_SRC,
  APP_LOGO_SRC_DARK,
} from "@/lib/branding";
import { twMerge } from "tailwind-merge";

type AppLogoSize = "sm" | "md" | "lg";

type AppLogoProps = {
  className?: string;
  width?: number;
  height?: number;
  size?: AppLogoSize;
  /** When false, always show the positive (blue) logo */
  themeAware?: boolean;
};

const LOGO_SIZES: Record<
  AppLogoSize,
  { className: string; width: number; height: number }
> = {
  sm: { className: "h-8 w-auto", width: 45, height: 32 },
  md: { className: "h-11 w-auto", width: 62, height: 44 },
  lg: { className: "h-14 w-auto", width: 79, height: 56 },
};

export function AppLogo({
  className,
  width,
  height,
  size = "md",
  themeAware = true,
}: AppLogoProps) {
  const preset = LOGO_SIZES[size];
  const sizeClass = twMerge(preset.className, className);

  if (!themeAware) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={APP_LOGO_SRC}
        alt={APP_LOGO_ALT}
        width={width ?? preset.width}
        height={height ?? preset.height}
        className={sizeClass}
      />
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={APP_LOGO_SRC}
        alt={APP_LOGO_ALT}
        width={width ?? preset.width}
        height={height ?? preset.height}
        className={twMerge(sizeClass, "dark:hidden")}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={APP_LOGO_SRC_DARK}
        alt={APP_LOGO_ALT}
        width={width ?? preset.width}
        height={height ?? preset.height}
        className={twMerge(sizeClass, "hidden dark:inline-block")}
      />
    </span>
  );
}

/** Slightly larger logo for compact headers. */
export function HeaderAppLogo({ className }: { className?: string }) {
  return (
    <span
      className={twMerge(
        "inline-flex h-8 items-center overflow-visible",
        className,
      )}
    >
      <AppLogo
        size="sm"
        className="origin-left scale-[1.25] transform-gpu"
      />
    </span>
  );
}