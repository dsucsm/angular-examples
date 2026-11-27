import { Service, signal } from '@angular/core';

@Service()
export class ThemeService {
  isLightMode = signal<boolean>(true);
  bgColor = signal<string>('bg-white');
  textColor = signal<string>('text-black');
  cardCss = signal<string>(
    'w-full sm:w-72 rounded-xl border border-gray-200 hover:border-blue-400 bg-white p-3 shadow-sm m-1',
  );
  imgCss=signal<string>("rounded-t-lg border-4 border-gray-50 hover:border-blue-600 cursor-pointer");

  toggle() {
    this.isLightMode.update((mode) => !mode);
    if (this.isLightMode()) {
      this.bgColor.set('bg-white');
      this.textColor.set('text-black');
      this.cardCss.set('w-full sm:w-72 rounded-xl border border-gray-200 hover:border-blue-400 bg-white p-3 shadow-sm m-1');
      this.imgCss.set('rounded-t-lg border-4 border-gray-50 hover:border-blue-600 cursor-pointer');
    } else {
      this.bgColor.set('bg-black');
      this.textColor.set('text-white');
      this.cardCss.set('w-full sm:w-72 rounded-xl border-1 border-gray-600 hover:border-red-400 bg-black p-3 shadow-sm m-1');
      this.imgCss.set('rounded-t-lg border-4 border-gray-600 hover:border-red-600 cursor-pointer');
    }
  }
}
