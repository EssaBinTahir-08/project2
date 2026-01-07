import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { MessageSquare, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { usePrediction, useHistory } from "@/api/client";

const sentimentData = [
  { name: "Positive", value: 45, color: "hsl(var(--success))" },
  { name: "Neutral", value: 35, color: "hsl(var(--primary))" },
  { name: "Negative", value: 20, color: "hsl(var(--danger))" },
];

const timeFilters = ["Today", "7 Days", "30 Days"];

const SentimentChart: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("Today");
  const { data: prediction } = usePrediction("BTC");

  // Determine history params based on filter
  const historyParams = React.useMemo(() => {
    if (activeFilter === "7 Days") return { interval: "1d", limit: 7 };
    if (activeFilter === "30 Days") return { interval: "1d", limit: 30 };
    return { interval: "1h", limit: 24 }; // Fallback/Unused for Today
  }, [activeFilter]);

  const { data: history } = useHistory("BTC", historyParams.interval, historyParams.limit);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-card border border-card-border rounded-lg p-3 shadow-card">
          <p className="text-sm font-medium">{data.name}</p>
          <p className="text-sm text-muted-foreground">{data.value}%</p>
        </div>
      );
    }
    return null;
  };

  // Calculate sentiment
  const sentimentData = React.useMemo(() => {
    // defaults
    const defaultData = [
      { name: "Positive", value: 33, color: "hsl(var(--success))" },
      { name: "Neutral", value: 34, color: "hsl(var(--primary))" },
      { name: "Negative", value: 33, color: "hsl(var(--danger))" },
    ];

    if (activeFilter === "Today") {
      // Use Prediction Probabilities
      if (!prediction || !prediction.probabilities) return defaultData;

      const probs = Object.values(prediction.probabilities);
      let positive = 0;
      let neutral = 0;
      let negative = 0;

      probs.forEach((p: number) => {
        if (p > 0.55) positive++;
        else if (p < 0.45) negative++;
        else neutral++;
      });

      const total = probs.length;
      const posPct = Math.round((positive / total) * 100);
      const negPct = Math.round((negative / total) * 100);
      const neuPct = 100 - posPct - negPct;

      return [
        { name: "Positive", value: posPct, color: "hsl(var(--success))" },
        { name: "Neutral", value: neuPct, color: "hsl(var(--primary))" },
        { name: "Negative", value: negPct, color: "hsl(var(--danger))" },
      ];
    } else {
      // Use History Trend for 7d / 30d
      if (!history || history.length < 2) return defaultData;

      const startPrice = history[0].price;
      const endPrice = history[history.length - 1].price;
      const change = ((endPrice - startPrice) / startPrice) * 100;

      // Simple logic: Trend indicates sentiment
      let posPct, negPct, neuPct;

      if (change > 5) {
        posPct = 75; negPct = 10; neuPct = 15;
      } else if (change > 0) {
        posPct = 55; negPct = 20; neuPct = 25;
      } else if (change < -5) {
        posPct = 10; negPct = 75; neuPct = 15;
      } else {
        posPct = 25; negPct = 55; neuPct = 20; // Slight bear/neutral
      }

      return [
        { name: "Positive", value: posPct, color: "hsl(var(--success))" },
        { name: "Neutral", value: neuPct, color: "hsl(var(--primary))" },
        { name: "Negative", value: negPct, color: "hsl(var(--danger))" },
      ];
    }
  }, [prediction, history, activeFilter]);

  return (
    <Card variant="hover">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            <CardTitle className="text-lg font-montserrat">Sentiment Analysis</CardTitle>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* KPI Display */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <TrendingUp className="w-4 h-4 text-success mr-1" />
              <span className="text-2xl font-roboto-mono font-bold text-success">
                {sentimentData.find(d => d.name === "Positive")?.value}%
              </span>
            </div>
            <div className="text-xs text-muted-foreground">Positive</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Minus className="w-4 h-4 text-primary mr-1" />
              <span className="text-2xl font-roboto-mono font-bold text-primary">
                {sentimentData.find(d => d.name === "Neutral")?.value}%
              </span>
            </div>
            <div className="text-xs text-muted-foreground">Neutral</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <TrendingDown className="w-4 h-4 text-danger mr-1" />
              <span className="text-2xl font-roboto-mono font-bold text-danger">
                {sentimentData.find(d => d.name === "Negative")?.value}%
              </span>
            </div>
            <div className="text-xs text-muted-foreground">Negative</div>
          </div>
        </div>

        {/* Chart */}
        <div className="h-48 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={sentimentData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {sentimentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Time Filters */}
        <div className="flex space-x-1">
          {timeFilters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveFilter(filter)}
              className="flex-1"
            >
              {filter}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default SentimentChart;