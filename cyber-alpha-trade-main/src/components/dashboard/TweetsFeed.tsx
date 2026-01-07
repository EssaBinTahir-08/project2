import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Twitter, Hash, CheckCircle, AlertTriangle, XCircle } from "lucide-react";

const mockTweets = [
  {
    id: 1,
    username: "@cryptotrader",
    text: "Bitcoin showing strong support at $45K level. Bullish momentum building! 🚀",
    timestamp: "2m ago",
    sentiment: "positive",
    verified: true,
  },
  {
    id: 2,
    username: "@blockchainexpert",
    text: "Market volatility expected this week due to Fed meeting. Stay cautious.",
    timestamp: "5m ago",
    sentiment: "neutral",
    verified: false,
  },
  {
    id: 3,
    username: "@defiwhale",
    text: "Ethereum gas fees are through the roof again. This is unsustainable.",
    timestamp: "12m ago",
    sentiment: "negative",
    verified: true,
  },
  {
    id: 4,
    username: "@coinanalyst",
    text: "Technical indicators suggest a potential breakout for Bitcoin above $46K.",
    timestamp: "18m ago",
    sentiment: "positive",
    verified: false,
  },
  {
    id: 5,
    username: "@marketwatcher",
    text: "Consolidation phase continues. Patience is key in this market environment.",
    timestamp: "25m ago",
    sentiment: "neutral",
    verified: true,
  },
];

const hashtags = ["#Bitcoin", "#Ethereum", "#DeFi", "#Trading"];

const TweetsFeed: React.FC = () => {
  const [selectedHashtag, setSelectedHashtag] = useState("#Bitcoin");

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return <CheckCircle className="w-3 h-3 text-success" />;
      case "negative":
        return <XCircle className="w-3 h-3 text-danger" />;
      default:
        return <AlertTriangle className="w-3 h-3 text-primary" />;
    }
  };

  const getSentimentBadge = (sentiment: string) => {
    const variants = {
      positive: "bg-success/20 text-success border-success/30",
      negative: "bg-danger/20 text-danger border-danger/30",
      neutral: "bg-primary/20 text-primary border-primary/30",
    };
    
    return variants[sentiment as keyof typeof variants] || variants.neutral;
  };

  return (
    <Card variant="hover" className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Twitter className="w-5 h-5 text-primary" />
            <CardTitle className="text-lg font-montserrat">Top Tweets</CardTitle>
          </div>
        </div>
        
        {/* Hashtag Filters */}
        <div className="flex space-x-2 mt-4">
          {hashtags.map((tag) => (
            <Button
              key={tag}
              variant={selectedHashtag === tag ? "neon" : "ghost"}
              size="sm"
              onClick={() => setSelectedHashtag(tag)}
              className="text-xs"
            >
              <Hash className="w-3 h-3 mr-1" />
              {tag.slice(1)} {/* Remove # from display */}
            </Button>
          ))}
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        <ScrollArea className="h-80">
          <div className="space-y-4 p-6 pt-0">
            {mockTweets.map((tweet) => (
              <div
                key={tweet.id}
                className="border-b border-card-border last:border-b-0 pb-4 last:pb-0"
              >
                <div className="flex items-start space-x-3">
                  {/* Profile Picture */}
                  <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <span className="text-xs font-semibold text-primary-foreground">
                      {tweet.username.charAt(1).toUpperCase()}
                    </span>
                  </div>
                  
                  {/* Tweet Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-foreground">
                        {tweet.username}
                      </span>
                      {tweet.verified && (
                        <CheckCircle className="w-3 h-3 text-primary" />
                      )}
                      <span className="text-xs text-muted-foreground">
                        {tweet.timestamp}
                      </span>
                    </div>
                    
                    <p className="text-sm text-foreground mb-2 leading-relaxed">
                      {tweet.text}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${getSentimentBadge(tweet.sentiment)}`}
                      >
                        {getSentimentIcon(tweet.sentiment)}
                        <span className="ml-1 capitalize">{tweet.sentiment}</span>
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default TweetsFeed;