import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>("all");

  // Gallery images with categories - All 45 images
  const images = [
    { src: "/004.jpg", category: "wedding", alt: "Elegant wedding setup" },
    { src: "/005.jpg", category: "wedding", alt: "Wedding ceremony" },
    { src: "/006.jpg", category: "wedding", alt: "Wedding reception" },
    { src: "/007.jpg", category: "wedding", alt: "Wedding decor" },
    { src: "/008.jpg", category: "wedding", alt: "Wedding venue" },
    { src: "/009.jpg", category: "wedding", alt: "Wedding details" },
    { src: "/028.jpg", category: "wedding", alt: "Wedding flowers" },
    { src: "/029.jpg", category: "wedding", alt: "Wedding table setting" },
    { src: "/033.jpg", category: "wedding", alt: "Wedding arch" },
    { src: "/036.jpg", category: "wedding", alt: "Wedding celebration" },
    { src: "/037.jpg", category: "wedding", alt: "Wedding party" },
    { src: "/038.jpg", category: "wedding", alt: "Wedding elegance" },
    { src: "/010.jpg", category: "corporate", alt: "Corporate event" },
    { src: "/011.jpg", category: "corporate", alt: "Business conference" },
    { src: "/012.jpg", category: "corporate", alt: "Corporate gala" },
    { src: "/013.jpg", category: "corporate", alt: "Professional event" },
    { src: "/014.jpg", category: "corporate", alt: "Corporate dinner" },
    { src: "/015.jpg", category: "corporate", alt: "Business celebration" },
    { src: "/030.jpg", category: "corporate", alt: "Corporate setup" },
    { src: "/039.jpg", category: "corporate", alt: "Business gathering" },
    { src: "/040.jpg", category: "corporate", alt: "Corporate meeting" },
    { src: "/041.jpg", category: "corporate", alt: "Professional gala" },
    { src: "/042.jpg", category: "corporate", alt: "Corporate banquet" },
    { src: "/016.jpg", category: "private", alt: "Private celebration" },
    { src: "/017.jpg", category: "private", alt: "Birthday party" },
    { src: "/019.jpg", category: "private", alt: "Social gathering" },
    { src: "/020.jpg", category: "private", alt: "Private party" },
    { src: "/021.jpg", category: "private", alt: "Celebration dinner" },
    { src: "/031.jpg", category: "private", alt: "Party decor" },
    { src: "/034.jpg", category: "private", alt: "Special occasion" },
    { src: "/035.jpg", category: "private", alt: "Private function" },
    { src: "/044.jpg", category: "private", alt: "Intimate celebration" },
    { src: "/045.jpg", category: "private", alt: "Social event" },
    { src: "/022.jpg", category: "destination", alt: "Destination wedding" },
    { src: "/023.jpg", category: "destination", alt: "Beach event" },
    { src: "/024.jpg", category: "destination", alt: "Resort celebration" },
    { src: "/025.jpg", category: "destination", alt: "Outdoor event" },
    { src: "/026.jpg", category: "destination", alt: "Destination party" },
    { src: "/027.jpg", category: "destination", alt: "Scenic venue" },
    { src: "/032.jpg", category: "destination", alt: "Destination venue" },
    { src: "/043.jpg", category: "destination", alt: "Exotic location" },
    { src: "/002.jpg", category: "destination", alt: "Destination elegance" },
    { src: "/003.jpg", category: "destination", alt: "Beautiful venue" },
  ];

  const filteredImages = filter === "all" 
    ? images 
    : images.filter(img => img.category === filter);

  const categories = [
    { id: "all", label: "All Events" },
    { id: "wedding", label: "Weddings" },
    { id: "corporate", label: "Corporate" },
    { id: "private", label: "Private" },
    { id: "destination", label: "Destination" },
  ];

  const handlePrevious = () => {
    if (selectedImage !== null && selectedImage > 0) {
      setSelectedImage(selectedImage - 1);
    } else if (selectedImage !== null) {
      setSelectedImage(filteredImages.length - 1);
    }
  };

  const handleNext = () => {
    if (selectedImage !== null && selectedImage < filteredImages.length - 1) {
      setSelectedImage(selectedImage + 1);
    } else if (selectedImage !== null) {
      setSelectedImage(0);
    }
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (selectedImage === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      } else if (e.key === "ArrowLeft") {
        handlePrevious();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage, filteredImages.length]);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/034.jpg" 
            alt="Gallery" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <h1 className="font-serif text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Our Gallery
            </h1>
            <div className="w-24 h-1 bg-primary mx-auto mb-8" />
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our portfolio of stunning events and celebrations
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-card sticky top-20 z-40 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={filter === category.id ? "default" : "outline"}
                onClick={() => {
                  setFilter(category.id);
                  setSelectedImage(null); // Close lightbox when filter changes
                }}
                data-testid={`button-filter-${category.id}`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.src}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative aspect-square overflow-hidden rounded-md cursor-pointer"
                  onClick={() => setSelectedImage(index)}
                  data-testid={`img-gallery-${index}`}
                >
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/30 transition-all duration-300" />
                  <div className="absolute inset-0 border-4 border-transparent group-hover:border-primary transition-all duration-300" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && filteredImages[selectedImage] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-50"
              onClick={() => setSelectedImage(null)}
              data-testid="button-close-lightbox"
            >
              <X className="h-6 w-6" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-50"
              onClick={(e) => {
                e.stopPropagation();
                handlePrevious();
              }}
              data-testid="button-previous-image"
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-50"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              data-testid="button-next-image"
            >
              <ChevronRight className="h-8 w-8" />
            </Button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-7xl max-h-[90vh] px-16"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={filteredImages[selectedImage].src} 
                alt={filteredImages[selectedImage].alt}
                className="max-w-full max-h-[90vh] object-contain rounded-md"
                data-testid="img-lightbox-current"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
