import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import FloatingButtons from "./components/FloatingButtons";

// Lazy load pages for code splitting
const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));
const FencingPage = lazy(() => import("./pages/FencingPage"));
const SandwichPanelPage = lazy(() => import("./pages/SandwichPanelPage"));
const ShuttersPage = lazy(() => import("./pages/ShuttersPage"));
const CanopiesPage = lazy(() => import("./pages/CanopiesPage"));
const WarehousesDetailPage = lazy(() => import("./pages/WarehousesDetailPage"));
const CladdingPage = lazy(() => import("./pages/CladdingPage"));
const DoorsPage = lazy(() => import("./pages/DoorsPage"));
const LaserShuttersPage = lazy(() => import("./pages/LaserShuttersPage"));

const queryClient = new QueryClient();

// Loading fallback component
const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-lg text-muted-foreground">جاري التحميل...</p>
    </div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/fencing-detail" element={<FencingPage />} />
            <Route path="/sandwich-panel-detail" element={<SandwichPanelPage />} />
            <Route path="/shutters-detail" element={<ShuttersPage />} />
            <Route path="/canopies-detail" element={<CanopiesPage />} />
            <Route path="/warehouses-detail" element={<WarehousesDetailPage />} />
            <Route path="/cladding-detail" element={<CladdingPage />} />
            <Route path="/doors-detail" element={<DoorsPage />} />
            <Route path="/LaserShutters-detail" element={<LaserShuttersPage/>} />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <FloatingButtons />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
