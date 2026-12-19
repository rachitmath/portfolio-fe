import { Component, signal, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PortfolioDataService } from '../../../core/services/portfolio-data.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <!-- Sticky Orange Top Bar -->
    <header class="fixed top-0 left-0 right-0 z-50 h-16 transition-colors duration-200 border-b border-white/20"
            [class]="menuOpen() ? 'bg-ink border-white/10' : 'bg-brand'">
      <div class="h-full max-w-[1440px] mx-auto px-5 sm:px-8 flex items-center justify-between">
        <!-- Brand -->
        <a routerLink="/" (click)="closeMenu()"
           class="font-display font-bold text-white text-lg tracking-[-0.03em] flex items-center">
          Rachit<span class="text-xs align-super ml-0.5 font-medium opacity-80">&reg;</span>
        </a>

        <!-- Desktop Center Nav -->
        @if (!menuOpen()) {
          <nav class="hidden md:flex items-center h-full">
            <a routerLink="/" fragment="services"
               class="h-full px-6 flex items-center text-[13px] font-medium text-white/85 hover:text-white border-l border-white/15 transition-colors">
              Focus
            </a>
            <a routerLink="/projects" routerLinkActive="!text-white !bg-black/15"
               class="h-full px-6 flex items-center text-[13px] font-medium text-white/85 hover:text-white border-l border-white/15 transition-colors">
              Projects
            </a>
            <a routerLink="/experience" routerLinkActive="!text-white !bg-black/15"
               class="h-full px-6 flex items-center text-[13px] font-medium text-white/85 hover:text-white border-l border-white/15 transition-colors">
              Experience
            </a>
            <a routerLink="/blog" routerLinkActive="!text-white !bg-black/15"
               class="h-full px-6 flex items-center text-[13px] font-medium text-white/85 hover:text-white border-l border-white/15 transition-colors">
              Articles
            </a>
            <a routerLink="/contact" routerLinkActive="!text-white !bg-black/15"
               class="h-full px-6 flex items-center text-[13px] font-medium text-white/85 hover:text-white border-x border-white/15 transition-colors">
              Contact
            </a>
          </nav>
        }

        <!-- Menu Trigger -->
        <button type="button"
                (click)="toggleMenu()"
                aria-label="Toggle navigation menu"
                [attr.aria-expanded]="menuOpen()"
                class="w-10 h-10 flex items-center justify-center text-white hover:opacity-75 transition-opacity">
          @if (menuOpen()) {
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          } @else {
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.75" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16"></path>
            </svg>
          }
        </button>
      </div>
    </header>

    <!-- Full-Screen Dark Editorial Menu Overlay -->
    @if (menuOpen()) {
      <div class="fixed inset-0 z-40 bg-ink pt-16 overflow-y-auto animate-fade-in">
        <div class="min-h-[calc(100vh-4rem)] max-w-[1440px] mx-auto px-5 sm:px-8 py-12 grid lg:grid-cols-12 gap-12 items-end">
          <!-- Left Giant Links -->
          <nav class="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            @for (item of menuItems; track item.label) {
              <a [routerLink]="item.path"
                 (click)="closeMenu()"
                 class="group flex items-center justify-between py-5 sm:py-6 text-white hover:text-brand transition-colors">
                <span class="font-display font-extrabold uppercase tracking-[-0.04em] text-4xl sm:text-6xl leading-none">
                  {{ item.label }}
                </span>
                <span class="text-white/40 group-hover:text-brand group-hover:rotate-90 transition-all duration-300 text-2xl font-light">
                  +
                </span>
              </a>
            }
          </nav>

          <!-- Right Contact Info -->
          <div class="lg:col-span-5 lg:pl-12 space-y-8 pb-2">
            <div>
              <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40 mb-2">Email</div>
              <a [href]="'mailto:' + profile.email"
                 class="text-xl sm:text-2xl font-display font-semibold text-white hover:text-brand transition-colors">
                {{ profile.email }}
              </a>
            </div>
            <div>
              <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40 mb-2">Location</div>
              <div class="text-lg font-display font-medium text-white/85">{{ profile.location }}</div>
            </div>
            <div>
              <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40 mb-2">Availability</div>
              <div class="inline-flex items-center gap-2 text-sm text-white/85">
                <span class="w-2 h-2 rounded-full bg-brand"></span>
                Open to senior &amp; staff engineering roles
              </div>
            </div>
            <div class="flex items-center gap-5 pt-4 border-t border-white/10">
              <a [href]="profile.github" target="_blank" rel="noopener noreferrer"
                 class="font-mono text-xs uppercase tracking-wider text-white/60 hover:text-brand transition-colors">
                GitHub ↗
              </a>
              <a [href]="profile.linkedin" target="_blank" rel="noopener noreferrer"
                 class="font-mono text-xs uppercase tracking-wider text-white/60 hover:text-brand transition-colors">
                LinkedIn ↗
              </a>
              <a [href]="whatsappLink" target="_blank" rel="noopener noreferrer"
                 class="font-mono text-xs uppercase tracking-wider text-white/60 hover:text-brand transition-colors">
                WhatsApp ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class NavbarComponent {
  private portfolioData = inject(PortfolioDataService);
  profile = this.portfolioData.profile;
  whatsappLink = this.portfolioData.whatsappLink;

  menuOpen = signal(false);

  menuItems = [
    { label: 'Home', path: '/' },
    { label: 'Projects', path: '/projects' },
    { label: 'Experience', path: '/experience' },
    { label: 'Articles', path: '/blog' },
    { label: 'Contact', path: '/contact' }
  ];

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }

  toggleMenu(): void {
    this.menuOpen.update(v => !v);
    document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
  }

  closeMenu(): void {
    this.menuOpen.set(false);
    document.body.style.overflow = '';
  }
}
