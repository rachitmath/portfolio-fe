import { Injectable, signal, effect, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private platformId = inject(PLATFORM_ID);
  private isDarkSignal = signal(true);
  
  readonly isDark = this.isDarkSignal.asReadonly();
  
  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        this.isDarkSignal.set(savedTheme === 'dark');
      } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        this.isDarkSignal.set(prefersDark);
      }
    }
    
    effect(() => {
      if (isPlatformBrowser(this.platformId)) {
        const isDark = this.isDarkSignal();
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        document.documentElement.classList.toggle('dark', isDark);
      }
    });
  }
  
  toggleTheme(): void {
    this.isDarkSignal.update(v => !v);
  }
  
  setDark(isDark: boolean): void {
    this.isDarkSignal.set(isDark);
  }
}
