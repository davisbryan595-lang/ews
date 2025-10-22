"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Sofa, Music, UtensilsCrossed, Bed, Baseline as Washing, Truck, PackageOpen, Trash2 } from "lucide-react"
import { useState } from "react"

const services = [
  {
    icon: Sofa,
    title: "Furniture Pick up & Delivery",
    description: "Safe and efficient furniture transportation for all types of furniture pieces.",
    image: "/professional-movers-carrying-sofa.jpg",
  },
  {
    icon: Music,
    title: "Piano & Pool Table Moving",
    description: "Specialized equipment and expertise for moving heavy, delicate items.",
    image: "/movers-carefully-moving-grand-piano.jpg",
  },
  {
    icon: UtensilsCrossed,
    title: "Dining Table Delivery",
    description: "Careful handling and delivery of dining sets and tables of all sizes.",
    image: "/dining-table-being-delivered.jpg",
  },
  {
    icon: Bed,
    title: "Mattress & Box Spring",
    description: "Hygienic transport of mattresses and box springs with protective covering.",
    image: "/mattress-delivery-service.jpg",
  },
  {
    icon: Washing,
    title: "Washer & Dryer Delivery",
    description: "Professional appliance moving with proper disconnection and installation.",
    image: "/appliance-delivery-washer-dryer.jpg",
  },
  {
    icon: Truck,
    title: "Local & Long-Distance Moving",
    description: "Complete moving solutions for residential and commercial relocations.",
    image: "/moving-truck-loaded-with-boxes.jpg",
  },
  {
    icon: PackageOpen,
    title: "Loading & Unloading Help",
    description: "Expert assistance with loading and unloading your rental truck or container.",
    image: "/movers-loading-boxes-into-truck.jpg",
  },
  {
    icon: Trash2,
    title: "Junk Removal",
    description: "Fast and eco-friendly removal of unwanted items and debris.",
    image: "/junk-removal-service-truck.jpg",
  },
]

export function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Comprehensive moving solutions tailored to your needs in SWFL and surrounding areas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl border-border bg-card overflow-hidden"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div
                      className={`p-3 rounded-lg bg-primary/20 backdrop-blur-sm transition-all duration-300 ${
                        hoveredIndex === index ? "bg-primary scale-110" : ""
                      }`}
                    >
                      <Icon
                        className={`h-8 w-8 transition-colors duration-300 ${
                          hoveredIndex === index ? "text-primary-foreground" : "text-primary"
                        }`}
                      />
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
