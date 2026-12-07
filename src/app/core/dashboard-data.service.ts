import { Injectable } from '@angular/core';
import {
  AssetBucket, Option, PanchayatDashboardData, SchemeRow, StateTile,
} from './models';

/**
 * Mock data layer. Every value mirrors the Figma "Section 2" frames so the UI can be
 * reviewed against the design. Replace the bodies with HttpClient calls when the API is ready.
 */
@Injectable({ providedIn: 'root' })
export class DashboardDataService {
  /* ───────────── Panchayat dashboard ───────────── */
  readonly years: Option[] = [
    { value: '2025-2026', label: '2025 - 2026' },
    { value: '2024-2025', label: '2024 - 2025' },
    { value: '2023-2024', label: '2023 - 2024' },
  ];
  readonly states: Option[] = [
    { value: 'MP', label: 'Madhya Pradesh' },
    { value: 'UP', label: 'Uttar Pradesh' },
    { value: 'RJ', label: 'Rajasthan' },
    { value: 'GJ', label: 'Gujarat' },
  ];

  private readonly districts: Record<string, Option[]> = {
    MP: [
      { value: 'bhopal', label: 'Bhopal' },
      { value: 'indore', label: 'Indore' },
      { value: 'gwalior', label: 'Gwalior' },
      { value: 'jabalpur', label: 'Jabalpur' },
    ],
  };
  private readonly blocks: Record<string, Option[]> = {
    bhopal: [{ value: 'berasia', label: 'Berasia' }, { value: 'phanda', label: 'Phanda' }],
    indore: [{ value: 'mhow', label: 'Mhow' }, { value: 'depalpur', label: 'Depalpur' }],
    gwalior: [{ value: 'dabra', label: 'Dabra' }, { value: 'bhitarwar', label: 'Bhitarwar' }],
    jabalpur: [{ value: 'patan', label: 'Patan' }, { value: 'shahpura', label: 'Shahpura' }],
  };
  private readonly gramPanchayats: Record<string, Option[]> = {
    berasia: [{ value: 'amarpur', label: 'Amarpur' }, { value: 'barkhedi', label: 'Barkhedi' }],
    phanda: [{ value: 'kalkheda', label: 'Kalkheda' }],
    mhow: [{ value: 'harsola', label: 'Harsola' }],
    depalpur: [{ value: 'gautampura', label: 'Gautampura' }],
    dabra: [{ value: 'sirsa', label: 'Sirsa' }],
    bhitarwar: [{ value: 'tekanpur', label: 'Tekanpur' }],
    patan: [{ value: 'kundam', label: 'Kundam' }],
    shahpura: [{ value: 'bichhiya', label: 'Bichhiya' }],
  };

  districtsOf(state: string): Option[] { return this.districts[state] ?? []; }
  blocksOf(district: string): Option[] { return this.blocks[district] ?? []; }
  gramPanchayatsOf(block: string): Option[] { return this.gramPanchayats[block] ?? []; }

  getPanchayatDashboard(): PanchayatDashboardData {
    return {
      profile: {
        sarpanches: 801,
        sarpanchActivePct: 100,
        bhawansTotal: 22,
        bhawansUploaded: 22,
        erTotalLabel: '4 Cr.',
        erSegments: [
          { label: 'Male', value: 2, display: '2 Cr.', color: '#1a73d9' },
          { label: 'Female', value: 1.2, display: '1.2Cr.', color: '#d65be0' },
          { label: 'Others', value: 0.8, display: '0.8Cr.', color: '#475569' },
        ],
        facilities: [
          { label: 'Population', display: '5 Cr.', fillPct: 100, color: '#d93025' },
          { label: 'Hospitals', display: '0.4 Cr.', fillPct: 34, color: '#12a672' },
          { label: 'Schools', display: '2 Cr.', fillPct: 56, color: '#2f8fe6' },
        ],
      },
      funds: {
        headlineReceipt: '₹ 15.38',
        headlineExpenditure: '₹ 62.45',
        stats: [
          { label: 'Total Expenditure', value: '₹ 62.45', unit: 'Crore', tag: 'Available', tone: 'blue', icon: 'rupee' },
          { label: 'Total Available Fund', value: '₹ 10.40', unit: 'Lakhs', tag: 'Available', tone: 'purple', icon: 'rupee' },
          { label: 'Opening Balance', value: '₹ 16.09', unit: 'Crores', tag: 'Finance', tone: 'green', icon: 'wallet' },
          { label: 'Fund Receipt', value: '₹ 15.38', unit: 'Lakhs', tag: 'Finance', tone: 'red', icon: 'rupee' },
        ],
        months: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
        series: [
          { name: 'Fund Receipts (₹ Lakhs)', color: '#059669', area: true,
            values: [1.4, 3, 5, 7, 9, 12.3, 15.3, 15.3, 15.3, 15.3, 15.3, 15.3] },
          { name: 'Total Expenditure (₹ Lakhs)', color: '#2563eb', dashed: true,
            values: [0.5, 0.9, 1.8, 2.7, 3.5, 4.9, 6.3, 6.3, 6.3, 6.3, 6.3, 6.3] },
        ],
        source: 'Amarpur GP Cashflow',
      },
      activity: {
        tiles: [
          { label: 'Total Approved Activities', value: '1,22,134', share: '', icon: 'file', color: '#334155', bg: '#f1f5ff', trend: '+8.7%' },
          { label: 'Asset', value: '1,00,000', share: '62.9%', icon: 'archive', color: '#047857', bg: '#effcf6' },
          { label: 'Community Service', value: '22,000', share: '16.9%', icon: 'users', color: '#dc2626', bg: '#fffbeb' },
          { label: 'Training', value: '100', share: '12.1%', icon: 'graduation', color: '#9333ea', bg: '#faf5ff' },
          { label: 'Beneficiaries', value: '34', share: '8.1%', icon: 'users', color: '#0f9488', bg: '#f0fdfa' },
          { label: 'Operational', value: '2', share: '8.1%', icon: 'settings', color: '#1e3a8a', bg: '#f8fafc' },
        ],
        totalApproved: '1,22,134',
        approvedBreakdown: [
          { label: 'No Cost/Low Cost Activities', value: 0, color: '#86efac' },
          { label: 'Panchayat Funded Activities', value: 13, color: '#2563eb' },
        ],
        totalAssets: 78,
        assetSplit: [
          { label: 'Fresh / New', value: 27, color: '#10b981', bg: '#ecfdf5' },
          { label: 'Upgradation', value: 16, color: '#0284c7', bg: '#eff6ff' },
          { label: 'Maintenance', value: 20, color: '#dc2626', bg: '#fef2f2' },
          { label: 'Operational', value: 15, color: '#a855f7', bg: '#faf5ff' },
        ],
      },
      sanction: {
        technical: { value: 98, share: '62.9%' },
        administrative: { value: 87, share: '16.9%' },
        progress: {
          assets: [
            { label: 'Fresh / New', value: 27, color: '#10b981' },
            { label: 'Maintenance', value: 20, color: '#dc2626' },
            { label: 'Upgradation', value: 16, color: '#0ea5e9' },
            { label: 'Operational', value: 15, color: '#8b5cf6' },
          ],
          nonAssets: [
            { label: 'Fresh / New', value: 12, color: '#10b981' },
            { label: 'Maintenance', value: 9, color: '#dc2626' },
            { label: 'Upgradation', value: 7, color: '#0ea5e9' },
            { label: 'Operational', value: 5, color: '#8b5cf6' },
          ],
        },
        infrastructure: {
          approvedAssets: 42, initiated: 28, completed: 14,
          assetCategory: 70, fresh: 28, maintenance: 24, upgradation: 18,
        },
      },
    };
  }

  /* ───────────── Beneficiary dashboard ───────────── */
  readonly ministries: Option[] = [
    { value: 'all', label: 'All Ministry' },
    { value: 'morD', label: 'Ministry of Rural Development' },
    { value: 'jal', label: 'Ministry of Jal Shakti' },
    { value: 'agri', label: 'Ministry of Agriculture & Farmers Welfare' },
    { value: 'mopr', label: 'Ministry of Panchayati Raj' },
  ];

  schemeOptionsFor(ministry: string): Option[] {
    const all: Option = { value: 'all', label: 'All Scheme' };
    const map: Record<string, string[]> = {
      morD: ['PMAY-G', 'MGNREGS', 'DAY-NRLM', 'PMGSY'],
      jal: ['Jal Jeevan Mission'],
      agri: ['PM-KISAN', 'PMKSY'],
      mopr: ['RGSA', 'SVAMITVA'],
    };
    return [all, ...(map[ministry] ?? []).map(s => ({ value: s, label: s }))];
  }

  readonly assetBuckets: AssetBucket[] = [
    { label: '0–25k', color: '#fde27a', min: 0, max: 25_000 },
    { label: '25k–1L', color: '#6ec6f5', min: 25_000, max: 100_000 },
    { label: '1–2L', color: '#7edba0', min: 100_000, max: 200_000 },
    { label: '2–3.5L', color: '#2b74d8', min: 200_000, max: 350_000 },
    { label: 'Above 3.5L', color: '#ffa860', min: 350_000, max: Infinity },
  ];

  readonly nationalSummary = {
    assets: 4_652_200,
    expenditureLakh: 239_535,
    gramPanchayats: 274_560,
    elected: 2_940_347,
  };

  /** Tile-grid cartogram positions (col,row) + mock totals. */
  readonly stateTiles: StateTile[] = ([
    ['LA', 'Ladakh', 3, 0, 5000], ['JK', 'Jammu & Kashmir', 2, 1, 45000], ['HP', 'Himachal Pradesh', 3, 1, 55000],
    ['PB', 'Punjab', 2, 2, 80000], ['HR', 'Haryana', 3, 2, 90000], ['UK', 'Uttarakhand', 4, 2, 60000],
    ['SK', 'Sikkim', 6, 2, 9000], ['AR', 'Arunachal Pradesh', 7, 2, 22000],
    ['RJ', 'Rajasthan', 2, 3, 380000], ['DL', 'Delhi', 3, 3, 3000], ['UP', 'Uttar Pradesh', 4, 3, 520000],
    ['BR', 'Bihar', 5, 3, 290000], ['AS', 'Assam', 7, 3, 130000], ['NL', 'Nagaland', 8, 3, 14000],
    ['GJ', 'Gujarat', 2, 4, 240000], ['MP', 'Madhya Pradesh', 3, 4, 360000], ['CG', 'Chhattisgarh', 4, 4, 150000],
    ['JH', 'Jharkhand', 5, 4, 140000], ['WB', 'West Bengal', 6, 4, 330000], ['ML', 'Meghalaya', 7, 4, 19000],
    ['MN', 'Manipur', 8, 4, 18000], ['MH', 'Maharashtra', 3, 5, 410000], ['TS', 'Telangana', 4, 5, 190000],
    ['OD', 'Odisha', 5, 5, 230000], ['TR', 'Tripura', 7, 5, 25000], ['MZ', 'Mizoram', 8, 5, 12000],
    ['GA', 'Goa', 3, 6, 6000], ['KA', 'Karnataka', 4, 6, 270000], ['AP', 'Andhra Pradesh', 5, 6, 260000],
    ['LD', 'Lakshadweep', 2, 7, 800], ['KL', 'Kerala', 4, 7, 70000], ['TN', 'Tamil Nadu', 5, 7, 310000],
    ['PY', 'Puducherry', 6, 7, 3500], ['AN', 'Andaman & Nicobar', 8, 7, 4000],
  ] as [string, string, number, number, number][]).map(([code, name, col, row, assets]) => ({
    code, name, col, row, assets,
    expenditureLakh: Math.round(assets * 0.0515),
    gramPanchayats: Math.max(1, Math.round((assets / 4_652_200) * 274_560)),
    elected: Math.max(1, Math.round((assets / 4_652_200) * 2_940_347)),
  }));

  readonly schemes: SchemeRow[] = ([
    ['PMAY-G', 435065], ['MGNREGS', 418676], ['Jal Jeevan Mission', 402287], ['Swachh Bharat Mission (Gramin)', 385897],
    ['PM-KISAN', 371120], ['DAY-NRLM', 352304], ['PMGSY', 331876], ['NSAP', 318450], ['Samagra Shiksha', 301222],
    ['Saksham Anganwadi & Poshan 2.0', 288410], ['PM POSHAN', 274932], ['National Health Mission', 262118],
    ['PMKSY', 248700], ['RGSA', 231405], ['SVAMITVA', 219033], ['DDU-GKY', 204561], ['PM Ujjwala Yojana', 191870],
    ['Saubhagya', 178420], ['PMMSY', 163309], ['PM Jan Dhan Yojana', 152664], ['15th Finance Commission Grants', 141278],
    ['MPLADS', 128990],
  ] as [string, number][]).map(([name, beneficiaries], i) => ({
    name, beneficiaries,
    color: ['#b9a6ec', '#93d9b9', '#9fcbea'][i % 3],
  }));

  bucketFor(assets: number): AssetBucket {
    return this.assetBuckets.find(b => assets >= b.min && assets < b.max) ?? this.assetBuckets[0];
  }
}
