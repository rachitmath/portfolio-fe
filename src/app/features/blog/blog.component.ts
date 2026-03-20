import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { BlogPost } from '../../core/models/portfolio.models';
import { BadgeComponent } from '../../shared/components/badge/badge.component';
import { ButtonComponent } from '../../shared/components/button/button.component';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, BadgeComponent, ButtonComponent],
  template: `
    <div class="min-h-screen pt-20 pb-24 bg-dark-300">
      <!-- Header -->
      <div class="relative py-16 overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10"></div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-cyan-500/20 rounded-full blur-3xl"></div>
        
        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 class="text-4xl sm:text-5xl font-bold text-white mb-4">
            Blog & <span class="gradient-text">Articles</span>
          </h1>
          <p class="text-xl text-gray-400 max-w-2xl mx-auto">
            Sharing knowledge, insights, and technical deep dives.
          </p>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Featured Post -->
        @if (featuredPost) {
          <div class="mb-12">
            <a [href]="'/blog/' + featuredPost.slug" class="group block">
              <div class="relative overflow-hidden rounded-2xl">
                <div class="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-purple-500/20 to-pink-500/20"></div>
                <div class="relative glass-dark p-8 sm:p-12">
                  <div class="flex flex-wrap gap-2 mb-4">
                    @for (tag of featuredPost.tags; track tag) {
                      <app-badge variant="info">{{ tag }}</app-badge>
                    }
                  </div>
                  <h2 class="text-2xl sm:text-3xl font-bold text-white mb-4 group-hover:text-primary-400 transition-colors">
                    {{ featuredPost.title }}
                  </h2>
                  <p class="text-gray-300 text-lg mb-6">
                    {{ featuredPost.excerpt }}
                  </p>
                  <div class="flex items-center gap-4 text-sm text-gray-400">
                    <span>{{ featuredPost.date | date:'mediumDate' }}</span>
                    <span>•</span>
                    <span>{{ featuredPost.readTime }}</span>
                  </div>
                </div>
              </div>
            </a>
          </div>
        }

        <!-- Posts Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          @for (post of otherPosts; track post.id) {
            <a [href]="'/blog/' + post.slug" class="group block">
              <div class="glass-dark rounded-2xl overflow-hidden hover:bg-white/10 transition-all h-full flex flex-col">
                <div class="h-40 bg-gradient-to-br from-primary-500/20 to-purple-500/20 flex items-center justify-center">
                  <div class="text-5xl opacity-30 group-hover:opacity-50 transition-opacity">
                    📝
                  </div>
                </div>
                <div class="p-6 flex-1 flex flex-col">
                  <div class="flex flex-wrap gap-2 mb-3">
                    @for (tag of post.tags.slice(0, 2); track tag) {
                      <app-badge variant="primary" size="sm">{{ tag }}</app-badge>
                    }
                  </div>
                  <h3 class="text-lg font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">
                    {{ post.title }}
                  </h3>
                  <p class="text-gray-400 text-sm flex-1 line-clamp-3 mb-4">
                    {{ post.excerpt }}
                  </p>
                  <div class="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-white/5">
                    <span>{{ post.date | date:'mediumDate' }}</span>
                    <span>{{ post.readTime }}</span>
                  </div>
                </div>
              </div>
            </a>
          }
        </div>

        <!-- Newsletter -->
        <div class="mt-24">
          <div class="relative">
            <div class="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-3xl blur-xl"></div>
            <div class="relative glass-dark rounded-3xl p-8 sm:p-12 text-center">
              <h2 class="text-2xl sm:text-3xl font-bold text-white mb-4">
                Subscribe to My Newsletter
              </h2>
              <p class="text-gray-400 max-w-xl mx-auto mb-8">
                Get the latest articles, tutorials, and insights delivered straight to your inbox.
              </p>
              <form class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  class="flex-1 px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 transition-colors">
                <app-button variant="primary" size="lg">
                  Subscribe
                </app-button>
              </form>
              <p class="text-gray-500 text-sm mt-4">
                No spam, unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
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
  
  get featuredPost(): BlogPost | undefined {
    return this.blogPosts[0];
  }
  
  get otherPosts(): BlogPost[] {
    return this.blogPosts.slice(1);
  }
}
