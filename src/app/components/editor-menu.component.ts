import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ShirtService } from '../services/shirt.service';
import { TextModalComponent } from './text-modal.component';

@Component({
  selector: 'app-editor-menu',
  imports: [CommonModule, FormsModule, TextModalComponent],
  template: `
  <div>
    <div
      class="orientation-dropdown"
      *ngIf="dropdownOpen"
      [ngStyle]="{ top: dropdownTop + 'px', left: dropdownLeft + 'px' }"
    >
      <button
        *ngFor="let shirtIcon of shirtIcons; let i = index"
        type="button"
        class="menu-btn orientation-btn"
        (click)="selectOrientation(i)">
        <span [innerHTML]="shirtIcon"></span>
      </button>
    </div>

    <div class="d-flex justify-content-center align-items-center">
      <div class="menu-bar">
        <div class="menu-group d-flex flex-column">
          <div class="menu-label">Gender</div>
          <div class="d-flex gap-1">
            <button type="button" class="menu-btn" [class.active]="isSelected('gender', 'Men')" (click)="selectGender('Men')">Men</button>
            <button type="button" class="menu-btn" [class.active]="isSelected('gender', 'Women')" (click)="selectGender('Women')">Women</button>
          </div>
        </div>
        <div class="menu-separator"></div>

        <div class="menu-group d-flex flex-column">
          <div class="menu-label">Sleeve Type</div>
          <div class="d-flex gap-1">
            <button type="button" class="menu-btn" [class.active]="isSelected('sleeve', 'Short')" (click)="selectSleeve('Short')">Short</button>
            <button type="button" class="menu-btn" [class.active]="isSelected('sleeve', 'Long')" (click)="selectSleeve('Long')">Long</button>
          </div>
        </div>
        <div class="menu-separator"></div>

        <div class="menu-group orientation-group d-flex flex-column" style="position: relative;">
          <div class="menu-label">Orientation</div>
          <button #orientationBtn type="button" class="menu-btn orientation-btn" (click)="openDropdown(orientationBtn)" [attr.aria-expanded]="dropdownOpen">
            <span [innerHTML]="shirtIcons[selectedIconIndex]"></span>
          </button>
        </div>
        <div class="menu-separator"></div>

        <div class="menu-group color-group d-flex flex-column">
          <div class="menu-label">Color</div>
          <div class="d-flex gap-1 pt-1" style="height: 1.8rem;">
            <button *ngFor="let c of colors"
                    type="button"
                    class="color-btn"
                    [ngStyle]="{ backgroundColor: c }"
                    [class.selected]="isSelected('color', c)"
                    (click)="selectColor(c)">
            </button>
          </div>
        </div>
        <div class="menu-separator"></div>

        <div class="menu-group d-flex flex-column">
          <div class="menu-label">Customize</div>
          <div class="d-flex gap-1">
            <label class="upload-label" style="white-space: nowrap">
              <span>Upload Logo</span>
              <input type="file" accept="image/*" (change)="onFileSelected($event)" hidden>
            </label>
            <button type="button" class="menu-btn" (click)="openTextModal()" style="white-space: nowrap">Add Text</button>
          </div>
        </div>
        <div class="menu-separator"></div>

        <div class="menu-group d-flex flex-column">
          <div class="menu-label">Checkout</div>
          <div class="d-flex gap-1">
            <button type="button" class="menu-btn" [class.active]="isSelected('gender', 'Men')" (click)="null" style="white-space: nowrap">Save to Cart</button>
          </div>
        </div>
      </div>
    </div>

  </div>

  <app-text-modal
    *ngIf="showTextModal"
    [show]="showTextModal"
    (closeModal)="showTextModal = false"
    (addText)="handleAddText($event)">
  </app-text-modal>
  `,
  styles: `
    @import 'styles';

    .menu-bar {
      display: flex;
      align-items: center;
      gap: 0.2rem;
      padding: 0.5rem 0.5rem;
      padding-top: .2rem;
      background: rgba(34, 34, 34, 0.98);
      border-radius: 0.5rem;
      box-shadow: 0 2px 12px 0 rgba(0,0,0,0.10);
      font-size: 0.85rem;
      overflow-x: auto;
    }

    .menu-group {
      display: flex;
      align-items: center;
      gap: 0.2rem;
    }

    .menu-btn {
      background: none;
      border: 1.2px solid #444;
      color: #eee;
      padding: 0.18rem 0.65rem;
      border-radius: 0.35rem;
      font-size: 0.85rem;
      font-weight: 500;
      transition: background 0.13s, color 0.13s, border 0.13s;
      cursor: pointer;
      outline: none;
      min-width: 1.8rem;
      min-height: 1.8rem;
    }
    .menu-btn.active, .menu-btn:hover {
      background: rgba(255,255,255,0.10);
      color: #fff;
      border-color: #888;
    }

    .menu-label {
      font-size: 0.7rem;
      font-weight: 500;
      color: #aaa;
      user-select: none;
    }

    .menu-separator {
      min-width: 1.2px;
      height: 2rem;
      background: rgba(255,255,255,0.10);
      margin: 0 0.6rem;
      // border-radius: 1px;
      // align-self: center;
      // display: inline-block;
    }

    .color-group {
      gap: 0.18rem;
    }
    .color-btn {
      width: 1.1rem;
      height: 1.2rem;
      border-radius: 0.25rem;
      border: 1.5px solid #444;
      outline: none;
      cursor: pointer;
      transition: border 0.13s, transform 0.09s;
      box-shadow: 0 1px 2px 0 rgba(0,0,0,0.06);
      display: inline-block;
      padding: 0;
    }
    .color-btn.selected, .color-btn:hover {
      border: 2px solid #fff;
      transform: scale(1.08);
    }

    .upload-label {
      display: flex;
      align-items: center;
      background: #232323;
      color: #eee;
      border-radius: 0.35rem;
      padding: 0.18rem 0.7rem;
      font-size: 0.85rem;
      font-weight: 500;
      cursor: pointer;
      border: 1.2px solid #444;
      transition: background 0.13s, color 0.13s, border 0.13s;
      gap: 0.3rem;
      min-height: 1.8rem;
    }
    .upload-label:hover {
      background: rgba(255,255,255,0.10);
      color: #fff;
      border-color: #888;
    }

        .orientation-group {
      // position: relative;
    }

    .orientation-btn {
      padding: 0 0.4rem;
    }
    
    .orientation-dropdown {
      position: absolute;
      top: 2.2rem;
      left: -.3rem;
      background: #232323;
      border-radius: 0.35rem;
      box-shadow: 0 2px 12px 0 rgba(0,0,0,0.13);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.2rem;
      z-index: 100;
      width: 3.1rem;
      padding: 0.4rem;
      /* Prevent dropdown from affecting menu-bar height */
      pointer-events: auto;
    }
    .orientation-option {
      background: none;
      border: none;
      color: #eee;
      font-size: 1.3rem;
      padding: 0.18rem 0.65rem;
      border-radius: 0.35rem;
      cursor: pointer;
      transition: background 0.13s, color 0.13s;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .orientation-option:hover {
      background: rgba(255,255,255,0.10);
      color: #fff;
    }

    @media (max-width: 600px) {
      .menu-separator {
        margin: 0 0.3rem;
        height: 1.2rem;
      }
    }
  `
})
export class EditorMenuComponent {
  shirtService: ShirtService = inject(ShirtService);
  colors = ['white', 'black', 'gray', 'navy', 'red', 'green', 'brown', 'beige', 'pink'];
  showTextModal = false;

  selection = { gender: 'Men', sleeve: 'Short', color: 'white' };

  orientations: Array<'front' | 'back' | 'left' | 'right'> = ['front', 'back', 'left', 'right'];
  selectedOrientation: 'front' | 'back' | 'left' | 'right' = 'front';
  dropdownOpen = false;
  dropdownTop = 0;
  dropdownLeft = 0;
  checkImageQuality = false;

  shirtIcons = this.shirtService.getShirtIcons();
  selectedIconIndex = 0;

  constructor() {
    this.shirtService.selection$.subscribe(sel => {
      this.selection = { ...this.selection, ...sel };
    });
  }

  openTextModal() {
    this.showTextModal = true;
  }

  handleAddText(event: {text: string, font: string, color: string}) {
    // Handle the added text (e.g., add to canvas or state)
    // event.text, event.font, event.color
  }

  openDropdown(btn: HTMLElement) {
    const rect = btn.getBoundingClientRect();
    // Adjust for scroll and menu-bar position
    this.dropdownTop = rect.bottom + window.scrollY;
    this.dropdownLeft = rect.left + window.scrollX + -6;
    this.dropdownOpen = !this.dropdownOpen;
  }

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  selectOrientation(orientation: number) {
    this.selectedIconIndex = orientation;
    this.selectedOrientation = this.orientations[orientation];
    this.dropdownOpen = false;
    this.shirtService.updateSelection({ orientation: this.selectedOrientation });
  }

  isSelected(type: 'gender' | 'sleeve' | 'color', value: string) {
    return this.selection[type] === value;
  }

  selectGender(gender: 'Men' | 'Women') {
    this.shirtService.updateSelection({ gender });
  }

  selectSleeve(sleeve: 'Short' | 'Long') {
    this.shirtService.updateSelection({ sleeve });
  }

  selectColor(color: string) {
    this.shirtService.updateSelection({ color });
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.validateImageFile(file);
    }
  }

  validateImageFile(file: File) {
    if (this.checkImageQuality && file.size < 100 * 1024) {
      alert('Please upload a higher quality image (at least 100KB).');
      return;
    }

    const img = new Image();
    img.onload = () => {
      if (this.checkImageQuality && (img.width < 1000 || img.height < 1000)) {
        alert('Please upload a logo at least 1000x1000 pixels for best print quality.');
        return;
      }
      // If valid, update selection
      this.shirtService.updateSelection({ image: file });
    };
    img.onerror = () => {
      alert('Invalid image file.');
    };
    img.src = URL.createObjectURL(file);
  }
}
