import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Shield,
  Moon,
  Sun,
  LogOut,
  Upload,
  Smartphone
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Settings: React.FC = () => {
  const { toast } = useToast();
  // State for profile settings with localStorage initialization
  const [fullName, setFullName] = useState(() => localStorage.getItem("user_fullName") || "Demo User");
  const [email, setEmail] = useState(() => localStorage.getItem("user_email") || "demo@cryptopred.com");
  const [avatarUrl, setAvatarUrl] = useState(() => localStorage.getItem("user_avatar") || "/api/placeholder/80/80");

  // Initialize from storage or default to TRUE (Dark Mode)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : true;
  });

  // Apply theme class to document
  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const [notifications, setNotifications] = useState(true);
  const [priceAlerts, setPriceAlerts] = useState(true);
  const [sentimentAlerts, setSentimentAlerts] = useState(false);
  const [twoFA, setTwoFA] = useState(false);
  const [defaultPage, setDefaultPage] = useState("overview");
  const [refreshRate, setRefreshRate] = useState("10s");

  const handleSaveProfile = () => {
    // Save to localStorage
    localStorage.setItem("user_fullName", fullName);
    localStorage.setItem("user_email", email);

    toast({
      title: "Profile Updated",
      description: "Your profile information has been saved successfully.",
    });
  };

  const handleUploadPhoto = () => {
    // Create file input
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        if (file.size > 2 * 1024 * 1024) {
          toast({
            title: "File too large",
            description: "Please select an image smaller than 2MB.",
            variant: "destructive",
          });
          return;
        }

        // Read file as Data URL
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64 = reader.result as string;
          setAvatarUrl(base64);
          localStorage.setItem("user_avatar", base64);

          toast({
            title: "Photo uploaded",
            description: "Your profile photo has been updated successfully.",
          });
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const handleLogoutAll = () => {
    toast({
      title: "Sessions Terminated",
      description: "You have been logged out of all devices.",
      variant: "destructive",
    });
  };

  const handleEnableTwoFA = () => {
    setTwoFA(!twoFA);
    toast({
      title: twoFA ? "2FA Disabled" : "2FA Enabled",
      description: twoFA ? "Two-factor authentication has been disabled." : "Two-factor authentication has been enabled.",
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-montserrat font-bold mb-2">
            Account & Preferences
          </h1>
          <p className="text-muted-foreground">
            Manage your account settings and application preferences
          </p>
        </div>

        {/* Profile Settings */}
        <Card variant="hover">
          <CardHeader>
            <CardTitle className="text-lg font-montserrat flex items-center space-x-2">
              <User className="w-5 h-5 text-primary" />
              <span>Profile Settings</span>
            </CardTitle>
            <CardDescription>
              Update your personal information and profile picture
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Profile Picture */}
            <div className="flex items-center space-x-4">
              <Avatar className="w-20 h-20">
                <AvatarImage src={avatarUrl} alt="Profile" className="object-cover" />
                <AvatarFallback className="text-lg font-semibold bg-gradient-primary text-primary-foreground">
                  {fullName.substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center space-x-2"
                  onClick={handleUploadPhoto}
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload Photo</span>
                </Button>
                <p className="text-xs text-muted-foreground">
                  JPG, PNG up to 2MB
                </p>
              </div>
            </div>

            <Separator />

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="bg-background-secondary border-card-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-background-secondary border-card-border"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input
                id="currentPassword"
                type="password"
                placeholder="Enter current password"
                className="bg-background-secondary border-card-border"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input
                  id="newPassword"
                  type="password"
                  placeholder="Enter new password"
                  className="bg-background-secondary border-card-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm new password"
                  className="bg-background-secondary border-card-border"
                />
              </div>
            </div>

            <Button onClick={handleSaveProfile} className="w-full md:w-auto">
              Save Profile Changes
            </Button>
          </CardContent>
        </Card>

        {/* App Preferences */}
        <Card variant="hover">
          <CardHeader>
            <CardTitle className="text-lg font-montserrat flex items-center space-x-2">
              <SettingsIcon className="w-5 h-5 text-primary" />
              <span>App Preferences</span>
            </CardTitle>
            <CardDescription>
              Customize your application experience
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Theme Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {darkMode ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-primary" />}
                <div>
                  <div className="font-medium">Dark Mode</div>
                  <div className="text-sm text-muted-foreground">
                    Switch between light and dark themes
                  </div>
                </div>
              </div>
              <Switch
                checked={darkMode}
                onCheckedChange={setDarkMode}
              />
            </div>

            <Separator />

            {/* Default Landing Page */}
            <div className="space-y-3">
              <Label>Default Landing Page</Label>
              <Select value={defaultPage} onValueChange={setDefaultPage}>
                <SelectTrigger className="bg-background-secondary border-card-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="overview">Overview Dashboard</SelectItem>
                  <SelectItem value="predictions">Predictions</SelectItem>
                  <SelectItem value="sentiment">Sentiment Analysis</SelectItem>
                  <SelectItem value="compare">Compare Tool</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Data Refresh Rate */}
            <div className="space-y-3">
              <Label>Data Refresh Rate</Label>
              <Select value={refreshRate} onValueChange={setRefreshRate}>
                <SelectTrigger className="bg-background-secondary border-card-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5s">Every 5 seconds</SelectItem>
                  <SelectItem value="10s">Every 10 seconds</SelectItem>
                  <SelectItem value="30s">Every 30 seconds</SelectItem>
                  <SelectItem value="60s">Every minute</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Higher frequency may impact performance
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card variant="hover">
          <CardHeader>
            <CardTitle className="text-lg font-montserrat flex items-center space-x-2">
              <Bell className="w-5 h-5 text-primary" />
              <span>Notifications</span>
            </CardTitle>
            <CardDescription>
              Configure alert preferences and notification types
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* General Notifications */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Enable Notifications</div>
                <div className="text-sm text-muted-foreground">
                  Receive general app notifications
                </div>
              </div>
              <Switch
                checked={notifications}
                onCheckedChange={setNotifications}
              />
            </div>

            <Separator />

            {/* Price Alerts */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Price Alerts</div>
                <div className="text-sm text-muted-foreground">
                  Get notified about significant price movements
                </div>
              </div>
              <Switch
                checked={priceAlerts}
                onCheckedChange={setPriceAlerts}
                disabled={!notifications}
              />
            </div>

            {/* Sentiment Alerts */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Sentiment Spike Alerts</div>
                <div className="text-sm text-muted-foreground">
                  Alerts for sudden sentiment changes
                </div>
              </div>
              <Switch
                checked={sentimentAlerts}
                onCheckedChange={setSentimentAlerts}
                disabled={!notifications}
              />
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card variant="hover">
          <CardHeader>
            <CardTitle className="text-lg font-montserrat flex items-center space-x-2">
              <Shield className="w-5 h-5 text-primary" />
              <span>Security</span>
            </CardTitle>
            <CardDescription>
              Manage your account security and authentication
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Two-Factor Authentication */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Smartphone className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-medium flex items-center space-x-2">
                    <span>Two-Factor Authentication</span>
                    {twoFA && <Badge className="bg-success/20 text-success border-success/30">Enabled</Badge>}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Add an extra layer of security to your account
                  </div>
                </div>
              </div>
              <Button
                variant={twoFA ? "destructive" : "default"}
                size="sm"
                onClick={handleEnableTwoFA}
              >
                {twoFA ? "Disable" : "Enable"} 2FA
              </Button>
            </div>

            <Separator />

            {/* Logout All Sessions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <LogOut className="w-5 h-5 text-destructive" />
                <div>
                  <div className="font-medium">Active Sessions</div>
                  <div className="text-sm text-muted-foreground">
                    Sign out of all devices and browsers
                  </div>
                </div>
              </div>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleLogoutAll}
              >
                Logout All Sessions
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Settings;