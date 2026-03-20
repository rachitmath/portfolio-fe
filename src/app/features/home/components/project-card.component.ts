import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../../core/models/portfolio.models';
import { BadgeComponent } from '../../../shared/components/badge/badge.component';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule, BadgeComponent],
  template: `
    @if (featured) {
      <!-- Featured Project Card -->
      <div class="relative group">
        <div class="absolute inset-0 bg-gradient-to-r from-sky-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
        
        <div class="relative bg-slate-800/50 backdrop-blur-xl border border-slate-700/30 rounded-3xl overflow-hidden">
          <div class="grid lg:grid-cols-2">
            <!-- Image/Visual -->
            <div class="relative h-64 lg:h-auto bg-gradient-to-br from-sky-500/20 via-purple-500/20 to-pink-500/20">
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="text-6xl opacity-50" [innerHTML]="getCategoryIcon()"></div>
              </div>
              <!-- Floating elements -->
              <div class="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-sky-500/80 text-white text-xs font-semibold backdrop-blur-sm">
                Featured AI Project
              </div>
            </div>

            <!-- Content -->
            <div class="p-8 lg:p-12">
              <div class="flex flex-wrap gap-2 mb-4">
                @for (tech of project.techStack.slice(0, 4); track tech) {
                  <app-badge variant="primary" size="sm">{{ tech }}</app-badge>
                }
                @if (project.techStack.length > 4) {
                  <app-badge variant="secondary" size="sm">+{{ project.techStack.length - 4 }}</app-badge>
                }
              </div>

              <h3 class="text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-sky-400 transition-colors">
                {{ project.title }}
              </h3>

              <p class="text-slate-300 mb-6">
                {{ project.description }}
              </p>

              @if (project.achievements.length > 0) {
                <ul class="space-y-2 mb-6">
                  @for (achievement of project.achievements.slice(0, 2); track achievement) {
                    <li class="flex items-start gap-3 text-sm text-slate-400">
                      <svg class="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      {{ achievement }}
                    </li>
                  }
                </ul>
              }

              @if (project.stats) {
                <div class="grid grid-cols-3 gap-4 mb-6 p-4 rounded-xl bg-slate-900/50">
                  @if (project.stats.users) {
                    <div>
                      <div class="text-sky-400 font-bold">{{ project.stats.users }}</div>
                      <div class="text-slate-500 text-xs">Users</div>
                    </div>
                  }
                  @if (project.stats.performance) {
                    <div>
                      <div class="text-purple-400 font-bold">{{ project.stats.performance }}</div>
                      <div class="text-slate-500 text-xs">Performance</div>
                    </div>
                  }
                  @if (project.stats.scale) {
                    <div>
                      <div class="text-pink-400 font-bold">{{ project.stats.scale }}</div>
                      <div class="text-slate-500 text-xs">Scale</div>
                    </div>
                  }
                </div>
              }

              <div class="flex gap-4">
                @if (project.githubUrl) {
                  <a [href]="project.githubUrl" target="_blank" rel="noopener"
                     class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-700 border border-slate-600 text-slate-300 hover:text-white hover:bg-slate-600 transition-all">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    <span>View Code</span>
                  </a>
                }
                @if (project.liveUrl) {
                  <a [href]="project.liveUrl" target="_blank" rel="noopener"
                     class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-sky-600 to-sky-500 text-white font-medium shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-all">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                    </svg>
                    <span>Live Demo</span>
                  </a>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    } @else {
      <!-- Regular Project Card -->
      <div class="group relative h-full">
        <div class="absolute inset-0 bg-gradient-to-br from-sky-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
        
        <div class="relative h-full bg-slate-800/50 backdrop-blur-xl border border-slate-700/30 rounded-2xl p-6 hover:bg-slate-700/30 transition-all duration-300 flex flex-col">
          <!-- Header -->
          <div class="flex items-start justify-between mb-4">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500/20 to-purple-500/20 flex items-center justify-center text-2xl">
              <span [innerHTML]="getCategoryIcon()"></span>
            </div>
            <div class="flex gap-2">
              @if (project.githubUrl) {
                <a [href]="project.githubUrl" target="_blank" rel="noopener"
                   class="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-600 transition-all">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
              }
              @if (project.liveUrl) {
                <a [href]="project.liveUrl" target="_blank" rel="noopener"
                   class="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-600 transition-all">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                  </svg>
                </a>
              }
            </div>
          </div>

          <!-- Content -->
          <h3 class="text-xl font-bold text-white mb-3 group-hover:text-sky-400 transition-colors">
            {{ project.title }}
          </h3>
          <p class="text-slate-400 text-sm mb-4 flex-1">
            {{ project.description }}
          </p>

          <!-- Tech Stack -->
          <div class="flex flex-wrap gap-2 mb-4">
            @for (tech of project.techStack.slice(0, 3); track tech) {
              <app-badge variant="primary" size="sm">{{ tech }}</app-badge>
            }
            @if (project.techStack.length > 3) {
              <app-badge variant="secondary" size="sm">+{{ project.techStack.length - 3 }}</app-badge>
            }
          </div>

          <!-- Achievements -->
          @if (project.achievements.length > 0) {
            <div class="pt-4 border-t border-slate-700/30">
              <div class="flex items-center gap-2 text-sm text-slate-500">
                <svg class="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                {{ project.achievements[0].slice(0, 50) }}...
              </div>
            </div>
          }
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
export class ProjectCardComponent {
  @Input({ required: true }) project!: Project;
  @Input() featured = false;

  getCategoryIcon(): string {
    const icons: Record<string, string> = {
      ai: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>',
      web: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>',
      mobile: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>',
      backend: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>',
      tool: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>'
    };
    return icons[this.project.category] || icons['web'];
  }
}
