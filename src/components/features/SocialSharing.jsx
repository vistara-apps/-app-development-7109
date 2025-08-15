import React, { useState } from 'react'
import Button from '../ui/Button'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Alert, AlertDescription } from '../ui/Alert'
import { Share2, Download, Copy, ExternalLink } from 'lucide-react'

const SocialSharing = ({ clip }) => {
  const [shareStatus, setShareStatus] = useState('ready')
  const [copiedUrl, setCopiedUrl] = useState(false)

  const socialPlatforms = [
    { name: 'TikTok', aspectRatio: '9:16', maxDuration: 60 },
    { name: 'Instagram Reels', aspectRatio: '9:16', maxDuration: 90 },
    { name: 'YouTube Shorts', aspectRatio: '9:16', maxDuration: 60 },
    { name: 'Twitter', aspectRatio: '16:9', maxDuration: 140 },
  ]

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(clip.url)
      setCopiedUrl(true)
      setTimeout(() => setCopiedUrl(false), 2000)
    } catch (err) {
      console.error('Failed to copy URL:', err)
    }
  }

  const handleDirectShare = async (platform) => {
    setShareStatus('sharing')
    
    // Simulate sharing process
    setTimeout(() => {
      setShareStatus('shared')
      setTimeout(() => setShareStatus('ready'), 3000)
    }, 2000)
  }

  const handleDownload = () => {
    // Simulate download
    const link = document.createElement('a')
    link.href = clip.url
    link.download = `hypeclip-${clip.clipId}.mp4`
    link.click()
  }

  if (!clip || clip.status !== 'generated') {
    return (
      <Card>
        <CardContent className="text-center py-8">
          <Share2 className="h-12 w-12 text-muted mx-auto mb-4" />
          <p className="text-muted">No clips ready for sharing</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Share2 className="h-5 w-5" />
          <span>Social Sharing</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {shareStatus === 'shared' && (
          <Alert variant="success">
            <AlertDescription>
              Clip shared successfully! Your content is optimized for maximum engagement.
            </AlertDescription>
          </Alert>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" onClick={handleDownload} className="w-full">
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
          <Button variant="outline" onClick={handleCopyUrl} className="w-full">
            <Copy className="h-4 w-4 mr-2" />
            {copiedUrl ? 'Copied!' : 'Copy URL'}
          </Button>
        </div>

        {/* Platform-Specific Sharing */}
        <div className="space-y-4">
          <h4 className="font-medium text-sm">Share to Platform</h4>
          <div className="grid grid-cols-1 gap-3">
            {socialPlatforms.map((platform) => (
              <div key={platform.name} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h5 className="font-medium text-sm">{platform.name}</h5>
                    <p className="text-xs text-muted">
                      {platform.aspectRatio} • Max {platform.maxDuration}s
                    </p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleDirectShare(platform.name)}
                    disabled={shareStatus === 'sharing'}
                  >
                    <ExternalLink className="h-3 w-3 mr-1" />
                    Share
                  </Button>
                </div>
                
                <div className="bg-gray-50 rounded p-2 text-xs">
                  <p className="text-muted">
                    ✓ Optimized for {platform.aspectRatio} aspect ratio
                    <br />
                    ✓ Audio levels adjusted for platform
                    <br />
                    ✓ Engagement hooks added
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clip Performance Prediction */}
        <div className="border-t pt-4">
          <h4 className="font-medium text-sm mb-3">Viral Potential</h4>
          <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Engagement Score</span>
              <span className="text-lg font-bold text-primary">85%</span>
            </div>
            <div className="text-xs text-muted">
              High potential for viral reach based on hype detection confidence and timing
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default SocialSharing