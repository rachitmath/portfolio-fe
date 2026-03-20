import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [type]="type"
      [disabled]="disabled || loading"
      [class]="buttonClasses"
      class="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50">
      
      @if (loading) {
        <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      }
      
      @if (iconLeft) {
        <span class="text-lg" [innerHTML]="iconLeft"></span>
      }
      
      <span class="relative"><ng-content></ng-content></span>
      
      @if (iconRight) {
        <span class="text-lg transition-transform group-hover:translate-x-1" [innerHTML]="iconRight"></span>
      }
      
      <div class="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
    </button>
  `,
  styles: [`
    :host {
      display: inline-block;
    }
  `]
})
export class ButtonComponent {
  @Input() variant: 'primary' | 'secondary' | 'ghost' | 'outline' = 'primary';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  @Input() loading = false;
  @Input() iconLeft?: string;
  @Input() iconRight?: string;
  @Input() fullWidth = false;
  
  get buttonClasses(): string {
    const base = 'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900';
    
    const variants: Record<string, string> = {
      primary: 'bg-gradient-to-r from-sky-600 to-sky-500 text-white shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 hover:scale-105 focus:ring-sky-500',
      secondary: 'bg-white/10 text-white border border-white/20 hover:bg-white/20 hover:border-white/40 focus:ring-white/50',
      ghost: 'text-slate-300 hover:text-white hover:bg-white/10 focus:ring-white/50',
      outline: 'border-2 border-sky-500 text-sky-400 hover:bg-sky-500/10 focus:ring-sky-500'
    };
    
    const sizes: Record<string, string> = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg'
    };
    
    return `${base} ${variants[this.variant]} ${sizes[this.size]} ${this.fullWidth ? 'w-full' : ''}`;
  }
}
