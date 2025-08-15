import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/ui/Button'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import AuthForm from '../components/features/AuthForm'
import { Check, Zap, Star, Crown } from 'lucide-react'

const PricingPage = () => {
  const { user } = useAuth()
  const [showAuth, setShowAuth] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState(null)

  const plans = [
    {
      name: 'Free',
      price: 0,
      icon: Zap,
      description: 'Perfect for testing the waters',
      features: [
        '5 clips per month',
        'Basic hype detection',
        '720p video quality',
        'Standard support',
        'Basic social sharing'
      ],
      limitations: [
        'Limited AI analysis',
        'Basic editing features',
        'Watermarked clips'
      ],
      cta: 'Get Started Free',
      popular: false,
    },
    {
      name: 'Pro',
      price: 29,
      icon: Star,
      description: 'For serious content creators',
      features: [
        '50 clips per month',
        'Advanced hype detection',
        '1080p video quality',
        'Priority support',
        'Advanced social optimization',
        'Custom clip templates',
        'Analytics dashboard',
        'Remove watermarks'
      ],
      limitations: [],
      cta: 'Upgrade to Pro',
      popular: true,
    },
    {
      name: 'Premium',
      price: 99,
      icon: Crown,
      description: 'For professional creators and agencies',
      features: [
        'Unlimited clips',
        'AI-powered monetization insights',
        '4K video quality',
        'White-label solution',
        'API access',
        'Custom integrations',
        'Dedicated account manager',
        'Advanced analytics',
        'Team collaboration',
        'Priority processing'
      ],
      limitations: [],
      cta: 'Go Premium',
      popular: false,
    },
  ]

  const handleSelectPlan = (plan) => {
    if (!user) {
      setSelectedPlan(plan)
      setShowAuth(true)
      return
    }

    if (plan.price === 0) {
      // Already on free plan
      return
    }

    // Handle paid plan selection - integrate with Stripe
    console.log('Selected plan:', plan)
    alert(`Upgrading to ${plan.name} plan - Payment integration would go here`)
  }

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-text">
          Choose Your Plan
        </h1>
        <p className="text-xl text-muted max-w-2xl mx-auto">
          Start free and scale as you grow. All plans include our core AI-powered hype detection.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan) => {
          const Icon = plan.icon
          return (
            <Card
              key={plan.name}
              className={`relative ${
                plan.popular 
                  ? 'border-primary shadow-lg transform scale-105' 
                  : 'border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white text-sm font-medium px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <div className="flex justify-center mb-4">
                  <div className={`p-3 rounded-full ${
                    plan.popular ? 'bg-primary/10' : 'bg-gray-100'
                  }`}>
                    <Icon className={`h-8 w-8 ${
                      plan.popular ? 'text-primary' : 'text-gray-600'
                    }`} />
                  </div>
                </div>
                
                <CardTitle className="text-2xl font-bold">
                  {plan.name}
                </CardTitle>
                
                <div className="mt-4">
                  <span className="text-4xl font-bold text-text">
                    ${plan.price}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-muted">/month</span>
                  )}
                </div>
                
                <p className="text-muted mt-2">
                  {plan.description}
                </p>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Features */}
                <div className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-text">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Limitations */}
                {plan.limitations.length > 0 && (
                  <div className="pt-4 border-t">
                    <p className="text-sm font-medium text-muted mb-2">Limitations:</p>
                    <div className="space-y-2">
                      {plan.limitations.map((limitation, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <div className="w-4 h-4 rounded-full bg-gray-300 flex-shrink-0" />
                          <span className="text-sm text-muted">{limitation}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* CTA Button */}
                <div className="pt-6">
                  <Button
                    onClick={() => handleSelectPlan(plan)}
                    className="w-full"
                    variant={plan.popular ? "primary" : "outline"}
                  >
                    {plan.cta}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto space-y-8">
        <h2 className="text-2xl font-bold text-center text-text">
          Frequently Asked Questions
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">How does hype detection work?</h3>
              <p className="text-sm text-muted">
                Our AI analyzes your live stream chat in real-time, identifying spikes in engagement, 
                excitement keywords, and viewer reactions to detect viral-worthy moments.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">Can I cancel anytime?</h3>
              <p className="text-sm text-muted">
                Yes! You can upgrade, downgrade, or cancel your subscription at any time. 
                No contracts or hidden fees.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">What platforms do you support?</h3>
              <p className="text-sm text-muted">
                We support major streaming platforms like Twitch, YouTube Live, and more. 
                Clips are optimized for TikTok, Instagram Reels, and YouTube Shorts.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">Do you offer refunds?</h3>
              <p className="text-sm text-muted">
                We offer a 14-day money-back guarantee for all paid plans. 
                Try HypeClip AI risk-free!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Final CTA */}
      <div className="text-center space-y-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12">
        <h2 className="text-2xl font-bold text-text">
          Ready to Amplify Your Content?
        </h2>
        <p className="text-muted max-w-2xl mx-auto">
          Join thousands of creators who are already turning their live moments into viral content and increasing their revenue.
        </p>
        <Button size="lg" onClick={() => handleSelectPlan(plans[1])}>
          Start Your Free Trial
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
              mode="signup"
              onSuccess={() => {
                setShowAuth(false)
                if (selectedPlan && selectedPlan.price > 0) {
                  handleSelectPlan(selectedPlan)
                }
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default PricingPage