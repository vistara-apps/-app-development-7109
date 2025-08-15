import React, { useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useClips } from '../contexts/ClipContext'
import Button from '../components/ui/Button'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { formatDate } from '../lib/utils'
import { Video, Download, Share2, Eye, Filter, Search } from 'lucide-react'
import Input from '../components/ui/Input'

const ClipsPage = () => {
  const { user } = useAuth()
  const { clips, fetchClips, loading } = useClips()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedClip, setSelectedClip] = useState(null)

  useEffect(() => {
    if (user) {
      fetchClips(user.id)
    }
  }, [user, fetchClips])

  const filteredClips = clips.filter(clip => {
    const matchesSearch = clip.clipId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || clip.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleDownload = (clip) => {
    const link = document.createElement('a')
    link.href = clip.url
    link.download = `hypeclip-${clip.clipId}.mp4`
    link.click()
  }

  const handleShare = (clip) => {
    if (navigator.share) {
      navigator.share({
        title: 'Check out my viral moment!',
        text: 'Created with HypeClip AI',
        url: clip.url,
      })
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(clip.url)
      alert('Clip URL copied to clipboard!')
    }
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-text mb-4">Please sign in to view your clips</h1>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text">My Clips</h1>
          <p className="text-muted">Manage and share your generated clips</p>
        </div>
        <div className="text-sm text-muted">
          {clips.length} total clips
        </div>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" />
                <Input
                  placeholder="Search clips..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border rounded-md px-3 py-2 text-sm"
              >
                <option value="all">All Status</option>
                <option value="generated">Generated</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Clips Grid */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-muted">Loading clips...</p>
        </div>
      ) : filteredClips.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Video className="h-12 w-12 text-muted mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text mb-2">No clips found</h3>
            <p className="text-muted mb-4">
              {clips.length === 0 
                ? "You haven't created any clips yet. Connect your stream and start detecting hype moments!"
                : "No clips match your current filters. Try adjusting your search or filter criteria."
              }
            </p>
            {clips.length === 0 && (
              <Button onClick={() => window.location.href = '/dashboard'}>
                Go to Dashboard
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClips.map((clip) => (
            <Card key={clip.clipId} className="overflow-hidden">
              <div className="aspect-video bg-gray-100 relative">
                {/* Mock Video Thumbnail */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Eye className="h-12 w-12 text-muted" />
                </div>
                <div className="absolute top-2 right-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    clip.status === 'generated' 
                      ? 'bg-green-100 text-green-800' 
                      : clip.status === 'processing'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {clip.status}
                  </span>
                </div>
                <div className="absolute bottom-2 left-2 bg-black/75 text-white text-xs px-2 py-1 rounded">
                  0:30
                </div>
              </div>
              
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div>
                    <h3 className="font-medium text-sm text-text">
                      Clip {clip.clipId.slice(0, 8)}
                    </h3>
                    <p className="text-xs text-muted">
                      {formatDate(clip.creationTimestamp)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>30 seconds</span>
                    <span>1080p MP4</span>
                  </div>

                  {clip.status === 'generated' && (
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDownload(clip)}
                        className="flex-1"
                      >
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleShare(clip)}
                        className="flex-1"
                      >
                        <Share2 className="h-3 w-3 mr-1" />
                        Share
                      </Button>
                    </div>
                  )}

                  {clip.status === 'pending' && (
                    <Button size="sm" className="w-full" disabled>
                      Processing...
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Clip Details Modal */}
      {selectedClip && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Clip Details</CardTitle>
                <button
                  onClick={() => setSelectedClip(null)}
                  className="text-muted hover:text-text"
                >
                  ✕
                </button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Video Preview */}
              <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                <Eye className="h-16 w-16 text-muted" />
              </div>

              {/* Clip Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted">Clip ID:</span>
                  <div className="font-medium">{selectedClip.clipId}</div>
                </div>
                <div>
                  <span className="text-muted">Status:</span>
                  <div className="font-medium">{selectedClip.status}</div>
                </div>
                <div>
                  <span className="text-muted">Created:</span>
                  <div className="font-medium">{formatDate(selectedClip.creationTimestamp)}</div>
                </div>
                <div>
                  <span className="text-muted">Duration:</span>
                  <div className="font-medium">30 seconds</div>
                </div>
              </div>

              {/* Actions */}
              {selectedClip.status === 'generated' && (
                <div className="flex space-x-3 pt-4 border-t">
                  <Button
                    variant="outline"
                    onClick={() => handleDownload(selectedClip)}
                    className="flex-1"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button
                    onClick={() => handleShare(selectedClip)}
                    className="flex-1"
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

export default ClipsPage