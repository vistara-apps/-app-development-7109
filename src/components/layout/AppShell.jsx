import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { Zap, Video, Settings, CreditCard, Menu, User, LogOut, X, ChevronDown } from 'lucide-react'
import Button from '../ui/Button'

const AppShell = ({ children }) => {
  const { user, signOut } = useAuth()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  
  // Close mobile menu when location changes
  useEffect(() => {
    setMobileMenuOpen(false)
    setUserMenuOpen(false)
  }, [location])

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuOpen || userMenuOpen) {
        // Check if the click is outside the menus
        if (!event.target.closest('.mobile-menu') && 
            !event.target.closest('.mobile-menu-button') &&
            !event.target.closest('.user-menu') &&
            !event.target.closest('.user-menu-button')) {
          setMobileMenuOpen(false)
          setUserMenuOpen(false)
        }
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [mobileMenuOpen, userMenuOpen])

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Zap },
    { name: 'Clips', href: '/clips', icon: Video },
    { name: 'Settings', href: '/settings', icon: Settings },
    { name: 'Pricing', href: '/pricing', icon: CreditCard },
  ]

  const handleSignOut = async () => {
    await signOut()
    setUserMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Header */}
      <header className="bg-surface shadow-card border-b sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <Zap className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold text-text">HypeClip AI</span>
            </Link>

            {/* Desktop Navigation */}
            {user && (
              <nav className="hidden md:flex space-x-4">
                {navigation.map((item) => {
                  const Icon = item.icon
                  const isActive = location.pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-250 ease-standard ${
                        isActive
                          ? 'bg-primary text-white shadow-sm'
                          : 'text-muted hover:text-text hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </Link>
                  )
                })}
              </nav>
            )}

            {/* User Menu & Mobile Menu Button */}
            <div className="flex items-center space-x-2">
              {user ? (
                <div className="relative">
                  <button 
                    className="flex items-center space-x-2 text-sm px-3 py-2 rounded-md hover:bg-gray-100 user-menu-button"
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                  >
                    <User className="h-4 w-4 text-muted" />
                    <span className="text-muted hidden sm:inline-block">{user.email}</span>
                    <ChevronDown className={`h-4 w-4 text-muted transition-transform duration-250 ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {/* User Dropdown Menu */}
                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-surface rounded-md shadow-elevated border border-gray-200 py-1 z-50 user-menu animate-fade-in">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-sm font-medium text-text">{user.email}</p>
                        <p className="text-xs text-muted">Free Plan</p>
                      </div>
                      <Link to="/settings" className="block px-4 py-2 text-sm text-text hover:bg-gray-100">
                        Account Settings
                      </Link>
                      <button 
                        onClick={handleSignOut}
                        className="w-full text-left px-4 py-2 text-sm text-error hover:bg-gray-100 flex items-center"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link to="/login">
                    <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/signup">
                    <Button size="sm">
                      Get Started
                    </Button>
                  </Link>
                </div>
              )}
              
              {/* Mobile menu button */}
              {user && (
                <button
                  className="md:hidden p-2 rounded-md text-muted hover:text-text hover:bg-gray-100 mobile-menu-button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? (
                    <X className="h-6 w-6" />
                  ) : (
                    <Menu className="h-6 w-6" />
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
        
        {/* Mobile Navigation Menu */}
        {user && mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 mobile-menu animate-fade-in">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-md text-base font-medium ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-muted hover:text-text hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Zap className="h-6 w-6 text-accent" />
              <span className="text-lg font-semibold text-text">HypeClip AI</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <div className="flex space-x-4">
                <a href="#" className="text-muted hover:text-text text-sm">Privacy</a>
                <a href="#" className="text-muted hover:text-text text-sm">Terms</a>
                <a href="#" className="text-muted hover:text-text text-sm">Help</a>
              </div>
              <p className="text-muted text-sm">
                © 2024 HypeClip AI
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default AppShell
