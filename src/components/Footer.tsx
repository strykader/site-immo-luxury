import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Facebook, Instagram, Linkedin, Youtube, Twitter, Building2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Footer = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    acceptTerms: false
  });
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.acceptTerms) {
      toast({
        title: "Erreur",
        description: "Vous devez accepter les conditions pour continuer.",
        variant: "destructive"
      });
      return;
    }

    // Simulate email sending
    toast({
      title: "Catalogue envoyé !",
      description: "Le catalogue a été envoyé à votre adresse e-mail.",
    });

    setIsDialogOpen(false);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      acceptTerms: false
    });
  };

  const socialLinks = [
    { icon: Facebook, label: "Facebook" },
    { icon: Instagram, label: "Instagram" },
    { icon: Linkedin, label: "LinkedIn" },
    { icon: Youtube, label: "YouTube" },
    { icon: Twitter, label: "TikTok" },
    { icon: Twitter, label: "X (Twitter)" }
  ];

  const localities = [
    "Bab El Oued",
    "Belgaid",
    "Bir El Djir",
    "El Khroub",
    "El Madania",
    "Hydra"
  ];

  return (
    <footer className="bg-card text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left - Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                <Building2 className="w-5 h-5 text-black" />
              </div>
              <div>
                <h3 className="font-luxury text-2xl font-bold text-white">HYDRA LUXURY</h3>
                <div className="w-8 h-px bg-secondary"></div>
                <p className="text-xs text-white/70 tracking-widest">LIFESTYLE REALESTATE</p>
              </div>
            </div>
            <div className="space-y-2 text-white/80">
              <p>123 Avenue des Martyrs</p>
              <p>Alger, Algérie</p>
              <p>Tél: +213 21 XX XX XX</p>
              <p>Email: contact@hydra-luxury.dz</p>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4 pt-4">
              {socialLinks.map((social, index) => (
                <button
                  key={index}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary hover:text-black transition-all duration-300 group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                </button>
              ))}
            </div>
          </div>

          {/* Center - Localities */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-white">Nos localités</h3>
            <div className="grid grid-cols-2 gap-2">
              {localities.map((locality, index) => (
                <a
                  key={index}
                  href={`/nos-biens`}
                  className="text-white/70 hover:text-secondary transition-colors duration-300 py-1"
                >
                  {locality}
                </a>
              ))}
            </div>
          </div>

          {/* Right - Newsletter */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-white">Newsletter</h3>
            <p className="text-white/70 mb-4">
              Restez informé de nos nouveaux projets et offres exclusives.
            </p>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-secondary hover:bg-secondary/90 text-black font-semibold w-full">
                  Recevoir le catalogue
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-luxury text-2xl">Recevoir notre catalogue</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Prénom</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Nom</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Téléphone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="acceptTerms"
                      checked={formData.acceptTerms}
                      onCheckedChange={(checked) => handleInputChange('acceptTerms', checked as boolean)}
                    />
                    <Label htmlFor="acceptTerms" className="text-sm">
                      J'accepte de recevoir des communications de HYDRA LUXURY
                    </Label>
                  </div>
                  <Button type="submit" className="bg-secondary hover:bg-secondary/90 text-black font-semibold w-full">
                    Envoyer
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Bottom - Copyright */}
        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p className="text-white/60">
            © 2024 HYDRA LUXURY. Tous droits réservés. |
            <a href="/mentions-legales" className="hover:text-secondary transition-colors ml-2">
              Mentions légales
            </a> |
            <a href="/politique-confidentialite" className="hover:text-secondary transition-colors ml-2">
              Politique de confidentialité
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;