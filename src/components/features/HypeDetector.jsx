import React, { useState, useEffect } from 'react'
import { useClips } from '../../contexts/ClipContext'
import { useAuth } from '../../contexts/AuthContext'
import Button from '../ui/Button'
import Progress from '../ui/Progress'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Alert, AlertDescription } from '../ui/Alert'
import { Zap, TrendingUp, Clock } from 'lucide-react'

const HypeDetector = () => {
  const [mockChatMessages, setMockChatMessages] = useState([])
  const [detectedHype, setDetectedHype] = useState(null)
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const { user } = useAuth()
  const { streamSession, analyzeStreamChat, createClip, isAnalyzing } = useClips()

  // Simulate incoming chat messages for demo
  useEffect(() => {
    if (!streamSession) return

    const interval = setInterval(() => {
      const demoMessages = [
        "HOLY MOLY THAT WAS INSANE!",
        "CLIP IT CLIP IT CLIP IT",
        "POGGERS",
        "WHAT THE HECK JUST HAPPENED",
        "NO WAYYYY",
        "This is getting good",
        "HYPE HYPE HYPE",
        "OMG OMG OMG",
        "BEST PLAY EVER",
        "I CAN'T BELIEVE IT"
      ]
      
      const randomMessage = demoMessages[Math.floor(Math.random() * demoMessages.length)]
      setMockChatMessages(prev => [...prev.slice(-10), {
        id: Date.now(),
        message: randomMessage,
        timestamp: new Date(),
        excitement: Math.random()
      }])
    }, 2000)

    return () => clearInterval(interval)
  }, [streamSession])

  // Analyze messages for hype detection
  useEffect(() => {
    if (mockChatMessages.length < 5) return

    const analyzeMessages = async () => {
      setAnalysisProgress(0)
      const progressInterval = setInterval(() => {
        setAnalysisProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval)
            return 100
          }
          return prev + 10
        })
      }, 100)

      const recentMessages = mockChatMessages.slice(-5)
      const analysis = await analyzeStreamChat(recentMessages)
      
      if (analysis.isHypeMoment && analysis.confidence > 0.7) {
        setDetectedHype({
          ...analysis,
          timestamp: new Date(),
          messages: recentMessages
        })
      }
    }

    analyzeMessages()
  }, [mockChatMessages, analyzeStreamChat])

  const handleGenerateClip = async () => {
    if (!detectedHype || !user || !streamSession) return

    try {
      const clipData = {
        clipId: crypto.randomUUID(),
        userId: user.id,
        streamId: streamSession.streamSessionId,
        startTime: new Date(detectedHype.timestamp.getTime() - 30000).toISOString(), // 30 seconds before
        endTime: detectedHype.timestamp.toISOString(),
        url: `https://demo-clip-${Date.now()}.mp4`, // Mock URL
        status: 'generated',
        creationTimestamp: new Date().toISOString(),
        socialShareStatus: 'pending'
      }

      await createClip(clipData)
      setDetectedHype(null)
    } catch (error) {
      console.error('Failed to create clip:', error)
    }
  }

  if (!streamSession) {
    return (
      <Card>
        <CardContent className="text-center py-8">
          <Clock className="h-12 w-12 text-muted mx-auto mb-4" />
          <p className="text-muted">Connect to a stream to start detecting hype moments</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Analysis Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>Hype Detection Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">AI Analysis</span>
              <span className="text-sm font-medium">
                {isAnalyzing ? 'Analyzing...' : 'Active'}
              </span>
            </div>
            
            {isAnalyzing && (
              <Progress value={analysisProgress} />
            )}

            <div className="grid grid-cols-2 gap-4 pt-4 border-t">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{mockChatMessages.length}</div>
                <div className="text-sm text-muted">Messages Analyzed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">
                  {detectedHype ? '1' : '0'}
                </div>
                <div className="text-sm text-muted">Hype Moments Detected</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detected Hype Moment */}
      {detectedHype && (
        <Card variant="elevated" className="border-accent">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-accent">
              <Zap className="h-5 w-5" />
              <span>Hype Moment Detected!</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert variant="success">
              <AlertDescription>
                <strong>Confidence: {Math.round(detectedHype.confidence * 100)}%</strong>
                <br />
                {detectedHype.reason}
              </AlertDescription>
            </Alert>

            <div className="space-y-2">
              <h4 className="font-medium text-sm">Recent Chat Activity:</h4>
              <div className="bg-gray-50 rounded-lg p-3 space-y-1 max-h-32 overflow-y-auto">
                {detectedHype.messages.map((msg) => (
                  <div key={msg.id} className="text-sm">
                    <span className="text-muted text-xs">
                      {msg.timestamp.toLocaleTimeString()}
                    </span>
                    <span className="ml-2">{msg.message}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button onClick={handleGenerateClip} className="w-full">
              <Zap className="h-4 w-4 mr-2" />
              Generate 30s Clip
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Live Chat Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Live Chat Monitor</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 rounded-lg p-3 h-40 overflow-y-auto space-y-1">
            {mockChatMessages.slice(-8).map((msg) => (
              <div key={msg.id} className="text-sm">
                <span className="text-muted text-xs">
                  {msg.timestamp.toLocaleTimeString()}
                </span>
                <span className="ml-2">{msg.message}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default HypeDetector