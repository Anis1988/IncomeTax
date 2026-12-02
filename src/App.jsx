import { useEffect, useMemo, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import logoIncome from '../assets/images/123.png'
import logoFarmers from '../assets/images/logo-insurance.jpeg'

const EMAILJS_CONFIG = {
  serviceId: 'service_y71c0v9',
  templateId: 'template_8981a74',
  publicKey: '01sn-v83Tbcx_hubo',
  targetEmail: 'issadgroup@hotmail.com',
}

const THEME_STORAGE_KEY = 'webtax-theme'

const META = {
  '/': {
    title: 'Issad Income Tax | Tax Consultation & Filing Services',
    description:
      'Issad Income Tax provides individual and business tax preparation, accounting, bookkeeping, payroll, and tax consultation in Bolingbrook and nationwide virtually.',
  },
  '/about': {
    title: 'About IITA - Tax Consultation',
    description: 'Learn about Issad Income Tax, our mission, values, and nationwide tax expertise.',
  },
  '/services': {
    title: 'Services - Issad Syphax Tax Consultation',
    description: 'Comprehensive tax, accounting, payroll, bookkeeping, and consultation services.',
  },
  '/contact': {
    title: 'Contact Issad Income Tax',
    description: 'Contact Issad Income Tax for local or virtual tax preparation and secure client support.',
  },
  '/privacy': {
    title: 'Privacy Policy - Issad Income Tax',
    description: 'Privacy policy and data security notice for Issad Income Tax clients.',
  },
}

function updateMetaDescription(content) {
  let tag = document.querySelector('meta[name="description"]')
  if (!tag) {
    tag = document.createElement('meta')
    tag.name = 'description'
    document.head.appendChild(tag)
  }
  tag.content = content
}

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const location = useLocation()
  const meta = useMemo(() => META[location.pathname] || META['/'], [location.pathname])
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.title = meta.title
    document.body.className = ''
    updateMetaDescription(meta.description)
  }, [meta])

  useEffect(() => {
    emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey })
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  return (
    <>
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))}
      />
      <button
        className="theme-toggle theme-toggle-floating"
        type="button"
        aria-label={`Dark mode ${theme === 'dark' ? 'on' : 'off'}`}
        aria-pressed={theme === 'dark'}
        onClick={() => setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))}
      >
        <span className="theme-toggle-text">Dark Mode {theme === 'dark' ? 'ON' : 'OFF'}</span>
      </button>
      <main className="route-stage">
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/about.html" element={<Navigate to="/about" replace />} />
          <Route path="/services.html" element={<Navigate to="/services" replace />} />
          <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
          <Route path="/privacy.html" element={<Navigate to="/privacy" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

function Navbar({ theme, onToggleTheme }) {
  const navRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const handleClick = (event) => {
      if (!navRef.current?.contains(event.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return (
    <nav className="navbar" ref={navRef}>
      <div className="container">
        <Link className="logo" to="/" aria-label="Issad Income Tax home">
          <img src={logoIncome} alt="Issad Income Tax" />
        </Link>
        <ul className={`nav-menu${menuOpen ? ' active' : ''}`}>
          <li>
            <NavLink to="/" end className={navClass}>Home</NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={navClass}>Contact</NavLink>
          </li>
          <li>
            <a href="https://issadfarmers.com/" target="_blank" rel="noopener noreferrer">
              <span className="sister-link" style={{ fontSize: '0.9rem' }}>Issad Farmers</span>
            </a>
          </li>
          <li className="nav-theme-item">
            <button
              className="theme-toggle nav-theme-toggle"
              type="button"
              aria-label={`Dark mode ${theme === 'dark' ? 'on' : 'off'}`}
              aria-pressed={theme === 'dark'}
              onClick={onToggleTheme}
            >
              <span className="theme-toggle-text">Dark Mode {theme === 'dark' ? 'ON' : 'OFF'}</span>
            </button>
          </li>
        </ul>
        <button
          className={`hamburger${menuOpen ? ' active' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

function navClass({ isActive }) {
  return isActive ? 'active' : undefined
}

function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Complete Financial Clarity for Your Business and Your Family.</h1>
            <p>From corporate tax strategy to personal wealth management, we deliver the proactive planning and precise accounting you need to thrive.</p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary">Schedule a Consultation</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="announcement-section">
        <div className="container">
          <div className="announcement-grid">
            <div className="announcement-card">
              <span className="announcement-icon">📍</span>
              <h2>Now Proudly Rooted in Bolingbrook, Illinois</h2>
              <p>Issad Income Tax has officially moved to the Midwest! After 12 highly successful years serving clients out of Concord, California, we relocated our physical office headquarters to Bolingbrook, Illinois. We are incredibly excited to bring our signature blend of precision, integrity, and proactive tax strategy to families, freelancers, and business owners throughout our new local community.</p>
            </div>
            <div className="announcement-card">
              <span className="announcement-icon">🌐</span>
              <h2>Serving Locals Locally, and the Nation Virtually</h2>
              <p>While we love being part of Illinois, our relocation does not change our reach. Thanks to our secure, seamless digital portal, we continue to serve our loyal California clients and new clients in all 50 states virtually. No matter where you live or operate your business, Issad Income Tax is here to bridge the gap between your business performance and your personal wealth.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="services-preview">
        <div className="container">
          <h2>Our Services & Expertise</h2>
          <p className="section-intro">Dual Expertise. Seamless Integration. We look at your entire financial picture. By coordinating your business financials and personal taxes under one roof, we eliminate blind spots, maximize deductions, and protect your total wealth.</p>
          <div className="services-preview-grid">
            <ServiceItem title="👤 Individual Tax Returns" text="Comprehensive tax preparation designed to maximize deductions and ensure total compliance." items={['Resident Returns (Form 1040): Expert filing for salaried employees, freelancers, contractors, and investors.', 'Nonresident Returns (Form 1040NR): Specialized tax compliance for nonresidents and foreign nationals.']} />
            <ServiceItem title="💼 Business Tax Returns" text="Strategic corporate filings focused on optimizing your business profitability and protecting assets." items={['Corporations (Forms 1120 & 1120S): Comprehensive tax preparation for C-Corps and S-Corps.', 'Pass-Through Entities (Form 1065): Meticulous filing and clean K-1 distributions for LLCs and Partnerships.']} />
            <ServiceItem title="📂 Specialized Tax Compliance" text="Advanced fiduciary and organizational compliance that requires deep regulatory expertise." items={['Trusts & Estates (Form 1041): Precise fiduciary tax preparation for executors, administrators, and trustees.', 'Non-Profits & Charities (Form 990): Dedicated filing for exempt organizations to preserve tax status.', 'Gift Tax Returns (Form 709): Strategic reporting for high-value family wealth and asset transfers.']} />
          </div>
        </div>
      </section>

      <section className="mission-values partner-section">
        <div className="container">
          <h2>Our Mission</h2>
          <blockquote>"To empower entrepreneurs, business owners, and families with the financial tools and tax strategies necessary for lifelong success. We bridge the gap between business performance and personal wealth, delivering peace of mind through every season."</blockquote>
        </div>
      </section>

      <section className="partner-section">
        <div className="container">
          <h2>Why Partner with Issad Income Tax?</h2>
          <ul className="partner-list">
            <li><strong>Proven Experience:</strong> Proudly serving clients with accurate, reliable tax guidance since June 2012.</li>
            <li><strong>Coast-to-Coast Reach:</strong> Fully licensed and experienced in handling complex tax laws across all 50 states.</li>
            <li><strong>Plain-Language Advisory:</strong> No confusing IRS jargon. Just transparent, actionable financial advice.</li>
          </ul>
        </div>
      </section>

      <section className="contact-facts">
        <div className="container">
          <h2>Office Hours & Contact Quick-Facts</h2>
          <div className="contact-facts-grid">
            <div className="fact-card">
              <h3>Our Firm</h3>
              <p><strong>Name:</strong> Issad Income Tax</p>
              <p><strong>Location:</strong> Bolingbrook, Illinois</p>
            </div>
            <div className="fact-card">
              <h3>Contact Us</h3>
              <p><strong>Phone Number:</strong> <a href="tel:+16305456363">630-545-6363</a></p>
              <p><strong>Cell Phone:</strong> <a href="tel:+19258226524">925-822-6524</a></p>
              <p><strong>Fax:</strong> 331-281-1411</p>
              <p><strong>Email:</strong> <a href="mailto:issadincometax@hotmail.com">issadincometax@hotmail.com</a></p>
            </div>
            <div className="fact-card fact-card-full">
              <h3>Service Area</h3>
              <p>Serving local clients in-person and nationwide across all 50 states virtually.</p>
            </div>
            <div className="fact-card fact-card-full">
              <h3>Office Hours</h3>
              <p>Monday – Friday: 9:00 AM – 5:00 PM</p>
              <p>Weekends (During Tax Season): Saturday & Sunday: 9:00 AM – 5:00 PM</p>
              <p>Weekends (Off-Season): Closed</p>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}

function ServiceItem({ title, text, items }) {
  return (
    <div className="service-item">
      <h3>{title}</h3>
      <p>{text}</p>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  )
}

function AboutPage() {
  return (
    <>
      <PageHero title="About Issad Group -IITA- Insurance, Income Tax & Accounting" text="Professional Tax Consultant & Filing Expert" />
      <section className="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2>About Issad Income Tax</h2>
              <p>Your Trusted Tax and Financial Partners across the Nation. Issad Income Tax is a premier financial services firm dedicated to serving individuals, families, and businesses. Founded in June 2012 in Concord, California, as Issad Income Tax & Accounting, we spent over a decade building a reputation for accuracy, reliability, and deeply personalized service.</p>
              <p>In October 2024, we brought our expertise to the Midwest, relocating our physical headquarters to Bolingbrook, Illinois. While our office has moved, our reach has expanded: today, we proudly provide expert virtual and in-person income tax services to clients in all 50 states.</p>
              <p>Today, as <strong>Issad Group -IITA- Insurance, Income Tax & Accounting</strong>, we have expanded our services to better serve our clients' growing needs.</p>
            </div>
            <div className="about-stats">
              {[
                ['15+', 'Years of Experience'],
                ['3,500+', 'Satisfied Clients'],
                ['$2.5M+', 'Total Refunds Generated'],
                ['98%', 'Client Satisfaction Rate'],
              ].map(([number, label]) => (
                <div className="stat-card" key={label}>
                  <h3>{number}</h3>
                  <p>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="mission-values">
        <div className="container">
          <h2>Mission & Values</h2>
          <div className="mission-grid">
            <div className="mission-card">
              <h3>Our Mission</h3>
              <p>To empower entrepreneurs, business owners, and families with the financial tools and tax strategies necessary for lifelong success. We bridge the gap between business performance and personal wealth, delivering peace of mind through every season.</p>
            </div>
            <div className="values-list">
              <h3>Our Core Values</h3>
              <ul>
                <li><strong>Integrity First</strong></li>
                <li><strong>Always Incredible Value</strong></li>
                <li><strong>Client-Centered Service</strong></li>
                <li><strong>Expertise & Continuous Improvement</strong></li>
                <li><strong>Reliability & Accountability</strong></li>
                <li><strong>Protection & Growth</strong></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <ExpertiseSection />
      <CtaSection title="Ready to Work With Us?" text="Schedule your free consultation today" button="Contact Us" />
    </>
  )
}

function ServicesPage() {
  return (
    <>
      <PageHero title="Our Services" text="Comprehensive Tax Solutions for Every Need" />
      <section className="service-process">
        <div className="container">
          <h2>Our Service</h2>
          <div className="process-steps">
            <Step number="1" title="Tax Preparation & Tax Planning" text="Accurate, compliant, and strategic tax solutions for individuals and businesses. We don't just file taxes — we help you plan ahead to minimize liability and maximize savings." />
            <Step number="2" title="Accounting & Bookkeeping" text="Stay organized and financially informed with professional bookkeeping, monthly reporting, account reconciliation, and financial statement preparation." />
            <Step number="3" title="Payroll Services" text="Reliable, on-time payroll processing including tax filings, direct deposit, and compliance support for small and mid-size businesses." />
            <Step number="4" title="Home & Auto Insurance" text="Protect your property and vehicles with customized coverage options tailored to your needs and budget." />
            <Step number="5" title="Commercial & Business Insurance" text="Comprehensive protection for businesses of all sizes, including general liability, commercial property, workers' compensation, business auto, and professional liability." />
          </div>
        </div>
      </section>
      <ExpertiseSection />
      <CtaSection />
    </>
  )
}

function Step({ number, title, text }) {
  return (
    <div className="step">
      <div className="step-number">{number}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}

function ExpertiseSection() {
  return (
    <section className="expertise">
      <div className="container">
        <h2>Areas of Expertise</h2>
        <div className="expertise-grid">
          <ExpertiseItem title="👤 Individual Tax Returns" text="Comprehensive tax preparation designed to maximize your deductions and ensure compliance." />
          <ExpertiseItem title="💼 Business Tax Returns" text="Strategic corporate filings focused on optimizing profitability and protecting business assets." />
          <ExpertiseItem title="📂 Specialized Tax Services" text="Advanced compliance for complex entities, wealth management, trusts, estates, and charitable organizations." />
          <ExpertiseItem title="📊 Strategic Tax Consultation" text="Year-round optimization strategies tailored for individuals, contractors, freelancers, and business owners." />
        </div>
      </div>
    </section>
  )
}

function ExpertiseItem({ title, text }) {
  return (
    <div className="expertise-item">
      <h4>{title}</h4>
      <p>{text}</p>
    </div>
  )
}

function ContactPage() {
  const [status, setStatus] = useState({ type: '', message: '' })
  const [modalOpen, setModalOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [modalOpen])

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const values = Object.fromEntries(formData.entries())

    if (!values.fullName || !values.email || !values.serviceType || !values.workPreference || !values.message) {
      setStatus({ type: 'error', message: 'Please fill in all required fields' })
      return
    }

    const fullMessage = [
      `Full Name: ${values.fullName}`,
      values.businessName ? `Business Name: ${values.businessName}` : '',
      `Email: ${values.email}`,
      values.phone ? `Phone Number: ${values.phone}` : '',
      `Service Needed: ${values.serviceType}`,
      `Preferred Contact Method: ${values.workPreference}`,
      '',
      'Message / Details:',
      values.message,
    ].filter(Boolean).join('\n')

    setSubmitting(true)
    try {
      await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, {
        from_name: values.fullName,
        from_email: EMAILJS_CONFIG.targetEmail,
        reply_to: values.email,
        sender_email: values.email,
        subject: values.serviceType,
        title: values.serviceType,
        time: new Date().toLocaleString(),
        name: values.fullName,
        email: values.email,
        message: fullMessage,
        to_email: EMAILJS_CONFIG.targetEmail,
        to: EMAILJS_CONFIG.targetEmail,
        recipient_email: EMAILJS_CONFIG.targetEmail,
      })
      form.reset()
      setStatus({ type: 'success', message: 'Thank you! Your message has been sent successfully. We will contact you within 24 hours.' })
    } catch {
      setStatus({ type: 'error', message: 'Sorry, there was an error sending your message. Please try again or email us directly.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageHero title="Get In Touch With Us" text="Whether you are a local Illinois business or a remote client filing from across the country, we are here to help. Reach out today to schedule your consultation." />
      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Office Information</h2>
              <p><strong>Firm Name:</strong> Issad Income Tax</p>
              <p><strong>Our Location:</strong> Bolingbrook, Illinois</p>
              <p><strong>Service Area:</strong> Serving local clients in-person and nationwide across all 50 states virtually.</p>
              <p><strong>Phone Number:</strong> <a href="tel:+16305456363">630-545-6363</a></p>
              <p><strong>Cell Phone:</strong> <a href="tel:+19258226524">925-822-6524</a></p>
              <p><strong>Fax Number:</strong> 331-281-1411</p>
              <p><strong>Email Address:</strong> <a href="mailto:issadincometax@hotmail.com">issadincometax@hotmail.com</a></p>
              <div className="contact-item">
                <h3>Office Hours</h3>
                <p>Monday – Friday: 9:00 AM – 5:00 PM</p>
                <p>Weekends (During Tax Season): Saturday & Sunday: 9:00 AM – 5:00 PM</p>
                <p>Weekends (Off-Season): Closed</p>
              </div>
              <div className="contact-item">
                <h3>Send Us a Secure Message</h3>
                <p>Fill out the form below, and a tax professional from our team will reach out to you within 24–48 business hours.</p>
              </div>
              <div className="contact-item">
                <h3>Client Document Drop-Off</h3>
                <p>Need to send us your W-2s, 1099s, or tax files? To comply with federal data security regulations, please do not send sensitive files directly to our Hotmail inbox. Click the secure portal button below to upload your documents.</p>
                <p><button type="button" className="btn btn-secondary" onClick={() => setModalOpen(true)}>Open Secure Intuit Link Portal</button></p>
              </div>
              <div className="contact-item">
                <h3>Data Security Notice</h3>
                <p>Your Privacy is Protected: We value your financial security. Any personal or business information shared through this contact form or via our secure partner portal is strictly confidential, encrypted, and will never be shared with third parties.</p>
              </div>
            </div>
            <div className="contact-form-wrapper">
              <h2>Send Us a Secure Message</h2>
              <form className="contact-form" id="contactForm" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="fullName">Full Name</label>
                  <input type="text" id="fullName" name="fullName" required />
                </div>
                <div className="form-group">
                  <label htmlFor="businessName">Business Name (Optional)</label>
                  <input type="text" id="businessName" name="businessName" />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" />
                </div>
                <div className="form-group">
                  <label htmlFor="serviceType">Type of Service Needed</label>
                  <select id="serviceType" name="serviceType" required defaultValue="">
                    <option value="" disabled>Select a service...</option>
                    <option value="individual">Individual Tax Return (Form 1040 / 1040NR)</option>
                    <option value="business">Business Tax Return (Form 1120 / 1120S / 1065)</option>
                    <option value="specialized">Specialized Tax Forms (Form 1041 / 990 / 709)</option>
                    <option value="consultation">Strategic Tax Consultation</option>
                  </select>
                </div>
                <div className="form-group">
                  <p><strong>How would you like to work with us?</strong></p>
                  <label><input type="radio" name="workPreference" value="In-Person (Bolingbrook, IL Office)" required /> In-Person (Bolingbrook, IL Office)</label>
                  <label><input type="radio" name="workPreference" value="Virtually (Secure Online Portal)" required /> Virtually (Secure Online Portal)</label>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message / Details</label>
                  <textarea id="message" name="message" rows="6" required></textarea>
                </div>
                <button type="submit" className="btn btn-primary" disabled={submitting}>{submitting ? 'Sending...' : 'Send Secure Message'}</button>
                <div className={`form-message ${status.type}`} id="formMessage">{status.message}</div>
              </form>
            </div>
          </div>
        </div>
      </section>
      <InstructionModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}

function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy & Terms of Service" text="Our Commitment To Your Privacy" />
      <section className="privacy-content">
        <div className="container">
          <h2>Information We Collect</h2>
          <p>We collect information that you voluntarily provide to us when contacting our firm or uploading documents, including:</p>
          <ul>
            <li><strong>Personal Identifiers:</strong> Full name, business name, physical address, phone number, and email address.</li>
            <li><strong>Financial and Tax Information:</strong> W-2s, 1099s, federal/state tax forms, and financial accounting records uploaded via our secure partner systems.</li>
          </ul>
          <h2>How We Use Your Information</h2>
          <p>We use the collected information strictly for professional business purposes, including:</p>
          <ul>
            <li>Preparing and filing your individual or business tax returns.</li>
            <li>Scheduling consultations and responding to your secure website messages.</li>
            <li>Providing updates regarding your tax return status.</li>
          </ul>
          <h2>Data Protection and Security Notice</h2>
          <p>To comply with the Federal Trade Commission (FTC) Safeguards Rule and IRS security standards:</p>
          <ul>
            <li>All communications sent via our contact form are encrypted.</li>
            <li>All tax document uploads are processed securely through Intuit Link via our licensed administrative account.</li>
            <li>We maintain strict physical, electronic, and procedural safeguards to protect your confidential files.</li>
            <li><strong>No Third-Party Sharing:</strong> We do not sell, rent, share, or disclose your personal or financial data to third parties for marketing or any other unauthorized commercial purposes.</li>
          </ul>
          <h2>Consent and Electronic Communications</h2>
          <p>By submitting your information through our contact form or secure portal, you consent to allow a tax professional from Issad Income Tax to contact you via email, phone, or text message regarding your requested tax services.</p>
        </div>
      </section>
    </>
  )
}

function PageHero({ title, text }) {
  return (
    <section className="page-hero">
      <div className="container">
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  )
}

function CtaSection({ title = 'Ready to Take the Stress Out of Tax Season?', text = 'Whether you want to drop off your documents at our new Bolingbrook office or securely upload them from anywhere in the country, we are ready to serve you.', button = 'Contact Issad Income Tax Today' }) {
  return (
    <section className="cta-section">
      <div className="container">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link to="/contact" className="btn btn-primary btn-large">{button}</Link>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Our Services</h4>
            <p><strong>Income Tax Services:</strong> Individual, Business</p>
            <p><strong>Accounting Services:</strong> Payroll, Bookkeeping</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>Phone Number: (630) 545-6363</p>
            <p>Cell Phone: (925) 822-6524</p>
            <p>Email: issadincometax@hotmail.com</p>
            <p>494 W Boughton Rd Suite 4B</p>
            <p>Bolingbrook, IL, USA</p>
          </div>
          <div className="footer-section">
            <h4>Hours</h4>
            <p>Monday - Friday: 9:00 AM - 5:00 PM</p>
            <p>Saturday - Sunday: 9:00 AM - 5:00 PM (Tax Season)</p>
            <p>Weekends (Off-Season): Closed</p>
          </div>
        </div>
        <div className="footer-ad">
          <div className="footer-ad-inner">
            <div className="ad-left">
              <img src={logoFarmers} alt="Issad Farmers" className="ad-logo" />
            </div>
            <div className="ad-body">
              <p style={{ margin: 0, fontSize: '0.98rem', lineHeight: 1.4, color: 'inherit' }}><strong>Protect what matters.</strong> Issad Farmers Insurance offers smart, trustworthy coverage for auto, home, and business that complements your tax planning. <a href="https://issadfarmers.com/" target="_blank" rel="noopener noreferrer" className="ad-link">Learn more</a></p>
            </div>
            <div className="ad-cta">
              <a href="https://issadfarmers.com/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Visit</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p><Link to="/privacy">Privacy Policy</Link> | &copy; 2026 Issad Income Tax. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

function InstructionModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  return (
    <div id="instructionModal" className={`modal${open ? ' show' : ''}`} aria-hidden={!open} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="modal-content" role="dialog" aria-modal="true" aria-labelledby="instructionModalTitle">
        <button className="modal-close" type="button" aria-label="Close" onClick={onClose}>&times;</button>
        <div className="modal-body">
          <h2 id="instructionModalTitle">Important Instruction for New Clients</h2>
          <p>It is very important that you send an email first with your full name (first name and last name) so we can send you an invite. You may contact us directly by phone or email listed on the website, or use the website form to send a secure message.</p>
        </div>
        <div className="modal-footer">
          <a className="btn btn-primary" href="https://link.intuit.com/" target="_blank" rel="noopener noreferrer" onClick={onClose}>Proceed to Intuit Portal</a>
          <button className="btn btn-secondary" type="button" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}

export default App
