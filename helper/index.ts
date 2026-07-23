import { teamFlags } from '../constants/index';
export const getTeamFlag = (code: string) => {
  return `https://flagcdn.com/${teamFlags[code] ?? 'fr'}.svg`;
};
