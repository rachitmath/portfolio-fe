import { Component, OnInit, OnDestroy, signal, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

interface Stat {
  label: string;
  value: number;
  suffix: string;
}

@Component({
  selector: 'app-stats-counter',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-12 border-y border-stone-line bg-white">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          @for (stat of stats; track stat.label) {
            <div>
              <div class="font-display font-extrabold text-3xl sm:text-4xl text-ink">
                {{ displayValues()[stat.label] }}{{ stat.suffix }}
              </div>
              <div class="font-mono text-[10px] uppercase tracking-[0.12em] text-stone-display mt-1">
                <span class="text-brand mr-1">&#10035;</span>{{ stat.label }}
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class StatsCounterComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private animationFrame: number | null = null;
  private startTime = 0;

  stats: Stat[] = [
    { label: 'Years Experience', value: 6, suffix: '+' },
    { label: 'Projects Built', value: 10, suffix: '+' },
    { label: 'Core Technologies', value: 20, suffix: '+' },
    { label: 'Open Source Repos', value: 10, suffix: '+' }
  ];

  displayValues = signal<Record<string, number>>({});

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.stats.forEach(stat => {
        this.displayValues.update(v => ({ ...v, [stat.label]: 0 }));
      });
      this.startAnimation();
    }
  }

  ngOnDestroy(): void {
    if (this.animationFrame !== null) {
      cancelAnimationFrame(this.animationFrame);
    }
  }

  private startAnimation(): void {
    this.startTime = performance.now();
    const duration = 1200;
    const targets = this.stats.map(s => ({ label: s.label, target: s.value }));

    const animate = (currentTime: number) => {
      const elapsed = currentTime - this.startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);

      const newValues: Record<string, number> = {};
      targets.forEach(t => {
        newValues[t.label] = Math.floor(t.target * eased);
      });
      this.displayValues.set(newValues);

      if (progress < 1) {
        this.animationFrame = requestAnimationFrame(animate);
      }
    };

    this.animationFrame = requestAnimationFrame(animate);
  }
}
