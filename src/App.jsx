import { useState } from 'react'
import VideoPlayer from './components/VideoPlayer'
import MediaSourcePlayer from './components/MediaSourcePlayer'
import './App.css'

function App() {
  const [activePlayer, setActivePlayer] = useState('xgplayer')

  return (
    <div className="App">
      <h1>Video Streaming Demo</h1>
      <p>ReactJS + Vite + XGPlayer + Media Source API</p>

      <div className="player-selector">
        <button
          onClick={() => setActivePlayer('xgplayer')}
          className={activePlayer === 'xgplayer' ? 'active' : ''}
        >
          XGPlayer Basic
        </button>
        <button
          onClick={() => setActivePlayer('mediasource')}
          className={activePlayer === 'mediasource' ? 'active' : ''}
        >
          XGPlayer + Media Source API
        </button>
      </div>

      <div className="player-container">
        {activePlayer === 'xgplayer' && <VideoPlayer />}
        {activePlayer === 'mediasource' && <MediaSourcePlayer />}
      </div>
    </div>
  )
}

export default App
