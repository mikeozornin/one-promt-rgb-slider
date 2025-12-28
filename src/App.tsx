import { useState, useEffect } from "react"
import ColorPicker from "./components/ColorPicker"
import RGBDisplay from "./components/RGBDisplay"
import { RGB } from "./lib/utils"

function App() {
  const [rgb, setRgb] = useState<RGB>({ r: 128, g: 128, b: 128 })

  // Read RGB from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const r = parseInt(params.get("r") || "128", 10)
    const g = parseInt(params.get("g") || "128", 10)
    const b = parseInt(params.get("b") || "128", 10)
    
    // Validate RGB values
    const validRgb: RGB = {
      r: Math.max(0, Math.min(255, r)),
      g: Math.max(0, Math.min(255, g)),
      b: Math.max(0, Math.min(255, b)),
    }
    
    setRgb(validRgb)
  }, [])

  // Update URL when color changes
  const handleColorChange = (newRgb: RGB) => {
    setRgb(newRgb)
    
    const params = new URLSearchParams()
    params.set("r", newRgb.r.toString())
    params.set("g", newRgb.g.toString())
    params.set("b", newRgb.b.toString())
    
    const newUrl = `${window.location.pathname}?${params.toString()}`
    window.history.pushState({}, "", newUrl)
  }

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      {/* Color picker area - takes full width and height */}
      <div className="flex-1 w-full">
        <ColorPicker onColorChange={handleColorChange} initialRgb={rgb} />
      </div>
      
      {/* RGB values display */}
      <div className="p-4 pb-8">
        <RGBDisplay rgb={rgb} />
      </div>
    </div>
  )
}

export default App

