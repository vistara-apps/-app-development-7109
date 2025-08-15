import React, { createContext, useContext, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { analyzeHypeMoment } from '../lib/openai'

const ClipContext = createContext({})

export const useClips = () => {
  const context = useContext(ClipContext)
  if (!context) {
    throw new Error('useClips must be used within a ClipProvider')
  }
  return context
}

export const ClipProvider = ({ children }) => {
  const [clips, setClips] = useState([])
  const [loading, setLoading] = useState(false)
  const [streamSession, setStreamSession] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const fetchClips = useCallback(async (userId) => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('clips')
        .select('*')
        .eq('userId', userId)
        .order('creationTimestamp', { ascending: false })
      
      if (error) throw error
      setClips(data || [])
    } catch (error) {
      console.error('Error fetching clips:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  const createClip = useCallback(async (clipData) => {
    try {
      const { data, error } = await supabase
        .from('clips')
        .insert([clipData])
        .select()
      
      if (error) throw error
      setClips(prev => [data[0], ...prev])
      return data[0]
    } catch (error) {
      console.error('Error creating clip:', error)
      throw error
    }
  }, [])

  const analyzeStreamChat = useCallback(async (chatMessages) => {
    setIsAnalyzing(true)
    try {
      const analysis = await analyzeHypeMoment(chatMessages)
      return analysis
    } catch (error) {
      console.error('Error analyzing stream chat:', error)
      return { isHypeMoment: false, confidence: 0, reason: 'Analysis failed' }
    } finally {
      setIsAnalyzing(false)
    }
  }, [])

  const startStreamSession = useCallback(async (streamUrl, userId) => {
    const session = {
      streamSessionId: crypto.randomUUID(),
      userId,
      streamUrl,
      startTime: new Date().toISOString(),
      chatLog: [],
    }
    setStreamSession(session)
    return session
  }, [])

  const endStreamSession = useCallback(async () => {
    if (streamSession) {
      try {
        const { error } = await supabase
          .from('stream_sessions')
          .insert([{
            ...streamSession,
            endTime: new Date().toISOString(),
          }])
        
        if (error) throw error
      } catch (error) {
        console.error('Error saving stream session:', error)
      }
    }
    setStreamSession(null)
  }, [streamSession])

  const value = {
    clips,
    loading,
    streamSession,
    isAnalyzing,
    fetchClips,
    createClip,
    analyzeStreamChat,
    startStreamSession,
    endStreamSession,
  }

  return (
    <ClipContext.Provider value={value}>
      {children}
    </ClipContext.Provider>
  )
}