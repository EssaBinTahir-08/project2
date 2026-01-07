import React, { useState } from "react";
import { usePrediction, useHistory } from "@/api/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";
import { Layers, ArrowUpRight, ArrowDownRight, TrendingUp, Coins } from "lucide-react";

// Mock comparison data
const comparisonData = [
  { time: "00:00", BTC: 45000, ETH: 3200, DOGE: 0.08 },
  { time: "04:00", BTC: 45200, ETH: 3180, DOGE: 0.081 },
  { time: "08:00", BTC: 44800, ETH: 3150, DOGE: 0.079 },
  { time: "12:00", BTC: 45300, ETH: 3220, DOGE: 0.082 },
  { time: "16:00", BTC: 45600, ETH: 3250, DOGE: 0.084 },
  { time: "20:00", BTC: 45400, ETH: 3240, DOGE: 0.083 },
  { time: "24:00", BTC: 45800, ETH: 3280, DOGE: 0.085 },
];

// Mock sentiment comparison data
const sentimentComparison = [
  { coin: "BTC", positive: 42, neutral: 35, negative: 23 },
  { coin: "ETH", positive: 38, neutral: 40, negative: 22 },
  { coin: "DOGE", positive: 45, neutral: 30, negative: 25 },
];

// Mock performance data
const performanceData = [
  { metric: "24h Change", BTC: 2.3, ETH: 1.8, DOGE: 5.2 },
  { metric: "7d Change", BTC: 8.1, ETH: 12.5, DOGE: -3.4 },
  { metric: "30d Change", BTC: 15.2, ETH: 22.1, DOGE: 18.7 },
  { metric: "Market Cap", BTC: 890, ETH: 380, DOGE: 12.5 },
];

const coinColors = {
  BTC: "hsl(var(--success))",
  ETH: "hsl(var(--primary))",
  DOGE: "hsl(var(--warning))",
  SOL: "#9945FF",
  DOT: "#E6007A",
  XRP: "#23292F",
  ADA: "#0033AD",
  BNB: "#F3BA2F"
};

const coinData = {
  BTC: { name: "Bitcoin", symbol: "BTC", price: 45800, predicted: 47200, change: 2.3 },
  ETH: { name: "Ethereum", symbol: "ETH", price: 3280, predicted: 3450, change: 1.8 },
  DOGE: { name: "Dogecoin", symbol: "DOGE", price: 0.085, predicted: 0.092, change: 5.2 },
  SOL: { name: "Solana", symbol: "SOL", price: 140.50, predicted: 145.20, change: 3.5 },
  DOT: { name: "Polkadot", symbol: "DOT", price: 7.20, predicted: 7.50, change: -1.2 },
  XRP: { name: "XRP", symbol: "XRP", price: 0.60, predicted: 0.62, change: 0.8 },
  ADA: { name: "Cardano", symbol: "ADA", price: 0.45, predicted: 0.47, change: 1.1 },
  BNB: { name: "Binance Coin", symbol: "BNB", price: 580.00, predicted: 590.00, change: 0.5 }
};

const Compare: React.FC = () => {
  const [coin1, setCoin1] = useState("BTC");
  const [coin2, setCoin2] = useState("ETH");

  // Fetch live data for Coin 1
  const { data: pred1 } = usePrediction(coin1);
  const { data: hist1 } = useHistory(coin1, "1h", 24);

  // Fetch live data for Coin 2
  const { data: pred2 } = usePrediction(coin2);
  const { data: hist2 } = useHistory(coin2, "1h", 24);

  const getChangeIcon = (change: number) => {
    return change >= 0 ?
      <ArrowUpRight className="w-4 h-4 text-success" /> :
      <ArrowDownRight className="w-4 h-4 text-destructive" />;
  };

  const getChangeColor = (change: number) => {
    return change >= 0 ? "text-success" : "text-destructive";
  };

  // Prepare normalized chart data
  const comparisonData = React.useMemo(() => {
    if (!hist1 || !hist2 || hist1.length === 0 || hist2.length === 0) return [];

    // Map by time matching (assuming standard 1h intervals align closely)
    // We'll trust the order generally aligns if requested with same params
    // Normalization: (Price - StartPrice) / StartPrice * 100

    // Use the shorter array length to avoid mismatch
    const length = Math.min(hist1.length, hist2.length);
    const data = [];

    const start1 = hist1[0].price;
    const start2 = hist2[0].price;

    for (let i = 0; i < length; i++) {
      data.push({
        time: hist1[i].time,
        [coin1]: ((hist1[i].price - start1) / start1) * 100, // Normalized change %
        [coin2]: ((hist2[i].price - start2) / start2) * 100
      });
    }
    return data;
  }, [hist1, hist2, coin1, coin2]);

  // Sentiment Data deriving
  const sentimentComparison = React.useMemo(() => {
    const getSentiment = (pred: any, symbol: string) => {
      if (!pred || !pred.probabilities) return { coin: symbol, positive: 33, neutral: 34, negative: 33 };

      const probs = Object.values(pred.probabilities) as number[];
      let positive = 0;
      let negative = 0;
      let neutral = 0;

      probs.forEach((p) => {
        if (p > 0.55) positive++;
        else if (p < 0.45) negative++;
        else neutral++;
      });

      const total = probs.length;
      return {
        coin: symbol,
        positive: Math.round((positive / total) * 100),
        neutral: Math.round((neutral / total) * 100),
        negative: Math.round((negative / total) * 100)
      };
    };

    return [getSentiment(pred1, coin1), getSentiment(pred2, coin2)];
  }, [pred1, pred2, coin1, coin2]);


  // Helper to render Coin Card
  const renderCoinCard = (symbol: string, pred: any) => {
    const currentPrice = pred?.current_price || 0;
    const predicted = pred?.predicted_prices?.["24h"] || 0;

    // Calculate change
    let change = 0;
    if (pred?.history && pred.history.length > 0) {
      const start = pred.history[0].price;
      change = ((currentPrice - start) / start) * 100;
    }

    return (
      <Card variant="hover">
        <CardHeader className="pb-3">
          <div className="flex items-center space-x-2">
            <Coins className="w-5 h-5" style={{ color: coinColors[symbol as keyof typeof coinColors] }} />
            <CardTitle className="text-lg font-montserrat">{symbol}</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Current Price</span>
              <div className={`text-xl font-roboto-mono font-bold flex items-center ${getChangeColor(change)}`}>
                ${currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                {getChangeIcon(change)}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Predicted (24h)</span>
              <div className="text-lg font-roboto-mono font-bold text-primary">
                ${predicted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">24h Change</span>
              <Badge className={`${change >= 0 ? 'bg-success/20 text-success border-success/30' : 'bg-destructive/20 text-destructive border-destructive/30'}`}>
                {change >= 0 ? '+' : ''}{change.toFixed(2)}%
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-montserrat font-bold mb-2">
              Crypto Comparison Tool
            </h1>
            <p className="text-muted-foreground">
              Compare multiple cryptocurrencies side by side
            </p>
          </div>
          <div className="flex space-x-4">
            <Select value={coin1} onValueChange={setCoin1}>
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
            <span className="text-muted-foreground self-center">vs</span>
            <Select value={coin2} onValueChange={setCoin2}>
              <SelectTrigger className="w-[140px] bg-background-secondary border-card-border">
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

        {/* Current Prices Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {renderCoinCard(coin1, pred1)}
          {renderCoinCard(coin2, pred2)}
        </div>

        {/* Price Comparison Chart */}
        <Card variant="hover">
          <CardHeader>
            <CardTitle className="text-lg font-montserrat flex items-center space-x-2">
              <Layers className="w-5 h-5 text-primary" />
              <span>Price Comparison Chart</span>
            </CardTitle>
            <CardDescription>
              Normalized price movements comparison (%) - 24 Hours
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} unit="%" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      boxShadow: "var(--shadow-card)",
                    }}
                    formatter={(value: number) => [`${value.toFixed(2)}%`, "Change"]}
                  />
                  <Line
                    type="monotone"
                    dataKey={coin1}
                    stroke={coinColors[coin1 as keyof typeof coinColors] || "#FFFFFF"}
                    strokeWidth={3}
                    dot={false}
                    name={coin1}
                  />
                  <Line
                    type="monotone"
                    dataKey={coin2}
                    stroke={coinColors[coin2 as keyof typeof coinColors] || "#CCCCCC"}
                    strokeWidth={3}
                    dot={false}
                    name={coin2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Sentiment Comparison */}
        <Card variant="hover">
          <CardHeader>
            <CardTitle className="text-lg font-montserrat flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span>Sentiment Comparison</span>
            </CardTitle>
            <CardDescription>
              Confidence Based Analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sentimentComparison}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="coin" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      boxShadow: "var(--shadow-card)",
                    }}
                    formatter={(value: number) => [`${value}%`]}
                  />
                  <Bar
                    dataKey="positive"
                    fill="hsl(var(--success))"
                    radius={[4, 4, 0, 0]}
                    name="Positive %"
                  />
                  <Bar
                    dataKey="negative"
                    fill="hsl(var(--destructive))"
                    radius={[4, 4, 0, 0]}
                    name="Negative %"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Compare;