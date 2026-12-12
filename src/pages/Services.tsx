
import { motion } from "framer-motion";
import { Building2, Home, MapPin, Users, Shield, Award, Phone, Mail, Calendar } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedSection, AnimatedCard } from "@/components/AnimatedComponents";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: Building2,
      title: "Promotion Immobilière",
      description: "Développement de projets immobiliers de standing à Alger et ses environs.",
      features: ["Résidences de luxe", "Appartements haut de gamme", "Villas d'exception"]
    },
    {
      icon: Home,
      title: "Vente & Achat",
      description: "Accompagnement complet dans vos transactions immobilières.",
      features: ["Évaluation gratuite", "Négociation optimale", "Suivi personnalisé"]
    },
    {
      icon: MapPin,
      title: "Location & Gestion",
      description: "Gestion locative professionnelle pour propriétaires et locataires.",
      features: ["Gestion administrative", "Entretien des biens", "Recouvrement des loyers"]
    },
    {
      icon: Users,
      title: "Conseil & Accompagnement",
      description: "Expertise immobilière et accompagnement personnalisé.",
      features: ["Audit immobilier", "Stratégie d'investissement", "Accompagnement juridique"]
    },
    {
      icon: Shield,
      title: "Sécurité & Assurance",
      description: "Protection complète de vos investissements immobiliers.",
      features: ["Assurance habitation", "Protection juridique", "Sécurisation des transactions"]
    },
    {
      icon: Award,
      title: "Service Premium",
      description: "Services exclusifs pour clients haut de gamme.",
      features: ["Conciergerie", "Services sur mesure", "Accompagnement VIP"]
    }
  ];

  const contactMethods = [
    {
      icon: Phone,
      title: "Par téléphone",
      description: "+213 770 123 456",
      action: "Appeler maintenant"
    },
    {
      icon: Mail,
      title: "Par email",
      description: "contact@hydra-luxury.dz",
      action: "Envoyer un email"
    },
    {
      icon: Calendar,
      title: "Rendez-vous",
      description: "Consultation gratuite",
      action: "Prendre RDV"
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      <Header />

      {/* Hero Section */}
      <motion.section
        className="py-20 bg-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          >
            <motion.h1 
              className="font-luxury text-5xl md:text-6xl font-bold text-gradient mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            >
              Nos Services
            </motion.h1>
            <motion.div 
              className="w-16 h-px bg-secondary mx-auto mb-6"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            ></motion.div>
            <motion.p 
              className="text-xl text-muted-foreground max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
            >
              Découvrez notre gamme complète de services immobiliers premium, conçus pour répondre à tous vos besoins en matière d'investissement et de gestion immobilière.
            </motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* Services Grid */}
      <motion.section
        className="py-20"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px 0px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="p-6 text-center group hover:shadow-xl transition-all duration-300 border border-border hover:border-secondary/30 bg-card"
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true, margin: "-30px 0px" }}
                whileHover={{ y: -5, scale: 1.01 }}
              >
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        className="py-20 bg-card"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px 0px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="font-luxury text-4xl md:text-5xl font-bold text-gradient mb-6">
              Nous Contacter
            </h2>
            <div className="w-16 h-px bg-secondary mx-auto mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Prêt à commencer votre projet immobilier ? Contactez-nous dès aujourd'hui.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                  <method.icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">{method.title}</h3>
                <p className="text-muted-foreground mb-4">{method.description}</p>
                <Button
                  onClick={() => navigate('/contact')}
                  className="bg-secondary hover:bg-secondary/90 text-black"
                >
                  {method.action}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px 0px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <Footer />
      </motion.div>
    </div>
  );
};

export default Services;