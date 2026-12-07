export interface Option { value: string; label: string; }

export interface PanchayatFilters {
  year: string;
  state: string;
  district: string;
  block: string;
  gramPanchayat: string;
  bodyName: string;
  scheme: 'CFC' | 'ALL';
}

export interface LegendItem { label: string; value: string; color: string; }
export interface FacilityBar { label: string; display: string; fillPct: number; color: string; }

export interface ProfileDetails {
  sarpanches: number;
  sarpanchActivePct: number;
  bhawansTotal: number;
  bhawansUploaded: number;
  erTotalLabel: string;
  erSegments: { label: string; value: number; display: string; color: string }[];
  facilities: FacilityBar[];
}

export interface FundStat { label: string; value: string; unit: string; tag: string; tone: 'blue' | 'purple' | 'green' | 'red'; icon: string; }
export interface TrendSeries { name: string; values: number[]; color: string; dashed?: boolean; area?: boolean; }

export interface FundReceipts {
  headlineReceipt: string;
  headlineExpenditure: string;
  stats: FundStat[];
  months: string[];
  series: TrendSeries[];
  source: string;
}

export interface ActivityTile { label: string; value: string; share: string; icon: string; color: string; bg: string; trend?: string; }
export interface ActivityOverview {
  tiles: ActivityTile[];
  totalApproved: string;
  approvedBreakdown: { label: string; value: number; color: string }[];
  totalAssets: number;
  assetSplit: { label: string; value: number; color: string; bg: string }[];
}

export interface ProgressRow { label: string; value: number; color: string; }
export interface SanctionData {
  technical: { value: number; share: string };
  administrative: { value: number; share: string };
  progress: { assets: ProgressRow[]; nonAssets: ProgressRow[] };
  infrastructure: {
    approvedAssets: number; initiated: number; completed: number;
    assetCategory: number; fresh: number; maintenance: number; upgradation: number;
  };
}

export interface PanchayatDashboardData {
  profile: ProfileDetails;
  funds: FundReceipts;
  activity: ActivityOverview;
  sanction: SanctionData;
}

export interface StateTile {
  code: string; name: string; col: number; row: number;
  assets: number; expenditureLakh: number; gramPanchayats: number; elected: number;
}
export interface SchemeRow { name: string; beneficiaries: number; color: string; }
export interface AssetBucket { label: string; color: string; min: number; max: number; }
