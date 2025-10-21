import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/attached_assets/001.jpg" 
          alt="Luxury Event" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background/95" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img 
              src="/attached_assets/logo.jpg" 
              alt="Regal Events Planners Logo" 
              className="h-32 w-32 md:h-40 md:w-40 object-contain rounded-full shadow-xl"
              data-testid="img-hero-logo"
            />
          </div>

          {/* Headline */}
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
            Turning Your Vision
            <br />
            <span className="text-primary">Into Reality</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
            Creating unforgettable moments with elegance, sophistication, and impeccable attention to detail
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/services">
              <a data-testid="button-hero-services">
                <Button size="lg" className="text-lg px-8 py-6 min-w-[200px]">
                  View Services
                </Button>
              </a>
            </Link>
            <Link href="/contact">
              <a data-testid="button-hero-contact">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 min-w-[200px]">
                  Contact Us
                </Button>
              </a>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
}
