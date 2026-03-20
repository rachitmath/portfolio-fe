import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `
    @switch (type) {
      @case ('text') {
        <div class="space-y-2">
          @for (line of items; track line; let last = $last) {
            <div [class]="getTextClasses()" [style.width]="last ? '75%' : '100%'"></div>
          }
        </div>
      }
      @case ('card') {
        <div class="rounded-xl bg-dark-100/50 backdrop-blur-xl border border-white/5 overflow-hidden">
          <div class="h-48 bg-gradient-to-r from-dark-100 via-dark-100/50 to-dark-100 animate-pulse"></div>
          <div class="p-6 space-y-3">
            <div class="h-6 bg-gradient-to-r from-dark-100 via-dark-100/50 to-dark-100 rounded animate-pulse"></div>
            <div class="h-4 bg-gradient-to-r from-dark-100 via-dark-100/50 to-dark-100 rounded animate-pulse w-3/4"></div>
            <div class="h-4 bg-gradient-to-r from-dark-100 via-dark-100/50 to-dark-100 rounded animate-pulse w-1/2"></div>
          </div>
        </div>
      }
      @case ('avatar') {
        <div class="w-24 h-24 rounded-full bg-gradient-to-r from-dark-100 via-dark-100/50 to-dark-100 animate-pulse"></div>
      }
      @case ('circle') {
        <div [style.width.px]="size" [style.height.px]="size" class="rounded-full bg-gradient-to-r from-dark-100 via-dark-100/50 to-dark-100 animate-pulse"></div>
      }
      @case ('rect') {
        <div [style.width]="width" [style.height.px]="height" class="rounded-lg bg-gradient-to-r from-dark-100 via-dark-100/50 to-dark-100 animate-pulse"></div>
      }
    }
  `,
  styles: [`
    @keyframes shimmer {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }
  `]
})
export class SkeletonComponent {
  @Input() type: 'text' | 'card' | 'avatar' | 'circle' | 'rect' = 'text';
  @Input() count = 3;
  @Input() size = 40;
  @Input() width = '100%';
  @Input() height = 200;
  
  get items(): number[] {
    return Array.from({ length: this.count }, (_, i) => i + 1);
  }
  
  getTextClasses(): string {
    return 'h-4 bg-gradient-to-r from-dark-100 via-dark-100/50 to-dark-100 rounded animate-pulse';
  }
}
