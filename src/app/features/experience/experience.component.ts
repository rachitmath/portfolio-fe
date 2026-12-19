import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { BadgeComponent } from '../../shared/components/badge/badge.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, BadgeComponent],
  template: `
    <div class="min-h-screen bg-paper pt-16">
      <!-- Editorial Header -->
      <header class="border-b border-stone-line">
        <div class="max-w-[1440px] mx-auto px-5 sm:px-8 pt-16 pb-12">
          <div class="font-mono text-[11px] uppercase tracking-[0.14em] text-stone-body mb-4">
            Rachit<span class="text-brand">&reg;</span> · Career
          </div>
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 class="display-heading text-5xl sm:text-7xl lg:text-8xl">
              EXPERIENCE<span class="text-brand">.</span>
            </h1>
            <div class="font-mono text-xs text-stone-body">
              &copy;{{ currentYear }} (Scroll to Explore)
            </div>
          </div>
        </div>
      </header>

      <!-- Timeline Rows -->
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 py-16">
        <div class="divide-y divide-stone-line border border-stone-line bg-white">
          @for (exp of experiences; track exp.id; let i = $index) {
            <article class="p-7 sm:p-10 grid lg:grid-cols-12 gap-8">
              <div class="lg:col-span-4">
                <div class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-stone-display mb-3">
                  <span class="text-brand">&#10035;</span>
                  <span>00{{ i + 1 }}</span>
                  <span>/</span>
                  <span>{{ exp.period }}</span>
                </div>
                <h2 class="font-display font-extrabold uppercase tracking-[-0.03em] text-2xl text-ink">
                  {{ exp.role }}
                </h2>
                <div class="text-sm font-medium text-brand mt-1">{{ exp.company }}</div>
              </div>

              <div class="lg:col-span-8">
                <p class="text-sm text-stone-body leading-relaxed mb-6">{{ exp.description }}</p>

                @if (exp.highlights.length > 0) {
                  <ul class="space-y-2.5 mb-6">
                    @for (highlight of exp.highlights; track highlight) {
                      <li class="flex items-start gap-2.5 text-sm text-ink">
                        <span class="text-brand mt-0.5">&#10035;</span>
                        <span>{{ highlight }}</span>
                      </li>
                    }
                  </ul>
                }

                @if (exp.impact) {
                  <div class="p-4 bg-paper border border-stone-line mb-6">
                    <div class="font-mono text-[10px] uppercase tracking-[0.12em] text-stone-display mb-1">Impact</div>
                    <p class="text-sm font-medium text-ink">{{ exp.impact }}</p>
                  </div>
                }

                <div class="flex flex-wrap gap-1.5">
                  @for (tech of exp.technologies; track tech) {
                    <app-badge variant="secondary" size="sm">{{ tech }}</app-badge>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      </div>

      <!-- Dark Education & Core Tenure Band -->
      <section class="bg-ink text-white py-20 lg:py-24">
        <div class="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div class="eyebrow-tag-dark mb-8">
            <span class="text-brand">&#10035;</span>
            Credentials &amp; Tenure
          </div>

          <h2 class="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.95] text-3xl sm:text-5xl mb-14">
            EDUCATION &amp; <span class="text-white/40">CERTIFICATIONS</span>
          </h2>

          <div class="grid md:grid-cols-3 gap-px bg-white/10 border border-white/10 mb-14">
            @for (edu of education; track edu.degree; let i = $index) {
              <div class="bg-ink-soft p-7 flex flex-col justify-between min-h-[200px]">
                <div class="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-white/40">
                  <span class="text-brand">0{{ i + 1 }}</span>
                  <span>{{ edu.year }}</span>
                </div>
                <div class="pt-8">
                  <h3 class="font-display font-bold uppercase text-base text-white mb-1">{{ edu.degree }}</h3>
                  <div class="text-sm text-white/60">{{ edu.institution }}</div>
                  @if (edu.gpa) {
                    <div class="font-mono text-[11px] text-white/40 mt-2">GPA {{ edu.gpa }}</div>
                  }
                </div>
              </div>
            }
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 border border-white/10">
            @for (skill of allSkills; track skill.name) {
              <div class="bg-ink p-6">
                <div class="font-display font-bold text-lg text-white">{{ skill.name }}</div>
                <div class="font-mono text-[10px] uppercase tracking-[0.12em] text-brand mt-1">{{ skill.count }}+ years</div>
              </div>
            }
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class ExperienceComponent {
  private portfolioData = inject(PortfolioDataService);

  experiences = this.portfolioData.experiences;
  currentYear = new Date().getFullYear();

  allSkills = [
    { name: 'Angular', count: 5 },
    { name: 'TypeScript', count: 5 },
    { name: 'Node.js', count: 5 },
    { name: 'NestJS', count: 4 },
    { name: 'PostgreSQL', count: 4 },
    { name: 'MongoDB', count: 4 },
    { name: 'Docker', count: 4 },
    { name: 'AWS', count: 3 }
  ];

  education = [
    {
      degree: 'Bachelor of Technology in Computer Science',
      institution: 'Indian Institute of Technology',
      year: '2014 - 2018',
      gpa: '8.5/10'
    },
    {
      degree: 'AWS Certified Solutions Architect',
      institution: 'Amazon Web Services',
      year: '2022'
    },
    {
      degree: 'Google Cloud Professional Developer',
      institution: 'Google Cloud Platform',
      year: '2023'
    }
  ];
}
