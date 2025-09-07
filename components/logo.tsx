import Image from "next/image"

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl"
  showText?: boolean
}

export function Logo({ size = "md", showText = true }: LogoProps) {
  // Logo suurused erinevate ekraanisuuruste jaoks
  const logoSizes = {
    sm: { width: 60, height: 40 },
    md: { width: 100, height: 67 },
    lg: { width: 180, height: 120 },
    xl: { width: 240, height: 160 }, // Lisatud suurem suurus
  }

  // Tekstisuurused erinevate ekraanisuuruste jaoks
  const textSizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-xl",
    xl: "text-2xl", // Lisatud suurem tekstisuurus
  }

  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <Image
          src="/images/tkg-logo.png"
          alt="Tallinna Kunstigümnaasium logo"
          width={logoSizes[size].width}
          height={logoSizes[size].height}
          className="object-contain"
        />
      </div>
      {showText && (
        <div className={`font-semibold ${textSizeClasses[size]}`}>
          <span>KunstiTee</span>
        </div>
      )}
    </div>
  )
}
