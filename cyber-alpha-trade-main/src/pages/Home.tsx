import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-crypto.jpg";
import { 
  TrendingUp, 
  Brain, 
  BarChart3, 
  Globe, 
  Search, 
  MessageSquare,
  Eye,
  ArrowRight
} from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 grid-bg">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-slide-up">
            <h1 className="text-5xl md:text-7xl font-montserrat font-bold mb-6">
              <span className="text-neon-primary">AI-Powered</span>
              <br />
              <span className="text-foreground">Cryptocurrency</span>
              <br />
              <span className="text-neon-success">Forecasting</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Deep Learning + Twitter Sentiment to predict Bitcoin, Ethereum, and more 
              with unprecedented accuracy in real-time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/dashboard">
                <Button variant="hero" size="xl" className="group">
                  View Dashboard
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/blog">
                <Button variant="glass" size="xl">
                  Explore Blog
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold mb-4">
              Powerful <span className="text-neon-primary">Features</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced AI technology meets intuitive design for the ultimate crypto prediction experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card variant="hover" className="group">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse-glow">
                  <Search className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Real-Time Data</h3>
                <p className="text-muted-foreground">
                  Live cryptocurrency prices and market data from multiple exchanges
                </p>
              </CardContent>
            </Card>

            <Card variant="hover" className="group">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-success rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse-glow">
                  <Brain className="w-6 h-6 text-success-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">AI Predictions</h3>
                <p className="text-muted-foreground">
                  Advanced machine learning algorithms for accurate price forecasting
                </p>
              </CardContent>
            </Card>

            <Card variant="hover" className="group">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-danger rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse-glow">
                  <BarChart3 className="w-6 h-6 text-danger-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Interactive Dashboard</h3>
                <p className="text-muted-foreground">
                  Beautiful, responsive charts and analytics with real-time updates
                </p>
              </CardContent>
            </Card>

            <Card variant="hover" className="group">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse-glow">
                  <Globe className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Multi-Currency Support</h3>
                <p className="text-muted-foreground">
                  Track and predict Bitcoin, Ethereum, Dogecoin, and many more
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Preview Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background-secondary">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-montserrat font-bold mb-8">
            Experience the <span className="text-neon-primary">Future</span> of Crypto Analysis
          </h2>
          
          <Card variant="glass" className="p-8 max-w-4xl mx-auto relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-success/10" />
            <div className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <MessageSquare className="w-8 h-8 text-primary mx-auto mb-2" />
                  <h3 className="font-semibold mb-1">Sentiment Analysis</h3>
                  <p className="text-sm text-muted-foreground">Real-time Twitter sentiment tracking</p>
                </div>
                <div className="text-center">
                  <TrendingUp className="w-8 h-8 text-success mx-auto mb-2" />
                  <h3 className="font-semibold mb-1">Price Predictions</h3>
                  <p className="text-sm text-muted-foreground">AI-powered future price forecasts</p>
                </div>
                <div className="text-center">
                  <Eye className="w-8 h-8 text-danger mx-auto mb-2" />
                  <h3 className="font-semibold mb-1">Live Monitoring</h3>
                  <p className="text-sm text-muted-foreground">24/7 market surveillance</p>
                </div>
              </div>
              
              <div className="bg-background/50 backdrop-blur-sm rounded-lg p-6 border border-card-border">
                <div className="text-4xl font-roboto-mono text-neon-success mb-2">
                  ⚡ LIVE DASHBOARD
                </div>
                <p className="text-muted-foreground mb-6">
                  Sign in to unlock live predictions and advanced analytics
                </p>
                <Link to="/signin">
                  <Button variant="hero" size="lg">
                    Access Dashboard
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;