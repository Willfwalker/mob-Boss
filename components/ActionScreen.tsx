'use client';

import { useState, useEffect } from 'react';
import { Player, GameAction, ActionType } from '@/types/game';
import { ACTION_COSTS, canAffordAction } from '@/lib/gameLogic';

interface ActionScreenProps {
  currentPlayer: Player;
  allPlayers: Player[];
  onSubmitActions: (actions: GameAction[]) => void;
}

export default function ActionScreen({
  currentPlayer,
  allPlayers,
  onSubmitActions,
}: ActionScreenProps) {
  const [actions, setActions] = useState<GameAction[]>([]);
  const [selectedAction, setSelectedAction] = useState<ActionType | null>(null);
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null);
  const [shareAmount, setShareAmount] = useState<number>(0);

  // Reset actions when player changes
  useEffect(() => {
    setActions([]);
    setSelectedAction(null);
    setSelectedTarget(null);
    setShareAmount(0);
  }, [currentPlayer.id]);

  const availablePlayers = allPlayers.filter(p => p.isAlive && p.id !== currentPlayer.id);

  const calculateRemainingMoney = () => {
    let money = currentPlayer.money;
    actions.forEach(action => {
      const cost = ACTION_COSTS[action.actionType];
      money -= cost;
      if (action.actionType === 'SHARE' && action.amount) {
        money -= action.amount;
      }
    });
    return money;
  };

  const canUseAction = (actionType: ActionType) => {
    const remainingMoney = calculateRemainingMoney();
    const cost = ACTION_COSTS[actionType];

    // Check if can afford
    if (remainingMoney < cost) return false;

    // PASS restrictions
    if (actionType === 'PASS') {
      const hasUsedCombatAction = actions.some(
        a => a.actionType === 'KNIFE' || a.actionType === 'SHIELD' || a.actionType === 'GUN'
      );
      if (hasUsedCombatAction) return false;
    }

    return true;
  };

  const addAction = () => {
    if (!selectedAction) return;

    if (selectedAction === 'PASS') {
      setActions([...actions, { playerId: currentPlayer.id, actionType: 'PASS' }]);
      setSelectedAction(null);
      return;
    }

    if (selectedAction === 'SHARE') {
      if (selectedTarget && shareAmount > 0 && shareAmount <= calculateRemainingMoney()) {
        setActions([
          ...actions,
          {
            playerId: currentPlayer.id,
            actionType: 'SHARE',
            targetId: selectedTarget,
            amount: shareAmount,
          },
        ]);
        setSelectedAction(null);
        setSelectedTarget(null);
        setShareAmount(0);
      }
      return;
    }

    if ((selectedAction === 'KNIFE' || selectedAction === 'GUN') && selectedTarget) {
      setActions([
        ...actions,
        { playerId: currentPlayer.id, actionType: selectedAction, targetId: selectedTarget },
      ]);
      setSelectedAction(null);
      setSelectedTarget(null);
      return;
    }

    if (selectedAction === 'SHIELD') {
      const targetId = selectedTarget || currentPlayer.id;
      setActions([
        ...actions,
        { playerId: currentPlayer.id, actionType: 'SHIELD', targetId },
      ]);
      setSelectedAction(null);
      setSelectedTarget(null);
      return;
    }
  };

  const removeAction = (index: number) => {
    setActions(actions.filter((_, i) => i !== index));
  };

  const submitTurn = () => {
    if (actions.length === 0) {
      // Default to PASS if no actions
      onSubmitActions([{ playerId: currentPlayer.id, actionType: 'PASS' }]);
    } else {
      onSubmitActions(actions);
    }
  };

  const remainingMoney = calculateRemainingMoney();

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-red-600 mb-2">{currentPlayer.name}</h1>
          <div className="text-3xl text-yellow-500">💰 ${remainingMoney}</div>
        </div>

        {/* Actions Queue */}
        <div className="bg-gray-900 border-2 border-red-900 rounded-lg p-6 mb-8 min-h-32">
          <h2 className="text-xl text-red-500 mb-4 font-bold">YOUR ACTIONS</h2>
          {actions.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No actions selected...</p>
          ) : (
            <div className="space-y-2">
              {actions.map((action, index) => (
                <div
                  key={index}
                  className="bg-black border border-red-800 rounded p-3 flex justify-between items-center"
                >
                  <span>
                    {action.actionType}
                    {action.targetId &&
                      ` → ${allPlayers.find(p => p.id === action.targetId)?.name}`}
                    {action.amount && ` ($${action.amount})`}
                  </span>
                  <button
                    onClick={() => removeAction(index)}
                    className="text-red-500 hover:text-red-400"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Selection */}
        <div className="bg-gray-900 border-2 border-red-900 rounded-lg p-6 mb-8">
          <h2 className="text-xl text-red-500 mb-4 font-bold">SELECT ACTION</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            {(['PASS', 'KNIFE', 'SHIELD', 'SHARE', 'GUN'] as ActionType[]).map(actionType => {
              const cost = ACTION_COSTS[actionType];
              const canUse = canUseAction(actionType);

              return (
                <button
                  key={actionType}
                  onClick={() => setSelectedAction(actionType)}
                  disabled={!canUse}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedAction === actionType
                      ? 'bg-red-600 border-red-400'
                      : canUse
                      ? 'bg-gray-800 border-gray-700 hover:border-red-600'
                      : 'bg-gray-800 border-gray-700 opacity-30'
                  }`}
                >
                  <div className="text-2xl mb-2">
                    {actionType === 'PASS' && '⏭️'}
                    {actionType === 'KNIFE' && '🔪'}
                    {actionType === 'SHIELD' && '🛡️'}
                    {actionType === 'SHARE' && '🤝'}
                    {actionType === 'GUN' && '🔫'}
                  </div>
                  <div className="font-bold">{actionType}</div>
                  <div className="text-sm text-gray-400">${cost}</div>
                </button>
              );
            })}
          </div>

          {/* Target Selection */}
          {selectedAction && selectedAction !== 'PASS' && (
            <div className="mb-6">
              <h3 className="text-lg text-red-400 mb-3">
                {selectedAction === 'SHIELD' ? 'PROTECT (Optional: Self if none)' : 'SELECT TARGET'}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {selectedAction === 'SHIELD' && (
                  <button
                    onClick={() => setSelectedTarget(currentPlayer.id)}
                    className={`p-3 rounded border-2 transition-all ${
                      selectedTarget === currentPlayer.id
                        ? 'bg-red-600 border-red-400'
                        : 'bg-gray-800 border-gray-700 hover:border-red-600'
                    }`}
                  >
                    {currentPlayer.name} (Self)
                  </button>
                )}
                {availablePlayers.map(player => (
                  <button
                    key={player.id}
                    onClick={() => setSelectedTarget(player.id)}
                    className={`p-3 rounded border-2 transition-all ${
                      selectedTarget === player.id
                        ? 'bg-red-600 border-red-400'
                        : 'bg-gray-800 border-gray-700 hover:border-red-600'
                    }`}
                  >
                    {player.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Share Amount */}
          {selectedAction === 'SHARE' && selectedTarget && (
            <div className="mb-6">
              <h3 className="text-lg text-red-400 mb-3">AMOUNT TO SHARE</h3>
              <input
                type="number"
                min="1"
                max={remainingMoney}
                value={shareAmount}
                onChange={(e) => setShareAmount(parseInt(e.target.value) || 0)}
                className="w-full bg-black border-2 border-red-900 text-white px-4 py-3 rounded focus:outline-none focus:border-red-600"
              />
            </div>
          )}

          {/* Add Action Button */}
          {selectedAction && (
            <button
              onClick={addAction}
              disabled={
                (selectedAction !== 'PASS' && selectedAction !== 'SHIELD' && !selectedTarget) ||
                (selectedAction === 'SHARE' && (!selectedTarget || shareAmount <= 0 || shareAmount > remainingMoney))
              }
              className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-700 disabled:opacity-50 text-white py-3 rounded-lg font-bold transition-all"
            >
              ADD ACTION
            </button>
          )}
        </div>

        {/* Submit Turn */}
        <button
          onClick={submitTurn}
          className="w-full bg-green-700 hover:bg-green-600 text-white py-4 rounded-lg text-xl font-bold transition-all transform hover:scale-105"
        >
          END TURN
        </button>
      </div>
    </div>
  );
}
