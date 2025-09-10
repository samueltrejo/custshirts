import { inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Shirt } from '../models/shirt';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root'
})
export class ShirtService {
  private readonly sanatizer: DomSanitizer = inject(DomSanitizer);
  private selectionSubject = new BehaviorSubject<Shirt>({
    gender: 'Men',
    sleeve: 'Short',
    color: 'white',
    orientation: 'front',
  });

  private readonly shirtImages: { [key: string]: string } = {
      'male_short_white_front': 'https://www.ooshirts.com/images/lab_shirts/White-23-F.jpg',
      'male_short_white_back': 'https://www.ooshirts.com/images/lab_shirts/White-23-B.jpg',
      'male_short_white_left': 'https://www.ooshirts.com/images/lab_shirts/White-23-L.jpg',
      'male_short_white_right': 'https://www.ooshirts.com/images/lab_shirts/White-23-R.jpg',
      'male_short_black_front': 'https://www.ooshirts.com/images/lab_shirts/Black-23-F.jpg',
      'male_short_black_back': 'https://www.ooshirts.com/images/lab_shirts/Black-23-B.jpg',
      'male_short_black_left': 'https://www.ooshirts.com/images/lab_shirts/Black-23-L.jpg',
      'male_short_black_right': 'https://www.ooshirts.com/images/lab_shirts/Black-23-R.jpg',
      'male_short_gray_front': 'https://www.ooshirts.com/images/lab_shirts/Charcoal-Heather-23-F.jpg',
      'male_short_gray_back': 'https://www.ooshirts.com/images/lab_shirts/Charcoal-Heather-23-B.jpg',
      'male_short_gray_left': 'https://www.ooshirts.com/images/lab_shirts/Charcoal-Heather-23-L.jpg',
      'male_short_gray_right': 'https://www.ooshirts.com/images/lab_shirts/Charcoal-Heather-23-R.jpg',
      'male_short_navy_front': 'https://www.ooshirts.com/images/lab_shirts/Navy-23-F.jpg',
      'male_short_navy_back': 'https://www.ooshirts.com/images/lab_shirts/Navy-23-B.jpg',
      'male_short_navy_left': 'https://www.ooshirts.com/images/lab_shirts/Navy-23-L.jpg',
      'male_short_navy_right': 'https://www.ooshirts.com/images/lab_shirts/Navy-23-R.jpg',
      'male_short_red_front': 'https://www.ooshirts.com/images/lab_shirts/Deep-Red-23-F.jpg',
      'male_short_red_back': 'https://www.ooshirts.com/images/lab_shirts/Deep-Red-23-B.jpg',
      'male_short_red_left': 'https://www.ooshirts.com/images/lab_shirts/Deep-Red-23-L.jpg',
      'male_short_red_right': 'https://www.ooshirts.com/images/lab_shirts/Deep-Red-23-R.jpg',
      'male_short_green_front': 'https://www.ooshirts.com/images/lab_shirts/Kelly-Green-23-F.jpg',
      'male_short_green_back': 'https://www.ooshirts.com/images/lab_shirts/Kelly-Green-23-B.jpg',
      'male_short_green_left': 'https://www.ooshirts.com/images/lab_shirts/Kelly-Green-23-L.jpg',
      'male_short_green_right': 'https://www.ooshirts.com/images/lab_shirts/Kelly-Green-23-R.jpg',
      'male_short_brown_front': 'https://www.ooshirts.com/images/lab_shirts/Dark-Chocolate-23-F.jpg',
      'male_short_brown_back': 'https://www.ooshirts.com/images/lab_shirts/Dark-Chocolate-23-B.jpg',
      'male_short_brown_left': 'https://www.ooshirts.com/images/lab_shirts/Dark-Chocolate-23-L.jpg',
      'male_short_brown_right': 'https://www.ooshirts.com/images/lab_shirts/Dark-Chocolate-23-R.jpg',
      'male_short_beige_front': 'https://www.ooshirts.com/images/lab_shirts/Pebble-23-F.jpg',
      'male_short_beige_back': 'https://www.ooshirts.com/images/lab_shirts/Pebble-23-B.jpg',
      'male_short_beige_left': 'https://www.ooshirts.com/images/lab_shirts/Pebble-23-L.jpg',
      'male_short_beige_right': 'https://www.ooshirts.com/images/lab_shirts/Pebble-23-R.jpg',
      'male_short_pink_front': 'https://www.ooshirts.com/images/lab_shirts/Wow-Pink-23-F.jpg',
      'male_short_pink_back': 'https://www.ooshirts.com/images/lab_shirts/Wow-Pink-23-B.jpg',
      'male_short_pink_left': 'https://www.ooshirts.com/images/lab_shirts/Wow-Pink-23-L.jpg',
      'male_short_pink_right': 'https://www.ooshirts.com/images/lab_shirts/Wow-Pink-23-R.jpg',
      'male_long_white_front': 'https://www.ooshirts.com/images/lab_shirts/White-105-F.jpg',
      'male_long_white_back': 'https://www.ooshirts.com/images/lab_shirts/White-105-B.jpg',
      'male_long_white_left': 'https://www.ooshirts.com/images/lab_shirts/White-105-L.jpg',
      'male_long_white_right': 'https://www.ooshirts.com/images/lab_shirts/White-105-R.jpg',
      'male_long_black_front': 'https://www.ooshirts.com/images/lab_shirts/Black-105-F.jpg',
      'male_long_black_back': 'https://www.ooshirts.com/images/lab_shirts/Black-105-B.jpg',
      'male_long_black_left': 'https://www.ooshirts.com/images/lab_shirts/Black-105-L.jpg',
      'male_long_black_right': 'https://www.ooshirts.com/images/lab_shirts/Black-105-R.jpg',
      'male_long_gray_front': 'https://www.ooshirts.com/images/lab_shirts/Charcoal-Black-Triblend-105-F.jpg',
      'male_long_gray_back': 'https://www.ooshirts.com/images/lab_shirts/Charcoal-Black-Triblend-105-B.jpg',
      'male_long_gray_left': 'https://www.ooshirts.com/images/lab_shirts/Charcoal-Black-Triblend-105-L.jpg',
      'male_long_gray_right': 'https://www.ooshirts.com/images/lab_shirts/Charcoal-Black-Triblend-105-R.jpg',
      'male_long_navy_front': 'https://www.ooshirts.com/images/lab_shirts/Navy-105-F.jpg',
      'male_long_navy_back': 'https://www.ooshirts.com/images/lab_shirts/Navy-105-B.jpg',
      'male_long_navy_left': 'https://www.ooshirts.com/images/lab_shirts/Navy-105-L.jpg',
      'male_long_navy_right': 'https://www.ooshirts.com/images/lab_shirts/Navy-105-R.jpg',
      'male_long_red_front': 'https://www.ooshirts.com/images/lab_shirts/Red-105-F.jpg',
      'male_long_red_back': 'https://www.ooshirts.com/images/lab_shirts/Red-105-B.jpg',
      'male_long_red_left': 'https://www.ooshirts.com/images/lab_shirts/Red-105-L.jpg',
      'male_long_red_right': 'https://www.ooshirts.com/images/lab_shirts/Red-105-R.jpg',
      'male_long_green_front': 'https://www.ooshirts.com/images/lab_shirts/Kelly-105-F.jpg',
      'male_long_green_back': 'https://www.ooshirts.com/images/lab_shirts/Kelly-105-B.jpg',
      'male_long_green_left': 'https://www.ooshirts.com/images/lab_shirts/Kelly-105-L.jpg',
      'male_long_green_right': 'https://www.ooshirts.com/images/lab_shirts/Kelly-105-R.jpg',
      'male_long_brown_front': 'https://www.ooshirts.com/images/lab_shirts/Vintage-Brown-105-F.jpg',
      'male_long_brown_back': 'https://www.ooshirts.com/images/lab_shirts/Vintage-Brown-105-B.jpg',
      'male_long_brown_left': 'https://www.ooshirts.com/images/lab_shirts/Vintage-Brown-105-L.jpg',
      'male_long_brown_right': 'https://www.ooshirts.com/images/lab_shirts/Vintage-Brown-105-R.jpg',
      'male_long_beige_front': 'https://www.ooshirts.com/images/lab_shirts/Soft-Cream-105-F.jpg',
      'male_long_beige_back': 'https://www.ooshirts.com/images/lab_shirts/Soft-Cream-105-B.jpg',
      'male_long_beige_left': 'https://www.ooshirts.com/images/lab_shirts/Soft-Cream-105-L.jpg',
      'male_long_beige_right': 'https://www.ooshirts.com/images/lab_shirts/Soft-Cream-105-R.jpg',
      'male_long_pink_front': 'https://www.ooshirts.com/images/lab_shirts/Berry-105-F.jpg',
      'male_long_pink_back': 'https://www.ooshirts.com/images/lab_shirts/Berry-105-B.jpg',
      'male_long_pink_left': 'https://www.ooshirts.com/images/lab_shirts/Berry-105-L.jpg',
      'male_long_pink_right': 'https://www.ooshirts.com/images/lab_shirts/Berry-105-R.jpg',
      'female_short_white_front': 'https://www.ooshirts.com/images/lab_shirts/White-18-F.jpg',
      'female_short_white_back': 'https://www.ooshirts.com/images/lab_shirts/White-18-B.jpg',
      'female_short_white_left': 'https://www.ooshirts.com/images/lab_shirts/White-18-L.jpg',
      'female_short_white_right': 'https://www.ooshirts.com/images/lab_shirts/White-18-R.jpg',
      'female_short_black_front': 'https://www.ooshirts.com/images/lab_shirts/Black-18-F.jpg',
      'female_short_black_back': 'https://www.ooshirts.com/images/lab_shirts/Black-18-B.jpg',
      'female_short_black_left': 'https://www.ooshirts.com/images/lab_shirts/Black-18-L.jpg',
      'female_short_black_right': 'https://www.ooshirts.com/images/lab_shirts/Black-18-R.jpg',
      'female_short_gray_front': 'https://www.ooshirts.com/images/lab_shirts/Sports-Grey-18-F.jpg',
      'female_short_gray_back': 'https://www.ooshirts.com/images/lab_shirts/Sports-Grey-18-B.jpg',
      'female_short_gray_left': 'https://www.ooshirts.com/images/lab_shirts/Sports-Grey-18-L.jpg',
      'female_short_gray_right': 'https://www.ooshirts.com/images/lab_shirts/Sports-Grey-18-R.jpg',
      'female_short_navy_front': 'https://www.ooshirts.com/images/lab_shirts/Navy-18-F.jpg',
      'female_short_navy_back': 'https://www.ooshirts.com/images/lab_shirts/Navy-18-B.jpg',
      'female_short_navy_left': 'https://www.ooshirts.com/images/lab_shirts/Navy-18-L.jpg',
      'female_short_navy_right': 'https://www.ooshirts.com/images/lab_shirts/Navy-18-R.jpg',
      'female_short_red_front': 'https://www.ooshirts.com/images/lab_shirts/Red-18-F.jpg',
      'female_short_red_back': 'https://www.ooshirts.com/images/lab_shirts/Red-18-B.jpg',
      'female_short_red_left': 'https://www.ooshirts.com/images/lab_shirts/Red-18-L.jpg',
      'female_short_red_right': 'https://www.ooshirts.com/images/lab_shirts/Red-18-R.jpg',
      'female_short_green_front': 'https://www.ooshirts.com/images/lab_shirts/Irish-Green-18-F.jpg',
      'female_short_green_back': 'https://www.ooshirts.com/images/lab_shirts/Irish-Green-18-B.jpg',
      'female_short_green_left': 'https://www.ooshirts.com/images/lab_shirts/Irish-Green-18-L.jpg',
      'female_short_green_right': 'https://www.ooshirts.com/images/lab_shirts/Irish-Green-18-R.jpg',
      'female_short_brown_front': 'https://www.ooshirts.com/images/lab_shirts/Dark-Chocolate-23-F.jpg',
      'female_short_brown_back': 'https://www.ooshirts.com/images/lab_shirts/Dark-Chocolate-23-B.jpg',
      'female_short_brown_left': 'https://www.ooshirts.com/images/lab_shirts/Dark-Chocolate-23-L.jpg',
      'female_short_brown_right': 'https://www.ooshirts.com/images/lab_shirts/Dark-Chocolate-23-R.jpg',
      'female_short_beige_front': 'https://www.ooshirts.com/images/lab_shirts/Pebble-23-F.jpg',
      'female_short_beige_back': 'https://www.ooshirts.com/images/lab_shirts/Pebble-23-B.jpg',
      'female_short_beige_left': 'https://www.ooshirts.com/images/lab_shirts/Pebble-23-L.jpg',
      'female_short_beige_right': 'https://www.ooshirts.com/images/lab_shirts/Pebble-23-R.jpg',
      'female_short_pink_front': 'https://www.ooshirts.com/images/lab_shirts/Wow-Pink-23-F.jpg',
      'female_short_pink_back': 'https://www.ooshirts.com/images/lab_shirts/Wow-Pink-23-B.jpg',
      'female_short_pink_left': 'https://www.ooshirts.com/images/lab_shirts/Wow-Pink-23-L.jpg',
      'female_short_pink_right': 'https://www.ooshirts.com/images/lab_shirts/Wow-Pink-23-R.jpg',
      'female_long_white_front': 'https://www.ooshirts.com/images/lab_shirts/White-182-F.jpg',
      'female_long_white_back': 'https://www.ooshirts.com/images/lab_shirts/White-182-B.jpg',
      'female_long_white_left': 'https://www.ooshirts.com/images/lab_shirts/White-182-L.jpg',
      'female_long_white_right': 'https://www.ooshirts.com/images/lab_shirts/White-182-R.jpg',
      'female_long_black_front': 'https://www.ooshirts.com/images/lab_shirts/Black-182-F.jpg',
      'female_long_black_back': 'https://www.ooshirts.com/images/lab_shirts/Black-182-B.jpg',
      'female_long_black_left': 'https://www.ooshirts.com/images/lab_shirts/Black-182-L.jpg',
      'female_long_black_right': 'https://www.ooshirts.com/images/lab_shirts/Black-182-R.jpg',
      'female_long_gray_front': 'https://www.ooshirts.com/images/lab_shirts/Heather-Slate-182-F.jpg',
      'female_long_gray_back': 'https://www.ooshirts.com/images/lab_shirts/Heather-Slate-182-B.jpg',
      'female_long_gray_left': 'https://www.ooshirts.com/images/lab_shirts/Heather-Slate-182-L.jpg',
      'female_long_gray_right': 'https://www.ooshirts.com/images/lab_shirts/Heather-Slate-182-R.jpg',
      'female_long_navy_front': 'https://www.ooshirts.com/images/lab_shirts/Navy-182-F.jpg',
      'female_long_navy_back': 'https://www.ooshirts.com/images/lab_shirts/Navy-182-B.jpg',
      'female_long_navy_left': 'https://www.ooshirts.com/images/lab_shirts/Navy-182-L.jpg',
      'female_long_navy_right': 'https://www.ooshirts.com/images/lab_shirts/Navy-182-R.jpg',
      'female_long_red_front': 'https://www.ooshirts.com/images/lab_shirts/Red-182-F.jpg',
      'female_long_red_back': 'https://www.ooshirts.com/images/lab_shirts/Red-182-B.jpg',
      'female_long_red_left': 'https://www.ooshirts.com/images/lab_shirts/Red-182-L.jpg',
      'female_long_red_right': 'https://www.ooshirts.com/images/lab_shirts/Red-182-R.jpg',
      'female_long_green_front': 'https://www.ooshirts.com/images/lab_shirts/Hthr-Deep-Teal-182-F.jpg',
      'female_long_green_back': 'https://www.ooshirts.com/images/lab_shirts/Hthr-Deep-Teal-182-B.jpg',
      'female_long_green_left': 'https://www.ooshirts.com/images/lab_shirts/Hthr-Deep-Teal-182-L.jpg',
      'female_long_green_right': 'https://www.ooshirts.com/images/lab_shirts/Hthr-Deep-Teal-182-R.jpg',
      'female_long_brown_front': 'https://www.ooshirts.com/images/lab_shirts/Heather-Dust-182-F.jpg',
      'female_long_brown_back': 'https://www.ooshirts.com/images/lab_shirts/Heather-Dust-182-B.jpg',
      'female_long_brown_left': 'https://www.ooshirts.com/images/lab_shirts/Heather-Dust-182-L.jpg',
      'female_long_brown_right': 'https://www.ooshirts.com/images/lab_shirts/Heather-Dust-182-R.jpg',
      'female_long_beige_front': 'https://www.ooshirts.com/images/lab_shirts/Heather-Dust-182-F.jpg',
      'female_long_beige_back': 'https://www.ooshirts.com/images/lab_shirts/Heather-Dust-182-B.jpg',
      'female_long_beige_left': 'https://www.ooshirts.com/images/lab_shirts/Heather-Dust-182-L.jpg',
      'female_long_beige_right': 'https://www.ooshirts.com/images/lab_shirts/Heather-Dust-182-R.jpg',
      'female_long_pink_front': 'https://www.ooshirts.com/images/lab_shirts/Dark-Lavender-182-F.jpg',
      'female_long_pink_back': 'https://www.ooshirts.com/images/lab_shirts/Dark-Lavender-182-B.jpg',
      'female_long_pink_left': 'https://www.ooshirts.com/images/lab_shirts/Dark-Lavender-182-L.jpg',
      'female_long_pink_right': 'https://www.ooshirts.com/images/lab_shirts/Dark-Lavender-182-R.jpg',
  };
  private readonly shirtIcons: string[] = [
    // front
    `<svg width="22" height="22" viewBox="5 6 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M 8.438 19.004 C 10.992 19.71 12.99 19.71 15.544 19.019 L 15.486 11.495 L 15.514 12.424 C 16.715 12.71 17.977 12.59 18.593 12.004 L 18 8 C 17.693 7.002 16.305 6.988 14.639 6.833 C 13.542 6.968 14 8 12 8 C 10 8 10.327 6.998 9.246 6.818 C 7.6667 7 6.3333 7 6 8 L 5.404 11.989 C 5.99 12.515 7.537 12.665 8.498 12.454 L 8.526 11.535 Z" stroke="#eee" stroke-width=".6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    // back
    `<svg width="22" height="22" viewBox="5 6 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M 8.438 19.004 C 10.992 19.71 12.99 19.71 15.544 19.019 L 15.486 11.495 L 15.514 12.424 C 16.715 12.71 17.977 12.59 18.593 12.004 L 18 8 C 17.693 7.002 16.305 6.988 14.653 6.641 C 13.701 6.507 13.473 6.469 12.007 6.412 C 10.313 6.469 10.18 6.488 9.304 6.584 C 7.667 6.869 6.3333 7 6 8 L 5.404 11.989 C 5.99 12.515 7.537 12.665 8.498 12.454 L 8.526 11.535 Z" stroke="#eee" stroke-width=".6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    // right
    `<svg width="22" height="22" viewBox="9 7 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M 18 10 L 17 19 L 13.328 18.997 L 13.208 12.378 M 13.188 9.489 L 13.228 8.848 C 13.328 8.386 13.77 8.045 14.853 7.524 C 15.976 7.464 16.698 7.062 16.758 7.042 C 16.758 7.022 17.661 7.062 18.002 7.885 L 18 10 M 18 10 Z M 16.578 8.206 C 15.916 6.882 14.411 7.464 13.729 8.647 C 13.088 9.71 12.827 10.091 12.466 11.435 C 13.027 12.338 13.79 12.759 14.572 12.879 C 16.076 11.736 16.939 10.452 16.618 8.306" stroke="#eee" stroke-width=".6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    // left
    `<svg width="22" height="22" viewBox="2 7 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M 6 10 L 7 19 L 10.672 18.997 L 10.792 12.378 M 10.812 9.489 L 10.772 8.848 C 10.672 8.386 10.23 8.045 9.147 7.524 C 8.024 7.464 7.302 7.062 7.242 7.042 C 7.242 7.022 6.339 7.062 5.998 7.885 L 6 10 M 6 10 Z M 7.422 8.206 C 8.084 6.882 9.589 7.464 10.271 8.647 C 10.912 9.71 11.173 10.091 11.534 11.435 C 10.973 12.338 10.21 12.759 9.428 12.879 C 7.924 11.736 7.061 10.452 7.382 8.306" stroke="#eee" stroke-width=".6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  ];

  selection$ = this.selectionSubject.asObservable();

  updateSelection(partial: Partial<Shirt>) {
    const current = this.selectionSubject.value;
    this.selectionSubject.next({ ...current, ...partial });
  }

  getShirts(): { [key: string]: string } {
    return this.shirtImages;
  }

  getShirtIcons(): SafeHtml[] {
    return this.shirtIcons.map(icon => this.sanatizer.bypassSecurityTrustHtml(icon));
  }
}
