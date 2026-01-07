import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";
import { MessageSquare, TrendingUp, Hash, Twitter } from "lucide-react";

// Mock sentiment data
const sentimentData = [
  { name: 'Positive', value: 42, color: 'hsl(var(--success))' },
  { name: 'Neutral', value: 35, color: 'hsl(var(--primary))' },
  { name: 'Negative', value: 23, color: 'hsl(var(--destructive))' }
];

// Mock sentiment timeline data
const timelineData = [
  { time: "00:00", positive: 45, neutral: 35, negative: 20, price: 45000 },
  { time: "04:00", positive: 38, neutral: 42, negative: 20, price: 45200 },
  { time: "08:00", positive: 35, neutral: 40, negative: 25, price: 44800 },
  { time: "12:00", positive: 48, neutral: 32, negative: 20, price: 45300 },
  { time: "16:00", positive: 52, neutral: 28, negative: 20, price: 45600 },
  { time: "20:00", positive: 42, neutral: 35, negative: 23, price: 45400 },
];

// Mock trending terms
const trendingTerms = [
  { term: "#Bitcoin", count: 12450, sentiment: "positive" },
  { term: "#BTC", count: 8930, sentiment: "positive" },
  { term: "#Hodl", count: 5670, sentiment: "positive" },
  { term: "#Crypto", count: 4320, sentiment: "neutral" },
  { term: "#Sell", count: 2890, sentiment: "negative" },
  { term: "#Bearish", count: 1560, sentiment: "negative" },
];

// Mock tweets
const tweets = [
  {
    id: 1,
    username: "@CryptoExpert",
    avatar: "/api/placeholder/32/32",
    text: "Bitcoin's technical indicators are showing strong bullish momentum. Could see $50k soon! 🚀",
    timestamp: "2h ago",
    sentiment: "positive"
  },
  {
    id: 2,
    username: "@BlockchainNews",
    avatar: "/api/placeholder/32/32",
    text: "Major institutional adoption of Bitcoin continues. Traditional finance is embracing crypto.",
    timestamp: "3h ago",
    sentiment: "positive"
  },
  {
    id: 3,
    username: "@MarketAnalyst",
    avatar: "/api/placeholder/32/32",
    text: "Market volatility remains high. Proceed with caution in current conditions.",
    timestamp: "4h ago",
    sentiment: "neutral"
  },
  {
    id: 4,
    username: "@TradingGuru",
    avatar: "/api/placeholder/32/32",
    text: "Seeing some concerning patterns in the daily charts. Might be time to take profits.",
    timestamp: "5h ago",
    sentiment: "negative"
  }
];

const getSentimentBadge = (sentiment: string) => {
  switch (sentiment) {
    case 'positive':
      return <Badge className="bg-success/20 text-success border-success/30">✅ Positive</Badge>;
    case 'negative':
      return <Badge className="bg-destructive/20 text-destructive border-destructive/30">❌ Negative</Badge>;
    default:
      return <Badge className="bg-primary/20 text-primary border-primary/30">⚠️ Neutral</Badge>;
  }
};

const Sentiment: React.FC = () => {
  const [timeRange, setTimeRange] = useState("24h");
  const [selectedCoin, setSelectedCoin] = useState("BTC");

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-montserrat font-bold mb-2">
              Market Sentiment Analysis
            </h1>
            <p className="text-muted-foreground">
              Real-time Twitter sentiment insights and social media trends
            </p>
          </div>
          <div className="flex space-x-4">
            <Select value={selectedCoin} onValueChange={setSelectedCoin}>
              <SelectTrigger className="w-[140px] bg-background-secondary border-card-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="BTC">Bitcoin (BTC)</SelectItem>
                <SelectItem value="ETH">Ethereum (ETH)</SelectItem>
                <SelectItem value="DOGE">Dogecoin (DOGE)</SelectItem>
                <SelectItem value="SOL">Solana (SOL)</SelectItem>
                <SelectItem value="DOT">DOT</SelectItem>
                <SelectItem value="XRP">XRP</SelectItem>
                <SelectItem value="ADA">ADA Cardano</SelectItem>
                <SelectItem value="BNB">Binance Coin (BNB)</SelectItem>
              </SelectContent>
            </Select>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[100px] bg-background-secondary border-card-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1h">1h</SelectItem>
                <SelectItem value="24h">24h</SelectItem>
                <SelectItem value="7d">7d</SelectItem>
                <SelectItem value="30d">30d</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Top Row - Sentiment Overview and Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sentiment Overview */}
          <Card variant="hover">
            <CardHeader>
              <CardTitle className="text-lg font-montserrat flex items-center space-x-2">
                <MessageSquare className="w-5 h-5 text-primary" />
                <span>Current Sentiment</span>
              </CardTitle>
              <CardDescription>
                Overall market sentiment breakdown
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center mb-4">
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-2xl font-bold text-success">42%</div>
                    <div className="text-sm text-muted-foreground">Positive</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">35%</div>
                    <div className="text-sm text-muted-foreground">Neutral</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-destructive">23%</div>
                    <div className="text-sm text-muted-foreground">Negative</div>
                  </div>
                </div>
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sentimentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      dataKey="value"
                    >
                      {sentimentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                        boxShadow: "var(--shadow-card)",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Sentiment Timeline */}
          <Card variant="hover">
            <CardHeader>
              <CardTitle className="text-lg font-montserrat flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <span>Sentiment vs Price</span>
              </CardTitle>
              <CardDescription>
                Sentiment correlation with price movement
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={timelineData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                        boxShadow: "var(--shadow-card)",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="positive"
                      stroke="hsl(var(--success))"
                      strokeWidth={2}
                      dot={false}
                      name="Positive %"
                    />
                    <Line
                      type="monotone"
                      dataKey="negative"
                      stroke="hsl(var(--destructive))"
                      strokeWidth={2}
                      dot={false}
                      name="Negative %"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Row - Trending Terms and Tweets */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Trending Terms */}
          <Card variant="hover">
            <CardHeader>
              <CardTitle className="text-lg font-montserrat flex items-center space-x-2">
                <Hash className="w-5 h-5 text-primary" />
                <span>Trending Terms</span>
              </CardTitle>
              <CardDescription>
                Most mentioned crypto-related hashtags and terms
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {trendingTerms.map((term, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-background-secondary rounded-lg">
                    <div className="flex items-center space-x-3">
                      <span className="font-roboto-mono font-bold text-primary">{term.term}</span>
                      <span className="text-sm text-muted-foreground">{term.count.toLocaleString()} mentions</span>
                    </div>
                    {getSentimentBadge(term.sentiment)}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Tweets */}
          <Card variant="hover">
            <CardHeader>
              <CardTitle className="text-lg font-montserrat flex items-center space-x-2">
                <Twitter className="w-5 h-5 text-primary" />
                <span>Sentiment Tweets</span>
              </CardTitle>
              <CardDescription>
                Recent tweets affecting market sentiment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-80 overflow-y-auto">
                {tweets.map((tweet) => (
                  <div key={tweet.id} className="flex space-x-3 p-3 bg-background-secondary rounded-lg hover:bg-background-secondary/80 transition-colors">
                    <Avatar className="w-8 h-8 shrink-0">
                      <AvatarImage src={tweet.avatar} alt={tweet.username} />
                      <AvatarFallback>{tweet.username.slice(1, 3).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-primary">{tweet.username}</span>
                        <div className="flex items-center space-x-2">
                          {getSentimentBadge(tweet.sentiment)}
                          <span className="text-xs text-muted-foreground">{tweet.timestamp}</span>
                        </div>
                      </div>
                      <p className="text-sm text-foreground">{tweet.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Sentiment;