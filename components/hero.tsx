"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"
import { useState, useEffect } from "react"

const carouselImages = [
  "/professional-movers-loading-furniture-into-moving-.jpg",
  "/moving-truck-on-highway-with-sunset.jpg",
  "/movers-carefully-handling-piano.jpg",
  "/happy-family-with-movers-in-new-home.jpg",
]

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Carousel Background */}
      <div className="absolute inset-0">
        {carouselImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={image || "/placeholder.svg"}
              alt={`Moving service ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance animate-slide-in-left">
            Your Trusted <span className="text-primary">Moving Partner</span> in Southwest Florida
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed animate-slide-in-left">
            Professional moving services for furniture, pianos, appliances, and more. We handle your belongings with
            care and precision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-slide-in-left">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg font-semibold"
              onClick={scrollToContact}
            >
              Get Free Quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <a href="tel:7272017256">
              <Button
                size="lg"
                variant="outline"
                className="text-lg font-semibold border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full sm:w-auto bg-transparent"
              >
                <Phone className="mr-2 h-5 w-5" />
                (727) 201-7256
              </Button>
            </a>
          </div>

          {/* Carousel Indicators */}
          <div className="flex gap-2 mt-12">
            {carouselImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1 rounded-full transition-all ${
                  index === currentSlide ? "w-12 bg-primary" : "w-8 bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
