import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Home, Shield } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-muted">
          <Shield className="h-10 w-10 text-muted-foreground" />
        </div>
        
        <h1 className="text-6xl font-bold text-foreground mb-4">404</h1>
        
        <h2 className={`text-2xl font-semibold text-foreground mb-4 ${language === 'bn' ? 'bangla-text' : ''}`}>
          {language === 'bn' ? 'পৃষ্ঠা পাওয়া যায়নি' : 'Page Not Found'}
        </h2>
        
        <p className={`text-muted-foreground mb-8 leading-relaxed ${language === 'bn' ? 'bangla-text' : ''}`}>
          {language === 'bn' 
            ? 'দুঃখিত! আপনি যে পৃষ্ঠাটি খুঁজছেন তা খুঁজে পাওয়া যায়নি।'
            : 'Sorry! The page you are looking for could not be found.'
          }
        </p>
        
        <Link to="/">
          <Button className="trust-gradient text-primary-foreground hover:opacity-90">
            <Home className="h-4 w-4 mr-2" />
            {language === 'bn' ? 'হোমে ফিরুন' : 'Return to Home'}
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
