import { TEAMS, Team } from './data';

export interface SimulationResult {
  champion: string;
  runnerUp: string;
  thirdPlace: string;
  semifinalists: string[];
  quarterfinalists: string[];
  roundOf16: string[];
  probabilities: Record<string, { champion: number; final: number; semi: number; quarter: number; r16: number }>;
}

export interface MatchPrediction {
  homeWinProb: number;
  drawProb: number;
  awayWinProb: number;
  expectedHomeGoals: number;
  expectedAwayGoals: number;
}

// Dixon-Coles inspired model with ELO ratings
export function predictMatch(homeCode: string, awayCode: string): MatchPrediction {
  const home = TEAMS[homeCode];
  const away = TEAMS[awayCode];

  if (!home || !away) {
    return { homeWinProb: 0.33, drawProb: 0.34, awayWinProb: 0.33, expectedHomeGoals: 1.5, expectedAwayGoals: 1.5 };
  }

  // ELO-based expected score (home advantage ~100 ELO pts)
  const eloDiff = (home.elo + 100) - away.elo;
  const homeEloProb = 1 / (1 + Math.pow(10, -eloDiff / 400));

  // Attack vs Defense strength
  const homeExpGoals = home.attackStrength * away.defenseStrength * 1.3; // avg ~1.3 goals/team
  const awayExpGoals = away.attackStrength * home.defenseStrength * 1.3;

  // Form adjustment
  const homeFormMult = 0.7 + (home.recentForm * 0.6);
  const awayFormMult = 0.7 + (away.recentForm * 0.6);

  const adjHomeGoals = homeExpGoals * homeFormMult;
  const adjAwayGoals = awayExpGoals * awayFormMult;

  // Poisson simulation for win/draw/loss
  const maxGoals = 6;
  let homeWinProb = 0;
  let drawProb = 0;
  let awayWinProb = 0;

  for (let h = 0; h <= maxGoals; h++) {
    for (let a = 0; a <= maxGoals; a++) {
      const p = poissonPMF(adjHomeGoals, h) * poissonPMF(adjAwayGoals, a);
      if (h > a) homeWinProb += p;
      else if (h === a) drawProb += p;
      else awayWinProb += p;
    }
  }

  // Blend with ELO (50/50)
  const eloDraw = 0.25;
  const eloHome = homeEloProb * (1 - eloDraw);
  const eloAway = (1 - homeEloProb) * (1 - eloDraw);

  return {
    homeWinProb: (homeWinProb + eloHome) / 2,
    drawProb: (drawProb + eloDraw) / 2,
    awayWinProb: (awayWinProb + eloAway) / 2,
    expectedHomeGoals: adjHomeGoals,
    expectedAwayGoals: adjAwayGoals,
  };
}

function poissonPMF(lambda: number, k: number): number {
  return (Math.pow(lambda, k) * Math.exp(-lambda)) / factorial(k);
}

function factorial(n: number): number {
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

export function simulateGroupStage(): Record<string, string[]> {
  // Returns top 2 qualifiers per group (simplified)
  const groups: Record<string, string[]> = { A: [], B: [], C: [], D: [], E: [], F: [], G: [], H: [] };
  
  // Group teams
  const groupTeams: Record<string, string[]> = {};
  Object.entries(TEAMS).forEach(([code, team]) => {
    if (!groupTeams[team.group]) groupTeams[team.group] = [];
    groupTeams[team.group].push(code);
  });

  // For each group, rank by ELO + form
  Object.entries(groupTeams).forEach(([group, teams]) => {
    if (!['A','B','C','D','E','F','G','H'].includes(group)) return;
    
    const points: Record<string, number> = {};
    const gd: Record<string, number> = {};
    teams.forEach(t => { points[t] = 0; gd[t] = 0; });

    // Simulate round robin
    for (let i = 0; i < teams.length; i++) {
      for (let j = i + 1; j < teams.length; j++) {
        const pred = predictMatch(teams[i], teams[j]);
        const r = Math.random();
        if (r < pred.homeWinProb) {
          points[teams[i]] += 3;
          gd[teams[i]] += 1;
          gd[teams[j]] -= 1;
        } else if (r < pred.homeWinProb + pred.drawProb) {
          points[teams[i]] += 1;
          points[teams[j]] += 1;
        } else {
          points[teams[j]] += 3;
          gd[teams[j]] += 1;
          gd[teams[i]] -= 1;
        }
      }
    }

    const sorted = teams.sort((a, b) => (points[b] - points[a]) || (gd[b] - gd[a]) || (TEAMS[b]?.elo || 0) - (TEAMS[a]?.elo || 0));
    groups[group] = sorted.slice(0, 2);
  });

  return groups;
}

export function simulateTournament(iterations = 10000): SimulationResult {
  const champCount: Record<string, number> = {};
  const finalCount: Record<string, number> = {};
  const semiCount: Record<string, number> = {};
  const quarterCount: Record<string, number> = {};
  const r16Count: Record<string, number> = {};

  let bestChampion = '';
  let bestRunnerUp = '';
  let bestThird = '';
  let bestSemis: string[] = [];
  let bestQuarters: string[] = [];
  let bestR16: string[] = [];

  // Initialize counts
  Object.keys(TEAMS).forEach(code => {
    champCount[code] = 0; finalCount[code] = 0; semiCount[code] = 0;
    quarterCount[code] = 0; r16Count[code] = 0;
  });

  for (let iter = 0; iter < iterations; iter++) {
    const qualifiers = simulateGroupStage();
    
    // Build knockout bracket (simplified 16-team)
    const r16Teams = [
      qualifiers['A']?.[0] || 'USA', qualifiers['B']?.[1] || 'MAR',
      qualifiers['C']?.[0] || 'ESP', qualifiers['D']?.[1] || 'ENG',
      qualifiers['E']?.[0] || 'GER', qualifiers['F']?.[1] || 'BEL',
      qualifiers['G']?.[0] || 'ITA', qualifiers['H']?.[1] || 'SEN',
      qualifiers['B']?.[0] || 'ARG', qualifiers['A']?.[1] || 'SER',
      qualifiers['D']?.[0] || 'FRA', qualifiers['C']?.[1] || 'JPN',
      qualifiers['F']?.[0] || 'NED', qualifiers['E']?.[1] || 'URU',
      qualifiers['H']?.[0] || 'PRT2', qualifiers['G']?.[1] || 'KOR',
    ];

    r16Teams.forEach(t => { if (t) r16Count[t] = (r16Count[t] || 0) + 1; });

    const qfTeams = simulateRound(r16Teams);
    qfTeams.forEach(t => { if (t) quarterCount[t] = (quarterCount[t] || 0) + 1; });

    const sfTeams = simulateRound(qfTeams);
    sfTeams.forEach(t => { if (t) semiCount[t] = (semiCount[t] || 0) + 1; });

    const [finalA, finalB] = simulateRound(sfTeams);
    if (finalA) finalCount[finalA] = (finalCount[finalA] || 0) + 1;
    if (finalB) finalCount[finalB] = (finalCount[finalB] || 0) + 1;

    const [champ] = simulateRound([finalA, finalB]);
    const runner = champ === finalA ? finalB : finalA;
    
    // Third place
    const loserSF1 = sfTeams[0] !== finalA && sfTeams[0] !== finalB ? sfTeams[0] : sfTeams[2];
    const loserSF2 = loserSF1 === sfTeams[2] ? sfTeams[0] : sfTeams[2];
    const [third] = simulateRound([loserSF1 || 'GER', loserSF2 || 'BRA']);

    if (champ) champCount[champ] = (champCount[champ] || 0) + 1;

    if (iter === iterations - 1) {
      bestChampion = champ || 'ARG';
      bestRunnerUp = runner || 'BRA';
      bestThird = third || 'FRA';
      bestSemis = sfTeams.filter(Boolean) as string[];
      bestQuarters = qfTeams.filter(Boolean) as string[];
      bestR16 = r16Teams.filter(Boolean) as string[];
    }
  }

  // Build probability table
  const probabilities: Record<string, { champion: number; final: number; semi: number; quarter: number; r16: number }> = {};
  Object.keys(TEAMS).forEach(code => {
    probabilities[code] = {
      champion: (champCount[code] || 0) / iterations,
      final: (finalCount[code] || 0) / iterations,
      semi: (semiCount[code] || 0) / iterations,
      quarter: (quarterCount[code] || 0) / iterations,
      r16: (r16Count[code] || 0) / iterations,
    };
  });

  return {
    champion: bestChampion,
    runnerUp: bestRunnerUp,
    thirdPlace: bestThird,
    semifinalists: bestSemis,
    quarterfinalists: bestQuarters,
    roundOf16: bestR16,
    probabilities,
  };
}

function simulateRound(teams: (string | undefined)[]): string[] {
  const winners: string[] = [];
  for (let i = 0; i < teams.length; i += 2) {
    const home = teams[i];
    const away = teams[i + 1];
    if (!home || !away) { if (home) winners.push(home); continue; }
    
    const pred = predictMatch(home, away);
    const r = Math.random();
    // No draws in knockout (extra time + penalties)
    const adjustedHome = pred.homeWinProb + pred.drawProb * 0.5;
    winners.push(r < adjustedHome ? home : away);
  }
  return winners;
}

export function getTopFavorites(probabilities: Record<string, { champion: number; final: number; semi: number; quarter: number; r16: number }>, n = 8) {
  return Object.entries(probabilities)
    .sort((a, b) => b[1].champion - a[1].champion)
    .slice(0, n)
    .map(([code, probs]) => ({ code, team: TEAMS[code], ...probs }));
}
