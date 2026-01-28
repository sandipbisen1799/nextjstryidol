'use client'

import { useState, useEffect, useRef } from 'react'

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeAccordion, setActiveAccordion] = useState(0)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const statsRef = useRef(null)
  const fadeRefs = useRef([])

  // Counter animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters()
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 }
    )

    if (statsRef.current) {
      observer.observe(statsRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const animateCounters = () => {
    const counters = document.querySelectorAll('.counter')
    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute('data-target'))
      const duration = 2000
      const increment = target / (duration / 16)
      let current = 0

      const updateCounter = () => {
        current += increment
        if (current < target) {
          counter.textContent = Math.floor(current)
          requestAnimationFrame(updateCounter)
        } else {
          counter.textContent = target
        }
      }

      updateCounter()
    })
  }

  // Scroll to top
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (mobileMenuOpen && !e.target.closest('.mobile-menu') && !e.target.closest('.mobile-menu-toggle')) {
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [mobileMenuOpen])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Fade in animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    fadeRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  const addToFadeRefs = (el) => {
    if (el && !fadeRefs.current.includes(el)) {
      fadeRefs.current.push(el)
    }
  }

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <a href="/">
                <img src="/image/logo.png" alt="Tryidol Technologies" />
              </a>
            </div>

            <nav className="nav-menu">
              <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/about-us/" className="active">About Us</a></li>
                <li><a href="/services/">Services</a></li>
                <li><a href="/contact-us/">Contact Us</a></li>
                <li><a href="/updates/">Updates</a></li>
              </ul>
            </nav>

            <a href="/contact-us/" className="cta-button">Let's Discuss</a>

            <button className="mobile-menu-toggle" aria-label="Toggle menu" onClick={() => setMobileMenuOpen(true)}>
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <button className="mobile-menu-close" aria-label="Close menu" onClick={() => setMobileMenuOpen(false)}>
          <i className="fas fa-times"></i>
        </button>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/about-us/">About Us</a></li>
          <li><a href="/services/">Services</a></li>
          <li><a href="/contact-us/">Contact Us</a></li>
          <li><a href="/updates/">Updates</a></li>
        </ul>
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>
                <span className="gradient-text">Your Partner</span> in Innovation and Excellence
              </h1>
              <p>At Tryidol, we combine expertise, innovation, and a client-focused approach to deliver exceptional digital solutions and business automation services, ensuring your success in a rapidly evolving tech landscape.</p>
            </div>

            <div className="stats-cards" ref={statsRef}>
              <div className="stat-card" ref={addToFadeRefs}>
                <div className="stat-number">
                  <span className="counter" data-target="50">0</span><sup>+</sup>
                </div>
                <p>Finished Project</p>
              </div>

              <div className="stat-card" ref={addToFadeRefs}>
                <div className="stat-icon">
                  <i className="fas fa-bolt"></i>
                </div>
                <div className="stat-number">
                  <span className="counter" data-target="40">0</span><sup>+</sup>
                </div>
                <p>Happy Clients</p>
              </div>

              <div className="stat-card" ref={addToFadeRefs}>
                <div className="stat-icon">
                  <i className="fas fa-chart-pie"></i>
                </div>
                <div className="stat-number">
                  <span className="counter" data-target="20">0</span><sup>+</sup>
                </div>
                <p>Skilled Experts</p>
              </div>

              <div className="stat-card" ref={addToFadeRefs}>
                <div className="stat-icon">
                  <i className="fas fa-bullhorn"></i>
                </div>
                <div className="stat-number">
                  <span className="counter" data-target="5">0</span><sup>+</sup>
                </div>
                <p>Countries</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Empower Businesses Section */}
      <section className="empower-section">
        <div className="container">
          <div className="empower-content">
            <div className="empower-image">
              <img src="/image/dashboard.png" alt="Dashboard" />
            </div>

            <div className="empower-text">
              <h2>
                <span className="gradient-text">Empower Businesses</span> to Thrive in Digital Age
              </h2>
              <p>Your partner in business growth. From routine tasks to future planning, we've got you covered. Let us take care of your tech, so you can focus on achieving your goals.</p>

              <div className="icon-boxes">
                <div className="icon-box" ref={addToFadeRefs}>
                  <div className="icon-box-icon">
                    <i className="fas fa-compass"></i>
                  </div>
                  <div className="icon-box-content">
                    <h3>Our Vision</h3>
                    <p>We believe the greatest digital solutions are the ones that draw on customer and technical expertise to support the businesses in reaching their goals in a better and more efficient way.</p>
                  </div>
                </div>

                <div className="icon-box" ref={addToFadeRefs}>
                  <div className="icon-box-icon">
                    <i className="fas fa-bullseye"></i>
                  </div>
                  <div className="icon-box-content">
                    <h3>Our Mission</h3>
                    <p>Our mission is to be a leader in the future technology by assisting global entrepreneurs to develop their app ideas to reality. We're dedicated to providing excellent customer service, completing projects on schedule, and cost-effective services.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expert Approach Section */}
      <section className="approach-section">
        <div className="container">
          <div className="approach-header">
            <h2>
              <span className="gradient-text">Empower Your Business with Our Expert Approach</span>
            </h2>
            <p>Leverage innovation, flexibility, and leading-edge technology to fuel growth. Our seasoned method guarantees smooth execution, flexibility, and ongoing refinement, providing scalable and future-proof solutions for business success.</p>
          </div>

          <div className="approach-content">
            <div className="accordion">
              <div className={`accordion-item ${activeAccordion === 0 ? 'active' : ''}`}>
                <button className="accordion-header" onClick={() => setActiveAccordion(activeAccordion === 0 ? -1 : 0)}>
                  <span>Agile & Scalable Strategies</span>
                  <i className="fas fa-arrow-right"></i>
                </button>
                <div className="accordion-body">
                  <p>We adopt a nimble methodology that fuses rigorous research, innovation, and implementation. Scalable strategies are built in order to adapt to changes in the market. Through the use of strong tech stacks, such as cloud computing, artificial intelligence-powered analytics, and automation tools, we build a dynamic growth plan for sustained growth.</p>
                </div>
              </div>

              <div className={`accordion-item ${activeAccordion === 1 ? 'active' : ''}`}>
                <button className="accordion-header" onClick={() => setActiveAccordion(activeAccordion === 1 ? -1 : 1)}>
                  <span>Tech-Driven Execution</span>
                  <i className="fas fa-arrow-right"></i>
                </button>
                <div className="accordion-body">
                  <p>Success is all about being agile and using the correct technologies. Our model of execution combines bleeding-edge tech stacks like microservices architecture, DevOps methodologies, and CI/CD pipelines, enabling smooth development, deployment, and scalability. We are always nimble, changing direction depending on real-time opportunities and issues to enhance efficiency and effectiveness.</p>
                </div>
              </div>

              <div className={`accordion-item ${activeAccordion === 2 ? 'active' : ''}`}>
                <button className="accordion-header" onClick={() => setActiveAccordion(activeAccordion === 2 ? -1 : 2)}>
                  <span>Performance Monitoring & Innovation</span>
                  <i className="fas fa-arrow-right"></i>
                </button>
                <div className="accordion-body">
                  <p>Execution is worth something only when it can be measured. We leverage sophisticated performance monitoring, applying real-time analytics, AI-driven insights, and machine learning to enhance our method. This helps provide ongoing innovation and optimal effect, with measurable results and long-term success.</p>
                </div>
              </div>
            </div>

            <div className="approach-image">
              <img src="/image/analyticsDashbosard.png" alt="Analytics Dashboard" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Transform Your Online Presence <span className="gradient-text">with our Innovative Solutions!</span></h2>
          <p>We're ready to help your business grow with smart strategies and innovative solutions. Let's take the first step toward long-term success together.</p>
          <a href="/contact-us/" className="cta-button-large">Get Started Now</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-col">
              <img src="/image/logo2.png" alt="Tryidol Technologies" className="footer-logo" />
              <p>Transforming your vision into reality with innovative solutions. Connect with us to elevate your business to new heights today!</p>
              <div className="social-icons">
                <a href="https://linkedin.com/company/tryidoltech" target="_blank" aria-label="LinkedIn">
                  <i className="fab fa-linkedin"></i>
                </a>
                <a href="https://instagram.com/tryidoltech" target="_blank" aria-label="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="https://facebook.com/tryidoltech" target="_blank" aria-label="Facebook">
                  <i className="fab fa-facebook"></i>
                </a>
                <a href="https://x.com/tryidoltech" target="_blank" aria-label="X (Twitter)">
                  <i className="fab fa-x-twitter"></i>
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h3>Quick Links</h3>
              <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/about-us/">About Us</a></li>
                <li><a href="/updates/">Latest Updates</a></li>
                <li><a href="/contact-us/">Get a free Consultation</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Services</h3>
              <ul>
                <li><a href="/services/">Web Application</a></li>
                <li><a href="/services/">Mobile Application</a></li>
                <li><a href="/services/">AR/VR Development</a></li>
                <li><a href="/">Digital Services</a></li>
                <li><a href="/">Consultation</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Contact Info</h3>
              <ul className="contact-list">
                <li>
                  <i className="fas fa-map-marker-alt"></i>
                  <a href="#">B-48, Lala Lajpat Rai Colony, Bhopal, India 462023</a>
                </li>
                <li>
                  <i className="fas fa-envelope"></i>
                  <a href="mailto:hello@tryidoltech.com">hello@tryidoltech.com</a>
                </li>
                <li>
                  <i className="fas fa-phone-alt"></i>
                  <a href="tel:+917554169396">+91 7554169396</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            <p>Copyright © 2025 Tryidol Technologies. All Rights Reserved</p>
            {showScrollTop && (
              <button className="scroll-top" aria-label="Scroll to top" onClick={scrollToTop}>
                <i className="fas fa-arrow-up"></i>
              </button>
            )}
          </div>
        </div>
      </footer>
    </>
  )
}