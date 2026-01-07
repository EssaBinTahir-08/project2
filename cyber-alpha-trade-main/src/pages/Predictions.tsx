import React, { useState } from "react";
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
  Area,
  AreaChart,
  BarChart,
  Bar
} from "recharts";
import { TrendingUp, ArrowUpRight, ArrowDownRight, Target, TrendingDown } from "lucide-react";
import { usePrediction, useAccuracy } from "@/api/client";

// Mock accuracy data (keeping this mock for now as API doesn't provide historical accuracy yet)

const Predictions: React.FC = () => {
  const [timeRange, setTimeRange] = useState("24h");
  const [selectedCoin, setSelectedCoin] = useState("ETH"); // Default to ETH as it's the only one hooked up

  const { data, isLoading, error } = usePrediction(selectedCoin);
  const { data: accuracyRaw } = useAccuracy(selectedCoin);

  const accuracyData = React.useMemo(() => {
    if (!accuracyRaw) return [
      { period: "1h", accuracy: 0, predictions: 0 },
      { period: "6h", accuracy: 0, predictions: 0 },
      { period: "12h", accuracy: 0, predictions: 0 },
      { period: "24h", accuracy: 0, predictions: 0 },
    ];
    return [
      { period: "1h", accuracy: parseFloat(accuracyRaw["1h"] || 0).toFixed(1), predictions: 120 }, // Mock predictions count
      { period: "6h", accuracy: parseFloat(accuracyRaw["6h"] || 0).toFixed(1), predictions: 40 },
      { period: "12h", accuracy: parseFloat(accuracyRaw["12h"] || 0).toFixed(1), predictions: 20 },
      { period: "24h", accuracy: parseFloat(accuracyRaw["24h"] || 0).toFixed(1), predictions: 10 },
    ];
  }, [accuracyRaw]);

  // Transform API data to chart format
  const chartData = React.useMemo(() => {
    if (!data || !data.predicted_prices || !data.probabilities) return [];

    const current = data.current_price;
    const p1 = data.predicted_prices["1h"];
    const p6 = data.predicted_prices["6h"];
    const p12 = data.predicted_prices["12h"];
    const p24 = data.predicted_prices["24h"];

    // Helper to create confidence bands (mocked width for visualization)
    const band = (price: number) => ({
      upper: price * 1.005,
      lower: price * 0.995
    });

    return [
      { time: "Now", actual: current, predicted: current, confidence: 100, ...band(current) },
      { time: "+1h", actual: null, predicted: p1, confidence: data.probabilities["1h"] * 100, ...band(p1) },
      { time: "+6h", actual: null, predicted: p6, confidence: data.probabilities["6h"] * 100, ...band(p6) },
      { time: "+12h", actual: null, predicted: p12, confidence: data.probabilities["12h"] * 100, ...band(p12) },
      { time: "+24h", actual: null, predicted: p24, confidence: data.probabilities["24h"] * 100, ...band(p24) },
    ];
  }, [data]);

  const nextHourPrediction = data?.predicted_prices?.["1h"] || 0;
  const nextHourDelta = data?.deltas?.["1h"] || 0;

  // Calculate percentage change for display
  const nextHourPct = (data && data.current_price) ? ((nextHourPrediction - data.current_price) / data.current_price) * 100 : 0;
  const isPositive = nextHourPct >= 0;

  if (isLoading) return <DashboardLayout><div className="p-8 text-center text-muted-foreground">Loading predictions...</div></DashboardLayout>;
  if (error || !data || !data.predicted_prices) return <DashboardLayout><div className="p-8 text-center text-destructive">Error loading predictions. Ensure backend is running.</div></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-montserrat font-bold mb-2">
              Predicted Price Movements
            </h1>
            <p className="text-muted-foreground">
              AI-powered cryptocurrency price forecasts with confidence intervals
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

        {/* Main Prediction Chart */}
        <Card variant="hover" className="col-span-full">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <CardTitle className="text-xl font-montserrat">Price Prediction Chart (ETH)</CardTitle>
              </div>
              <Badge variant="secondary" className="bg-success/20 text-success border-success/30">
                Live Data
              </Badge>
            </div>
            <CardDescription>
              Actual ({data?.current_price.toFixed(2)}) vs predicted prices with confidence intervals
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="confidenceGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1} />
                    </linearGradient>
                    <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--success))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--success))" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    domain={['dataMin - 100', 'dataMax + 100']}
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
                    dataKey="upper"
                    stroke="none"
                    fill="hsl(var(--primary) / 0.1)"
                    fillOpacity={0.3}
                  />
                  <Area
                    type="monotone"
                    dataKey="lower"
                    stroke="none"
                    fill="hsl(var(--card))"
                    fillOpacity={1}
                  />
                  <Line
                    type="monotone"
                    dataKey="predicted"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    dot={false}
                    filter="drop-shadow(0 0 8px hsl(var(--primary) / 0.4))"
                  />
                  <Line
                    type="monotone"
                    dataKey="actual"
                    stroke="hsl(var(--success))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--success))", r: 4 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Prediction Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="hover">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <Target className="w-4 h-4 text-primary" />
                <CardTitle className="text-sm font-medium">Next Hour Prediction</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-roboto-mono font-bold text-neon-success flex items-center">
                ${nextHourPrediction.toFixed(2)}
                {isPositive ? <ArrowUpRight className="w-5 h-5 ml-2" /> : <ArrowDownRight className="w-5 h-5 ml-2 text-destructive" />}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {isPositive ? "+" : ""}{nextHourPct.toFixed(2)}% from current
              </p>
              <div className="mt-2">
                <Badge variant="secondary" className="text-xs bg-primary/20 text-primary">
                  {(data?.probabilities["1h"] * 100).toFixed(0)}% Confidence
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="hover">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <CardTitle className="text-sm font-medium">24h Prediction</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-roboto-mono font-bold text-neon-success flex items-center">
                ${data?.predicted_prices["24h"].toFixed(2)}
                <ArrowUpRight className="w-5 h-5 ml-2" />
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Target
              </p>
              <div className="mt-2">
                <Badge variant="secondary" className="text-xs bg-primary/20 text-primary">
                  {(data?.probabilities["24h"] * 100).toFixed(0)}% Confidence
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="hover">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-2">
                <TrendingDown className="w-4 h-4 text-destructive" />
                <CardTitle className="text-sm font-medium">1h Delta</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-roboto-mono font-bold text-neon-success flex items-center">
                {nextHourDelta > 0 ? "+" : ""}{nextHourDelta.toFixed(4)}
                <ArrowUpRight className="w-5 h-5 ml-2" />
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Predicted move
              </p>
              <div className="mt-2">
                <Badge variant="secondary" className="text-xs bg-success/20 text-success">
                  AI Model Output
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Historical Accuracy */}
        <Card variant="hover">
          <CardHeader>
            <CardTitle className="text-lg font-montserrat flex items-center space-x-2">
              <Target className="w-5 h-5 text-primary" />
              <span>Prediction Accuracy</span>
            </CardTitle>
            <CardDescription>
              Historical performance of our AI predictions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={accuracyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="period" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    domain={[0, 100]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      boxShadow: "var(--shadow-card)",
                    }}
                  />
                  <Bar
                    dataKey="accuracy"
                    fill="hsl(var(--primary))"
                    radius={[4, 4, 0, 0]}
                    filter="drop-shadow(0 0 8px hsl(var(--primary) / 0.3))"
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

export default Predictions;