import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/attached_assets/logo.jpg" 
                alt="Regal Events Planners" 
                className="h-12 w-12 object-contain rounded-full"
              />
              <h3 className="font-serif text-xl font-bold text-primary">Regal Events</h3>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Creating unforgettable experiences with elegance and sophistication. 
              Your vision, our passion.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-foreground">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link href="/about">
                <span className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer" data-testid="link-footer-about">
                  About Us
                </span>
              </Link>
              <Link href="/services">
                <span className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer" data-testid="link-footer-services">
                  Our Services
                </span>
              </Link>
              <Link href="/gallery">
                <span className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer" data-testid="link-footer-gallery">
                  Gallery
                </span>
              </Link>
              <Link href="/contact">
                <span className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer" data-testid="link-footer-contact">
                  Contact Us
                </span>
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-foreground">Contact</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground" data-testid="text-footer-phone">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground" data-testid="text-footer-email">info@regalevents.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground" data-testid="text-footer-address">123 Elegance Ave, Luxury City, LC 12345</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex items-center gap-2 mt-4">
              <button className="hover-elevate active-elevate-2 p-2 rounded-md" data-testid="link-social-facebook">
                <Facebook className="h-5 w-5 text-primary" />
              </button>
              <button className="hover-elevate active-elevate-2 p-2 rounded-md" data-testid="link-social-instagram">
                <Instagram className="h-5 w-5 text-primary" />
              </button>
              <button className="hover-elevate active-elevate-2 p-2 rounded-md" data-testid="link-social-twitter">
                <Twitter className="h-5 w-5 text-primary" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Regal Events Planners. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
