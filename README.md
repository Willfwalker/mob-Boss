# MOB BOSS - The Ultimate Survival Game

A horror-themed multiplayer strategy game built with Next.js, TypeScript, and Tailwind CSS.

## Overview

MOB BOSS is a turn-based survival game where players compete to be the last one standing. Use knives, shields, and guns strategically while managing your money to eliminate your rivals.

## Game Rules

### Objective
Be the LAST player alive. Eliminate rivals with knives, shields, and guns while managing your money.

### Setup
- Works best with 9-13 players
- Each player starts with $2
- Players take turns entering actions secretly

### Actions

1. **PASS** (Free)
   - Gain +$1 and end your turn
   - Only allowed as your first action, or after SHARE

2. **KNIFE** (Cost: $1)
   - Attack another player
   - Knives are blocked by shields

3. **SHIELD** (Cost: $2)
   - Protect yourself or another player from one knife
   - Does not protect against guns

4. **SHARE** (Free)
   - Give any amount of your money to another player
   - No cost

5. **GUN** (Cost: $5)
   - Instantly kill a player
   - Guns ignore all shields

### Action Order (Processing Priority)

Actions are resolved in this specific order each round:
1. **Pass** - Money gained immediately
2. **Share** - Money transferred
3. **Gun** - Kills processed
4. **Shield / Knife** - Processed in order submitted

**CRITICAL**: If you are shot by a gun, your remaining actions (knife, shield, or share) are cancelled because the gun action is processed first.

### Death & Money Distribution

A player dies if they are:
- Shot by a gun, OR
- The number of knives against them exceeds their shields

A dead player's money is split evenly among their killers (rounded down).

If all players die in the same round, no one wins.

## Running the Game

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to start playing.

### Production

```bash
npm run build
npm start
```

## Features

- Horror-themed UI with dark aesthetics
- Clean, simple animations
- Turn-based gameplay with action queuing
- Round summary and aftermath display
- Discussion phase between rounds
- Winner declaration screen

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first styling
- **React Hooks** - State management

## Game Flow

1. **Setup** - Players enter their names
2. **Playing** - Each alive player submits actions in turn
3. **Round Summary** - View deaths and money transfers
4. **Discussion** - Players can talk and strategize
5. **Repeat** - Until only one player remains

## Tips for Playing

- Alliances are NOT binding - betrayal is part of the game
- Manage your money carefully
- Remember the action order: guns are processed before shields
- Form temporary alliances but know when to strike

---

Built with Next.js and deployed on Vercel.
