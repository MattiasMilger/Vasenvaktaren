// =============================================================================
// 8d-ui-runes.js - Rune Inventory Management
// =============================================================================

// =============================================================================
// Rune equip tutorial: shown once the player owns a rune that no väsen wears
// while a party väsen has a free rune slot (typically the first rune found
// after the starter's own). It waits until the new-player tutorials and the
// Lore Book glow are done, so only one tutorial glows at a time, and ends on
// the first successful equip (gameState.runeEquipTutorialShown).
// Glow path: Runes tab -> an unequipped rune -> Equip to Väsen -> a party
// väsen with a free slot.
// The tip in the Rune Discovered dialogue is shown once, when the rune is
// found, so it doesn't wait for the Lore Book glow (forDialogueTip); the
// glows still do. Auto Runes only completes the tutorial when it equips a
// rune that wasn't worn before (8e-ui-party.js).
// =============================================================================
UIController.prototype.isRuneEquipTutorialActive = function(forDialogueTip = false) {
    if (gameState.runeEquipTutorialShown || !this.areTipsEnabled()) return false;
    if (gameState.inCombat) return false;
    if (!gameState.firstCombatTutorialShown || !gameState.firstExploreTutorialShown) return false;
    if (!forDialogueTip && this.isLoreBookTutorialActive()) return false;
    return !!this.getRuneTutorialRune() && gameState.party.some(v => this.hasFreeRuneSlot(v));
};

UIController.prototype.hasFreeRuneSlot = function(vasen) {
    return !!vasen && vasen.runes.filter(r => r !== null).length < vasen.getRuneSlotCount();
};

// The rune the tutorial points at: the first owned rune (Futhark order) that
// no väsen wears, preferring one that a party väsen with a free slot would
// benefit from (so the tutorial doesn't teach equipping a rune that does
// nothing, e.g. Laguz with no Water attacks)
UIController.prototype.getRuneTutorialRune = function() {
    const unworn = RUNE_LIST.filter(runeId => gameState.collectedRunes.has(runeId) && !this.findRuneEquippedTo(runeId));
    const useful = unworn.find(runeId => gameState.party.some(v =>
        this.hasFreeRuneSlot(v) && getValidRunesForVasen(v).includes(runeId)));
    return useful || unworn[0] || null;
};

// Glow on the Runes tab button while the tutorial is active and the tab is not open
UIController.prototype.updateRuneTabGlow = function() {
    const btn = document.getElementById('tab-runes');
    if (!btn) return;
    btn.classList.toggle('tutorial-blink', this.currentTab !== 'runes' && this.isRuneEquipTutorialActive());
};

UIController.prototype.renderRuneInventory = function() {
    const container = this.tabContents.runes;
    container.innerHTML = '';

    if (gameState.collectedRunes.size === 0) {
        container.innerHTML = '<p class="empty-message">You have no runes yet. Explore to find them.</p>';
        return;
    }

    if (!this.runeSortOrder) {
        const savedRuneSortOrder = localStorage.getItem('runeSortOrder');
        this.runeSortOrder = savedRuneSortOrder !== null ? savedRuneSortOrder : 'futhark';
    }

    const sortMenu = document.createElement('div');
    sortMenu.className = 'vasen-sort-controls'; // Re-use vasen style
    sortMenu.innerHTML = `
        <label for="rune-sort-select">${uiIcon('sort', 14)}Sort:</label>
        <select id="rune-sort-select" class="vasen-sort-select">
            <option value="futhark" ${this.runeSortOrder === 'futhark' ? 'selected' : ''}>Futhark</option>
            <option value="equipped" ${this.runeSortOrder === 'equipped' ? 'selected' : ''}>Equipped</option>
        </select>
    `;
    container.appendChild(sortMenu);

    sortMenu.querySelector('#rune-sort-select').onchange = (e) => {
        this.runeSortOrder = e.target.value;
        localStorage.setItem('runeSortOrder', this.runeSortOrder);
        this.renderRuneInventory();
    };

    let runesToRender = RUNE_LIST.filter(runeId => gameState.collectedRunes.has(runeId));
    
    if (!gameState.favoriteRunes) gameState.favoriteRunes = new Set();

    runesToRender.sort((a, b) => {
        const aFav = gameState.favoriteRunes.has(a) ? 1 : 0;
        const bFav = gameState.favoriteRunes.has(b) ? 1 : 0;
        if (bFav !== aFav) return bFav - aFav;

        if (this.runeSortOrder === 'equipped') {
            const aEquipped = this.findRuneEquippedTo(a) ? 1 : 0;
            const bEquipped = this.findRuneEquippedTo(b) ? 1 : 0;
            if (bEquipped !== aEquipped) {
                return bEquipped - aEquipped;
            }
        }

        return RUNE_LIST.indexOf(a) - RUNE_LIST.indexOf(b);
    });

    // Rune equip tutorial: a tip above the grid and a glow on the rune to equip
    const tutorialRune = this.isRuneEquipTutorialActive() ? this.getRuneTutorialRune() : null;
    if (tutorialRune) {
        const tip = document.createElement('div');
        tip.innerHTML = this.getTipHTML('<strong>Runes</strong> give the väsen wearing them extra effects in combat. Each väsen can wear <strong>two runes</strong>, and together they form a bindrune. Click a rune that is not equipped, then choose <strong>Equip to Väsen</strong>.');
        container.appendChild(tip.firstElementChild);
    }

    const grid = document.createElement('div');
    grid.className = 'rune-grid';

    runesToRender.forEach(runeId => {
        const rune = RUNES[runeId];
        const equippedTo = this.findRuneEquippedTo(runeId);
        const isFavorite = gameState.favoriteRunes.has(runeId);

        const card = document.createElement('div');
        card.className = runeId === tutorialRune ? 'rune-card tutorial-blink' : 'rune-card';
        card.innerHTML = `
            <button class="favorite-toggle ${isFavorite ? 'active' : ''}">${isFavorite ? '★' : '☆'}</button>
            <span class="rune-card-symbol">${rune.symbol}</span>
            <div class="rune-card-info">
                <span class="rune-card-name">${rune.name}</span>
                <span class="rune-card-effect">${rune.effect}</span>
                ${equippedTo ? `<span class="rune-card-equipped">${inlineIcon('equip')}Equipped to ${equippedTo.getDisplayName()}</span>` : ''}
            </div>
        `;

        card.querySelector('.favorite-toggle').onclick = (e) => {
            e.stopPropagation();
            if (gameState.favoriteRunes.has(runeId)) {
                gameState.favoriteRunes.delete(runeId);
            } else {
                gameState.favoriteRunes.add(runeId);
            }
            this.renderRuneInventory();
        };

        card.onclick = () => this.showRuneOptions(runeId);

        grid.appendChild(card);
    });

    container.appendChild(grid);
};

UIController.prototype.findRuneEquippedTo = function(runeId) {
    return gameState.vasenCollection.find(v => v.runes.includes(runeId));
};

UIController.prototype.showRuneOptions = function(runeId) {
    const rune = RUNES[runeId];
    const equippedTo = this.findRuneEquippedTo(runeId);

    let message = `<p class="rune-flavor">${rune.flavor}</p><hr class="rune-divider"><p class="rune-effect">${rune.effect}</p>`;
    if (equippedTo) {
        message += `<p>Currently equipped to <strong>${equippedTo.getDisplayName()}</strong></p>`;
    }

    this.showDialogue(
        `${rune.symbol} ${rune.name}`,
        message,
        [
            {
                text: `${uiIcon('equip')}Equip to Väsen`,
                class: !equippedTo && this.isRuneEquipTutorialActive() ? 'btn-primary tutorial-blink' : undefined,
                callback: () => this.showRuneEquipToVasenModal(runeId)
            },
            {
                text: 'Cancel',
                class: 'btn-secondary',
                callback: null
            }
        ]
    );
};

UIController.prototype.showRuneEquipModal = function(vasenId, slotIndex = null) {
    const modal = document.getElementById('rune-equip-modal');
    const runeList = document.getElementById('rune-equip-list');
    runeList.innerHTML = '';

    const vasen = gameState.vasenCollection.find(v => v.id === vasenId);
    if (!vasen) return;

    // Store which slot is being replaced
    modal.dataset.vasenId = vasenId;
    modal.dataset.slotIndex = slotIndex !== null ? slotIndex : '';

    const allRunes = RUNE_LIST.filter(runeId => gameState.collectedRunes.has(runeId));

    // A filled slot can also simply be emptied
    const slotRuneId = slotIndex !== null && slotIndex !== undefined ? vasen.runes[slotIndex] : null;
    if (slotRuneId && RUNES[slotRuneId]) {
        const unequipBtn = document.createElement('button');
        unequipBtn.className = 'rune-equip-btn rune-unequip-btn';
        unequipBtn.innerHTML = `
            <span class="rune-symbol">✕</span>
            <span class="rune-name">Unequip ${RUNES[slotRuneId].name}</span>
            <span class="rune-effect">Leave this slot empty.</span>
        `;
        unequipBtn.onclick = () => {
            modal.classList.remove('active');
            ui.checkAndHideOverlay();
            this.unequipRune(vasenId, slotRuneId);
        };
        runeList.appendChild(unequipBtn);
    }

    if (allRunes.length === 0) {
        runeList.innerHTML = '<p class="empty-message">No runes collected yet.</p>';
    } else {
        allRunes.forEach(runeId => {
            const rune = RUNES[runeId];
            const equippedTo = this.findRuneEquippedTo(runeId);
            const isOnThisVasen = vasen.runes.includes(runeId);
            const isOnOtherVasen = equippedTo && equippedTo.id !== vasenId;

            // Distinguish "equipped in the exact slot the player clicked" (a true
            // no-op, should be disabled) from "equipped in this väsen's other
            // slot" (clicking it should swap the two runes' slots, so it stays
            // clickable while still showing the Equipped status label).
            const isInClickedSlot = isOnThisVasen && slotIndex !== null && slotIndex !== undefined &&
                vasen.runes[slotIndex] === runeId;

            const runeBtn = document.createElement('button');
            runeBtn.className = `rune-equip-btn ${isOnThisVasen ? 'equipped-here' : ''} ${isOnOtherVasen ? 'equipped-elsewhere' : ''}`;

            let statusText = '';
            if (isOnThisVasen) {
                statusText = '<span class="rune-status current">(Equipped)</span>';
                if (isInClickedSlot) {
                    runeBtn.disabled = true;
                }
            } else if (isOnOtherVasen) {
                statusText = `<span class="rune-status other">(On ${equippedTo.getDisplayName()})</span>`;
            }

            runeBtn.innerHTML = `
                <span class="rune-symbol">${rune.symbol}</span>
                <span class="rune-name">${rune.name}</span>
                ${statusText}
                <span class="rune-effect">${rune.effect}</span>
            `;

            if (!isInClickedSlot) {
                runeBtn.onclick = () => {
                    modal.classList.remove('active');
                    ui.checkAndHideOverlay();
                    this.equipRune(vasenId, runeId, slotIndex);
                };
            }
            runeList.appendChild(runeBtn);
        });
    }

    document.getElementById('close-rune-modal').onclick = () => {
        modal.classList.remove('active');
        ui.checkAndHideOverlay();
    };
    ui.showModalOverlay();
    modal.classList.add('active');
};

UIController.prototype.showRuneEquipToVasenModal = function(runeId) {
    const modal = document.getElementById('rune-to-vasen-modal');
    const vasenList = document.getElementById('rune-to-vasen-list');
    vasenList.innerHTML = '';

    // Show all väsen in collection (runes are bound to individual väsen, not party slots)
    const eligibleVasen = [...gameState.vasenCollection];

    // Sort to show active party members first
    eligibleVasen.sort((a, b) => {
        const aInParty = gameState.party.some(p => p && p.id === a.id) ? 1 : 0;
        const bInParty = gameState.party.some(p => p && p.id === b.id) ? 1 : 0;
        return bInParty - aInParty;
    });

    // Rune equip tutorial: point at the first party väsen with a free slot
    // (the list is sorted party-first)
    const tutorialTarget = this.isRuneEquipTutorialActive()
        ? eligibleVasen.find(v => this.hasFreeRuneSlot(v) && gameState.party.some(p => p && p.id === v.id))
        : null;

    if (eligibleVasen.length === 0) {
        vasenList.innerHTML = '<p class="empty-message">No Väsen in your collection.</p>';
    } else {
        eligibleVasen.forEach(vasen => {
            const currentRunes = vasen.runes;
            // Count only actually-equipped runes (ignore null placeholders used
            // internally to preserve which exact slot a rune was equipped into).
            const equippedCount = currentRunes.filter(r => r !== null).length;
            const maxRunes = vasen.getRuneSlotCount();
            const hasThisRune = currentRunes.includes(runeId);
            const isInParty = gameState.party.some(p => p && p.id === vasen.id);

            const vasenBtn = document.createElement('button');
            vasenBtn.className = `rune-to-vasen-btn ${hasThisRune ? 'current-owner' : ''}${vasen === tutorialTarget ? ' tutorial-blink' : ''}`;
            vasenBtn.disabled = hasThisRune;
            vasenBtn.innerHTML = `
                ${this.createStandardVasenCardHTML(vasen, false)}
                <div class="rune-status-overlay">
                    <span class="rune-status">${equippedCount}/${maxRunes} runes${hasThisRune ? ' (Current)' : ''}</span>
                </div>
                ${isInParty ? '<span class="add-vasen-in-party-badge">In Party</span>' : ''}
            `;
            if (!hasThisRune) {
                vasenBtn.onclick = () => {
                    modal.classList.remove('active');
                    ui.checkAndHideOverlay();
                    this.equipRuneToVasen(vasen.id, runeId);
                };
            }
            vasenList.appendChild(vasenBtn);
        });
    }

    document.getElementById('close-rune-to-vasen-modal').onclick = () => {
        modal.classList.remove('active');
        ui.checkAndHideOverlay();
    };
    ui.showModalOverlay();
    modal.classList.add('active');
};

UIController.prototype.equipRune = function(vasenId, runeId, slotIndex = null) {
    // Find the väsen in collection
    const vasen = gameState.vasenCollection.find(v => v.id === vasenId);
    if (!vasen) {
        this.showMessage('Väsen not found.', 'error');
        return;
    }

    const result = gameState.equipRune(runeId, vasenId, slotIndex);
    if (result.success) Sound.play('rune');
    this.showMessage(result.message, result.success ? 'info' : 'error');
    this.refreshCurrentTab();
    this.renderParty(); // Update party display to show new rune
    if (this.selectedVasen && this.selectedVasen.id === vasenId) {
        this.renderVasenDetails(this.selectedVasen);
    }
};

UIController.prototype.unequipRune = function(vasenId, runeId) {
    // Find the väsen in collection
    const vasen = gameState.vasenCollection.find(v => v.id === vasenId);
    if (!vasen) {
        this.showMessage('Väsen not found.', 'error');
        return;
    }

    const result = gameState.unequipRune(vasenId, runeId);
    this.showMessage(result.message, result.success ? 'info' : 'error');
    this.refreshCurrentTab();
    this.renderParty(); // Update party display
    if (this.selectedVasen && this.selectedVasen.id === vasenId) {
        this.renderVasenDetails(this.selectedVasen);
    }
};

UIController.prototype.equipRuneToVasen = function(vasenId, runeId) {
    // gameState.equipRune handles unequipping from the previous owner
    this.equipRune(vasenId, runeId);
};
