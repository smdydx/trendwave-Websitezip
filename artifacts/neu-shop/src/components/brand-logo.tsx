import { cn } from "@/lib/utils";

type BrandLogoProps = {
  size?: "header" | "mobile" | "footer" | "hero";
  className?: string;
};

const sizeClasses: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  header: "h-10 w-[118px] sm:h-12 sm:w-[154px] xl:w-[174px]",
  mobile: "h-12 w-[150px]",
  footer: "h-20 w-[180px]",
  hero: "h-24 w-[220px] md:h-32 md:w-[300px]",
};

export function BrandLogo({ size = "header", className }: BrandLogoProps) {
  return (
    <img
      src="/trend-wave-logo.png"
      alt="Trend Wave"
      className={cn("block object-contain object-left", sizeClasses[size], className)}
    />
  );
}
