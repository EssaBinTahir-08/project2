import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, TrendingDown, Info } from "lucide-react";
import { usePrediction, useHistory } from "@/api/client";

// Mock data for Bitcoin price
const mockData = [
  { time: "00:00", price: 45000, predicted: 45200 },
  { time: "04:00", price: 45200, predicted: 45400 },
  { time: "08:00", price: 44800, predicted: 45000 },
  { time: "12:00", price: 45300, predicted: 45500 },
  { time: "16:00", price: 45600, predicted: 45800 },
  { time: "20:00", price: 45400, predicted: 45600 },
  { time: "24:00", price: 45800, predicted: 46000 },
];

const timeFilters = ["1h", "24h", "7d", "30d"];

const PriceChart: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("24h");
  const [selectedCoin, setSelectedCoin] = useState("BTC");

  const { data: prediction } = usePrediction(selectedCoin);

  // Determine history params based on filter
  const historyParams = React.useMemo(() => {
    if (activeFilter === "7d") return { interval: "1d", limit: 8 }; // Fetch a bit more to be safe
    if (activeFilter === "30d") return { interval: "1d", limit: 30 };
    return { interval: "1h", limit: 24 }; // Default 24h
  }, [activeFilter]);

  const { data: historyData } = useHistory(selectedCoin, historyParams.interval, historyParams.limit);

  // Combine history and predictions for the chart
  const chartData = React.useMemo(() => {
    // If we have specific history data from the hook (7d/30d), use it
    if (activeFilter !== "24h" && activeFilter !== "1h" && historyData && historyData.length > 0) {
      return historyData.map((h: any) => ({
        time: h.time,
        price: h.price,
        predicted: null
      }));
    }

    // Otherwise fall back to "Today" logic (24h) which blends prediction + history from prediction endpoint
    if (!prediction) return [];

    const history = prediction.history || [];
    const preds = prediction.predicted_prices;

    const data = history.map(h => ({
      time: h.time,
      price: h.price,
      predicted: null
    }));

    if (preds && (activeFilter === "24h" || activeFilter === "1h")) { // Only show future predictions on short term
      const lastPrice = history.length > 0 ? history[history.length - 1].price : prediction.current_price;

      data.push({ time: "Now", price: lastPrice, predicted: lastPrice });
      data.push({ time: "+1h", price: null, predicted: preds["1h"] });
      data.push({ time: "+6h", price: null, predicted: preds["6h"] });
      data.push({ time: "+12h", price: null, predicted: preds["12h"] });
      data.push({ time: "+24h", price: null, predicted: preds["24h"] });
    }

    return data;
  }, [prediction, historyData, activeFilter]);

  const currentPrice = prediction?.current_price || 0;

  // Calculate price change
  const priceChange = React.useMemo(() => {
    if (activeFilter !== "24h" && activeFilter !== "1h" && historyData && historyData.length > 0) {
      const first = historyData[0].price;
      const last = historyData[historyData.length - 1].price;
      return ((last - first) / first) * 100;
    }

    if (!prediction?.history || prediction.history.length === 0) return 0;
    const first = prediction.history[0].price;
    const last = prediction.current_price;
    return ((last - first) / first) * 100;
  }, [prediction, historyData, activeFilter]);

  const isPositive = priceChange >= 0;

  return (
    <Card variant="hover" className="col-span-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <CardTitle className="text-xl font-montserrat">Live Price Feed</CardTitle>
            <Info className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant={selectedCoin === "BTC" ? "neon" : "ghost"}
              size="sm"
              onClick={() => setSelectedCoin("BTC")}
            >
              BTC
            </Button>
            <Button
              variant={selectedCoin === "ETH" ? "neon" : "ghost"}
              size="sm"
              onClick={() => setSelectedCoin("ETH")}
            >
              ETH
            </Button>
            <Button
              variant={selectedCoin === "DOGE" ? "neon" : "ghost"}
              size="sm"
              onClick={() => setSelectedCoin("DOGE")}
            >
              DOGE
            </Button>
            <Button
              variant={selectedCoin === "SOL" ? "neon" : "ghost"}
              size="sm"
              onClick={() => setSelectedCoin("SOL")}
            >
              SOL
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Price Display */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-3xl font-roboto-mono font-bold text-neon-primary">
                ${currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <div className="flex items-center space-x-2 mt-1">
                {isPositive ? (
                  <TrendingUp className="w-4 h-4 text-success" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-danger" />
                )}
                <Badge
                  variant="secondary"
                  className={`${isPositive
                    ? "bg-success/20 text-success border-success/30"
                    : "bg-danger/20 text-danger border-danger/30"
                    }`}
                >
                  {isPositive ? "+" : ""}{priceChange.toFixed(2)}%
                </Badge>
              </div>
            </div>
            <div className="flex space-x-1">
              {timeFilters.map((filter) => (
                <Button
                  key={filter}
                  variant={activeFilter === filter ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="time"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                interval="preserveStartEnd"
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                domain={['auto', 'auto']}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  boxShadow: "var(--shadow-card)",
                }}
                labelStyle={{ color: "hsl(var(--foreground))" }}
                itemStyle={{ color: "hsl(var(--foreground))" }}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke="hsl(var(--foreground))"
                strokeWidth={2}
                dot={false}
                name="Actual Price"
              />
              <Line
                type="monotone"
                dataKey="predicted"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                name="Predicted Price"
                filter="drop-shadow(0 0 6px hsl(var(--primary) / 0.4))"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default PriceChart;