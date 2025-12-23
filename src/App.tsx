
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Pricing from "./pages/Pricing";
import Platform from "./pages/Platform";
import FAQ from "./pages/FAQ";
import Course from "./pages/Course";
import Lesson from "./pages/Lesson";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import ProgressDetail from "./pages/ProgressDetail";
import AchievementsDetail from "./pages/AchievementsDetail";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/course/:slug" element={<Course />} />
          <Route path="/course/:slug/lesson/:lessonId" element={<Lesson />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/progress" element={<ProgressDetail />} />
          <Route path="/achievements" element={<AchievementsDetail />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
