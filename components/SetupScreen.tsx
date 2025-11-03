'use client';

import { useState } from 'react';
import { Player } from '@/types/game';

interface SetupScreenProps {
  onStart: (players: Player[]) => void;
}

export default function SetupScreen({ onStart }: SetupScreenProps) {
  const [playerNames, setPlayerNames] = useState<string[]>(['']);

  const addPlayer = () => {
    if (playerNames.length < 13) {
      setPlayerNames([...playerNames, '']);
    }
  };

  const removePlayer = (index: number) => {
    if (playerNames.length > 1) {
      setPlayerNames(playerNames.filter((_, i) => i !== index));
    }
  };

  const updatePlayerName = (index: number, name: string) => {
    const newNames = [...playerNames];
    newNames[index] = name;
    setPlayerNames(newNames);
  };

  const startGame = () => {
    const validNames = playerNames.filter(name => name.trim() !== '');
    if (validNames.length >= 2) {
      const players: Player[] = validNames.map((name, index) => ({
        id: `player-${index}`,
        name: name.trim(),
        money: 2,
        isAlive: true,
      }));
      onStart(players);
    }
  };

  const validPlayerCount = playerNames.filter(name => name.trim() !== '').length;

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-12 animate-pulse-slow">
          <h1 className="text-7xl font-bold text-red-600 mb-4 tracking-wider blood-drip">
            MOB BOSS
          </h1>
          <p className="text-gray-400 text-lg tracking-widest">ENTER THE UNDERWORLD</p>
        </div>

        <div className="bg-gray-900 border-2 border-red-900 rounded-lg p-8 shadow-2xl">
          <h2 className="text-2xl text-red-500 mb-6 font-bold">ASSEMBLE YOUR CREW</h2>

          <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
            {playerNames.map((name, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => updatePlayerName(index, e.target.value)}
                  placeholder={`Player ${index + 1}`}
                  className="flex-1 bg-black border border-red-900 text-white px-4 py-3 rounded focus:outline-none focus:border-red-600 transition-colors"
                  maxLength={20}
                />
                {playerNames.length > 1 && (
                  <button
                    onClick={() => removePlayer(index)}
                    className="bg-red-900 hover:bg-red-800 text-white px-4 rounded transition-colors"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-4 mb-6">
            <button
              onClick={addPlayer}
              disabled={playerNames.length >= 13}
              className="flex-1 bg-gray-800 hover:bg-gray-700 disabled:bg-gray-800 disabled:opacity-50 text-white py-3 rounded transition-colors"
            >
              + ADD PLAYER
            </button>
          </div>

          <div className="text-center text-gray-500 mb-6">
            {validPlayerCount} / 13 players
            {validPlayerCount >= 9 && validPlayerCount <= 13 && (
              <span className="text-green-500 ml-2">✓ OPTIMAL</span>
            )}
          </div>

          <button
            onClick={startGame}
            disabled={validPlayerCount < 2}
            className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-700 disabled:opacity-50 text-white py-4 rounded-lg text-xl font-bold transition-all transform hover:scale-105 disabled:hover:scale-100"
          >
            BEGIN THE HUNT
          </button>
        </div>

        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>LAST ONE STANDING WINS</p>
        </div>
      </div>
    </div>
  );
}
