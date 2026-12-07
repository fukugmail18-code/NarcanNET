// US drug overdose deaths, all intents (ICD-10 X40–X44, X60–X64, X85, Y10–Y14), as published by CDC NCHS.
// 1999–2002: NCHS Data Brief 428 tables. 2003–2023: NCHS Data Brief 522 (final counts).
// 2024–2025: NCHS press release of 13 May 2026 (provisional estimates, subject to change).
// Re-check every figure against CDC before launch.

export const SOURCES = [
  { label: 'CDC NCHS Data Brief 428: Drug Overdose Deaths in the United States, 1999–2020 (data tables)', url: 'https://www.cdc.gov/nchs/data/databriefs/db428-tables.pdf' },
  { label: 'CDC NCHS Data Brief 522: Drug Overdose Deaths in the United States, 2003–2023', url: 'https://www.cdc.gov/nchs/products/databriefs/db522.htm' },
  { label: 'CDC NCHS, 13 May 2026: U.S. Overdose Deaths Decrease for Third Consecutive Year in 2025', url: 'https://www.cdc.gov/nchs/pressroom/releases/20260513.html' },
  { label: 'CDC NCHS: Drug Overdose Deaths Involving Xylazine', url: 'https://www.cdc.gov/nchs/data/vsrr/vsrr030.pdf' },
];

const COUNTS = [
  16849, 17415, 19394, 23518,                                   // 1999–2002
  25785, 27424, 29813, 34425, 36010, 36450, 37004, 38329,       // 2003–2010
  41340, 41502, 43982, 47055, 52404, 63632, 70237, 67367,       // 2011–2018
  70630, 91799, 106699, 107941, 105007,                         // 2019–2023
  81313, 69973,                                                 // 2024–2025, provisional
];

export const DEATHS = COUNTS.map((deaths, i) => ({ year: 1999 + i, deaths, provisional: 1999 + i >= 2024 }));

export const totalDeaths = () => COUNTS.reduce((sum, n) => sum + n, 0);
