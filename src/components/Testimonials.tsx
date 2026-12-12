import React, { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
  property?: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ahmed Benali",
    role: "Acheteur",
    rating: 5,
    comment: "Excellente expérience avec HYDRA LUXURY. L'équipe a été très professionnelle et nous a trouvé exactement ce que nous cherchions. Je recommande vivement !",
    date: "Décembre 2024",
    avatar: "/placeholder.svg",
    property: "Résidence Hydra Premium"
  },
  {
    id: 2,
    name: "Fatima Zerrouki",
    role: "Locataire",
    rating: 5,
    comment: "Service client exceptionnel. L'appartement correspond parfaitement à nos attentes et le suivi a été impeccable. Merci à toute l'équipe !",
    date: "Novembre 2024",
    avatar: "/placeholder.svg",
    property: "Complexe El Madania Luxury"
  },
  {
    id: 3,
    name: "Karim Boudiaf",
    role: "Investisseur",
    rating: 4,
    comment: "Investissement rentable grâce aux conseils avisés de l'équipe. Le processus d'achat a été fluide et transparent. Satisfait de mon choix.",
    date: "Octobre 2024",
    avatar: "/placeholder.svg",
    property: "Villa Belgaid Park"
  },
  {
    id: 4,
    name: "Sara Messaoudi",
    role: "Acheteuse",
    rating: 5,
    comment: "Première expérience d'achat immobilier et tout s'est parfaitement déroulé. L'équipe a été patiente et m'a guidée à chaque étape.",
    date: "Septembre 2024",
    avatar: "/placeholder.svg",
    property: "Tour Bab El Oued"
  },
  {
    id: 5,
    name: "Mohammed Tazi",
    role: "Locataire",
    rating: 4,
    comment: "Location rapide et efficace. L'appartement est conforme aux photos et la gestion locative est sérieuse. Je recommande.",
    date: "Août 2024",
    avatar: "/placeholder.svg",
    property: "Résidence El Khroub"
  }
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? "text-secondary fill-current" : "text-gray-300"
          }`}
      />
    ));
  };

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-luxury text-4xl md:text-5xl font-bold text-gradient mb-6">
            Témoignages Clients
          </h2>
          <div className="w-16 h-px bg-secondary mx-auto mb-6"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Découvrez les témoignages de nos clients satisfaits qui nous font confiance pour leurs projets immobiliers.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Buttons */}
          <Button
            onClick={prevTestimonial}
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-10 bg-card/80 hover:bg-card border-secondary/30 hover:border-secondary transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5 text-secondary" />
          </Button>

          <Button
            onClick={nextTestimonial}
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-10 bg-card/80 hover:bg-card border-secondary/30 hover:border-secondary transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5 text-secondary" />
          </Button>

          {/* Testimonial Card */}
          <Card className="bg-background/95 backdrop-blur-sm border-secondary/20 shadow-xl">
            <CardContent className="p-8">
              <div className="flex flex-col items-center text-center">
                {/* Quote Icon */}
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-6">
                  <Quote className="w-8 h-8 text-black" />
                </div>

                {/* Rating */}
                <div className="flex items-center mb-6">
                  {renderStars(testimonials[currentIndex].rating)}
                </div>

                {/* Comment */}
                <blockquote className="text-lg md:text-xl text-foreground mb-8 italic leading-relaxed">
                  "{testimonials[currentIndex].comment}"
                </blockquote>

                {/* Property */}
                {testimonials[currentIndex].property && (
                  <div className="mb-6">
                    <span className="inline-block bg-secondary text-black px-4 py-2 rounded-full text-sm font-semibold">
                      {testimonials[currentIndex].property}
                    </span>
                  </div>
                )}

                {/* Author Info */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                    <span className="text-black font-bold text-lg">
                      {testimonials[currentIndex].name.charAt(0)}
                    </span>
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-foreground">
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonials[currentIndex].role} • {testimonials[currentIndex].date}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex
                  ? "bg-secondary scale-125"
                  : "bg-muted hover:bg-secondary/50"
                  }`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">98%</div>
            <div className="text-muted-foreground">Taux de satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">500+</div>
            <div className="text-muted-foreground">Clients satisfaits</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">4.9/5</div>
            <div className="text-muted-foreground">Note moyenne</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials; 