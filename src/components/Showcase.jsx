import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { mediaData } from '../data/mediaData'

function Showcase() {
  const { category } = useParams()
  const [showFolders, setShowFolders] = useState(true)
  const [selectedFolder, setSelectedFolder] = useState(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const categoryData = mediaData[category]

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 10
      const y = (e.clientY / window.innerHeight - 0.5) * 10
      setMousePosition({ x, y })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  if (!categoryData) {
    return (
      <div className="showcase-container">
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center', 
          justifyContent: 'center',
          minHeight: '100vh',
          paddingTop: '100px'
        }}>
          <h1 style={{ marginBottom: '20px' }}>Category Not Found</h1>
          <Link to="/" className="back-button">Back to Home</Link>
        </div>
      </div>
    )
  }

  const folders = Object.keys(categoryData.folders)

  const handleFolderClick = (folder) => {
    setIsAnimating(true)
    setTimeout(() => {
      setSelectedFolder(folder)
      setShowFolders(false)
      setIsAnimating(false)
    }, 300)
  }

  const handleBack = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setShowFolders(true)
      setSelectedFolder(null)
      setIsAnimating(false)
    }, 300)
  }

  return (
    <div 
      className="showcase-container"
      style={{
        transform: `perspective(1000px) rotateX(${mousePosition.y * 0.01}deg) rotateY(${mousePosition.x * 0.01}deg)`,
      }}
    >
      <h1>{categoryData.title}</h1>

      {/* Folder List View */}
      {showFolders && (
        <div 
          className={`folder-list ${isAnimating ? 'fade-out' : 'fade-in'}`}
          style={{
            animation: isAnimating ? 'fadeOut 0.3s ease forwards' : 'fadeIn 0.5s ease forwards',
          }}
        >
          {folders.map((folder, index) => (
            <div
              key={index}
              className="folder-card"
              onClick={() => handleFolderClick(folder)}
              style={{
                animationDelay: `${index * 0.1}s`,
                opacity: 0,
                animation: `fadeInUp 0.5s ease forwards, ${index * 0.1}s`,
              }}
            >
              {folder}
            </div>
          ))}
          <div className="back-button-container" style={{ 
            position: 'fixed', 
            bottom: '-150px', 
            left: '50%', 
            transform: 'translateX(-50%)',
            zIndex: 100,
          }}>
            <Link 
              to="/" 
              className="back-button"
              style={{ 
                marginTop: 0,
              }}
            >
              ← Back
            </Link>
          </div>
        </div>
      )}

      {/* Media Grid View (Subfolder) */}
      {!showFolders && selectedFolder && (
        <div 
          className={`media-view ${isAnimating ? 'fade-out' : 'fade-in'}`}
          style={{
            animation: isAnimating ? 'fadeOut 0.3s ease forwards' : 'fadeIn 0.5s ease forwards',
          }}
        >
          <h2>{selectedFolder}</h2>
          <div className="media-grid">
            {categoryData.folders[selectedFolder].map((media, index) => {
              const isVideo = media.toLowerCase().endsWith('.mp4')
              return isVideo ? (
                <video 
                  key={index} 
                  src={media} 
                  controls 
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                  style={{
                    animationDelay: `${index * 0.05}s`,
                  }}
                />
              ) : (
                <img 
                  key={index} 
                  src={media} 
                  alt={`Media ${index + 1}`}
                  style={{
                    animationDelay: `${index * 0.05}s`,
                  }}
                />
              )
            })}
            <div className="back-button-container" style={{ 
            position: 'fixed', 
            bottom: '-100px', 
            left: '50%', 
            transform: 'translateX(-50%)',
            zIndex: 100,
          }}>
            <Link 
              to="/" 
              className="back-button"
              style={{ 
                marginTop: 0,
              }}
            >
              ← Back To Home
            </Link>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fadeOut {
          from { opacity: 1; transform: translateY(0); }
          to { opacity: 0; transform: translateY(-20px); }
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .folder-card {
          animation: fadeInUp 0.5s ease forwards !important;
        }
        
        .media-grid img,
        .media-grid video {
          animation: fadeInUp 0.5s ease forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}

export default Showcase
