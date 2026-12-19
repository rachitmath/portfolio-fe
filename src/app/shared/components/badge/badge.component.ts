import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span [class]="badgeClasses">
      <ng-content select="[badge-icon]"></ng-content>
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
  @Input() outline = false;

  get badgeClasses(): string {
    const base = 'inline-flex items-center gap-1 font-medium border transition-colors';

    const variants: Record<string, string> = {
      primary: 'bg-white text-stone-body border-stone-line',
      secondary: 'bg-paper text-stone-body border-stone-line',
      success: 'bg-ink text-white border-ink',
      warning: 'bg-brand/10 text-brand border-brand/30',
      danger: 'bg-red-50 text-red-700 border-red-200',
      info: 'bg-brand text-white border-brand'
    };

    const sizes: Record<string, string> = {
      sm: 'px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.06em]',
      md: 'px-2.5 py-1 text-[11px] font-mono uppercase tracking-[0.08em]'
    };

    return `${base} ${variants[this.variant]} ${sizes[this.size]}`;
  }
}
