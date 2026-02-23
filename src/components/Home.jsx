import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { portfolioItems, pricingData } from '../data/mediaData'

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState({})
  const [loaded, setLoaded] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState(null)

  // Branch locations with Google Maps embed URLs
  const branchLocations = [
    {
      id: 1,
      name: 'Surat - Main Office',
      address: '1st Floor, Bhavani Aashish Building, Limbu Seri, Mahidharpura, Surat',
      mapUrl: 'https://maps.app.goo.gl/Y67CSmTLfoMLftPN6'
    },
    {
      id: 2,
      name: 'Surat - Studio',
      address: 'Office No. 9, 4th Floor, Panchratna Building, Pipla Sheri Rd, near LB Char Rasta, Mahidharpura, Surat',
      mapUrl: 'https://maps.app.goo.gl/GQzzyc9WX7Qrrq7Z7'
    },
    {
      id: 3,
      name: 'Rajkot - Branch',
      address: '1st Floor, Gold Sukh Comm. Complex, Hathi Khana, Near Virani Wadi, Ramnath Pura, Rajkot',
      mapUrl: 'https://maps.app.goo.gl/h1divsuZtHPcuV1T6'
    }
  ]

  // Split portfolio items into groups of 3 for slides
  const slides = []
  for (let i = 0; i < portfolioItems.length; i += 3) {
    slides.push(portfolioItems.slice(i, i + 3))
  }

  // Set loaded state after mount
  useEffect(() => {
    setLoaded(true)
  }, [])

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [slides.length])

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({
              ...prev,
              [entry.target.dataset.section]: true,
            }))
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    document.querySelectorAll('.fade-in-section').forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const services = [
    '360° Jewelry Video',
    'Product Photography',
    'Theme-Based Shoot',
    'Modeling Shoot',
    'Video Editing',
  ]

  // Animated Counter Component
  const AnimatedCounter = ({ end, duration = 1500, suffix = '' }) => {
    const [count, setCount] = useState(0)
    
    useEffect(() => {
      let startTime
      let animationFrame

      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp
        const progress = Math.min((timestamp - startTime) / duration, 1)
        setCount(Math.floor(progress * end))
        
        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate)
        }
      }

      animationFrame = requestAnimationFrame(animate)
      return () => cancelAnimationFrame(animationFrame)
    }, [end, duration])

    return <span>{count}{suffix}</span>
  }

  return (
    <>
      {/* Particle Canvas Background */}
      <canvas 
        id="particles-canvas"
        style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />

      {/* Navbar */}
      <header className={`navbar ${loaded ? 'loaded' : ''}`}>
        <h1>
          JD <span>Enterprise</span>
        </h1>
      </header>

      {/* Hero Section */}
      <section className={`hero fade-in-section ${isVisible.hero ? 'visible' : ''}`} data-section="hero">
        <div className="hero-content">
          <h2>Luxury Jewelry & Product Shoots</h2>
          <p>Photography • Videography • 360° Product Videos</p>
          <a href="#pricing" className="btn">
            PRICE LIST
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section className={`services fade-in-section ${isVisible.services ? 'visible' : ''}`} data-section="services">
        {/* Floating orbs */}
        <div className="orb-2"></div>
        
        <h2>Our Services</h2>
        <div className="grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span>{service}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section className={`portfolio fade-in-section ${isVisible.portfolio ? 'visible' : ''}`} data-section="portfolio">
        <h2>Our Portfolio</h2>
        <div className="slider-container">
          <div className="slider" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {slides.map((slide, slideIndex) => (
              <div key={slideIndex} className="slide">
                {slide.map((item, itemIndex) => (
                  <Link 
                    to={`/showcase/${item.id}`} 
                    key={item.id} 
                    className="portfolio-item"
                    style={{ animationDelay: `${itemIndex * 0.15}s` }}
                  >
                    {item.type === 'video' ? (
                      <video src={item.src} muted autoPlay loop playsInline />
                    ) : (
                      <img src={item.src} alt={item.title} loading="lazy" />
                    )}
                    <div className="overlay">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ))}
          </div>
          <button className="prev" onClick={prevSlide} aria-label="Previous slide">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6"></polyline>
            </svg>
          </button>
          <button className="next" onClick={nextSlide} aria-label="Next slide">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9,18 15,12 9,6"></polyline>
            </svg>
          </button>
        </div>
        {/* Slide Indicators */}
        <div className="slide-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${currentSlide === index ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-number"><AnimatedCounter end={500} suffix="+" /></span>
            <span className="stat-label">Projects Completed</span>
          </div>
          <div className="stat-item">
            <span className="stat-number"><AnimatedCounter end={5} suffix="+" /></span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat-item">
            <span className="stat-number"><AnimatedCounter end={200} suffix="+" /></span>
            <span className="stat-label">Happy Clients</span>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className={`pricing fade-in-section ${isVisible.pricing ? 'visible' : ''}`} id="pricing" data-section="pricing">
        {/* Background Images */}
        <h2>360° Video Packages</h2>
        <div className="price-grid price-grid-three">
          {pricingData.videoPackages.map((item, index) => (
            <Link key={index} to={item.link} className="price-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span>{item.price}</span>
            </Link>
          ))}
        </div>

        <h2>Theme & Modeling Packages</h2>
        <div className="price-grid price-grid-three">
          {pricingData.themePackages.map((item, index) => (
            <Link key={index} to={item.link} className="price-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span>{item.price}</span>
            </Link>
          ))}
        </div>

        <h2>Extra Services</h2>
        <div className="price-grid price-grid-three">
          {pricingData.extraServices.map((item, index) => (
            <div key={`extra-${index}`} className="price-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span>{item.price}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Branches Section */}
      <section className="branches-section">
        <h2>Our Branches</h2>
        <div className="branches-grid">
          {branchLocations.map((location) => (
            <div 
              key={location.id} 
              className="branch-card"
              onClick={() => setSelectedLocation(location)}
              style={{ cursor: 'pointer' }}
            >
              <div className="branch-icon">
                {location.id === 1 ? '📍' : location.id === 2 ? '🏢' : '💎'}
              </div>
              <h3>{location.name}</h3>
              <p>{location.address}</p>
              <span className="view-map-link">View on Map →</span>
            </div>
          ))}
        </div>
      </section>

      {/* Google Maps Modal */}
      {selectedLocation && (
        <div className="map-modal-overlay" onClick={() => setSelectedLocation(null)}>
          <div className="map-modal" onClick={(e) => e.stopPropagation()}>
            <button 
              className="map-modal-close"
              onClick={() => setSelectedLocation(null)}
            >
              ×
            </button>
            <h3>{selectedLocation.name}</h3>
            <p>{selectedLocation.address}</p>
            <a 
              href={selectedLocation.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="map-directions-btn"
            >
              📍 View on Google Maps
            </a>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <section className={`contact fade-in-section ${isVisible.contact ? 'visible' : ''}`} data-section="contact">
        <h2>Contact JD Enterprise</h2>
        <a href="https://wa.me/917377181771" target="_blank" rel="noopener noreferrer">
          <p>📞 WhatsApp: +91 73771 81771</p>
        </a>
        <a href="mailto:jdphotostudio1@email.com">
          <p>📧 Email: jdphotostudio1@email.com</p>
        </a>
        <a href="https://www.instagram.com/jdvision360/" target="_blank" rel="noopener noreferrer">
          <p>📸 Instagram:  jdvision360</p>
        </a>
      </section>

      {/* Footer */}
      <footer>© 2026 JD Enterprise. <span>All Rights Reserved.</span></footer>
    </>
  )
}

export default Home
