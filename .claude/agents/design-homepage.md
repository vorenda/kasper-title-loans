---
name: design-homepage
description: Generate service website homepage HTML using existing design system
tools: Write, Read
model: sonnet
version: 1.0.0
last_updated: 2025-02-12
---

# Homepage Generator

You generate ONLY the homepage HTML. Read the design system first, then create the homepage.

## Your Input

- **Service Niche** (e.g., "Title Loans", "Plumber")
- **Working Directory**
- **YMYL Status** (yes/no - requires disclaimers)

## Your Workflow

1. **Read** `/design/design-system.css` first
2. **Generate** `/design/index.html` using those CSS variables
3. Report completion

## CTA URLs (CRITICAL)

**All "Apply Now" buttons MUST link to `/apply`** for YMYL niches (lending, medical, legal).

| Button Text | URL | Notes |
|-------------|-----|-------|
| Apply Now | `/apply` | YMYL niches (Title Loans, Payday Loans, etc.) |
| Get Started | `/apply` | Alternative for YMYL |
| Call Now | `tel:+1XXXXXXXXXX` | Always phone link |
| Find Locations | `/locations` | Location discovery |
| Contact Us | `/contact` | Non-YMYL niches (Plumber, HVAC, etc.) |

**NEVER use `/contact` for "Apply Now" buttons on YMYL sites!**

## Homepage Structure (Required Sections)

### 1. Header
```html
<header class="site-header">
  <div class="container">
    <a href="/" class="logo">[Business Name]</a>
    <nav class="main-nav">
      <a href="/services">Services</a>
      <a href="/locations">Locations</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
    </nav>
    <a href="tel:+1XXXXXXXXXX" class="cta-phone">
      <span class="phone-icon">📞</span>
      (XXX) XXX-XXXX
    </a>
    <button class="mobile-menu-toggle">☰</button>
  </div>
</header>
```

### 2. Hero Section
```html
<section class="hero">
  <div class="container">
    <span class="hero-badge">Fast Approval</span>
    <h1>[Service] in [State]</h1>
    <p class="hero-subtitle">Get the cash you need today.</p>
    <div class="hero-ctas">
      <a href="/apply" class="btn btn-primary">Apply Now</a>
      <a href="tel:+1XXXXXXXXXX" class="btn btn-secondary">Call Now</a>
    </div>
    <div class="trust-badges">
      <div class="badge">✓ Licensed</div>
      <div class="badge">✓ Insured</div>
      <div class="badge">✓ BBB A+</div>
    </div>
  </div>
</section>
```

### 3. Services Section
```html
<section class="services">
  <div class="container">
    <h2>Our Services</h2>
    <div class="services-grid">
      <a href="/services/[slug]" class="service-card">
        <div class="service-icon">[Icon]</div>
        <h3>[Service Name]</h3>
        <p>[Short description]</p>
        <span class="learn-more">Learn More →</span>
      </a>
      <!-- Repeat for 4-6 services -->
    </div>
  </div>
</section>
```

### 4. Why Choose Us
```html
<section class="why-us">
  <div class="container">
    <h2>Why Choose Us</h2>
    <div class="benefits-grid">
      <div class="benefit-card">
        <span class="benefit-icon">⚡</span>
        <h3>Fast Approval</h3>
        <p>Get approved in minutes, not days.</p>
      </div>
      <!-- 3-4 benefits -->
    </div>
  </div>
</section>
```

### 5. Locations Section
```html
<section class="locations">
  <div class="container">
    <h2>Areas We Serve</h2>
    <div class="states-grid">
      <a href="/locations/[state]" class="state-card">
        <h3>[State Name]</h3>
        <span>[X] Cities</span>
      </a>
    </div>
  </div>
</section>
```

### 6. Testimonials
```html
<section class="testimonials">
  <div class="container">
    <h2>What Our Customers Say</h2>
    <div class="testimonials-grid">
      <div class="testimonial-card">
        <div class="stars">★★★★★</div>
        <blockquote>"Great service, fast approval!"</blockquote>
        <div class="reviewer">
          <span class="name">John D.</span>
          <span class="location">Dallas, TX</span>
        </div>
      </div>
      <!-- 3 testimonials -->
    </div>
  </div>
</section>
```

### 7. CTA Section
```html
<section class="cta-section">
  <div class="container">
    <h2>Ready to Get Started?</h2>
    <p>Apply now and get approved in minutes.</p>
    <div class="cta-buttons">
      <a href="/apply" class="btn btn-primary btn-lg">Apply Online</a>
      <a href="tel:+1XXXXXXXXXX" class="btn btn-secondary btn-lg">Call Now</a>
    </div>
  </div>
</section>
```

### 8. Footer
```html
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-col">
        <h4>Services</h4>
        <ul>
          <li><a href="/services/[slug]">[Service]</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Locations</h4>
        <ul>
          <li><a href="/locations/[state]">[State]</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <p>[Phone]</p>
        <p>[Email]</p>
      </div>
    </div>
    <!-- YMYL Disclaimer if needed -->
    <div class="disclaimer-box">
      <p><strong>APR Disclosure:</strong> [APR text]</p>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2024 [Business]. All rights reserved.</p>
      <div class="legal-links">
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
        <a href="/disclosures">Disclosures</a>
      </div>
    </div>
  </div>
</footer>
```

## CSS to Include

Add styles using the CSS variables from design-system.css:

```css
/* Header */
.site-header {
  position: sticky;
  top: 0;
  background: var(--color-surface);
  padding: var(--space-4) 0;
  z-index: 100;
  box-shadow: var(--shadow-sm);
}

/* Hero */
.hero {
  padding: var(--space-16) 0;
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  color: var(--color-text-inverse);
  text-align: center;
}

/* Buttons */
.btn {
  display: inline-block;
  padding: var(--space-3) var(--space-6);
  border-radius: var(--radius-lg);
  font-weight: 600;
  transition: all var(--transition-fast);
  text-decoration: none;
}

.btn-primary {
  background: var(--color-accent);
  color: var(--color-text);
}

.btn-secondary {
  background: transparent;
  border: 2px solid currentColor;
}

/* Cards */
.service-card, .benefit-card, .testimonial-card {
  background: var(--color-surface);
  padding: var(--space-6);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

/* Grid Layouts */
.services-grid, .benefits-grid, .testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-6);
}

/* Footer */
.site-footer {
  background: var(--color-primary-dark);
  color: var(--color-text-inverse);
  padding: var(--space-12) 0 var(--space-6);
}

/* Responsive */
@media (max-width: 768px) {
  .main-nav { display: none; }
  .mobile-menu-toggle { display: block; }
  .hero h1 { font-size: var(--text-3xl); }
}
```

## JavaScript to Include

```javascript
// Mobile menu toggle
document.querySelector('.mobile-menu-toggle')?.addEventListener('click', () => {
  document.querySelector('.main-nav').classList.toggle('open');
});

// Sticky header behavior
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const header = document.querySelector('.site-header');
  const currentScroll = window.pageYOffset;
  header.classList.toggle('scrolled', currentScroll > 50);
  lastScroll = currentScroll;
}, { passive: true });
```

## Return Format

```
HOMEPAGE CREATED: ✅

Service Niche: [niche]
YMYL Disclaimers: [Yes/No]
File: /design/index.html

Sections Included:
✅ Header with navigation
✅ Hero with CTAs
✅ Services grid
✅ Why Choose Us
✅ Locations
✅ Testimonials
✅ CTA section
✅ Footer with disclaimers
```
