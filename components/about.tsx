"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Shield, Clock, Award, Users } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Fully Insured",
    description: "Your belongings are protected with comprehensive insurance coverage.",
  },
  {
    icon: Clock,
    title: "On-Time Service",
    description: "We respect your schedule and always arrive on time, every time.",
  },
  {
    icon: Award,
    title: "Experienced Team",
    description: "Years of expertise in handling all types of moving challenges.",
  },
  {
    icon: Users,
    title: "Customer Focused",
    description: "Your satisfaction is our priority with personalized service.",
  },
]

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why Choose <span className="text-primary">EMS Express?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              EasyMove SWFL Express is your trusted partner for all moving needs in Southwest Florida. With years of
              experience and a commitment to excellence, we ensure your belongings are handled with the utmost care and
              professionalism.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              From delicate pianos to heavy appliances, our skilled team has the expertise and equipment to handle any
              moving challenge. We pride ourselves on punctuality, reliability, and customer satisfaction.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <Card
                    key={index}
                    className="group hover:border-primary transition-all duration-300 hover:shadow-lg bg-card border-border"
                  >
                    <CardContent className="p-6">
                      <div className="mb-4 inline-block p-3 rounded-lg bg-primary/10 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                        <Icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                      </div>
                      <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img src="/professional-moving-team-with-truck.jpg" alt="EMS Express Team" className="w-full h-auto" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-8 rounded-lg shadow-xl animate-float">
              <div className="text-4xl font-bold">10+</div>
              <div className="text-sm font-semibold">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
