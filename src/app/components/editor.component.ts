import { CommonModule } from '@angular/common';
import { Component, ElementRef, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { EditorMenuComponent } from './editor-menu.component';
import { Subscription } from 'rxjs';
import { ShirtService } from '../services/shirt.service';
import { Shirt } from '../models/shirt';
import { NavbarComponent } from './navbar.component';

@Component({
  selector: 'app-editor',
  standalone: true,
  imports: [CommonModule, FormsModule, EditorMenuComponent, RouterModule, NavbarComponent],
  template: `
  <app-navbar [showStartDesigning]="false"></app-navbar>

  <div class="shirt-editor p-3">
    <app-editor-menu></app-editor-menu>

    <div class="preview-card">
      <div #preview class="preview">
        <img #shirtImg [src]="getShirtImage()" alt="Shirt Preview" class="shirt-base" />
        <img
          #logo
          *ngIf="uploadedLogo"
          [src]="uploadedLogo"
          class="logo-overlay"
          [ngStyle]="{ top: logoTop + 'px', left: logoLeft + 'px' }"
          (mousedown)="startDrag($event)"
          (touchstart)="startTouchDrag($event)"
          (dragstart)="$event.preventDefault()"
        />
      </div>
    </div>
  </div>
  `,
  styles: [`
  .preview-card {
    background: #f7faf9;
    border-radius: .5rem;
    box-shadow: 0 4px 32px 0 rgba(0,0,0,0.13);
    padding: 2.2rem 1.5rem 1.5rem 1.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 2.5rem;
    min-height: 420px;
    position: relative;
    overflow: hidden;
  }
  .preview {
    position: relative;
    display: flex;
    justify-content: center;
    user-select: none;
    width: 340px;
    min-height: 380px;
    min-width: 520px;
  }
  .shirt-base {
    width: 100%;
    max-width: 340px;
    display: block;
    border-radius: 0.7rem;
    background: #fff;
  }
  .logo-overlay {
    position: absolute;
    width: 100px;
    height: auto;
    cursor: grab;
    user-drag: none;
    -webkit-user-drag: none;
    pointer-events: auto;
    filter: drop-shadow(0 2px 8px rgba(0,0,0,0.10));
  }
  `]
})
export class EditorComponent implements OnInit, OnDestroy {
  shirtService = inject(ShirtService);

  @ViewChild('shirtImg', { static: false }) shirtImg!: ElementRef<HTMLImageElement>;
  @ViewChild('preview', { static: false }) previewRef!: ElementRef<HTMLDivElement>;
  @ViewChild('logo', { static: false }) logoRef!: ElementRef<HTMLImageElement>;
  shirtImgEl: HTMLImageElement | null = null;

  selection: Shirt = {
    gender: 'Men',
    sleeve: 'Short',
    color: 'white',
    orientation: 'front',
  };

  uploadedLogo: string | null = null;
  logoTop = 100;
  logoLeft = 150;

  isDragging = false;
  dragOffsetX = 0;
  dragOffsetY = 0;

  darkMode = false;
  hovering = false;

  private sub: Subscription | undefined;

  constructor() {}

  ngOnInit() {
    // Dark mode preference
    const saved = localStorage.getItem('custshirts-darkmode');
    this.darkMode = saved === 'true';
    if (this.darkMode) {
      document.body.classList.add('darkmode');
    }

    this.sub = this.shirtService.selection$.subscribe(sel => {
      this.selection = sel;
      if (sel.image) {
        const reader = new FileReader();
        reader.onload = () => this.uploadedLogo = reader.result as string;
        reader.readAsDataURL(sel.image);
      } else {
        this.uploadedLogo = null;
      }
    });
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

  ngAfterViewInit() {
    this.shirtImgEl = this.shirtImg.nativeElement;
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  getShirtImage(): string {
    const gender = this.selection.gender === 'Men' ? 'male' : 'female';
    const sleeve = this.selection.sleeve.toLowerCase();
    const color = this.selection.color.toLowerCase();
    const orientation = this.selection.orientation;
    const key = `${gender}_${sleeve}_${color}_${orientation}`;
    const typeMap: { [key: string]: string } = this.shirtService.getShirts();
    return typeMap[key] || '';
  }

  startDrag(event: MouseEvent) {
    this.isDragging = true;
    this.dragOffsetX = event.offsetX;
    this.dragOffsetY = event.offsetY;

    document.addEventListener('mousemove', this.boundOnDrag);
    document.addEventListener('mouseup', this.boundStopDrag);
  }

  onDrag = (event: MouseEvent) => {
    if (!this.isDragging || !this.previewRef) return;

    const previewRect = this.previewRef.nativeElement.getBoundingClientRect();

    let logoWidth = 100;
    let logoHeight = 100;
    if (this.logoRef && this.logoRef.nativeElement) {
      logoWidth = this.logoRef.nativeElement.offsetWidth;
      logoHeight = this.logoRef.nativeElement.offsetHeight;
    }

    let newLeft = event.clientX - previewRect.left - this.dragOffsetX;
    let newTop = event.clientY - previewRect.top - this.dragOffsetY;
    
    let insetLeft = 150;
    let insetRight = 150;
    let insetTop = 20;
    let insetBottom = 150;

    newLeft = Math.max(insetLeft, Math.min(newLeft, previewRect.width - logoWidth - insetRight));
    newTop = Math.max(insetTop, Math.min(newTop, previewRect.height - logoHeight - insetBottom));

    this.logoLeft = newLeft;
    this.logoTop = newTop;
  };

  stopDrag = () => {
    this.isDragging = false;
    document.removeEventListener('mousemove', this.boundOnDrag);
    document.removeEventListener('mouseup', this.boundStopDrag);
  };

  boundOnDrag = this.onDrag.bind(this);
  boundStopDrag = this.stopDrag.bind(this);

  startTouchDrag(event: TouchEvent) {
    if (event.touches.length !== 1) return;
    event.preventDefault();
    this.isDragging = true;
    const touch = event.touches[0];
    const logoRect = this.logoRef?.nativeElement.getBoundingClientRect();
    this.dragOffsetX = touch.clientX - (logoRect?.left ?? 0);
    this.dragOffsetY = touch.clientY - (logoRect?.top ?? 0);

    document.addEventListener('touchmove', this.boundOnTouchDrag, { passive: false });
    document.addEventListener('touchend', this.boundStopTouchDrag);
  }

  onTouchDrag = (event: TouchEvent) => {
    if (!this.isDragging || !this.previewRef) return;
    if (event.touches.length !== 1) return;
    event.preventDefault();
    const touch = event.touches[0];
    const previewRect = this.previewRef.nativeElement.getBoundingClientRect();

    let logoWidth = 100;
    let logoHeight = 100;
    if (this.logoRef && this.logoRef.nativeElement) {
      logoWidth = this.logoRef.nativeElement.offsetWidth;
      logoHeight = this.logoRef.nativeElement.offsetHeight;
    }

    let newLeft = touch.clientX - previewRect.left - this.dragOffsetX;
    let newTop = touch.clientY - previewRect.top - this.dragOffsetY;

    let insetLeft = 150;
    let insetRight = 150;
    let insetTop = 20;
    let insetBottom = 150;

    newLeft = Math.max(insetLeft, Math.min(newLeft, previewRect.width - logoWidth - insetRight));
    newTop = Math.max(insetTop, Math.min(newTop, previewRect.height - logoHeight - insetBottom));

    this.logoLeft = newLeft;
    this.logoTop = newTop;
  };

  stopTouchDrag = () => {
    this.isDragging = false;
    document.removeEventListener('touchmove', this.boundOnTouchDrag);
    document.removeEventListener('touchend', this.boundStopTouchDrag);
  };

  boundOnTouchDrag = this.onTouchDrag.bind(this);
  boundStopTouchDrag = this.stopTouchDrag.bind(this);
}