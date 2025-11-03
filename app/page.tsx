'use client';

import { useState } from 'react';
import { GameState, Player, GameAction, GamePhase } from '@/types/game';
import { processRound, checkWinner, getAlivePlayers } from '@/lib/gameLogic';
import SetupScreen from '@/components/SetupScreen';
import ActionScreen from '@/components/ActionScreen';
import RoundSummary from '@/components/RoundSummary';
import DiscussionScreen from '@/components/DiscussionScreen';
import GameOverScreen from '@/components/GameOverScreen';

export default function Home() {
  const [gameState, setGameState] = useState<GameState>({
    players: [],
    currentRound: 1,
    phase: 'SETUP',
    currentPlayerIndex: 0,
    actions: [],
    roundResults: null,
    winner: null,
  });

  const handleStartGame = (players: Player[]) => {
    setGameState({
      players,
      currentRound: 1,
      phase: 'PLAYING',
      currentPlayerIndex: 0,
      actions: [],
      roundResults: null,
      winner: null,
    });
  };

  const handleSubmitActions = (playerActions: GameAction[]) => {
    const newActions = [...gameState.actions, ...playerActions];
    const alivePlayers = getAlivePlayers(gameState.players);
    const nextPlayerIndex = gameState.currentPlayerIndex + 1;

    // Check if all alive players have submitted actions
    if (nextPlayerIndex >= alivePlayers.length) {
      // Process the round
      const result = processRound(gameState.players, newActions);

      // Check for winner
      const winner = checkWinner(gameState.players);

      setGameState({
        ...gameState,
        actions: newActions,
        roundResults: result,
        phase: winner ? 'GAME_OVER' : 'DISCUSSION',
        winner,
        currentPlayerIndex: 0,
      });
    } else {
      // Move to next player
      setGameState({
        ...gameState,
        actions: newActions,
        currentPlayerIndex: nextPlayerIndex,
      });
    }
  };

  const handleContinueToDiscussion = () => {
    setGameState({
      ...gameState,
      phase: 'DISCUSSION',
    });
  };

  const handleNextRound = () => {
    setGameState({
      ...gameState,
      currentRound: gameState.currentRound + 1,
      phase: 'PLAYING',
      currentPlayerIndex: 0,
      actions: [],
      roundResults: null,
    });
  };

  const handleRestart = () => {
    setGameState({
      players: [],
      currentRound: 1,
      phase: 'SETUP',
      currentPlayerIndex: 0,
      actions: [],
      roundResults: null,
      winner: null,
    });
  };

  // Render appropriate screen based on game phase
  if (gameState.phase === 'SETUP') {
    return <SetupScreen onStart={handleStartGame} />;
  }

  if (gameState.phase === 'PLAYING') {
    const alivePlayers = getAlivePlayers(gameState.players);
    const currentPlayer = alivePlayers[gameState.currentPlayerIndex];

    if (!currentPlayer) {
      // All players are dead
      setGameState({
        ...gameState,
        phase: 'GAME_OVER',
        winner: null,
      });
      return null;
    }

    return (
      <ActionScreen
        currentPlayer={currentPlayer}
        allPlayers={gameState.players}
        onSubmitActions={handleSubmitActions}
      />
    );
  }

  if (gameState.roundResults) {
    const winner = checkWinner(gameState.players);

    if (winner || getAlivePlayers(gameState.players).length === 0) {
      return (
        <GameOverScreen
          winner={winner}
          players={gameState.players}
          onRestart={handleRestart}
        />
      );
    }

    if (gameState.phase === 'DISCUSSION') {
      // Show round summary first, then discussion
      const showSummary = gameState.currentPlayerIndex === 0;

      if (showSummary) {
        return (
          <RoundSummary
            roundNumber={gameState.currentRound}
            players={gameState.players}
            result={gameState.roundResults}
            onContinue={() => {
              setGameState({
                ...gameState,
                currentPlayerIndex: 1, // Mark that we've seen summary
              });
            }}
          />
        );
      }

      return (
        <DiscussionScreen
          roundNumber={gameState.currentRound}
          players={gameState.players}
          onNextRound={handleNextRound}
        />
      );
    }
  }

  if (gameState.phase === 'GAME_OVER') {
    return (
      <GameOverScreen
        winner={gameState.winner}
        players={gameState.players}
        onRestart={handleRestart}
      />
    );
  }

  return null;
}
