import React from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight, TrendingUp, Brain, BarChart3 } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "How AI is Revolutionizing Cryptocurrency Trading",
    excerpt: "Explore how machine learning algorithms are transforming the way we predict and trade cryptocurrencies in 2024.",
    category: "AI",
    readTime: "5 min read",
    date: "March 15, 2024",
    author: "Alex Chen",
    featured: true,
    image: "🤖"
  },
  {
    id: 2,
    title: "Understanding Bitcoin's Next Price Movement",
    excerpt: "Our latest AI model predictions suggest Bitcoin could see significant price action in the coming weeks.",
    category: "Crypto",
    readTime: "3 min read", 
    date: "March 12, 2024",
    author: "Sarah Johnson",
    featured: false,
    image: "₿"
  },
  {
    id: 3,
    title: "Social Sentiment Analysis: The Hidden Market Indicator",
    excerpt: "Learn how Twitter sentiment can predict cryptocurrency price movements with 85% accuracy.",
    category: "Market Analysis",
    readTime: "7 min read",
    date: "March 10, 2024",
    author: "Michael Torres",
    featured: false,
    image: "📊"
  },
  {
    id: 4,
    title: "Ethereum 2.0: Impact on Price Predictions",
    excerpt: "How the Ethereum network upgrade is affecting our AI prediction models and what traders should know.",
    category: "Crypto",
    readTime: "4 min read",
    date: "March 8, 2024",
    author: "Emily Zhang",
    featured: false,
    image: "⟠"
  },
  {
    id: 5,
    title: "Risk Management in Crypto Trading with AI",
    excerpt: "Advanced strategies for using AI predictions while minimizing risk in volatile cryptocurrency markets.",
    category: "Trading",
    readTime: "6 min read",
    date: "March 5, 2024",
    author: "Alex Chen",
    featured: false,
    image: "🛡️"
  },
  {
    id: 6,
    title: "The Future of DeFi: Predictions for 2024",
    excerpt: "Our AI models analyze the decentralized finance landscape and predict major trends for the year ahead.",
    category: "DeFi",
    readTime: "8 min read",
    date: "March 3, 2024",
    author: "Sarah Johnson",
    featured: false,
    image: "🏦"
  }
];

const categories = ["All", "AI", "Crypto", "Market Analysis", "Trading", "DeFi"];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  
  const filteredPosts = selectedCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const featuredPost = blogPosts.find(post => post.featured);
  const otherPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 grid-bg">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-montserrat font-bold mb-6">
            <span className="text-neon-primary">Insights</span> & Updates
          </h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            Stay informed with the latest insights on cryptocurrency markets, 
            AI trading strategies, and blockchain technology trends.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-montserrat font-bold mb-2">Featured Article</h2>
              <p className="text-muted-foreground">Our latest and most important insights</p>
            </div>
            
            <Card variant="hover" className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="bg-gradient-primary p-12 flex items-center justify-center">
                  <div className="text-8xl">{featuredPost.image}</div>
                </div>
                <div className="p-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                      {featuredPost.category}
                    </Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-1" />
                      {featuredPost.date}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-1" />
                      {featuredPost.readTime}
                    </div>
                  </div>
                  <h3 className="text-2xl font-montserrat font-bold mb-4">
                    {featuredPost.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      By {featuredPost.author}
                    </span>
                    <Button variant="hero" className="group">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* Category Filter & Articles Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-background-secondary">
        <div className="max-w-7xl mx-auto">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "neon" : "ghost"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherPosts
              .filter(post => selectedCategory === "All" || post.category === selectedCategory)
              .map((post) => (
              <Card key={post.id} variant="hover" className="group">
                <CardHeader>
                  <div className="w-full h-32 bg-gradient-card rounded-lg flex items-center justify-center mb-4">
                    <div className="text-4xl">{post.image}</div>
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                      {post.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg font-montserrat group-hover:text-primary transition-colors">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                      <div className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {post.date}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {post.readTime}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      By {post.author}
                    </span>
                    <Button variant="ghost" size="sm" className="group">
                      Read More
                      <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Card variant="glass" className="p-12">
            <div className="mb-6">
              <TrendingUp className="w-16 h-16 text-primary mx-auto mb-4" />
              <h2 className="text-3xl font-montserrat font-bold mb-4">
                Stay <span className="text-neon-primary">Ahead</span> of the Market
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Get our weekly newsletter with exclusive AI predictions, market analysis, 
                and trading insights delivered straight to your inbox.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-background-secondary border border-card-border rounded-lg focus:outline-none focus:border-primary transition-colors"
              />
              <Button variant="hero" size="lg">
                Subscribe
              </Button>
            </div>
            
            <p className="text-xs text-muted-foreground mt-4">
              No spam, unsubscribe at any time.
            </p>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;