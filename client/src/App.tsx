import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/use-auth";
import { ProtectedRoute } from "@/lib/protected-route";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Home from "@/pages/home";
import Terms from "@/pages/terms";
import Team from "@/pages/team";
import Contact from "@/pages/contact";
import AuthPage from "@/pages/auth-page";
import Giveaway from "@/pages/giveaway";
import AdminPage from "@/pages/admin";
import TermsOfUse from "@/pages/terms-of-use";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <>
      <Header />
      <main>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/pravila" component={Terms} />
          <Route path="/tim" component={Team} />
          <Route path="/kontakt" component={Contact} />
          <Route path="/auth" component={AuthPage} />
          <Route path="/prijava" component={AuthPage} />
          <Route path="/registracija" component={AuthPage} />
          <Route path="/uslovi-koriscenja" component={TermsOfUse} />
          <ProtectedRoute path="/giveaway" component={Giveaway} />
          <ProtectedRoute path="/admin" component={AdminPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
