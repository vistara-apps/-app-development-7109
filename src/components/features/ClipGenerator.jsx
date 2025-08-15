import React, { useState } from 'react'
import Button from '../ui/Button'
import Progress from '../ui/Progress'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Download, Share2, Eye, Clock } from 'lucide-react'

const ClipGenerator = ({ clip, onShare, onDownload }) => {
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationProgress, setGenerationProgress] = useState(0)

  const handleGenerate = async () => {
    setIsGenerating(true)
    setGenerationProgress(0)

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
  }

  if (!clip) {
    return (
      <Card>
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
        {clip.status === 'pending' && (
          <div className="space-y-4">
            <p className="text-sm text-muted">
              Ready to generate clip from detected hype moment
            </p>
            <Button onClick={handleGenerate} className="w-full" disabled={isGenerating}>
              {isGenerating ? 'Generating...' : 'Generate 30s Clip'}
            </Button>
          </div>
        )}

        {isGenerating && (
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Generating clip...</span>
              <span>{generationProgress}%</span>
            </div>
            <Progress value={generationProgress} />
            <div className="text-xs text-muted">
              {generationProgress < 30 && "Extracting video segment..."}
              {generationProgress >= 30 && generationProgress < 70 && "Optimizing audio..."}
              {generationProgress >= 70 && generationProgress < 95 && "Adding effects..."}
              {generationProgress >= 95 && "Finalizing..."}
            </div>
          </div>
        )}

        {clip.status === 'generated' && (
          <div className="space-y-4">
            {/* Mock Video Preview */}
            <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Eye className="h-12 w-12 text-muted mx-auto mb-2" />
                <p className="text-sm text-muted">30-second clip preview</p>
                <p className="text-xs text-muted">
                  {new Date(clip.startTime).toLocaleTimeString()} - 
                  {new Date(clip.endTime).toLocaleTimeString()}
                </p>
              </div>
            </div>

            {/* Clip Actions */}
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={() => onDownload?.(clip)} className="w-full">
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
              <Button onClick={() => onShare?.(clip)} className="w-full">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>

            {/* Clip Metadata */}
            <div className="pt-4 border-t space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Duration:</span>
                <span>30 seconds</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Quality:</span>
                <span>1080p</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Format:</span>
                <span>MP4</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default ClipGenerator