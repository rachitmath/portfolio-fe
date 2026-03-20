import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../../core/services/portfolio-data.service';

@Component({
  selector: 'app-skills-grid',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="py-24 bg-slate-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <span class="text-sky-400 font-semibold tracking-wider uppercase text-sm">Expertise</span>
          <h2 class="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">Tech Stack & Skills</h2>
          <p class="text-slate-400 text-lg max-w-2xl mx-auto">
            Technologies I work with to bring ideas to life.
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (group of skillGroups; track group.category) {
            <div class="group relative">
              <!-- Glow effect on hover -->
              <div class="absolute inset-0 bg-gradient-to-br from-sky-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
              
              <div class="relative bg-slate-800/50 backdrop-blur-xl border border-slate-700/30 rounded-2xl p-6 hover:bg-slate-700/30 transition-all duration-300 h-full">
                <!-- Header -->
                <div class="flex items-center gap-4 mb-6">
                  <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500/20 to-purple-500/20 flex items-center justify-center text-2xl">
                    {{ group.icon }}
                  </div>
                  <div>
                    <h3 class="text-lg font-bold text-white">{{ group.title }}</h3>
                    <p class="text-slate-400 text-sm">{{ group.skills.length }} technologies</p>
                  </div>
                </div>

                <!-- Skills -->
                <div class="flex flex-wrap gap-2">
                  @for (skill of group.skills; track skill) {
                    <span class="px-3 py-1.5 rounded-lg bg-slate-900/50 border border-slate-600/30 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 hover:border-slate-500/50 transition-all cursor-default">
                      {{ skill }}
                    </span>
                  }
                </div>
              </div>
            </div>
          }
        </div>

        <!-- Additional Tools -->
        <div class="mt-16 text-center">
          <p class="text-slate-400 mb-6">Also proficient with</p>
          <div class="flex flex-wrap justify-center gap-3">
            @for (tool of additionalTools; track tool) {
              <span class="px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/30 text-slate-300 text-sm hover:text-sky-400 hover:border-sky-500/30 transition-all cursor-default">
                {{ tool }}
              </span>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class SkillsGridComponent {
  private portfolioData = inject(PortfolioDataService);
  
  skillGroups = this.portfolioData.skillGroups;

  additionalTools = [
    'VS Code', 'Git', 'GitHub', 'GitLab', 'Jira', 'Notion', 'Figma', 'Postman',
    'AWS Console', 'Docker Hub', 'Nginx', 'Linux', 'Vim', 'Webpack', 'Vite'
  ];
}
