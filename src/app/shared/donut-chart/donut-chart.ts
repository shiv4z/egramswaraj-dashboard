import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export interface DonutSegment { label: string; value: number; color: string; }

@Component({
  selector: 'app-donut-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 100 100" role="img" [attr.aria-label]="ariaLabel()">
      <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" stroke-width="14" />
      @for (a of arcs(); track a.label) {
        <circle cx="50" cy="50" r="40" fill="none" [attr.stroke]="a.color" stroke-width="14"
                [attr.stroke-dasharray]="a.dash" [attr.stroke-dashoffset]="a.offset"
                transform="rotate(-90 50 50)" />
      }
      <text x="50" y="49" text-anchor="middle" class="v">{{ centerValue() }}</text>
      <text x="50" y="61" text-anchor="middle" class="l">{{ centerLabel() }}</text>
    </svg>`,
  styles: `
    :host { display: block; }
    svg { width: 100%; height: auto; display: block; }
    .v { font-size: 12px; font-weight: 700; fill: #0f172a; }
    .l { font-size: 7px; fill: #64748b; }`,
})
export class DonutChart {
  readonly segments = input.required<DonutSegment[]>();
  readonly centerValue = input('');
  readonly centerLabel = input('');
  readonly ariaLabel = input('Donut chart');

  private readonly C = 2 * Math.PI * 40;

  protected readonly arcs = computed(() => {
    const segs = this.segments();
    const total = segs.reduce((s, x) => s + x.value, 0) || 1;
    let acc = 0;
    return segs.map(s => {
      const len = (s.value / total) * this.C;
      const arc = { label: s.label, color: s.color, dash: `${len} ${this.C - len}`, offset: -acc };
      acc += len;
      return arc;
    });
  });
}
