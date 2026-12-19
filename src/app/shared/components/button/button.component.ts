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
      class="inline-flex items-center justify-center gap-2 font-mono uppercase tracking-[0.1em] transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50">

      @if (loading) {
        <svg class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      }

      <ng-content select="[icon-left]"></ng-content>
      <span><ng-content></ng-content></span>
      <ng-content select="[icon-right]"></ng-content>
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
  @Input() fullWidth = false;

  get buttonClasses(): string {
    const base = 'focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2';

    const variants: Record<string, string> = {
      primary: 'bg-ink text-white hover:bg-brand',
      secondary: 'bg-white border border-stone-line text-ink hover:border-ink',
      ghost: 'text-stone-body hover:text-ink hover:bg-paper-alt',
      outline: 'border border-brand text-brand hover:bg-brand hover:text-white'
    };

    const sizes: Record<string, string> = {
      sm: 'px-3.5 py-2 text-[10px]',
      md: 'px-5 py-2.5 text-[11px]',
      lg: 'px-6 py-3.5 text-[11px]'
    };

    return `${base} ${variants[this.variant]} ${sizes[this.size]} ${this.fullWidth ? 'w-full' : ''}`;
  }
}
