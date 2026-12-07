import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Stylised stand-in for the National Emblem.
 * TODO: swap for the official asset exported from Figma (node "National-Emblem-01").
 */
@Component({
  selector: 'app-emblem',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg [attr.height]="height()" viewBox="0 0 20 32" fill="currentColor" aria-hidden="true">
      <circle cx="10" cy="5" r="3.5" />
      <rect x="3" y="9.5" width="14" height="2" rx="1" />
      <path d="M4 13h12l-1 6H5z" />
      <rect x="2" y="21" width="16" height="2" rx="1" />
      <rect x="4" y="24" width="12" height="1.5" rx=".75" />
      <rect x="6" y="27" width="8" height="1.5" rx=".75" />
    </svg>`,
  styles: `:host { display: inline-flex; line-height: 0; color: #fff; }`,
})
export class Emblem {
  readonly height = input(32);
}
