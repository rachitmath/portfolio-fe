import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '../../../core/services/portfolio-data.service';

@Component({
  selector: 'app-skills-grid',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="bg-ink text-white">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 py-20 lg:py-28">
        <div class="eyebrow-tag-dark mb-8">
          <span class="text-brand">&#10035;</span>
          Capabilities
        </div>

        <h2 class="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.95] text-4xl sm:text-6xl mb-14">
          RACHIT<span class="text-brand align-super text-xl font-bold ml-1">&reg;</span>
          <br>
          <span class="text-white/40">TECH STACK</span>
        </h2>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
          @for (group of skillGroups; track group.category; let i = $index) {
            <div class="bg-ink-soft p-7 sm:p-8 flex flex-col justify-between min-h-[220px] hover:bg-[#191919] transition-colors">
              <div class="flex items-start justify-between mb-6">
                <span class="text-brand font-mono text-xs">0{{ i + 1 }}</span>
                <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-white/35">
                  {{ group.skills.length }} tools
                </span>
              </div>

              <div>
                <h3 class="font-display font-bold uppercase tracking-[-0.02em] text-lg text-white mb-4">
                  {{ group.title }}
                </h3>
                <div class="flex flex-wrap gap-1.5">
                  @for (skill of group.skills; track skill) {
                    <span class="tag-chip-dark">{{ skill }}</span>
                  }
                </div>
              </div>
            </div>
          }

          <div class="bg-ink p-7 sm:p-8 flex flex-col justify-between min-h-[220px]">
            <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
              &#10035; Also comfortable with
            </div>
            <div class="flex flex-wrap gap-1.5 pt-8">
              @for (tool of additionalTools; track tool) {
                <span class="tag-chip-dark">{{ tool }}</span>
              }
            </div>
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
    'Git', 'GitHub', 'GitLab', 'Postman', 'Figma', 'Vite', 'Webpack', 'Jira'
  ];
}
