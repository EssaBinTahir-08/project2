import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import PriceChart from "@/components/dashboard/PriceChart";
import SentimentChart from "@/components/dashboard/SentimentChart";
import TweetsFeed from "@/components/dashboard/TweetsFeed";
import Predictions from "./Predictions";
import Sentiment from "./Sentiment";
import Compare from "./Compare";
import Settings from "./Settings";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from "recharts";
import { TrendingUp, Layers, ArrowUpRight } from "lucide-react";
import { usePrediction } from "@/api/client";

// Mock comparison data (keeping this mock for now)
const comparisonData = [
  { time: "00:00", BTC: 45000, ETH: 3200 },
  { time: "04:00", BTC: 45200, ETH: 3180 },
  { time: "08:00", BTC: 44800, ETH: 3150 },
  { time: "12:00", BTC: 45300, ETH: 3220 },
  { time: "16:00", BTC: 45600, ETH: 3250 },
  { time: "20:00", BTC: 45400, ETH: 3240 },
  { time: "24:00", BTC: 45800, ETH: 3280 },
];

const Dashboard: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedComparison, setSelectedComparison] = useState({ coin1: "BTC", coin2: "ETH" });
  const location = useLocation();

  const { data: predictionDataRaw, isLoading, error } = usePrediction("ETH");

  // Transform prediction data for chart
  const predictionData = React.useMemo(() => {
    // Robust check for data readiness and structure
    if (!predictionDataRaw ||
      !predictionDataRaw.predicted_prices ||
      !predictionDataRaw.probabilities) {
      return [];
    }

    const current = predictionDataRaw.current_price || 0;
    const preds = predictionDataRaw.predicted_prices;
    const probs = predictionDataRaw.probabilities;

    const p1 = preds["1h"] || current;
    const p4 = preds["6h"] || current; // approximate 4h slot with 6h for now
    const p12 = preds["12h"] || current;
    const p24 = preds["24h"] || current;

    return [
      { time: "Now", actual: current, predicted: current, confidence: 100 },
      { time: "+1h", actual: null, predicted: p1, confidence: (probs["1h"] || 0) * 100 },
      { time: "+6h", actual: null, predicted: p4, confidence: (probs["6h"] || 0) * 100 },
      { time: "+12h", actual: null, predicted: p12, confidence: (probs["12h"] || 0) * 100 },
      { time: "+24h", actual: null, predicted: p24, confidence: (probs["24h"] || 0) * 100 },
    ];
  }, [predictionDataRaw]);

  // Determine which page to render based on route
  const renderContent = () => {
    switch (location.pathname) {
      case "/dashboard/predictions":
        return <Predictions />;
      case "/dashboard/sentiment":
        return <Sentiment />;
      case "/dashboard/compare":
        return <Compare />;
      case "/dashboard/settings":
        return <Settings />;
      default:
        return renderOverview();
    }
  };

  // The original dashboard overview content
  const renderOverview = () => (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-montserrat font-bold mb-2">
          Welcome back, <span className="text-neon-primary">Demo User</span>
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening with your crypto predictions today.
        </p>
      </div>

      {/* Top Row - Price Chart & Sentiment */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <PriceChart />
        <SentimentChart />
      </div>

      {/* Middle Row - Prediction Chart */}
      <Card variant="hover">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl font-montserrat flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <span>AI Price Predictions (ETH)</span>
              </CardTitle>
              <CardDescription>
                Future price forecasts with confidence intervals
              </CardDescription>
            </div>
            <Badge variant="secondary" className="bg-success/20 text-success border-success/30">
              Live Confidence
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={predictionData}>
                <defs>
                  <linearGradient id="confidenceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  domain={['dataMin - 200', 'dataMax + 200']}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    boxShadow: "var(--shadow-card)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="predicted"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  fill="url(#confidenceGradient)"
                  fillOpacity={0.6}
                  filter="drop-shadow(0 0 8px hsl(var(--primary) / 0.4))"
                />
                <Line
                  type="monotone"
                  dataKey="actual"
                  stroke="hsl(var(--foreground))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--foreground))", r: 4 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Bottom Row - Tweets & Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TweetsFeed />

        {/* Comparison Tool */}
        <Card variant="hover">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Layers className="w-5 h-5 text-primary" />
                <CardTitle className="text-lg font-montserrat">Comparison Tool</CardTitle>
              </div>
            </div>

            <div className="flex space-x-4 mt-4">
              <div className="flex-1">
                <Select value={selectedComparison.coin1} onValueChange={(value) =>
                  setSelectedComparison(prev => ({ ...prev, coin1: value }))}>
                  <SelectTrigger className="bg-background-secondary border-card-border">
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
              </div>
              <div className="flex-1">
                <Select value={selectedComparison.coin2} onValueChange={(value) =>
                  setSelectedComparison(prev => ({ ...prev, coin2: value }))}>
                  <SelectTrigger className="bg-background-secondary border-card-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ETH">Ethereum (ETH)</SelectItem>
                    <SelectItem value="BTC">Bitcoin (BTC)</SelectItem>
                    <SelectItem value="DOGE">Dogecoin (DOGE)</SelectItem>
                    <SelectItem value="SOL">Solana (SOL)</SelectItem>
                    <SelectItem value="DOT">DOT</SelectItem>
                    <SelectItem value="XRP">XRP</SelectItem>
                    <SelectItem value="ADA">ADA Cardano</SelectItem>
                    <SelectItem value="BNB">Binance Coin (BNB)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            {/* Prediction Metrics */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-4 bg-background-secondary rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">BTC Predicted</div>
                <div className="text-xl font-roboto-mono font-bold text-neon-success flex items-center justify-center">
                  $47,200
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </div>
              </div>
              <div className="text-center p-4 bg-background-secondary rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">ETH Predicted</div>
                <div className="text-xl font-roboto-mono font-bold text-neon-success flex items-center justify-center">
                  $3,350
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </div>

            {/* Comparison Chart */}
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={comparisonData}>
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
                    dataKey="BTC"
                    stroke="hsl(var(--success))"
                    strokeWidth={2}
                    dot={false}
                    name="Bitcoin"
                  />
                  <Line
                    type="monotone"
                    dataKey="ETH"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={false}
                    name="Ethereum"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="h-screen flex bg-background">
      {/* Sidebar */}
      <Sidebar
        isCollapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />

        <main className="flex-1 overflow-y-auto p-6 grid-bg">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;