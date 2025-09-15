import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";
import { 
  AlertTriangle, 
  Heart, 
  Trash2, 
  Car, 
  Scale, 
  MoreHorizontal,
  Upload,
  Mic,
  MapPin,
  Eye,
  EyeOff,
  Shield,
  Camera
} from "lucide-react";

const ReportIssue = () => {
  const { language, t } = useLanguage();
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [visibility, setVisibility] = useState('public');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    {
      id: 'corruption',
      label: t.categories.corruption,
      icon: AlertTriangle,
      color: 'text-danger',
      bgColor: 'bg-danger/10 border-danger/20',
    },
    {
      id: 'health',
      label: t.categories.health,
      icon: Heart,
      color: 'text-success',
      bgColor: 'bg-success/10 border-success/20',
    },
    {
      id: 'waste',
      label: t.categories.waste,
      icon: Trash2,
      color: 'text-warning',
      bgColor: 'bg-warning/10 border-warning/20',
    },
    {
      id: 'roads',
      label: t.categories.roads,
      icon: Car,
      color: 'text-primary',
      bgColor: 'bg-primary/10 border-primary/20',
    },
    {
      id: 'justice',
      label: t.categories.justice,
      icon: Scale,
      color: 'text-foreground',
      bgColor: 'bg-muted border-border',
    },
    {
      id: 'other',
      label: t.categories.other,
      icon: MoreHorizontal,
      color: 'text-muted-foreground',
      bgColor: 'bg-muted/50 border-border',
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 2000));

    toast({
      title: language === 'bn' ? "অভিযোগ সফলভাবে জমা হয়েছে!" : "Report submitted successfully!",
      description: language === 'bn' 
        ? "আপনার টিকিট নম্বর: #NK-2024-" + Math.floor(Math.random() * 10000)
        : "Your ticket number: #NK-2024-" + Math.floor(Math.random() * 10000),
    });

    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background py-8">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <Shield className="h-8 w-8" />
          </div>
          <h1 className={`text-3xl font-bold text-foreground mb-2 ${language === 'bn' ? 'bangla-text' : ''}`}>
            {language === 'bn' ? 'নিরাপদে অভিযোগ করুন' : 'Submit Your Report'}
          </h1>
          <p className={`text-muted-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
            {language === 'bn' 
              ? 'আপনার গোপনীয়তা সুরক্ষিত রেখে দুর্নীতি ও সেবার সমস্যা রিপোর্ট করুন'
              : 'Report corruption and service issues while protecting your privacy'
            }
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Category Selection */}
          <Card className="civic-card">
            <CardHeader>
              <CardTitle className={language === 'bn' ? 'bangla-text' : ''}>
                {language === 'bn' ? 'সমস্যার ধরণ নির্বাচন করুন' : 'Select Issue Category'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedCategory(category.id)}
                    className={`p-4 border-2 rounded-xl transition-all hover-lift ${
                      selectedCategory === category.id
                        ? `${category.bgColor} border-current`
                        : 'bg-background border-border hover:border-border/50'
                    }`}
                  >
                    <category.icon className={`h-6 w-6 mx-auto mb-2 ${category.color}`} />
                    <span className={`block text-sm font-medium ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {category.label}
                    </span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Report Details */}
          <Card className="civic-card">
            <CardHeader>
              <CardTitle className={language === 'bn' ? 'bangla-text' : ''}>
                {language === 'bn' ? 'অভিযোগের বিস্তারিত' : 'Report Details'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="title" className={language === 'bn' ? 'bangla-text' : ''}>
                  {language === 'bn' ? 'শিরোনাম' : 'Title'}
                </Label>
                <Input
                  id="title"
                  placeholder={language === 'bn' ? 'সংক্ষেপে সমস্যাটি লিখুন' : 'Brief summary of the issue'}
                  className="w-full"
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description" className={language === 'bn' ? 'bangla-text' : ''}>
                  {language === 'bn' ? 'বিস্তারিত বিবরণ' : 'Detailed Description'}
                </Label>
                <Textarea
                  id="description"
                  rows={5}
                  placeholder={language === 'bn' 
                    ? 'যতটা সম্ভব বিস্তারিত লিখুন - কী হয়েছে, কখন হয়েছে, কারা জড়িত'
                    : 'Provide as much detail as possible - what happened, when, who was involved'
                  }
                  className="w-full"
                />
              </div>

              {/* Location */}
              <div className="space-y-2">
                <Label htmlFor="location" className={language === 'bn' ? 'bangla-text' : ''}>
                  {language === 'bn' ? 'স্থান' : 'Location'}
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="location"
                    placeholder={language === 'bn' ? 'এলাকা, উপজেলা, জেলা' : 'Area, Upazila, District'}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* File Upload */}
              <div className="space-y-4">
                <Label className={language === 'bn' ? 'bangla-text' : ''}>
                  {language === 'bn' ? 'প্রমাণ সংযুক্ত করুন (ঐচ্ছিক)' : 'Attach Evidence (Optional)'}
                </Label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Button type="button" variant="outline" className="flex flex-col h-20 space-y-2">
                    <Camera className="h-5 w-5" />
                    <span className="text-xs">
                      {language === 'bn' ? 'ছবি' : 'Photo'}
                    </span>
                  </Button>
                  <Button type="button" variant="outline" className="flex flex-col h-20 space-y-2">
                    <Upload className="h-5 w-5" />
                    <span className="text-xs">
                      {language === 'bn' ? 'ফাইল' : 'Document'}
                    </span>
                  </Button>
                  <Button type="button" variant="outline" className="flex flex-col h-20 space-y-2">
                    <Mic className="h-5 w-5" />
                    <span className="text-xs">
                      {language === 'bn' ? 'অডিও' : 'Audio'}
                    </span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Privacy Settings */}
          <Card className="civic-card">
            <CardHeader>
              <CardTitle className={language === 'bn' ? 'bangla-text' : ''}>
                {language === 'bn' ? 'গোপনীয়তা সেটিংস' : 'Privacy Settings'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup value={visibility} onValueChange={setVisibility} className="space-y-4">
                <div className="flex items-center space-x-3 p-4 border rounded-lg">
                  <RadioGroupItem value="public" id="public" />
                  <div className="flex items-center space-x-2">
                    <Eye className="h-4 w-4 text-primary" />
                    <div>
                      <Label htmlFor="public" className={`font-medium ${language === 'bn' ? 'bangla-text' : ''}`}>
                        {language === 'bn' ? 'সর্বজনীন' : 'Public'}
                      </Label>
                      <p className={`text-sm text-muted-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
                        {language === 'bn' 
                          ? 'সবাই দেখতে পাবে (পরিচয় গোপন থাকবে)'
                          : 'Visible to everyone (identity remains anonymous)'
                        }
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 border rounded-lg">
                  <RadioGroupItem value="private" id="private" />
                  <div className="flex items-center space-x-2">
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <Label htmlFor="private" className={`font-medium ${language === 'bn' ? 'bangla-text' : ''}`}>
                        {language === 'bn' ? 'ব্যক্তিগত' : 'Private'}
                      </Label>
                      <p className={`text-sm text-muted-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
                        {language === 'bn' 
                          ? 'শুধুমাত্র সংশ্লিষ্ট কর্তৃপক্ষ দেখবে'
                          : 'Only visible to relevant authorities'
                        }
                      </p>
                    </div>
                  </div>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="civic-card">
            <CardHeader>
              <CardTitle className={language === 'bn' ? 'bangla-text' : ''}>
                {language === 'bn' ? 'যোগাযোগের তথ্য (ঐচ্ছিক)' : 'Contact Information (Optional)'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone" className={language === 'bn' ? 'bangla-text' : ''}>
                  {language === 'bn' ? 'ফোন নম্বর' : 'Phone Number'}
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder={language === 'bn' ? '+৮৮০ ১৭XX XXX XXX' : '+880 17XX XXX XXX'}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className={language === 'bn' ? 'bangla-text' : ''}>
                  {language === 'bn' ? 'ইমেইল' : 'Email'}
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={language === 'bn' ? 'your@email.com' : 'your@email.com'}
                />
              </div>
              <p className={`text-sm text-muted-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
                {language === 'bn' 
                  ? 'যোগাযোগের তথ্য দিলে আপডেট পাবেন, তবে এটি ঐচ্ছিক'
                  : 'Providing contact info helps us update you, but it\'s completely optional'
                }
              </p>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="text-center">
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting || !selectedCategory}
              className="trust-gradient text-primary-foreground font-semibold px-8 py-4 text-lg hover:opacity-90 disabled:opacity-50"
            >
              {isSubmitting 
                ? (language === 'bn' ? 'জমা দেওয়া হচ্ছে...' : 'Submitting...')
                : (language === 'bn' ? 'অভিযোগ জমা দিন' : 'Submit Report')
              }
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportIssue;