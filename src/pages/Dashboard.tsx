import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  MapPin,
  Calendar,
  Eye,
  Heart,
  Shield
} from "lucide-react";

const Dashboard = () => {
  const { language, t } = useLanguage();

  const stats = [
    {
      title: language === 'bn' ? 'মোট অভিযোগ' : 'Total Reports',
      value: '২৫,৪৭৮',
      change: '+১২%',
      icon: BarChart3,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: language === 'bn' ? 'সমাধান হয়েছে' : 'Resolved',
      value: '১৮,৯২৩',
      change: '+৮%',
      icon: CheckCircle,
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
    {
      title: language === 'bn' ? 'চলমান' : 'In Progress',
      value: '৪,২৫৫',
      change: '+৫%',
      icon: Clock,
      color: 'text-warning',
      bgColor: 'bg-warning/10',
    },
    {
      title: language === 'bn' ? 'সক্রিয় নাগরিক' : 'Active Citizens',
      value: '১২,৫৪৩',
      change: '+১৫%',
      icon: Users,
      color: 'text-info',
      bgColor: 'bg-blue-500/10',
    },
  ];

  const categoryData = [
    {
      name: language === 'bn' ? 'দুর্নীতি' : 'Corruption',
      count: 3420,
      percentage: 28,
      color: 'bg-danger',
      resolved: 2156,
    },
    {
      name: language === 'bn' ? 'সড়ক ও যোগাযোগ' : 'Roads & Transport',
      count: 4830,
      percentage: 35,
      color: 'bg-primary',
      resolved: 3895,
    },
    {
      name: language === 'bn' ? 'স্বাস্থ্য সেবা' : 'Health Services',
      count: 2650,
      percentage: 20,
      color: 'bg-success',
      resolved: 2120,
    },
    {
      name: language === 'bn' ? 'বর্জ্য ব্যবস্থাপনা' : 'Waste Management',
      count: 1890,
      percentage: 15,
      color: 'bg-warning',
      resolved: 1512,
    },
    {
      name: language === 'bn' ? 'অন্যান্য' : 'Others',
      count: 1240,
      percentage: 12,
      color: 'bg-muted',
      resolved: 992,
    },
  ];

  const recentReports = [
    {
      id: 'NK-2024-5647',
      title: language === 'bn' ? 'অবৈধ টোল আদায়' : 'Illegal Toll Collection',
      location: language === 'bn' ? 'সাভার, ঢাকা' : 'Savar, Dhaka',
      status: 'progress',
      time: language === 'bn' ? '২ ঘন্টা আগে' : '2 hours ago',
    },
    {
      id: 'NK-2024-5646',
      title: language === 'bn' ? 'রাস্তার গর্ত' : 'Road Potholes',
      location: language === 'bn' ? 'উত্তরা, ঢাকা' : 'Uttara, Dhaka',
      status: 'resolved',
      time: language === 'bn' ? '৪ ঘন্টা আগে' : '4 hours ago',
    },
    {
      id: 'NK-2024-5645',
      title: language === 'bn' ? 'হাসপাতালে অব্যবস্থাপনা' : 'Hospital Mismanagement',
      location: language === 'bn' ? 'চট্টগ্রাম' : 'Chittagong',
      status: 'pending',
      time: language === 'bn' ? '৬ ঘন্টা আগে' : '6 hours ago',
    },
  ];

  const topDistricts = [
    { name: language === 'bn' ? 'ঢাকা' : 'Dhaka', reports: 8945, resolved: 6756 },
    { name: language === 'bn' ? 'চট্টগ্রাম' : 'Chittagong', reports: 3421, resolved: 2567 },
    { name: language === 'bn' ? 'সিলেট' : 'Sylhet', reports: 2134, resolved: 1876 },
    { name: language === 'bn' ? 'খুলনা' : 'Khulna', reports: 1987, resolved: 1654 },
    { name: language === 'bn' ? 'রাজশাহী' : 'Rajshahi', reports: 1765, resolved: 1432 },
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { label: t.status.pending, className: 'status-pending' },
      progress: { label: t.status.progress, className: 'status-progress' },
      resolved: { label: t.status.resolved, className: 'status-resolved' },
    };

    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <Badge className={`status-chip ${config.className}`}>
        {config.label}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background py-8">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl hero-gradient">
            <BarChart3 className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className={`text-3xl font-bold text-foreground mb-2 ${language === 'bn' ? 'bangla-text' : ''}`}>
            {language === 'bn' ? 'স্বচ্ছতার ড্যাশবোর্ড' : 'Transparency Dashboard'}
          </h1>
          <p className={`text-muted-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
            {language === 'bn' 
              ? 'নাগরিক অভিযোগ ও সমাধানের রিয়েল-টাইম পরিসংখ্যান'
              : 'Real-time statistics of citizen reports and resolutions'
            }
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="civic-card hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm font-medium text-muted-foreground mb-1 ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {stat.title}
                    </p>
                    <p className={`text-2xl font-bold text-foreground mb-1 ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {stat.value}
                    </p>
                    <p className="text-xs text-success">
                      <TrendingUp className="inline h-3 w-3 mr-1" />
                      {stat.change} {language === 'bn' ? 'এই মাসে' : 'this month'}
                    </p>
                  </div>
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Category Breakdown */}
          <Card className="civic-card lg:col-span-2">
            <CardHeader>
              <CardTitle className={`flex items-center space-x-2 ${language === 'bn' ? 'bangla-text' : ''}`}>
                <BarChart3 className="h-5 w-5" />
                <span>{language === 'bn' ? 'বিভাগ অনুযায়ী অভিযোগ' : 'Reports by Category'}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {categoryData.map((category, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className={`font-medium text-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {category.name}
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className={`text-sm text-muted-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
                        {category.count} / {category.resolved} {language === 'bn' ? 'সমাধান' : 'resolved'}
                      </span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Progress value={category.percentage} className="flex-1" />
                    <span className="text-sm text-muted-foreground w-12 text-right">
                      {category.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Reports */}
          <Card className="civic-card">
            <CardHeader>
              <CardTitle className={`flex items-center space-x-2 ${language === 'bn' ? 'bangla-text' : ''}`}>
                <Clock className="h-5 w-5" />
                <span>{language === 'bn' ? 'সাম্প্রতিক অভিযোগ' : 'Recent Reports'}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentReports.map((report, index) => (
                <div key={index} className="border-b border-border last:border-0 pb-4 last:pb-0">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className={`font-medium text-sm text-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {report.title}
                    </h4>
                    {getStatusBadge(report.status)}
                  </div>
                  <div className="flex items-center text-xs text-muted-foreground space-x-2">
                    <MapPin className="h-3 w-3" />
                    <span className={language === 'bn' ? 'bangla-text' : ''}>{report.location}</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs font-mono text-muted-foreground">{report.id}</span>
                    <span className={`text-xs text-muted-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {report.time}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Districts */}
          <Card className="civic-card">
            <CardHeader>
              <CardTitle className={`flex items-center space-x-2 ${language === 'bn' ? 'bangla-text' : ''}`}>
                <MapPin className="h-5 w-5" />
                <span>{language === 'bn' ? 'জেলা অনুযায়ী পরিসংখ্যান' : 'District-wise Statistics'}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {topDistricts.map((district, index) => (
                <div key={index} className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <p className={`font-medium text-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
                        {district.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {Math.round((district.resolved / district.reports) * 100)}% {language === 'bn' ? 'সমাধান হার' : 'resolution rate'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-medium text-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {district.reports.toLocaleString()}
                    </p>
                    <p className="text-sm text-success">
                      {district.resolved.toLocaleString()} {language === 'bn' ? 'সমাধান' : 'resolved'}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Trust Indicators */}
          <Card className="civic-card">
            <CardHeader>
              <CardTitle className={`flex items-center space-x-2 ${language === 'bn' ? 'bangla-text' : ''}`}>
                <Shield className="h-5 w-5" />
                <span>{language === 'bn' ? 'বিশ্বস্ততার সূচক' : 'Trust Indicators'}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Eye className="h-4 w-4 text-primary" />
                    <span className={`text-sm font-medium ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {language === 'bn' ? 'স্বচ্ছতা স্কোর' : 'Transparency Score'}
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-primary">৯২%</span>
                </div>
                <Progress value={92} className="h-2" />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Heart className="h-4 w-4 text-success" />
                    <span className={`text-sm font-medium ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {language === 'bn' ? 'নাগরিক সন্তুষ্টি' : 'Citizen Satisfaction'}
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-success">৮৮%</span>
                </div>
                <Progress value={88} className="h-2" />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-warning" />
                    <span className={`text-sm font-medium ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {language === 'bn' ? 'প্রতিক্রিয়ার গতি' : 'Response Speed'}
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-warning">৭৫%</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>

              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <p className={`text-sm text-muted-foreground leading-relaxed ${language === 'bn' ? 'bangla-text' : ''}`}>
                  {language === 'bn' 
                    ? 'সকল তথ্য রিয়েল-টাইমে আপডেট হয় এবং ব্লকচেইন প্রযুক্তি দ্বারা সুরক্ষিত।'
                    : 'All data is updated in real-time and secured with blockchain technology.'
                  }
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;