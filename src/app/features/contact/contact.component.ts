import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { ContactService, ContactFormData } from '../../core/services/contact.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-paper pt-16">
      <!-- Editorial Header -->
      <header class="border-b border-stone-line">
        <div class="max-w-[1440px] mx-auto px-5 sm:px-8 pt-16 pb-12">
          <div class="font-mono text-[11px] uppercase tracking-[0.14em] text-stone-body mb-4">
            Rachit<span class="text-brand">&reg;</span> · Inquiries
          </div>
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 class="display-heading text-5xl sm:text-7xl lg:text-8xl">
              CONTACT <span class="text-stone-display">ME</span>
            </h1>
            <div class="font-mono text-xs text-stone-body">
              &copy;{{ currentYear }} (Scroll to Explore)
            </div>
          </div>
        </div>
      </header>

      <!-- Info Grid -->
      <section class="max-w-[1440px] mx-auto px-5 sm:px-8 py-16">
        <div class="grid lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-4 space-y-6">
            <div class="eyebrow-tag">
              <span class="text-brand">&#10035;</span>
              Ready to connect
            </div>
            <h2 class="display-heading text-3xl sm:text-4xl">
              GET IN <span class="text-stone-display">TOUCH</span>
            </h2>
            <p class="text-sm text-stone-body leading-relaxed">
              Open to senior and staff full-stack or applied AI engineering roles. Reach out directly or send a note below.
            </p>
            <a [href]="whatsappLink" target="_blank" rel="noopener noreferrer" class="group split-btn">
              <span class="split-btn-label">Message on WhatsApp</span>
              <span class="split-btn-arrow">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M7 7h10v10"></path>
                </svg>
              </span>
            </a>
          </div>

          <div class="lg:col-span-8 grid sm:grid-cols-2 gap-4">
            <div class="bg-paper-alt border border-stone-line p-7 min-h-[160px] flex flex-col justify-between">
              <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-display">Location</div>
              <div class="font-display font-bold uppercase text-xl text-ink">{{ profile.location }}</div>
            </div>
            <div class="bg-paper-alt border border-stone-line p-7 min-h-[160px] flex flex-col justify-between">
              <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-display">Availability</div>
              <div class="font-display font-bold uppercase text-xl text-ink">Full-Time Senior / Staff</div>
            </div>
            <a [href]="'mailto:' + profile.email"
               class="group bg-paper-alt border border-stone-line hover:border-ink p-7 min-h-[160px] flex flex-col justify-between transition-colors">
              <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-display">Email</div>
              <div class="font-display font-bold text-lg text-ink group-hover:text-brand transition-colors break-all">
                {{ profile.email }} ↗
              </div>
            </a>
            <a [href]="profile.linkedin" target="_blank" rel="noopener noreferrer"
               class="group bg-paper-alt border border-stone-line hover:border-ink p-7 min-h-[160px] flex flex-col justify-between transition-colors">
              <div class="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-display">LinkedIn</div>
              <div class="font-display font-bold text-lg text-ink group-hover:text-brand transition-colors">
                in/rachit-mathur23 ↗
              </div>
            </a>
          </div>
        </div>
      </section>

      <!-- Dark Full-Bleed Form Band -->
      <section class="bg-ink text-white py-20 lg:py-24">
        <div class="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div class="eyebrow-tag-dark mb-8">
            <span class="text-brand">&#10035;</span>
            Direct Message
          </div>
          <h2 class="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.95] text-4xl sm:text-6xl mb-12">
            SEND A <span class="text-white/40">MESSAGE</span>
          </h2>

          <div class="max-w-4xl">
            @if (contactService.isSuccess()) {
              <div class="bg-ink-soft border border-white/15 p-10 text-center">
                <div class="w-12 h-12 mx-auto mb-5 bg-brand text-white flex items-center justify-center">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 class="font-display font-bold text-2xl text-white mb-2">Message sent</h3>
                <p class="text-sm text-white/65 mb-6">Thanks for reaching out. I'll reply shortly.</p>
                <button type="button" (click)="resetForm()"
                        class="px-6 py-3 bg-white text-ink font-mono text-[11px] uppercase tracking-[0.12em] hover:bg-brand hover:text-white transition-colors">
                  Send another message
                </button>
              </div>
            } @else {
              <form (ngSubmit)="onSubmit()" class="space-y-6">
                @if (contactService.error()) {
                  <div class="p-4 bg-brand/15 border border-brand/40 text-white text-xs font-mono">
                    {{ contactService.error() }}
                  </div>
                }

                <div class="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label for="contact-name" class="label-mono-dark">&#10035; Name</label>
                    <input id="contact-name" type="text" [(ngModel)]="formData.name" name="name"
                           required placeholder="Jane Smith" class="input-dark">
                  </div>
                  <div>
                    <label for="contact-email" class="label-mono-dark">&#10035; Email</label>
                    <input id="contact-email" type="email" [(ngModel)]="formData.email" name="email"
                           required placeholder="jane@company.com" class="input-dark">
                  </div>
                </div>

                <div>
                  <label for="contact-service" class="label-mono-dark">&#10035; Topic</label>
                  <select id="contact-service" [(ngModel)]="formData.service" name="service" required class="input-dark">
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
                  <label for="contact-message" class="label-mono-dark">&#10035; Message</label>
                  <textarea id="contact-message" [(ngModel)]="formData.message" name="message" required rows="5"
                            placeholder="Share context on the role, team, or problem you're working on."
                            class="input-dark resize-none"></textarea>
                </div>

                <button type="submit" [disabled]="contactService.isLoading()"
                        class="group inline-flex items-stretch bg-white text-ink font-mono text-[11px] font-medium uppercase tracking-[0.12em] hover:bg-paper transition-colors disabled:opacity-50">
                  <span class="px-7 py-3.5 flex items-center">
                    @if (contactService.isLoading()) {
                      Sending...
                    } @else {
                      Submit now
                    }
                  </span>
                  <span class="w-12 bg-brand text-white flex items-center justify-center group-hover:bg-brand-dark transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M7 7h10v10"></path>
                    </svg>
                  </span>
                </button>
              </form>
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
export class ContactComponent {
  private portfolioData = inject(PortfolioDataService);
  protected contactService = inject(ContactService);

  profile = this.portfolioData.profile;
  whatsappLink = this.portfolioData.whatsappLink;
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
