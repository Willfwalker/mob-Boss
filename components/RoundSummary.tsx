'use client';

import { Player, RoundResult } from '@/types/game';

interface RoundSummaryProps {
  roundNumber: number;
  players: Player[];
  result: RoundResult;
  onContinue: () => void;
}

export default function RoundSummary({
  roundNumber,
  players,
  result,
  onContinue,
}: RoundSummaryProps) {
  const getPlayerName = (id: string) => {
    return players.find(p => p.id === id)?.name || 'Unknown';
  };

  return (
    <div className="min-h-screen bg-black text-white p-8 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-6xl font-bold text-red-600 mb-4">ROUND {roundNumber}</h1>
          <p className="text-2xl text-gray-400">AFTERMATH</p>
        </div>

        <div className="bg-gray-900 border-2 border-red-900 rounded-lg p-8 mb-8">
          {/* Deaths */}
          {result.deaths.length > 0 ? (
            <div className="mb-8">
              <h2 className="text-3xl text-red-500 mb-6 font-bold text-center">
                💀 THE FALLEN 💀
              </h2>
              <div className="space-y-4">
                {result.deaths.map((death, index) => (
                  <div
                    key={index}
                    className="bg-black border-2 border-red-800 rounded-lg p-6 animate-slide-in"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <div className="text-2xl text-red-400 font-bold mb-2">
                      ✝ {getPlayerName(death.playerId)}
                    </div>
                    <div className="text-gray-400">
                      {death.gunKill ? (
                        <div className="text-red-500">🔫 EXECUTED BY GUN</div>
                      ) : (
                        <div>🔪 STABBED TO DEATH</div>
                      )}
                    </div>
                    {death.killers.length > 0 && (
                      <div className="mt-2 text-yellow-500">
                        Killed by: {death.killers.map(getPlayerName).join(', ')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mb-8 text-center">
              <h2 className="text-3xl text-green-500 mb-4 font-bold">NO DEATHS</h2>
              <p className="text-gray-400">Everyone survived this round...</p>
            </div>
          )}

          {/* Money Transfers */}
          {result.moneyTransfers.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl text-yellow-500 mb-4 font-bold">💰 MONEY MOVED</h2>
              <div className="space-y-2">
                {result.moneyTransfers.map((transfer, index) => (
                  <div
                    key={index}
                    className="bg-gray-800 border border-yellow-700 rounded p-3 text-sm"
                  >
                    {getPlayerName(transfer.fromId)} → {getPlayerName(transfer.toId)}: $
                    {transfer.amount}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Survivors */}
          <div>
            <h2 className="text-2xl text-green-500 mb-4 font-bold">✓ SURVIVORS</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {players
                .filter(p => p.isAlive)
                .map(player => (
                  <div
                    key={player.id}
                    className="bg-gray-800 border border-green-700 rounded-lg p-4 text-center"
                  >
                    <div className="text-lg font-bold text-white">{player.name}</div>
                    <div className="text-yellow-500">💰 ${player.money}</div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        <button
          onClick={onContinue}
          className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg text-xl font-bold transition-all transform hover:scale-105"
        >
          CONTINUE TO DISCUSSION
        </button>
      </div>
    </div>
  );
}
