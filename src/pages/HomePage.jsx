import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import AuthForm from '../components/features/AuthForm'
import Button from '../components/ui/Button'
import { Card, CardHeader, CardTitle, CardContent, CardImage } from '../components/ui/Card'
import { 
  Zap, 
  TrendingUp, 
  Share2, 
  DollarSign, 
  Play, 
  CheckCircle, 
  X, 
  ArrowRight, 
  Users, 
  Clock, 
  Star,
  ChevronRight
} from 'lucide-react'

const HomePage = () => {
  const { user } = useAuth()
  const [showAuth, setShowAuth] = useState(false)
  const [authMode, setAuthMode] = useState('signin')
  const [isScrolled, setIsScrolled] = useState(false)

  // Track scroll position for animations
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const features = [
    {
      icon: TrendingUp,
      title: 'AI-Powered Hype Detection',
      description: 'Automatically identifies peak engagement moments in your live stream chat using advanced AI analysis.',
      color: 'primary',
    },
    {
      icon: Zap,
      title: 'One-Click Clip Generation',
      description: 'Instantly creates polished 30-second clips from detected hype moments with optimized audio.',
      color: 'accent',
    },
    {
      icon: Share2,
      title: 'Streamlined Social Posting',
      description: 'Optimizes clips for TikTok, Instagram Reels, YouTube Shorts with perfect formatting and metadata.',
      color: 'primary',
    },
    {
      icon: DollarSign,
      title: 'Monetization Pipeline',
      description: 'Connect viral moments to sponsorship and revenue opportunities to amplify your creator income.',
      color: 'accent',
    },
  ]

  const benefits = [
    'Never miss a viral moment',
    'Save hours of manual editing',
    'Maximize social media reach',
    'Increase follower growth',
    'Boost monetization opportunities',
    'Real-time engagement analysis',
  ]

  const testimonials = [
    {
      name: "Alex Rivera",
      role: "Gaming Streamer",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      quote: "HypeClip AI has completely transformed my content strategy. I've seen a 40% increase in followers since I started sharing these auto-generated clips.",
      platform: "Twitch"
    },
    {
      name: "Sarah Chen",
      role: "Fitness Creator",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      quote: "The time I save with HypeClip AI is incredible. What used to take me hours now happens automatically, and the clips are always perfectly timed.",
      platform: "YouTube"
    },
    {
      name: "Marcus Johnson",
      role: "Tech Reviewer",
      avatar: "https://randomuser.me/api/portraits/men/22.jpg",
      quote: "The AI detection is scary good at finding the exact moments my audience gets excited. It's like having a professional editor working 24/7.",
      platform: "Twitch & YouTube"
    }
  ]

  if (user) {
    return (
      <div className="space-y-12">
        {/* Welcome Back Section */}
        <div className="text-center space-y-6 py-8 animate-fade-in">
          <div className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
            Welcome back, Creator!
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-text">
            Ready to capture your next <span className="text-primary">viral moment</span>? 🚀
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Connect your stream and let AI detect the hype for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to="/dashboard">
              <Button size="lg" withIcon>
                <Play className="h-5 w-5" />
                Go to Dashboard
              </Button>
            </Link>
            <Link to="/clips">
              <Button variant="outline" size="lg" withIcon>
                <Video className="h-5 w-5" />
                View My Clips
              </Button>
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="interactive" className="transform transition-all hover:scale-105">
            <CardContent className="text-center py-8">
              <div className="bg-primary/10 rounded-full p-3 w-14 h-14 mx-auto mb-3 flex items-center justify-center">
                <Video className="h-7 w-7 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">0</div>
              <div className="text-sm text-muted">Clips Generated</div>
            </CardContent>
          </Card>
          <Card variant="interactive" className="transform transition-all hover:scale-105">
            <CardContent className="text-center py-8">
              <div className="bg-accent/10 rounded-full p-3 w-14 h-14 mx-auto mb-3 flex items-center justify-center">
                <TrendingUp className="h-7 w-7 text-accent" />
              </div>
              <div className="text-3xl font-bold text-accent mb-2">0</div>
              <div className="text-sm text-muted">Hype Moments Detected</div>
            </CardContent>
          </Card>
          <Card variant="interactive" className="transform transition-all hover:scale-105">
            <CardContent className="text-center py-8">
              <div className="bg-success/10 rounded-full p-3 w-14 h-14 mx-auto mb-3 flex items-center justify-center">
                <Star className="h-7 w-7 text-success" />
              </div>
              <div className="text-3xl font-bold text-success mb-2">Free</div>
              <div className="text-sm text-muted">Current Plan</div>
              <Button variant="ghost" size="sm" className="mt-3 text-primary" withIcon>
                Upgrade <ChevronRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <div className="text-center space-y-8 py-12 md:py-20 relative">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent -z-10 rounded-3xl"></div>
        
        {/* Floating elements for visual interest */}
        <div className="absolute top-20 left-10 w-12 h-12 bg-primary/10 rounded-full animate-pulse hidden md:block"></div>
        <div className="absolute bottom-20 right-10 w-8 h-8 bg-accent/20 rounded-full animate-pulse hidden md:block"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-primary/20 rounded-full animate-pulse hidden md:block"></div>
        
        <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4 animate-fade-in">
          AI-Powered Clip Generation
        </div>
        
        <div className="space-y-6 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-text leading-tight">
            Capture Fleeting <span className="text-primary">Live Stream</span> Moments
          </h1>
          <p className="text-xl text-muted max-w-3xl mx-auto">
            AI-powered editor that automatically detects peak engagement, creates viral clips, 
            and amplifies your creator revenue in real-time.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-fade-in">
          <Button
            size="lg"
            onClick={() => {
              setAuthMode('signup')
              setShowAuth(true)
            }}
            withIcon
            className="group"
          >
            <Zap className="h-5 w-5 group-hover:animate-pulse" />
            Start Creating Clips
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => {
              setAuthMode('signin')
              setShowAuth(true)
            }}
          >
            Sign In
          </Button>
        </div>

        {/* Demo Video Placeholder */}
        <div className="mt-12 animate-fade-in">
          <Card className="max-w-4xl mx-auto overflow-hidden shadow-elevated">
            <CardContent className="p-0">
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center relative overflow-hidden group cursor-pointer">
                {/* Overlay with play button */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-all duration-300">
                  <div className="bg-white/90 rounded-full p-4 shadow-lg transform transition-transform group-hover:scale-110">
                    <Play className="h-10 w-10 text-primary" />
                  </div>
                </div>
                
                {/* Video thumbnail */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white z-10">
                    <p className="text-lg font-medium mt-24">See HypeClip AI in Action</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Features Section */}
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
            Key Features
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-text">
            Everything You Need to Go Viral
          </h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Powered by AI to ensure you never miss a moment worth sharing
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                variant="interactive" 
                className="p-6 transform transition-all hover:-translate-y-1"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className={`p-3 bg-${feature.color}/10 rounded-lg`}>
                      <Icon className={`h-6 w-6 text-${feature.color}`} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted">{feature.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            Creator Success Stories
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-text">
            Trusted by Content Creators
          </h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            See how creators are transforming their content strategy with HypeClip AI
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="overflow-hidden">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="h-12 w-12 rounded-full object-cover border-2 border-accent"
                  />
                  <div>
                    <h4 className="font-medium text-text">{testimonial.name}</h4>
                    <p className="text-sm text-muted">{testimonial.role}</p>
                  </div>
                </div>
                <div className="pt-2">
                  <p className="text-text italic">"{testimonial.quote}"</p>
                  <div className="flex items-center mt-4 text-sm text-muted">
                    <span className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-1" fill="currentColor" />
                      <Star className="h-4 w-4 text-yellow-400 mr-1" fill="currentColor" />
                      <Star className="h-4 w-4 text-yellow-400 mr-1" fill="currentColor" />
                      <Star className="h-4 w-4 text-yellow-400 mr-1" fill="currentColor" />
                      <Star className="h-4 w-4 text-yellow-400 mr-1" fill="currentColor" />
                    </span>
                    <span className="ml-2">{testimonial.platform}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-surface rounded-2xl p-8 md:p-12 shadow-card">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-success/10 text-success px-4 py-2 rounded-full text-sm font-medium mb-4">
              Why Choose Us
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-text">
              Why Creators Choose HypeClip AI
            </h2>
            <div className="space-y-4 mt-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3 group">
                  <div className="bg-accent/10 p-1 rounded-full group-hover:bg-accent/20 transition-colors">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  </div>
                  <span className="text-text group-hover:text-text/80 transition-colors">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-8 text-center shadow-card">
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center bg-primary/10 rounded-full p-3 mb-2">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div className="text-5xl font-bold text-primary">95%</div>
              <div className="text-muted">Accuracy in detecting viral moments</div>
            </div>
            <div className="mt-12 space-y-4">
              <div className="inline-flex items-center justify-center bg-accent/10 rounded-full p-3 mb-2">
                <Clock className="h-6 w-6 text-accent" />
              </div>
              <div className="text-3xl font-bold text-accent">30 seconds</div>
              <div className="text-muted">Average clip generation time</div>
            </div>
            <div className="mt-12 space-y-4">
              <div className="inline-flex items-center justify-center bg-success/10 rounded-full p-3 mb-2">
                <Users className="h-6 w-6 text-success" />
              </div>
              <div className="text-3xl font-bold text-success">10,000+</div>
              <div className="text-muted">Active creators using HypeClip AI</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center space-y-8 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12 shadow-card">
        <div className="inline-block bg-white/80 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
          Limited Time Offer
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-text">
          Ready to Amplify Your Content?
        </h2>
        <p className="text-xl text-muted max-w-2xl mx-auto">
          Join thousands of creators who are already turning their live moments into viral content
        </p>
        <div className="pt-4">
          <Button
            size="lg"
            onClick={() => {
              setAuthMode('signup')
              setShowAuth(true)
            }}
            withIcon
            className="group"
          >
            <Zap className="h-5 w-5 group-hover:animate-pulse" />
            Get Started Free
          </Button>
          <p className="text-sm text-muted mt-4">No credit card required • Free plan available</p>
        </div>
      </div>

      {/* Auth Modal */}
      {showAuth && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="relative max-w-md w-full">
            <button
              onClick={() => setShowAuth(false)}
              className="absolute -top-4 -right-4 bg-surface rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <AuthForm
              mode={authMode}
              onSuccess={() => setShowAuth(false)}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default HomePage
