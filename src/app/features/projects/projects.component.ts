import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { GitHubService } from '../../core/services/github.service';
import { Project, GitHubRepo } from '../../core/models/portfolio.models';
import { ProjectCardComponent } from '../home/components/project-card.component';
import { SkeletonComponent } from '../../shared/components/skeleton/skeleton.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ProjectCardComponent, SkeletonComponent],
  template: `
    <div class="min-h-screen bg-paper pt-16">
      <!-- Editorial Header -->
      <header class="border-b border-stone-line">
        <div class="max-w-[1440px] mx-auto px-5 sm:px-8 pt-16 pb-12">
          <div class="font-mono text-[11px] uppercase tracking-[0.14em] text-stone-body mb-4">
            Rachit<span class="text-brand">&reg;</span> · Portfolio
          </div>
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 class="display-heading text-5xl sm:text-7xl lg:text-8xl">
              PROJECTS<span class="text-brand">.</span>
            </h1>
            <div class="font-mono text-xs text-stone-body">
              &copy;{{ currentYear }} (Scroll to Explore)
            </div>
          </div>

          <!-- Filter Tabs -->
          <div class="flex flex-wrap gap-2 mt-10">
            @for (filter of filters; track filter.value) {
              <button
                type="button"
                (click)="setFilter(filter.value)"
                [class]="activeFilter() === filter.value
                  ? 'bg-ink text-white border-ink'
                  : 'bg-white text-stone-body border-stone-line hover:border-ink hover:text-ink'"
                class="inline-flex items-center gap-2 px-4 py-2 border font-mono text-[11px] uppercase tracking-[0.1em] transition-colors">
                <span>{{ filter.label }}</span>
                <span class="opacity-60">{{ filter.count }}</span>
              </button>
            }
          </div>
        </div>
      </header>

      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 py-16">
        <!-- Featured AI Project -->
        @if ((activeFilter() === 'all' || activeFilter() === 'ai') && featuredAIProject) {
          <div class="mb-10">
            <app-project-card [project]="featuredAIProject" [featured]="true" />
          </div>
        }

        <!-- Projects Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (project of filteredProjects(); track project.id) {
            <app-project-card [project]="project" />
          }
        </div>

        <!-- GitHub Repositories -->
        <section class="mt-24 pt-16 border-t border-stone-line">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <div class="eyebrow-tag mb-5">
                <span class="text-brand">&#10035;</span>
                Live Feed
              </div>
              <h2 class="display-heading text-3xl sm:text-5xl">
                RECENT <span class="text-stone-display">REPOSITORIES</span>
              </h2>
            </div>
            <button type="button" (click)="openGitHub()" class="group split-btn self-start sm:self-auto">
              <span class="split-btn-label">View on GitHub</span>
              <span class="split-btn-arrow">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M7 7h10v10"></path>
                </svg>
              </span>
            </button>
          </div>

          @if (loadingRepos()) {
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              @for (i of [1, 2, 3, 4, 5, 6]; track i) {
                <div class="bg-white border border-stone-line p-6">
                  <app-skeleton type="text" [count]="3" />
                </div>
              }
            </div>
          } @else if (githubRepos().length > 0) {
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              @for (repo of githubRepos().slice(0, 6); track repo.id) {
                <a [href]="repo.html_url" target="_blank" rel="noopener noreferrer"
                   class="group bg-white border border-stone-line p-6 hover:border-ink transition-colors flex flex-col">
                  <div class="flex items-start justify-between gap-3 mb-3">
                    <h3 class="font-display font-bold text-base text-ink group-hover:text-brand transition-colors truncate">
                      {{ repo.name }}
                    </h3>
                    <div class="flex items-center gap-3 font-mono text-[10px] text-stone-display flex-shrink-0">
                      <span>&#9733; {{ repo.stargazers_count }}</span>
                      <span>&#9095; {{ repo.forks_count }}</span>
                    </div>
                  </div>
                  <p class="text-sm text-stone-body leading-relaxed line-clamp-2 mb-5 flex-1">
                    {{ repo.description || 'Public repository on GitHub.' }}
                  </p>
                  @if (repo.language) {
                    <div class="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-stone-display pt-4 border-t border-stone-line">
                      <span class="w-2 h-2 bg-brand"></span>
                      <span>{{ repo.language }}</span>
                    </div>
                  }
                </a>
              }
            </div>
          } @else {
            <div class="bg-white border border-stone-line p-8 text-center text-sm text-stone-body">
              Unable to load repositories right now. Visit GitHub directly to browse all repos.
            </div>
          }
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
export class ProjectsComponent implements OnInit {
  private portfolioData = inject(PortfolioDataService);
  private githubService = inject(GitHubService);

  projects = this.portfolioData.projects;
  githubRepos = signal<GitHubRepo[]>([]);
  loadingRepos = signal(true);
  activeFilter = signal('all');
  currentYear = new Date().getFullYear();

  featuredAIProject = this.projects.find(p => p.featured && p.category === 'ai');

  filters = [
    { label: 'All', value: 'all', count: this.projects.length },
    { label: 'Applied AI', value: 'ai', count: this.projects.filter(p => p.category === 'ai').length },
    { label: 'Web', value: 'web', count: this.projects.filter(p => p.category === 'web').length },
    { label: 'Backend', value: 'backend', count: this.projects.filter(p => p.category === 'backend').length },
    { label: 'Tools', value: 'tool', count: this.projects.filter(p => p.category === 'tool').length }
  ].filter(f => f.value === 'all' || f.count > 0);

  ngOnInit(): void {
    this.githubService.getRepositories().subscribe(repos => {
      this.githubRepos.set(repos);
      this.loadingRepos.set(false);
    });
  }

  filteredProjects(): Project[] {
    const filter = this.activeFilter();
    if (filter === 'all') {
      return this.projects.filter(p => p.id !== this.featuredAIProject?.id);
    }
    return this.projects.filter(p => p.category === filter && p.id !== this.featuredAIProject?.id);
  }

  setFilter(filter: string): void {
    this.activeFilter.set(filter);
  }

  openGitHub(): void {
    window.open(this.portfolioData.profile.github, '_blank', 'noopener,noreferrer');
  }
}
