import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="cardClasses">
      @if (image) {
        <div class="relative overflow-hidden border-b border-stone-line">
          <img [src]="image" [alt]="title || 'Card image'" class="w-full h-48 object-cover transition-transform duration-500" [class.group-hover:scale-105]="hoverable">
          @if (badge) {
            <div class="absolute top-3 left-3">
              <span class="px-2 py-0.5 font-mono text-[10px] uppercase bg-brand text-white">
                {{ badge }}
              </span>
            </div>
          }
        </div>
      }
      <div class="p-6">
        @if (title || subtitle) {
          <div class="mb-4">
            @if (title) {
              <h3 class="font-display text-lg font-bold text-ink tracking-tight">{{ title }}</h3>
            }
            @if (subtitle) {
              <p class="font-mono text-[11px] text-stone-display mt-1">{{ subtitle }}</p>
            }
          </div>
        }
        <div class="text-stone-body text-sm">
          <ng-content></ng-content>
        </div>
        @if (footer) {
          <div class="mt-4 pt-4 border-t border-stone-line">
            <ng-content select="[card-footer]"></ng-content>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class CardComponent {
  @Input() variant: 'default' | 'glass' | 'gradient' = 'default';
  @Input() hoverable = false;
  @Input() title?: string;
  @Input() subtitle?: string;
  @Input() image?: string;
  @Input() badge?: string;
  @Input() footer = false;

  get cardClasses(): string {
    const base = 'overflow-hidden border transition-colors duration-200 group';

    const variants: Record<string, string> = {
      default: 'bg-white border-stone-line hover:border-ink',
      glass: 'bg-paper border-stone-line hover:border-ink',
      gradient: 'bg-ink border-white/10 text-white'
    };

    return `${base} ${variants[this.variant]}`;
  }
}
