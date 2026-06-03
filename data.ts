export type Platform = 'Disney+' | 'TyC Sports' | 'TV Pública' | 'Flow' | 'DirecTV GO' | 'Claro Video' | 'Peacock';

export type MatchStatus = 'scheduled' | 'live' | 'finished';

export interface Team {
  code: string;
  name: string;
  flag: string;
  group: string;
  elo: number;
  fifaRanking: number;
  attackStrength: number;
  defenseStrength: number;
  recentForm: number; // 0-1
}

export interface Match {
  id: number;
  group?: string;
  phase: string;
  homeTeam: string;
  awayTeam: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  homeScore?: number;
  awayScore?: number;
  status: MatchStatus;
  platforms: Platform[];
}

export const TEAMS: Record<string, Team> = {
  // Group A
  'USA': { code: 'USA', name: 'Estados Unidos', flag: '🇺🇸', group: 'A', elo: 1720, fifaRanking: 11, attackStrength: 1.25, defenseStrength: 0.85, recentForm: 0.72 },
  'MEX': { code: 'MEX', name: 'México', flag: '🇲🇽', group: 'A', elo: 1680, fifaRanking: 15, attackStrength: 1.15, defenseStrength: 0.90, recentForm: 0.65 },
  'CAN': { code: 'CAN', name: 'Canadá', flag: '🇨🇦', group: 'A', elo: 1620, fifaRanking: 47, attackStrength: 1.05, defenseStrength: 0.95, recentForm: 0.70 },
  'SER': { code: 'SER', name: 'Serbia', flag: '🇷🇸', group: 'A', elo: 1700, fifaRanking: 22, attackStrength: 1.30, defenseStrength: 0.88, recentForm: 0.60 },
  // Group B
  'ARG': { code: 'ARG', name: 'Argentina', flag: '🇦🇷', group: 'B', elo: 2020, fifaRanking: 1, attackStrength: 1.75, defenseStrength: 0.65, recentForm: 0.85 },
  'MAR': { code: 'MAR', name: 'Marruecos', flag: '🇲🇦', group: 'B', elo: 1780, fifaRanking: 12, attackStrength: 1.20, defenseStrength: 0.75, recentForm: 0.78 },
  'UKR': { code: 'UKR', name: 'Ucrania', flag: '🇺🇦', group: 'B', elo: 1650, fifaRanking: 20, attackStrength: 1.10, defenseStrength: 0.92, recentForm: 0.55 },
  'NZL': { code: 'NZL', name: 'Nueva Zelanda', flag: '🇳🇿', group: 'B', elo: 1420, fifaRanking: 100, attackStrength: 0.80, defenseStrength: 1.10, recentForm: 0.50 },
  // Group C
  'ESP': { code: 'ESP', name: 'España', flag: '🇪🇸', group: 'C', elo: 1950, fifaRanking: 3, attackStrength: 1.60, defenseStrength: 0.70, recentForm: 0.88 },
  'BRA': { code: 'BRA', name: 'Brasil', flag: '🇧🇷', group: 'C', elo: 1990, fifaRanking: 4, attackStrength: 1.65, defenseStrength: 0.68, recentForm: 0.82 },
  'JPN': { code: 'JPN', name: 'Japón', flag: '🇯🇵', group: 'C', elo: 1780, fifaRanking: 14, attackStrength: 1.25, defenseStrength: 0.82, recentForm: 0.75 },
  'NGA': { code: 'NGA', name: 'Nigeria', flag: '🇳🇬', group: 'C', elo: 1590, fifaRanking: 35, attackStrength: 1.05, defenseStrength: 0.95, recentForm: 0.58 },
  // Group D
  'FRA': { code: 'FRA', name: 'Francia', flag: '🇫🇷', group: 'D', elo: 1980, fifaRanking: 2, attackStrength: 1.70, defenseStrength: 0.68, recentForm: 0.80 },
  'ENG': { code: 'ENG', name: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', group: 'D', elo: 1840, fifaRanking: 5, attackStrength: 1.45, defenseStrength: 0.78, recentForm: 0.75 },
  'AUS': { code: 'AUS', name: 'Australia', flag: '🇦🇺', group: 'D', elo: 1590, fifaRanking: 23, attackStrength: 1.00, defenseStrength: 0.98, recentForm: 0.62 },
  'COL': { code: 'COL', name: 'Colombia', flag: '🇨🇴', group: 'D', elo: 1730, fifaRanking: 18, attackStrength: 1.30, defenseStrength: 0.85, recentForm: 0.72 },
  // Group E
  'GER': { code: 'GER', name: 'Alemania', flag: '🇩🇪', group: 'E', elo: 1890, fifaRanking: 6, attackStrength: 1.50, defenseStrength: 0.72, recentForm: 0.78 },
  'POR': { code: 'POR', name: 'Portugal', flag: '🇵🇹', group: 'E', elo: 1860, fifaRanking: 7, attackStrength: 1.55, defenseStrength: 0.74, recentForm: 0.80 },
  'MEX2': { code: 'CMR', name: 'Camerún', flag: '🇨🇲', group: 'E', elo: 1540, fifaRanking: 42, attackStrength: 0.95, defenseStrength: 1.02, recentForm: 0.55 },
  'URU': { code: 'URU', name: 'Uruguay', flag: '🇺🇾', group: 'E', elo: 1790, fifaRanking: 16, attackStrength: 1.30, defenseStrength: 0.82, recentForm: 0.70 },
  // Group F
  'NED': { code: 'NED', name: 'Países Bajos', flag: '🇳🇱', group: 'F', elo: 1850, fifaRanking: 8, attackStrength: 1.45, defenseStrength: 0.76, recentForm: 0.77 },
  'BEL': { code: 'BEL', name: 'Bélgica', flag: '🇧🇪', group: 'F', elo: 1810, fifaRanking: 10, attackStrength: 1.40, defenseStrength: 0.78, recentForm: 0.72 },
  'EGY': { code: 'EGY', name: 'Egipto', flag: '🇪🇬', group: 'F', elo: 1580, fifaRanking: 36, attackStrength: 0.90, defenseStrength: 1.00, recentForm: 0.60 },
  'CIV': { code: 'CIV', name: 'Costa de Marfil', flag: '🇨🇮', group: 'F', elo: 1600, fifaRanking: 48, attackStrength: 1.00, defenseStrength: 0.98, recentForm: 0.58 },
  // Group G
  'ITA': { code: 'ITA', name: 'Italia', flag: '🇮🇹', group: 'G', elo: 1840, fifaRanking: 9, attackStrength: 1.35, defenseStrength: 0.75, recentForm: 0.73 },
  'KOR': { code: 'KOR', name: 'Corea del Sur', flag: '🇰🇷', group: 'G', elo: 1720, fifaRanking: 24, attackStrength: 1.20, defenseStrength: 0.85, recentForm: 0.68 },
  'SAU': { code: 'SAU', name: 'Arabia Saudita', flag: '🇸🇦', group: 'G', elo: 1530, fifaRanking: 55, attackStrength: 0.88, defenseStrength: 1.05, recentForm: 0.52 },
  'PAN': { code: 'PAN', name: 'Panamá', flag: '🇵🇦', group: 'G', elo: 1460, fifaRanking: 70, attackStrength: 0.78, defenseStrength: 1.08, recentForm: 0.50 },
  // Group H
  'PRT2': { code: 'CRO', name: 'Croacia', flag: '🇭🇷', group: 'H', elo: 1800, fifaRanking: 13, attackStrength: 1.35, defenseStrength: 0.78, recentForm: 0.72 },
  'SEN': { code: 'SEN', name: 'Senegal', flag: '🇸🇳', group: 'H', elo: 1720, fifaRanking: 19, attackStrength: 1.22, defenseStrength: 0.85, recentForm: 0.70 },
  'DEN': { code: 'DEN', name: 'Dinamarca', flag: '🇩🇰', group: 'H', elo: 1760, fifaRanking: 17, attackStrength: 1.28, defenseStrength: 0.80, recentForm: 0.65 },
  'TUN': { code: 'TUN', name: 'Túnez', flag: '🇹🇳', group: 'H', elo: 1480, fifaRanking: 78, attackStrength: 0.82, defenseStrength: 1.06, recentForm: 0.48 },
  // Group I
  'SUI': { code: 'SUI', name: 'Suiza', flag: '🇨🇭', group: 'I', elo: 1780, fifaRanking: 21, attackStrength: 1.25, defenseStrength: 0.83, recentForm: 0.72 },
  'AUT': { code: 'AUT', name: 'Austria', flag: '🇦🇹', group: 'I', elo: 1680, fifaRanking: 25, attackStrength: 1.15, defenseStrength: 0.88, recentForm: 0.65 },
  'VEN': { code: 'VEN', name: 'Venezuela', flag: '🇻🇪', group: 'I', elo: 1540, fifaRanking: 52, attackStrength: 0.92, defenseStrength: 1.00, recentForm: 0.58 },
  'CHN': { code: 'CHN', name: 'China', flag: '🇨🇳', group: 'I', elo: 1430, fifaRanking: 85, attackStrength: 0.75, defenseStrength: 1.10, recentForm: 0.45 },
  // Group J
  'ECU': { code: 'ECU', name: 'Ecuador', flag: '🇪🇨', group: 'J', elo: 1650, fifaRanking: 38, attackStrength: 1.10, defenseStrength: 0.90, recentForm: 0.62 },
  'MEX3': { code: 'IRN', name: 'Irán', flag: '🇮🇷', group: 'J', elo: 1580, fifaRanking: 32, attackStrength: 0.95, defenseStrength: 0.98, recentForm: 0.55 },
  'ALG': { code: 'ALG', name: 'Algeria', flag: '🇩🇿', group: 'J', elo: 1560, fifaRanking: 44, attackStrength: 0.90, defenseStrength: 1.00, recentForm: 0.50 },
  'HUN': { code: 'HUN', name: 'Hungría', flag: '🇭🇺', group: 'J', elo: 1560, fifaRanking: 30, attackStrength: 0.95, defenseStrength: 1.00, recentForm: 0.55 },
  // Group K
  'POL': { code: 'POL', name: 'Polonia', flag: '🇵🇱', group: 'K', elo: 1680, fifaRanking: 26, attackStrength: 1.20, defenseStrength: 0.87, recentForm: 0.65 },
  'MEX4': { code: 'MEX', name: 'México', flag: '🇲🇽', group: 'K', elo: 1680, fifaRanking: 15, attackStrength: 1.15, defenseStrength: 0.90, recentForm: 0.65 },
  'CAT': { code: 'CAT', name: 'Catar', flag: '🇶🇦', group: 'K', elo: 1480, fifaRanking: 68, attackStrength: 0.82, defenseStrength: 1.06, recentForm: 0.48 },
  'NOR': { code: 'NOR', name: 'Noruega', flag: '🇳🇴', group: 'K', elo: 1720, fifaRanking: 28, attackStrength: 1.25, defenseStrength: 0.84, recentForm: 0.70 },
  // Group L  
  'GHA': { code: 'GHA', name: 'Ghana', flag: '🇬🇭', group: 'L', elo: 1560, fifaRanking: 60, attackStrength: 0.95, defenseStrength: 1.00, recentForm: 0.52 },
  'PER': { code: 'PER', name: 'Perú', flag: '🇵🇪', group: 'L', elo: 1600, fifaRanking: 40, attackStrength: 1.00, defenseStrength: 0.97, recentForm: 0.55 },
  'CHI': { code: 'CHI', name: 'Chile', flag: '🇨🇱', group: 'L', elo: 1620, fifaRanking: 33, attackStrength: 1.05, defenseStrength: 0.93, recentForm: 0.58 },
  'GRE': { code: 'GRE', name: 'Grecia', flag: '🇬🇷', group: 'L', elo: 1590, fifaRanking: 45, attackStrength: 0.92, defenseStrength: 1.00, recentForm: 0.55 },
};

export const GROUP_MATCHES: Match[] = [
  // GROUP A
  { id: 1, group: 'A', phase: 'Fase de Grupos', homeTeam: 'USA', awayTeam: 'SER', date: '2026-06-11', time: '21:00', venue: 'MetLife Stadium', city: 'Nueva York', status: 'scheduled', platforms: ['TyC Sports', 'TV Pública'] },
  { id: 2, group: 'A', phase: 'Fase de Grupos', homeTeam: 'MEX', awayTeam: 'CAN', date: '2026-06-11', time: '18:00', venue: 'SoFi Stadium', city: 'Los Ángeles', status: 'scheduled', platforms: ['TyC Sports', 'Flow'] },
  { id: 3, group: 'A', phase: 'Fase de Grupos', homeTeam: 'SER', awayTeam: 'CAN', date: '2026-06-15', time: '18:00', venue: 'Lincoln Financial Field', city: 'Filadelfia', status: 'scheduled', platforms: ['Disney+', 'Flow'] },
  { id: 4, group: 'A', phase: 'Fase de Grupos', homeTeam: 'USA', awayTeam: 'MEX', date: '2026-06-15', time: '21:00', venue: 'Allegiant Stadium', city: 'Las Vegas', status: 'scheduled', platforms: ['TyC Sports', 'TV Pública', 'Disney+'] },
  { id: 5, group: 'A', phase: 'Fase de Grupos', homeTeam: 'CAN', awayTeam: 'USA', date: '2026-06-19', time: '21:00', venue: 'BC Place', city: 'Vancouver', status: 'scheduled', platforms: ['TyC Sports', 'Flow'] },
  { id: 6, group: 'A', phase: 'Fase de Grupos', homeTeam: 'SER', awayTeam: 'MEX', date: '2026-06-19', time: '21:00', venue: 'Estadio Azteca', city: 'Ciudad de México', status: 'scheduled', platforms: ['Disney+', 'DirecTV GO'] },
  // GROUP B
  { id: 7, group: 'B', phase: 'Fase de Grupos', homeTeam: 'ARG', awayTeam: 'NZL', date: '2026-06-12', time: '21:00', venue: 'MetLife Stadium', city: 'Nueva York', status: 'scheduled', platforms: ['TyC Sports', 'TV Pública', 'Disney+'] },
  { id: 8, group: 'B', phase: 'Fase de Grupos', homeTeam: 'MAR', awayTeam: 'UKR', date: '2026-06-12', time: '18:00', venue: 'SoFi Stadium', city: 'Los Ángeles', status: 'scheduled', platforms: ['TyC Sports', 'Flow'] },
  { id: 9, group: 'B', phase: 'Fase de Grupos', homeTeam: 'ARG', awayTeam: 'UKR', date: '2026-06-16', time: '21:00', venue: 'Levi\'s Stadium', city: 'San Francisco', status: 'scheduled', platforms: ['TyC Sports', 'TV Pública', 'Disney+'] },
  { id: 10, group: 'B', phase: 'Fase de Grupos', homeTeam: 'MAR', awayTeam: 'NZL', date: '2026-06-16', time: '18:00', venue: 'Rose Bowl', city: 'Los Ángeles', status: 'scheduled', platforms: ['Disney+', 'Flow'] },
  { id: 11, group: 'B', phase: 'Fase de Grupos', homeTeam: 'ARG', awayTeam: 'MAR', date: '2026-06-20', time: '21:00', venue: 'Hard Rock Stadium', city: 'Miami', status: 'scheduled', platforms: ['TyC Sports', 'TV Pública', 'Disney+'] },
  { id: 12, group: 'B', phase: 'Fase de Grupos', homeTeam: 'UKR', awayTeam: 'NZL', date: '2026-06-20', time: '21:00', venue: 'Gillette Stadium', city: 'Boston', status: 'scheduled', platforms: ['Disney+', 'DirecTV GO'] },
  // GROUP C
  { id: 13, group: 'C', phase: 'Fase de Grupos', homeTeam: 'ESP', awayTeam: 'NGA', date: '2026-06-13', time: '21:00', venue: 'AT&T Stadium', city: 'Dallas', status: 'scheduled', platforms: ['TyC Sports', 'Disney+'] },
  { id: 14, group: 'C', phase: 'Fase de Grupos', homeTeam: 'BRA', awayTeam: 'JPN', date: '2026-06-13', time: '18:00', venue: 'NRG Stadium', city: 'Houston', status: 'scheduled', platforms: ['TV Pública', 'Flow'] },
  { id: 15, group: 'C', phase: 'Fase de Grupos', homeTeam: 'ESP', awayTeam: 'JPN', date: '2026-06-17', time: '21:00', venue: 'Levi\'s Stadium', city: 'San Francisco', status: 'scheduled', platforms: ['Disney+', 'DirecTV GO'] },
  { id: 16, group: 'C', phase: 'Fase de Grupos', homeTeam: 'BRA', awayTeam: 'NGA', date: '2026-06-17', time: '18:00', venue: 'Hard Rock Stadium', city: 'Miami', status: 'scheduled', platforms: ['TV Pública', 'TyC Sports'] },
  { id: 17, group: 'C', phase: 'Fase de Grupos', homeTeam: 'ESP', awayTeam: 'BRA', date: '2026-06-21', time: '21:00', venue: 'MetLife Stadium', city: 'Nueva York', status: 'scheduled', platforms: ['TyC Sports', 'TV Pública', 'Disney+'] },
  { id: 18, group: 'C', phase: 'Fase de Grupos', homeTeam: 'JPN', awayTeam: 'NGA', date: '2026-06-21', time: '21:00', venue: 'Arrowhead Stadium', city: 'Kansas City', status: 'scheduled', platforms: ['Disney+', 'Flow'] },
  // GROUP D
  { id: 19, group: 'D', phase: 'Fase de Grupos', homeTeam: 'FRA', awayTeam: 'AUS', date: '2026-06-14', time: '21:00', venue: 'Camping World Stadium', city: 'Orlando', status: 'scheduled', platforms: ['Disney+', 'DirecTV GO'] },
  { id: 20, group: 'D', phase: 'Fase de Grupos', homeTeam: 'ENG', awayTeam: 'COL', date: '2026-06-14', time: '18:00', venue: 'SoFi Stadium', city: 'Los Ángeles', status: 'scheduled', platforms: ['TyC Sports', 'Disney+'] },
  { id: 21, group: 'D', phase: 'Fase de Grupos', homeTeam: 'FRA', awayTeam: 'COL', date: '2026-06-18', time: '21:00', venue: 'AT&T Stadium', city: 'Dallas', status: 'scheduled', platforms: ['Disney+', 'Flow'] },
  { id: 22, group: 'D', phase: 'Fase de Grupos', homeTeam: 'ENG', awayTeam: 'AUS', date: '2026-06-18', time: '18:00', venue: 'Lincoln Financial Field', city: 'Filadelfia', status: 'scheduled', platforms: ['Disney+', 'DirecTV GO'] },
  { id: 23, group: 'D', phase: 'Fase de Grupos', homeTeam: 'FRA', awayTeam: 'ENG', date: '2026-06-22', time: '21:00', venue: 'MetLife Stadium', city: 'Nueva York', status: 'scheduled', platforms: ['TyC Sports', 'TV Pública', 'Disney+'] },
  { id: 24, group: 'D', phase: 'Fase de Grupos', homeTeam: 'COL', awayTeam: 'AUS', date: '2026-06-22', time: '21:00', venue: 'NRG Stadium', city: 'Houston', status: 'scheduled', platforms: ['TyC Sports', 'Flow'] },
  // GROUP E
  { id: 25, group: 'E', phase: 'Fase de Grupos', homeTeam: 'GER', awayTeam: 'URU', date: '2026-06-15', time: '21:00', venue: 'Hard Rock Stadium', city: 'Miami', status: 'scheduled', platforms: ['TyC Sports', 'Disney+'] },
  { id: 26, group: 'E', phase: 'Fase de Grupos', homeTeam: 'POR', awayTeam: 'MEX2', date: '2026-06-15', time: '18:00', venue: 'Gillette Stadium', city: 'Boston', status: 'scheduled', platforms: ['Disney+', 'DirecTV GO'] },
  { id: 27, group: 'E', phase: 'Fase de Grupos', homeTeam: 'GER', awayTeam: 'MEX2', date: '2026-06-19', time: '21:00', venue: 'Arrowhead Stadium', city: 'Kansas City', status: 'scheduled', platforms: ['Disney+', 'Flow'] },
  { id: 28, group: 'E', phase: 'Fase de Grupos', homeTeam: 'POR', awayTeam: 'URU', date: '2026-06-19', time: '18:00', venue: 'BC Place', city: 'Vancouver', status: 'scheduled', platforms: ['TyC Sports', 'Disney+'] },
  { id: 29, group: 'E', phase: 'Fase de Grupos', homeTeam: 'GER', awayTeam: 'POR', date: '2026-06-23', time: '21:00', venue: 'MetLife Stadium', city: 'Nueva York', status: 'scheduled', platforms: ['TyC Sports', 'TV Pública', 'Disney+'] },
  { id: 30, group: 'E', phase: 'Fase de Grupos', homeTeam: 'URU', awayTeam: 'MEX2', date: '2026-06-23', time: '21:00', venue: 'SoFi Stadium', city: 'Los Ángeles', status: 'scheduled', platforms: ['TyC Sports', 'Disney+'] },
  // GROUP F
  { id: 31, group: 'F', phase: 'Fase de Grupos', homeTeam: 'NED', awayTeam: 'CIV', date: '2026-06-16', time: '21:00', venue: 'AT&T Stadium', city: 'Dallas', status: 'scheduled', platforms: ['Disney+', 'Flow'] },
  { id: 32, group: 'F', phase: 'Fase de Grupos', homeTeam: 'BEL', awayTeam: 'EGY', date: '2026-06-16', time: '18:00', venue: 'Levi\'s Stadium', city: 'San Francisco', status: 'scheduled', platforms: ['Disney+', 'DirecTV GO'] },
  { id: 33, group: 'F', phase: 'Fase de Grupos', homeTeam: 'NED', awayTeam: 'EGY', date: '2026-06-20', time: '21:00', venue: 'Rose Bowl', city: 'Los Ángeles', status: 'scheduled', platforms: ['Disney+', 'Flow'] },
  { id: 34, group: 'F', phase: 'Fase de Grupos', homeTeam: 'BEL', awayTeam: 'CIV', date: '2026-06-20', time: '18:00', venue: 'Camping World Stadium', city: 'Orlando', status: 'scheduled', platforms: ['Disney+', 'DirecTV GO'] },
  { id: 35, group: 'F', phase: 'Fase de Grupos', homeTeam: 'NED', awayTeam: 'BEL', date: '2026-06-24', time: '21:00', venue: 'MetLife Stadium', city: 'Nueva York', status: 'scheduled', platforms: ['TyC Sports', 'TV Pública', 'Disney+'] },
  { id: 36, group: 'F', phase: 'Fase de Grupos', homeTeam: 'EGY', awayTeam: 'CIV', date: '2026-06-24', time: '21:00', venue: 'NRG Stadium', city: 'Houston', status: 'scheduled', platforms: ['Disney+', 'Flow'] },
  // GROUP G
  { id: 37, group: 'G', phase: 'Fase de Grupos', homeTeam: 'ITA', awayTeam: 'PAN', date: '2026-06-17', time: '21:00', venue: 'Hard Rock Stadium', city: 'Miami', status: 'scheduled', platforms: ['Disney+', 'DirecTV GO'] },
  { id: 38, group: 'G', phase: 'Fase de Grupos', homeTeam: 'KOR', awayTeam: 'SAU', date: '2026-06-17', time: '18:00', venue: 'BC Place', city: 'Vancouver', status: 'scheduled', platforms: ['TyC Sports', 'Flow'] },
  { id: 39, group: 'G', phase: 'Fase de Grupos', homeTeam: 'ITA', awayTeam: 'SAU', date: '2026-06-21', time: '18:00', venue: 'Allegiant Stadium', city: 'Las Vegas', status: 'scheduled', platforms: ['Disney+', 'DirecTV GO'] },
  { id: 40, group: 'G', phase: 'Fase de Grupos', homeTeam: 'KOR', awayTeam: 'PAN', date: '2026-06-21', time: '21:00', venue: 'AT&T Stadium', city: 'Dallas', status: 'scheduled', platforms: ['Disney+', 'Flow'] },
  { id: 41, group: 'G', phase: 'Fase de Grupos', homeTeam: 'ITA', awayTeam: 'KOR', date: '2026-06-25', time: '21:00', venue: 'MetLife Stadium', city: 'Nueva York', status: 'scheduled', platforms: ['TyC Sports', 'TV Pública', 'Disney+'] },
  { id: 42, group: 'G', phase: 'Fase de Grupos', homeTeam: 'SAU', awayTeam: 'PAN', date: '2026-06-25', time: '21:00', venue: 'Levi\'s Stadium', city: 'San Francisco', status: 'scheduled', platforms: ['Disney+', 'Flow'] },
  // GROUP H
  { id: 43, group: 'H', phase: 'Fase de Grupos', homeTeam: 'PRT2', awayTeam: 'TUN', date: '2026-06-18', time: '21:00', venue: 'Rose Bowl', city: 'Los Ángeles', status: 'scheduled', platforms: ['Disney+', 'DirecTV GO'] },
  { id: 44, group: 'H', phase: 'Fase de Grupos', homeTeam: 'SEN', awayTeam: 'DEN', date: '2026-06-18', time: '18:00', venue: 'Camping World Stadium', city: 'Orlando', status: 'scheduled', platforms: ['Disney+', 'Flow'] },
  { id: 45, group: 'H', phase: 'Fase de Grupos', homeTeam: 'PRT2', awayTeam: 'DEN', date: '2026-06-22', time: '18:00', venue: 'NRG Stadium', city: 'Houston', status: 'scheduled', platforms: ['Disney+', 'DirecTV GO'] },
  { id: 46, group: 'H', phase: 'Fase de Grupos', homeTeam: 'SEN', awayTeam: 'TUN', date: '2026-06-22', time: '21:00', venue: 'Arrowhead Stadium', city: 'Kansas City', status: 'scheduled', platforms: ['TyC Sports', 'Flow'] },
  { id: 47, group: 'H', phase: 'Fase de Grupos', homeTeam: 'PRT2', awayTeam: 'SEN', date: '2026-06-26', time: '21:00', venue: 'MetLife Stadium', city: 'Nueva York', status: 'scheduled', platforms: ['TyC Sports', 'TV Pública', 'Disney+'] },
  { id: 48, group: 'H', phase: 'Fase de Grupos', homeTeam: 'DEN', awayTeam: 'TUN', date: '2026-06-26', time: '21:00', venue: 'BC Place', city: 'Vancouver', status: 'scheduled', platforms: ['Disney+', 'Flow'] },
];

export const PLATFORM_COLORS: Record<Platform, string> = {
  'Disney+': '#113CCF',
  'TyC Sports': '#0090D4',
  'TV Pública': '#00A651',
  'Flow': '#FF4500',
  'DirecTV GO': '#00A0D1',
  'Claro Video': '#DA291C',
  'Peacock': '#1E2877',
};

export const PLATFORM_LOGOS: Record<Platform, string> = {
  'Disney+': 'D+',
  'TyC Sports': 'TyC',
  'TV Pública': 'TVP',
  'Flow': 'Flow',
  'DirecTV GO': 'DTV',
  'Claro Video': 'Claro',
  'Peacock': 'NBC',
};

export const GROUPS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

export function getTeamsByGroup(group: string): Team[] {
  return Object.values(TEAMS).filter(t => t.group === group);
}

export function getMatchesByGroup(group: string): Match[] {
  return GROUP_MATCHES.filter(m => m.group === group);
}

export function getArgentinaMatches(): Match[] {
  return GROUP_MATCHES.filter(m => m.homeTeam === 'ARG' || m.awayTeam === 'ARG');
}
