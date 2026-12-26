
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Hero from "./pages/Hero";
import CallToAction from "./pages/CallToAction";
import Resume from "./pages/Resume";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";
import Profiles from "./pages/Profiles";
import Navigation from "./components/Navigation";
import SwipeNavigation from "./components/SwipeNavigation";
import ParticlesBackground from "./components/ParticlesBackground";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <div className="relative min-h-screen bg-dark-bg">
        <ParticlesBackground />
        <BrowserRouter>
          <Navigation />
          <SwipeNavigation>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Hero />} />
                <Route path="/cta" element={<CallToAction />} />
                <Route path="/resume" element={<Resume />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/profiles" element={<Profiles />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </AnimatePresence>
          </SwipeNavigation>
        </BrowserRouter>
      </div>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
