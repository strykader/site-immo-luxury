import React from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ChevronDown, Menu, X, Building2, Heart } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSmoothNavigation } from "@/hooks/useSmoothNavigation";

const Header = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [favoritesCount, setFavoritesCount] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [pageBgColor, setPageBgColor] = useState("bg-background");
  const smoothNavigate = useSmoothNavigation();

  // Compter les favoris depuis localStorage
  useEffect(() => {
    const updateFavoritesCount = () => {
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
      setFavoritesCount(favorites.length);
    };

    updateFavoritesCount();
    window.addEventListener('storage', updateFavoritesCount);
    window.addEventListener('favoritesUpdated', updateFavoritesCount);

    return () => {
      window.removeEventListener('storage', updateFavoritesCount);
      window.removeEventListener('favoritesUpdated', updateFavoritesCount);
    };
  }, []);

  // Gérer le scroll pour la navigation sticky
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Définir la couleur de fond selon la page
    switch (location.pathname) {
      case '/':
        setPageBgColor("bg-background");
        break;
      case '/nos-biens':
        setPageBgColor("bg-background");
        break;
      case '/services':
        setPageBgColor("bg-card");
        break;
      case '/a-propos':
        setPageBgColor("bg-card");
        break;

      case '/favoris':
        setPageBgColor("bg-card");
        break;
      case '/contact':
        setPageBgColor("bg-card");
        break;
      case '/comparaison':
        setPageBgColor("bg-background");
        break;
      default:
        setPageBgColor("bg-background");
    }
  }, [location.pathname]);

  const leftNavItems = [
    { path: "/", label: "Accueil", hasDropdown: false, showCount: false },
  ];

  const centerNavItems = [
    { path: "/nos-biens", label: "Nos biens", hasDropdown: false, showCount: false },
    { path: "/services", label: "Services", hasDropdown: true, showCount: false },
    { path: "/a-propos", label: "À propos", hasDropdown: false, showCount: false },

  ];

  const rightNavItems = [
    { path: "/favoris", label: "Favoris", hasDropdown: false, showCount: true },
    { path: "/contact", label: "Contact", hasDropdown: true, showCount: false },
  ];

  const allNavItems = [...leftNavItems, ...centerNavItems, ...rightNavItems];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Zone d'apparition avec couleur de la page */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-20 z-40"
        style={{
          backgroundColor: location.pathname === '/nos-biens'
            ? 'hsl(60 100% 50% / 0.9)' // Jaune primary exact pour Nos Biens
            : pageBgColor === 'bg-card'
              ? 'rgba(38, 38, 38, 0.9)'
              : 'rgba(0, 0, 0, 0.9)'
        }}
      />

      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border shadow-lg"
            : "bg-background/90 backdrop-blur-sm border-b border-border/50"
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo HYDRA LUXURY - Desktop */}
            <Link
              to="/"
              className="hidden lg:flex items-center space-x-3 group focus:outline-none focus:ring-0 focus:border-0 focus-visible:outline-none focus-visible:ring-0"
              style={{
                outline: 'none',
                WebkitTapHighlightColor: 'transparent'
              } as React.CSSProperties}
            >
              <motion.div
                className="relative"
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
              >
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Building2 className="w-6 h-6 text-black" />
                </div>
                <motion.div
                  className="absolute -inset-1 bg-secondary/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"
                  initial={{ scale: 0.8 }}
                  whileHover={{ scale: 1.2 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </motion.div>
              <div className="flex flex-col">
                <span className={cn(
                  "font-luxury text-xl font-bold tracking-wider group-hover:text-secondary transition-colors duration-300",
                  "text-white"
                )}>
                  HYDRA LUXURY
                </span>
                <div className="w-8 h-px bg-secondary group-hover:w-12 transition-all duration-300"></div>
                <span className={cn(
                  "text-xs tracking-widest group-hover:text-secondary/80 transition-colors duration-300",
                  "text-muted-foreground"
                )}>
                  LIFESTYLE REALESTATE
                </span>
              </div>
            </Link>

            {/* Navigation gauche - Desktop seulement */}
            <nav className="hidden lg:flex items-center">
              {leftNavItems.map((item) => (
                <motion.div
                  key={item.path}
                  className="relative group"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0, scale: 0.98 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                >
                  <Link
                    to={item.path}
                    className={cn(
                      "flex items-center gap-1 text-sm font-medium transition-all duration-200 hover:text-secondary relative px-4 py-2 rounded-full hover:bg-muted/50 focus:outline-none focus:ring-0",
                      location.pathname === item.path
                        ? "text-secondary bg-muted/30"
                        : "text-muted-foreground"
                    )}
                  >
                    {item.label}
                    {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Navigation centrale - Desktop seulement */}
            <nav className="hidden lg:flex items-center space-x-8">
              {centerNavItems.map((item) => (
                <motion.div
                  key={item.path}
                  className="relative group"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0, scale: 0.98 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                >
                  <Link
                    to={item.path}
                    className={cn(
                      "flex items-center gap-1 text-sm font-medium transition-all duration-200 hover:text-secondary relative px-4 py-2 rounded-full hover:bg-muted/50 focus:outline-none focus:ring-0",
                      location.pathname === item.path
                        ? "text-secondary bg-muted/30"
                        : "text-muted-foreground"
                    )}
                  >
                    {item.label}
                    {item.hasDropdown && (
                      <motion.div
                        animate={{ rotate: 0 }}
                        whileHover={{ rotate: 180 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    )}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Navigation droite - Desktop seulement */}
            <nav className="hidden lg:flex items-center space-x-4">
              {rightNavItems.map((item) => (
                <motion.div
                  key={item.path}
                  className="relative group"
                  whileHover={{ y: -1 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                >
                  <Link
                    to={item.path}
                    className={cn(
                      "flex items-center gap-2 text-sm font-medium transition-all duration-300 hover:text-secondary relative px-4 py-2 rounded-full hover:bg-muted/50",
                      location.pathname === item.path
                        ? "text-secondary bg-muted/30"
                        : "text-muted-foreground"
                    )}
                  >
                    {item.showCount && item.path === "/favoris" ? (
                      <>
                        <Heart className="w-4 h-4" />
                        <span>Favoris</span>
                        {favoritesCount > 0 && (
                          <motion.span
                            className="bg-secondary text-black text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                          >
                            {favoritesCount}
                          </motion.span>
                        )}
                      </>
                    ) : (
                      <>
                        {item.label}
                        {item.hasDropdown && (
                          <motion.div
                            animate={{ rotate: 0 }}
                            whileHover={{ rotate: 180 }}
                            transition={{ duration: 0.2, ease: "easeInOut" }}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </motion.div>
                        )}
                      </>
                    )}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Logo mobile (visible seulement sur mobile) */}
            <Link to="/" className="flex items-center lg:hidden space-x-2">
              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                <Building2 className="w-4 h-4 text-black" />
              </div>
              <span className="font-luxury text-lg font-bold text-white">HYDRA</span>
            </Link>

            {/* Bouton menu mobile */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-full text-muted-foreground hover:text-secondary hover:bg-muted/50 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="lg:hidden bg-background border-t border-border"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              <div className="container mx-auto px-4 py-4">
                <nav className="flex flex-col space-y-2">
                  {allNavItems.map((item, index) => (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.2, ease: "easeOut" }}
                    >
                      <Link
                        to={item.path}
                        className={cn(
                          "flex items-center justify-between py-3 px-4 text-sm font-medium transition-all duration-300 hover:text-secondary rounded-full hover:bg-muted/50",
                          location.pathname === item.path
                            ? "text-secondary bg-muted/30"
                            : "text-muted-foreground"
                        )}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <div className="flex items-center gap-3">
                          {item.showCount && item.path === "/favoris" ? (
                            <>
                              <Heart className="w-4 h-4" />
                              <span>Favoris</span>
                              {favoritesCount > 0 && (
                                <motion.span
                                  className="bg-secondary text-black text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center"
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ duration: 0.2, ease: "easeOut" }}
                                >
                                  {favoritesCount}
                                </motion.span>
                              )}
                            </>
                          ) : (
                            <>
                              {item.label}
                              {item.hasDropdown && (
                                <motion.div
                                  animate={{ rotate: 0 }}
                                  whileHover={{ rotate: 180 }}
                                  transition={{ duration: 0.2, ease: "easeInOut" }}
                                >
                                  <ChevronDown className="w-4 h-4" />
                                </motion.div>
                              )}
                            </>
                          )}
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

export default Header;