"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ShoppingCart, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface AddToCartButtonProps {
  onAddToCart: () => Promise<void> | void
  disabled?: boolean
  className?: string
  variant?: "default" | "outline" | "secondary"
  size?: "sm" | "md" | "lg"
}

export function AddToCartButton({
  onAddToCart,
  disabled,
  className,
  variant = "default",
  size = "md"
}: AddToCartButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [isAdded, setIsAdded] = useState(false)

  const handleClick = async () => {
    if (disabled || isLoading) return

    setIsLoading(true)
    try {
      await onAddToCart()
      setIsAdded(true)
      // Reset après 2 secondes
      setTimeout(() => setIsAdded(false), 2000)
    } catch (error) {
      console.error("Erreur lors de l'ajout au panier:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button
      onClick={handleClick}
      disabled={disabled || isLoading}
      variant={isAdded ? "secondary" : variant}
      size={size}
      className={cn(
        "relative overflow-hidden transition-all duration-200",
        isAdded && "bg-green-500 hover:bg-green-600",
        className
      )}
    >
      <motion.div
        className="flex items-center gap-2"
        initial={false}
        animate={{
          scale: isLoading ? 0.95 : 1,
          opacity: isLoading ? 0.7 : 1
        }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          animate={{
            rotate: isLoading ? 360 : 0,
            scale: isAdded ? 1.2 : 1
          }}
          transition={{
            rotate: {
              duration: isLoading ? 1 : 0,
              repeat: isLoading ? Infinity : 0,
              ease: "linear"
            },
            scale: { duration: 0.2 }
          }}
        >
          {isAdded ? (
            <Check className="h-4 w-4" />
          ) : (
            <ShoppingCart className="h-4 w-4" />
          )}
        </motion.div>
        
        <motion.span
          key={isAdded ? "added" : "add"}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {isLoading 
            ? "Ajout..." 
            : isAdded 
            ? "Ajouté !" 
            : "Ajouter au panier"
          }
        </motion.span>
      </motion.div>

      {/* Animation de succès */}
      {isAdded && (
        <motion.div
          className="absolute inset-0 bg-green-400 opacity-20"
          initial={{ scale: 0, borderRadius: "50%" }}
          animate={{ scale: 2, borderRadius: "0%" }}
          transition={{ duration: 0.6 }}
        />
      )}
    </Button>
  )
}