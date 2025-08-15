import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import AuthForm from '../components/features/AuthForm'
import Button from '../components/ui/Button'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Zap, TrendingUp, Share2, DollarSign, Play, CheckCircle } from 'lucide-react'

const HomePage = () => {
  const { user } = useAuth()
  const [showAuth, setShowAuth] = useState(false)
  const [authMode, setAuthMode] = useState('signin')

  const features = [
    {
      icon: TrendingUp,
      title: 'AI-Powered Hype Detection',
      description: 'Automatically identifies peak engagement moments in your live stream chat using advanced AI analysis.',
    },
    {
      icon: Zap,
      title: 'One-Click Clip Generation',
      description: 'Instantly creates polished 30-second clips from detected hype moments with optimized audio.',
    },
    {
      icon: Share2,
      title: 'Streamlined Social Posting',
      description: 'Optimizes clips for TikTok, Instagram Reels, YouTube Shorts with perfect formatting and metadata.',
    },
    {
      icon: DollarSign,
      title: 'Monetization Pipeline',
      description: 'Connect viral moments to sponsorship and revenue opportunities to amplify your creator income.',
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

  if (user) {
    return (
      <div className="space-y-12">
        {/* Welcome Back Section */}
        <div className="text-center space-y-6">
          <h1 className="text-4xl font-bold text-text">
            Welcome back, Creator! 🚀
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Ready to capture your next viral moment? Connect your stream and let AI detect the hype.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard">
              <Button size="lg" className="w-full sm:w-auto">
                <Play className="h-5 w-5 mr-2" />
                Go to Dashboard
              </Button>
            </Link>
            <Link to="/clips">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                View My Clips
              </Button>
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="text-center py-6">
              <div className="text-3xl font-bold text-primary mb-2">0</div>
              <div className="text-sm text-muted">Clips Generated</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center py-6">
              <div className="text-3xl font-bold text-accent mb-2">0</div>
              <div className="text-sm text-muted">Hype Moments Detected</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center py-6">
              <div className="text-3xl font-bold text-text mb-2">Free</div>
              <div className="text-sm text-muted">Current Plan</div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <div className="text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-text">
            Capture Fleeting Live Stream Moments
          </h1>
          <p className="text-xl text-muted max-w-3xl mx-auto">
            AI-powered editor that automatically detects peak engagement, creates viral clips, 
            and amplifies your creator revenue in real-time.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={() => {
              setAuthMode('signup')
              setShowAuth(true)
            }}
          >
            <Zap className="h-5 w-5 mr-2" />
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
        <div className="mt-12">
          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-0">
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Play className="h-16 w-16 text-primary mx-auto mb-4" />
                  <p className="text-lg font-medium text-text">Demo Video</p>
                  <p className="text-muted">See HypeClip AI in Action</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Features Section */}
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold text-text">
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
              <Card key={index} className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Icon className="h-6 w-6 text-primary" />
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

      {/* Benefits Section */}
      <div className="bg-surface rounded-2xl p-8 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-text">
              Why Creators Choose HypeClip AI
            </h2>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-text">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-8 text-center">
            <div className="space-y-4">
              <div className="text-4xl font-bold text-primary">95%</div>
              <div className="text-muted">Accuracy in detecting viral moments</div>
            </div>
            <div className="mt-8 space-y-4">
              <div className="text-2xl font-bold text-accent">30 seconds</div>
              <div className="text-muted">Average clip generation time</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center space-y-8 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12">
        <h2 className="text-3xl font-bold text-text">
          Ready to Amplify Your Content?
        </h2>
        <p className="text-xl text-muted max-w-2xl mx-auto">
          Join thousands of creators who are already turning their live moments into viral content
        </p>
        <Button
          size="lg"
          onClick={() => {
            setAuthMode('signup')
            setShowAuth(true)
          }}
        >
          <Zap className="h-5 w-5 mr-2" />
          Get Started Free
        </Button>
      </div>

      {/* Auth Modal */}
      {showAuth && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="relative">
            <button
              onClick={() => setShowAuth(false)}
              className="absolute -top-4 -right-4 bg-surface rounded-full p-2 shadow-lg"
            >
              ✕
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