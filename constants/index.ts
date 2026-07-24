// constants/index.ts

import { DropdownOption } from "../components/ui/DropdownBtn";

export const teamFlags: Record<string, string> = {
  // Europe
  FRA: 'fr', // France
  ENG: 'gb-eng', // England
  ESP: 'es', // Spain
  GER: 'de', // Germany
  POR: 'pt', // Portugal
  ITA: 'it', // Italy
  NED: 'nl', // Netherlands
  BEL: 'be', // Belgium
  CRO: 'hr', // Croatia
  DEN: 'dk', // Denmark
  SUI: 'ch', // Switzerland
  AUT: 'at', // Austria
  NOR: 'no', // Norway
  SWE: 'se', // Sweden
  TUR: 'tr', // Turkey

  // South America
  BRA: 'br', // Brazil
  ARG: 'ar', // Argentina
  URU: 'uy', // Uruguay
  COL: 'co', // Colombia
  ECU: 'ec', // Ecuador

  // North America
  USA: 'us', // United States
  MEX: 'mx', // Mexico
  CAN: 'ca', // Canada

  // Asia
  JPN: 'jp', // Japan
  KOR: 'kr', // South Korea

  // Africa
  MAR: 'ma', // Morocco
  SEN: 'sn', // Senegal
  NGA: 'ng', // Nigeria
  EGY: 'eg', // Egypt

  // Middle East
  KSA: 'sa', // Saudi Arabia
};

export const groups: DropdownOption[] = [
  { value: 'A', label: 'Group A' },
  { value: 'B', label: 'Group B' },
  { value: 'C', label: 'Group C' },
  { value: 'D', label: 'Group D' },
  { value: 'E', label: 'Group E' },
  { value: 'F', label: 'Group F' },
  { value: 'G', label: 'Group G' },
  { value: 'H', label: 'Group H' },
];

export const standings = [
  {
    rank: 1,
    team: 'Argentina',
    flagCode: 'ar',
    wins: 8,
    draws: 1,
    losses: 1,
    points: 25,
  },
  {
    rank: 2,
    team: 'France',
    flagCode: 'fr',
    wins: 7,
    draws: 2,
    losses: 1,
    points: 23,
  },
  {
    rank: 3,
    team: 'Brazil',
    flagCode: 'br',
    wins: 6,
    draws: 2,
    losses: 2,
    points: 20,
  },
  {
    rank: 4,
    team: 'Italy',
    flagCode: 'it',
    wins: 6,
    draws: 1,
    losses: 3,
    points: 19,
  },
  {
    rank: 5,
    team: 'Poland',
    flagCode: 'pl',
    wins: 5,
    draws: 3,
    losses: 2,
    points: 18,
  },
  {
    rank: 6,
    team: 'USA',
    flagCode: 'us',
    wins: 5,
    draws: 2,
    losses: 3,
    points: 17,
  },
  {
    rank: 7,
    team: 'Japan',
    flagCode: 'jp',
    wins: 4,
    draws: 3,
    losses: 3,
    points: 15,
  },
  {
    rank: 8,
    team: 'Germany',
    flagCode: 'de',
    wins: 4,
    draws: 2,
    losses: 4,
    points: 14,
  },
  {
    rank: 9,
    team: 'Canada',
    flagCode: 'ca',
    wins: 3,
    draws: 3,
    losses: 4,
    points: 12,
  },
  {
    rank: 10,
    team: 'Serbia',
    flagCode: 'rs',
    wins: 3,
    draws: 2,
    losses: 5,
    points: 11,
  },
];