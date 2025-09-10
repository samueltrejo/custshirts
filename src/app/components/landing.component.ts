import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from './navbar.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterModule, NavbarComponent],
  template: `
    <app-navbar [showStartDesigning]="true"></app-navbar>

    <div [class.darkmode]="darkMode">
      <div class="landing-hero px-3 py-5">
        <div class="container">
          <div class="row">
            <div class="hero-content text-start col-12 col-md-4">
              <h1 class="display-5 fw-bold mb-2">CustShirts</h1>
              <p class="lead mb-3">
                Design your own shirt. Fast. Easy. Unique.<br>
                High-quality custom shirts for everyone.
              </p>
              <a class="btn btn-dark btn-sm px-4 hero-btn" routerLink="/editor">Start Designing</a>
            </div>
            <img src="assets/hero.jpg" alt="Custom Shirt Example" class="hero-bg-img col-12 col-md-8" aria-hidden="true" />
          </div>
        </div>

      </div>

      <div class="section-alt py-5">
        <div class="container">
          <div class="row text-center g-4">
            <div class="col-12 col-md-4">
              <div class="feature-card p-4 h-100">
                <div class="mb-3 display-6">🎨</div>
                <h5 class="fw-semibold mb-2">Easy Online Editor</h5>
                <p class="text-muted">Create your shirt in minutes with our intuitive design tool.</p>
              </div>
            </div>
            <div class="col-12 col-md-4">
              <div class="feature-card p-4 h-100">
                <div class="mb-3 display-6">👕</div>
                <h5 class="fw-semibold mb-2">Premium Quality</h5>
                <p class="text-muted">We use only the best materials and printing techniques.</p>
              </div>
            </div>
            <div class="col-12 col-md-4">
              <div class="feature-card p-4 h-100">
                <div class="mb-3 display-6">🚚</div>
                <h5 class="fw-semibold mb-2">Fast Delivery</h5>
                <p class="text-muted">Get your custom shirts delivered to your door, quickly and reliably.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="section-alt py-5">
        <div class="container">
          <h2 class="text-center mb-4 fw-bold">How It Works</h2>
          <div class="row text-center g-4">
            <div class="col-12 col-md-4">
              <div class="process-step p-3">
                <div class="mb-2 fs-1 text-primary">
                  <i class="bi bi-palette"></i>
                </div>
                <h6 class="fw-semibold mb-2">Design</h6>
                <p class="text-muted small">Use our editor to create your perfect shirt.</p>
              </div>
            </div>
            <div class="col-12 col-md-4">
              <div class="process-step p-3">
                <div class="mb-2 fs-1 text-success">
                  <i class="bi bi-cart"></i>
                </div>
                <h6 class="fw-semibold mb-2">Order</h6>
                <p class="text-muted small">Place your order securely online.</p>
              </div>
            </div>
            <div class="col-12 col-md-4">
              <div class="process-step p-3">
                <div class="mb-2 fs-1 text-warning">
                  <i class="bi bi-emoji-smile"></i>
                </div>
                <h6 class="fw-semibold mb-2">Enjoy</h6>
                <p class="text-muted small">Receive your shirt and wear it with pride!</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="cta-section text-center py-5">
        <h3 class="fw-bold mb-3">Ready to create your own shirt?</h3>
        <a class="btn btn-dark btn-sm px-4" routerLink="/editor">Get Started</a>
      </div>

      <footer class="text-center py-4 text-muted small">
        &copy; {{year}} CustShirts. All rights reserved.
      </footer>
    </div>
  `,
  styles: [`
    .landing-hero {
      padding: 0 0 0 2vw;
      overflow: hidden;
      background: #35374d;
    }

    .hero-content {
      padding: 2.5rem 2rem;
      color: #f8f9fa;
    }
    .hero-btn {
      font-size: 1rem;
      border-radius: 0.3rem;
      font-weight: 500;
      margin-top: 0.5rem;
    }
    .section-alt .feature-card,
    .section-alt .process-step {
      border: none;
    }
    .section-alt .text-muted {
      color: #adb5bd !important;
    }
    .darkmode .section-alt {
      background: #232323;
      color: #e9ecef;
    }
    .darkmode .section-alt .feature-card,
    .darkmode .section-alt .process-step {
      background: #181a1b;
      color: #e9ecef;
    }
    .darkmode .section-alt .text-muted {
      color: #b0b6ba !important;
    }
    .feature-card, .process-step {
      border-radius: 1rem;
      box-shadow: 0 2px 12px 0 rgba(0,0,0,0.06);
      transition: background 0.2s, color 0.2s;
    }
    .cta-section {
      margin: 2rem 0;
      transition: background 0.2s, color 0.2s;
    }
    .darkmode .cta-section {
      background: #232323 !important;
      color: #eee;
    }
    .btn, .btn-sm {
      font-size: 1rem;
      padding: 0.32rem 1.1rem;
      border-radius: 0.3rem;
      font-weight: 500;
      transition: background 0.2s, color 0.2s, border 0.2s;
    }
    .darkmode .btn-dark {
      background: #fff !important;
      color: #232323 !important;
      border-color: #fff !important;
    }
    .darkmode .btn-outline-dark {
      color: #fff !important;
      border-color: #fff !important;
      background: transparent !important;
    }
    .darkmode .btn-outline-secondary {
      color: #eee !important;
      border-color: #888 !important;
      background: transparent !important;
    }
    .darkmode .text-muted {
      color: #bbb !important;
    }
    .darkmode footer {
      color: #bbb !important;
    }
    .darkmode-toggle {
      cursor: pointer;
      font-size: 1.45rem;
      color: #444;
      display: flex;
      align-items: center;
      transition: color 0.2s;
      background: none;
      border: none;
      outline: none;
      padding: 0 0.2rem;
    }
    .darkmode-toggle:focus,
    .darkmode-toggle:hover {
      color: #fbbf24; /* yellow for sun, or pick a highlight color */
    }
    .darkmode-navbar .darkmode-toggle,
    .darkmode .darkmode-toggle {
      color: #eee;
    }
    .darkmode-navbar .darkmode-toggle:hover,
    .darkmode .darkmode-toggle:hover {
      color: #fbbf24;
    }
    @media (max-width: 600px) {
      .landing-hero {
        flex-direction: column;
        align-items: flex-start;
        min-height: 320px;
        padding: 0;
      }
      .hero-content {
        margin: 1.5rem 0.5rem 0.5rem 0.5rem;
        width: 100%;
      }
      .feature-card, .process-step {
        border-radius: 0.7rem;
        padding: 1.2rem 0.7rem;
      }
      .cta-section {
        border-radius: 0.7rem;
        margin: 1rem 0;
      }
      .navbar {
        flex-direction: column;
        align-items: flex-start;
        padding: 0.7rem 0.5rem;
      }
      .navbar-brand {
        margin-bottom: 0.5rem;
      }
      .nav-btn {
        min-width: 90px;
        font-size: 0.98rem;
      }
    }
    @media (max-width: 600px) {
      .landing-hero {
        flex-direction: column;
        align-items: flex-start;
        min-height: 320px;
        padding: 0;
      }
      .hero-content {
        margin: 1.5rem 0.5rem 0.5rem 0.5rem;
        width: 100%;
      }
    }
  `]
})
export class LandingComponent implements OnInit {
  year = new Date().getFullYear();
  darkMode = false;
  hovering = false;

  ngOnInit() {
    // Load dark mode preference from localStorage
    const saved = localStorage.getItem('custshirts-darkmode');
    this.darkMode = saved === 'true';
    if (this.darkMode) {
      document.body.classList.add('darkmode');
    }
  }

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    localStorage.setItem('custshirts-darkmode', this.darkMode ? 'true' : 'false');
    if (this.darkMode) {
      document.body.classList.add('darkmode');
    } else {
      document.body.classList.remove('darkmode');
    }
  }
}