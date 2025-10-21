import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Heart, Briefcase, PartyPopper, Plane } from "lucide-react";

export default function Services() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const services = [
    {
      icon: Heart,
      title: "Wedding Planning",
      description: "From intimate ceremonies to grand celebrations, we create magical wedding experiences that reflect your unique love story. Our comprehensive planning includes venue selection, vendor coordination, design concepts, and day-of coordination.",
      features: ["Venue Selection", "Vendor Management", "Design & Decor", "Day-of Coordination"]
    },
    {
      icon: Briefcase,
      title: "Corporate Events",
      description: "Elevate your brand with sophisticated corporate events that leave lasting impressions. We specialize in conferences, galas, product launches, and team-building events that align with your business objectives.",
      features: ["Conferences & Seminars", "Corporate Galas", "Product Launches", "Team Building"]
    },
    {
      icon: PartyPopper,
      title: "Private Celebrations",
      description: "Make every milestone memorable with our personalized celebration planning. Whether it's a birthday, anniversary, or special achievement, we craft intimate gatherings that honor life's precious moments.",
      features: ["Birthday Parties", "Anniversaries", "Engagement Parties", "Social Gatherings"]
    },
    {
      icon: Plane,
      title: "Destination Events",
      description: "Transform exotic locations into unforgettable venues for your special occasion. Our destination event services handle every detail, from travel logistics to local vendor coordination, ensuring a seamless experience.",
      features: ["Location Scouting", "Travel Coordination", "Local Vendor Network", "Guest Management"]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/attached_assets/003.jpg" 
            alt="Our Services" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <h1 className="font-serif text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Our Services
            </h1>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive event planning services tailored to bring your vision to life with elegance and precision
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full hover-elevate transition-all duration-300" data-testid={`card-service-${index}`}>
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-4 rounded-full bg-primary/10 flex-shrink-0">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="border-t border-border pt-6">
                    <p className="text-sm font-medium text-foreground mb-3">Key Services:</p>
                    <ul className="grid grid-cols-2 gap-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Ready to Start Planning?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's create something extraordinary together. Contact us today for a consultation.
            </p>
            <a href="/contact" data-testid="button-cta-contact">
              <button className="bg-primary text-primary-foreground px-8 py-4 rounded-md text-lg font-medium hover-elevate active-elevate-2 transition-all">
                Get in Touch
              </button>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
