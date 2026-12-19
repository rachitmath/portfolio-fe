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
      <article class="group bg-white p-3 border border-stone-line hover:border-ink transition-colors">
        <div class="grid lg:grid-cols-12 gap-0">
          <!-- Visual -->
          <div class="lg:col-span-6 bg-ink overflow-hidden">
            @if (project.image) {
              <img [src]="project.image"
                   [alt]="project.title"
                   class="w-full h-full min-h-[280px] object-cover object-top group-hover:scale-[1.03] transition-transform duration-500">
            } @else {
              <div class="w-full h-full min-h-[280px] bg-brand p-8 flex flex-col justify-between text-white">
                <span class="font-mono text-[10px] uppercase tracking-[0.14em] text-white/80">Featured · {{ project.category }}</span>
                <span class="font-display font-extrabold uppercase tracking-[-0.04em] text-4xl">{{ project.title }}</span>
              </div>
            }
          </div>

          <!-- Content -->
          <div class="lg:col-span-6 p-6 sm:p-8 flex flex-col">
            <div class="eyebrow-tag self-start mb-4">
              <span class="text-brand">&#10035;</span>
              Featured · {{ project.category }}
            </div>

            <h3 class="font-display font-extrabold uppercase tracking-[-0.03em] text-2xl sm:text-3xl text-ink mb-3">
              {{ project.title }}
            </h3>
            <p class="text-sm text-stone-body leading-relaxed mb-5">
              {{ project.detailedDescription }}
            </p>

            @if (project.achievements.length > 0) {
              <ul class="space-y-2 mb-6 flex-1">
                @for (achievement of project.achievements; track achievement) {
                  <li class="flex items-start gap-2.5 text-sm text-ink/85">
                    <span class="text-brand mt-0.5">&#10035;</span>
                    <span>{{ achievement }}</span>
                  </li>
                }
              </ul>
            }

            <div class="flex flex-wrap gap-1.5 mb-6">
              @for (tech of project.techStack; track tech) {
                <app-badge variant="secondary" size="sm">{{ tech }}</app-badge>
              }
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-5 border-t border-stone-line">
              @if (project.liveUrl) {
                <a [href]="project.liveUrl" target="_blank" rel="noopener noreferrer" class="group split-btn">
                  <span class="split-btn-label">Live demo</span>
                  <span class="split-btn-arrow">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M7 7h10v10"></path>
                    </svg>
                  </span>
                </a>
              }
              @if (project.githubUrl) {
                <a [href]="project.githubUrl" target="_blank" rel="noopener noreferrer"
                   class="px-4 py-3 border border-stone-line font-mono text-[11px] uppercase tracking-[0.1em] text-ink hover:border-ink transition-colors">
                  GitHub ↗
                </a>
              }
            </div>
          </div>
        </div>
      </article>
    } @else {
      <article class="group bg-white p-3 border border-stone-line hover:border-ink transition-colors h-full flex flex-col">
        <!-- Header Graphic -->
        @if (project.image) {
          <div class="aspect-[16/10] bg-ink overflow-hidden mb-4">
            <img [src]="project.image"
                 [alt]="project.title"
                 class="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500">
          </div>
        } @else {
          <div class="p-5 mb-4 flex items-center justify-between border-b border-stone-line bg-paper-alt">
            <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-stone-body">
              <span class="text-brand mr-1">&#10035;</span>{{ project.category }}
            </span>
            <div class="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.1em]">
              @if (project.liveUrl) {
                <a [href]="project.liveUrl" target="_blank" rel="noopener noreferrer"
                   [attr.aria-label]="project.title + ' live demo'"
                   class="text-brand hover:text-ink transition-colors font-medium">Live ↗</a>
              }
              @if (project.githubUrl) {
                <a [href]="project.githubUrl" target="_blank" rel="noopener noreferrer"
                   [attr.aria-label]="project.title + ' source code on GitHub'"
                   class="text-stone-body hover:text-ink transition-colors">Code ↗</a>
              }
            </div>
          </div>
        }

        <div class="px-2 pb-2 flex flex-col flex-1">
          <h3 class="font-display font-bold uppercase tracking-[-0.02em] text-lg text-ink mb-2">
            {{ project.title }}
          </h3>
          <p class="text-sm text-stone-body leading-relaxed mb-5 flex-1">
            {{ project.description }}
          </p>
          <div class="flex flex-wrap gap-1.5 pt-4 border-t border-stone-line">
            @for (tech of project.techStack.slice(0, 4); track tech) {
              <app-badge variant="secondary" size="sm">{{ tech }}</app-badge>
            }
            @if (project.techStack.length > 4) {
              <app-badge variant="primary" size="sm">+{{ project.techStack.length - 4 }}</app-badge>
            }
          </div>
        </div>
      </article>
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
}
