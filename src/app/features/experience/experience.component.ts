import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { Experience } from '../../core/models/portfolio.models';
import { BadgeComponent } from '../../shared/components/badge/badge.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, BadgeComponent],
  template: `
    <div class="min-h-screen pt-20 pb-24 bg-dark-300">
      <!-- Header -->
      <div class="relative py-16 overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-primary-500/10"></div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-purple-500/20 rounded-full blur-3xl"></div>
        
        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 class="text-4xl sm:text-5xl font-bold text-white mb-4">
            Professional <span class="gradient-text">Experience</span>
          </h1>
          <p class="text-xl text-gray-400 max-w-2xl mx-auto">
            A journey through the companies and projects that have shaped my career.
          </p>
        </div>
      </div>

      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Timeline -->
        <div class="relative">
          @for (exp of experiences; track exp.id; let i = $index) {
            <div class="relative pl-8 sm:pl-12 pb-16 last:pb-0">
              <!-- Timeline Line -->
              @if (i < experiences.length - 1) {
                <div class="absolute left-[11px] sm:left-[15px] top-6 bottom-0 w-0.5 bg-gradient-to-b from-primary-500/50 to-transparent"></div>
              }

              <!-- Timeline Dot -->
              <div class="absolute left-0 sm:left-1 top-2 w-6 h-6 rounded-full border-4 border-dark-300"
                   [class]="exp.current 
                     ? 'bg-green-400 shadow-lg shadow-green-400/50' 
                     : 'bg-primary-500'">
                @if (exp.current) {
                  <div class="absolute inset-0 rounded-full bg-green-400 animate-ping"></div>
                }
              </div>

              <!-- Content -->
              <div class="glass-dark rounded-2xl p-6 sm:p-8 hover:bg-white/10 transition-all">
                <!-- Header -->
                <div class="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div class="flex items-center gap-3 mb-2">
                      <h3 class="text-xl sm:text-2xl font-bold text-white">{{ exp.role }}</h3>
                      @if (exp.current) {
                        <span class="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold">
                          Current
                        </span>
                      }
                    </div>
                    <div class="text-primary-400 font-medium">{{ exp.company }}</div>
                    <div class="text-gray-400 text-sm mt-1">{{ exp.period }}</div>
                  </div>
                </div>

                <!-- Description -->
                <p class="text-gray-300 mb-6">{{ exp.description }}</p>

                <!-- Technologies -->
                <div class="flex flex-wrap gap-2 mb-6">
                  @for (tech of exp.technologies; track tech) {
                    <app-badge variant="secondary" size="sm">{{ tech }}</app-badge>
                  }
                </div>

                <!-- Highlights -->
                @if (exp.highlights.length > 0) {
                  <div class="space-y-3">
                    <h4 class="text-sm font-semibold text-gray-400 uppercase tracking-wider">Key Achievements</h4>
                    <ul class="space-y-3">
                      @for (highlight of exp.highlights; track highlight) {
                        <li class="flex items-start gap-3">
                          <svg class="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                          </svg>
                          <span class="text-gray-300">{{ highlight }}</span>
                        </li>
                      }
                    </ul>
                  </div>
                }

                <!-- Impact -->
                @if (exp.impact) {
                  <div class="mt-6 p-4 rounded-xl bg-gradient-to-r from-primary-500/10 to-purple-500/10 border border-primary-500/20">
                    <div class="flex items-center gap-2 text-primary-400 font-semibold mb-2">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                      </svg>
                      Impact
                    </div>
                    <p class="text-gray-300">{{ exp.impact }}</p>
                  </div>
                }
              </div>
            </div>
          }
        </div>

        <!-- Skills Summary -->
        <div class="mt-16">
          <h2 class="text-2xl font-bold text-white text-center mb-8">
            Skills Developed Over the Years
          </h2>
          
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            @for (skill of allSkills; track skill.name) {
              <div class="glass-dark rounded-xl p-4 text-center hover:bg-white/10 transition-all group">
                <div class="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-primary-500/20 to-purple-500/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  {{ skill.icon }}
                </div>
                <div class="text-white font-medium">{{ skill.name }}</div>
                <div class="text-gray-400 text-xs mt-1">{{ skill.count }}+ years</div>
              </div>
            }
          </div>
        </div>

        <!-- Education/Certifications -->
        <div class="mt-16">
          <h2 class="text-2xl font-bold text-white text-center mb-8">
            Education & Certifications
          </h2>
          
          <div class="space-y-6">
            @for (edu of education; track edu.degree) {
              <div class="glass-dark rounded-xl p-6">
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-purple-500/20 flex items-center justify-center text-2xl">
                    🎓
                  </div>
                  <div class="flex-1">
                    <h3 class="text-lg font-bold text-white">{{ edu.degree }}</h3>
                    <div class="text-primary-400">{{ edu.institution }}</div>
                    <div class="text-gray-400 text-sm mt-1">{{ edu.year }}</div>
                    @if (edu.gpa) {
                      <div class="mt-2 text-sm text-gray-300">GPA: {{ edu.gpa }}</div>
                    }
                  </div>
                </div>
              </div>
            }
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
export class ExperienceComponent {
  private portfolioData = inject(PortfolioDataService);
  
  experiences = this.portfolioData.experiences;

  allSkills = [
    { name: 'Angular', icon: '🅰️', count: 5 },
    { name: 'TypeScript', icon: '📘', count: 5 },
    { name: 'Node.js', icon: '🟢', count: 5 },
    { name: 'NestJS', icon: '🦮', count: 4 },
    { name: 'PostgreSQL', icon: '🐘', count: 4 },
    { name: 'MongoDB', icon: '🍃', count: 4 },
    { name: 'Docker', icon: '🐳', count: 4 },
    { name: 'AWS', icon: '☁️', count: 3 }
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
