import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../../shared/components/button/button.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent],
  template: `
    <div class="min-h-screen pt-20 pb-24 bg-dark-300">
      <!-- Header -->
      <div class="relative py-16 overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-transparent to-primary-500/10"></div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-pink-500/20 rounded-full blur-3xl"></div>
        
        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 class="text-4xl sm:text-5xl font-bold text-white mb-4">
            Get In <span class="gradient-text">Touch</span>
          </h1>
          <p class="text-xl text-gray-400 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Let's connect!
          </p>
        </div>
      </div>

      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-12">
          <!-- Contact Form -->
          <div class="glass-dark rounded-2xl p-8">
            <h2 class="text-2xl font-bold text-white mb-6">Send a Message</h2>
            
            @if (submitted()) {
              <div class="text-center py-12">
                <div class="w-16 h-16 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
                  <svg class="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 class="text-xl font-bold text-white mb-2">Message Sent!</h3>
                <p class="text-gray-400 mb-6">Thank you for reaching out. I'll get back to you soon.</p>
                <app-button variant="secondary" (click)="resetForm()">Send Another Message</app-button>
              </div>
            } @else {
              <form (ngSubmit)="onSubmit()" class="space-y-6">
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Name</label>
                  <input 
                    type="text" 
                    [(ngModel)]="formData.name"
                    name="name"
                    required
                    placeholder="John Doe"
                    class="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all">
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input 
                    type="email" 
                    [(ngModel)]="formData.email"
                    name="email"
                    required
                    placeholder="john@example.com"
                    class="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all">
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                  <input 
                    type="text" 
                    [(ngModel)]="formData.subject"
                    name="subject"
                    required
                    placeholder="Project Inquiry"
                    class="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all">
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-300 mb-2">Message</label>
                  <textarea 
                    [(ngModel)]="formData.message"
                    name="message"
                    required
                    rows="5"
                    placeholder="Tell me about your project..."
                    class="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all resize-none"></textarea>
                </div>
                
                <app-button 
                  type="submit"
                  variant="primary" 
                  size="lg"
                  [loading]="sending()"
                  [fullWidth]="true"
                  iconLeft='<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>'>
                  Send Message
                </app-button>
              </form>
            }
          </div>

          <!-- Contact Info -->
          <div class="space-y-8">
            <!-- Quick Contact -->
            <div class="glass-dark rounded-2xl p-8">
              <h2 class="text-2xl font-bold text-white mb-6">Quick Contact</h2>
              
              <div class="space-y-6">
                @for (contact of contactInfo; track contact.label) {
                  <a [href]="contact.href" 
                     [target]="contact.external ? '_blank' : '_self'"
                     [rel]="contact.external ? 'noopener noreferrer' : ''"
                     class="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all group">
                    <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-purple-500/20 flex items-center justify-center text-xl group-hover:scale-110 transition-transform" [innerHTML]="contact.icon"></div>
                    <div>
                      <div class="text-sm text-gray-400">{{ contact.label }}</div>
                      <div class="text-white font-medium group-hover:text-primary-400 transition-colors">{{ contact.value }}</div>
                    </div>
                  </a>
                }
              </div>
            </div>

            <!-- Social Links -->
            <div class="glass-dark rounded-2xl p-8">
              <h2 class="text-xl font-bold text-white mb-6">Connect on Social</h2>
              
              <div class="flex gap-4">
                @for (social of socialLinks; track social.name) {
                  <a [href]="social.url" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     class="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all hover:scale-110"
                     [title]="social.name">
                    <span class="text-2xl" [innerHTML]="social.icon"></span>
                  </a>
                }
              </div>
            </div>

            <!-- Availability -->
            <div class="glass-dark rounded-2xl p-8">
              <div class="flex items-center gap-4 mb-4">
                <div class="relative">
                  <div class="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                    <div class="w-4 h-4 bg-green-400 rounded-full"></div>
                  </div>
                  <div class="absolute inset-0 rounded-xl bg-green-400 animate-ping opacity-20"></div>
                </div>
                <div>
                  <div class="text-white font-bold">Available for Work</div>
                  <div class="text-gray-400 text-sm">Usually responds within 24 hours</div>
                </div>
              </div>
              <p class="text-gray-400 text-sm">
                I'm currently open to new opportunities, freelance projects, and collaborations. 
                Feel free to reach out if you have an interesting project in mind!
              </p>
            </div>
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
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  sending = signal(false);
  submitted = signal(false);

  contactInfo = [
    { 
      label: 'Email', 
      value: 'rachitmath06@gmail.com', 
      href: 'mailto:rachitmath06@gmail.com',
      icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>',
      external: false
    },
    { 
      label: 'Location', 
      value: 'Delhi, India', 
      href: '#',
      icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>',
      external: false
    },
    { 
      label: 'LinkedIn', 
      value: 'linkedin.com/in/rachitmathur', 
      href: 'https://www.linkedin.com/in/rachit-mathur23',
      icon: '<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>',
      external: true
    }
  ];

  socialLinks = [
    { name: 'GitHub', url: 'https://github.com/rachitmath', icon: '<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>' },
    { name: 'Twitter', url: 'https://twitter.com/rachitmathur', icon: '<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/rachit-mathur23', icon: '<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>' },
    { name: 'YouTube', url: 'https://youtube.com/@rachitmathur', icon: '<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>' },
    { name: 'Dribbble', url: 'https://dribbble.com/rachitmathur', icon: '<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12s5.374 12 12 12 12-5.373 12-12S18.626 0 12 0zm9.885 11.441c-2.575-.422-4.943-.445-7.103-.073a42.153 42.153 0 00-.767-1.68c2.316-1.002 4.07-1.03 5.115-.911 1.257.142 2.237.508 2.755 1.023.386.384.588.824.62 1.297.046.675-.212 1.224-.62 1.344zm1.598-2.058c-.164-.232-.437-.405-.81-.523-.55-.174-1.555-.28-2.961-.267a57.127 57.127 0 01-1.465-1.433c1.634-.28 3.712-.29 5.963-.026.167.02.325.042.472.066.021-.018.039-.034.055-.054 2.62-3.127 3.082-5.592 3.105-5.789a12.157 12.157 0 00-.564-2.426c-.303-.767-.673-1.338-1.077-1.635-.358-.263-.742-.38-1.135-.374-1.349.02-2.66.759-3.643 2.035-1.073 1.39-1.808 3.406-1.991 5.559-.012.127-.02.25-.025.369-1.04-.246-2.099-.298-3.106-.16a41.748 41.748 0 00-2.53-1.84 42.044 42.044 0 00-3.695-2.279c-.927-.458-1.79-.785-2.53-.962a10.616 10.616 0 00-2.32-.138c-.54.02-.95.16-1.202.42-.23.238-.324.555-.275.928.08.607.61 1.27 1.463 1.906 1.212.902 2.88 1.71 4.745 2.316 1.077 1.26 2.215 2.405 3.316 3.364.65.565 1.296 1.065 1.92 1.499a42.406 42.406 0 003.29-2.082c1.055-.766 2.063-1.56 2.972-2.355.17-.15.338-.3.5-.448a12.623 12.623 0 002.002.088c.022.005.042.012.063.018h.001a9.22 9.22 0 01.74.08zm-3.56-.463a12.623 12.623 0 01-2.244.16c-.022-.006-.042-.012-.064-.018h-.001c-.03-.006-.06-.01-.09-.016-1.15-.166-2.24-.14-3.19.082a13.111 13.111 0 002.244-.16 12.736 12.736 0 013.345-.048zM7.155 3.19c.22.21.484.37.78.477.48.174 1.1.2 1.795.085.66-.108 1.4-.32 2.145-.632a41.798 41.798 0 01-2.09 3.37 41.48 41.48 0 01-2.63-3.3zm7.93 1.292c.04.005.082.012.123.018a42.08 42.08 0 012.91.52 41.55 41.55 0 01-1.07 2.39 42.076 42.076 0 01-1.964-2.928zm6.615.5c.5.08.96.188 1.38.317a49.16 49.16 0 01-1.38 2.82 42.22 42.22 0 01-1.58-2.54c.46-.238.99-.42 1.58-.597zM13.67 7.51c-.36.12-.75.263-1.16.433a42.13 42.13 0 01-1.45-1.86c.7-.21 1.45-.36 2.22-.447.38-.043.78-.05 1.19-.018.1.008.2.018.3.028-.13.65-.22 1.32-.27 2a13.32 13.32 0 00-.83-.136zm7.84 3.17c-.03.19-.06.38-.1.57-.18.89-.44 1.78-.77 2.64a53.08 53.08 0 01-2.52-1.04 55.45 55.45 0 01-2.23-1.15 54.73 54.73 0 011.6-1.5 50.8 50.8 0 013.06-2.35c.17.14.33.28.48.42a42.58 42.58 0 01.47.39zm-4.08 5.49a44.94 44.94 0 01-1.22 2.02 43.76 43.76 0 01-1.64 2.19c-.06-.04-.11-.08-.17-.12a22.71 22.71 0 01-3.63-3.18c.5-.02 1-.01 1.48.03.32.01.64.03.95.05.02-.05.04-.1.07-.15.56-1.03 1.16-2.08 1.81-3.1 1.12 1.25 1.93 2.35 2.35 3.27zm3.13-5.07c-.11-.1-.23-.19-.34-.29-.46-.39-.92-.78-1.38-1.16a50.97 50.97 0 002.58-4.63c.14.22.28.44.41.66 1.27 2.13 2.32 4.32 3.1 6.46a13.8 13.8 0 00-.84-.2 15.078 15.078 0 00-3.53-4.84zm2.5 4.3a13.56 13.56 0 00-.65-.8 22.8 22.8 0 00-1.82-1.86c.27-.04.55-.08.83-.1.54-.03 1.1-.02 1.65.04.01.05.02.1.04.15.28.99.49 2 .61 3.01a15.04 15.04 0 00-.66-.44z"/></svg>' }
  ];

  onSubmit(): void {
    this.sending.set(true);
    setTimeout(() => {
      this.sending.set(false);
      this.submitted.set(true);
    }, 1500);
  }

  resetForm(): void {
    this.formData = { name: '', email: '', subject: '', message: '' };
    this.submitted.set(false);
  }
}
