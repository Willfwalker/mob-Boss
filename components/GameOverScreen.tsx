'use client';

import { Player } from '@/types/game';

interface GameOverScreenProps {
  winner: Player | null;
  players: Player[];
  onRestart: () => void;
}

export default function GameOverScreen({ winner, players, onRestart }: GameOverScreenProps) {
  return (
    <div className="min-h-screen bg-black text-white p-8 flex items-center justify-center">
      <div className="max-w-4xl w-full text-center">
        {winner ? (
          <>
            <div className="mb-12 animate-fade-in">
              <h1 className="text-8xl font-bold text-red-600 mb-6 blood-drip animate-pulse-slow">
                MOB BOSS
              </h1>
              <div className="text-6xl mb-8">👑</div>
              <h2 className="text-5xl font-bold text-yellow-500 mb-4">{winner.name}</h2>
              <p className="text-2xl text-gray-400 mb-4">RULES THE UNDERWORLD</p>
              <div className="text-4xl text-yellow-500">💰 ${winner.money}</div>
            </div>
          </>
        ) : (
          <>
            <div className="mb-12 animate-fade-in">
              <h1 className="text-7xl font-bold text-red-600 mb-6 animate-pulse-slow">
                TOTAL ANNIHILATION
              </h1>
              <div className="text-6xl mb-8">☠️</div>
              <p className="text-3xl text-gray-400">Everyone died. No one wins.</p>
            </div>
          </>
        )}

        <div className="bg-gray-900 border-2 border-red-900 rounded-lg p-8 mb-8">
          <h3 className="text-2xl text-red-500 mb-6 font-bold">FINAL STANDINGS</h3>
          <div className="space-y-3">
            {players.map((player, index) => (
              <div
                key={player.id}
                className={`bg-black border rounded-lg p-4 flex justify-between items-center ${
                  player.isAlive ? 'border-green-700' : 'border-gray-700'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold text-gray-500">#{index + 1}</span>
                  <span className="text-xl font-bold">{player.name}</span>
                  {!player.isAlive && <span className="text-red-500">💀</span>}
                </div>
                <div className="text-yellow-500 text-xl">💰 ${player.money}</div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onRestart}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg text-xl font-bold transition-all transform hover:scale-105"
        >
          PLAY AGAIN
        </button>
      </div>
    </div>
  );
}
