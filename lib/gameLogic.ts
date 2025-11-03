import { GameAction, Player, RoundResult } from '@/types/game';

export const ACTION_COSTS = {
  PASS: 0,
  KNIFE: 1,
  SHIELD: 2,
  SHARE: 0,
  GUN: 5,
};

export function canAffordAction(player: Player, actionType: string): boolean {
  const cost = ACTION_COSTS[actionType as keyof typeof ACTION_COSTS] || 0;
  return player.money >= cost;
}

export function processRound(players: Player[], actions: GameAction[]): RoundResult {
  const result: RoundResult = {
    deaths: [],
    moneyTransfers: [],
  };

  // Create a working copy of players
  const playerMap = new Map(players.map(p => [p.id, { ...p }]));

  // Track who has been shot (for cancelling their actions)
  const shotPlayers = new Set<string>();

  // Track knife attacks and shields per player
  const knivesAgainst = new Map<string, string[]>(); // targetId -> [attackerId]
  const shieldsFor = new Map<string, number>(); // playerId -> shield count

  // 1. Process PASS (money gained)
  actions
    .filter(a => a.actionType === 'PASS')
    .forEach(action => {
      const player = playerMap.get(action.playerId);
      if (player && player.isAlive) {
        player.money += 1;
      }
    });

  // 2. Process SHARE
  actions
    .filter(a => a.actionType === 'SHARE')
    .forEach(action => {
      const fromPlayer = playerMap.get(action.playerId);
      const toPlayer = playerMap.get(action.targetId || '');

      if (fromPlayer && toPlayer && fromPlayer.isAlive && toPlayer.isAlive && action.amount) {
        const transferAmount = Math.min(action.amount, fromPlayer.money);
        fromPlayer.money -= transferAmount;
        toPlayer.money += transferAmount;

        result.moneyTransfers.push({
          fromId: action.playerId,
          toId: action.targetId!,
          amount: transferAmount,
        });
      }
    });

  // 3. Process GUN
  actions
    .filter(a => a.actionType === 'GUN')
    .forEach(action => {
      const shooter = playerMap.get(action.playerId);
      const target = playerMap.get(action.targetId || '');

      if (shooter && target && shooter.isAlive && target.isAlive && !shotPlayers.has(target.id)) {
        shotPlayers.add(target.id);
        target.isAlive = false;

        // Find or create death entry
        let deathEntry = result.deaths.find(d => d.playerId === target.id);
        if (!deathEntry) {
          deathEntry = { playerId: target.id, killers: [], gunKill: true };
          result.deaths.push(deathEntry);
        }

        if (!deathEntry.killers.includes(shooter.id)) {
          deathEntry.killers.push(shooter.id);
        }
        deathEntry.gunKill = true;
      }
    });

  // 4. Process SHIELD and KNIFE (only if player wasn't shot)
  actions
    .filter(a => a.actionType === 'SHIELD' && !shotPlayers.has(a.playerId))
    .forEach(action => {
      const targetId = action.targetId || action.playerId;
      shieldsFor.set(targetId, (shieldsFor.get(targetId) || 0) + 1);
    });

  actions
    .filter(a => a.actionType === 'KNIFE' && !shotPlayers.has(a.playerId))
    .forEach(action => {
      if (action.targetId) {
        const attackers = knivesAgainst.get(action.targetId) || [];
        attackers.push(action.playerId);
        knivesAgainst.set(action.targetId, attackers);
      }
    });

  // Resolve knife deaths
  knivesAgainst.forEach((attackers, targetId) => {
    const target = playerMap.get(targetId);
    if (!target || !target.isAlive || shotPlayers.has(targetId)) return;

    const shields = shieldsFor.get(targetId) || 0;
    const knives = attackers.length;

    if (knives > shields) {
      target.isAlive = false;

      let deathEntry = result.deaths.find(d => d.playerId === targetId);
      if (!deathEntry) {
        deathEntry = { playerId: targetId, killers: [], gunKill: false };
        result.deaths.push(deathEntry);
      }

      // Add all knife attackers as killers
      attackers.forEach(attackerId => {
        if (!deathEntry!.killers.includes(attackerId)) {
          deathEntry!.killers.push(attackerId);
        }
      });
    }
  });

  // Distribute money from dead players to their killers
  result.deaths.forEach(death => {
    const deadPlayer = playerMap.get(death.playerId);
    if (!deadPlayer || death.killers.length === 0) return;

    const moneyPerKiller = Math.floor(deadPlayer.money / death.killers.length);

    death.killers.forEach(killerId => {
      const killer = playerMap.get(killerId);
      if (killer && killer.isAlive) {
        killer.money += moneyPerKiller;
      }
    });

    deadPlayer.money = 0;
  });

  // Update the original players array
  players.forEach(player => {
    const updated = playerMap.get(player.id);
    if (updated) {
      player.money = updated.money;
      player.isAlive = updated.isAlive;
    }
  });

  return result;
}

export function getAlivePlayers(players: Player[]): Player[] {
  return players.filter(p => p.isAlive);
}

export function checkWinner(players: Player[]): Player | null {
  const alive = getAlivePlayers(players);
  return alive.length === 1 ? alive[0] : null;
}
