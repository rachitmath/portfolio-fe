import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { BlogPost } from '../../core/models/portfolio.models';
import { BadgeComponent } from '../../shared/components/badge/badge.component';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, FormsModule, BadgeComponent],
  template: `
    <div class="min-h-screen bg-paper pt-16">
      <!-- Editorial Header -->
      <header class="border-b border-stone-line">
        <div class="max-w-[1440px] mx-auto px-5 sm:px-8 pt-16 pb-12">
          <div class="font-mono text-[11px] uppercase tracking-[0.14em] text-stone-body mb-4">
            Rachit<span class="text-brand">&reg;</span> · Writing
          </div>
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 class="display-heading text-5xl sm:text-7xl lg:text-8xl">
              ARTICLES<span class="text-brand">.</span>
            </h1>
            <div class="font-mono text-xs text-stone-body">
              &copy;{{ currentYear }} (Scroll to Explore)
            </div>
          </div>
        </div>
      </header>

      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 py-16">
        @if (selectedPost(); as post) {
          <article class="bg-white border border-stone-line p-7 sm:p-12">
            <button type="button" (click)="closePost()"
                    class="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-stone-body hover:text-brand mb-8 transition-colors">
              &larr; Back to articles
            </button>
            <div class="flex flex-wrap gap-1.5 mb-4">
              @for (tag of post.tags; track tag) {
                <app-badge variant="info" size="sm">{{ tag }}</app-badge>
              }
            </div>
            <h2 class="display-heading text-3xl sm:text-5xl mb-4">{{ post.title }}</h2>
            <div class="flex items-center gap-3 font-mono text-xs text-stone-display pb-6 mb-8 border-b border-stone-line">
              <span>{{ post.date | date:'mediumDate' }}</span>
              <span>·</span>
              <span>{{ post.readTime }}</span>
            </div>
            <p class="text-base sm:text-lg text-ink leading-relaxed max-w-3xl mb-4">{{ post.excerpt }}</p>
            <p class="text-sm text-stone-body leading-relaxed max-w-3xl">{{ post.content }}</p>
          </article>
        } @else {
          @if (featuredPost) {
            <button type="button" (click)="openPost(featuredPost)"
                    class="group w-full text-left bg-white border border-stone-line hover:border-ink transition-colors grid lg:grid-cols-12 mb-8">
              <div class="lg:col-span-5 bg-brand p-8 sm:p-10 flex flex-col justify-between text-white min-h-[260px] relative overflow-hidden">
                <div class="absolute inset-0 hero-grid opacity-50 pointer-events-none"></div>
                <span class="relative font-mono text-[10px] uppercase tracking-[0.14em] text-white/85">Featured Note</span>
                <span class="relative font-display font-extrabold uppercase tracking-[-0.04em] text-4xl leading-none">
                  01 /
                </span>
              </div>
              <div class="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div class="flex flex-wrap gap-1.5 mb-4">
                    @for (tag of featuredPost.tags; track tag) {
                      <app-badge variant="secondary" size="sm">{{ tag }}</app-badge>
                    }
                  </div>
                  <h2 class="font-display font-extrabold uppercase tracking-[-0.03em] text-2xl sm:text-3xl text-ink group-hover:text-brand transition-colors mb-3">
                    {{ featuredPost.title }}
                  </h2>
                  <p class="text-sm text-stone-body leading-relaxed max-w-xl">
                    {{ featuredPost.excerpt }}
                  </p>
                </div>
                <div class="pt-6 mt-6 border-t border-stone-line flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.1em] text-stone-display">
                  <span>{{ featuredPost.date | date:'mediumDate' }} · {{ featuredPost.readTime }}</span>
                  <span class="text-ink group-hover:text-brand transition-colors">Read ↗</span>
                </div>
              </div>
            </button>
          }

          @if (otherPosts.length > 0) {
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (post of otherPosts; track post.id) {
                <button type="button" (click)="openPost(post)"
                        class="group bg-white border border-stone-line hover:border-ink transition-colors p-7 text-left flex flex-col h-full">
                  <div class="flex flex-wrap gap-1.5 mb-4">
                    @for (tag of post.tags.slice(0, 2); track tag) {
                      <app-badge variant="secondary" size="sm">{{ tag }}</app-badge>
                    }
                  </div>
                  <h3 class="font-display font-bold uppercase tracking-[-0.02em] text-lg text-ink group-hover:text-brand transition-colors mb-2">
                    {{ post.title }}
                  </h3>
                  <p class="text-sm text-stone-body leading-relaxed flex-1 mb-6">
                    {{ post.excerpt }}
                  </p>
                  <div class="pt-4 border-t border-stone-line flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-stone-display">
                    <span>{{ post.date | date:'mediumDate' }}</span>
                    <span>{{ post.readTime }}</span>
                  </div>
                </button>
              }
            </div>
          }
        }

        <!-- Newsletter -->
        <section class="mt-16 bg-ink text-white p-7 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-7">
            <div class="eyebrow-tag-dark mb-4">
              <span class="text-brand">&#10035;</span>
              Newsletter
            </div>
            <h2 class="font-display font-extrabold uppercase tracking-[-0.03em] text-2xl sm:text-4xl">
              GET NEW <span class="text-white/40">WRITE-UPS</span>
            </h2>
          </div>
          <div class="lg:col-span-5">
            <form (ngSubmit)="onSubscribe()" class="flex flex-col sm:flex-row gap-2">
              <label for="newsletter-email" class="sr-only">Email address</label>
              <input id="newsletter-email" name="newsletterEmail" type="email"
                     [(ngModel)]="newsletterEmail" required placeholder="you@domain.com"
                     class="input-dark">
              <button type="submit"
                      class="px-6 py-3 bg-brand text-white font-mono text-[11px] uppercase tracking-[0.12em] hover:bg-white hover:text-ink transition-colors flex-shrink-0">
                Subscribe
              </button>
            </form>
            @if (newsletterStatus()) {
              <p class="font-mono text-[11px] mt-2.5" [class]="newsletterError() ? 'text-brand' : 'text-white/70'">
                {{ newsletterStatus() }}
              </p>
            }
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class BlogComponent {
  private portfolioData = inject(PortfolioDataService);

  blogPosts = this.portfolioData.blogPosts;
  selectedPost = signal<BlogPost | null>(null);
  currentYear = new Date().getFullYear();
  newsletterEmail = '';
  newsletterStatus = signal<string | null>(null);
  newsletterError = signal(false);

  get featuredPost(): BlogPost | undefined {
    return this.blogPosts[0];
  }

  get otherPosts(): BlogPost[] {
    return this.blogPosts.slice(1);
  }

  openPost(post: BlogPost): void {
    this.selectedPost.set(post);
  }

  closePost(): void {
    this.selectedPost.set(null);
  }

  onSubscribe(): void {
    const email = this.newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.newsletterError.set(true);
      this.newsletterStatus.set('Please enter a valid email address.');
      return;
    }
    this.newsletterError.set(false);
    this.newsletterStatus.set('Newsletter signup is coming soon — reach out via Contact in the meantime.');
    this.newsletterEmail = '';
  }
}
