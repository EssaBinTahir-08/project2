import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, Target, Zap, Users } from "lucide-react";

const About = () => {
  const team = [
    {
      name: "Alex Chen",
      role: "AI Research Lead",
      bio: "Former Google AI researcher specializing in financial ML models",
      avatar: "AC"
    },
    {
      name: "Sarah Johnson",
      role: "Blockchain Engineer",
      bio: "Full-stack developer with 8+ years in cryptocurrency platforms",
      avatar: "SJ"
    },
    {
      name: "Michael Torres",
      role: "Data Scientist", 
      bio: "Expert in sentiment analysis and social media data processing",
      avatar: "MT"
    },
    {
      name: "Emily Zhang",
      role: "Product Designer",
      bio: "UI/UX specialist focused on creating intuitive trading interfaces",
      avatar: "EZ"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 grid-bg">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-montserrat font-bold mb-6">
            <span className="text-neon-primary">Who</span> We Are
          </h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            We're a team of AI researchers, blockchain engineers, and data scientists 
            passionate about democratizing cryptocurrency market insights through 
            cutting-edge technology.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-montserrat font-bold mb-6">
                Our <span className="text-neon-primary">Mission</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                To empower cryptocurrency traders and investors with AI-driven insights 
                that combine real-time market data, social sentiment analysis, and 
                advanced machine learning predictions.
              </p>
              <p className="text-lg text-muted-foreground">
                We believe that everyone should have access to institutional-grade 
                trading intelligence, not just Wall Street firms.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <Card variant="hover" className="text-center p-6">
                <Target className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Precision</h3>
                <p className="text-sm text-muted-foreground">95%+ accuracy in short-term predictions</p>
              </Card>
              <Card variant="hover" className="text-center p-6">
                <Zap className="w-12 h-12 text-success mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Real-time</h3>
                <p className="text-sm text-muted-foreground">Live data processing in milliseconds</p>
              </Card>
              <Card variant="hover" className="text-center p-6">
                <Brain className="w-12 h-12 text-danger mx-auto mb-4" />
                <h3 className="font-semibold mb-2">AI-Powered</h3>
                <p className="text-sm text-muted-foreground">Advanced neural networks</p>
              </Card>
              <Card variant="hover" className="text-center p-6">
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Community</h3>
                <p className="text-sm text-muted-foreground">50,000+ active traders</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold mb-4">
              Meet Our <span className="text-neon-primary">Team</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A diverse group of experts united by our passion for innovation 
              in cryptocurrency and artificial intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} variant="hover" className="text-center group">
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse-glow">
                    <span className="text-xl font-bold text-primary-foreground">
                      {member.avatar}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-montserrat font-bold mb-6">
            Built with <span className="text-neon-primary">Cutting-Edge</span> Technology
          </h2>
          <p className="text-lg text-muted-foreground mb-12">
            Our platform leverages the latest advances in machine learning, 
            natural language processing, and blockchain technology to deliver 
            unparalleled market insights.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              "TensorFlow",
              "PyTorch", 
              "React",
              "Node.js",
              "PostgreSQL",
              "Redis",
              "Docker",
              "AWS"
            ].map((tech, index) => (
              <div 
                key={index}
                className="p-4 bg-card border border-card-border rounded-lg hover:border-primary/40 transition-colors duration-300"
              >
                <span className="font-medium text-foreground">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;