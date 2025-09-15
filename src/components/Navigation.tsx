import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import LogoWithBackgroundRemoval from "@/components/LogoWithBackgroundRemoval";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/report", label: t.nav.report },
    { href: "/track", label: t.nav.track },
    { href: "/dashboard", label: t.nav.dashboard },
    { href: "/map", label: t.nav.map },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-2 hover-scale"
          >
            <div className="flex h-8 w-8 items-center justify-center">
              <img 
                src="/lovable-uploads/33341cac-5a52-4d60-89ed-be16a4728b4c.png" 
                alt="Nagorik Kontho Logo" 
                className="h-8 w-8 object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-poppins font-bold">
                <span className="text-brand-green">
                  {language === 'bn' ? 'নাগরিক' : 'Nagorik'}
                </span>
                <span className="text-brand-red ml-1">
                  {language === 'bn' ? 'কণ্ঠ' : 'Kontho'}
                </span>
              </span>
              <span className="text-xs text-muted-foreground hidden sm:block">
                {t.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:text-primary ${
                  isActive(item.href)
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-accent'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Language Toggle & Report Button */}
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
              className="hidden sm:flex items-center space-x-1"
            >
              <Globe className="h-4 w-4" />
              <span>{language === 'bn' ? 'English' : 'বাংলা'}</span>
            </Button>
            
            <Link to="/report">
              <Button className="trust-gradient text-primary-foreground font-medium hover:opacity-90">
                {t.cta.report}
              </Button>
            </Link>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="md:hidden">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col space-y-4 mt-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`px-4 py-2 rounded-lg text-left font-medium transition-colors ${
                        isActive(item.href)
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-accent'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Button
                    variant="outline"
                    onClick={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
                    className="flex items-center justify-center space-x-1"
                  >
                    <Globe className="h-4 w-4" />
                    <span>{language === 'bn' ? 'English' : 'বাংলা'}</span>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;