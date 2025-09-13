import { cn } from "@/lib/utils"

interface PriceDisplayProps {
  price: number
  comparePrice?: number
  currency?: string
  className?: string
  size?: "sm" | "md" | "lg" | "xl"
}

const sizeClasses = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
  xl: "text-xl font-semibold"
}

export function PriceDisplay({ 
  price, 
  comparePrice, 
  currency = "€", 
  className,
  size = "md"
}: PriceDisplayProps) {
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
    }).format(amount)
  }

  const hasDiscount = comparePrice && comparePrice > price

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className={cn(
        "font-medium",
        hasDiscount ? "text-destructive" : "text-foreground",
        sizeClasses[size]
      )}>
        {formatPrice(price)}
      </span>
      
      {hasDiscount && (
        <span className={cn(
          "text-muted-foreground line-through",
          size === "sm" ? "text-xs" : "text-sm"
        )}>
          {formatPrice(comparePrice)}
        </span>
      )}
      
      {hasDiscount && (
        <span className="bg-destructive text-destructive-foreground text-xs px-1.5 py-0.5 rounded">
          -{Math.round(((comparePrice - price) / comparePrice) * 100)}%
        </span>
      )}
    </div>
  )
}