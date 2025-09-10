export interface Shirt {
  gender: 'Men' | 'Women';
  sleeve: 'Short' | 'Long';
  orientation: 'front' | 'back' | 'left' | 'right';
  color: string;
  image?: File;
}