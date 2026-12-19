import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PortfolioDataService } from '../../../core/services/portfolio-data.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <footer class="bg-paper border-t border-stone-line">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 pt-16 pb-10">
        <!-- Top Row: Bio + Email + Newsletter -->
        <div class="grid lg:grid-cols-12 gap-10 pb-14 border-b border-stone-line">
          <div class="lg:col-span-5 space-y-6">
            <p class="text-sm text-stone-body leading-relaxed max-w-sm">
              Senior full-stack engineer focused on resilient backend systems, sharp interfaces, and applied AI workflows built for production.
            </p>
            <div>
              <a [href]="'mailto:' + profile.email"
                 class="font-display font-bold text-lg sm:text-xl text-ink hover:text-brand transition-colors">
                {{ profile.email }}
              </a>
              <div class="font-mono text-[11px] uppercase tracking-[0.12em] text-stone-display mt-1">
                {{ profile.location }}
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 lg:col-start-8">
            <div class="bg-white border border-stone-line p-6">
              <div class="label-mono">Stay in touch</div>
              <form (ngSubmit)="onSubscribe()" class="space-y-2.5">
                <label for="footer-email" class="sr-only">Email address</label>
                <input id="footer-email"
                       name="footerEmail"
                       type="email"
                       [(ngModel)]="email"
                       placeholder="jane@company.com"
                       class="input-light">
                <button type="submit"
                        class="w-full py-3 bg-ink text-white font-mono text-[11px] uppercase tracking-[0.12em] hover:bg-brand transition-colors">
                  Subscribe for notes
                </button>
              </form>
              @if (status()) {
                <p class="font-mono text-[11px] mt-2.5" [class]="isError() ? 'text-brand' : 'text-stone-body'">
                  {{ status() }}
                </p>
              }
            </div>
          </div>
        </div>

        <!-- Bottom Row: Nav + Giant Wordmark -->
        <div class="pt-12 grid lg:grid-cols-12 gap-10 items-end">
          <div class="lg:col-span-5 grid grid-cols-2 gap-8">
            <div>
              <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-display mb-3">Navigation</div>
              <ul class="space-y-2 text-sm">
                <li><a routerLink="/" class="text-ink hover:text-brand transition-colors">Home</a></li>
                <li><a routerLink="/projects" class="text-ink hover:text-brand transition-colors">Projects</a></li>
                <li><a routerLink="/experience" class="text-ink hover:text-brand transition-colors">Experience</a></li>
                <li><a routerLink="/blog" class="text-ink hover:text-brand transition-colors">Articles</a></li>
                <li><a routerLink="/contact" class="text-ink hover:text-brand transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-display mb-3">Connect</div>
              <ul class="space-y-2 text-sm">
                <li>
                  <a [href]="profile.github" target="_blank" rel="noopener noreferrer"
                     class="text-ink hover:text-brand transition-colors">GitHub ↗</a>
                </li>
                <li>
                  <a [href]="profile.linkedin" target="_blank" rel="noopener noreferrer"
                     class="text-ink hover:text-brand transition-colors">LinkedIn ↗</a>
                </li>
                <li>
                  <a [href]="whatsappLink" target="_blank" rel="noopener noreferrer"
                     class="text-ink hover:text-brand transition-colors">WhatsApp ↗</a>
                </li>
                <li>
                  <a [href]="'mailto:' + profile.email"
                     class="text-ink hover:text-brand transition-colors">Email ↗</a>
                </li>
              </ul>
            </div>
          </div>

          <div class="lg:col-span-7 text-left lg:text-right overflow-hidden">
            <div class="font-display font-extrabold tracking-[-0.055em] leading-[0.85] text-ink select-none"
                 style="font-size: clamp(3.75rem, 11vw, 9.5rem);">
              Rachit<span class="text-brand align-super font-bold" style="font-size: 0.35em;">&reg;</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Thin Black Copyright Strip -->
      <div class="bg-ink text-white/70">
        <div class="max-w-[1440px] mx-auto px-5 sm:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
          <span>&copy; {{ currentYear }} {{ profile.name }}</span>
          <span>Open to senior &amp; staff engineering roles</span>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class FooterComponent {
  private portfolioData = inject(PortfolioDataService);
  profile = this.portfolioData.profile;
  whatsappLink = this.portfolioData.whatsappLink;
  currentYear = new Date().getFullYear();

  email = '';
  status = signal<string | null>(null);
  isError = signal(false);

  onSubscribe(): void {
    const trimmed = this.email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      this.isError.set(true);
      this.status.set('Please enter a valid email address.');
      return;
    }
    this.isError.set(false);
    this.status.set('Newsletter coming soon — reach out directly via Contact.');
    this.email = '';
  }
}
