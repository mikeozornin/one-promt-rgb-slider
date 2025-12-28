import { RGB } from "@/lib/utils"

interface RGBDisplayProps {
  rgb: RGB
}

export default function RGBDisplay({ rgb }: RGBDisplayProps) {
  return (
    <div className="w-full">
      <div className="flex flex-row justify-around gap-2 sm:gap-4">
        <div className="flex flex-col items-center gap-1 sm:gap-2">
          <span className="text-xs sm:text-sm font-medium text-muted-foreground">R</span>
          <span className="text-lg sm:text-2xl font-bold">{rgb.r}</span>
        </div>
        <div className="flex flex-col items-center gap-1 sm:gap-2">
          <span className="text-xs sm:text-sm font-medium text-muted-foreground">G</span>
          <span className="text-lg sm:text-2xl font-bold">{rgb.g}</span>
        </div>
        <div className="flex flex-col items-center gap-1 sm:gap-2">
          <span className="text-xs sm:text-sm font-medium text-muted-foreground">B</span>
          <span className="text-lg sm:text-2xl font-bold">{rgb.b}</span>
        </div>
      </div>
    </div>
  )
}

