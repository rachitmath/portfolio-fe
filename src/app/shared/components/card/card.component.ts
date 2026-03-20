import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="cardClasses" [class.hoverable]="hoverable">
      @if (image) {
        <div class="relative overflow-hidden rounded-t-xl">
          <img [src]="image" [alt]="title" class="w-full h-48 object-cover transition-transform duration-500" [class.group-hover:scale-110]="hoverable">
          @if (badge) {
            <div class="absolute top-4 left-4">
              <span class="px-3 py-1 text-xs font-semibold bg-primary-500 text-white rounded-full shadow-lg">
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
              <h3 class="text-xl font-bold text-white group-hover:text-primary-400 transition-colors">{{ title }}</h3>
            }
            @if (subtitle) {
              <p class="text-sm text-gray-400 mt-1">{{ subtitle }}</p>
            }
          </div>
        }
        <div class="text-gray-300">
          <ng-content></ng-content>
        </div>
        @if (footer) {
          <div class="mt-4 pt-4 border-t border-white/10">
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
    const base = 'rounded-xl overflow-hidden transition-all duration-300';
    
    const variants: Record<string, string> = {
      default: 'bg-slate-800/50 backdrop-blur-xl border border-slate-700/30 hover:bg-slate-700/30',
      glass: 'bg-slate-800/50 backdrop-blur-xl border border-slate-700/30 hover:bg-slate-700/30',
      gradient: 'bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/30 hover:border-sky-500/50'
    };
    
    return `${base} ${variants[this.variant]} group`;
  }
}
