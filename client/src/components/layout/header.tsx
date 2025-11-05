import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Music2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

export function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useAuth();

  const navigation = [
    { name: "Početna", href: "/" },
    { name: "Giveaway", href: "/giveaway" },
    { name: "Pravila", href: "/pravila" },
    { name: "Tim", href: "/tim" },
    { name: "Kontakt", href: "/kontakt" }
  ];

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location === href;
  };

  const scrollToServices = () => {
    if (location !== "/") {
      window.location.href = "/#usluge";
    } else {
      const element = document.getElementById("usluge");
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link 
            href="/"
            className="flex items-center gap-2 hover-elevate rounded-lg px-3 py-2 -ml-3" 
            data-testid="link-logo"
          >
            <Music2 className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold font-[Montserrat]">Studio LeFlow</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navigation.map((item) => (
              <Link 
                key={item.name} 
                href={item.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors hover-elevate ${
                  isActive(item.href)
                    ? "text-primary"
                    : "text-foreground"
                }`}
                data-testid={`link-nav-${item.name.toLowerCase()}`}
              >
                {item.name}
              </Link>
            ))}
            {user?.role === 'admin' && (
              <Link 
                href="/admin"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors hover-elevate ${
                  isActive("/admin")
                    ? "text-primary"
                    : "text-foreground"
                }`}
                data-testid="link-nav-admin"
              >
                Admin
              </Link>
            )}
            <button
              onClick={scrollToServices}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-colors hover-elevate text-foreground"
              data-testid="link-nav-usluge"
            >
              Usluge
            </button>
          </nav>

          <div className="hidden md:block">
            <Link href="/kontakt">
              <Button data-testid="button-header-contact">
                Zakažite Sesiju
              </Button>
            </Link>
          </div>

          <button
            className="md:hidden p-2 hover-elevate rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t" data-testid="mobile-menu">
            <nav className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link 
                  key={item.name} 
                  href={item.href}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors hover-elevate ${
                    isActive(item.href)
                      ? "bg-primary/10 text-primary"
                      : "text-foreground"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`link-mobile-${item.name.toLowerCase()}`}
                >
                  {item.name}
                </Link>
              ))}
              {user?.role === 'admin' && (
                <Link 
                  href="/admin"
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors hover-elevate ${
                    isActive("/admin")
                      ? "bg-primary/10 text-primary"
                      : "text-foreground"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid="link-mobile-admin"
                >
                  Admin
                </Link>
              )}
              <button
                onClick={scrollToServices}
                className="px-4 py-3 rounded-lg text-sm font-medium transition-colors hover-elevate text-foreground text-left"
                data-testid="link-mobile-usluge"
              >
                Usluge
              </button>
              <Link href="/kontakt">
                <Button 
                  className="w-full mt-2"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid="button-mobile-contact"
                >
                  Zakažite Sesiju
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
