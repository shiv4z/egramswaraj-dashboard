import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TrendSeries } from '../../core/models';

@Component({
  selector: 'app-trend-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './trend-chart.html',
  styleUrl: './trend-chart.scss',
})
export class TrendChart {
  readonly labels = input.required<string[]>();
  readonly series = input.required<TrendSeries[]>();
  readonly yMax = input(16);
  readonly yStep = input(2);
  readonly yFormat = input((v: number) => `₹ ${v} L`);

  protected readonly W = 620;
  protected readonly H = 250;
  private readonly pad = { l: 52, r: 14, t: 12, b: 30 };

  protected readonly ticks = computed(() => {
    const out: { y: number; label: string }[] = [];
    for (let v = 0; v <= this.yMax(); v += this.yStep()) out.push({ y: this.y(v), label: this.yFormat()(v) });
    return out;
  });

  protected readonly xLabels = computed(() => this.labels().map((l, i) => ({ x: this.x(i), l })));

  protected readonly lines = computed(() =>
    this.series().map(s => {
      const pts = s.values.map((v, i) => ({ x: this.x(i), y: this.y(v) }));
      const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
      const base = this.y(0);
      const area = `${d} L${pts[pts.length - 1].x.toFixed(1)} ${base} L${pts[0].x.toFixed(1)} ${base} Z`;
      return { ...s, pts, d, areaPath: area };
    }));

  private x(i: number): number {
    const n = Math.max(1, this.labels().length - 1);
    return this.pad.l + (i / n) * (this.W - this.pad.l - this.pad.r);
  }
  private y(v: number): number {
    return this.H - this.pad.b - (v / this.yMax()) * (this.H - this.pad.t - this.pad.b);
  }
  protected readonly left = this.pad.l;
  protected readonly right = this.W - this.pad.r;
}
