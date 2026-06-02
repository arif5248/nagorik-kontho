import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  Eye,
  EyeOff,
  Shield,
  Camera,
} from "lucide-react";

type District = {
  id: number | string;
  name: string;
  bn_name?: string;
};

type Upazila = {
  id: number | string;
  name: string;
  bn_name?: string;
};

const ReportIssue = () => {
  const { language, t } = useLanguage();
  const { toast } = useToast();

  const [selectedCategory, setSelectedCategory] = useState("");
  const [visibility, setVisibility] = useState("public");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [phone, setPhone] = useState("");
const [email, setEmail] = useState("");
const [location, setLocation] = useState("");

const [image, setImage] = useState<File | null>(null);
const [file, setFile] = useState<File | null>(null);
const [audio, setAudio] = useState<File | null>(null);

  const [districts, setDistricts] = useState<District[]>([]);
  const [upazilas, setUpazilas] = useState<Upazila[]>([]);

  const [selectedDistrictName, setSelectedDistrictName] = useState("");
  const [selectedDistrictId, setSelectedDistrictId] = useState("");
  const [selectedUpazilaName, setSelectedUpazilaName] = useState("");
  const [postOffice, setPostOffice] = useState("");
  const [area, setArea] = useState("");

  useEffect(() => {
    fetch("https://bdapi.vercel.app/api/v.1/district")
      .then((res) => res.json())
      .then((data) => setDistricts(data.data || []))
      .catch(() => setDistricts([]));
  }, []);

  useEffect(() => {
  if (!selectedDistrictId) {
    setUpazilas([]);
    return;
  }

  fetch(`https://bdapi.vercel.app/api/v.1/upazilla/${selectedDistrictId}`)
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      setUpazilas(data.data || []);
    })
    .catch((error) => {
      console.log(error);
      setUpazilas([]);
    });
}, [selectedDistrictId]);

  const handleDistrictChange = (value: string) => {
    setSelectedDistrictName(value);

    const search = value.toLowerCase().trim();

    const found = districts.find((district) => {
      const name = district.name?.toLowerCase() || "";
      const bnName = district.bn_name || "";

      return (
        name === search ||
        bnName === value ||
        (name.includes("chattogram") &&
          (search === "chittagong" || search === "chitagong" || search === "chittagong district"))
      );
    });

    if (found) {
      setSelectedDistrictId(String(found.id));
      setSelectedDistrictName(found.name);
      setSelectedUpazilaName("");
    } else {
      setSelectedDistrictId("");
      setSelectedUpazilaName("");
    }
  };

  const handleUpazilaChange = (value: string) => {
    setSelectedUpazilaName(value);
  };

  const categories = [
    {
      id: "corruption",
      label: t.categories.corruption,
      icon: AlertTriangle,
      color: "text-danger",
      bgColor: "bg-danger/10 border-danger/20",
    },
    {
      id: "health",
      label: t.categories.health,
      icon: Heart,
      color: "text-success",
      bgColor: "bg-success/10 border-success/20",
    },
    {
      id: "waste",
      label: t.categories.waste,
      icon: Trash2,
      color: "text-warning",
      bgColor: "bg-warning/10 border-warning/20",
    },
    {
      id: "roads",
      label: t.categories.roads,
      icon: Car,
      color: "text-primary",
      bgColor: "bg-primary/10 border-primary/20",
    },
    {
      id: "justice",
      label: t.categories.justice,
      icon: Scale,
      color: "text-foreground",
      bgColor: "bg-muted border-border",
    },
    {
      id: "other",
      label: t.categories.other,
      icon: MoreHorizontal,
      color: "text-muted-foreground",
      bgColor: "bg-muted/50 border-border",
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (
    !selectedCategory ||
    !title ||
    !description ||
    !selectedDistrictName ||
    !selectedUpazilaName ||
    !postOffice ||
    !area ||
    !email
  ) {
    toast({
      title: "Missing Information",
      description: "Please fill all required fields",
    });
    return;
  }

  if (!image && !file && !audio) {
    toast({
      title: "Evidence Required",
      description: "Please upload at least one evidence file",
    });
    return;
  }

  try {
    setIsSubmitting(true);

    const formData = new FormData();

    formData.append("problemType", selectedCategory);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("location", location);
    formData.append("district", selectedDistrictName);
    formData.append("upazila", selectedUpazilaName);
    formData.append("postalCode", postOffice);
    formData.append("area", area);
    formData.append("privacy", visibility);
    formData.append("phone", phone);
    formData.append("email", email);

    if (image) formData.append("image", image);
    if (file) formData.append("file", file);
    if (audio) formData.append("audio", audio);

    const response = await fetch(
      "https://nagorik-kontho-server.vercel.app/api/v1/complaint/new",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();

    if (data.success) {

  setTitle("");
  setDescription("");
  setPhone("");
  setEmail("");
  setLocation("");
  setArea("");
  setPostOffice("");
  setSelectedDistrictName("");
  setSelectedDistrictId("");
  setSelectedUpazilaName("");
  setSelectedCategory("");

  setImage(null);
  setFile(null);
  setAudio(null);

  toast({
    title: "Complaint Submitted",
    description: `Ticket Number: ${data.ticketNumber}`,
  });
} else {
      toast({
        title: "Submission Failed",
        description: data.message,
      });
    }
  } catch (error) {
    console.error(error);

    toast({
      title: "Server Error",
      description: "Please try again later",
    });
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background py-8">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <Shield className="h-8 w-8" />
          </div>

          <h1 className={`text-3xl font-bold text-foreground mb-2 ${language === "bn" ? "bangla-text" : ""}`}>
            {language === "bn" ? "নিরাপদে অভিযোগ করুন" : "Submit Your Report"}
          </h1>

          <p className={`text-muted-foreground ${language === "bn" ? "bangla-text" : ""}`}>
            {language === "bn"
              ? "আপনার গোপনীয়তা সুরক্ষিত রেখে দুর্নীতি ও সেবার সমস্যা রিপোর্ট করুন"
              : "Report corruption and service issues while protecting your privacy"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <Card className="civic-card">
            <CardHeader>
              <CardTitle className={language === "bn" ? "bangla-text" : ""}>
                {language === "bn" ? "সমস্যার ধরণ নির্বাচন করুন" : "Select Issue Category"}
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
                        : "bg-background border-border hover:border-border/50"
                    }`}
                  >
                    <category.icon className={`h-6 w-6 mx-auto mb-2 ${category.color}`} />
                    <span className={`block text-sm font-medium ${language === "bn" ? "bangla-text" : ""}`}>
                      {category.label}
                    </span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="civic-card">
            <CardHeader>
              <CardTitle className={language === "bn" ? "bangla-text" : ""}>
                {language === "bn" ? "অভিযোগের বিস্তারিত" : "Report Details"}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title" className={language === "bn" ? "bangla-text" : ""}>
                  {language === "bn" ? "শিরোনাম" : "Title"}
                </Label>
               <Input
  id="title"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
  placeholder={
    language === "bn"
      ? "সংক্ষেপে সমস্যাটি লিখুন"
      : "Brief summary of the issue"
  }
/>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className={language === "bn" ? "bangla-text" : ""}>
                  {language === "bn" ? "বিস্তারিত বিবরণ" : "Detailed Description"}
                </Label>
               <Textarea
  id="description"
  rows={5}
  value={description}
  onChange={(e) => setDescription(e.target.value)}
  placeholder={
    language === "bn"
      ? "যতটা সম্ভব বিস্তারিত লিখুন"
      : "Provide as much detail as possible"
  }
/>
              </div>

              {/* Location */}
              <div className="space-y-3">
                <Label htmlFor="location" className={language === "bn" ? "bangla-text" : ""}>
                  {language === "bn" ? "স্থান" : "Location"}
                </Label>

                <Input
  id="location"
  value={location}
  onChange={(e) => setLocation(e.target.value)}
  placeholder={
    language === "bn"
      ? "পূর্ণ ঠিকানা লিখুন"
      : "Enter full address"
  }
  className="h-12 rounded-2xl"
/>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <Input
                      list="district-list"
                      placeholder={language === "bn" ? "জেলা খুঁজুন/নির্বাচন করুন" : "Search/Select District"}
                      value={selectedDistrictName}
                      onChange={(e) => handleDistrictChange(e.target.value)}
                      className="h-12 rounded-2xl"
                    />
                    <datalist id="district-list">
                      {districts.map((district) => (
                        <option key={district.id} value={district.name}>
                          {district.bn_name}
                        </option>
                      ))}
                      <option value="Chittagong" />
                      <option value="Chitagong" />
                    </datalist>
                  </div>

                  <div>
  <Input
    list="upazila-list"
    placeholder="Search/Select Upazila"
    value={selectedUpazilaName}
    onChange={(e) => setSelectedUpazilaName(e.target.value)}
    disabled={!selectedDistrictId}
    className="h-12 rounded-2xl"
  />

  <datalist id="upazila-list">
    {upazilas.map((upazila: any) => (
      <option
        key={upazila.id}
        value={upazila.name}
      />
    ))}
  </datalist>
</div>
                  <Input
                    placeholder={language === "bn" ? "পোস্টাল কোড" : "Postal Code"}
                    value={postOffice}
                    onChange={(e) => setPostOffice(e.target.value)}
                    className="h-12 rounded-2xl"
                  />

                  <Input
                    placeholder={language === "bn" ? "এলাকা লিখুন" : "Enter Area"}
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="h-12 rounded-2xl"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label className={language === "bn" ? "bangla-text" : ""}>
                  {language === "bn" ? "প্রমাণ সংযুক্ত করুন (ঐচ্ছিক)" : "Attach Evidence (Optional)"}
                </Label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Button type="button" variant="outline" className="flex flex-col h-20 space-y-2">
                    <Camera className="h-5 w-5" />
                    <span className="text-xs">{language === "bn" ? "ছবি" : "Photo"}</span>
                  </Button>

                  <Button type="button" variant="outline" className="flex flex-col h-20 space-y-2">
                    <Upload className="h-5 w-5" />
                    <span className="text-xs">{language === "bn" ? "ফাইল" : "Document"}</span>
                  </Button>

                  <Button type="button" variant="outline" className="flex flex-col h-20 space-y-2">
                    <Mic className="h-5 w-5" />
                    <span className="text-xs">{language === "bn" ? "অডিও" : "Audio"}</span>
                  </Button>
                </div>
                <div className="space-y-3 mt-4">
  <Input
    type="file"
    accept="image/*"
    onChange={(e) => setImage(e.target.files?.[0] || null)}
  />

  <Input
    type="file"
    accept=".pdf,.doc,.docx"
    onChange={(e) => setFile(e.target.files?.[0] || null)}
  />

  <Input
    type="file"
    accept="audio/*"
    onChange={(e) => setAudio(e.target.files?.[0] || null)}
  />
</div>
              </div>
            </CardContent>
          </Card>

          <Card className="civic-card">
            <CardHeader>
              <CardTitle className={language === "bn" ? "bangla-text" : ""}>
                {language === "bn" ? "গোপনীয়তা সেটিংস" : "Privacy Settings"}
              </CardTitle>
            </CardHeader>

            <CardContent>
              <RadioGroup value={visibility} onValueChange={setVisibility} className="space-y-4">
                <div className="flex items-center space-x-3 p-4 border rounded-lg">
                  <RadioGroupItem value="public" id="public" />
                  <div className="flex items-center space-x-2">
                    <Eye className="h-4 w-4 text-primary" />
                    <div>
                      <Label htmlFor="public" className={`font-medium ${language === "bn" ? "bangla-text" : ""}`}>
                        {language === "bn" ? "সর্বজনীন" : "Public"}
                      </Label>
                      <p className={`text-sm text-muted-foreground ${language === "bn" ? "bangla-text" : ""}`}>
                        {language === "bn"
                          ? "সবাই দেখতে পাবে (পরিচয় গোপন থাকবে)"
                          : "Visible to everyone (identity remains anonymous)"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 border rounded-lg">
                  <RadioGroupItem value="private" id="private" />
                  <div className="flex items-center space-x-2">
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <Label htmlFor="private" className={`font-medium ${language === "bn" ? "bangla-text" : ""}`}>
                        {language === "bn" ? "ব্যক্তিগত" : "Private"}
                      </Label>
                      <p className={`text-sm text-muted-foreground ${language === "bn" ? "bangla-text" : ""}`}>
                        {language === "bn"
                          ? "শুধুমাত্র সংশ্লিষ্ট কর্তৃপক্ষ দেখবে"
                          : "Only visible to relevant authorities"}
                      </p>
                    </div>
                  </div>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          <Card className="civic-card">
            <CardHeader>
              <CardTitle className={language === "bn" ? "bangla-text" : ""}>
                {language === "bn" ? "যোগাযোগের তথ্য (ঐচ্ছিক)" : "Contact Information (Optional)"}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone" className={language === "bn" ? "bangla-text" : ""}>
                  {language === "bn" ? "ফোন নম্বর" : "Phone Number"}
                </Label>
                <Input
                
  id="phone"
  type="tel"
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
  placeholder={language === "bn" ? "+৮৮০ ১৭XX XXX XXX" : "+880 17XX XXX XXX"}
/>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className={language === "bn" ? "bangla-text" : ""}>
                  {language === "bn" ? "ইমেইল *" : "Email *"}
                </Label>
               <Input
  id="email"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  placeholder="your@email.com"
/>
              </div>

              <p className={`text-sm text-muted-foreground ${language === "bn" ? "bangla-text" : ""}`}>
                {language === "bn"
  ? "যোগাযোগের তথ্য"
  : "Contact Information"}
              </p>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting || !selectedCategory}
              className="trust-gradient text-primary-foreground font-semibold px-8 py-4 text-lg hover:opacity-90 disabled:opacity-50"
            >
              {isSubmitting
                ? language === "bn"
                  ? "জমা দেওয়া হচ্ছে..."
                  : "Submitting..."
                : language === "bn"
                  ? "অভিযোগ জমা দিন"
                  : "Submit Report"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportIssue;
