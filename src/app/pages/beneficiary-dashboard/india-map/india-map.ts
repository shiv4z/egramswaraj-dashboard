import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { AssetBucket, StateTile } from '../../../core/models';
import { IndianNumberPipe } from '../../../shared/pipes/indian-number.pipe';

/**
 * Interactive tile-grid map of India, coloured by asset-count bucket.
 * Stand-in for the illustrated map in Figma — swap the grid for the exported SVG paths when available
 * (keep the same `selected` / `select` contract).
 */
@Component({
  selector: 'app-india-map',
  imports: [IndianNumberPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './india-map.html',
  styleUrl: './india-map.scss',
})
export class IndiaMap {
  readonly tiles = input.required<StateTile[]>();
  readonly buckets = input.required<AssetBucket[]>();
  readonly selected = input<string | null>(null);
  readonly select = output<string>();

  protected readonly cols = computed(() => Math.max(...this.tiles().map(t => t.col)) + 1);
  protected readonly rows = computed(() => Math.max(...this.tiles().map(t => t.row)) + 1);

  protected readonly view = computed(() =>
    this.tiles().map(t => {
      const idx = this.buckets().findIndex(b => t.assets >= b.min && t.assets < b.max);
      const i = idx < 0 ? 0 : idx;
      return { ...t, color: this.buckets()[i].color, light: i !== 3 };
    }));
}
