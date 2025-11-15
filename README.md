# Video Streaming - React + Vite + XGPlayer + Media Source API

A modern video streaming application built with React, Vite, XGPlayer, and Media Source Extensions API.

## Features

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **XGPlayer** - Professional web video player
- **Media Source API** - Advanced video streaming capabilities
- Two player modes:
  - Basic XGPlayer with standard video features
  - XGPlayer with Media Source Extensions for advanced streaming

## Tech Stack

- React 18.3.1
- Vite 6.0.1
- XGPlayer 3.0.19
- Media Source Extensions API

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

### Build

```bash
# Build for production
npm run build
```

### Preview Production Build

```bash
# Preview production build locally
npm run preview
```

## Project Structure

```
video-streaming/
├── src/
│   ├── components/
│   │   ├── VideoPlayer.jsx          # Basic XGPlayer component
│   │   └── MediaSourcePlayer.jsx    # XGPlayer with Media Source API
│   ├── App.jsx                      # Main application component
│   ├── App.css                      # Application styles
│   ├── main.jsx                     # Application entry point
│   └── index.css                    # Global styles
├── public/                          # Static assets
├── index.html                       # HTML template
├── vite.config.js                   # Vite configuration
└── package.json                     # Project dependencies
```

## Components

### VideoPlayer

Basic video player using XGPlayer with standard features:
- Play/pause controls
- Volume control
- Playback speed adjustment
- Screenshot capability
- Picture-in-Picture mode

### MediaSourcePlayer

Advanced video player using XGPlayer with Media Source Extensions:
- Dynamic video buffering
- Adaptive streaming capability
- Real-time status monitoring
- Advanced media manipulation

## Media Source API

The Media Source Extensions API provides:
- Dynamic construction of media streams
- Adaptive bitrate streaming
- Live streaming support
- Fine-grained control over buffering

## XGPlayer Features

- Cross-browser compatibility
- Rich plugin ecosystem
- Customizable UI
- Mobile-friendly
- HLS/DASH support (with plugins)
- Multiple quality options
- Playback speed control

## Browser Support

- Chrome 23+
- Firefox 42+
- Safari 8+
- Edge 12+
- Opera 15+

MediaSource API requires:
- Chrome 23+
- Firefox 42+
- Safari 8+
- Edge 12+

## License

MIT

## Author

Created with React + Vite + XGPlayer + Media Source API