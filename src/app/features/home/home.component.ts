import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { ContactService, ContactFormData } from '../../core/services/contact.service';
import { SkillsGridComponent } from './components/skills-grid.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, SkillsGridComponent],
  template: `
    <!-- 1. FULL-BLEED ORANGE HERO -->
    <section class="relative min-h-[92vh] bg-brand pt-16 overflow-hidden flex flex-col justify-between">
      <!-- Subtle White Grid -->
      <div class="absolute inset-0 top-16 hero-grid pointer-events-none"></div>

      <!-- Giant Faint Watermark -->
      <div class="absolute top-12 left-0 right-0 flex justify-center pointer-events-none select-none overflow-hidden">
        <span class="font-display font-extrabold uppercase tracking-[-0.05em] leading-[0.82] text-white/[0.11] whitespace-nowrap"
              style="font-size: clamp(7rem, 22vw, 22rem);">
          RACHIT
        </span>
      </div>

      <!-- Main Hero Content -->
      <div class="relative z-10 flex-1 max-w-[1440px] w-full mx-auto px-5 sm:px-8 py-12 lg:py-16 flex flex-col justify-between">
        <!-- Upper Row: Short Intro + Floating Project Preview -->
        <div class="grid lg:grid-cols-12 gap-10 items-start pt-4 lg:pt-12">
          <div class="lg:col-span-5 space-y-5 animate-slide-up">
            <div class="inline-flex items-center gap-2 px-2.5 py-1 bg-black/15 border border-white/25 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
              <span class="w-1.5 h-1.5 rounded-full bg-white"></span>
              Open to senior &amp; staff roles
            </div>
            <p class="font-display font-semibold uppercase text-xs sm:text-[13px] tracking-[0.04em] leading-relaxed text-white/90 max-w-xs">
              I engineer resilient backend systems, sharp TypeScript interfaces, and applied AI products built for production.
            </p>
          </div>

          <!-- Floating Featured Card -->
          <div class="lg:col-span-4 lg:col-start-9 animate-fade-in">
            <a href="#case-studies" class="group block bg-white p-2.5 border border-white/40 shadow-2xl shadow-black/15">
              <div class="aspect-[4/3] bg-ink overflow-hidden relative">
                <img src="assets/projects/prepulse-room.png"
                     alt="PrepPulse AI live interview studio"
                     class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500">
              </div>
              <div class="pt-2.5 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em]">
                <span class="flex items-center gap-1.5 text-ink font-medium">
                  <span class="text-brand">&#10035;</span>
                  PrepPulse AI
                </span>
                <span class="text-stone-display">/AI SaaS</span>
              </div>
            </a>
          </div>
        </div>

        <!-- Bottom Row: Giant Name + Dark Let's Talk Card -->
        <div class="grid lg:grid-cols-12 gap-8 items-end pt-12 lg:pt-8">
          <div class="lg:col-span-8">
            <div class="font-mono text-xs text-white/85 mb-2">&copy;{{ currentYear }} · {{ profile.location }}</div>
            <h1 class="font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.86] text-white"
                style="font-size: clamp(3.75rem, 11vw, 9.25rem);">
              RACHIT
            </h1>
            <div class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-white/85">
              <span>Senior Full-Stack Engineer</span>
              <span class="opacity-50">/</span>
              <span>Angular · Next.js · NestJS · AI</span>
            </div>
          </div>

          <div class="lg:col-span-4 flex justify-start lg:justify-end">
            <a href="#contact"
               class="group w-full sm:w-auto min-w-[260px] bg-ink text-white p-4 flex items-center justify-between gap-5 border border-white/10 hover:bg-ink-soft transition-colors">
              <div class="flex items-center gap-3.5">
                <div class="w-11 h-11 bg-brand text-white font-display font-extrabold text-sm flex items-center justify-center flex-shrink-0">
                  RM
                </div>
                <div>
                  <div class="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">Let's Talk</div>
                  <div class="font-display font-bold text-sm text-white leading-tight">{{ profile.name }}</div>
                  <div class="text-[11px] text-white/60">Senior Full-Stack Engineer</div>
                </div>
              </div>
              <span class="w-8 h-8 border border-white/15 flex items-center justify-center text-white group-hover:bg-brand group-hover:border-brand transition-colors">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M7 7h10v10"></path>
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. IMPACT / ABOUT LIGHT BAND -->
    <section class="bg-paper border-b border-stone-line">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 py-20 lg:py-28">
        <div class="eyebrow-tag mb-8">
          <span class="text-brand">&#10035;</span>
          Engineering Profile
        </div>

        <h2 class="display-heading text-4xl sm:text-6xl lg:text-7xl max-w-4xl">
          MY IMPACT <span class="text-stone-display">THROUGH</span>
          <br>
          <span class="text-stone-display">SYSTEMS &amp;</span> AI
        </h2>

        <div class="mt-14 grid lg:grid-cols-12 gap-10 items-start">
          <!-- Left Statement -->
          <div class="lg:col-span-5 space-y-6">
            <div class="hidden lg:flex items-center justify-start text-stone-line text-7xl font-light leading-none select-none">
              &#10035;
            </div>
            <p class="font-display font-semibold uppercase text-xs sm:text-sm tracking-[0.02em] leading-relaxed text-ink max-w-md">
              {{ profile.summary }}
            </p>
            <div class="flex flex-wrap gap-3">
              <a routerLink="/projects" class="group split-btn">
                <span class="split-btn-label">Explore projects</span>
                <span class="split-btn-arrow">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M7 7h10v10"></path>
                  </svg>
                </span>
              </a>
            </div>
          </div>

          <!-- Right Stat Blocks -->
          <div class="lg:col-span-6 lg:col-start-7 divide-y divide-stone-line border border-stone-line bg-white">
            @for (stat of stats; track stat.label) {
              <div class="p-6 sm:p-8 flex items-baseline justify-between gap-6">
                <div class="font-display font-extrabold tracking-[-0.04em] text-3xl sm:text-5xl text-ink">
                  {{ stat.value }}
                </div>
                <div class="text-right">
                  <div class="font-mono text-[10px] uppercase tracking-[0.12em] text-brand mb-1">&#10035;</div>
                  <div class="font-mono text-xs uppercase tracking-[0.08em] text-stone-body">{{ stat.label }}</div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </section>

    <!-- 3. CORE FOCUS / NUMBERED EDITORIAL ROWS -->
    <section id="services" class="bg-paper border-b border-stone-line">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 py-20 lg:py-28">
        <div class="eyebrow-tag mb-8">
          <span class="text-brand">&#10035;</span>
          Core Focus
        </div>

        <h2 class="display-heading text-4xl sm:text-6xl lg:text-7xl max-w-4xl mb-16">
          FOCUSED <span class="text-stone-display">CRAFT</span>
          <br>
          <span class="text-stone-display">FOR MODERN</span> TEAMS
        </h2>

        <div class="divide-y divide-stone-line border-t border-stone-line">
          @for (service of services; track service.id; let i = $index) {
            <article class="py-10 lg:py-14 grid lg:grid-cols-12 gap-8 items-center">
              <!-- Index -->
              <div class="lg:col-span-2 flex items-center gap-2 font-mono text-xs text-stone-body">
                <span class="text-brand">&#10035;</span>
                <span>00{{ i + 1 }}</span>
              </div>

              <!-- Title + Copy + Chips -->
              <div class="lg:col-span-5">
                <h3 class="font-display font-extrabold uppercase tracking-[-0.03em] text-2xl sm:text-3xl text-ink mb-3">
                  {{ service.title }}
                </h3>
                <p class="text-sm text-stone-body leading-relaxed mb-5 max-w-md">
                  {{ service.solution }}
                </p>
                <div class="flex flex-wrap gap-1.5">
                  @for (tech of service.stack; track tech) {
                    <span class="tag-chip">{{ tech }}</span>
                  }
                </div>
              </div>

              <!-- Visual Panel -->
              <div class="lg:col-span-5">
                @if (i === 0) {
                  <div class="bg-white p-2 border border-stone-line">
                    <img src="assets/projects/prepulse-dashboard.png"
                         alt="PrepPulse AI dashboard interface"
                         class="w-full h-56 object-cover object-top">
                  </div>
                } @else if (i === 1) {
                  <div class="bg-ink text-white p-6 h-56 flex flex-col justify-between border border-ink">
                    <div class="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                      <span>API · QUEUES · STORAGE</span>
                      <span class="text-brand">&#9679; LIVE</span>
                    </div>
                    <div class="font-mono text-xs leading-relaxed text-white/80 space-y-1">
                      <div><span class="text-brand">POST</span> /api/upload/chunk &rarr; 201</div>
                      <div><span class="text-white/45">QUEUE</span> bullmq:email-dispatch</div>
                      <div><span class="text-white/45">STORE</span> s3://chunks/5gb-stream</div>
                      <div><span class="text-white/45">AUTH</span> httpOnly JWT + UsageGuard</div>
                    </div>
                    <div class="h-1 w-full bg-white/10">
                      <div class="h-full w-3/4 bg-brand"></div>
                    </div>
                  </div>
                } @else {
                  <div class="bg-white p-2 border border-stone-line">
                    <img src="assets/projects/prepulse-report.png"
                         alt="PrepPulse AI readiness scorecard"
                         class="w-full h-56 object-cover object-top">
                  </div>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- 4. SELECTED PROJECTS ASYMMETRIC SHOWCASE -->
    <section id="case-studies" class="bg-paper border-b border-stone-line">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 py-20 lg:py-28">
        <div class="eyebrow-tag mb-8">
          <span class="text-brand">&#10035;</span>
          Portfolio
        </div>

        <h2 class="display-heading text-4xl sm:text-6xl lg:text-7xl mb-16">
          SELECTED
          <br>
          <span class="text-stone-display">PROJECTS.</span>
        </h2>

        <div class="grid lg:grid-cols-12 gap-8 items-start">
          @for (study of caseStudies; track study.id; let i = $index) {
            <article class="group bg-white p-3 border border-stone-line hover:border-ink transition-colors"
                     [class]="i === 0 ? 'lg:col-span-7' : i === 1 ? 'lg:col-span-5' : i === 2 ? 'lg:col-span-12' : 'lg:col-span-6'">
              <!-- Visual Frame -->
              @if (study.id === 'prepulse') {
                <div class="aspect-[16/10] bg-ink overflow-hidden">
                  <img src="assets/projects/prepulse-room.png"
                       alt="PrepPulse AI mock interview studio"
                       class="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500">
                </div>
              } @else if (study.id === 'bespoke') {
                <div class="aspect-[4/3] bg-brand p-8 flex flex-col justify-between text-white relative overflow-hidden">
                  <div class="absolute inset-0 hero-grid opacity-50 pointer-events-none"></div>
                  <div class="relative font-mono text-[10px] uppercase tracking-[0.14em] text-white/80">
                    Next.js 14 · NestJS · Prisma · Gemini 2.5
                  </div>
                  <div class="relative">
                    <div class="font-display font-extrabold uppercase tracking-[-0.04em] text-4xl sm:text-5xl leading-[0.9]">
                      BESPOKE
                    </div>
                    <div class="mt-3 text-sm text-white/85 max-w-xs">
                      ATS-tailored resumes &amp; outreach with httpOnly JWT auth and DB-backed usage limits.
                    </div>
                  </div>
                </div>
              } @else if (study.id === 'nexisflow') {
                <div class="bg-ink text-white p-8 sm:p-12 lg:p-16 grid lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
                  <div class="lg:col-span-7">
                    <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-brand mb-4">
                      Electron · React 19 · TypeScript · SQLite
                    </div>
                    <div class="font-display font-extrabold uppercase tracking-[-0.04em] text-4xl sm:text-6xl leading-[0.92]">
                      NEXIS<span class="text-white/35">FLOW</span>
                    </div>
                    <p class="mt-4 text-sm sm:text-base text-white/70 max-w-xl leading-relaxed">
                      {{ study.solution }}
                    </p>
                  </div>
                  <div class="lg:col-span-5 grid grid-cols-2 gap-3">
                    @for (impact of study.impact; track impact.description) {
                      <div class="p-4 border border-white/10 bg-white/[0.03]">
                        <div class="font-display font-bold text-xl text-white">{{ impact.metric }}</div>
                        <div class="font-mono text-[10px] uppercase tracking-[0.08em] text-white/50 mt-1">{{ impact.description }}</div>
                      </div>
                    }
                  </div>
                </div>
              } @else {
                <div class="aspect-[16/10] bg-paper-alt p-8 flex flex-col justify-between border border-stone-line/60">
                  <div class="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-stone-body">
                    <span>Angular · NestJS · S3 · BullMQ</span>
                    <span class="text-brand font-bold">5GB CHUNKED</span>
                  </div>
                  <div>
                    <div class="font-display font-extrabold uppercase tracking-[-0.04em] text-4xl sm:text-5xl text-ink leading-[0.9]">
                      {{ study.title }}
                    </div>
                    <p class="mt-3 text-sm text-stone-body max-w-md leading-relaxed">
                      {{ study.result }}
                    </p>
                  </div>
                </div>
              }

              <!-- Caption & Links Bar -->
              <div class="pt-3.5 px-1 flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em]">
                  <span class="text-brand">&#10035;</span>
                  <span class="font-medium text-ink">{{ study.title }}</span>
                  <span class="text-stone-display hidden sm:inline">/{{ study.industry }}</span>
                </div>
                <div class="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.1em]">
                  @if (study.liveUrl) {
                    <a [href]="study.liveUrl" target="_blank" rel="noopener noreferrer"
                       class="text-brand hover:text-ink transition-colors font-medium">
                      Live ↗
                    </a>
                  }
                  @if (study.githubUrl) {
                    <a [href]="study.githubUrl" target="_blank" rel="noopener noreferrer"
                       class="text-stone-body hover:text-ink transition-colors">
                      GitHub ↗
                    </a>
                  }
                </div>
              </div>
            </article>
          }

          <!-- Right Companion Card on Row 3 to Balance Sendify -->
          <div class="lg:col-span-6 bg-white p-8 sm:p-10 border border-stone-line flex flex-col justify-between self-stretch">
            <div>
              <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-brand mb-4">&#10035; More on GitHub</div>
              <h3 class="font-display font-extrabold uppercase tracking-[-0.03em] text-2xl sm:text-3xl text-ink mb-3">
                Explore the full repository index
              </h3>
              <p class="text-sm text-stone-body leading-relaxed max-w-md">
                Browse Collaborative Whiteboard, Tezos Blockchain Explorer, and a live feed of public repositories sorted by recent commits.
              </p>
            </div>
            <div class="pt-8">
              <a routerLink="/projects" class="group split-btn">
                <span class="split-btn-label">All projects</span>
                <span class="split-btn-arrow">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M7 7h10v10"></path>
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. FOUR BLACK ENGINEERING PRINCIPLES CARDS -->
    <section class="bg-paper border-b border-stone-line">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 py-20 lg:py-28">
        <div class="eyebrow-tag mb-8">
          <span class="text-brand">&#10035;</span>
          How I Work
        </div>

        <h2 class="display-heading text-4xl sm:text-6xl mb-14">
          PROCESS <span class="text-stone-display">THAT WORKS</span>
        </h2>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          @for (item of whyHireMe; track item.title; let i = $index) {
            <div class="bg-ink text-white p-7 min-h-[260px] flex flex-col justify-between hover:bg-ink-soft transition-colors">
              <div class="flex items-start justify-between">
                <span class="text-brand text-xl leading-none">
                  @switch (i) {
                    @case (0) { &#10022; }
                    @case (1) { &#10035; }
                    @case (2) { &#9670; }
                    @default { &#9650; }
                  }
                </span>
                <span class="font-mono text-[10px] text-white/35">0{{ i + 1 }}</span>
              </div>

              <div class="pt-10">
                <h3 class="font-display font-bold uppercase tracking-[-0.02em] text-base text-white mb-2.5">
                  {{ item.title }}
                </h3>
                <p class="text-xs text-white/60 leading-relaxed">
                  {{ item.description }}
                </p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- 6. DARK TECH STACK BAND -->
    <app-skills-grid />

    <!-- 7. CONTACT SPLIT BLOCK -->
    <section id="contact" class="bg-paper py-16 lg:py-24">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div class="bg-ink relative overflow-hidden">
          <!-- Warm Orange Glow Accent -->
          <div class="absolute -bottom-32 right-0 w-[520px] h-[520px] rounded-full bg-brand/35 blur-[120px] pointer-events-none"></div>

          <div class="relative z-10 p-6 sm:p-10 lg:p-14 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <!-- White Form Card -->
            <div class="lg:col-span-5 bg-white text-ink border border-stone-line">
              <div class="bg-ink text-white px-6 py-4 flex items-center justify-between border-b border-white/10">
                <span class="font-display font-bold tracking-tight">Rachit<span class="text-brand text-xs align-super ml-0.5">&reg;</span></span>
                <span class="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">Reach out</span>
              </div>

              <div class="p-6 sm:p-7">
                @if (contactService.isSuccess()) {
                  <div class="text-center py-10">
                    <div class="w-10 h-10 mx-auto mb-4 bg-brand text-white flex items-center justify-center">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <h3 class="font-display font-bold text-lg text-ink mb-1">Message sent</h3>
                    <p class="text-sm text-stone-body mb-6">Thanks for reaching out. I'll reply shortly.</p>
                    <button type="button" (click)="resetForm()"
                            class="px-5 py-2.5 bg-ink text-white font-mono text-[11px] uppercase tracking-[0.1em] hover:bg-brand transition-colors">
                      Send another
                    </button>
                  </div>
                } @else {
                  <form (ngSubmit)="onSubmit()" class="space-y-4">
                    @if (contactService.error()) {
                      <div class="p-3 bg-red-50 border border-red-200 text-red-700 text-xs">
                        {{ contactService.error() }}
                      </div>
                    }
                    <div>
                      <label for="home-name" class="label-mono">Name</label>
                      <input id="home-name" type="text" [(ngModel)]="formData.name" name="name"
                             placeholder="Jane Smith" class="input-light">
                    </div>
                    <div>
                      <label for="home-email" class="label-mono">Email</label>
                      <input id="home-email" type="email" [(ngModel)]="formData.email" name="email"
                             placeholder="jane@company.com" class="input-light">
                    </div>
                    <div>
                      <label for="home-service" class="label-mono">Topic</label>
                      <select id="home-service" [(ngModel)]="formData.service" name="service" class="input-light">
                        <option value="">Select an option</option>
                        <option value="role">Full-Time Role / Hiring</option>
                        <option value="backend">Backend Architecture</option>
                        <option value="fullstack">Full-Stack Engineering</option>
                        <option value="ai">Applied AI Engineering</option>
                        <option value="consulting">Technical Consulting</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label for="home-message" class="label-mono">Message</label>
                      <textarea id="home-message" [(ngModel)]="formData.message" name="message" rows="3"
                                placeholder="Share context on the role, team, or problem."
                                class="input-light resize-none"></textarea>
                    </div>
                    <button type="submit" [disabled]="contactService.isLoading()"
                            class="w-full py-3.5 bg-ink text-white font-mono text-[11px] font-medium uppercase tracking-[0.12em] hover:bg-brand transition-colors disabled:opacity-50">
                      @if (contactService.isLoading()) {
                        Sending...
                      } @else {
                        Send message
                      }
                    </button>
                  </form>
                }
              </div>
            </div>

            <!-- Right Bold Heading -->
            <div class="lg:col-span-7 text-white">
              <div class="eyebrow-tag-dark mb-6">
                <span class="text-brand">&#10035;</span>
                Open to opportunities
              </div>
              <h2 class="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.92] text-4xl sm:text-6xl lg:text-7xl">
                LET'S BUILD
                <br>
                TOGETHER
              </h2>
              <p class="mt-6 text-sm sm:text-base text-white/70 max-w-md leading-relaxed">
                Hiring for a senior or staff full-stack / applied AI role? Send a message here or reach out directly via email, LinkedIn, or WhatsApp.
              </p>
              <div class="mt-8 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-[0.1em]">
                <a [href]="'mailto:' + profile.email" class="text-white hover:text-brand transition-colors">
                  {{ profile.email }} ↗
                </a>
                <a [href]="profile.linkedin" target="_blank" rel="noopener noreferrer"
                   class="text-white/70 hover:text-brand transition-colors">
                  LinkedIn ↗
                </a>
                <a [href]="profile.github" target="_blank" rel="noopener noreferrer"
                   class="text-white/70 hover:text-brand transition-colors">
                  GitHub ↗
                </a>
              </div>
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
export class HomeComponent {
  private portfolioData = inject(PortfolioDataService);
  protected contactService = inject(ContactService);

  profile = this.portfolioData.profile;
  services = this.portfolioData.services;
  caseStudies = this.portfolioData.caseStudies;
  whyHireMe = this.portfolioData.whyHireMe;
  stats = this.portfolioData.stats;
  currentYear = new Date().getFullYear();

  formData: ContactFormData = {
    name: '',
    email: '',
    service: '',
    message: ''
  };

  async onSubmit(): Promise<void> {
    const success = await this.contactService.sendEmail(this.formData);
    if (success) {
      this.formData = { name: '', email: '', service: '', message: '' };
    }
  }

  resetForm(): void {
    this.contactService.reset();
    this.formData = { name: '', email: '', service: '', message: '' };
  }
}
