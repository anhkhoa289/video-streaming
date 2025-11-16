import { useEffect, useRef } from 'react'
import Player from 'xgplayer'

const VideoPlayer = () => {
  const playerRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    // Initialize XGPlayer
    if (containerRef.current && !playerRef.current) {
      playerRef.current = new Player({
        el: containerRef.current,
        url: 'https://sf1-cdn-tos.huoshanstatic.com/obj/media-fe/xgplayer_doc_video/mp4/xgplayer-demo-360p.mp4',
        poster: 'https://via.placeholder.com/800x450?text=Video+Player',
        width: '100%',
        height: '500px',
        playbackRate: [0.5, 0.75, 1, 1.5, 2],
        defaultPlaybackRate: 1,
        pip: true,
        screenshot: true,
        volume: 0.6,
        autoplay: false,
        videoInit: true,
        // Plugin configuration
        lang: 'en',
      })
    }

    // Cleanup function
    return () => {
      if (playerRef.current) {
        playerRef.current.destroy()
        playerRef.current = null
      }
    }
  }, [])

  return (
    <div>
      <h2>XGPlayer - Basic Video Player</h2>
      <p style={{ marginBottom: '1rem', color: '#888' }}>
        Standard video playback with XGPlayer features
      </p>
      <div ref={containerRef}></div>
    </div>
  )
}

export default VideoPlayer
