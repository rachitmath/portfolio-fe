import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `
    @switch (type) {
      @case ('text') {
        <div class="space-y-2.5">
          @for (line of items; track line; let last = $last) {
            <div class="h-3.5 bg-paper-alt animate-pulse" [style.width]="last ? '68%' : '100%'"></div>
          }
        </div>
      }
      @case ('card') {
        <div class="bg-white border border-stone-line overflow-hidden">
          <div class="h-44 bg-paper-alt animate-pulse"></div>
          <div class="p-6 space-y-3">
            <div class="h-4 bg-paper-alt animate-pulse w-2/3"></div>
            <div class="h-3 bg-paper-alt animate-pulse"></div>
            <div class="h-3 bg-paper-alt animate-pulse w-4/5"></div>
          </div>
        </div>
      }
      @case ('avatar') {
        <div class="w-16 h-16 bg-paper-alt animate-pulse"></div>
      }
      @case ('circle') {
        <div [style.width.px]="size" [style.height.px]="size" class="rounded-full bg-paper-alt animate-pulse"></div>
      }
      @case ('rect') {
        <div [style.width]="width" [style.height.px]="height" class="bg-paper-alt animate-pulse"></div>
      }
    }
  `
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
}
