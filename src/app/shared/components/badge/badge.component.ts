import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span [class]="badgeClasses">
      @if (icon) {
        <span [innerHTML]="icon" class="mr-1.5"></span>
      }
      <ng-content></ng-content>
    </span>
  `,
  styles: [`
    :host {
      display: inline-block;
    }
  `]
})
export class BadgeComponent {
  @Input() variant: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' = 'primary';
  @Input() size: 'sm' | 'md' = 'md';
  @Input() icon?: string;
  @Input() outline = false;
  
  get badgeClasses(): string {
    const base = 'inline-flex items-center font-medium rounded-full transition-all duration-200';
    
    const variants: Record<string, string> = this.outline ? {
      primary: 'border border-sky-500/50 text-sky-400 bg-sky-500/5',
      secondary: 'border border-purple-500/50 text-purple-400 bg-purple-500/5',
      success: 'border border-green-500/50 text-green-400 bg-green-500/5',
      warning: 'border border-yellow-500/50 text-yellow-400 bg-yellow-500/5',
      danger: 'border border-red-500/50 text-red-400 bg-red-500/5',
      info: 'border border-cyan-500/50 text-cyan-400 bg-cyan-500/5'
    } : {
      primary: 'bg-sky-500/20 text-sky-400',
      secondary: 'bg-purple-500/20 text-purple-400',
      success: 'bg-green-500/20 text-green-400',
      warning: 'bg-yellow-500/20 text-yellow-400',
      danger: 'bg-red-500/20 text-red-400',
      info: 'bg-cyan-500/20 text-cyan-400'
    };
    
    const sizes: Record<string, string> = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-3 py-1 text-sm'
    };
    
    return `${base} ${variants[this.variant]} ${sizes[this.size]}`;
  }
}
