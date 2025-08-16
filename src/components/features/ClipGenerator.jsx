import React, { useState } from 'react'
import Button from '../ui/Button'
import Progress from '../ui/Progress'
import { Card, CardHeader, CardTitle, CardContent, CardActions } from '../ui/Card'
import { Download, Share2, Eye, Clock, AlertTriangle, RefreshCw } from 'lucide-react'
import { Alert, AlertDescription } from '../ui/Alert'
import Skeleton, { CardSkeleton } from '../ui/Skeleton'

const ClipGenerator = ({ clip, onShare, onDownload, isLoading, error }) => {
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationProgress, setGenerationProgress] = useState(0)
  const [generationError, setGenerationError] = useState(null)

  const handleGenerate = async () => {
    try {
      setIsGenerating(true)
      setGenerationProgress(0)
      setGenerationError(null)

      // Simulate clip generation process
      const progressInterval = setInterval(() => {
        setGenerationProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval)
            setIsGenerating(false)
            return 100
          }
          return prev + 5
        })
      }, 200)
    } catch (error) {
      setGenerationError("Failed to generate clip. Please try again.")
      setIsGenerating(false)
    }
  }

  const handleRetry = () => {
    setGenerationError(null)
    handleGenerate()
  }

  // Loading state
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-7 w-40" variant="title" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="aspect-video w-full" variant="image" />
          <div className="grid grid-cols-2 gap-3">
            <Skeleton className="h-10" variant="button" />
            <Skeleton className="h-10" variant="button" />
          </div>
          <div className="pt-4 border-t space-y-2">
            <Skeleton className="h-4 w-full" variant="text" />
            <Skeleton className="h-4 w-full" variant="text" />
            <Skeleton className="h-4 w-full" variant="text" />
          </div>
        </CardContent>
      </Card>
    )
  }

  // Error state
  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Clip Generator</CardTitle>
        </CardHeader>
        <CardContent>
          <Alert variant="error" className="mb-4">
            <AlertDescription>
              {error}
            </AlertDescription>
          </Alert>
          <Button 
            variant="outline" 
            className="w-full" 
            onClick={() => window.location.reload()}
            withIcon
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </CardContent>
      </Card>
    )
  }

  // Empty state
  if (!clip) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Clip Generator</CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <Clock className="h-12 w-12 text-muted mx-auto mb-4" />
          <p className="text-muted">No clips to generate yet</p>
          <p className="text-sm text-muted mt-2">
            Connect to a stream and wait for hype moments to be detected
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Clip Generator</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Generation error state */}
        {generationError && (
          <Alert variant="error" className="mb-4">
            <AlertDescription>
              {generationError}
            </AlertDescription>
          </Alert>
        )}

        {/* Pending state */}
        {clip.status === 'pending' && !isGenerating && (
          <div className="space-y-4">
            <p className="text-sm text-muted">
              Ready to generate clip from detected hype moment
            </p>
            <Button 
              onClick={handleGenerate} 
              fullWidth 
              disabled={isGenerating}
              withIcon
            >
              <Eye className="h-4 w-4" />
              Generate 30s Clip
            </Button>
          </div>
        )}

        {/* Generating state */}
        {isGenerating && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex justify-between text-sm">
              <span className="font-medium">Generating clip...</span>
              <span className="font-medium">{generationProgress}%</span>
            </div>
            <Progress value={generationProgress} />
            <div className="text-sm text-muted">
              {generationProgress < 30 && "Extracting video segment..."}
              {generationProgress >= 30 && generationProgress < 70 && "Optimizing audio..."}
              {generationProgress >= 70 && generationProgress < 95 && "Adding effects..."}
              {generationProgress >= 95 && "Finalizing..."}
            </div>
            
            {generationError && (
              <Button 
                onClick={handleRetry} 
                variant="outline" 
                fullWidth
                withIcon
              >
                <RefreshCw className="h-4 w-4" />
                Retry
              </Button>
            )}
          </div>
        )}

        {/* Generated state */}
        {clip.status === 'generated' && (
          <div className="space-y-4 animate-fade-in">
            {/* Mock Video Preview */}
            <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden shadow-sm hover:shadow-md transition-all duration-250">
              <div className="text-center p-4">
                <Eye className="h-12 w-12 text-muted mx-auto mb-2" />
                <p className="text-sm font-medium text-text">30-second clip preview</p>
                <p className="text-xs text-muted mt-1">
                  {new Date(clip.startTime).toLocaleTimeString()} - 
                  {new Date(clip.endTime).toLocaleTimeString()}
                </p>
              </div>
            </div>

            {/* Clip Actions */}
            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="outline" 
                onClick={() => onDownload?.(clip)} 
                fullWidth
                withIcon
              >
                <Download className="h-4 w-4" />
                Download
              </Button>
              <Button 
                onClick={() => onShare?.(clip)} 
                fullWidth
                withIcon
              >
                <Share2 className="h-4 w-4" />
                Share
              </Button>
            </div>

            {/* Clip Metadata */}
            <div className="pt-4 border-t space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Duration:</span>
                <span className="font-medium">30 seconds</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Quality:</span>
                <span className="font-medium">1080p</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Format:</span>
                <span className="font-medium">MP4</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default ClipGenerator
