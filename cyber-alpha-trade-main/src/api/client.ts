import { useQuery } from "@tanstack/react-query";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export interface PredictionResult {
  current_price: number;
  predicted_prices: {
    "1h": number;
    "6h": number;
    "12h": number;
    "24h": number;
  };
  deltas: {
    "1h": number;
    "6h": number;
    "12h": number;
    "24h": number;
  };
  probabilities: {
    "1h": number;
    "6h": number;
    "12h": number;
    "24h": number;
  };
  raw_outputs: any;
  history?: {
    time: string;
    price: number;
  }[];
  error?: string;
}

export const fetchPrediction = async (symbol: string): Promise<PredictionResult> => {
  const response = await fetch(`${API_BASE_URL}/api/predict/${symbol}`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

export const fetchAccuracy = async (symbol: string): Promise<any> => {
  const response = await fetch(`${API_BASE_URL}/api/accuracy/${symbol}`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

export const useAccuracy = (symbol: string) => {
  return useQuery({
    queryKey: ["accuracy", symbol],
    queryFn: () => fetchAccuracy(symbol),
    refetchInterval: 300000, // Refetch every 5 minutes (data is static mostly)
  });
};

export const usePrediction = (symbol: string) => {
  return useQuery({
    queryKey: ["prediction", symbol],
    queryFn: () => fetchPrediction(symbol),
    refetchInterval: 60000, // Refetch every minute
  });
};

export const fetchHistory = async (symbol: string, interval: string, limit: number): Promise<any[]> => {
  const response = await fetch(`${API_BASE_URL}/api/history/${symbol}?interval=${interval}&limit=${limit}`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

export const useHistory = (symbol: string, interval: string, limit: number) => {
  return useQuery({
    queryKey: ["history", symbol, interval, limit],
    queryFn: () => fetchHistory(symbol, interval, limit),
    staleTime: 60000,
  });
};
