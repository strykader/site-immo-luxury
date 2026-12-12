import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import NosBiens from "./pages/NosBiens";
import Services from "./pages/Services";
import APropos from "./pages/APropos";

import Contact from "./pages/Contact";

import Favoris from "./pages/Favoris";
import Comparaison from "./pages/Comparaison";
import PropertyDetail from "./pages/PropertyDetail";
import NotFound from "./pages/NotFound";
import Admin from "./pages/Admin";
import Chatbot from "./components/Chatbot";
import ComparisonSystem, { ComparisonProvider } from "./components/ComparisonSystem";
import PWARegistration from "./components/PWARegistration";


const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes (anciennement cacheTime)
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ComparisonProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/nos-biens" element={<NosBiens />} />
            <Route path="/services" element={<Services />} />
            <Route path="/a-propos" element={<APropos />} />

            <Route path="/contact" element={<Contact />} />

            <Route path="/favoris" element={<Favoris />} />
            <Route path="/comparaison" element={<Comparaison />} />
            <Route path="/bien/:id" element={<PropertyDetail />} />
            <Route path="/admin" element={<Admin />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Chatbot />
          <ComparisonSystem />
          <PWARegistration />

        </BrowserRouter>
      </TooltipProvider>
    </ComparisonProvider>
  </QueryClientProvider>
);

export default App;
