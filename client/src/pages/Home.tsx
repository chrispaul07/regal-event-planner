import { motion } from "framer-motion";
import { Award, Heart, Shield, Sparkles } from "lucide-react";
import Hero from "@/components/Hero";
import { Card } from "@/components/ui/card";

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const features = [
    {
      icon: Award,
      title: "Award-Winning Excellence",
      description: "Recognized for our exceptional service and innovative event designs that exceed expectations."
    },
    {
      icon: Heart,
      title: "Personalized Service",
      description: "Every event is unique. We tailor our approach to reflect your vision and personality."
    },
    {
      icon: Shield,
      title: "Trusted & Reliable",
      description: "Years of experience ensuring flawless execution of events, from intimate to grand celebrations."
    },
    {
      icon: Sparkles,
      title: "Attention to Detail",
      description: "Perfection in every element, from decor to timing, creating seamless and memorable experiences."
    }
  ];

  return (
    <div>
      <Hero />

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Why Choose Us
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 text-center h-full hover-elevate transition-all duration-300" data-testid={`card-feature-${index}`}>
                  <div className="flex justify-center mb-4">
                    <div className="p-4 rounded-full bg-primary/10">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Promise Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-4xl mx-auto">
          <motion.div {...fadeInUp} className="text-center">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-8">
              Our Promise
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-12" />
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                At Regal Events Planners, we understand that every celebration is a milestone worth cherishing. 
                Our commitment is to transform your dreams into extraordinary realities, crafted with precision 
                and passion.
              </p>
              <p>
                From the initial consultation to the final farewell, we ensure every detail reflects your unique 
                story. With our expertise in luxury event planning, we orchestrate seamless experiences that leave 
                lasting impressions on you and your guests.
              </p>
              <p className="text-primary font-semibold text-xl">
                Your vision. Our passion. Unforgettable memories.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
