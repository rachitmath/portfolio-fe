import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { ContactService, ContactFormData } from '../../core/services/contact.service';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { BadgeComponent } from '../../shared/components/badge/badge.component';
import { SafeHtmlPipe } from '../../core/pipes/safe-html.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, SafeHtmlPipe],
  template: `
    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
      <!-- Background Effects -->
      <div class="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
      <div class="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-sky-500/20 rounded-full blur-[120px] animate-pulse-slow"></div>
      <div class="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse-slow" style="animation-delay: 1s;"></div>
      
      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div class="max-w-4xl mx-auto text-center space-y-8">
          <!-- Trust Badge -->
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-medium">
            <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Available for Projects
          </div>

          <!-- Main Headline -->
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Building Scalable Backend Systems & 
            <span class="bg-gradient-to-r from-sky-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent"> AI-Powered Applications</span>
          </h1>

          <!-- Subheadline -->
          <p class="text-xl sm:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            6+ years helping startups and companies ship faster by building production-grade systems that actually scale.
          </p>

          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row flex-wrap gap-4 justify-center pt-4">
            <a href="#contact" 
               class="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-sky-500 to-cyan-400 text-white font-bold rounded-full shadow-2xl shadow-sky-500/40 hover:shadow-sky-500/60 hover:scale-105 transition-all duration-300">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
              Book a Free Call
              <svg class="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </a>
            <a href="#case-studies" 
               class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 hover:border-white/30 transition-all duration-300">
              View My Work
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </a>
            <a href="https://wa.me/918826535724?text=Hi%2C%20I%20saw%20your%20portfolio%20and%20wanted%20to%20discuss%20a%20project." 
               target="_blank" 
               rel="noopener noreferrer"
               class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-500 text-white font-semibold rounded-full shadow-lg shadow-green-500/30 hover:bg-green-600 hover:scale-105 transition-all duration-300">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>
          <p class="text-center text-sm text-slate-500 mt-4">Typically replies within 1 hour</p>

          <!-- Stats Bar -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 mt-8 border-t border-slate-700/50">
            @for (stat of stats; track stat.label) {
              <div class="text-center">
                <div class="text-3xl sm:text-4xl font-bold text-white">{{ stat.value }}</div>
                <div class="text-sm text-slate-400 mt-1">{{ stat.label }}</div>
              </div>
            }
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 animate-bounce">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="py-24 bg-slate-900/50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <span class="text-sky-400 font-semibold tracking-wider uppercase text-sm">What I Do</span>
          <h2 class="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">How I Can Help You</h2>
          <p class="text-slate-400 text-lg max-w-2xl mx-auto">
            Stop struggling with slow development and scaling issues. Let me help you build systems that work.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          @for (service of services; track service.id) {
            <div class="group relative">
              @if (service.popular) {
                <div class="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <span class="px-4 py-1 bg-gradient-to-r from-sky-500 to-cyan-400 text-white text-sm font-bold rounded-full">Most Popular</span>
                </div>
              }
              
              <div class="relative h-full bg-slate-800/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 hover:border-sky-500/50 transition-all duration-300">
                <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-sky-500/20 to-cyan-500/20 flex items-center justify-center text-sky-400 mb-6">
                  <span [innerHTML]="service.icon | safeHtml"></span>
                </div>

                <h3 class="text-xl font-bold text-white mb-4">{{ service.title }}</h3>
                
                <div class="space-y-4 mb-6">
                  <div>
                    <div class="text-sm text-red-400 font-medium mb-1">The Problem</div>
                    <p class="text-slate-400 text-sm">{{ service.problem }}</p>
                  </div>
                  <div>
                    <div class="text-sm text-green-400 font-medium mb-1">The Outcome</div>
                    <p class="text-slate-300 font-medium">{{ service.outcome }}</p>
                  </div>
                </div>

                <div class="flex flex-wrap gap-2 mb-6">
                  @for (tech of service.stack; track tech) {
                    <span class="px-2 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-md">{{ tech }}</span>
                  }
                </div>

                <a href="#contact" class="inline-flex items-center gap-2 text-sky-400 font-medium hover:text-sky-300 transition-colors">
                  Let's Discuss
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                  </svg>
                </a>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Case Studies Section -->
    <section id="case-studies" class="py-24 bg-slate-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <span class="text-sky-400 font-semibold tracking-wider uppercase text-sm">Proof of Work</span>
          <h2 class="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">Case Studies That Deliver Results</h2>
          <p class="text-slate-400 text-lg max-w-2xl mx-auto">
            Real projects with measurable business impact. Not just code samples.
          </p>
        </div>

        <div class="space-y-16">
          @for (study of caseStudies; track study.id; let i = $index) {
            <div class="grid lg:grid-cols-2 gap-12 items-center @if (i % 2 === 1) { lg:flex-row-reverse }">
              <div [class]="'lg:order-' + (i % 2 === 0 ? '1' : '2')">
                <div class="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 text-slate-300 text-sm rounded-full mb-4">
                  {{ study.industry }}
                </div>
                <h3 class="text-2xl sm:text-3xl font-bold text-white mb-2">{{ study.title }}</h3>
                <p class="text-sky-400 font-medium mb-4">Client: {{ study.client }}</p>
                
                <div class="space-y-4 mb-6">
                  <div class="flex gap-3">
                    <div class="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center flex-shrink-0">
                      <svg class="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                      </svg>
                    </div>
                    <div>
                      <div class="text-sm text-slate-400">The Challenge</div>
                      <p class="text-slate-300">{{ study.challenge }}</p>
                    </div>
                  </div>
                  <div class="flex gap-3">
                    <div class="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0">
                      <svg class="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                    </div>
                    <div>
                      <div class="text-sm text-slate-400">The Solution</div>
                      <p class="text-slate-300">{{ study.solution }}</p>
                    </div>
                  </div>
                </div>

                <p class="text-lg text-white font-medium mb-6">{{ study.result }}</p>

                <div class="flex flex-wrap gap-2">
                  @for (tech of study.techStack; track tech) {
                    <span class="px-3 py-1 bg-slate-700/50 border border-slate-600 text-slate-300 text-sm rounded-full">{{ tech }}</span>
                  }
                </div>
              </div>

              <div [class]="'lg:order-' + (i % 2 === 0 ? '2' : '1')">
                <div class="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8">
                  <div class="text-sm text-slate-400 mb-4 uppercase tracking-wider">Measurable Impact</div>
                  <div class="grid grid-cols-2 gap-6">
                    @for (impact of study.impact; track impact.description) {
                      <div class="text-center p-4 bg-slate-900/50 rounded-xl">
                        <div class="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-400">{{ impact.metric }}</div>
                        <div class="text-sm text-slate-400 mt-1">{{ impact.description }}</div>
                      </div>
                    }
                  </div>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Social Proof / Testimonials -->
    <section class="py-24 bg-slate-900/50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <span class="text-sky-400 font-semibold tracking-wider uppercase text-sm">Testimonials</span>
          <h2 class="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">What Clients Say</h2>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          @for (testimonial of testimonials; track testimonial.id) {
            <div class="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8">
              <div class="flex gap-1 mb-4">
                @for (i of [1,2,3,4,5]; track i) {
                  <svg class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                }
              </div>
              <p class="text-slate-300 mb-6 leading-relaxed">"{{ testimonial.content }}"</p>
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-full bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center text-white font-bold">
                  {{ testimonial.avatar }}
                </div>
                <div>
                  <div class="text-white font-semibold">{{ testimonial.name }}</div>
                  <div class="text-slate-400 text-sm">{{ testimonial.role }}, {{ testimonial.company }}</div>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- Why Hire Me -->
    <section class="py-24 bg-slate-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span class="text-sky-400 font-semibold tracking-wider uppercase text-sm">Why Work With Me</span>
            <h2 class="text-3xl sm:text-4xl font-bold text-white mt-3 mb-6">Not Just Another Developer</h2>
            <p class="text-slate-400 text-lg mb-8">
              I've seen too many startups struggle with developers who write code but don't understand business impact. 
              I focus on delivering results, not just features.
            </p>
            <a href="#contact" 
               class="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-sky-500 to-cyan-400 text-white font-bold rounded-full shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50 transition-all">
              Start a Conversation
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </a>
          </div>

          <div class="grid grid-cols-2 gap-6">
            @for (item of whyHireMe; track item.title) {
              <div class="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-xl p-6 hover:border-sky-500/50 transition-all">
                <div class="w-12 h-12 rounded-xl bg-sky-500/20 flex items-center justify-center text-sky-400 mb-4">
                  <span [innerHTML]="item.icon | safeHtml"></span>
                </div>
                <h3 class="text-lg font-bold text-white mb-2">{{ item.title }}</h3>
                <p class="text-slate-400 text-sm">{{ item.description }}</p>
              </div>
            }
          </div>
        </div>
      </div>
    </section>

    <!-- Lead Capture / Contact Section -->
    <section id="contact" class="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      <div class="absolute inset-0">
        <div class="absolute top-0 left-1/4 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-[120px]"></div>
        <div class="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px]"></div>
      </div>

      <div class="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold text-white mb-4">
            Let's build something <span class="bg-gradient-to-r from-sky-400 to-cyan-400 bg-clip-text text-transparent">scalable</span>
          </h2>
          <p class="text-slate-400 text-lg max-w-2xl mx-auto">
            Have a project in mind? Drop a message or reach out directly.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center mt-4 text-sm">
            <span class="inline-flex items-center gap-2 text-green-400">
              <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Available for freelance / contract work
            </span>
            <span class="text-slate-400">Typically responds within 24 hours</span>
          </div>
        </div>

        <div class="grid lg:grid-cols-2 gap-8">
          <div class="bg-slate-800/80 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 sm:p-10">
            @if (contactService.isSuccess()) {
              <div class="text-center py-12">
                <div class="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
                  <svg class="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 class="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p class="text-slate-400 mb-6">Thanks! I'll get back within 24 hours</p>
                <button (click)="resetForm()" 
                        class="px-6 py-3 bg-slate-700 text-white font-medium rounded-xl hover:bg-slate-600 transition-all">
                  Send Another Message
                </button>
              </div>
            } @else {
              <form (ngSubmit)="onSubmit()" class="space-y-6">
                @if (contactService.error()) {
                  <div class="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
                    {{ contactService.error() }}
                  </div>
                }
                <div class="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-slate-300 mb-2">Your Name</label>
                    <input type="text" 
                           [(ngModel)]="formData.name"
                           name="name"
                           placeholder="John Smith"
                           class="w-full px-5 py-4 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                    <input type="email" 
                           [(ngModel)]="formData.email"
                           name="email"
                           placeholder="john@company.com"
                           class="w-full px-5 py-4 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all">
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-medium text-slate-300 mb-2">What are you working on?</label>
                  <select [(ngModel)]="formData.service"
                          name="service"
                          class="w-full px-5 py-4 bg-slate-900/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all">
                    <option value="">Select an option</option>
                    <option value="backend">Backend Architecture</option>
                    <option value="fullstack">Full-Stack Development</option>
                    <option value="ai">AI Integration</option>
                    <option value="consulting">Technical Consulting</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-slate-300 mb-2">Tell me about your project</label>
                  <textarea [(ngModel)]="formData.message"
                            name="message"
                            rows="4" 
                            placeholder="What problem are you trying to solve? What's your timeline?"
                            class="w-full px-5 py-4 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all resize-none"></textarea>
                </div>
                <button type="submit" 
                        [disabled]="contactService.isLoading()"
                        class="w-full py-4 bg-gradient-to-r from-sky-500 to-cyan-400 text-white font-bold rounded-xl shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50 hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2">
                  @if (contactService.isLoading()) {
                    <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  } @else {
                    Send Message
                  }
                </button>
              </form>
            }
          </div>

          <div class="space-y-6">
            <div class="bg-gradient-to-br from-green-500/20 to-emerald-500/10 backdrop-blur-xl border border-green-500/30 rounded-3xl p-8 sm:p-10">
              <div class="flex items-center gap-3 mb-4">
                <div class="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                  <svg class="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="text-xl font-bold text-white">Prefer quick chat?</h3>
                  <p class="text-green-400/80 text-sm">Get instant response</p>
                </div>
              </div>
              <p class="text-slate-300 mb-6">
                Skip the email back-and-forth. Message me directly on WhatsApp for a faster response.
              </p>
              <div class="space-y-3 mb-6">
                <div class="flex items-center gap-3 text-slate-400 text-sm">
                  <svg class="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Typically replies within 1 hour
                </div>
                <div class="flex items-center gap-3 text-slate-400 text-sm">
                  <svg class="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Free 15-min discovery call
                </div>
                <div class="flex items-center gap-3 text-slate-400 text-sm">
                  <svg class="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  No commitment required
                </div>
              </div>
              <a href="https://wa.me/918826535724?text=Hi%2C%20I%20saw%20your%20portfolio%20and%20wanted%20to%20discuss%20a%20project." 
                 target="_blank"
                 rel="noopener noreferrer"
                 class="flex items-center justify-center gap-3 px-6 py-4 bg-green-500 text-white font-bold rounded-xl shadow-lg shadow-green-500/30 hover:bg-green-600 hover:scale-[1.02] transition-all">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>

            <div class="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
              <div class="flex flex-col sm:flex-row gap-4">
                <a href="mailto:rachitmath06@gmail.com" 
                   class="flex items-center justify-center gap-3 px-5 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-slate-300 hover:text-white hover:border-slate-500 transition-all">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                  rachitmath06&#64;gmail.com
                </a>
                <a href="https://www.linkedin.com/in/rachit-mathur23" target="_blank"
                   class="flex items-center justify-center gap-3 px-5 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-slate-300 hover:text-white hover:border-slate-500 transition-all">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer CTA -->
    <section class="py-16 bg-slate-900 border-t border-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p class="text-slate-400 mb-6">Ready to ship faster?</p>
        <a href="#contact" 
           class="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-sky-500 to-cyan-400 text-white font-bold rounded-full shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50 transition-all">
          Let's Talk
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
          </svg>
        </a>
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
  testimonials = this.portfolioData.testimonials;
  whyHireMe = this.portfolioData.whyHireMe;
  stats = this.portfolioData.stats;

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
