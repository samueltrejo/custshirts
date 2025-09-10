import { NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-text-modal',
  standalone: true,
  imports: [FormsModule, NgFor],
  template: `
    <div class="modal-backdrop" (click)="close()"></div>
    <div class="modal-content" (click)="$event.stopPropagation()">
      <div class="modal-title mb-2">Add Text</div>
      <form (ngSubmit)="submit()" autocomplete="off">
        <input
          class="modal-input"
          [(ngModel)]="text"
          name="text"
          placeholder="Enter your text"
          maxlength="40"
          required
          autofocus
        />
        <div class="modal-row">
          <select class="modal-select" [(ngModel)]="font" name="font">
            <option value="">test</option>
            <option *ngFor="let f of fonts" [value]="f">{{f}}</option>
          </select>
          <input type="color" class="modal-color" [(ngModel)]="color" name="color" />
        </div>
        <div class="modal-actions">
          <button type="button" class="modal-btn secondary" (click)="close()">Cancel</button>
          <button type="submit" class="modal-btn primary">Add</button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.32);
      z-index: 2000;
    }
    .modal-content {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(34,34,34,0.98);
      color: #eee;
      border-radius: 0.5rem;
      min-width: 260px;
      max-width: 92vw;
      width: 320px;
      padding: 1.2rem 1.1rem 1rem 1.1rem;
      z-index: 2010;
      box-shadow: 0 2px 16px 0 rgba(0,0,0,0.13);
      display: flex;
      flex-direction: column;
      align-items: stretch;
      font-size: 0.98rem;
    }
    .modal-title {
      font-size: 1.08rem;
      font-weight: 600;
      color: #bdbdbd;
      margin-bottom: 0.7rem;
      letter-spacing: 0.01em;
      text-align: left;
    }
    .modal-input {
      background: #232323;
      color: #eee;
      border: 1.2px solid #444;
      border-radius: 0.35rem;
      padding: 0.45rem 0.7rem;
      font-size: 1rem;
      margin-bottom: 0.7rem;
      outline: none;
      width: 100%;
      transition: border 0.13s;
    }
    .modal-input:focus {
      border-color: #888;
    }
    .modal-row {
      display: flex;
      gap: 0.7rem;
      margin-bottom: 0.9rem;
      align-items: center;
    }
    .modal-select {
      background: #232323;
      color: #eee;
      border: 1.2px solid #444;
      border-radius: 0.35rem;
      padding: 0.35rem 0.7rem;
      font-size: 0.98rem;
      outline: none;
      flex: 1 1 auto;
      min-width: 0;
      transition: border 0.13s;
    }
    .modal-select:focus {
      border-color: #888;
    }
    .modal-color {
      width: 2.1rem;
      height: 2.1rem;
      border: none;
      background: none;
      padding: 0;
      cursor: pointer;
      border-radius: 0.35rem;
      box-shadow: 0 1px 2px 0 rgba(0,0,0,0.07);
      outline: none;
    }
    .modal-actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
      margin-top: 0.2rem;
    }
    .modal-btn {
      border: 1.2px solid #444;
      border-radius: 0.35rem;
      background: none;
      color: #eee;
      font-size: 0.97rem;
      font-weight: 500;
      padding: 0.32rem 1.1rem;
      cursor: pointer;
      transition: background 0.13s, color 0.13s, border 0.13s;
      outline: none;
    }
    .modal-btn.primary {
      background: rgba(255,255,255,0.10);
      color: #fff;
      border-color: #888;
    }
    .modal-btn.secondary:hover, .modal-btn.primary:hover {
      background: rgba(255,255,255,0.16);
      color: #fff;
      border-color: #aaa;
    }
    @media (max-width: 400px) {
      .modal-content {
        min-width: 0;
        width: 98vw;
        padding: 1rem 0.3rem 0.7rem 0.3rem;
      }
    }
  `]
})
export class TextModalComponent {
  @Input() show = false;
  @Output() closeModal = new EventEmitter<void>();
  @Output() addText = new EventEmitter<{text: string, font: string, color: string}>();

  text = '';
  font = 'Arial';
  color = '#ffffff';

  fonts = ['Arial', 'Georgia', 'Impact', 'Comic Sans MS', 'Courier New', 'Times New Roman'];

  close() {
    this.closeModal.emit();
  }

  submit() {
    if (this.text.trim()) {
      this.addText.emit({ text: this.text, font: this.font, color: this.color });
      this.close();
    }
  }
}