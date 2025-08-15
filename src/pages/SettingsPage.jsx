import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Alert, AlertDescription } from '../components/ui/Alert'
import { User, Bell, Key, Trash2, Save } from 'lucide-react'

const SettingsPage = () => {
  const { user, signOut } = useAuth()
  const [settings, setSettings] = useState({
    notifications: {
      hypeDetected: true,
      clipGenerated: true,
      socialShared: false,
    },
    preferences: {
      autoGenerate: false,
      clipLength: 30,
      quality: '1080p',
    },
    social: {
      tiktok: '',
      instagram: '',
      youtube: '',
      twitter: '',
    }
  })
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    // Save settings logic would go here
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleDeleteAccount = () => {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      // Delete account logic would go here
      signOut()
    }
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-text mb-4">Please sign in to access settings</h1>
      </div>
    )
  }

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-text">Settings</h1>
        <p className="text-muted">Manage your account and preferences</p>
      </div>

      {saved && (
        <Alert variant="success">
          <AlertDescription>Settings saved successfully!</AlertDescription>
        </Alert>
      )}

      {/* Account Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="h-5 w-5" />
            <span>Account Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text mb-1">
                Email
              </label>
              <Input
                type="email"
                value={user.email}
                disabled
                className="bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text mb-1">
                Subscription Plan
              </label>
              <Input
                value="Free"
                disabled
                className="bg-gray-50"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="h-5 w-5" />
            <span>Notifications</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {Object.entries(settings.notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-sm font-medium text-text">
                  {key === 'hypeDetected' && 'Hype Moment Detected'}
                  {key === 'clipGenerated' && 'Clip Generated'}
                  {key === 'socialShared' && 'Social Media Shared'}
                </span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={(e) => setSettings(prev => ({
                      ...prev,
                      notifications: {
                        ...prev.notifications,
                        [key]: e.target.checked
                      }
                    }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Clip Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Key className="h-5 w-5" />
            <span>Clip Preferences</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text mb-1">
                Default Clip Length (seconds)
              </label>
              <select
                value={settings.preferences.clipLength}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  preferences: {
                    ...prev.preferences,
                    clipLength: parseInt(e.target.value)
                  }
                }))}
                className="w-full border rounded-md px-3 py-2 text-sm"
              >
                <option value={15}>15 seconds</option>
                <option value={30}>30 seconds</option>
                <option value={60}>60 seconds</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text mb-1">
                Video Quality
              </label>
              <select
                value={settings.preferences.quality}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  preferences: {
                    ...prev.preferences,
                    quality: e.target.value
                  }
                }))}
                className="w-full border rounded-md px-3 py-2 text-sm"
              >
                <option value="720p">720p</option>
                <option value="1080p">1080p</option>
                <option value="4k">4K (Pro plan)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm font-medium text-text">Auto-generate clips</span>
              <p className="text-xs text-muted">Automatically create clips when hype is detected</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.preferences.autoGenerate}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  preferences: {
                    ...prev.preferences,
                    autoGenerate: e.target.checked
                  }
                }))}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/25 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Social Media Connections */}
      <Card>
        <CardHeader>
          <CardTitle>Social Media Connections</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(settings.social).map(([platform, handle]) => (
              <div key={platform}>
                <label className="block text-sm font-medium text-text mb-1 capitalize">
                  {platform} Handle
                </label>
                <Input
                  placeholder={`@your${platform}handle`}
                  value={handle}
                  onChange={(e) => setSettings(prev => ({
                    ...prev,
                    social: {
                      ...prev.social,
                      [platform]: e.target.value
                    }
                  }))}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <Button onClick={handleSave} className="flex items-center space-x-2">
          <Save className="h-4 w-4" />
          <span>Save Settings</span>
        </Button>

        <Button
          variant="outline"
          onClick={handleDeleteAccount}
          className="flex items-center space-x-2 text-red-600 hover:text-red-700 hover:bg-red-50"
        >
          <Trash2 className="h-4 w-4" />
          <span>Delete Account</span>
        </Button>
      </div>
    </div>
  )
}

export default SettingsPage