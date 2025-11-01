// import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ChatWidget from "./components/ChatWidget";
import GameModal from "./components/GameModal";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Sonner
          position="top-right"
          toastOptions={{
            style: {
              background:
                "linear-gradient(135deg, rgba(147,51,234,0.25), rgba(236,72,153,0.25))",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(147,51,234,0.3)",
              color: "white",
              boxShadow: "0 0 20px rgba(147,51,234,0.3)",
            },
          }}
        />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        <ChatWidget />
        <GameModal />
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
