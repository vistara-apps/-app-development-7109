import React, { useState } from 'react'
import { useClips } from '../../contexts/ClipContext'
import { useAuth } from '../../contexts/AuthContext'
import Button from '../ui/Button'
import Input from '../ui/Input'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Alert, AlertDescription } from '../ui/Alert'
import { Play, Square, Wifi } from 'lucide-react'

const StreamConnector = () => {
  const [streamUrl, setStreamUrl] = useState('')
  const [isConnected, setIsConnected] = useState(false)
  const [error, setError] = useState('')
  const { user } = useAuth()
  const { streamSession, startStreamSession, endStreamSession } = useClips()

  const handleConnect = async () => {
    if (!streamUrl.trim()) {
      setError('Please enter a valid stream URL')
      return
    }

    try {
      setError('')
      await startStreamSession(streamUrl, user.id)
      setIsConnected(true)
    } catch (err) {
      setError('Failed to connect to stream')
    }
  }

  const handleDisconnect = async () => {
    try {
      await endStreamSession()
      setIsConnected(false)
      setStreamUrl('')
    } catch (err) {
      setError('Failed to disconnect from stream')
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Wifi className="h-5 w-5" />
          <span>Stream Connection</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="error">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {!isConnected ? (
          <div className="space-y-4">
            <div>
              <label htmlFor="streamUrl" className="block text-sm font-medium text-text mb-1">
                Stream URL
              </label>
              <Input
                id="streamUrl"
                type="url"
                value={streamUrl}
                onChange={(e) => setStreamUrl(e.target.value)}
                placeholder="https://twitch.tv/yourstream or https://youtube.com/watch?v=..."
              />
            </div>
            <Button onClick={handleConnect} className="w-full">
              <Play className="h-4 w-4 mr-2" />
              Connect to Stream
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <Alert variant="success">
              <AlertDescription>
                Connected to stream: {streamSession?.streamUrl}
              </AlertDescription>
            </Alert>
            <Button onClick={handleDisconnect} variant="outline" className="w-full">
              <Square className="h-4 w-4 mr-2" />
              Disconnect
            </Button>
          </div>
        )}

        {isConnected && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-sm mb-2">AI Monitoring Active</h4>
            <p className="text-sm text-muted">
              HypeClip AI is now analyzing your stream chat for peak engagement moments. 
              You'll be notified when viral-worthy moments are detected!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default StreamConnector