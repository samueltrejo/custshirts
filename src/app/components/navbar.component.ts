import { NgClass, NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, NgClass, NgIf],
  template: `
    <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-2 px-3" [class.darkmode-navbar]="darkMode">
      <a class="navbar-brand fw-bold" routerLink="/">CustShirts</a>
      <div class="ms-auto d-flex gap-2 align-items-center">
        <a *ngIf="showStartDesigning" class="btn btn-outline-dark btn-sm nav-btn d-none d-md-block" routerLink="/editor">Start Designing</a>
        <a class="btn btn-outline-secondary btn-sm nav-btn d-none d-md-block" routerLink="/track">Track Order</a>
        <button class="hamburger-btn d-md-none" type="button" (click)="menuOpen = !menuOpen">
          <i class="bi bi-list"></i>
        </button>
        <span class="cart-btn d-flex align-items-center justify-content-center" routerLink="/cart" tabindex="0" title="View Cart">
          <i
            class="bi"
            [ngClass]="{
              'bi-cart2': darkMode || !darkMode,
              'bi-cart4': !darkMode && hovering.cart
            }"
            (mouseenter)="hovering.cart= true"
            (mouseleave)="hovering.cart = false"
            ></i>
        </span>
        <span
          class="darkmode-toggle"
          tabindex="0"
          role="button"
          (click)="toggleDarkMode()"
          [attr.aria-pressed]="darkMode"
          [attr.title]="darkMode ? 'Switch to light mode' : 'Switch to dark mode'"
        >
          <i
            class="bi"
            [ngClass]="{
              'bi-moon-fill': darkMode,
              'bi-sun': !darkMode && !hovering.dark,
              'bi-sun-fill': !darkMode && hovering.dark
            }"
            (mouseenter)="hovering.dark= true"
            (mouseleave)="hovering.dark = false"
          ></i>
        </span>
      </div>

      <div id="collapseOne" class="accordion-collapse collapse d-md-none" [ngClass]="{'show d-block w-100' : menuOpen, '' : !menuOpen}" data-bs-parent="#accordionExample">
        <div class="accordion-body d-flex flex-column gap-2">
          <a *ngIf="showStartDesigning" class="btn btn-outline-dark btn-sm nav-btn w-100" routerLink="/editor">Start Designing</a>
          <a class="btn btn-outline-secondary btn-sm nav-btn w-100" routerLink="/track">Track Order</a>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .hamburger-btn {
      background: none;
      border: none;
      font-size: 1.7rem;
      color: #444;
      padding: 0 0.2rem;
      display: flex;
      align-items: center;
      cursor: pointer;
      outline: none;
    }
    .darkmode-navbar .hamburger-btn {
      color: #eee;
    }
    .navbar {
      transition: background 0.2s;
    }
    .navbar.darkmode-navbar {
      background: #232323 !important;
      color: #eee !important;
      border-bottom: 1px solid #444;
    }
    .navbar.darkmode-navbar .navbar-brand,
    .navbar.darkmode-navbar .nav-btn,
    .navbar.darkmode-navbar .btn-outline-secondary {
      color: #eee !important;
      border-color: #444 !important;
      background: #232323 !important;
    }
    .navbar.darkmode-navbar .btn-outline-dark {
      color: #fff !important;
      border-color: #888 !important;
      background: #232323 !important;
    }
    .nav-btn {
      min-width: 110px;
      font-weight: 500;
      border-radius: 0.3rem;
    }
    .darkmode-toggle,
    .cart-btn,
    .hamburger-btn {
      cursor: pointer;
      font-size: 1.45rem;
      color: #fbbf24;
      display: flex;
      align-items: center;
      transition: color 0.2s;
      background: none;
      border: none;
      outline: none;
      padding: 0 0.2rem;
      width: 1.45rem;
      height: 1.45rem;
    }
    .darkmode-toggle:hover {
      color: #fbbf24;
    }
    .darkmode-navbar .darkmode-toggle,
    .darkmode-navbar .cart-btn {
      color: #eee;
    }
    .darkmode-navbar .darkmode-toggle:hover,
    .darkmode-navbar .cart-btn:hover {
      color: #fbbf24;
    }
    .bi-moon, .bi-moon-fill {
      font-size: 1.1rem;
      margin-left: .2rem;
    }
    .bi-cart2, .bi-cart4 {
      font-size: 1.45rem;
      margin-left: .2rem;
    }
    .cart-btn {
      margin-left: .2rem;
      margin-bottom: .2rem;
    }
  `]
})
export class NavbarComponent {
  @Input() showStartDesigning = true;
  darkMode = false;
  menuOpen = false;

  hovering = {
    cart: false,
    dark: false,
  }

  ngOnInit() {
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