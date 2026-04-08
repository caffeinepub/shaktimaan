import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  useNavigate,
} from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  type Language,
  LanguageProvider,
  useLanguage,
} from "./contexts/LanguageContext";
import { useActor } from "./hooks/useActor";
import AdminPage from "./pages/AdminPage";
import BusinessPage from "./pages/BusinessPage";
import HomeServicesPage from "./pages/HomeServicesPage";
import LanguageSelectionPage from "./pages/LanguageSelectionPage";
import PathSelectionPage from "./pages/PathSelectionPage";
import WorkerPage from "./pages/WorkerPage";

// ── Root flow controller ──────────────────────────────────────────────
function AppFlow() {
  const { setLanguage } = useLanguage();
  const [appState, setAppState] = useState<
    "lang" | "path" | "home" | "business" | "worker"
  >("lang");
  const { actor } = useActor();

  // On mount: skip language selection if already set
  useEffect(() => {
    const stored = localStorage.getItem("shaktimaan_language");
    const path = localStorage.getItem("shaktimaan_path");
    if (stored) {
      if (path === "home" || path === "business" || path === "worker") {
        setAppState(path as "home" | "business" | "worker");
      } else {
        setAppState("path");
      }
    }
  }, []);

  // Initialize backend on actor ready
  useEffect(() => {
    if (!actor) return;
    actor.initialize().catch(() => {
      /* silently ignore */
    });
  }, [actor]);

  const handleLanguageSelected = (lang: Language) => {
    setLanguage(lang);
    setAppState("path");
  };

  const handlePathSelected = (path: "home" | "business" | "worker") => {
    localStorage.setItem("shaktimaan_path", path);
    setAppState(path);
  };

  const handlePathChange = () => {
    localStorage.removeItem("shaktimaan_path");
    setAppState("path");
  };

  if (appState === "lang") {
    return (
      <LanguageSelectionPage onLanguageSelected={handleLanguageSelected} />
    );
  }

  if (appState === "path") {
    return <PathSelectionPage onPathSelected={handlePathSelected} />;
  }

  if (appState === "home") {
    return <HomeServicesPage onPathChange={handlePathChange} />;
  }

  if (appState === "business") {
    return <BusinessPage onPathChange={handlePathChange} />;
  }

  if (appState === "worker") {
    return <WorkerPage onPathChange={handlePathChange} />;
  }

  return null;
}

// ── Routes ────────────────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: AppFlow,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => {
    const handlePathChange = () => {
      localStorage.removeItem("shaktimaan_path");
      window.location.href = "/";
    };
    return <AdminPage onPathChange={handlePathChange} />;
  },
});

const routeTree = rootRoute.addChildren([indexRoute, adminRoute]);

const router = createRouter({
  routeTree,
  defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <LanguageProvider>
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </LanguageProvider>
  );
}
