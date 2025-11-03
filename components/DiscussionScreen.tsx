'use client';

import { Player } from '@/types/game';

interface DiscussionScreenProps {
  roundNumber: number;
  players: Player[];
  onNextRound: () => void;
}

export default function DiscussionScreen({
  roundNumber,
  players,
  onNextRound,
}: DiscussionScreenProps) {
  const alivePlayers = players.filter(p => p.isAlive);

  return (
    <div className="min-h-screen bg-black text-white p-8 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-red-600 mb-4 animate-pulse-slow">
            DISCUSSION PHASE
          </h1>
          <p className="text-xl text-gray-400">Form alliances... or betray them</p>
        </div>

        <div className="bg-gray-900 border-2 border-red-900 rounded-lg p-8 mb-8">
          <h2 className="text-2xl text-yellow-500 mb-6 font-bold text-center">
            {alivePlayers.length} PLAYERS REMAIN
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            {alivePlayers.map(player => (
              <div
                key={player.id}
                className="bg-black border-2 border-red-800 rounded-lg p-4 text-center transform hover:scale-105 transition-transform"
              >
                <div className="text-xl font-bold text-white mb-2">{player.name}</div>
                <div className="text-2xl text-yellow-500">💰 ${player.money}</div>
              </div>
            ))}
          </div>

          <div className="bg-black border border-red-800 rounded p-6 mb-6">
            <h3 className="text-red-500 font-bold mb-3">⚠️ REMEMBER</h3>
            <ul className="text-gray-400 space-y-2 text-sm">
              <li>• Alliances are NOT binding</li>
              <li>• Betrayal is part of the game</li>
              <li>• Actions resolve in order: PASS → SHARE → GUN → SHIELD/KNIFE</li>
              <li>• If you're shot, your other actions are cancelled</li>
            </ul>
          </div>
        </div>

        <button
          onClick={onNextRound}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg text-xl font-bold transition-all transform hover:scale-105"
        >
          BEGIN ROUND {roundNumber + 1}
        </button>
      </div>
    </div>
  );
}
