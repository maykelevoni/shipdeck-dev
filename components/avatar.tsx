import { User } from "lucide-react"

interface AvatarProps {
  className?: string
  style?: React.CSSProperties
  /** Variation index for different gradient styles */
  variant?: number
}

/**
 * Simple SVG avatar component - no external dependencies
 */
export function Avatar({ className = "", style, variant = 0 }: AvatarProps) {
  const gradients = [
    "from-primary/20 to-primary/40",
    "from-blue-500/20 to-blue-500/40",
    "from-purple-500/20 to-purple-500/40",
    "from-green-500/20 to-green-500/40",
    "from-orange-500/20 to-orange-500/40",
  ]
  const gradient = gradients[variant % gradients.length]

  return (
    <div
      className={`flex items-center justify-center rounded-full bg-gradient-to-br ${gradient} ${className}`}
      style={style}
    >
      <User className="w-4 h-4 text-foreground/70" />
    </div>
  )
}
