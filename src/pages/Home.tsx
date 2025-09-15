import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import heroImage from "@/assets/hero-civic-engagement.jpg";
import LogoWithBackgroundRemoval from "@/components/LogoWithBackgroundRemoval";
import { 
  TrendingUp, 
  BarChart3, 
  MapPin, 
  Users, 
  Eye,
  Heart,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  Lock
} from "lucide-react";

const Home = () => {
  const { language, t } = useLanguage();

  const features = [
    {
      icon: Lock,
      title: t.features.report,
      description: language === 'bn' 
        ? 'নিরাপদে ও গোপনীয়তা বজায় রেখে আপনার অভিযোগ জমা দিন।'
        : 'Submit reports safely with full privacy protection.',
      href: '/report',
      gradient: 'trust-gradient',
    },
    {
      icon: TrendingUp,
      title: t.features.track,
      description: language === 'bn' 
        ? 'আপনার অভিযোগের অগ্রগতি রিয়েল-টাইমে ট্র্যাক করুন।'
        : 'Track your reports in real-time with status updates.',
      href: '/track',
      gradient: 'success-gradient',
    },
    {
      icon: BarChart3,
      title: t.features.dashboard,
      description: language === 'bn' 
        ? 'স্বচ্ছ তথ্য ও পরিসংখ্যান দেখুন সবার জন্য।'
        : 'Access public transparency data and statistics.',
      href: '/dashboard',
      gradient: 'bg-gradient-to-r from-warning to-warning-light',
    },
    {
      icon: MapPin,
      title: t.features.map,
      description: language === 'bn' 
        ? 'দুর্নীতির হটস্পট ও এলাকাভিত্তিক তথ্য দেখুন।'
        : 'View corruption hotspots and area-wise data.',
      href: '/map',
      gradient: 'bg-gradient-to-r from-danger to-danger-light',
    },
  ];

  const stats = [
    { icon: Users, count: '২৫,০০০+', label: language === 'bn' ? 'সক্রিয় নাগরিক' : 'Active Citizens' },
    { icon: Eye, count: '১২,৫০০+', label: language === 'bn' ? 'অভিযোগ জমা' : 'Reports Filed' },
    { icon: CheckCircle, count: '৮,২০০+', label: language === 'bn' ? 'সমাধান হয়েছে' : 'Issues Resolved' },
    { icon: Heart, count: '৯৫%', label: language === 'bn' ? 'সন্তুষ্ট নাগরিক' : 'Citizen Satisfaction' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-success/5">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        
        <div className="relative container mx-auto px-4 py-20 sm:py-32 lg:px-8">
          <div className="text-center">
            <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/10 shadow-[var(--shadow-trust)]">
              <img 
                src="/lovable-uploads/33341cac-5a52-4d60-89ed-be16a4728b4c.png" 
                alt="Nagorik Kontho Logo" 
                className="h-16 w-16 object-contain"
              />
            </div>
            
            <h1 className={`text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl mb-6 ${language === 'bn' ? 'bangla-text' : ''}`}>
              <span className="hero-gradient bg-clip-text text-transparent leading-tight py-2 block">
                {t.hero.title}
              </span>
            </h1>
            
            <p className={`text-xl text-primary font-medium mb-4 ${language === 'bn' ? 'bangla-text' : ''}`}>
              {t.hero.subtitle}
            </p>
            
            <p className={`mx-auto max-w-2xl text-lg text-muted-foreground mb-12 leading-relaxed ${language === 'bn' ? 'bangla-text' : ''}`}>
              {t.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/report">
                <Button size="lg" className="trust-gradient text-primary-foreground font-semibold px-8 py-4 text-lg hover:opacity-90 hover-scale">
                  {t.cta.report}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              
              <Link to="/dashboard">
                <Button variant="outline" size="lg" className="border-primary/20 text-primary hover:bg-primary/5 px-8 py-4 text-lg">
                  {t.cta.learn}
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <AlertTriangle className="h-8 w-8 text-warning animate-pulse" />
        </div>
        <div className="absolute bottom-32 right-16 opacity-20">
          <CheckCircle className="h-10 w-10 text-success animate-pulse" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className={`text-2xl font-bold text-primary mb-1 ${language === 'bn' ? 'bangla-text' : ''}`}>
                  {stat.count}
                </div>
                <div className={`text-sm text-muted-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl font-bold text-foreground mb-4 ${language === 'bn' ? 'bangla-text' : ''}`}>
              {language === 'bn' ? 'কীভাবে কাজ করে' : 'How It Works'}
            </h2>
            <p className={`text-lg text-muted-foreground max-w-2xl mx-auto ${language === 'bn' ? 'bangla-text' : ''}`}>
              {language === 'bn' 
                ? 'চার ধাপে নাগরিক সেবা ও স্বচ্ছতা নিশ্চিত করুন'
                : 'Four steps to ensure civic services and transparency'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="civic-card hover-lift group cursor-pointer">
                <CardContent className="p-6">
                  <Link to={feature.href} className="block">
                    <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${feature.gradient} shadow-lg`}>
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    
                    <h3 className={`text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {feature.title}
                    </h3>
                    
                    <p className={`text-muted-foreground leading-relaxed ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {feature.description}
                    </p>
                    
                    <div className="mt-4 flex items-center text-primary group-hover:translate-x-1 transition-transform">
                      <span className="text-sm font-medium">
                        {language === 'bn' ? 'শুরু করুন' : 'Get Started'}
                      </span>
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </div>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-success/5">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className={`text-3xl font-bold text-foreground mb-6 ${language === 'bn' ? 'bangla-text' : ''}`}>
              {language === 'bn' ? 'নিরাপত্তা ও বিশ্বস্ততা' : 'Security & Trust'}
            </h2>
            
            <p className={`text-lg text-muted-foreground mb-8 leading-relaxed ${language === 'bn' ? 'bangla-text' : ''}`}>
              {language === 'bn' 
                ? 'আপনার গোপনীয়তা ও নিরাপত্তা আমাদের প্রথম অগ্রাধিকার। সকল তথ্য এনক্রিপ্টেড এবং সুরক্ষিত।'
                : 'Your privacy and security are our top priority. All data is encrypted and protected with blockchain verification.'
              }
            </p>

            <div className="flex justify-center space-x-4">
              <div className="trust-badge">
                <Lock className="inline h-4 w-4 mr-2" />
                {language === 'bn' ? 'এনক্রিপ্টেড' : 'Encrypted'}
              </div>
              <div className="trust-badge">
                <CheckCircle className="inline h-4 w-4 mr-2" />
                {language === 'bn' ? 'যাচাইকৃত' : 'Verified'}
              </div>
              <div className="trust-badge">
                <Eye className="inline h-4 w-4 mr-2" />
                {language === 'bn' ? 'স্বচ্ছ' : 'Transparent'}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;