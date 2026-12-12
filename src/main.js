import './ui/styles.css';
import cardsData from './data/cards.json';
import enemiesData from './data/enemies.json';
import eventsData from './data/events.json';
import relicsData from './data/relics.json';
import {
  UNLOCK_BATCH_LABELS,
  applyPostBattleRecovery,
  clearRunSnapshot,
  createAnonymousProfile,
  createBattle,
  createRun,
  exportActiveProgressCode,
  generateBattleRewards,
  generateShopInventory,
  importProgressCode,
  loadProfiles,
  loadRunSnapshot,
  loadSettings,
  loadUnlockProgress,
  pickEncounterForFloor,
  pickRandomEvent,
  recordCollectedCards,
  recordRunStats,
  saveRunSnapshot,
  saveSettings,
  switchActiveProfile,
  unlockBatch
} from './engine/index.js';
import { mountBattleView } from './ui/battleView.js';
import { mountCodexView } from './ui/codexView.js';
import { mountEventView } from './ui/eventView.js';
import { mountHomeView } from './ui/homeView.js';
import { mountMapView } from './ui/mapView.js';
import { mountRestView } from './ui/restView.js';
import { mountRewardView } from './ui/rewardView.js';
import { initStageScaling } from './ui/scale.js';
import { mountShopView } from './ui/shopView.js';
import { mountSummaryView } from './ui/summaryView.js';
import { mountAmbientLayer } from './ui/ambientLayer.js';
import { soundManager } from './ui/audio.js';
import { initCardInspector } from './ui/cardInspectModal.js';
import { showDeckEditorModal } from './ui/deckEditorModal.js';
import { showTutorialOverlay } from './ui/tutorialTips.js';
import { showUnlockModal } from './ui/unlockModal.js';

const stageEl = document.getElementById('stage');
initStageScaling(stageEl);
mountAmbientLayer(stageEl);
initCardInspector(stageEl, cardsData.cards, enemiesData.enemies);
stageEl.style.backgroundImage =
  "linear-gradient(rgba(246, 240, 228, 0.68), rgba(235, 226, 206, 0.78)), url('./assets/bg_linbian.jpg')";
stageEl.style.backgroundSize = 'cover';
stageEl.style.backgroundPosition = 'center';

const initialSettings = loadSettings();
soundManager.setMuted(initialSettings.muted);
soundManager.initOnFirstGesture();

let currentRun = null;

function syncDeckToCollected(runState) {
  if (!runState) return;
  const starterIds = new Set(cardsData.starterDeck);
  const allOwned = [...(runState.deck || []), ...(runState.reserve || [])]
    .map((e) => e.id)
    .filter((id) => !starterIds.has(id));
  if (allOwned.length > 0) {
    recordCollectedCards(allOwned);
  }
}

function showHome() {
  currentRun = null;
  const profilesData = loadProfiles();
  const unlockProgress = loadUnlockProgress();
  const savedSnapshot = loadRunSnapshot();
  const settings = loadSettings();
  soundManager.setMuted(settings.muted);
  mountHomeView(stageEl, {
    savedSnapshot,
    profilesData,
    unlockProgress,
    muted: settings.muted,
    onToggleMute: () => {
      const s = loadSettings();
      const nextMuted = !s.muted;
      saveSettings({ ...s, muted: nextMuted });
      soundManager.setMuted(nextMuted);
      if (!nextMuted) soundManager.playWater();
      showHome();
    },
    onSwitchProfile: (pid) => {
      switchActiveProfile(pid);
      showHome();
    },
    onCreateProfile: (label) => {
      createAnonymousProfile(label);
      showHome();
    },
    onExportCode: () => exportActiveProgressCode(),
    onImportCode: (code) => {
      importProgressCode(code);
      showHome();
    },
    onResumeRun: () => {
      soundManager.playPaper();
      if (savedSnapshot) resumeFromSnapshot(savedSnapshot);
    },
    onAbandonSavedRun: () => {
      clearRunSnapshot();
      showHome();
    },
    onStartRun: (seed) => {
      soundManager.playPaper();
      const progress = loadUnlockProgress();
      currentRun = createRun({
        seed,
        starterDeck: cardsData.starterDeck,
        collectedCards: progress.collectedCards
      });
      showMap();
    },
    onOpenCodex: () => {
      const progress = loadUnlockProgress();
      mountCodexView(stageEl, cardsData.cards, progress, showHome);
    },
    onTestUnlock: () => {
      const sample = cardsData.cards.filter((c) => c.unlock_batch === 'U1');
      showUnlockModal(stageEl, sample, `${UNLOCK_BATCH_LABELS.U1}（預覽）`, () => {});
    }
  });
}

function resumeFromSnapshot(snap) {
  currentRun = snap.runState;
  if (snap.screen === 'battle' && snap.battleContext) {
    mountResumedBattle(snap.battleContext);
  } else if (snap.screen === 'reward' && snap.rewardContext) {
    openRewardScreen(snap.rewardContext.rewards, snap.rewardContext.isElite, snap.rewardContext.recovery);
  } else if (snap.screen === 'shop' && snap.shopInventory) {
    openShopScreen(snap.shopInventory);
  } else if (snap.screen === 'event' && snap.eventDef) {
    openEventScreen(snap.eventDef, snap.eventLayerCol);
  } else if (snap.screen === 'rest') {
    openRestScreen();
  } else {
    showMap();
  }
}

function showMap() {
  saveRunSnapshot({ screen: 'map', runState: currentRun });
  mountMapView(
    stageEl,
    currentRun,
    relicsData.relics,
    handleSelectNode,
    () => {
      showDeckEditorModal(stageEl, currentRun, cardsData.cards, showMap);
    },
    () => {
      clearRunSnapshot();
      showHome();
    }
  );
}

function showSummary(result) {
  recordRunStats(currentRun.currentLayer, result === 'victory');
  syncDeckToCollected(currentRun);
  clearRunSnapshot();
  mountSummaryView(stageEl, {
    result,
    runState: currentRun,
    cardCatalog: cardsData.cards,
    relicCatalog: relicsData.relics,
    onBackHome: showHome
  });
}

function openRewardScreen(rewards, isElite, recovery = null) {
  saveRunSnapshot({
    screen: 'reward',
    runState: currentRun,
    rewardContext: { rewards, isElite, recovery }
  });
  mountRewardView(stageEl, rewards, isElite, {
    runState: currentRun,
    cardCatalog: cardsData.cards,
    recovery,
    onEditDeckSaved: () => {
      syncDeckToCollected(currentRun);
      saveRunSnapshot({
        screen: 'reward',
        runState: currentRun,
        rewardContext: { rewards, isElite, recovery }
      });
    },
    onComplete: ({ ticketsGained }) => {
      syncDeckToCollected(currentRun);
      currentRun.tickets += ticketsGained;
      showMap();
    }
  });
}

function mountResumedBattle(battleContext) {
  const { state, layer, col, isElite, isBoss, doubleTickets } = battleContext;

  mountBattleView(
    stageEl,
    state,
    (result, finalState) => {
      if (result === 'defeat') {
        showSummary('defeat');
        return;
      }
      currentRun.heroHp = finalState.hero.hp;

      if (isBoss) {
        const { unlockedNow } = unlockBatch('U3', cardsData.cards);
        if (unlockedNow.length > 0) {
          showUnlockModal(stageEl, unlockedNow, UNLOCK_BATCH_LABELS.U3, () => {
            showSummary('victory');
          });
        } else {
          showSummary('victory');
        }
        return;
      }

      const recovery = applyPostBattleRecovery(currentRun, 2);

      const proceedToRewards = () => {
        const progress = loadUnlockProgress();
        const rewards = generateBattleRewards(
          currentRun,
          isElite,
          cardsData.cards,
          relicsData.relics,
          progress
        );
        if (doubleTickets) {
          rewards.tickets *= 2;
        }
        openRewardScreen(rewards, isElite, recovery);
      };

      if (isElite) {
        const { unlockedNow } = unlockBatch('U1', cardsData.cards);
        if (unlockedNow.length > 0) {
          showUnlockModal(stageEl, unlockedNow, UNLOCK_BATCH_LABELS.U1, proceedToRewards);
          return;
        }
      }
      proceedToRewards();
    },
    (updatedBattleState) => {
      saveRunSnapshot({
        screen: 'battle',
        runState: currentRun,
        battleContext: {
          state: updatedBattleState,
          layer,
          col,
          isElite,
          isBoss,
          doubleTickets
        }
      });
    }
  );

  const settings = loadSettings();
  if (layer === 1 && !settings.tutorialCompleted && !state.result) {
    showTutorialOverlay(stageEl, () => {
      saveSettings({ ...loadSettings(), tutorialCompleted: true });
    });
  }
}

function launchBattle({ layer, col, encounter, isElite = false, isBoss = false, doubleTickets = false }) {
  const bonusStartWater = currentRun.nextBattleBonusWater || 0;
  currentRun.nextBattleBonusWater = 0;

  const { state } = createBattle({
    seed: (currentRun.seed + layer * 100 + col) | 0,
    deckCardIds: currentRun.deck,
    encounter,
    cardCatalog: cardsData.cards,
    enemyCatalog: enemiesData.enemies,
    heroHp: currentRun.heroHp,
    heroMaxHp: currentRun.heroMaxHp,
    relics: currentRun.relics,
    isEliteOrBoss: isElite || isBoss,
    bonusStartWater
  });

  mountResumedBattle({ state, layer, col, isElite, isBoss, doubleTickets });
}

function openShopScreen(inventory) {
  saveRunSnapshot({ screen: 'shop', runState: currentRun, shopInventory: inventory });
  mountShopView(stageEl, currentRun, inventory, cardsData.cards, () => {
    syncDeckToCollected(currentRun);
    showMap();
  });
}

function openEventScreen(eventDef, layerCol) {
  saveRunSnapshot({ screen: 'event', runState: currentRun, eventDef, eventLayerCol: layerCol });
  const progress = loadUnlockProgress();
  mountEventView(stageEl, currentRun, eventDef, {
    cardCatalog: cardsData.cards,
    unlockProgress: progress,
    onDone: () => {
      syncDeckToCollected(currentRun);
      showMap();
    },
    onHeroDied: () => showSummary('defeat'),
    onStartBattle: ({ encounterId, doubleTickets }) => {
      const encounter = enemiesData.encounters.find((e) => e.id === encounterId);
      launchBattle({
        layer: layerCol.layer,
        col: layerCol.col,
        encounter,
        isElite: false,
        doubleTickets
      });
    }
  });
}

function openRestScreen() {
  saveRunSnapshot({ screen: 'rest', runState: currentRun });
  mountRestView(stageEl, currentRun, cardsData.cards, showMap);
}

function handleSelectNode(nodeId) {
  const node = currentRun.map.flat().find((n) => n.id === nodeId);
  if (!node) return;
  node.visited = true;
  currentRun.currentLayer = node.layer;
  currentRun.currentNodeId = node.id;

  if (node.type === 'battle' || node.type === 'elite') {
    const isElite = node.type === 'elite';
    const encounter = pickEncounterForFloor(node.layer, isElite, currentRun, enemiesData);
    launchBattle({ layer: node.layer, col: node.col, encounter, isElite });
  } else if (node.type === 'shop') {
    const progress = loadUnlockProgress();
    const inventory = generateShopInventory(
      currentRun,
      cardsData.cards,
      relicsData.relics,
      progress
    );
    openShopScreen(inventory);
  } else if (node.type === 'event') {
    const eventDef = pickRandomEvent(currentRun, eventsData.events);
    openEventScreen(eventDef, { layer: node.layer, col: node.col });
  } else if (node.type === 'rest') {
    openRestScreen();
  } else if (node.type === 'boss') {
    const bossEncounter = enemiesData.encounters.find((e) => e.id === 'boss_luo_sandao');
    const startBoss = () => {
      launchBattle({
        layer: node.layer,
        col: node.col,
        encounter: bossEncounter,
        isBoss: true
      });
    };
    const { unlockedNow } = unlockBatch('U2', cardsData.cards);
    if (unlockedNow.length > 0) {
      showUnlockModal(stageEl, unlockedNow, UNLOCK_BATCH_LABELS.U2, startBoss);
    } else {
      startBoss();
    }
  }
}

showHome();
