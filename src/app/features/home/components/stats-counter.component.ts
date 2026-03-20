import { Component, OnInit, OnDestroy, signal, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

interface Stat {
  label: string;
  value: number;
  suffix: string;
  icon: string;
}

@Component({
  selector: 'app-stats-counter',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-16 bg-slate-900 border-y border-slate-700/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          @for (stat of stats; track stat.label) {
            <div class="text-center group">
              <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-sky-500/20 text-sky-400 mb-4 group-hover:scale-110 transition-transform">
                <span [innerHTML]="stat.icon"></span>
              </div>
              <div class="text-4xl font-bold text-white mb-2">
                {{ displayValues()[stat.label] }}{{ stat.suffix }}
              </div>
              <div class="text-slate-400 text-sm">{{ stat.label }}</div>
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
  private startTime: number = 0;

  stats: Stat[] = [
    { label: 'Years Experience', value: 6, suffix: '+', icon: '<svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>' },
    { label: 'Projects Delivered', value: 50, suffix: '+', icon: '<svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>' },
    { label: 'Happy Clients', value: 30, suffix: '+', icon: '<svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>' },
    { label: 'Technologies', value: 40, suffix: '+', icon: '<svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>' }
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
    const duration = 2000;
    const targets = this.stats.map(s => ({ label: s.label, target: s.value }));

    const animate = (currentTime: number) => {
      const elapsed = currentTime - this.startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = this.easeOutQuart(progress);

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

  private easeOutQuart(x: number): number {
    return 1 - Math.pow(1 - x, 4);
  }
}
