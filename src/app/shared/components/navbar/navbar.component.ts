import { Component, inject, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="fixed top-0 left-0 right-0 z-50 transition-all duration-300" 
         [class]="scrolled() ? 'bg-slate-900/95 backdrop-blur-xl shadow-lg shadow-black/20' : 'bg-transparent'">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          <!-- Logo -->
          <a routerLink="/" class="flex items-center gap-3 group">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-sky-500/30">
              RM
            </div>
            <span class="text-xl font-bold text-white hidden sm:block">
              Rachit Mathur
            </span>
          </a>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center gap-8">
            <a href="#services"
               class="text-slate-300 hover:text-white transition-colors font-medium">
              Services
            </a>
            <a href="#case-studies"
               class="text-slate-300 hover:text-white transition-colors font-medium">
              Case Studies
            </a>
            <a href="#contact"
               class="text-slate-300 hover:text-white transition-colors font-medium">
              Contact
            </a>
          </div>

          <!-- Right Section -->
          <div class="flex items-center gap-4">
            <!-- CTA Button -->
            <a href="#contact" 
               class="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-sky-500 to-cyan-400 text-white text-sm font-semibold rounded-full shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50 hover:scale-105 transition-all">
              Book a Call
            </a>

            <!-- Mobile Menu Button -->
            <button (click)="toggleMobileMenu()" 
                    class="md:hidden w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all">
              @if (mobileMenuOpen()) {
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              } @else {
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
              }
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Menu -->
      @if (mobileMenuOpen()) {
        <div class="md:hidden bg-slate-900/95 backdrop-blur-xl border-t border-slate-800">
          <div class="px-4 py-6 space-y-4">
            <a href="#services" (click)="closeMobileMenu()"
               class="block px-4 py-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors font-medium">
              Services
            </a>
            <a href="#case-studies" (click)="closeMobileMenu()"
               class="block px-4 py-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors font-medium">
              Case Studies
            </a>
            <a href="#contact" (click)="closeMobileMenu()"
               class="block px-4 py-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors font-medium">
              Contact
            </a>
            <a href="#contact" 
               class="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-sky-500 to-cyan-400 text-white font-semibold rounded-xl shadow-lg mt-4">
              Book a Call
            </a>
          </div>
        </div>
      }
    </nav>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class NavbarComponent {
  private themeService = inject(ThemeService);
  
  scrolled = signal(false);
  mobileMenuOpen = signal(false);
  isDark = this.themeService.isDark;
  
  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 50);
  }
  
  toggleMobileMenu(): void {
    this.mobileMenuOpen.update(v => !v);
  }
  
  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
