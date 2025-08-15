import React, { useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useClips } from '../contexts/ClipContext'
import StreamConnector from '../components/features/StreamConnector'
import HypeDetector from '../components/features/HypeDetector'
import ClipGenerator from '../components/features/ClipGenerator'
import SocialSharing from '../components/features/SocialSharing'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { TrendingUp, Video, Share2, Clock } from 'lucide-react'

const DashboardPage = () => {
  const { user } = useAuth()
  const { clips, fetchClips, streamSession } = useClips()
  const [activeClip, setActiveClip] = useState(null)

  useEffect(() => {
    if (user) {
      fetchClips(user.id)
    }
  }, [user, fetchClips])

  useEffect(() => {
    // Set the most recent clip as active
    if (clips.length > 0) {
      setActiveClip(clips[0])
    }
  }, [clips])

  const handleClipShare = (clip) => {
    console.log('Sharing clip:', clip)
    // Handle social sharing logic
  }

  const handleClipDownload = (clip) => {
    console.log('Downloading clip:', clip)
    // Handle download logic
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-text mb-4">Please sign in to access your dashboard</h1>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-text">Creator Dashboard</h1>
        <p className="text-muted">
          Connect your stream, detect hype moments, and create viral clips
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="text-center py-6">
            <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-text">{clips.length}</div>
            <div className="text-sm text-muted">Total Clips</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="text-center py-6">
            <Video className="h-8 w-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-text">
              {clips.filter(c => c.status === 'generated').length}
            </div>
            <div className="text-sm text-muted">Ready to Share</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="text-center py-6">
            <Share2 className="h-8 w-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-text">
              {clips.filter(c => c.socialShareStatus === 'shared').length}
            </div>
            <div className="text-sm text-muted">Shared</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="text-center py-6">
            <Clock className="h-8 w-8 text-muted mx-auto mb-2" />
            <div className="text-2xl font-bold text-text">
              {streamSession ? 'Live' : 'Offline'}
            </div>
            <div className="text-sm text-muted">Stream Status</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          <StreamConnector />
          <HypeDetector />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <ClipGenerator
            clip={activeClip}
            onShare={handleClipShare}
            onDownload={handleClipDownload}
          />
          <SocialSharing clip={activeClip} />
        </div>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          {clips.length === 0 ? (
            <div className="text-center py-8">
              <Clock className="h-12 w-12 text-muted mx-auto mb-4" />
              <p className="text-muted">No clips generated yet</p>
              <p className="text-sm text-muted mt-2">
                Connect to a stream to start detecting hype moments
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {clips.slice(0, 5).map((clip) => (
                <div
                  key={clip.clipId}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                  onClick={() => setActiveClip(clip)}
                >
                  <div className="flex items-center space-x-3">
                    <Video className="h-5 w-5 text-primary" />
                    <div>
                      <div className="font-medium text-sm">Clip {clip.clipId.slice(0, 8)}</div>
                      <div className="text-xs text-muted">
                        {new Date(clip.creationTimestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      clip.status === 'generated' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {clip.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default DashboardPage