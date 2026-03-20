import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { GitHubService } from '../../core/services/github.service';
import { Project, GitHubRepo } from '../../core/models/portfolio.models';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { ProjectCardComponent } from '../home/components/project-card.component';
import { SkeletonComponent } from '../../shared/components/skeleton/skeleton.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ButtonComponent, ProjectCardComponent, SkeletonComponent],
  template: `
    <div class="min-h-screen pt-20 pb-24 bg-dark-300">
      <!-- Header -->
      <div class="relative py-16 overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-purple-500/10"></div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary-500/20 rounded-full blur-3xl"></div>
        
        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 class="text-4xl sm:text-5xl font-bold text-white mb-4">
            My <span class="gradient-text">Projects</span>
          </h1>
          <p class="text-xl text-gray-400 max-w-2xl mx-auto">
            A collection of projects showcasing my expertise in building scalable, AI-powered applications.
          </p>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Filter Tabs -->
        <div class="flex flex-wrap gap-3 justify-center mb-12">
          @for (filter of filters; track filter.value) {
            <button 
              (click)="setFilter(filter.value)"
              [class]="activeFilter() === filter.value 
                ? 'bg-primary-500 text-white border-primary-500' 
                : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10 hover:border-white/20'"
              class="px-5 py-2.5 rounded-full border font-medium text-sm transition-all">
              {{ filter.label }}
              @if (filter.count) {
                <span class="ml-2 px-2 py-0.5 rounded-full text-xs"
                [ngClass]="{
        'bg-white/20': activeFilter() === filter.value,
        'bg-white/10': activeFilter() !== filter.value
      }"
                >
                  {{ filter.count }}
                </span>
              }
            </button>
          }
        </div>

        <!-- Featured AI Project -->
        @if (activeFilter() === 'all' || activeFilter() === 'ai') {
          @if (featuredAIProject) {
            <div class="mb-16">
              <div class="flex items-center gap-3 mb-6">
                <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-white">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                  </svg>
                </div>
                <h2 class="text-2xl font-bold text-white">Featured AI Project</h2>
              </div>
              <app-project-card [project]="featuredAIProject" [featured]="true" />
            </div>
          }
        }

        <!-- Projects Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          @if (loading()) {
            @for (i of [1, 2, 3, 4, 5, 6]; track i) {
              <app-skeleton type="card" />
            }
          } @else {
            @for (project of filteredProjects(); track project.id) {
              <app-project-card [project]="project" />
            }
          }
        </div>

        <!-- GitHub Section -->
        <div class="mt-24">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-white mb-4">
              Open Source <span class="gradient-text">Contributions</span>
            </h2>
            <p class="text-gray-400 max-w-2xl mx-auto">
              Check out my GitHub profile for more projects and contributions.
            </p>
          </div>

          @if (loadingRepos()) {
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (i of [1, 2, 3, 4, 5, 6]; track i) {
                <div class="glass-dark rounded-xl p-6">
                  <app-skeleton type="text" [count]="3" />
                </div>
              }
            </div>
          } @else {
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (repo of githubRepos().slice(0, 6); track repo.id) {
                <a [href]="repo.html_url" target="_blank" rel="noopener"
                   class="group glass-dark rounded-xl p-6 hover:bg-white/10 transition-all">
                  <div class="flex items-start justify-between mb-4">
                    <div class="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-white transition-colors">
                      <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </div>
                    <div class="flex items-center gap-3 text-sm text-gray-400">
                      <span class="flex items-center gap-1">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                        </svg>
                        {{ repo.stargazers_count }}
                      </span>
                      <span class="flex items-center gap-1">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path>
                        </svg>
                        {{ repo.forks_count }}
                      </span>
                    </div>
                  </div>
                  <h3 class="text-lg font-semibold text-white group-hover:text-primary-400 transition-colors mb-2">
                    {{ repo.name }}
                  </h3>
                  <p class="text-gray-400 text-sm line-clamp-2 mb-4">
                    {{ repo.description || 'No description available' }}
                  </p>
                  @if (repo.language) {
                    <div class="flex items-center gap-2">
                      <span class="w-3 h-3 rounded-full bg-primary-500"></span>
                      <span class="text-sm text-gray-400">{{ repo.language }}</span>
                    </div>
                  }
                </a>
              }
            </div>
          }

          <div class="text-center mt-8">
            <app-button 
              variant="secondary"
              iconLeft='<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>'
              (click)="openGitHub()">
              View More on GitHub
            </app-button>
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
export class ProjectsComponent implements OnInit {
  private portfolioData = inject(PortfolioDataService);
  private githubService = inject(GitHubService);

  projects = this.portfolioData.projects;
  githubRepos = signal<GitHubRepo[]>([]);
  loading = signal(true);
  loadingRepos = signal(true);
  activeFilter = signal('all');

  featuredAIProject = this.projects.find(p => p.featured && p.category === 'ai');

  filters = [
    { label: 'All Projects', value: 'all', count: this.projects.length },
    { label: 'AI & ML', value: 'ai', count: this.projects.filter(p => p.category === 'ai').length },
    { label: 'Web Apps', value: 'web', count: this.projects.filter(p => p.category === 'web').length },
    { label: 'Backend', value: 'backend', count: this.projects.filter(p => p.category === 'backend').length },
    { label: 'Tools', value: 'tool', count: this.projects.filter(p => p.category === 'tool').length }
  ];

  ngOnInit(): void {
    setTimeout(() => this.loading.set(false), 500);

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
    return this.projects.filter(p => p.category === filter);
  }

  setFilter(filter: string): void {
    this.activeFilter.set(filter);
  }

  openGitHub(): void {
    window.open('https://github.com/rachitmath', '_blank');
  }
}
