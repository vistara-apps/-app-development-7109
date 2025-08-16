import React, { useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useClips } from '../contexts/ClipContext'
import StreamConnector from '../components/features/StreamConnector'
import HypeDetector from '../components/features/HypeDetector'
import ClipGenerator from '../components/features/ClipGenerator'
import SocialSharing from '../components/features/SocialSharing'
import { Card, CardHeader, CardTitle, CardContent, CardActions, CardDescription } from '../components/ui/Card'
import { TrendingUp, Video, Share2, Clock, Zap, ChevronRight, AlertTriangle, Loader } from 'lucide-react'
import Button from '../components/ui/Button'
import { Alert, AlertDescription } from '../components/ui/Alert'
import Skeleton, { StatsSkeleton } from '../components/ui/Skeleton'

const DashboardPage = () => {
  const { user } = useAuth()
  const { clips, fetchClips, streamSession, isLoading, error } = useClips()
  const [activeClip, setActiveClip] = useState(null)
  const [isClipsLoading, setIsClipsLoading] = useState(true)

  useEffect(() => {
    if (user) {
      setIsClipsLoading(true)
      fetchClips(user.id)
        .finally(() => setIsClipsLoading(false))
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
      <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
        <AlertTriangle className="h-16 w-16 text-warning mb-4" />
        <h1 className="text-2xl font-bold text-text mb-2">Authentication Required</h1>
        <p className="text-muted max-w-md mb-6">
          Please sign in to access your creator dashboard and start generating clips
        </p>
        <div className="flex space-x-4">
          <Button variant="outline" size="lg" as="a" href="/login">
            Sign In
          </Button>
          <Button size="lg" as="a" href="/signup">
            Create Account
          </Button>
        </div>
      </div>
    )
  }

  // Global error state
  if (error && !isLoading) {
    return (
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-text">Creator Dashboard</h1>
        </div>
        
        <Alert variant="error" className="mb-8">
          <AlertDescription>
            {error || "There was an error loading your dashboard. Please try again."}
          </AlertDescription>
        </Alert>
        
        <Button 
          onClick={() => window.location.reload()}
          variant="outline"
          className="mx-auto block"
          withIcon
        >
          <Loader className="h-4 w-4" />
          Reload Dashboard
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-text">Creator Dashboard</h1>
          <p className="text-muted mt-1">
            Connect your stream, detect hype moments, and create viral clips
          </p>
        </div>
        
        {streamSession ? (
          <div className="flex items-center space-x-2 bg-success/10 text-success px-3 py-2 rounded-md">
            <div className="relative">
              <div className="h-3 w-3 rounded-full bg-success"></div>
              <div className="h-3 w-3 rounded-full bg-success absolute top-0 left-0 animate-ping opacity-75"></div>
            </div>
            <span className="font-medium">Stream Connected</span>
          </div>
        ) : (
          <div className="flex items-center space-x-2 bg-warning/10 text-warning px-3 py-2 rounded-md">
            <div className="h-3 w-3 rounded-full bg-warning"></div>
            <span className="font-medium">Stream Offline</span>
          </div>
        )}
      </div>

      {/* Stats Overview */}
      {isClipsLoading ? (
        <StatsSkeleton count={4} />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card variant="interactive" onClick={() => {}} className="transform transition-all hover:scale-105">
            <CardContent className="text-center py-6">
              <div className="bg-primary/10 rounded-full p-3 w-14 h-14 mx-auto mb-3 flex items-center justify-center">
                <TrendingUp className="h-7 w-7 text-primary" />
              </div>
              <div className="text-2xl font-bold text-text">{clips.length}</div>
              <div className="text-sm text-muted">Total Clips</div>
            </CardContent>
          </Card>
          
          <Card variant="interactive" onClick={() => {}} className="transform transition-all hover:scale-105">
            <CardContent className="text-center py-6">
              <div className="bg-accent/10 rounded-full p-3 w-14 h-14 mx-auto mb-3 flex items-center justify-center">
                <Video className="h-7 w-7 text-accent" />
              </div>
              <div className="text-2xl font-bold text-text">
                {clips.filter(c => c.status === 'generated').length}
              </div>
              <div className="text-sm text-muted">Ready to Share</div>
            </CardContent>
          </Card>
          
          <Card variant="interactive" onClick={() => {}} className="transform transition-all hover:scale-105">
            <CardContent className="text-center py-6">
              <div className="bg-primary/10 rounded-full p-3 w-14 h-14 mx-auto mb-3 flex items-center justify-center">
                <Share2 className="h-7 w-7 text-primary" />
              </div>
              <div className="text-2xl font-bold text-text">
                {clips.filter(c => c.socialShareStatus === 'shared').length}
              </div>
              <div className="text-sm text-muted">Shared</div>
            </CardContent>
          </Card>
          
          <Card variant="interactive" onClick={() => {}} className="transform transition-all hover:scale-105">
            <CardContent className="text-center py-6">
              <div className={`${streamSession ? 'bg-success/10' : 'bg-gray-100'} rounded-full p-3 w-14 h-14 mx-auto mb-3 flex items-center justify-center`}>
                <Clock className={`h-7 w-7 ${streamSession ? 'text-success' : 'text-muted'}`} />
              </div>
              <div className="text-2xl font-bold text-text">
                {streamSession ? 'Live' : 'Offline'}
              </div>
              <div className="text-sm text-muted">Stream Status</div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column - Stream Controls */}
        <div className="lg:col-span-5 space-y-6">
          <StreamConnector isLoading={isLoading} />
          <HypeDetector isLoading={isLoading} />
        </div>

        {/* Right Column - Clip Generation */}
        <div className="lg:col-span-7 space-y-6">
          <ClipGenerator
            clip={activeClip}
            onShare={handleClipShare}
            onDownload={handleClipDownload}
            isLoading={isClipsLoading}
          />
          <SocialSharing 
            clip={activeClip}
            isLoading={isClipsLoading} 
          />
        </div>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest clips and hype moments</CardDescription>
          </div>
          {clips.length > 5 && (
            <Button variant="ghost" size="sm" className="text-primary" withIcon>
              View All
              <ChevronRight className="h-4 w-4" />
            </Button>
          )}
        </CardHeader>
        <CardContent>
          {isClipsLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Skeleton className="h-10 w-10" variant="circle" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-32" variant="text" />
                      <Skeleton className="h-3 w-24" variant="text" />
                    </div>
                  </div>
                  <Skeleton className="h-6 w-16" variant="text" />
                </div>
              ))}
            </div>
          ) : clips.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-100">
              <Clock className="h-12 w-12 text-muted mx-auto mb-4" />
              <p className="font-medium text-text">No clips generated yet</p>
              <p className="text-sm text-muted mt-2 max-w-md mx-auto">
                Connect to a stream to start detecting hype moments and generating viral clips
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                withIcon
              >
                <Zap className="h-4 w-4" />
                Connect Stream
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {clips.slice(0, 5).map((clip) => (
                <div
                  key={clip.clipId}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-150"
                  onClick={() => setActiveClip(clip)}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${
                      clip.status === 'generated' ? 'bg-success/10' : 'bg-warning/10'
                    }`}>
                      <Video className={`h-5 w-5 ${
                        clip.status === 'generated' ? 'text-success' : 'text-warning'
                      }`} />
                    </div>
                    <div>
                      <div className="font-medium">Clip {clip.clipId.slice(0, 8)}</div>
                      <div className="text-xs text-muted">
                        {new Date(clip.creationTimestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      clip.status === 'generated' 
                        ? 'bg-success/10 text-success' 
                        : 'bg-warning/10 text-warning'
                    }`}>
                      {clip.status === 'generated' ? 'Ready' : 'Pending'}
                    </span>
                    <ChevronRight className="h-4 w-4 text-muted" />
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
