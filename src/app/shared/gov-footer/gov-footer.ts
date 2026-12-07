import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-gov-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer>
      <p>
        Contents on this website are owned, updated and managed by the Panchayats and State Panchayati Raj
        Department as a part of e-Panchayat MMP of Ministry of Panchayati Raj (MoPR),. Site is technically
        designed, hosted and maintained by National Informatics Centre (NIC)
      </p>
      <span class="nic" role="img" aria-label="National Informatics Centre (placeholder badge)">
        <b>NIC</b><small>National Informatics Centre</small>
      </span>
    </footer>`,
  styles: `
    footer {
      display: flex; align-items: center; justify-content: space-between; gap: 24px;
      padding: 8px clamp(16px, 2.5vw, 50px); min-height: 47px;
      background: rgba(4, 34, 46, .75); border-top: 1px solid rgba(255, 255, 255, .15);
      font-size: 10px;
    }
    p { margin: 0; max-width: 1730px; }
    .nic { display: inline-flex; align-items: center; gap: 4px; padding: 3px 7px; border-radius: 3px; background: #1d5fa8; flex: none;
      b { font-size: 12px; } small { font-size: 6px; max-width: 54px; line-height: 1.1; } }`,
})
export class GovFooter {}
