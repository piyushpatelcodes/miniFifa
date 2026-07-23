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