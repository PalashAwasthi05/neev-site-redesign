import { Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { useRouteTracking } from "./hooks/useRouteTracking";
import { useCanonical } from "./hooks/useCanonical";
import { useHeadDedupe } from "./hooks/useHeadDedupe";
import AppRoutes from "./AppRoutes";
import ChatBot from "./components/ChatBot";

const RouteTracker = () => {
  useRouteTracking();
  useCanonical();
  useHeadDedupe();
  return null;
};

const queryClient = new QueryClient();

/**
 * Shared provider shell. The router itself is injected so the browser entry can
 * use <BrowserRouter> while the build-time prerenderer uses <StaticRouter>.
 */
export const AppShell = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      {children}
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => (
  <AppShell>
    <BrowserRouter>
      <RouteTracker />
      <ChatBot />
      <Suspense fallback={<div className="min-h-screen" />}>
        <AppRoutes />
      </Suspense>
    </BrowserRouter>
  </AppShell>
);

export default App;
