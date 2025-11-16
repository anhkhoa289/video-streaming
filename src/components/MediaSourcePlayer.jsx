import { useEffect, useRef, useState } from 'react'
import Player from 'xgplayer'

const MediaSourcePlayer = () => {
  const playerRef = useRef(null)
  const containerRef = useRef(null)
  const mediaSourceRef = useRef(null)
  const sourceBufferRef = useRef(null)
  const [status, setStatus] = useState('Initializing...')

  useEffect(() => {
    let player = null

    const initPlayer = async () => {
      if (!containerRef.current) return

      try {
        // Check if MediaSource is supported
        if (!window.MediaSource) {
          setStatus('MediaSource API is not supported in this browser')
          return
        }

        setStatus('Creating MediaSource...')

        // Create MediaSource
        const mediaSource = new MediaSource()
        mediaSourceRef.current = mediaSource

        // Create object URL for MediaSource
        const videoUrl = URL.createObjectURL(mediaSource)

        // Initialize XGPlayer with MediaSource URL
        player = new Player({
          el: containerRef.current,
          url: videoUrl,
          width: '100%',
          height: '500px',
          playbackRate: [0.5, 0.75, 1, 1.5, 2],
          defaultPlaybackRate: 1,
          volume: 0.6,
          autoplay: false,
          videoInit: true,
          lang: 'en',
        })

        playerRef.current = player

        // Handle MediaSource events
        mediaSource.addEventListener('sourceopen', async () => {
          setStatus('MediaSource opened, loading video...')

          try {
            // Add source buffer
            const mimeCodec = 'video/mp4; codecs="avc1.42E01E, mp4a.40.2"'

            if (!MediaSource.isTypeSupported(mimeCodec)) {
              setStatus('MIME type not supported: ' + mimeCodec)
              return
            }

            const sourceBuffer = mediaSource.addSourceBuffer(mimeCodec)
            sourceBufferRef.current = sourceBuffer

            // Fetch video data
            setStatus('Fetching video data...')
            const response = await fetch(
              'https://sf1-cdn-tos.huoshanstatic.com/obj/media-fe/xgplayer_doc_video/mp4/xgplayer-demo-360p.mp4'
            )

            if (!response.ok) {
              throw new Error('Failed to fetch video')
            }

            const videoData = await response.arrayBuffer()
            setStatus('Video data loaded, buffering...')

            // Append data to source buffer
            sourceBuffer.addEventListener('updateend', () => {
              if (!sourceBuffer.updating && mediaSource.readyState === 'open') {
                mediaSource.endOfStream()
                setStatus('Ready to play - Media Source API active')
              }
            })

            sourceBuffer.appendBuffer(videoData)
          } catch (error) {
            setStatus('Error: ' + error.message)
            console.error('MediaSource error:', error)
          }
        })

        mediaSource.addEventListener('sourceended', () => {
          setStatus('MediaSource ended')
        })

        mediaSource.addEventListener('sourceclose', () => {
          setStatus('MediaSource closed')
        })

      } catch (error) {
        setStatus('Initialization error: ' + error.message)
        console.error('Player initialization error:', error)
      }
    }

    initPlayer()

    // Cleanup function
    return () => {
      if (playerRef.current) {
        playerRef.current.destroy()
        playerRef.current = null
      }

      if (mediaSourceRef.current) {
        if (mediaSourceRef.current.readyState === 'open') {
          try {
            mediaSourceRef.current.endOfStream()
          } catch (e) {
            console.error('Error ending stream:', e)
          }
        }
        mediaSourceRef.current = null
      }

      sourceBufferRef.current = null
    }
  }, [])

  return (
    <div>
      <h2>XGPlayer with Media Source API</h2>
      <p style={{ marginBottom: '0.5rem', color: '#888' }}>
        Advanced video streaming using Media Source Extensions
      </p>
      <div style={{
        marginBottom: '1rem',
        padding: '0.5rem',
        backgroundColor: '#1a1a1a',
        borderRadius: '4px',
        fontSize: '0.9rem'
      }}>
        Status: <span style={{ color: '#4ade80' }}>{status}</span>
      </div>
      <div ref={containerRef}></div>
    </div>
  )
}

export default MediaSourcePlayer
