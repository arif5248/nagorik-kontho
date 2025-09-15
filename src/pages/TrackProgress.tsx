import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Search, 
  Clock, 
  CheckCircle, 
  XCircle, 
  TrendingUp,
  Calendar,
  MapPin,
  User,
  Star,
  MessageCircle
} from "lucide-react";

const TrackProgress = () => {
  const { language, t } = useLanguage();
  const [ticketId, setTicketId] = useState('');
  const [searchResults, setSearchResults] = useState<any>(null);

  // Mock data for demonstration
  const mockReport = {
    id: 'NK-2024-1234',
    title: language === 'bn' ? 'সড়ক মেরামতের প্রয়োজন' : 'Road Repair Needed',
    category: language === 'bn' ? 'সড়ক ও যোগাযোগ' : 'Roads & Transport',
    status: 'progress',
    location: language === 'bn' ? 'ধানমন্ডি, ঢাকা' : 'Dhanmondi, Dhaka',
    submittedDate: '2024-01-15',
    lastUpdate: '2024-01-20',
    description: language === 'bn' 
      ? 'ধানমন্ডি ২৭ নম্বর সড়কে বড় গর্ত রয়েছে যা যানবাহন চলাচলে সমস্যা সৃষ্টি করছে।'
      : 'Large potholes on Dhanmondi Road 27 causing traffic disruption.',
    timeline: [
      {
        date: '2024-01-15',
        status: 'submitted',
        title: language === 'bn' ? 'অভিযোগ জমা দেওয়া হয়েছে' : 'Report Submitted',
        description: language === 'bn' 
          ? 'আপনার অভিযোগ সফলভাবে সিস্টেমে প্রবেশ করানো হয়েছে।'
          : 'Your report has been successfully entered into the system.',
      },
      {
        date: '2024-01-16',
        status: 'acknowledged',
        title: language === 'bn' ? 'কর্তৃপক্ষ স্বীকার করেছে' : 'Acknowledged by Authority',
        description: language === 'bn' 
          ? 'ঢাকা দক্ষিণ সিটি কর্পোরেশন আপনার অভিযোগ স্বীকার করেছে।'
          : 'Dhaka South City Corporation has acknowledged your report.',
      },
      {
        date: '2024-01-18',
        status: 'investigating',
        title: language === 'bn' ? 'তদন্ত শুরু' : 'Investigation Started',
        description: language === 'bn' 
          ? 'প্রকৌশল দল স্থানটি পরিদর্শন করেছে এবং সমস্যা নিশ্চিত করেছে।'
          : 'Engineering team has visited the site and confirmed the issue.',
      },
      {
        date: '2024-01-20',
        status: 'progress',
        title: language === 'bn' ? 'কাজ চলমান' : 'Work in Progress',
        description: language === 'bn' 
          ? 'মেরামতের কাজ শুরু হয়েছে। আনুমানিক সময় ৫-৭ দিন।'
          : 'Repair work has begun. Estimated completion: 5-7 days.',
      },
    ],
    rating: null,
    feedback: '',
  };

  const handleSearch = () => {
    if (ticketId.trim()) {
      setSearchResults(mockReport);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { label: t.status.pending, className: 'status-pending' },
      progress: { label: t.status.progress, className: 'status-progress' },
      resolved: { label: t.status.resolved, className: 'status-resolved' },
      rejected: { label: t.status.rejected, className: 'status-rejected' },
    };

    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <Badge className={`status-chip ${config.className}`}>
        {config.label}
      </Badge>
    );
  };

  const getTimelineIcon = (status: string) => {
    switch (status) {
      case 'submitted':
      case 'acknowledged':
        return <Clock className="h-4 w-4" />;
      case 'investigating':
      case 'progress':
        return <TrendingUp className="h-4 w-4" />;
      case 'resolved':
        return <CheckCircle className="h-4 w-4" />;
      case 'rejected':
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background py-8">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-success text-success-foreground">
            <TrendingUp className="h-8 w-8" />
          </div>
          <h1 className={`text-3xl font-bold text-foreground mb-2 ${language === 'bn' ? 'bangla-text' : ''}`}>
            {language === 'bn' ? 'অগ্রগতি ট্র্যাক করুন' : 'Track Your Progress'}
          </h1>
          <p className={`text-muted-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
            {language === 'bn' 
              ? 'আপনার টিকিট নম্বর দিয়ে অভিযোগের বর্তমান অবস্থা জানুন'
              : 'Enter your ticket number to check the current status of your report'
            }
          </p>
        </div>

        {/* Search Section */}
        <Card className="civic-card mb-8">
          <CardHeader>
            <CardTitle className={language === 'bn' ? 'bangla-text' : ''}>
              {language === 'bn' ? 'টিকিট নম্বর দিন' : 'Enter Ticket Number'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 space-y-2">
                <Label htmlFor="ticket" className={language === 'bn' ? 'bangla-text' : ''}>
                  {language === 'bn' ? 'টিকিট নম্বর' : 'Ticket Number'}
                </Label>
                <Input
                  id="ticket"
                  value={ticketId}
                  onChange={(e) => setTicketId(e.target.value)}
                  placeholder="NK-2024-XXXX"
                  className="w-full"
                />
              </div>
              <div className="flex items-end">
                <Button 
                  onClick={handleSearch}
                  className="trust-gradient text-primary-foreground w-full sm:w-auto"
                >
                  <Search className="h-4 w-4 mr-2" />
                  {language === 'bn' ? 'খুঁজুন' : 'Search'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Demo Button */}
        {!searchResults && (
          <div className="text-center mb-8">
            <Button 
              variant="outline" 
              onClick={() => {
                setTicketId('NK-2024-1234');
                setSearchResults(mockReport);
              }}
              className="border-dashed"
            >
              {language === 'bn' ? 'নমুনা দেখুন (NK-2024-1234)' : 'Try Demo (NK-2024-1234)'}
            </Button>
          </div>
        )}

        {/* Results */}
        {searchResults && (
          <div className="space-y-6">
            {/* Report Overview */}
            <Card className="civic-card">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className={`text-xl mb-2 ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {searchResults.title}
                    </CardTitle>
                    <p className={`text-muted-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {language === 'bn' ? 'টিকিট নম্বর:' : 'Ticket ID:'} <span className="font-mono font-medium">{searchResults.id}</span>
                    </p>
                  </div>
                  {getStatusBadge(searchResults.status)}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className={language === 'bn' ? 'bangla-text' : ''}>
                      {language === 'bn' ? 'জমা:' : 'Submitted:'} {searchResults.submittedDate}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className={language === 'bn' ? 'bangla-text' : ''}>{searchResults.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className={language === 'bn' ? 'bangla-text' : ''}>
                      {language === 'bn' ? 'আপডেট:' : 'Updated:'} {searchResults.lastUpdate}
                    </span>
                  </div>
                </div>
                <p className={`text-muted-foreground leading-relaxed ${language === 'bn' ? 'bangla-text' : ''}`}>
                  {searchResults.description}
                </p>
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card className="civic-card">
              <CardHeader>
                <CardTitle className={language === 'bn' ? 'bangla-text' : ''}>
                  {language === 'bn' ? 'অগ্রগতির ইতিহাস' : 'Progress Timeline'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {searchResults.timeline.map((item: any, index: number) => (
                    <div key={index} className="flex space-x-4">
                      <div className="flex flex-col items-center">
                        <div className={`flex h-8 w-8 items-center justify-center rounded-full ${
                          index === searchResults.timeline.length - 1 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-success text-success-foreground'
                        }`}>
                          {getTimelineIcon(item.status)}
                        </div>
                        {index < searchResults.timeline.length - 1 && (
                          <div className="h-8 w-0.5 bg-border mt-2" />
                        )}
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className={`font-medium text-foreground ${language === 'bn' ? 'bangla-text' : ''}`}>
                            {item.title}
                          </h4>
                          <span className="text-sm text-muted-foreground">{item.date}</span>
                        </div>
                        <p className={`text-sm text-muted-foreground leading-relaxed ${language === 'bn' ? 'bangla-text' : ''}`}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Feedback Section (for resolved reports) */}
            {searchResults.status === 'resolved' && (
              <Card className="civic-card">
                <CardHeader>
                  <CardTitle className={language === 'bn' ? 'bangla-text' : ''}>
                    {language === 'bn' ? 'আপনার মতামত দিন' : 'Rate This Resolution'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm font-medium ${language === 'bn' ? 'bangla-text' : ''}`}>
                      {language === 'bn' ? 'সন্তুষ্টির মাত্রা:' : 'Satisfaction Level:'}
                    </span>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-5 w-5 text-warning cursor-pointer hover:fill-current" />
                    ))}
                  </div>
                  <div className="space-y-2">
                    <Label className={language === 'bn' ? 'bangla-text' : ''}>
                      {language === 'bn' ? 'মন্তব্য (ঐচ্ছিক)' : 'Comments (Optional)'}
                    </Label>
                    <textarea 
                      className="w-full p-3 border rounded-lg resize-none"
                      rows={3}
                      placeholder={language === 'bn' 
                        ? 'সমাধান সম্পর্কে আপনার মতামত লিখুন'
                        : 'Share your thoughts about the resolution'
                      }
                    />
                  </div>
                  <Button className="success-gradient text-success-foreground">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    {language === 'bn' ? 'মতামত জমা দিন' : 'Submit Feedback'}
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackProgress;