
import { motion } from "framer-motion";
import { Building2, Award, Users, Target } from "lucide-react";
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AnimatedSection, AnimatedCard } from "@/components/AnimatedComponents";

const APropos = () => {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const values = [
    {
      icon: Building2,
      title: "Excellence",
      description: "Nous visons l'excellence dans chaque projet et transaction."
    },
    {
      icon: Users,
      title: "Confiance",
      description: "La confiance de nos clients est notre plus grande récompense."
    },
    {
      icon: Target,
      title: "Innovation",
      description: "Nous innovons constamment pour offrir les meilleures solutions."
    },
    {
      icon: Award,
      title: "Qualité",
      description: "La qualité est au cœur de notre approche immobilière."
    }
  ];

  const achievements = [
    { number: "500+", label: "Clients Satisfaits" },
    { number: "150+", label: "Projets Réalisés" },
    { number: "98%", label: "Taux de Satisfaction" },
    { number: "5+", label: "Années d'Expérience" }
  ];

  const team = [
    {
      name: "Ahmed Benali",
      role: "Directeur Général",
      experience: "8 ans d'expérience",
      speciality: "Stratégie & Développement"
    },
    {
      name: "Sarah Messaoudi",
      role: "Directrice Commerciale",
      experience: "6 ans d'expérience",
      speciality: "Vente & Marketing"
    },
    {
      name: "Karim Zerrouki",
      role: "Directeur Technique",
      experience: "7 ans d'expérience",
      speciality: "Construction & Qualité"
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      <Header />

      {/* Hero Section */}
      <AnimatedSection className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="font-luxury text-5xl md:text-6xl font-bold text-gradient mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            >
              À Propos de HYDRA LUXURY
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
              Leader dans l'immobilier de luxe à Alger, HYDRA LUXURY transforme vos rêves immobiliers en réalité depuis plus de 5 ans.
            </motion.p>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Story Section */}
      <AnimatedSection className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-luxury text-4xl md:text-5xl font-bold text-gradient mb-6">
                Notre Histoire
              </h2>
              <div className="w-16 h-px bg-secondary mb-6"></div>
              <p className="text-lg text-muted-foreground mb-6">
                Fondée en 2019, HYDRA LUXURY est née de la vision d'offrir des solutions immobilières d'exception à Alger.
                Notre mission est de créer des espaces de vie qui allient luxe, confort et innovation.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Depuis nos débuts, nous avons accompagné plus de 500 familles dans la réalisation de leurs projets immobiliers,
                en nous appuyant sur une équipe d'experts passionnés et une approche personnalisée.
              </p>
              <p className="text-lg text-muted-foreground">
                Aujourd'hui, HYDRA LUXURY est reconnue comme une référence dans l'immobilier de standing à Alger,
                avec un taux de satisfaction client de 98%.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="w-full h-96 bg-gradient-to-br from-secondary/20 to-secondary/5 rounded-2xl flex items-center justify-center">
                <Building2 className="w-32 h-32 text-secondary" />
              </div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Values Section */}
      <AnimatedSection className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-luxury text-4xl md:text-5xl font-bold text-gradient mb-6">
              Nos Valeurs
            </h2>
            <div className="w-16 h-px bg-secondary mx-auto mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Les valeurs qui guident chacune de nos actions et décisions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <AnimatedCard
                key={index}
                className="p-6 text-center group hover:shadow-xl transition-all duration-300 border border-border hover:border-secondary/30 bg-background"
                delay={index * 0.1}
              >
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-foreground">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Achievements Section */}
      <AnimatedSection className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">
                  {achievement.number}
                </div>
                <div className="text-sm md:text-base text-muted-foreground uppercase tracking-wider">
                  {achievement.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Team Section */}
      <AnimatedSection className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-luxury text-4xl md:text-5xl font-bold text-gradient mb-6">
              Notre Équipe
            </h2>
            <div className="w-16 h-px bg-secondary mx-auto mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Une équipe d'experts passionnés dédiée à votre satisfaction.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <AnimatedCard
                key={index}
                className="p-6 text-center group hover:shadow-xl transition-all duration-300 border border-border hover:border-secondary/30 bg-background"
                delay={index * 0.1}
              >
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-black font-bold text-2xl">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">{member.name}</h3>
                <p className="text-secondary font-semibold mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground mb-3">{member.experience}</p>
                <p className="text-sm text-muted-foreground">{member.speciality}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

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

export default APropos;