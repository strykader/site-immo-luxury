import React from "react";
import { Phone, Mail, Star, Building2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface Agent {
  id: number;
  name: string;
  role: string;
  speciality: string;
  experience: string;
  rating: number;
  deals: number;
  phone: string;
  email: string;
  avatar: string;
  description: string;
  languages: string[];
  certifications: string[];
}

const agents: Agent[] = [
  {
    id: 1,
    name: "Ahmed Benali",
    role: "Directeur Commercial",
    speciality: "Vente & Investissement",
    experience: "8 ans d'expérience",
    rating: 4.9,
    deals: 150,
    phone: "+213 770 123 456",
    email: "ahmed@hydra-luxury.dz",
    avatar: "/placeholder.svg",
    description: "Spécialiste en investissement immobilier et gestion de portefeuille. Expert en négociation et accompagnement client.",
    languages: ["Français", "Arabe", "Anglais"],
    certifications: ["Certification FNAIM", "Expert Immobilier"]
  },
  {
    id: 2,
    name: "Sarah Messaoudi",
    role: "Conseillère Immobilière",
    speciality: "Location & Gestion",
    experience: "5 ans d'expérience",
    rating: 4.8,
    deals: 89,
    phone: "+213 770 234 567",
    email: "sarah@hydra-luxury.dz",
    avatar: "/placeholder.svg",
    description: "Spécialisée dans la location et la gestion locative. Accompagnement personnalisé pour les locataires et propriétaires.",
    languages: ["Français", "Arabe"],
    certifications: ["Gestion Locative", "Droit Immobilier"]
  },
  {
    id: 3,
    name: "Karim Zerrouki",
    role: "Expert Immobilier",
    speciality: "Nouveautés & Promotion",
    experience: "6 ans d'expérience",
    rating: 4.7,
    deals: 112,
    phone: "+213 770 345 678",
    email: "karim@hydra-luxury.dz",
    avatar: "/placeholder.svg",
    description: "Expert en promotion immobilière et nouveaux projets. Accompagnement complet du projet à la livraison.",
    languages: ["Français", "Arabe", "Anglais"],
    certifications: ["Promotion Immobilière", "Gestion de Projet"]
  },
  {
    id: 4,
    name: "Fatima Boudiaf",
    role: "Conseillère Client",
    speciality: "Accompagnement Achat",
    experience: "4 ans d'expérience",
    rating: 4.9,
    deals: 67,
    phone: "+213 770 456 789",
    email: "fatima@hydra-luxury.dz",
    avatar: "/placeholder.svg",
    description: "Spécialisée dans l'accompagnement des primo-accédants et l'obtention de financements immobiliers.",
    languages: ["Français", "Arabe"],
    certifications: ["Financement Immobilier", "Accompagnement Client"]
  }
];

const OurAgents: React.FC = () => {
  const navigate = useNavigate();

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${i < rating ? "text-secondary fill-current" : "text-gray-300"
          }`}
      />
    ));
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-luxury text-4xl md:text-5xl font-bold text-gradient mb-6">
            Notre Équipe d'Experts
          </h2>
          <div className="w-16 h-px bg-secondary mx-auto mb-6"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Une équipe de professionnels expérimentés pour vous accompagner dans tous vos projets immobiliers.
          </p>
        </div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {agents.map((agent) => (
            <Card key={agent.id} className="group hover:shadow-xl transition-all duration-300 border border-border hover:border-secondary/30 overflow-hidden bg-card">
              <CardContent className="p-6">
                {/* Agent Avatar & Info */}
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-black font-bold text-2xl">
                      {agent.name.charAt(0)}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-2">{agent.name}</h3>
                  <p className="text-secondary font-semibold mb-1">{agent.role}</p>
                  <p className="text-sm text-muted-foreground mb-3">{agent.speciality}</p>

                  {/* Rating */}
                  <div className="flex items-center justify-center mb-3">
                    {renderStars(agent.rating)}
                    <span className="ml-2 text-sm font-semibold text-foreground">{agent.rating}</span>
                  </div>

                  {/* Stats */}
                  <div className="flex justify-center space-x-4 text-sm">
                    <div>
                      <div className="font-bold text-foreground">{agent.deals}</div>
                      <div className="text-muted-foreground">Transactions</div>
                    </div>
                    <div>
                      <div className="font-bold text-foreground">{agent.experience}</div>
                      <div className="text-muted-foreground">Expérience</div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 text-center">
                  {agent.description}
                </p>

                {/* Languages */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-foreground mb-2">Langues</h4>
                  <div className="flex flex-wrap gap-1">
                    {agent.languages.map((language, langIndex) => (
                      <span
                        key={langIndex}
                        className="px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-full"
                      >
                        {language}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-2">Certifications</h4>
                  <div className="flex flex-wrap gap-1">
                    {agent.certifications.map((cert, certIndex) => (
                      <span
                        key={certIndex}
                        className="px-2 py-1 bg-muted text-foreground text-xs rounded-full"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact Buttons */}
                <div className="space-y-2">
                  <Button
                    className="w-full bg-secondary hover:bg-secondary/90 text-black font-semibold"
                    size="sm"
                    onClick={() => window.location.href = `tel:${agent.phone}`}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Appeler
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-secondary text-secondary hover:bg-secondary hover:text-black"
                    onClick={() => window.location.href = `mailto:${agent.email}`}
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Email
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-card rounded-2xl p-8 border border-border">
            <h3 className="font-luxury text-3xl font-bold text-gradient mb-4">
              Besoin d'un accompagnement personnalisé ?
            </h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Notre équipe d'experts est là pour vous accompagner dans tous vos projets immobiliers.
            </p>
            <Button
              className="bg-secondary hover:bg-secondary/90 text-black font-semibold px-8 py-3"
              size="lg"
              onClick={() => navigate('/contact')}
            >
              <Building2 className="w-5 h-5 mr-2" />
              Contactez-nous
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurAgents; 