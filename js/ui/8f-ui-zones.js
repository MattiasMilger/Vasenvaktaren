// =============================================================================
// 8f-ui-zones.js - Zone Selection, Descriptions, and Exploration UI
// =============================================================================

    // Helper: count unique caught species and total catchable species for a zone
UIController.prototype.getZoneCaughtAttributes = function(zoneId) {
        const zone = ZONES[zoneId];
        if (!zone) return { caught: 0, total: 0 };

        const spawns = zone.spawns === 'ALL' ? VASEN_LIST : zone.spawns;
        const spawnSet = new Set(spawns);

        const total = spawnSet.size;
        const caught = new Set(
            gameState.vasenCollection
                .map(v => v.speciesName)
                .filter(name => spawnSet.has(name))
        ).size;

        return { caught, total };
    };

    // Render zones
UIController.prototype.renderZones = function() {
    this.zoneList.innerHTML = '';

    ZONE_ORDER.forEach(zoneId => {
        const zone = ZONES[zoneId];
        const isUnlocked = gameState.isZoneUnlocked(zoneId);
        const isSelected = gameState.currentZone === zoneId;
        const isCleared = gameState.defeatedGuardians.has(zoneId);

        const zoneBtn = document.createElement('button');
        zoneBtn.className = `zone-item ${isUnlocked ? '' : 'locked'} ${isSelected ? 'selected' : ''} ${isCleared ? 'cleared' : ''}`;
        zoneBtn.disabled = !isUnlocked;

        if (isUnlocked) {
            const { caught, total } = this.getZoneCaughtAttributes(zoneId);
            const allCaught = caught === total;

            zoneBtn.innerHTML = `
                <span class="zone-name">${zone.name}</span>
                <span class="zone-level">Lvl ${zone.levelRange[0]}-${zone.levelRange[1]}</span>
                <span class="zone-caught ${allCaught ? 'zone-caught-complete' : ''}">${uiIcon('vasen', 14)}${caught}/${total} Väsen Tamed</span>
                ${isCleared ? `<span class="zone-status cleared">${uiIcon('swords', 14)}Guardian Defeated</span>` : '<span class="zone-status"></span>'}
            `;
            zoneBtn.onclick = () => this.selectZone(zoneId);
        } else {
            const prevZone = this.getPreviousZone(zoneId);
            zoneBtn.innerHTML = `
                <span class="zone-name">${zone.name}</span>
                <span class="zone-status locked">${uiIcon('lock', 14)}Defeat ${(prevZone && gameState.getGuardian(prevZone)?.name) || 'Guardian'} to unlock</span>
            `;
        }

        this.zoneList.appendChild(zoneBtn);
    });

    this.updateExploreButton();
    // Also refresh the Lore Book button tutorial glow (covers loading a save)
    this.updateLoreButtonGlow();
};


    // Get previous zone
UIController.prototype.getPreviousZone = function(zoneId) {
        const index = ZONE_ORDER.indexOf(zoneId);
        return index > 0 ? ZONE_ORDER[index - 1] : null;
    };

    // Select zone
UIController.prototype.selectZone = function(zoneId) {
        // The zone list stays visible during combat on wide screens. Changing
        // zone mid-fight would let a guardian win count for another zone.
        if (gameState.inCombat) {
            this.showMessage('You can\'t change zone in the middle of a battle.', 'error');
            return;
        }
        if (!gameState.isZoneUnlocked(zoneId)) return;
        gameState.currentZone = zoneId;

        // Update selection class without full re-render to avoid flash
        const zoneButtons = this.zoneList.querySelectorAll('.zone-item');
        ZONE_ORDER.forEach((id, index) => {
            if (zoneButtons[index]) {
                zoneButtons[index].classList.toggle('selected', id === zoneId);
            }
        });

        this.updateZoneDescription();
        this.updateExploreButton();
        gameState.saveGame();
    };

    // Update zone description
UIController.prototype.updateZoneDescription = function() {
        const zone = ZONES[gameState.currentZone];
        const guardian = gameState.getGuardian(gameState.currentZone);
        const expanded = !!this.zoneDescriptionExpanded;

        // The toggle row is only shown on phones (14-style-responsive.css),
        // where the description is collapsed under the zone list by default.
        // On larger screens the body is always visible and the toggle hidden.
        this.zoneDescription.classList.toggle('expanded', expanded);
        this.zoneDescription.innerHTML = `
            <button type="button" class="zone-desc-toggle" aria-expanded="${expanded}" onclick="ui.toggleZoneDescription()">
                <span class="zone-desc-toggle-label">About ${zone.name}</span>
                <span class="zone-desc-toggle-icon" aria-hidden="true">▾</span>
            </button>
            <div class="zone-desc-body">
                ${zone.image ? `<img src="${zone.image}" alt="${zone.name}" class="zone-image">` : ''}
                <h3>${zone.name}</h3>
                <p>${zone.description}</p>
                <div class="zone-meta">
                    <span>Level Range: ${zone.levelRange[0]} - ${zone.levelRange[1]}</span>
                    ${guardian ? `<span>${inlineIcon('swords')}Guardian: ${guardian.name} (Lvl ${guardian.level})</span>` : ''}
                </div>
            </div>
        `;
    };

    // Phones: expand/collapse the zone description under the zone list
UIController.prototype.toggleZoneDescription = function() {
        this.zoneDescriptionExpanded = !this.zoneDescriptionExpanded;
        this.zoneDescription.classList.toggle('expanded', this.zoneDescriptionExpanded);
        const toggle = this.zoneDescription.querySelector('.zone-desc-toggle');
        if (toggle) toggle.setAttribute('aria-expanded', String(this.zoneDescriptionExpanded));
    };

    // Update explore button
UIController.prototype.updateExploreButton = function() {
        const zone = ZONES[gameState.currentZone];
        const hasParty = gameState.party.some(p => p !== null);

        if (zone) {
            const compassIcon = uiIcon('compass', 18);
            this.exploreBtn.innerHTML = `${compassIcon}Explore <span class="btn-hint">(Lvl ${zone.levelRange[0]}-${zone.levelRange[1]})</span>`;
            this.exploreBtn.disabled = !hasParty || gameState.inCombat;

            // Explore tutorial - blink Explore button until the player has tamed
            // their first väsen. Derived purely from state on every call (no cached
            // this.exploreTutorialActive flag), so it can't be stripped prematurely.
            // Paused during combat (the button can't be pressed then, and the glow
            // would suggest it should be); endCombat()'s refreshUI() brings it back.
            this.exploreBtn.classList.toggle('tutorial-blink',
                !gameState.firstExploreTutorialShown && hasParty && !gameState.inCombat && this.areTipsEnabled());

            // Show/hide challenge button
            if (zone.guardian) {
                this.challengeBtn.style.display = 'flex';
                this.challengeBtn.innerHTML = `${uiIcon('swords', 18)}Challenge Guardian <span class="btn-hint">(Lvl ${zone.guardian.level})</span>`;
                this.challengeBtn.disabled = !hasParty || gameState.inCombat;
            } else if (gameState.currentZone === 'ZONE7') {
                // Show Endless Tower button in Ginnungagap
                this.challengeBtn.style.display = 'flex';
                this.challengeBtn.innerHTML = `${uiIcon('swords', 18)}Challenge Endless Tower <span class="btn-hint">(Starts at Lvl 30)</span>`;
                this.challengeBtn.disabled = !hasParty || gameState.inCombat;
            } else {
                this.challengeBtn.style.display = 'none';
            }
        }
    };

    // Show message
UIController.prototype.showMessage = function(text, type = 'info') {
        if (MESSAGE_SOUNDS[type]) Sound.play(MESSAGE_SOUNDS[type]);
        const messageContainer = document.getElementById('message-container');
        const message = document.createElement('div');
        message.className = `game-message ${type}`;
        message.innerHTML = text;
        messageContainer.appendChild(message);

        // Longer messages stay up longer (3-8 seconds), so they can be read
        const textLength = message.textContent.length;
        const duration = Math.min(8000, Math.max(3000, textLength * 50));
        setTimeout(() => {
            message.classList.add('fade-out');
            setTimeout(() => message.remove(), 300);
        }, duration);
    };
