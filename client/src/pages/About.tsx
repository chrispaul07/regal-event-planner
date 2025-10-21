import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

export default function About() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const teamMembers = [
    {
      name: "Sophia Devereaux",
      role: "Founder & Lead Planner",
      image: "/attached_assets/043.jpg",
      description: "With over 15 years of experience in luxury event planning, Sophia founded Regal Events to bring her vision of perfection to life."
    },
    {
      name: "Alexander Chen",
      role: "Creative Director",
      image: "/attached_assets/044.jpg",
      description: "Alexander's innovative designs and artistic vision have transformed countless events into stunning visual experiences."
    },
    {
      name: "Isabella Martinez",
      role: "Senior Event Coordinator",
      image: "/attached_assets/045.jpg",
      description: "Isabella's meticulous attention to detail and organizational expertise ensure every event runs flawlessly from start to finish."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/attached_assets/002.jpg" 
            alt="About Us" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <h1 className="font-serif text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Our Story
            </h1>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div {...fadeInUp} className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Regal Events Planners was born from a passion for creating extraordinary moments that last a lifetime. 
              Founded in 2008, our journey began with a simple belief: every celebration deserves to be nothing 
              short of spectacular.
            </p>
            <p>
              What started as a boutique planning service for intimate weddings has blossomed into a full-service 
              luxury event planning company, serving clients across the nation. Our portfolio spans from lavish 
              destination weddings to high-profile corporate galas, each bearing our signature touch of elegance 
              and sophistication.
            </p>
            <p>
              Today, we're proud to be recognized as industry leaders, having orchestrated over 500 successful 
              events and earned numerous accolades for our innovative designs and impeccable service.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gold Divider */}
      <div className="max-w-4xl mx-auto px-4">
        <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      </div>

      {/* Mission & Values Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div {...fadeInUp}>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-8 text-center">
              Our Mission & Values
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <Card className="p-8">
                <h3 className="font-serif text-2xl font-semibold text-primary mb-4">Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To create unforgettable experiences that exceed expectations through meticulous planning, 
                  creative innovation, and unwavering dedication to our clients' visions.
                </p>
              </Card>

              <Card className="p-8">
                <h3 className="font-serif text-2xl font-semibold text-primary mb-4">Values</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Excellence in every detail</li>
                  <li>• Integrity and transparency</li>
                  <li>• Creative innovation</li>
                  <li>• Client-centered service</li>
                  <li>• Sustainable practices</li>
                </ul>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gold Divider */}
      <div className="max-w-4xl mx-auto px-4">
        <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      </div>

      {/* Team Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our passionate team of experts brings decades of combined experience in luxury event planning
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover-elevate transition-all duration-300" data-testid={`card-team-${index}`}>
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-1">
                      {member.name}
                    </h3>
                    <p className="text-primary font-medium mb-3">{member.role}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {member.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
