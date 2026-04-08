/* ─── Neutral palette for discovered account categories ─── */
export const catPalette = {
  banks:     { bg: '#FAFAFA', border: '#D4D4D8', color: '#27272A', label: 'Bank Accounts' },
  deposits:  { bg: '#FAFAFA', border: '#D4D4D8', color: '#27272A', label: 'Deposits' },
  stocks:    { bg: '#FAFAFA', border: '#D4D4D8', color: '#27272A', label: 'Stocks and Demat' },
  mf:        { bg: '#FAFAFA', border: '#D4D4D8', color: '#27272A', label: 'Mutual Funds' },
  insurance: { bg: '#FAFAFA', border: '#D4D4D8', color: '#27272A', label: 'Insurance' },
  pension:   { bg: '#FAFAFA', border: '#D4D4D8', color: '#27272A', label: 'Pension and NPS' },
  tax:       { bg: '#FAFAFA', border: '#D4D4D8', color: '#27272A', label: 'Tax (GST)' },
}

/* Simulated discovered accounts (what AA auto-discovers from phone number) */
export const simulateDiscovery = () => [
  { id: 'hdfc-sav', fip: 'HDFC Bank', type: 'Savings A/c', acNum: '••4521', cat: 'banks' },
  { id: 'hdfc-fd', fip: 'HDFC Bank', type: 'Fixed Deposit', acNum: '••7832', cat: 'deposits' },
  { id: 'sbi-sav', fip: 'SBI', type: 'Savings A/c', acNum: '••1190', cat: 'banks' },
  { id: 'icici-sal', fip: 'ICICI Bank', type: 'Salary A/c', acNum: '••6678', cat: 'banks' },
  { id: 'kotak-rd', fip: 'Kotak Mahindra', type: 'Recurring Deposit', acNum: '••0045', cat: 'deposits' },
  { id: 'cdsl-dmat', fip: 'CDSL', type: 'Demat Account', acNum: '••9012', cat: 'stocks' },
  { id: 'cams-mf', fip: 'CAMS', type: 'MF Folios (4)', acNum: '••3344', cat: 'mf' },
  { id: 'kfin-mf', fip: 'KFintech', type: 'MF Folios (2)', acNum: '••5566', cat: 'mf' },
  { id: 'lic-pol', fip: 'LIC', type: 'Endowment Policy', acNum: '••7788', cat: 'insurance' },
  { id: 'hdfc-term', fip: 'HDFC Life', type: 'Term Insurance', acNum: '••2233', cat: 'insurance' },
  { id: 'nps-cra', fip: 'Protean NPS CRA', type: 'NPS Tier-I', acNum: '••4455', cat: 'pension' },
  { id: 'gstn', fip: 'GSTN', type: 'GST Returns', acNum: '••8899', cat: 'tax' },
]
