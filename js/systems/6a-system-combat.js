// =============================================================================
// 6a-system-combat.js - Combat Class: Turn Flow, Actions and Combat Log
// =============================================================================
//
// The Combat class is spread over three files, extended through
// Combat.prototype in the same way as UIController and Game:
//   6a-system-combat.js          class definition, turn flow, player and enemy
//                                actions, knockout handling, experience, log helpers
//   6c-system-combat-skills.js   skill resolution, damage calculation and
//                                utility skill effects
//   6d-system-combat-passives.js rune effects and family passives
// =============================================================================

const COMBAT_TYPES = {
    WILD: 'wild',
    GUARDIAN: 'guardian',
    ENDLESS_WILD: 'endless_wild',
    ENDLESS_GUARDIAN: 'endless_guardian',
    ENDLESS_TOWER: 'endless_tower'
};

class Combat {
    constructor(playerTeam, enemyTeam, combatType = COMBAT_TYPES.WILD, onCombatEnd = null) {
        this.playerTeam = playerTeam;
        this.enemyTeam = enemyTeam;
        this.combatType = combatType;
        this.onCombatEnd = onCombatEnd;
        
        this.playerActive = null;
        this.enemyActive = null;
        this.playerActiveIndex = 0;
        this.enemyActiveIndex = 0;
        
        this.turnCount = 0;
        this.log = [];
        this.isOver = false;
        this.winner = null;

        this.playerTeamFreyasTears = 0;
        this.enemyTeamFreyasTears = 0;
        
        // Taming state
        this.giftsGiven = 0;
        this.correctItemGiven = false;
        this.canTame = combatType === COMBAT_TYPES.WILD;
        this.isWildEncounter = combatType === COMBAT_TYPES.WILD;
        
        
        // Enemy utility usage tracking (for AI)
        this.enemyUtilityUsage = new Map(); // "vasenId-skillName" -> count

        // Initial Bonus tracking (per side, per skill name)
        this.playerInitialBonusUsed = new Set();
        this.enemyInitialBonusUsed = new Set();
        
        // Callbacks for UI updates
        this.onLog = null;
        this.onUpdate = null;
        this.onHit = null;
        this.onAttack = null;
        this.onKnockoutSwap = null;
        this.onEnd = null;
        // Called once for each player väsen that is knocked out (after revives
        // had their chance), with (vasen, enemyActive). Used by Permadeath.
        this.onPlayerKnockout = null;
        this.reportedKnockouts = new Set();

        // Action state
        this.waitingForPlayerAction = true;
        this.turnInProgress = false;        // Between startTurn and the end of endTurn
        this.awaitingKnockoutSwap = false;  // Knockout swap prompt is open
        
        // Initialize active Väsen (the first one still standing, so a knocked-out
        // lead can never leave the combat without an active väsen)
        this.setPlayerActive(Math.max(0, playerTeam.findIndex(v => !v.isKnockedOut())));
        this.setEnemyActive(0);

        // Defer initial passives to allow UI to set up loggers
        setTimeout(() => {
            this.runEntryEffects(true);
            if (this.onUpdate) this.onUpdate();
        }, 50);
    }

    // Entering-the-battlefield effects outside a turn: at combat start, and for
    // the new enemy on each later Endless Tower floor (playerEnters = false when
    // the player's väsen is already on the field).
    runEntryEffects(playerEnters) {
        const enemy = this.enemyActive;
        if (playerEnters) {
            this.applyFamilyPassive('onEnterBattlefield', { vasen: this.playerActive, isPlayer: true });
        }
        // An entry strike (Dagaz + Thurs) may already have knocked out the enemy
        if (!enemy.isKnockedOut()) {
            this.applyFamilyPassive('onEnterBattlefield', { vasen: enemy, isPlayer: false });
        }
        this.resolveOutOfTurnKnockouts();
    }
    
    // Execute player action (dispatcher method)
    executePlayerAction(action) {
        if (!action || !action.type) return null;
        if (!this.canTakePlayerAction(action.type)) return null;

        // Disable player input immediately
        this.waitingForPlayerAction = false;
        
        let result = null;

        // Last action taken this combat (a pass in a row skips the Pass confirmation)
        this.lastPlayerActionType = action.type;

        switch (action.type) {
            case 'skill':
                // Get ally target if specified
                let allyTarget = null;
                if (action.targetAllyIndex !== undefined) {
                    allyTarget = this.playerTeam[action.targetAllyIndex];
                }
                result = this.playerUseSkill(action.skillName, allyTarget);
                break;
            case 'swap':
                result = this.playerSwap(action.targetIndex);
                break;
            case 'offer':
                result = this.offerItem(action.itemId);
                break;
            case 'interrogate':
                result = this.interrogate(action.freeTurn === true);
                break;
            case 'pass':
                result = this.playerPass();
                break;
            case 'surrender':
                result = this.surrender(action.leaveBehind !== false);
                break;
            default:
                console.error('Unknown action type:', action.type);
                this.waitingForPlayerAction = true; // Re-enable on error
                return null;
        }
        
        // Re-enable player input after delay (if combat is not over)
        setTimeout(() => {
            if (!this.isOver) {
                this.waitingForPlayerAction = true;
                if (this.onUpdate) {
                    this.onUpdate();
                }
            }
        }, GAME_CONFIG.COMBAT_INPUT_DELAY);
        
        return result;
    }
    
    // Whether the player may act right now. Buttons are disabled at other times,
    // but this is checked here too so no route (keyboard focus behind a modal,
    // a dialogue confirmed late) can act on a finished fight, during the
    // knockout swap prompt, or with a knocked-out väsen.
    // Fleeing is allowed between turns as well (it needs no input delay), but
    // never once the fight is over (e.g. the pause between tower floors).
    canTakePlayerAction(type) {
        if (this.isOver || this.awaitingKnockoutSwap) return false;
        if (type === 'surrender') return true;
        return this.waitingForPlayerAction && !!this.playerActive && !this.playerActive.isKnockedOut();
    }

    // Set player's active Väsen.
    // isSwap: a voluntary swap (Oknytt Tag Team, swap sickness).
    // entersBattlefield: run the "entering the battlefield" effects (Ande,
    // Dagaz bindrunes). True for swaps and knockout replacements; false only
    // for the initial setup, whose entry effects the constructor runs once the
    // UI is ready.
    setPlayerActive(index, isSwap = false, entersBattlefield = isSwap) {
        return this.setActive(true, index, isSwap, entersBattlefield);
    }

    // Set enemy's active Väsen (same parameters as setPlayerActive)
    setEnemyActive(index, isSwap = false, entersBattlefield = isSwap) {
        return this.setActive(false, index, isSwap, entersBattlefield);
    }

    setActive(isPlayer, index, isSwap, entersBattlefield) {
        const team = this.getTeam(isPlayer);
        const vasen = team[index];
        if (!vasen || vasen.isKnockedOut()) return false;
        const outgoing = isPlayer ? this.playerActive : this.enemyActive;

        // Handle Oknytt passive for outgoing Väsen
        if (isSwap && outgoing && outgoing.species.family === FAMILIES.OKNYTT) {
            this.applyFamilyPassive('onSwapOut', { vasen: outgoing, incomingVasen: vasen, isPlayer });
        }

        if (outgoing) {
            outgoing.combatFlags.hasSwapSickness = false;
            outgoing.combatFlags.dagazBonusRoundsLeft = 0; // left the battlefield
        }

        if (isPlayer) {
            this.playerActive = vasen;
            this.playerActiveIndex = index;
        } else {
            this.enemyActive = vasen;
            this.enemyActiveIndex = index;
        }

        // Fresh on the battlefield. Entering mid-turn (swap, knockout replacement)
        // must not use up the first round: endTurn skips it once (enteredThisTurn).
        // Only a player swap causes swap sickness, as before.
        if (isSwap && isPlayer) vasen.combatFlags.hasSwapSickness = true;
        vasen.combatFlags.isFirstRound = true;
        vasen.combatFlags.turnsOnField = 0;
        vasen.combatFlags.dagazBonusRoundsLeft = 0;
        vasen.combatFlags.enteredThisTurn = this.turnInProgress === true;

        if (entersBattlefield) {
            this.applyFamilyPassive('onEnterBattlefield', { vasen, isPlayer });
        }

        return true;
    }
    
    // Add to combat log
    addLog(message, type = 'info') {
        this.log.push({ message, type, turn: this.turnCount });
        if (this.log.length > GAME_CONFIG.MAX_COMBAT_LOG) {
            this.log.shift();
        }
        // Call UI callback if set
        if (this.onLog) {
            this.onLog(message, type);
        }
    }
    
    // Start a new turn
    startTurn() {
        this.turnInProgress = true;
        this.turnCount++;
        this.addLog(`Turn ${this.turnCount} begins.`, 'turn');
    }
    
    // End turn (refill megin, clear flags)
    endTurn() {
        // Snapshot pre-refill megin values so the combat log can report the
        // TOTAL megin gained this turn (base refill + any Freya's Tears bonus
        // refill applied further below), rather than just the base amount.
        const allCombatants = [...this.playerTeam, ...this.enemyTeam];
        const meginBeforeRefill = new Map();
        allCombatants.forEach(v => meginBeforeRefill.set(v.id, v.currentMegin));

        // Refill megin for all team members (base refill only)
        allCombatants.forEach(v => {
            if (!v.isKnockedOut()) {
                v.refillMegin();
            }
        });

        // Freya's Tears: apply heal + extra megin refill to active combatants
        const teams = [
            { vasen: this.playerActive, teamFlag: 'playerTeamFreyasTears', teamName: 'your team' },
            { vasen: this.enemyActive, teamFlag: 'enemyTeamFreyasTears', teamName: 'the opposing team' }
        ];
        
        teams.forEach(team => {
            if (this[team.teamFlag] > 0 && team.vasen && !team.vasen.isKnockedOut()) {
                const vasen = team.vasen;

                // 1. Log Freya's Tears effect first
                this.addLog(`Freya's Tears rain on ${vasen.getDisplayName()}`, 'status');

                // Health refill
                const healAmount = Math.floor(vasen.maxHealth * GAME_CONFIG.FREYASTEARS_HEALTH_REFILL_PERCENT);
                if (healAmount > 0) {
                    vasen.heal(healAmount);
                    // 2. Log gained health right after
                    this.logHealthGained(vasen, healAmount, 'heal');
                }

                // Megin refill
                for (let i = 1; i < GAME_CONFIG.FREYASTEARS_MEGIN_MULTIPLIER; i++) {
                    vasen.refillMegin();
                }
            }
        });

        // Report TOTAL megin gained this turn per väsen
        // (base refill plus any Freya's Tears bonus refill applied above).
        allCombatants.forEach(v => {
            if (!v.isKnockedOut()) {
                const gained = v.currentMegin - (meginBeforeRefill.get(v.id) || 0);
                if (gained > 0) {
                    this.addLog(`${v.getDisplayName()} gained ${gained} Megin!`, 'megin');
                }
            }
        });
        
        // Decrement Freya's Tears counter at the end of the turn
        if (this.playerTeamFreyasTears > 0) {
            this.playerTeamFreyasTears--;
            if (this.playerTeamFreyasTears === 0) {
                this.addLog(`Freya's Tears have dried up for your team.`, 'status');
            }
        }
        if (this.enemyTeamFreyasTears > 0) {
            this.enemyTeamFreyasTears--;
            if (this.enemyTeamFreyasTears === 0) {
                this.addLog(`Freya's Tears have dried up for the opposing team.`, 'status');
            }
        }
        
        // Clear swap sickness and temporary flags. Dagaz + Jera: a väsen whose
        // first round just ended keeps the Dagaz bonus for the remaining
        // RUNE_BIND_DAGAZ_JERA_ROUNDS - 1 rounds, counted down here each round.
        // Rotvälta: whether the opponent attacked is decided anew each turn
        allCombatants.forEach(v => { v.combatFlags.wasAttackedThisTurn = false; });

        [this.playerActive, this.enemyActive].forEach(v => {
            if (!v) return;
            v.combatFlags.hasSwapSickness = false;
            // Entered during this turn: its first round is the next one
            if (v.combatFlags.enteredThisTurn) {
                v.combatFlags.enteredThisTurn = false;
                return;
            }
            if (v.combatFlags.isFirstRound) {
                v.combatFlags.dagazBonusRoundsLeft = hasDagazExtendedBindRune(v)
                    ? Math.max(0, GAME_CONFIG.RUNE_BIND_DAGAZ_JERA_ROUNDS - 1)
                    : 0;
            } else if (v.combatFlags.dagazBonusRoundsLeft > 0) {
                v.combatFlags.dagazBonusRoundsLeft--;
            }
            v.combatFlags.isFirstRound = false;
        });
        // From here on, a väsen placed on the battlefield (e.g. picked in the
        // knockout swap prompt) enters before the next turn, not during this one
        this.turnInProgress = false;
        
        // turnsOnField is incremented now that this turn has fully completed,
        // so it represents turns fully completed on the battlefield. The
        // Odjur passive check runs immediately after, using the updated
        // count, so the buff is already active by the time the UI re-renders
        // for the next turn's planning phase (before any action is taken).
        if (this.playerActive) {
            this.playerActive.combatFlags.turnsOnField++;
        }
        if (this.enemyActive) {
            this.enemyActive.combatFlags.turnsOnField++;
        }

        this.applyFamilyPassive('onTurnEnd', { vasen: this.playerActive, isPlayer: true });
        this.applyFamilyPassive('onTurnEnd', { vasen: this.enemyActive, isPlayer: false });

        this.reportPlayerKnockouts();

        // Check for combat end
        this.checkCombatEnd();

        // Checkpoint for Ragnarök saves (see Game.checkpointModeCombat)
        if (!this.isOver && this.onTurnEnd) {
            this.onTurnEnd();
        }
        
        // Update UI
        if (this.onUpdate) {
            this.onUpdate();
        }
        
        // Handle combat end with delay to allow death animations to complete
        if (this.isOver && this.onEnd) {
            setTimeout(() => {
                this.onEnd(this.getCombatResult());
            }, GAME_CONFIG.COMBAT_END_ANIMATION_DELAY);
        }
    }
    
    // Get combat result
    getCombatResult() {
        const isVictory = this.winner === 'player';
        // A tie is a double knockout: the enemy is declared the winner by checkCombatEnd(),
        // but the enemy team has also been fully knocked out. Display-only flag, no other behavior changes.
        const isTie = this.winner === 'enemy' && !this.enemyTeam.some(v => !v.isKnockedOut());
        return {
            victory: isVictory,
            tie: isTie,
            tamed: isVictory && this.correctItemGiven && this.canTame,
            surrendered: false,
            tamedVasen: this.correctItemGiven && this.canTame ? this.enemyTeam[0] : null,
            // Experience is awarded (and shown) by the victory handlers in 9b/9c
            message: isVictory ? 'Victory!' : (isTie ? 'Both sides fell at the same moment. The battle ends in a tie.' : 'Your party has been defeated!')
        };
    }
    
    // Check if combat is over
    checkCombatEnd() {
        const playerAlive = this.playerTeam.some(v => !v.isKnockedOut());
        const enemyAlive = this.enemyTeam.some(v => !v.isKnockedOut());
        
        if (!playerAlive) {
            this.isOver = true;
            this.winner = 'enemy';
            this.addLog(`${this.playerActive.getDisplayName()} has fainted! You lost and ran away!`, 'defeat');
        } else if (!enemyAlive) {
            this.isOver = true;
            this.winner = 'player';
            this.addLog('Victory!', 'victory');
        }
        
        return this.isOver;
    }
    
    // Player action: use skill
    playerUseSkill(skillName, allyTarget = null) {
        if (this.isOver) return null;

        const skill = ABILITIES[skillName];
        if (!skill) return null;

        const meginCost = this.playerActive.getEffectiveSkillMeginCost(skillName);
        if (this.playerActive.currentMegin < meginCost) {
            this.addLog('Not enough Megin.', 'error');
            return null;
        }

        this.startTurn();

        const enemyAction = this.getEnemyAction();
        const enemySkill = ABILITIES[enemyAction.skill];

        // Pre-calculation step for Rotvalta
        if (skill.retaliationBonus && isSkillDamaging(enemyAction.skill)) {
            this.playerActive.combatFlags.wasAttackedThisTurn = true;
        }
        if (enemySkill && enemySkill.retaliationBonus && isSkillDamaging(skillName)) {
            this.enemyActive.combatFlags.wasAttackedThisTurn = true;
        }

        // Determine turn order based on priority
        const playerPriority = skill.priority || 0;
        const enemyPriority = (enemySkill ? enemySkill.priority : 0) || 0;

        let playerFirst = true;
        // Swap has highest priority: an enemy swap resolves before the player's
        // skill, so the incoming Väsen takes the hit (mirrors playerSwap).
        if (enemyAction.type === 'swap' || enemyPriority > playerPriority) {
            playerFirst = false;
        }

        const results = { player: null, enemy: null };

        if (playerFirst) {
            results.player = this.executeSkill(this.playerActive, this.enemyActive, skillName, true, allyTarget);
            if (!this.enemyActive.isKnockedOut()) {
                results.enemy = this.executeEnemyAction(enemyAction);
            }
        } else {
            results.enemy = this.executeEnemyAction(enemyAction);
            if (!this.playerActive.isKnockedOut()) {
                results.player = this.executeSkill(this.playerActive, this.enemyActive, skillName, true, allyTarget);
            }
        }

        this.handlePostTurn(results);
        this.endTurn();

        return results;
    }
    
    // Player action: swap
    playerSwap(index) {
        if (this.isOver) return null;
        
        const target = this.playerTeam[index];
        if (!target || target.isKnockedOut() || target === this.playerActive) {
            return null;
        }
        
        this.startTurn();
        
        // Swap has highest priority
        this.addLog(`${target.getDisplayName()} enters the fray!`, 'swap');
        this.setPlayerActive(index, true);
        
        // Enemy still acts (unless an entry strike's Thurs reflection knocked
        // out the incoming väsen; executeEnemyAction skips a knocked-out enemy)
        const results = { player: { action: 'swap' }, enemy: null };
        if (!this.playerActive.isKnockedOut()) {
            results.enemy = this.executeEnemyAction(this.getEnemyAction());
        }
        
        this.handlePostTurn(results);
        this.endTurn();
        
        return results;
    }
    
    // Player action: pass
    playerPass() {
        if (this.isOver) return null;
        
        this.startTurn();
        this.addLog(`${this.playerActive.getDisplayName()} waits.`, 'pass');
        
        const enemyAction = this.getEnemyAction();
        const results = { player: { action: 'pass' }, enemy: null };
        results.enemy = this.executeEnemyAction(enemyAction);
        
        this.handlePostTurn(results);
        this.endTurn();
        
        return results;
    }
    
    // Player action: offer item
    offerItem(itemId) {
        const itemName = TAMING_ITEMS[itemId] ? TAMING_ITEMS[itemId].name : itemId;
        if (!this.canTame) {
            this.addLog('This Väsen can not be tamed!', 'error');
            if (this.onUpdate) this.onUpdate();
            return { success: false, correct: false };
        }
        
        if (this.giftsGiven >= GAME_CONFIG.MAX_OFFERS_PER_COMBAT) {
            return { success: false, correct: false };
        }
        
        if (this.correctItemGiven) {
            return { success: false, correct: false };
        }
        
        this.giftsGiven++;
        this.addLog(`<span class="taming-item">${itemName}</span> was offered to ${this.enemyActive.getDisplayName()}.`, 'gift');
        
        const isCorrect = isCorrectTamingItem(itemId, this.enemyActive.speciesName);
        const enemyName = this.enemyActive.getDisplayName(); // Get the name for the dialogue
        
        if (isCorrect) {
            this.correctItemGiven = true;
            // "Name: line" format lets the UI bold the speaker's name
            this.addLog(`${enemyName}: Thanks, I love this item, and I need nothing more. But you have to prove yourself worthy before I join you. Go ahead and try to defeat me.`, 'dialogue');
        } else {
            this.addLog(`${enemyName}: What am I supposed to do with this?`, 'dialogue');
        }
        
        if (this.onUpdate) this.onUpdate();
        
        return { success: true, correct: isCorrect };
    }
    
    // Player action: Interrogate
    // freeTurn: new-player tutorial - the enemy skips its action this turn.
    interrogate(freeTurn = false) {
        if (this.isOver) return null;

        this.startTurn();

        // 1. Get correct names
        // Escaped: the log is HTML, and names come from the player or a loaded save file
        const playerName = escapeAttr(typeof gameState !== 'undefined' ? (gameState.playerName || "Väktare") : "Väktare");
        const enemyName = this.enemyActive.getDisplayName();
        const tamingItem = TAMING_ITEMS[this.enemyActive.species.tamingItem]?.name;

        // 2. Enemy acts (player passes), unless this is the tutorial's free turn
        const results = { player: { action: 'interrogate' }, enemy: null };
        if (freeTurn) {
            this.addLog(`${enemyName} is curious and waits to hear what you have to say.`, 'status');
        } else {
            const enemyAction = this.getEnemyAction();
            results.enemy = this.executeEnemyAction(enemyAction);
        }
        
        // 3. Resolve the rest of the turn first (knockouts, megin refill, Freya's
        //    Tears...) so the dialogue is always the last thing logged this turn.
        this.handlePostTurn(results);
        this.endTurn();
        if (this.isOver) return results;

        // 4. Add the dialogue with Colons so the UI can bold the names.
        //    The reply follows shortly after, but before player input is
        //    re-enabled (COMBAT_INPUT_DELAY), so it can't slip into the next turn.
        this.addLog(`${playerName}: Tell me, ${enemyName}, what do you desire most?`, 'dialogue');
        setTimeout(() => {
            if (this.isOver) return;
            this.addLog(`${enemyName}: If you must know, <span class="taming-item">${tamingItem}</span> is what I desire most.`, 'dialogue');
        }, 600);

        return results;
    }
    
    // Player action: surrender (shown to the player as "Flee"). leaveBehind:
    // the väsen on the field stays behind to cover the retreat and is knocked
    // out (Ragnarök Mode rules apply to it like any knockout). Whether it does
    // is decided by the flee's strike (Game.getNextStrike, 9g-game-modes.js);
    // the rest of the cost is applied by the combat type's ending.
    surrender(leaveBehind = true) {
        if (this.isOver) return null;
        this.isOver = true;
        this.winner = 'enemy';
        this.fleeing = true;
        if (leaveBehind && this.playerActive && !this.playerActive.isKnockedOut()) {
            this.addLog(`${this.playerActive.getDisplayName()} stays behind to cover the retreat!`, 'surrender');
            this.playerActive.currentHealth = 0;
            this.reportPlayerKnockouts();
        }
        this.addLog('You flee. Your party withdraws.', 'surrender');
        
        if (this.onUpdate) {
            this.onUpdate();
        }
        
        if (this.onEnd) {
            this.onEnd({ surrendered: true, victory: false });
        }
        
        return { surrendered: true };
    }
    

    // --- Shared combat log messages ---

    logRuneActivated(vasen, runeId) {
        this.addLog(`${vasen.getDisplayName()}'s ${RUNES[runeId].symbol} ${RUNES[runeId].name} was activated!`, 'rune');
    }

    logBindRuneActivated(vasen, bindRune) {
        this.addLog(`${vasen.getDisplayName()}'s Bindrune ${bindRune.symbols} ${bindRune.names} was activated!`, 'rune');
    }

    logHealthGained(vasen, amount, type) {
        this.addLog(`${vasen.getDisplayName()} gained <span style="color: var(--color-positive-soft); font-weight: 700;">${amount} health</span>!`, type);
    }

    // Only potent and weak hits are announced; neutral hits stay silent
    logMatchup(matchup) {
        if (matchup === 'POTENT') {
            this.addLog('Potent hit!', 'potent');
        } else if (matchup === 'WEAK') {
            this.addLog('Weak hit!', 'weak');
        }
    }

    // Logs an attribute stage change. The sign of `change` picks "raised" / "lowered"
    // and the buff / debuff log style; `prefix` is prepended (e.g. "Initial bonus! ").
    // Pass the actual change: nothing is logged when the stage did not move (capped).
    logStageChange(vasen, stat, change, prefix = '') {
        if (!change) return;
        const raised = change > 0;
        this.addLog(`${prefix}${vasen.getDisplayName()}'s ${stat} was ${raised ? 'raised' : 'lowered'} by ${Math.abs(change)} ${pluralizeStage(change)}!`, raised ? 'buff' : 'debuff');
    }

    // --- Team helpers ---

    // The team on the given side (the player's team or the opposing team)
    getTeam(isPlayer) {
        return isPlayer ? this.playerTeam : this.enemyTeam;
    }

    // Get enemy action using AI
    getEnemyAction() {
        const ai = new EnemyAI(this, this.combatType !== COMBAT_TYPES.WILD);
        return ai.chooseAction();
    }
    
    // Execute enemy action
    executeEnemyAction(action) {
        if (this.enemyActive.isKnockedOut()) return null;
        
        if (action.type === 'swap') {
            const index = this.enemyTeam.indexOf(action.target);
            if (index !== -1) {
                this.addLog(`The Guardian calls forth ${action.target.getDisplayName()}!`, 'swap');
                this.setEnemyActive(index, true);
                return { action: 'swap', target: action.target };
            }
        }
        
        if (action.type === 'skill') {
            // Track utility usage for AI
            const skill = ABILITIES[action.skill];
            if (skill && skill.type === ATTACK_TYPES.UTILITY) {
                this.trackEnemyUtilityUsage(this.enemyActive, action.skill);
            }

            // Use the pre-selected ally target chosen by the AI, if present
            const allyTarget = action.selectedAllyTarget || null;
            return this.executeSkill(this.enemyActive, this.playerActive, action.skill, false, allyTarget);
        }
        
        return null;
    }
    
    // Report each newly knocked-out player väsen once to onPlayerKnockout.
    // Runs after the turn's hits, so a väsen revived by Deathless is not reported.
    reportPlayerKnockouts() {
        if (!this.onPlayerKnockout) return;
        this.playerTeam.forEach(vasen => {
            if (vasen.isKnockedOut() && !this.reportedKnockouts.has(vasen.id)) {
                this.reportedKnockouts.add(vasen.id);
                this.onPlayerKnockout(vasen, this.enemyActive);
            }
        });
    }

    // Handle post-turn effects and knockouts
    handlePostTurn(results) {
        this.reportPlayerKnockouts();

        // Handle player knockout
        if (this.playerActive && this.playerActive.isKnockedOut() && this.handlePlayerKnockout()) return;

        // Handle enemy knockout
        if (this.enemyActive && this.enemyActive.isKnockedOut()) {
            const aliveTeam = this.enemyTeam.filter(v => !v.isKnockedOut());
            if (aliveTeam.length > 0) {
                // Auto swap to next enemy
                const nextIndex = this.enemyTeam.findIndex(v => !v.isKnockedOut());
                if (nextIndex !== -1) {
                    this.addLog(`The enemy sends out ${this.enemyTeam[nextIndex].getDisplayName()}!`, 'swap');
                    this.setEnemyActive(nextIndex, true);
                }
            }
        }

        // Entry effects resolved above can knock out the player's väsen after
        // the first check: the incoming enemy's entry strike (Dagaz + Thurs), or
        // a Thurs reflection against a replacement picked right away. The
        // awaitingKnockoutSwap guard keeps an open prompt from being asked twice.
        if (this.playerActive && this.playerActive.isKnockedOut()) {
            this.reportPlayerKnockouts();
            this.handlePlayerKnockout();
        }
    }

    // The player's active väsen is knocked out: end the combat if a side is
    // wiped out, otherwise ask the player for a replacement. Returns true if
    // the combat ended.
    handlePlayerKnockout() {
        const aliveTeam = this.playerTeam.filter(v => !v.isKnockedOut());
        const enemyAliveTeam = this.enemyTeam.filter(v => !v.isKnockedOut());
        // Either team wiped out (incl. both at once): combat ends
        if (aliveTeam.length === 0 || enemyAliveTeam.length === 0) {
            this.checkCombatEnd();
            return true;
        }

        // Need to swap - call UI to show swap modal. The prompt may answer right
        // away (one ally left, auto battle) or after the turn has ended.
        if (this.onKnockoutSwap && !this.awaitingKnockoutSwap) {
            this.awaitingKnockoutSwap = true;
            this.onKnockoutSwap((index) => {
                this.awaitingKnockoutSwap = false;
                const incoming = this.playerTeam[index];
                if (!incoming || incoming.isKnockedOut()) return;
                this.addLog(`${incoming.getDisplayName()} enters the fray!`, 'swap');
                // No swap sickness for a forced swap, but it does enter the battlefield
                this.setPlayerActive(index, false, true);
                // Picked after the turn ended: an entry strike's knockouts need resolving here
                // (during a turn, handlePostTurn resolves them)
                if (!this.turnInProgress) this.resolveOutOfTurnKnockouts();
                if (this.onUpdate) this.onUpdate();
            });
        }
        return false;
    }

    // Knockouts caused outside a turn (an entry strike at combat start): bring
    // in replacements and end the combat if a side is wiped out, as a turn would.
    resolveOutOfTurnKnockouts() {
        if (this.isOver) return;
        if (!this.playerActive.isKnockedOut() && !this.enemyActive.isKnockedOut()) return;
        this.handlePostTurn({});
        if (!this.isOver) this.checkCombatEnd();
        if (this.isOver && this.onEnd) {
            setTimeout(() => {
                this.onEnd(this.getCombatResult());
            }, GAME_CONFIG.COMBAT_END_ANIMATION_DELAY);
        }
    }
    
    // Get alive player team members for swap
    getAlivePlayerTeam() {
        return this.playerTeam.filter(v => !v.isKnockedOut() && v !== this.playerActive);
    }
    
    // Check if taming conditions are met
    canBeTamed() {
        return this.canTame && 
               this.correctItemGiven && 
               this.winner === 'player';
    }
    
    // Get how many times an enemy has used a specific utility skill
    getEnemyUtilityUsageCount(vasen, skillName) {
        const key = `${vasen.id}-${skillName}`;
        return this.enemyUtilityUsage.get(key) || 0;
    }
    
    // Track enemy utility skill usage
    trackEnemyUtilityUsage(vasen, skillName) {
        const key = `${vasen.id}-${skillName}`;
        const currentCount = this.enemyUtilityUsage.get(key) || 0;
        this.enemyUtilityUsage.set(key, currentCount + 1);
    }
}
