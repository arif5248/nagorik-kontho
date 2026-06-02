import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  MapPin, 
  Filter, 
  TrendingDown,
  AlertTriangle,
  Shield,
  Calendar,
  Eye,
  Users,
  BarChart3
} from "lucide-react";

const CorruptionMap = () => {
  const { language, t } = useLanguage();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedTimeRange, setSelectedTimeRange] = useState('30d');

  // Mock corruption hotspots data
  const hotspots = [
    {
      id: 1,
      area: language === 'bn' ? 'রমনা থানা এলাকা' : 'Ramna Police Station Area',
      district: language === 'bn' ? 'ঢাকা' : 'Dhaka',
      riskLevel: 'high',
      reportsCount: 45,
      category: language === 'bn' ? 'পুলিশ প্রশাসন' : 'Police Administration',
      lastReport: '2024-01-20',
      description: language === 'bn' 
        ? 'ট্রাফিক পুলিশের দ্বারা অবৈধ জরিমানা আদায়ের অভিযোগ'
        : 'Reports of illegal fine collection by traffic police',
    },
    {
      id: 2,
      area: language === 'bn' ? 'ধানমন্ডি হাসপাতাল' : 'Dhanmondi Hospital',
      district: language === 'bn' ? 'ঢাকা' : 'Dhaka',
      riskLevel: 'medium',
      reportsCount: 23,
      category: language === 'bn' ? 'স্বাস্থ্য সেবা' : 'Healthcare',
      lastReport: '2024-01-19',
      description: language === 'bn' 
        ? 'চিকিৎসা সেবার জন্য অতিরিক্ত অর্থ দাবি'
        : 'Demands for extra payment for medical services',
    },
    {
      id: 3,
      area: language === 'bn' ? 'গুলশান সার্কেল' : 'Gulshan Circle',
      district: language === 'bn' ? 'ঢাকা' : 'Dhaka',
      riskLevel: 'low',
      reportsCount: 12,
      category: language === 'bn' ? 'যানবাহন নিবন্ধন' : 'Vehicle Registration',
      lastReport: '2024-01-18',
      description: language === 'bn' 
        ? 'গাড়ি নিবন্ধনে দালালদের অতিরিক্t ফি'
        : 'Broker fees in vehicle registration process',
    },
    {
      id: 4,
      area: language === 'bn' ? 'চট্টগ্রাম বন্দর' : 'Chittagong Port',
      district: language === 'bn' ? 'চট্টগ্রাম' : 'Chittagong',
      riskLevel: 'high',
      reportsCount: 67,
      category: language === 'bn' ? 'কাস্টমস' : 'Customs',
      lastReport: '2024-01-21',
      description: language === 'bn' 
        ? 'কাস্টমস ক্লিয়ারেন্সে দুর্নীতির অভিযোগ'
        : 'Corruption allegations in customs clearance',
    },
  ];

  const riskLevels = {
    high: {
      label: language === 'bn' ? 'উচ্চ ঝুঁকি' : 'High Risk',
      color: 'bg-danger text-danger-foreground',
      icon: AlertTriangle,
    },
    medium: {
      label: language === 'bn' ? 'মাঝারি ঝুঁকি' : 'Medium Risk',
      color: 'bg-warning text-warning-foreground',
      icon: Eye,
    },
    low: {
      label: language === 'bn' ? 'কম ঝুঁকি' : 'Low Risk',
      color: 'bg-success text-success-foreground',
      icon: Shield,
    },
  };

  const categories = [
    { value: 'all', label: language === 'bn' ? 'সব ধরনের' : 'All Categories' },
    { value: 'police', label: language === 'bn' ? 'পুলিশ প্রশাসন' : 'Police Administration' },
    { value: 'healthcare', label: language === 'bn' ? 'স্বাস্থ্য সেবা' : 'Healthcare' },
    { value: 'education', label: language === 'bn' ? 'শিক্ষা' : 'Education' },
    { value: 'transport', label: language === 'bn' ? 'যানবাহন' : 'Transport' },
    { value: 'customs', label: language === 'bn' ? 'কাস্টমস' : 'Customs' },
  ];

  const timeRanges = [
    { value: '7d', label: language === 'bn' ? 'গত ৭ দিন' : 'Last 7 days' },
    { value: '30d', label: language === 'bn' ? 'গত ৩০ দিন' : 'Last 30 days' },
    { value: '90d', label: language === 'bn' ? 'গত ৯০ দিন' : 'Last 90 days' },
    { value: '1y', label: language === 'bn' ? 'গত ১ বছর' : 'Last 1 year' },
  ];

  const safeTips = [
    {
      title: language === 'bn' ? 'নিরাপদ রিপোর্টিং' : 'Safe Reporting',
      tips: language === 'bn' 
        ? ['পরিচয় গোপন রাখুন', 'প্রমাণ সংগ্রহ করুন', 'বিশ্বস্ত প্ল্যাটফর্ম ব্যবহার করুন']
        : ['Keep identity anonymous', 'Collect evidence', 'Use trusted platforms'],
    },
    {
      title: language === 'bn' ? 'আইনি সহায়তা' : 'Legal Support',
      tips: language === 'bn' 
        ? ['হটলাইন ১০৬', 'দুর্নীতি দমন কমিশন', 'আইনি পরামর্শ নিন']
        : ['Hotline 106', 'Anti-Corruption Commission', 'Get legal advice'],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background py-8">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-danger text-danger-foreground">
            <MapPin className="h-8 w-8" />
          </div>
          <h1 className={`text-3xl font-bold text-foreground mb-2 ${language === 'bn' ? 'bangla-text' : ''}`}>
            {language === 'bn' ? 'দুর্নীতির মানচিত্র' : 'Corruption Hotspot Map'}
          </h1>
          <p className={`text-muted-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
            {language === 'bn' 
              ? 'দুর্নীতির ঝুঁকিপূর্ণ এলাকা ও নিরাপত্তা তথ্য দেখুন'
              : 'View corruption risk areas and safety information'
            }
          </p>
        </div>

        {/* Filters */}
        <Card className="civic-card mb-8">
          <CardHeader>
            <CardTitle className={`flex items-center space-x-2 ${language === 'bn' ? 'bangla-text' : ''}`}>
              <Filter className="h-5 w-5" />
              <span>{language === 'bn' ? 'ফিল্টার' : 'Filters'}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className={`text-sm font-medium ${language === 'bn' ? 'bangla-text' : ''}`}>
                  {language === 'bn' ? 'বিভাগ' : 'Category'}
                </label>
                <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className={`text-sm font-medium ${language === 'bn' ? 'bangla-text' : ''}`}>
                  {language === 'bn' ? 'সময়কাল' : 'Time Range'}
                </label>
                <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {timeRanges.map((range) => (
                      <SelectItem key={range.value} value={range.value}>
                        {range.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button className="trust-gradient text-primary-foreground w-full">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  {language === 'bn' ? 'আপডেট করুন' : 'Update Map'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Placeholder & Hotspots */}
          <div className="lg:col-span-2 space-y-6">
            {/* Map Visualization Placeholder */}
            <Card className="civic-card">
              <CardHeader>
                <CardTitle className={`flex items-center space-x-2 ${language === 'bn' ? 'bangla-text' : ''}`}>
                  <MapPin className="h-5 w-5" />
                  <span>{language === 'bn' ? 'হিটম্যাপ ভিজুয়ালাইজেশন' : 'Heatmap Visualization'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80 bg-gradient-to-br from-muted/50 to-accent/30 rounded-lg flex items-center justify-center border-2 border-dashed border-border">
                  <div className="text-center space-y-4">
                    <MapPin className="h-12 w-12 text-muted-foreground mx-auto" />
                    <div>
                      <p className={`font-medium text-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
                        {language === 'bn' ? 'ইন্টারঅ্যাক্টিভ মানচিত্র' : 'Interactive Map'}
                      </p>
                      <p className={`text-sm text-muted-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
                        {language === 'bn' 
                          ? 'রিয়েল-টাইম দুর্নীতির ঝুঁকি এলাকা দেখায়'
                          : 'Shows real-time corruption risk areas'
                        }
                      </p>
                    </div>
                    <Badge className="trust-badge">
                      {language === 'bn' ? 'শীঘ্রই আসছে' : 'Coming Soon'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hotspots List */}
            <Card className="civic-card">
              <CardHeader>
                <CardTitle className={`flex items-center space-x-2 ${language === 'bn' ? 'bangla-text' : ''}`}>
                  <AlertTriangle className="h-5 w-5" />
                  <span>{language === 'bn' ? 'ঝুঁকিপূর্ণ এলাকা' : 'Risk Areas'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {hotspots.map((spot) => {
                  const riskConfig = riskLevels[spot.riskLevel as keyof typeof riskLevels];
                  return (
                    <div key={spot.id} className="border border-border rounded-lg p-4 hover-lift">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h4 className={`font-semibold text-foreground mb-1 ${language === 'bn' ? 'bangla-text' : ''}`}>
                            {spot.area}
                          </h4>
                          <p className={`text-sm text-muted-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
                            {spot.district} • {spot.category}
                          </p>
                        </div>
                        <Badge className={riskConfig.color}>
                          <riskConfig.icon className="h-3 w-3 mr-1" />
                          {riskConfig.label}
                        </Badge>
                      </div>
                      
                      <p className={`text-sm text-muted-foreground leading-relaxed mb-3 ${language === 'bn' ? 'bangla-text' : ''}`}>
                        {spot.description}
                      </p>
                      
                      <div className="flex justify-between items-center text-xs text-muted-foreground">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Users className="h-3 w-3" />
                            <span className={language === 'bn' ? 'bangla-text' : ''}>
                              {spot.reportsCount} {language === 'bn' ? 'অভিযোগ' : 'reports'}
                            </span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-3 w-3" />
                            <span>{language === 'bn' ? 'সর্বশেষ:' : 'Last:'} {spot.lastReport}</span>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="text-xs">
                          {language === 'bn' ? 'বিস্তারিত' : 'View Details'}
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* Safety Tips & Information */}
          <div className="space-y-6">
            {/* Safety Tips */}
            {safeTips.map((section, index) => (
              <Card key={index} className="civic-card">
                <CardHeader>
                  <CardTitle className={`flex items-center space-x-2 ${language === 'bn' ? 'bangla-text' : ''}`}>
                    <Shield className="h-5 w-5 text-success" />
                    <span>{section.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {section.tips.map((tip, tipIndex) => (
                      <li key={tipIndex} className="flex items-start space-x-2">
                        <div className="h-2 w-2 rounded-full bg-success mt-2 flex-shrink-0" />
                        <span className={`text-sm text-muted-foreground leading-relaxed ${language === 'bn' ? 'bangla-text' : ''}`}>
                          {tip}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}

            {/* Statistics Summary */}
            <Card className="civic-card">
              <CardHeader>
                <CardTitle className={`flex items-center space-x-2 ${language === 'bn' ? 'bangla-text' : ''}`}>
                  <TrendingDown className="h-5 w-5 text-primary" />
                  <span>{language === 'bn' ? 'উন্নতির ধারা' : 'Improvement Trends'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className={`text-sm ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {language === 'bn' ? 'দুর্নীতি হ্রাস' : 'Corruption Reduction'}
                    </span>
                    <span className="text-success font-semibold">-১৫%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className={`text-sm ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {language === 'bn' ? 'নাগরিক সচেতনতা' : 'Citizen Awareness'}
                    </span>
                    <span className="text-primary font-semibold">+২৮%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className={`text-sm ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {language === 'bn' ? 'সরকারি প্রতিক্রিয়া' : 'Govt Response'}
                    </span>
                    <span className="text-success font-semibold">+১২%</span>
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-success/10 rounded-lg">
                  <p className={`text-xs text-success-foreground leading-relaxed ${language === 'bn' ? 'bangla-text' : ''}`}>
                    {language === 'bn' 
                      ? 'গত ৬ মাসে দুর্নীতির ঘটনা উল্লেখযোগ্য হারে কমেছে।'
                      : 'Corruption incidents have significantly decreased over the last 6 months.'
                    }
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Report Button */}
            <Card className="civic-card bg-gradient-to-r from-danger/5 to-warning/5">
              <CardContent className="p-6 text-center">
                <AlertTriangle className="h-8 w-8 text-danger mx-auto mb-3" />
                <p className={`text-sm text-muted-foreground mb-4 ${language === 'bn' ? 'bangla-text' : ''}`}>
                  {language === 'bn' 
                    ? 'দুর্নীতির সম্মুখীন হয়েছেন? নিরাপদে রিপোর্ট করুন।'
                    : 'Faced corruption? Report it safely and anonymously.'
                  }
                </p>
                <Button className="trust-gradient text-primary-foreground w-full">
                  {language === 'bn' ? 'এখনই রিপোর্ট করুন' : 'Report Now'}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CorruptionMap;