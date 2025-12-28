import { useRef, useEffect, useState } from "react"
import { coordinatesToHsl, hslToRgb, rgbToHsl, hslToCoordinates, RGB } from "@/lib/utils"

interface ColorPickerProps {
  onColorChange: (rgb: RGB) => void
  initialRgb?: RGB
}

export default function ColorPicker({ onColorChange, initialRgb }: ColorPickerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [indicatorPos, setIndicatorPos] = useState({ x: 0.5, y: 0.5 })

  // Draw the gradient on canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const drawGradient = () => {
      const ctx = canvas.getContext("2d", { willReadFrequently: false })
      if (!ctx) return

      // Get the actual display size
      const rect = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      const displayWidth = Math.max(1, Math.floor(rect.width))
      const displayHeight = Math.max(1, Math.floor(rect.height))
      
      // Set internal canvas size (for high DPI)
      const canvasWidth = displayWidth * dpr
      const canvasHeight = displayHeight * dpr
      
      canvas.width = canvasWidth
      canvas.height = canvasHeight

      // Use ImageData with the actual canvas size for high DPI
      const imageData = ctx.createImageData(canvasWidth, canvasHeight)
      const data = imageData.data

      // Create 2D gradient: X-axis = Hue, Y-axis = Lightness
      // Fill the entire canvas
      for (let y = 0; y < canvasHeight; y++) {
        for (let x = 0; x < canvasWidth; x++) {
          // Normalize coordinates based on canvas size
          const normalizedX = x / canvasWidth
          const normalizedY = y / canvasHeight
          
          const hsl = coordinatesToHsl(normalizedX, normalizedY)
          const rgb = hslToRgb(hsl.h, hsl.s, hsl.l)
          
          const index = (y * canvasWidth + x) * 4
          data[index] = rgb.r     // R
          data[index + 1] = rgb.g // G
          data[index + 2] = rgb.b // B
          data[index + 3] = 255   // A
        }
      }

      // Draw the full image data - it will automatically scale to display size
      ctx.putImageData(imageData, 0, 0)
    }

    // Initial draw
    drawGradient()

    // Handle resize
    const resizeObserver = new ResizeObserver(() => {
      drawGradient()
    })
    resizeObserver.observe(canvas)

    return () => {
      resizeObserver.disconnect()
    }
  }, [])

  // Set initial position based on RGB
  useEffect(() => {
    if (initialRgb) {
      const hsl = rgbToHsl(initialRgb.r, initialRgb.g, initialRgb.b)
      const coords = hslToCoordinates(hsl)
      setIndicatorPos(coords)
    }
  }, [initialRgb])

  const getCoordinatesFromEvent = (e: React.TouchEvent | React.MouseEvent | TouchEvent | MouseEvent): { x: number; y: number } | null => {
    const canvas = canvasRef.current
    if (!canvas) return null

    const rect = canvas.getBoundingClientRect()
    let clientX: number
    let clientY: number

    if ('touches' in e && e.touches.length > 0) {
      clientX = e.touches[0].clientX
      clientY = e.touches[0].clientY
    } else if ('clientX' in e) {
      clientX = e.clientX
      clientY = e.clientY
    } else {
      return null
    }

    const x = clientX - rect.left
    const y = clientY - rect.top

    const normalizedX = Math.max(0, Math.min(1, x / rect.width))
    const normalizedY = Math.max(0, Math.min(1, y / rect.height))

    return { x: normalizedX, y: normalizedY }
  }

  const updateColor = (x: number, y: number) => {
    const hsl = coordinatesToHsl(x, y)
    const rgb = hslToRgb(hsl.h, hsl.s, hsl.l)
    setIndicatorPos({ x, y })
    onColorChange(rgb)
  }

  const handleStart = (e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault()
    setIsDragging(true)
    const coords = getCoordinatesFromEvent(e)
    if (coords) {
      updateColor(coords.x, coords.y)
    }
  }

  const handleMove = (e: React.TouchEvent | React.MouseEvent | TouchEvent | MouseEvent) => {
    if (!isDragging) return
    e.preventDefault()
    const coords = getCoordinatesFromEvent(e)
    if (coords) {
      updateColor(coords.x, coords.y)
    }
  }

  const handleEnd = () => {
    setIsDragging(false)
  }

  // Handle mouse events for desktop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        handleMove(e)
      }
    }

    const handleMouseUp = () => {
      handleEnd()
    }

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove)
      window.addEventListener("mouseup", handleMouseUp)
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isDragging])

  return (
    <div className="relative w-full h-full touch-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block' }}
        onTouchStart={handleStart}
        onTouchMove={handleMove}
        onTouchEnd={handleEnd}
        onMouseDown={handleStart}
      />
      {/* Indicator dot showing current selection */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: `${indicatorPos.x * 100}%`,
          top: `${indicatorPos.y * 100}%`,
          transform: "translate(-50%, -50%)",
          width: "20px",
          height: "20px",
          borderRadius: "50%",
          border: "2px solid white",
          boxShadow: "0 0 0 2px rgba(0,0,0,0.3)",
        }}
      />
    </div>
  )
}

