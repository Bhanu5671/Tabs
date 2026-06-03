import React from 'react'
import Tabs from './components/Tabs'
import './App.css'

export default function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Modern Tabs Design</h1>
        <p>Experience sleek navigation with smooth animations</p>
      </header>

      <Tabs>
        <Tabs.TabList>
          <Tabs.Tab id="home" icon="🏠">Home</Tabs.Tab>
          <Tabs.Tab id="about" icon="ℹ️">About</Tabs.Tab>
          <Tabs.Tab id="features" icon="✨">Features</Tabs.Tab>
          <Tabs.Tab id="contact" icon="📧">Contact</Tabs.Tab>
        </Tabs.TabList>

        <Tabs.Panel id="home">
          <div className="panel-content">
            <h2>Welcome Home</h2>
            <p>Experience the power of modern web design with our beautifully crafted tab navigation system. This component combines elegant UI/UX principles with smooth animations and responsive behavior.</p>
            <div className="content-grid">
              <div className="card">
                <div className="card-icon">🚀</div>
                <h3>Fast & Efficient</h3>
                <p>Built with React for optimal performance and quick interactions.</p>
              </div>
              <div className="card">
                <div className="card-icon">🎨</div>
                <h3>Beautiful Design</h3>
                <p>Modern aesthetics with smooth transitions and animations.</p>
              </div>
              <div className="card">
                <div className="card-icon">📱</div>
                <h3>Fully Responsive</h3>
                <p>Works perfectly on all devices and screen sizes.</p>
              </div>
            </div>
          </div>
        </Tabs.Panel>

        <Tabs.Panel id="about">
          <div className="panel-content">
            <h2>About Our Project</h2>
            <p>This modern tabs component showcases best practices in React development. Built with a focus on accessibility, performance, and user experience.</p>
            <div className="about-section">
              <h3>Our Mission</h3>
              <p>To create intuitive, beautiful, and accessible web components that enhance user engagement and provide seamless navigation experiences.</p>
            </div>
            <div className="about-section">
              <h3>Key Features</h3>
              <ul>
                <li>Context API for state management</li>
                <li>Smooth CSS transitions and animations</li>
                <li>Accessible keyboard navigation</li>
                <li>Mobile-friendly design</li>
                <li>Icon support for visual clarity</li>
              </ul>
            </div>
          </div>
        </Tabs.Panel>

        <Tabs.Panel id="features">
          <div className="panel-content">
            <h2>Features & Capabilities</h2>
            <div className="features-list">
              <div className="feature-item">
                <h3>🎯 Component Architecture</h3>
                <p>Clean, modular component structure using React best practices with context API for centralized state management.</p>
              </div>
              <div className="feature-item">
                <h3>🎨 Modern Styling</h3>
                <p>Contemporary CSS with gradient backgrounds, smooth animations, and a carefully selected color palette.</p>
              </div>
              <div className="feature-item">
                <h3>⚡ Performance</h3>
                <p>Optimized rendering with minimal re-renders and smooth 60fps animations for a premium feel.</p>
              </div>
              <div className="feature-item">
                <h3>♿ Accessibility</h3>
                <p>Built with accessibility in mind including ARIA attributes and keyboard navigation support.</p>
              </div>
              <div className="feature-item">
                <h3>🔄 Smooth Transitions</h3>
                <p>Elegant CSS transitions that make tab switching feel natural and polished.</p>
              </div>
              <div className="feature-item">
                <h3>📦 Easy Integration</h3>
                <p>Simple API and straightforward implementation makes it easy to integrate into any project.</p>
              </div>
            </div>
          </div>
        </Tabs.Panel>

        <Tabs.Panel id="contact">
          <div className="panel-content">
            <h2>Get In Touch</h2>
            <p>Have questions or feedback? We'd love to hear from you!</p>
            <form className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" placeholder="Your Name" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="your@email.com" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5" placeholder="Your message here..."></textarea>
              </div>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
        </Tabs.Panel>
      </Tabs>
    </div>
  )
}
