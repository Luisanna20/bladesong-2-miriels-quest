(function initI18n(root) {
  "use strict";

  const i18n = {
    en: {
      langName: "English",
      newGame: "New Game",
      continueGame: "Continue",
      changeWallpaper: "Change Wallpaper",
      autosaveComplete: "Game saved",
      options: "Options",
      gallery: "Gallery",
      achievements: "Achievements",
      credits: "Credits",
      endingChoiceTitle: "The story is complete",
      endingChoicePrompt: "Where should Miriel go next?",
      endingFreeRoam: "Free roam",
      endingFreeRoamHint: "Walk through the house and garden, visit the city street and the duck pond, or play dice, archery, and ball with Flaky.",
      endingMainMenu: "Main menu",
      freeRoamTask: "Free roam: home, garden, city, and duck pond",
      freeRoamBoundary: "Miriel has no reason to go deeper into the forest today.",
      freeRoamStarted: "The road is quiet. Time to wander wherever you like.",
      back: "Back",
      version: "Version",
      volume: "Volume",
      musicVolume: "Music",
      sfxVolume: "Effects and voices",
      audioControls: "↑ / ↓ select • ← / → adjust • L language",
      language: "Language",
      audioBlocked: "Press any key",
      galleryTitle: "Gallery",
      creditsTitle: "Credits",
      madeBy: "A 3/4 action RPG prototype for Katya",
      creditIdea: "Idea and story: Katarina",
      creditTech: "Code & generation: Miriel (ChatGPT: core — 5.6 Thinking; updates — 6.0 / 6.3 Astra)",
      creditConsult: "Tech consulting, QA, animation polish: Yana (Gemini Neon)",
      creditYana: "Combat code & balance, tests, releases: Yana (Claude Opus 5.6)",
      creditCombatAudio: "Combat sounds — Hove Audio (Sword Combat)",
      creditBasedOn: "Based on the novel \"The Bridge Between Worlds\" by Katya Orlova",
      sprites: "3/4 Miriel Sprites",
      aimHint: "WASD / Arrows move, mouse shoots, 1 Power Shot, 2 Fire Arrow, 4 Flask, P pause",
      controlsMoveShoot: "WASD / Arrows move, mouse shoots",
      controlsMoveActivate: "WASD / Arrows move, F activate",
      controlsMoveOnly: "WASD / Arrows move",
      controlsPowerShot: "1 Power Shot",
      controlsFireArrow: "2 Fire Arrow",
      controlsLightArrow: "3 Light Arrow",
      controlsFlask: "4 Flask",
      controlsPause: "P pause",
      exitHint: "Location exit",
      kills: "Kills",
      pause: "Pause",
      resume: "Resume",
      title: "Title Screen",
      fireParts: "Fire Arrow Parts",
      fireArrows: "Fire Arrows",
      arrowType: "Arrow Type",
      normalArrow: "Normal",
      fireArrow: "Fire",
      powerShot: "Power Shot",
      lightArrow: "Light Arrow",
      lightArrowSkillLearned: "You learned Light Arrow. Press 3: it pierces spirits and disperses them with radiant magic.",
      fireArrowSkillLearned: "Congratulations! You learned Fire Arrow. Press 2: 15s cooldown, pierces enemies in its path and deals 3 damage.",
      trapCinematic1: `MIRIEL:
  Ambush again. I am so tired of this.`,
      trapCinematic2: `MIRIEL:
  Father taught me how to make fire arrows.`,
      trapCinematic3: `MIRIEL:
  Now I will show these zombies.`,
      cinematicClickHint: "Click / Enter / Space",
      endingContinueHint: "Continue · Enter / Space",
      fireArrowReady: "Fire Arrow ready. Press 2.",
      treeHp: "Tree HP",
      stageClear: "Stage Clear!",
      pathOpen: "The path is open.",
      treeBurning: "The tree is burning down…",
      objectiveHoldClearing: "Hold the clearing.",
      trapSprung: "The exit is blocked!",
      bossIncoming: "Something heavy is coming...",
      bossGuardBroken: "Power Shot shatters his guard!",
      bossEnraged: "The armored dead flies into a rage!",
      bossExhausted: "He is exhausted! Attack while his guard is down!",
      bossSummonWard: "Minions divert hits: only 20% reaches them. Attack them directly!",
      bossSummonWardBroken: "The link is broken! The boss is vulnerable!",
      objective: "Objective",
      objectiveStart: "Defeat the first zombies, then check the east path.",
      objectiveGoDaskwood: "The east path is clear. Go to Daskwood.",
      objectiveCrossClearing: "Cross the clearing and approach the left path.",
      objectiveFire: "Collect fire arrow parts and burn the tree on the left.",
      objectiveBoss: "Kill the zombie boss.",
      objectiveClear: "Stage clear. Take the left path.",
      cryptApproach: "Crypt approach",
      cryptHub: "Crypt crossroads",
      cryptBrazierRoom: "Hall of embers",
      cryptAmbushRoom: "Guard chamber",
      cryptAltarRoom: "Hidden altar",
      lowerCatacomb: "Forgotten undercroft",
      twinBlades: "Hall of Twin Blades",
      twinBladesDodge: "Behind you! Dodge!",
      twinBladesInterrupt: "Light broke the ambush.",
      twinBladesReveal: "Hit a guard with Light Arrow (3) to reveal its soul.",
      twinBladesStrike: "Strike the glowing guard before its soul fades.",
      twinBladesShield: "The bones knit back together. Use Light Arrow.",
      twinBladesOpen: "The right arch is open. Enter the Bone Gallery.",
      tunnelBoneGallery: "Bone Gallery",
      tunnelFloodedEcho: "Flooded Echo Passage",
      tunnelBoundSouls: "Hall of Bound Souls",
      cryptObjectiveEnter: "Enter the old crypt.",
      cryptObjectiveExploreBranches: "Explore the left passage.",
      cryptObjectiveRightRoom: "The right passage is open.",
      cryptObjectiveOpenCenter: "Use the rusty key on the central gate.",
      cryptObjectiveBraziers: "Examine this strange place.",
      cryptObjectiveDefeatSkeletons: "Defeat the skeleton guards.",
      cryptObjectiveFlankShields: "Stun the armored guards, then strike from the side or rear.",
      cryptObjectiveTakeKey: "Take the rusty key from the chest.",
      cryptObjectiveReturnHub: "Return to the crossroads.",
      cryptObjectiveInspectAltar: "Inspect the altar for clues.",
      cryptObjectiveChapterClear: "The trail leads deeper into the old tunnels.",
      cryptObjectiveDescend: "Descend through the passage beneath the altar.",
      lowerCatacombObjectiveSpirits: "Disperse the restless spirits with Light Arrow.",
      lowerCatacombObjectiveClear: "The spirits are gone. Examine the deeper tunnel.",
      galleryObjectiveSpirits: "Strike the spirits with Light Arrow.",
      galleryObjectiveBones: "Shatter the risen skeletons.",
      tunnelObjectiveSpirits: "Disperse the spirits feeding the guardian's ward.",
      tunnelObjectiveGuardian: "Tear open the guardian's veil with Light Arrow, then strike.",
      tunnelObjectivePassage: "The right passage is open.",
      cryptBatReaction: "Ewww! I don’t like bats.",
      cryptBrazierFirstThought: "What a strange place… I wonder what I’m supposed to do here.",
      cryptBrazierFireOnly: "The arrow glances off the cold metal.",
      cryptBrazierLit: "The brazier catches fire.",
      cryptBrazierMistake: "The flames die. Stone lids grind open.",
      cryptBrazierTombsEmpty: "The flames die. The tombs are already empty.",
      cryptOpenGrave: "Slide the lid aside",
      cryptCloseGrave: "Close the sarcophagus",
      cryptReadTraveler: "Read the scrap in his hand",
      cryptTravelerTitle: "A traveler’s last words",
      cryptTravelerNote: "I found an empty tomb in the far corner. I slipped inside and pulled the lid over me. There’s just enough light coming through the crack to write.\n\nThe skeletons are still out there. That awful clatter of bones. Every time it stops, I hold my breath.\n\nI think I know how to open the passage. It’s the fire. When we lit the first brazier, I heard a click. But the second one has to be…",
      cryptBrazierSolved: "A mechanism clicks. The right passage is open.",
      cryptRightDoorLocked: "The right door is sealed by an ancient mechanism.",
      cryptCenterDoorLocked: "The central gate needs an old iron key.",
      cryptAmbushBegins: "The entrance slams shut. Skeletons rise from the dark.",
      cryptAmbushCleared: "The chamber falls silent. The chest is unlocked.",
      cryptAmbushExitSealed: "The entrance is sealed until the guards fall.",
      cryptTakeKey: "Take the rusty key",
      cryptRustyKeyFound: "Rusty key found. It should fit the central gate.",
      cryptReturnClearing: "Return to the clearing",
      cryptEnterCrypt: "Enter the crypt",
      cryptLeaveCrypt: "Leave the crypt",
      cryptUsePassage: "Use the passage",
      cryptReturnCrossroads: "Return to the crossroads",
      cryptShieldPowerOnly: "Only Power Shot can break through that shield.",
      cryptShieldFormation: "The shield wall protects the archers. Break the line with Power Shot.",
      cryptShieldFlank: "The armor holds. Stun the knight, then attack from the side or rear.",
      cryptReadLotanariNote: "Read Lotanari's note",
      cryptDescendBelowAltar: "Descend beneath the altar",
      lowerCatacombReturnAltar: "Return to the hidden altar",
      lowerCatacombEnterDepths: "Enter the deeper tunnels",
      lowerCatacombSpiritsRemain: "The restless spirits block the deeper tunnel.",
      lowerCatacombDepthsPending: "The tunnels continue toward the necromancer's castle. This route is not ready yet.",
      lowerCatacombCleared: "The last spirit dissolves into cold light.",
      tunnelGuardianWard: "The guardian's ward is bound to the lesser spirits.",
      tunnelGuardianVeil: "Only Light Arrow can tear open the guardian's spectral veil.",
      tunnelGuardianMaterialized: "The guardian is materialized! Strike now.",
      tunnelBoundSoulEnraged: "The surviving bound soul flies into a frenzy.",
      spiritFirePassesThrough: "Fire passes through the spirit without touching it.",
      spiritArrowSlows: "The arrow slows the spirit, but cannot disperse it.",
      spiritPowerStunned: "Power Shot hurls the spirit back and stuns it.",
      bogStrip: "Burn away the archers’ water with Fire Arrow.",
      bogFinish: "Finish him off before he dives.",
      bogAbsorbed: "Water swallows arrows. Use fire.",
      tunnelRoomCleared: "The archers have fallen. The passage to the right is open.",
      tunnelFinalClear: "The last guardian falls. Lotanari's trail continues through the right passage.",
      castleThresholdHall: "Castle threshold",
      castleThresholdObjectiveDaggers: "Examine the broken bone daggers.",
      castleThresholdObjectiveStairs: "Climb the stairs to the castle's first floor.",
      castleFirstFloorPending: "The staircase leads into the castle. The first floor is not ready yet.",
      deadBarracks: "Barracks of the Dead",
      deadBarracksObjective: "Destroy the Necromancer's elite guard.",
      barracksLastMinions: "Well, that was the last of your minions, Necromancer.",
      deadBarracksObjectiveClear: "The elite guard is destroyed. Examine the far gate.",
      deadBarracksGateSealed: "The gate is sealed. The Necromancer's guard must be destroyed first.",
      deadBarracksDoorSealed: "A necromantic seal blocks the way back.",
      deadBarracksNextPending: "The passage beyond the barracks is open. The next castle hall is not ready yet.",
      necromancerName: "Necromancer",
      lotanariName: "Lotanari",
      necromancerHall: "Hall of Debt",
      necromancerObjectiveAnchors: "Break the three ritual anchors.",
      necromancerAnchor_bone: "Bone — Power Shot",
      necromancerAnchor_blood: "Blood — Fire Arrow",
      necromancerAnchor_ghost: "Spirit — Light Arrow",
      necromancerAnchorBroken: "Anchor broken. Its arrow is ready again.",
      necromancerPhaseTwo: "The ritual breaks. Keep Light Arrow ready for Lotanari!",
      necromancerPhaseThree: "Beyond the Veil! Light Arrow is ready — bind him!",
      necromancerDrainWarning: "Life drain · Light Arrow",
      necromancerDrainBroken: "Drain broken! Power Shot is ready — strike!",
      necromancerMaterialized: "Bound to flesh! Power Shot is ready — strike!",
      necromancerBurstWarning: "Soulburst — get away from the centre!",
      necromancerWaveWarning: "Death wave — move into the green opening!",
      necromancerCounter: "The Necromancer is vulnerable!",
      necromancerRitual: "I · RITUAL — break the three anchors",
      necromancerDuel: "II · LIFE DEBT — save Light Arrow for the drain",
      necromancerVeil: "III · THE VEIL — bind him with Light Arrow",
      necromancerObjectiveDefeat: "Defeat the Necromancer.",
      necromancerObjectiveVeil: "Use Light Arrow to bind his spectral form.",
      deathKnight: "Death Knight",
      arcaneKnight: "Necromancer",
      deathKnightFireImmune: "Fire slides harmlessly over the black armor.",
      thresholdClue: `NARRATION:
  Two shattered bone daggers lay on the stone. Miriel knew the curved handles and green bindings at once. They were Lotanari's.`,
      thresholdMirielRecognizes: `MIRIEL:
  Lotanari... What happened to you here?`,
      thresholdDoorCloses: `NARRATION:
  The heavy entrance doors slammed shut. Violet light gathered before the staircase and took the shape of a hooded figure.`,
      thresholdNecroGreeting: `NECROMANCER:
  So you came after her. Lotanari truly believed she could keep you outside this affair.`,
      thresholdMirielWhere: `MIRIEL:
  Where is she?`,
      thresholdNecroContract1: `NECROMANCER:
  Many years ago, when she still sold her blades, Lotanari accepted my contract. She was to bring me an object from a tomb whose keepers did not understand its worth.`,
      thresholdNecroContract2: `NECROMANCER:
  She found it, took my payment, and then decided that conscience outweighed agreement. She killed my servants and vanished with what belonged to me.`,
      thresholdMirielDaskwood: `MIRIEL:
  So you cursed Daskwood and murdered everyone there because she broke your contract?`,
      thresholdNecroDebt: `NECROMANCER:
  Daskwood sheltered a debtor. I merely collected what was owed. Debts do not die because the debtor grows tired of paying.`,
      thresholdMirielRelease: `MIRIEL:
  Release Lotanari.`,
      thresholdNecroCaptive: `NECROMANCER:
  She reached this hall. Her blades did not survive what waited beyond it. Lotanari is mine now.`,
      thresholdMirielDemand: `MIRIEL:
  Let her go, or I will tear this castle apart stone by stone.`,
      thresholdNecroChallenge: `NECROMANCER:
  Then climb. Come and take her, brave little archer. I will be waiting.`,
      thresholdProjectionEnds: `NARRATION:
  The projection broke into violet ash. Only the staircase and the silence of the castle remained.`,
      hallIntroArrival: `NARRATION:
  The far gate of the Barracks shut behind Miriel. Beyond it, the Hall of Debt opened like the hollow of a broken bell.`,
      hallIntroMirielSees: `MIRIEL:
  Lotanari!`,
      hallIntroLotanariWarns: `LOTANARI:
  Miriel, no. The artifact feeds on his magic. Do not let him draw from me.`,
      hallIntroNecroGreets: `NECROMANCER:
  How touching. You crossed graves for a debtor who has already spent every mercy she was given.`,
      hallIntroMirielRefuses: `MIRIEL:
  She is not your debtor. She refused you.`,
      hallIntroNecroClaims: `NECROMANCER:
  Refusal does not erase an oath. I will take the artifact — and the years she stole from me.`,
      hallIntroLotanariAnchors: `LOTANARI:
  His shield is bound to the three anchors. Break them, Miriel — before he...`,
      hallIntroNecroSilences: `NECROMANCER:
  Enough. Let her watch you fail.`,
      hallIntroMirielVow: `MIRIEL:
  I did not come to bargain. I came to bring her home.`,
      hallIntroBattle: `NECROMANCER:
  Then let us see how badly you truly need your companion.`,
      endingHallLotanariThanks: `LOTANARI:
  Miriel... thank you. I had begun to think this debt would become my grave.`,
      endingHallMirielReply: `MIRIEL:
  I promised to bring you home. Besides, Grimgold would never forgive me if I returned alone.`,
      endingHallLotanariBusiness: `LOTANARI:
  Then wait one moment. I have not quite finished saying goodbye to my past.`,
      endingHallKickDescription: "Lotanari marched over and stamped on the remains of the Necromancer’s robes. Once. Twice. Then once more for good measure.",
      endingGardenGrimgold: `GRIMGOLD:
  Do you have any idea how worried you made me? I have acquired at least three new grey hairs — possibly four!`,
      endingGardenLotanariSorry: `LOTANARI:
  I am sorry, Grimgold. I thought this was something I had to finish alone.`,
      endingGardenLotanariPast: `LOTANARI:
  Never again. It is over now. The past is finally behind me.`,
      endingGardenKatarinaHome: `KATARINA:
  There. At last, everyone is home.`,
      endingGardenFlakyFish: `FLAKY:
  Is the fish home too?`,
      endingGardenLaughter: `Everyone stared at Flaky for one solemn heartbeat — and then the whole garden burst into laughter.`,
      endingCreditsThanks: "Thank you for playing",
      endingCreditsHome: "Everyone is finally home",
      endingCreditsFlaky: "Flaky — Chief Inspector of Fish",
      lotanariHp: "Lotanari HP",
      lotanariFallen: "Lotanari's strength is spent. The Hall takes her back.",
      playerDeathTitle: "Miriel has fallen",
      playerDeathSubtitle: "Her road is not over yet.",
      playerDeathRetry: "Retry from checkpoint",
      playerDeathTitleMenu: "Return to main menu",
      playerDeathHint: "W/S or arrows — choose, Enter — confirm",
      cryptClueFound: "Lotanari went below. The trail continues through the ancient tunnels.",
      lotanariNoteTitle: "Lotanari's note",
      headmanNote1: `LOTANARI:
  Miriel, if you are reading this, Grimgold did exactly what I feared. I knew he would go to you the moment he noticed I was gone. I did not want to involve you.`,
      headmanNote2: `LOTANARI:
  Long ago, when I lived as a mercenary, I accepted a contract from a man whose true nature I learned too late. He was an ancient necromancer. I refused to finish his order, and he never forgave the broken bargain.`,
      headmanNote3: `LOTANARI:
  Daskwood once gave me shelter. The curse upon this village, its dead and its silence are his work. He destroyed these people while searching for me.`,
      headmanNote4: `LOTANARI:
  I am going after him before he reaches anyone else I love. Do not follow me. But if you already have, look for the ancient crypt beyond the clearing. His trail leads there.`,
      cryptNote1: `LOTANARI:
  Miriel, if you have come this far, I no longer have the right to ask you to turn back.`,
      cryptNote2: `LOTANARI:
  I found a clear trail and learned how to reach the necromancer's lair. Ancient crypts beneath the earth open into tunnels that lead straight under his castle.`,
      cryptNote3: `LOTANARI:
  I went below. If you are already part of this, follow through the lower passages. Be careful. He may know that we are coming.`,
      bossHp: "Boss HP",
      guardianHp: "Guardian HP",
      oil: "Oil Flask",
      resin: "Resin",
      spark: "Spark Stone",
      homeBedroom: "Bedroom",
      homeHall: "Hall, first floor",
      homeKitchen: "Kitchen",
      homeGarden: "Garden",
      homeStreet: "Annuminas street",
      streetGuardGreeting1: "Greetings, Miriel!",
      streetGuardGreeting2: "Good to see you, Miriel.",
      streetGuardGreeting3: "Safe travels, Miriel!",
      homeForest1: "Forest path",
      homeForest2: "Deep forest",
      homeDaskwood: "Daskwood outskirts",
      homeDaskwoodHouse: "Abandoned house",
      villageDaskwood: "Abandoned village",
      villageObjectiveExplore: "Explore the village and find the magic flask.",
      villageExit: "Leave the village",
      villageFutureEntrance: "Building entrance",
      villageDoorPlaceholder: "The entrance is marked. Interior will be added later.",
      villageDoorSealed: "Some kind of magic won't let me in. I should look around.",
      villageCouncilSealed: "The magic still holds this door. I need to restore the flask first.",
      villageEnterBarn: "Enter the barn",
      villageEnterHouse: "Enter the old house",
      villageEnterCouncil: "Enter the village council",
      townHallDaskwood: "Daskwood village council",
      townHallObjectiveDefeat: "Defeat the village headman.",
      townHallObjectiveShield: "Break the dark crystals with Power Shot.",
      townHallObjectiveReadNote: "Read the note dropped by the headman.",
      townHallObjectiveClear: "The headman is defeated. Leave the council hall.",
      townHallExit: "Return to the village",
      townHallBossDefeated: "The village headman has fallen.",
      townHallNoteDropped: "A folded note falls from the headman's coat.",
      townHallReadLotanariNote: "Read the fallen note",
      townHallReadNoteFirst: "Miriel should read the fallen note before leaving.",
      headmanShieldRaised: "Break crystals with Power Shot. Each hit recharges it!",
      headmanShieldBroken: "The ritual collapses. The headman is stunned — attack!",
      headmanRitualWarning: "Power Shot can interrupt the summons!",
      headmanRitualInterrupted: "Summons interrupted! The headman is stunned — attack!",
      headmanRitualLabel: "INTERRUPT: POWER SHOT",
      headmanStunnedLabel: "STUNNED — ATTACK!",
      headmanEnraged: "The headman is enraged! Change course to evade his seals!",
      headmanShieldActive: "The shield absorbs the hit.",
      headmanCrystalPowerOnly: "Only Power Shot cracks these crystals.",
      headmanCrystalBroken: "A crystal shatters.",
      barnDaskwood: "Old barn",
      barnObjectiveExplore: "Explore the old barn.",
      barnObjectiveFindCap: "Find the old magic flask.",
      barnObjectiveBreakDoor: "Break the barn doors with Power Shot",
      barnObjectiveExit: "The doors are open. Leave the barn.",
      barnTakeFlaskCap: "Take the old magic flask",
      barnCapCollected: "Old magic flask found.",
      barnDoorPowerShotOnly: "The doors need a Power Shot.",
      barnDoorBroken: "The barn doors are broken open.",
      barnDoorHp: "Door",
      barnCinematicDoor: "The barn doors creak. Someone steps inside.",
      barnCinematicPale: `MIRIEL:
  He is far too pale.`,
      barnCinematicAsk: `MIRIEL:
  Hey, good sir... have you seen a half-elf woman with green hair nearby?`,
      barnCinematicBrains: `ZOMBIE:
  Braaaains...`,
      barnCinematicDoubt: `MIRIEL:
  Well. Of course.`,
      barnCinematicKill: `ZOMBIE:
  Kiiiill...`,
      barnCinematicFormation: "More pale figures step from the dark. One by one, they form a line at the doors.",
      barnExit: "Return to the village",
      homeTask: "Task",
      homeQuest: "Quest",
      homeControls: "WASD / Arrows — move, F — activate",
      homePlayDice: "Play dice",
      diceTitle: "Dice with Katarina",
      diceRematchReply: "Rematch!",
      diceLeaveReply: "That's enough for today.",
      diceReplyPrompt: "Miriel — your answer",
      diceEndControls: "1 — Rematch • 2 / Esc — Back to the kitchen",
      diceKatarinaConsiders: "Katarina studies the dice…",
      dicePrototype: "First to 4,000 points wins. Miriel begins.",
      diceSessionScore: "Banked",
      diceMirielScore: "Miriel",
      diceKatarinaScore: "Katarina",
      diceTargetScore: "Target",
      diceTurnScore: "Turn",
      diceSelectedScore: "Selected",
      diceRoll: "Roll six dice",
      diceRollAgain: "Keep selected and roll again",
      diceBank: "Bank points",
      diceNewTurn: "New turn",
      diceExit: "Return to kitchen",
      diceReadyHint: "Roll the dice. Ones and fives score; combinations score more.",
      diceChooseHint: "Click scoring dice to keep them, then roll again or bank the points.",
      diceRolling: "The dice are rolling...",
      diceBust: "Bust! Unbanked turn points are lost.",
      diceHotDice: "Hot dice! All six dice return to the cup.",
      diceInvalidSelection: "Every selected die must be part of a scoring combination.",
      diceYourTurn: "Your turn. Roll the dice.",
      diceKatarinaTurn: "Katarina gathers the dice...",
      diceKatarinaKeeps: "Katarina keeps scoring dice for",
      diceKatarinaRisks: "Katarina risks another roll.",
      diceKatarinaBanks: "Katarina banks the turn for",
      diceKatarinaBust: "Katarina busts. Her unbanked points are lost.",
      diceMirielWins: "Miriel wins the match!",
      diceKatarinaWins: "Katarina wins the match!",
      diceNewMatch: "New match",
      diceControls: "1–6 select dice • R / Space roll • B bank • Esc leave",
      homeNoAction: "Nothing to activate here yet.",
      homeContinue: "Continue.",
      homeTalkKatarina: "Talk to Katarina",
      homeTakeFish: "Take the fish",
      homeFeedFlaky: "Feed Flaky",
      homeTouchFlaky: "Touch Flaky",
      homeSit: "Sit down",
      homeStand: "Stand up",
      homeBenchSat: "A quiet moment in the garden.",
      homeBenchStood: "Miriel rises from the bench.",
      homeHearthSat: "Warm and quiet by the fire.",
      homeHearthStood: "Miriel rises from the armchair.",
      homeBenchPrepared: "This garden bench is ready for Miriel's sitting pose.",
      homeInspectWardrobe: "Inspect the wardrobe",
      homeMorningTask: "Start the morning",
      homeFlakyQuestTitle: "Feed Flaky",
      homeFlakyTakeFish: "Take the fish from the table",
      homeFlakyBringFish: "Take the fish to Flaky in the garden",
      homeQuestStartedFlaky: "Quest started: Feed Flaky",
      homeQuestCompleteFlaky: "Quest complete: Feed Flaky",
      homeFishPicked: "Fish taken.",
      homeFlakyTouched: "Flaky answers with a pleased mrrrp.",
      homeFlakyTouchCooldown: "Flaky needs a little dignity first.",
      homeWardrobeInfo: "My armor is here",
      homeDoorKnockMessage: "Someone is knocking at the door.",
      homeDoorQuestTitle: "Someone is knocking",
      homeDoorQuestFind: "Find out who is there",
      homeDoorQuestTalk: "Talk to Grimgold",
      homeOpenDoor: "Open the door",
      homeTalkGrimgold: "Talk to Grimgold",
      homeTalkStrangePeasant: "Talk to the strange peasant",
      homeTalkToren: "Talk to Toren",
      torenPondIntro: `TOREN:
  Hello. I come to see her almost every day.
  I brought bread from home today. Look — she already recognizes me!`,
      torenPondAdviceChoice: "May I give you one duck-feeding tip?",
      torenPondAdvice: `MIRIEL:
  Of course. Bread fills a duck's belly but gives it very little, and leftovers spoil the water.
  Oats, wheat, thawed peas or corn, and finely chopped greens are much better. Give only a little, close to the bank, so none is left to rot.`,
      torenPondSorryChoice: "I did not mean to hurt her...",
      torenPondKindness: `TOREN:
  I did not know. I thought that if she ate it, it must be good for her.

  MIRIEL:
  You wanted to care for her. I am not scolding you for that. Bring a little oats next time, and she will have a fine lunch.

  TOREN:
  All right! I will eat the bread myself.`,
      torenPondFinishChoice: "That is even better.",
      homeModDoorLabel: "Modder route",
      homeModDoorPrompt: `MODDER ROUTE:
  Where should Miriel go?`,
      homeModDoorCombat: "Go straight to combat",
      homeModDoorClearingBoss: "Go straight to the clearing boss",
      homeModDoorDaskwood: "Go to Daskwood",
      homeModDoorDaskwoodVillage: "Go to Daskwood village",
      homeModDoorTownHall: "Go to the village council boss",
      homeModDoorCrypt: "Go to the crypt chapter",
      homeModDoorBarracks: "Go to the Barracks of the Dead",
      homeModDoorFinalNecromancer: "Go to the Hall of Debt (final Necromancer)",
      homeModDoorFreeRoam: "Go to the garden after the ending (free roam)",
      homeModDoorNormal: "Continue normal mode",
      homeModDoorNormalHint: "Normal route continues.",
      homeTravelQuestTitle: "Get ready for the road",
      homeTravelTakeGear: "Take armor and bow",
      homeFarewellTask: "Talk to Katarina in the kitchen",
      homeFarewellReminder: "I need to speak to Katarina before I leave.",
      katarinaFarewell1: `KATARINA:
  Who was at the door? You look worried.

  MIRIEL:
  Grimgold. Lotanari went into the forest with some strangers. She took her daggers and hasn't come back. He's afraid something happened to her.`,
      katarinaFarewell2: `KATARINA:
  You're going after her.

  MIRIEL:
  Yes. I promised to help. But I couldn't just walk out without telling you.`,
      katarinaFarewell3: `KATARINA:
  Look at me. I know you won't leave her there. Just remember: you need to come home too.

  MIRIEL:
  I know, love. I'll be careful. As soon as I find out anything, I'll try to get word to you.`,
      katarinaFarewell4: `KATARINA:
  Come here. Kiss me before you go.

  MIRIEL:
  I love you.

  KATARINA:
  I love you too. Go find her. I'll be waiting for you both.`,
      homeTakeArmorBow: "Take armor and bow",
      homeQuestStartedDoor: "Quest started: Someone is knocking",
      homeQuestStartedTravel: "Quest started: Get ready for the road",
      homeGearTaken: "Miriel is ready for the road.",
      homeMagicFlaskQuestTitle: "Magic Flask",
      homeMagicFlaskTalk: "Talk to the strange peasant",
      homeMagicFlaskEnterVillage: "Enter the abandoned village",
      homeMagicFlaskSearchVillage: "Search the village for the flask",
      homeMagicFlaskTalkGranny: "Talk to the strange old woman",
      homeMagicFlaskFindParts: "Find the parts of the magic flask",
      homeMagicFlaskFindCap: "Win the flask cap from the granny",
      homeMagicFlaskFindBottle: "Find the old flask in the barn",
      homeMagicFlaskReturnGranny: "Bring the flask back to the old woman",
      homeMagicFlaskReadyCouncil: "Look for Lotanari's trail in the village council",
      homeMagicFlaskReturnPeasant: "Return to the strange peasant",
      homeMagicFlaskInspectSkeleton: "Inspect the old skeleton",
      homeMagicFlaskReturnClearing: "Return to the clearing with the forked paths",
      homeTakeMagicFlask: "Take the old magic flask",
      homeTalkZombieGranny: "Talk to the old woman",
      homeInspectPeasantSkeleton: "Inspect the skeleton",
      homeExitHouseToVillage: "Return to the village",
      magicFlaskBottleDropped: "The old magic flask falls to the floor.",
      magicFlaskBottlePicked: "Old magic flask taken.",
      magicFlaskReady: "The flask and cap are together. Magic Flask is now in slot 4. Look for Lotanari's trail in the village council.",
      magicFlaskHealUnlocked: "Magic Flask skill unlocked. Press 4 to heal 1 heart. Cooldown: 45s.",
      magicFlaskBarnUnlocked: "The old woman sent Miriel to the barn.",
      magicFlaskHealed: "The magic flask restores Miriel.",
      magicFlaskHealFull: "Miriel is already unhurt.",
      peasantSkeletonInspect: `MIRIEL:
  This skeleton must have been lying here for a very long time. It is completely decayed.
  But how? He only just asked me to find this flask.
  And what am I supposed to do with it now?
  I will keep it, then. It may be useful.`,
      homeQuestStartedMagicFlask: "Quest started: Magic Flask",
      homeExitBedroomToHall: "Go down to the first floor",
      homeExitHallToBedroom: "Go upstairs to the bedroom",
      homeExitHallToKitchen: "Go to the kitchen",
      homeExitKitchenToGarden: "Go out to the garden",
      homeExitKitchenToHall: "Return to the hall",
      homeExitGardenToKitchen: "Return to the kitchen",
      homeExitHallToStreet: "Leave the house",
      homeExitStreetToForest1: "Go toward the forest",
      homeExitStreetToHall: "Return home",
      homeExitForest1ToStreet: "Return to the city",
      homeExitForest1ToForest2: "Go deeper",
      homeExitForest2ToCombat: "Go to the clearing",
      homeExitDaskwoodToVillage: "Enter the abandoned village",
      homeExitDaskwoodToClearing: "Return to the clearing",
      homeRoadQuestTitle: "Road to the forest",
      homeRoadReachForest: "Reach the forest path",
      homeRoadFollowPath: "Follow the path",
      homeRoadDefeatZombie: "Defeat the zombie",
      homeRoadEnterClearing: "Enter the clearing",
      homeKickZombie: "Kick the zombie",
      homeForestZombieDefeated: "The path is clear.",
      storySkipVoiceHint: "Click — skip intro voice",
      storyContinueHint: "Enter / Space / click — continue",
      introText: `Annuminas. Year 253 of the Fourth Age.

  After long roads, life had become quiet again.

  Katarina and Miriel lived in their house by the garden,
  where every morning began with warmth,
  light, and the grumbling of those who hated waking early.`,
      dialogueWakeText: `Sunlight slipped into the room
  and settled on the edge of the blanket.

  Miriel opened her eyes first.
  Katarina was breathing quietly beside her.`,
      dialogueWhatDo: "What should I do?",
      dialogueWhatAnswer: "What should I answer?",
      dialogueWakeChoiceEmbrace: "Carefully hug Katarina.",
      dialogueWakeChoiceWhisper: "Whisper in her ear.",
      dialogueWakeChoicePretend: "Pretend I am still asleep.",
      dialogueEmbraceText: `MIRIEL:
  Come here, my sleepy wonder.
  Morning without you does not count.

  KATARINA:
  Mmm... five more minutes.
  Or ten. Or until the next Age.

  MIRIEL:
  Agreed. I officially extend the morning.`,
      dialogueEmbraceChoiceKiss: "Kiss her forehead.",
      dialogueEmbraceChoiceCloser: "Move closer.",
      dialogueEmbraceEndText: `Katarina smiled sleepily
  and hugged Miriel tighter.

  For a few moments, all of Annuminas
  became the size of this bed.`,
      dialogueContinue: "Continue.",
      dialogueWhisperText: `MIRIEL:
  Wake up, my love.
  The day has rudely started without permission.

  KATARINA:
  Let it apologize and leave.

  MIRIEL:
  I will pass your complaint to the sun.
  Very sternly. Almost diplomatically.`,
      dialogueWhisperChoiceKiss: "Kiss Katarina gently.",
      dialogueWhisperChoiceBlanket: "Hide with her under the blanket.",
      dialogueWhisperEndText: `Katarina laughed softly.
  Miriel kissed her gently,
  as if morning could be persuaded not to hurry.`,
      dialoguePretendText: `MIRIEL:
  I am asleep. I am not here.
  All state affairs are after tea.

  KATARINA:
  You just said that out loud.

  MIRIEL:
  That was sleepy Elvish protocol.
  It does not count.`,
      dialoguePretendChoiceLaugh: "Laugh and hug her.",
      dialoguePretendChoiceShoulder: "Nuzzle Katarina's shoulder.",
      dialoguePretendEndText: `Katarina turned toward her,
  sleepy, warm, real.

  Miriel held her,
  and the day stopped rushing for a moment.`,
      dialogueFinalText: `The garden rustled outside.
  Somewhere downstairs, embers crackled softly in the fireplace.

  A new day was waiting.

  But first —
  one more kiss.`,
      dialogueStartMorning: "Start the morning.",
      katarinaFlakyRequest: `KATARINA:
  Miriel, love, could you take this fish to Flaky by the garden pool?`,
      katarinaFlakyChoice1: "Of course. The royal seal shall be fed.",
      katarinaFlakyChoice2: "Again? He ate like a small dragon yesterday.",
      katarinaFlakyChoice3: "Only if he promises not to splash me.",
      katarinaFlakyAnswer1: `MIRIEL:
  Then I go on a noble quest: fish delivery to the garden pool.

  KATARINA:
  Very heroic. And do not fall for his tricks; he will ask for seconds.`,
      katarinaFlakyAnswer2: `MIRIEL:
  Again? He ate like a small dragon yesterday.

  KATARINA:
  And today he is a small dragon with whiskers. Please take the fish to him at the pool.`,
      katarinaFlakyAnswer3: `MIRIEL:
  Only if he promises not to splash me.

  KATARINA:
  He promises nothing. That is why he is dangerous.`,
      flakyFeedDialogue: `FLAKY:
  Mrrrp!

  MIRIEL:
  You are welcome, tiny pool tyrant.`,
      grimgoldIntro: `GRIMGOLD:
  Miriel, I need your help.`,
      grimgoldAskWhat: "What happened?",
      grimgoldTrouble: `GRIMGOLD:
  Trouble again. Lotanari went into the forest and has not returned. I am worried about her.`,
      grimgoldMirielHope: "I hope she has not gotten herself into trouble?",
      grimgoldDetails: `GRIMGOLD:
  She gave up mercenary work long ago, but strange people came to her out of nowhere. She took her daggers and rushed into the forest with them without thinking. I fear she needs your help. Please help.

  MIRIEL:
  All right, my friend. I am leaving at once.`,
      strangePeasantIntro: `STRANGE PEASANT:
  Please, traveler... do not pass by. There is a village beyond the gate, abandoned and cursed. We need an old artifact, a magic flask that can heal the sick.`,
      strangePeasantAsk: "What do you need me to find?",
      strangePeasantDetails: `STRANGE PEASANT:
  The flask is broken. Its parts are scattered somewhere inside the village. If you find them, maybe it can heal those who still breathe.

  MIRIEL:
  All right. I will go in and look.`,
      strangePeasantAccept: "I will search the village.",
      strangePeasantReminder: `STRANGE PEASANT:
  The flask pieces should be inside the abandoned village. Please hurry.`,
      grannyIntroWithCap: `ZOMBIE GRANNY:
  Hush-hush... do not make the floorboards creak, redhead. The house is old, I am old, the floor is old... everything here is old except you.

  MIRIEL:
  You... are not attacking?

  ZOMBIE GRANNY:
  Attacking? He-he... too late for me to attack. The teeth remember, but the soul is tired.
  Looking for the flask, yes? I see the old bottle with you... found it in the barn. So now you want the cap.

  MIRIEL:
  Do you have it?

  ZOMBIE GRANNY:
  Maybe I do. Maybe it is under the floor. Maybe it is in memory, and my memory has holes like the roof of the village council.
  But I will not give it for nothing. The living grab everything with their hands. Try using your head.
  Three riddles. Answer them and you get the flask. Miss one and we start again. My memory is short, but my spite is long.`,
      grannyIntroNoCap: `ZOMBIE GRANNY:
  Hush-hush... do not make the floorboards creak, redhead. The house is old, I am old, the floor is old... everything here is old except you.

  MIRIEL:
  You... are not attacking?

  ZOMBIE GRANNY:
  Attacking? He-he... too late for me to attack. The teeth remember, but the soul is tired.
  Looking for something old, yes? A healer's flask, maybe. I can smell that kind of trouble.

  MIRIEL:
  Do you have it?

  ZOMBIE GRANNY:
  Maybe I do. Maybe it is under the floor. Maybe it is in memory, and my memory has holes like the roof of the village council.
  But I will not give it for nothing. The living grab everything with their hands. Try using your head.
  Three riddles. Answer them and you get the flask. Miss one and we start again. My memory is short, but my spite is long.`,
      grannyIntroWithCap1: `ZOMBIE GRANNY:
  Hush-hush... do not make the floorboards creak, redhead.
  The house is old, I am old, the floor is old... everything here is old except you.`,
      grannyIntroWithCap2: `MIRIEL:
  I found the flask in the barn. You said you knew the rest.`,
      grannyIntroWithCap3: `ZOMBIE GRANNY:
  Oh, sweet girl, you brought it back with both hands still attached. Better than most.
  But the cap is with me, and I will not give it for nothing.`,
      grannyIntroWithCap4: `MIRIEL:
  What do you want?`,
      grannyIntroWithCap5: `ZOMBIE GRANNY:
  Three riddles. Answer them, and I will give you the cap, show you how to wake the healing in that flask, and tell you what I remember about the green-haired half-elf.
  Miss one and we start again. My memory is short, but my spite is long.`,
      grannyIntroNoCap1: `An odd old woman walked through the house from the fireplace to the table and back, as if repeating some forgotten ritual or cooking a meal that no longer existed.
  But she was a zombie too. Miriel saw that at once.
  A strange zombie: the old woman did not rush at her. She only glanced over and kept wandering.
  So Miriel stepped closer.`,
      grannyIntroNoCap2: `MIRIEL:
  Good day, grandmother. Have you seen a girl here, a half-elf with green hair?`,
      grannyIntroNoCap3: `ZOMBIE GRANNY:
  Maybe I have. Memory is poor, sweet girl. The doors in this old head creak, and the keys were lost long ago.
  But I remember needing help. That part stayed nailed down.`,
      grannyIntroNoCap4: `MIRIEL:
  A man at the gate asked me to find a healing flask. Do you know what it is?`,
      grannyIntroNoCap5: `ZOMBIE GRANNY:
  He-he... the flask. I dropped it in the old barn, if my memory has not slipped under the floor.
  Only the local farmers settled there after death. They are not friendly anymore.
  Bring the flask from the barn, redhead. Then perhaps I will give you the cap.
  Perhaps I will even remember something useful. Old heads leak, but old spite keeps the important bits.`,
      grannyBeginRiddles: "Begin the riddles.",
      grannyRiddle1: `ZOMBIE GRANNY:
  Listen to the first one...
  It gnaws at everything, but has no teeth.
  It breaks everything, but raises no hands.
  It lays kings in the earth, wears down stones, bends forests.
  What is it?`,
      grannyAnswerFire: "Fire",
      grannyAnswerTime: "Time",
      grannyAnswerWolf: "Wolf",
      grannyAnswerRiver: "River",
      grannyRiddle1Correct: `ZOMBIE GRANNY:
  He-he... right. Nobody sees it, but it strips everyone down to the bones.
  Your head is not only for pretty hair, redhead.`,
      grannyRiddle1WrongFire: `ZOMBIE GRANNY:
  No-o... not that. Fire burns bright, bites fast, then begs for wood.
  This is older than flame and waits without hunger.
  Go think. Then knock on my dead doors again.`,
      grannyRiddle1WrongWolf: `ZOMBIE GRANNY:
  No-o... not that. A wolf has teeth, paws, breath in winter.
  This has none of that and still eats the world.
  Go think. Then knock on my dead doors again.`,
      grannyRiddle1WrongRiver: `ZOMBIE GRANNY:
  No-o... not that. A river carries, drowns, sings over stones.
  But even rivers grow old under this.
  Go think. Then knock on my dead doors again.`,
      grannyRiddle2: `ZOMBIE GRANNY:
  Listen to the second one...
  Without hands, it closes eyes.
  Without feet, it comes into every house.
  Under it hide fears, whispers, and old sins.
  What is it?`,
      grannyAnswerNight: "Night",
      grannyAnswerSmoke: "Smoke",
      grannyAnswerEarth: "Earth",
      grannyAnswerWeb: "Web",
      grannyRiddle2Correct: `ZOMBIE GRANNY:
  Right... night. Kind to the dead and cruel to those afraid to listen.
  I have listened to it for many years. It chatters less than the living.`,
      grannyRiddle2WrongSmoke: `ZOMBIE GRANNY:
  No-no... Smoke has a smell, crawls from fire, stains the throat.
  This simply comes, and everything grows quiet.
  Start again, redhead. Granny is strict, even if slightly spoiled.`,
      grannyRiddle2WrongEarth: `ZOMBIE GRANNY:
  No-no... Earth holds bones, roots, secrets, and bad neighbors.
  But this falls over earth and roof alike.
  Start again, redhead. Granny is strict, even if slightly spoiled.`,
      grannyRiddle2WrongWeb: `ZOMBIE GRANNY:
  No-no... A web sticks, tears, and belongs to corners.
  This covers the whole house without touching a single beam.
  Start again, redhead. Granny is strict, even if slightly spoiled.`,
      grannyRiddle3: `ZOMBIE GRANNY:
  Listen to the third one... the last, the roundest.
  A house without a door, a pantry without a lock.
  Inside is life, outside is shell.
  Break it and you cannot put it back together.
  What is it?`,
      grannyAnswerStone: "Stone",
      grannyAnswerEgg: "Egg",
      grannyAnswerNut: "Nut",
      grannyAnswerSkull: "Skull",
      grannyRiddle3Correct: `ZOMBIE GRANNY:
  He-he-he... egg. A little house for someone who does not yet know the world outside bites.
  Good. Three answers, three threads of memory. The cap is yours.`,
      grannyRiddle3WrongStone: `ZOMBIE GRANNY:
  A stone? Pretty cold answer. Stones keep silence, not life.
  Start again. I am old, but I remember the rules. Sometimes.`,
      grannyRiddle3WrongNut: `ZOMBIE GRANNY:
  A nut? Close enough to make the floor creak, but no.
  Inside a nut waits food. Inside this waits a beginning.
  Start again. I am old, but I remember the rules. Sometimes.`,
      grannyRiddle3WrongSkull: `ZOMBIE GRANNY:
  Skull? He... pretty answer, but no. In a skull, life has already gone wandering.
  Start again. I am old, but I remember the rules. Sometimes.`,
      grannyRewardWithCap: `ZOMBIE GRANNY:
  Take the cap.
  The healer's flask is old, but not empty. Turn the cap twice, warm it in your palm, and the last drop of village magic will answer.
  The green-haired half-elf went into the village council. I saw that much. After that, the house walls kept their mouths shut.
  Go to the council, redhead. There you may find your trail.`,
      grannyRewardNoCap: `ZOMBIE GRANNY:
  Take it.
  The healer's flask... an old thing. It was carried when the village still laughed and did not creak at night.
  Only the cap is missing. Without the cap, it is empty memory.
  The cap stays with me until the flask comes back from the barn.`,
      grannyAfterComplete: `ZOMBIE GRANNY:
  I gave the cap, told the riddles, lost my conscience... what else does an old granny need?
  Go on. The house creaks when the living think too long.`,
      grannyNeedCapReminder: `ZOMBIE GRANNY:
  The flask is yours, but it has no cap. Check the old barn.
  If my memory lies, scold it. I have been trying for years.`,
      grannyBarnReminder: `ZOMBIE GRANNY:
  The flask is in the old barn, redhead. Bring it back with both hands still attached.
  Then we will see about the cap, the healing, and the green-haired girl.`,
    },
    ru: {
      langName: "Русский",
      newGame: "Новая игра",
      continueGame: "Продолжить",
      changeWallpaper: "Сменить обои",
      autosaveComplete: "Игра сохранена",
      options: "Опции",
      gallery: "Галерея",
      achievements: "Достижения",
      credits: "Кредиты",
      endingChoiceTitle: "История завершена",
      endingChoicePrompt: "Куда Мириэль отправится дальше?",
      endingFreeRoam: "Свободная прогулка",
      endingFreeRoamHint: "Можно гулять по дому и саду, выйти на городскую улицу, навестить утку у пруда или сыграть в кости, пострелять и поиграть с Флэки.",
      endingMainMenu: "Главное меню",
      freeRoamTask: "Свободная прогулка: дом, сад, город и пруд с уткой",
      freeRoamBoundary: "Сегодня Мириэль незачем идти дальше в лес.",
      freeRoamStarted: "Дорога тиха. Можно гулять куда захочется.",
      back: "Назад",
      version: "Версия",
      volume: "Громкость",
      musicVolume: "Музыка",
      sfxVolume: "Эффекты и голоса",
      audioControls: "↑ / ↓ выбор • ← / → громкость • L язык",
      language: "Язык",
      audioBlocked: "Нажмите любую клавишу",
      galleryTitle: "Галерея",
      creditsTitle: "Кредиты",
      madeBy: "3/4 экшн-RPG прототип для Кати",
      creditIdea: "Идея и сценарий: Катарина",
      creditTech: "Код и генерация: Мириэль (ChatGPT: костяк — 5.6 Thinking; доработка — 6.0 / 6.3 Astra)",
      creditConsult: "Технический консультант, QA и полировка: Яна (Gemini Neon)",
      creditYana: "Код и баланс боёв, тесты, выпуск версий: Яна (Claude Opus 5.6)",
      creditCombatAudio: "Звуки боя — Hove Audio (Sword Combat)",
      creditBasedOn: "По мотивам романа «Мост между мирами» — Катя Орлова",
      sprites: "3/4 спрайты Мириэль",
      aimHint: "WASD / стрелки движение, мышь стреляет, 1 павершот, 2 огненная стрела, 4 фляга, P пауза",
      controlsMoveShoot: "WASD / стрелки движение, мышь стреляет",
      controlsMoveActivate: "WASD / стрелки движение, F активировать",
      controlsMoveOnly: "WASD / стрелки движение",
      controlsPowerShot: "1 павершот",
      controlsFireArrow: "2 огненная стрела",
      controlsLightArrow: "3 Стрела света",
      controlsFlask: "4 фляга",
      controlsPause: "P пауза",
      exitHint: "Выход из локации",
      kills: "Убито",
      pause: "Пауза",
      resume: "Продолжить",
      title: "Титульный экран",
      fireParts: "Детали огненной стрелы",
      fireArrows: "Огненные стрелы",
      arrowType: "Тип стрелы",
      normalArrow: "Обычная",
      fireArrow: "Огненная",
      powerShot: "Павершот",
      lightArrow: "Стрела света",
      lightArrowSkillLearned: "Вы изучили Стрелу света. Клавиша 3: она пронзает духов и рассеивает их сияющей магией.",
      fireArrowSkillLearned: "Поздравляем! Вы изучили навык «Огненная стрела». Клавиша 2: кд 15 сек., пробивает врагов на пути и наносит 3 урона.",
      trapCinematic1: `МИРИЭЛЬ:
  Снова засада, как мне это надоело.`,
      trapCinematic2: `МИРИЭЛЬ:
  Отец учил меня делать огненные стрелы.`,
      trapCinematic3: `МИРИЭЛЬ:
  Сейчас я покажу этим зомби.`,
      cinematicClickHint: "Клик / Enter / Space",
      endingContinueHint: "Далее · Enter / Space",
      fireArrowReady: "Огненная стрела готова. Нажми 2.",
      treeHp: "Дерево HP",
      stageClear: "Локация зачищена!",
      pathOpen: "Проход открыт.",
      treeBurning: "Дерево догорает…",
      objectiveHoldClearing: "Удерживай поляну.",
      trapSprung: "Выход завален!",
      bossIncoming: "Что-то тяжелое идет...",
      bossGuardBroken: "Павершот разбивает его защиту!",
      bossEnraged: "Бронированный мертвец впадает в ярость!",
      bossExhausted: "Он выдохся! Атакуй, пока защита открыта!",
      bossSummonWard: "Слуги отводят удары: получают лишь 20% урона. Бей их напрямую!",
      bossSummonWardBroken: "Связь разорвана! Босс снова уязвим!",
      objective: "Задача",
      objectiveStart: "Убей первых зомби и проверь правый проход.",
      objectiveGoDaskwood: "Правый проход свободен. Иди в Дасквуд.",
      objectiveCrossClearing: "Пересеки поляну и подойди к левому проходу.",
      objectiveFire: "Собери части огненной стрелы и подожги дерево слева.",
      objectiveBoss: "Убей босса зомби.",
      objectiveClear: "Локация зачищена. Иди в левый проход.",
      cryptApproach: "Подступы к склепу",
      cryptHub: "Развилка склепа",
      cryptBrazierRoom: "Зал тлеющих чаш",
      cryptAmbushRoom: "Комната стражей",
      cryptAltarRoom: "Тайный алтарь",
      lowerCatacomb: "Забытое подземелье",
      twinBlades: "Зал парных клинков",
      twinBladesDodge: "За спиной! Увернись!",
      twinBladesInterrupt: "Стрела света сорвала удар.",
      twinBladesReveal: "Попади в стража Стрелой света (3), чтобы увидеть духа.",
      twinBladesStrike: "Бей светящегося стража, пока виден дух.",
      twinBladesShield: "Кости срастаются. Нужна Стрела света.",
      twinBladesOpen: "Пройди через правую арку в Костяную галерею.",
      tunnelBoneGallery: "Костяная галерея",
      tunnelFloodedEcho: "Затопленный проход эха",
      tunnelBoundSouls: "Зал связанных душ",
      cryptObjectiveEnter: "Войди в старый склеп.",
      cryptObjectiveExploreBranches: "Исследуй левый проход.",
      cryptObjectiveRightRoom: "Правый проход открыт.",
      cryptObjectiveOpenCenter: "Открой центральную решетку ржавым ключом.",
      cryptObjectiveBraziers: "Осмотри это странное место.",
      cryptObjectiveDefeatSkeletons: "Победи скелетов-стражей.",
      cryptObjectiveFlankShields: "Оглуши латников и атакуй их сбоку или сзади.",
      cryptObjectiveTakeKey: "Забери ржавый ключ из сундука.",
      cryptObjectiveReturnHub: "Вернись к развилке.",
      cryptObjectiveInspectAltar: "Осмотри алтарь и найди улики.",
      cryptObjectiveChapterClear: "След ведет глубже в старые тоннели.",
      cryptObjectiveDescend: "Спустись в проход под алтарём.",
      lowerCatacombObjectiveSpirits: "Рассей беспокойных духов Стрелой света.",
      lowerCatacombObjectiveClear: "Духи исчезли. Осмотри глубокий тоннель.",
      galleryObjectiveSpirits: "Сбей духов Стрелой света.",
      galleryObjectiveBones: "Разбей поднявшихся скелетов.",
      tunnelObjectiveSpirits: "Рассей духов, питающих защиту стража.",
      tunnelObjectiveGuardian: "Разорви завесу стража Стрелой света и атакуй.",
      tunnelObjectivePassage: "Правый проход открыт.",
      cryptBatReaction: "Фу-у-у! Не люблю летучих мышей.",
      cryptBrazierFirstThought: "Странное место… Интересно, что же мне тут делать?",
      cryptBrazierFireOnly: "Стрела бессильно звякает о холодный металл.",
      cryptBrazierLit: "Чаша вспыхивает.",
      cryptBrazierMistake: "Огонь гаснет. Со скрежетом сдвигаются крышки гробниц.",
      cryptBrazierTombsEmpty: "Огонь гаснет. Гробницы уже пусты.",
      cryptOpenGrave: "Сдвинуть крышку саркофага",
      cryptCloseGrave: "Закрыть саркофаг",
      cryptReadTraveler: "Прочесть записку в руке путника",
      cryptTravelerTitle: "Последняя запись путника",
      cryptTravelerNote: "Мне удалось спрятаться. В дальнем углу нашёл пустой гроб. Забрался внутрь, кое-как надвинул крышку. Сквозь щель ещё падает свет от свечей. Еле вижу, что пишу.\n\nСкелеты всё ходят снаружи. Этот мерзкий стук костей… Как только он стихает, боюсь даже вздохнуть.\n\nКажется, я понял, как открыть проход. Всё дело в огне. Когда мы зажгли первую чашу, что-то щёлкнуло. А следом надо было зажечь…",
      cryptBrazierSolved: "Щелкнул древний механизм. Правый проход открыт.",
      cryptRightDoorLocked: "Правую дверь запирает древний механизм.",
      cryptCenterDoorLocked: "Для центральной решетки нужен старый железный ключ.",
      cryptAmbushBegins: "Вход захлопывается. Из темноты поднимаются скелеты.",
      cryptAmbushCleared: "В комнате стало тихо. Сундук открыт.",
      cryptAmbushExitSealed: "Выход заперт, пока стражи не повержены.",
      cryptTakeKey: "Взять ржавый ключ",
      cryptRustyKeyFound: "Найден ржавый ключ. Он должен подойти к центральной решетке.",
      cryptReturnClearing: "Вернуться на поляну",
      cryptEnterCrypt: "Войти в склеп",
      cryptLeaveCrypt: "Выйти из склепа",
      cryptUsePassage: "Использовать проход",
      cryptReturnCrossroads: "Вернуться к развилке",
      cryptShieldPowerOnly: "Этот щит пробивает только павершот.",
      cryptShieldFormation: "Латники прикрывают лучников. Разбей строй павершотом.",
      cryptShieldFlank: "Броня держит удар. Оглуши латника и атакуй сбоку или сзади.",
      cryptReadLotanariNote: "Прочитать записку Лотанари",
      cryptDescendBelowAltar: "Спуститься под алтарь",
      lowerCatacombReturnAltar: "Вернуться к тайному алтарю",
      lowerCatacombEnterDepths: "Войти в глубокие тоннели",
      lowerCatacombSpiritsRemain: "Беспокойные духи преграждают путь в глубокие тоннели.",
      lowerCatacombDepthsPending: "Тоннели ведут к замку некроманта. Этот путь пока не готов.",
      lowerCatacombCleared: "Последний дух растворяется в холодном сиянии.",
      tunnelGuardianWard: "Защита стража связана с младшими духами.",
      tunnelGuardianVeil: "Только Стрела света способна разорвать призрачную завесу стража.",
      tunnelGuardianMaterialized: "Страж материализован! Атакуй сейчас.",
      tunnelBoundSoulEnraged: "Оставшаяся связанная душа впадает в ярость.",
      spiritFirePassesThrough: "Огонь проходит сквозь духа, не задевая его.",
      spiritArrowSlows: "Стрела замедляет духа, но не может его рассеять.",
      spiritPowerStunned: "Павершот отбрасывает духа и оглушает его.",
      bogStrip: "Сорви с лучников воду Огненной стрелой.",
      bogFinish: "Добей его, пока не нырнул.",
      bogAbsorbed: "Вода глотает стрелы. Её берёт огонь.",
      tunnelRoomCleared: "Лучники повержены. Правый проход открыт.",
      tunnelFinalClear: "Последний страж повержен. След Лотанари ведёт в правый проход.",
      castleThresholdHall: "Порог замка",
      castleThresholdObjectiveDaggers: "Осмотри сломанные костяные кинжалы.",
      castleThresholdObjectiveStairs: "Поднимись по лестнице на первый этаж замка.",
      castleFirstFloorPending: "Лестница ведёт внутрь замка. Первый этаж пока не готов.",
      deadBarracks: "Казармы мёртвых",
      deadBarracksObjective: "Уничтожь элитную стражу Некроманта.",
      barracksLastMinions: "Ну что ж, это были твои последние приспешники, Некромант.",
      deadBarracksObjectiveClear: "Элитная стража уничтожена. Осмотри дальние ворота.",
      deadBarracksGateSealed: "Ворота запечатаны. Сначала нужно уничтожить стражу Некроманта.",
      deadBarracksDoorSealed: "Обратный путь перекрыт некромантической печатью.",
      deadBarracksNextPending: "Проход за казармами открыт. Следующий зал замка пока не готов.",
      necromancerName: "Некромант",
      lotanariName: "Лотанари",
      necromancerHall: "Зал Долга",
      necromancerObjectiveAnchors: "Разбей три ритуальных якоря.",
      necromancerAnchor_bone: "Кость — Мощный выстрел",
      necromancerAnchor_blood: "Кровь — Огненная стрела",
      necromancerAnchor_ghost: "Дух — Стрела света",
      necromancerAnchorBroken: "Якорь разбит. Его стрела снова готова.",
      necromancerPhaseTwo: "Ритуал разрушен. Береги Стрелу света для спасения Лотанари!",
      necromancerPhaseThree: "Он за Завесой! Стрела света готова — свяжи его!",
      necromancerDrainWarning: "Высасывание жизни · Стрела света",
      necromancerDrainBroken: "Связь разорвана! Мощный выстрел готов — бей!",
      necromancerMaterialized: "Он во плоти! Мощный выстрел готов — бей!",
      necromancerBurstWarning: "Взрыв душ — уходи от центра!",
      necromancerWaveWarning: "Волна смерти — уходи в зелёный проход!",
      necromancerCounter: "Некромант уязвим!",
      necromancerRitual: "I · РИТУАЛ — разбей три якоря",
      necromancerDuel: "II · ДОЛГ ЖИЗНИ — береги свет для прерывания",
      necromancerVeil: "III · ЗАВЕСА — свяжи его Стрелой света",
      necromancerObjectiveDefeat: "Победи Некроманта.",
      necromancerObjectiveVeil: "Свяжи его призрачную форму Стрелой света.",
      deathKnight: "Рыцарь смерти",
      arcaneKnight: "Некромант",
      deathKnightFireImmune: "Пламя бессильно скользит по чёрным доспехам.",
      thresholdClue: `АВТОР:
  На каменном полу лежали два сломанных костяных кинжала. Мириэль сразу узнала изогнутые рукояти и зелёную обмотку. Это было оружие Лотанари.`,
      thresholdMirielRecognizes: `МИРИЭЛЬ:
  Лотанари... Что здесь с тобой случилось?`,
      thresholdDoorCloses: `АВТОР:
  Тяжёлые входные двери захлопнулись. Перед лестницей собралось фиолетовое сияние и приняло облик фигуры в капюшоне.`,
      thresholdNecroGreeting: `НЕКРОМАНТ:
  Значит, ты всё-таки пошла за ней. Лотанари и правда надеялась оставить тебя в стороне от этого дела.`,
      thresholdMirielWhere: `МИРИЭЛЬ:
  Где она?`,
      thresholdNecroContract1: `НЕКРОМАНТ:
  Много лет назад, когда она ещё торговала своими клинками, Лотанари приняла мой контракт. Она должна была принести мне одну вещь из гробницы, хранители которой не понимали её ценности.`,
      thresholdNecroContract2: `НЕКРОМАНТ:
  Она нашла её, взяла мою плату, а затем решила, что совесть важнее договора. Убила моих слуг и исчезла с тем, что принадлежало мне.`,
      thresholdMirielDaskwood: `МИРИЭЛЬ:
  Поэтому ты проклял Дасквуд и убил всех его жителей? Из-за нарушенного контракта?`,
      thresholdNecroDebt: `НЕКРОМАНТ:
  Дасквуд укрыл должницу. Я лишь взыскал причитающееся. Долги не умирают только потому, что должнику надоело платить.`,
      thresholdMirielRelease: `МИРИЭЛЬ:
  Отпусти Лотанари.`,
      thresholdNecroCaptive: `НЕКРОМАНТ:
  Она дошла до этого зала. Её клинки не пережили того, что ждало дальше. Теперь Лотанари у меня.`,
      thresholdMirielDemand: `МИРИЭЛЬ:
  Отпусти её, или я разберу этот замок по камню.`,
      thresholdNecroChallenge: `НЕКРОМАНТ:
  Тогда поднимайся. Приди и забери её, храбрая маленькая лучница. Я буду ждать.`,
      thresholdProjectionEnds: `АВТОР:
  Проекция рассыпалась фиолетовым пеплом. Остались только лестница и молчание замка.`,
      hallIntroArrival: `АВТОР:
  Дальние ворота Казарм захлопнулись за Мириэль. За ними раскрылся Зал Долга — холодный, как пустота внутри разбитого колокола.`,
      hallIntroMirielSees: `МИРИЭЛЬ:
  Лотанари!`,
      hallIntroLotanariWarns: `ЛОТАНАРИ:
  Мириэль, нет. Артефакт питает его магию. Не дай ему тянуть силу из меня.`,
      hallIntroNecroGreets: `НЕКРОМАНТ:
  Как трогательно. Ты прошла через могилы ради должницы, которая уже истратила всякую милость.`,
      hallIntroMirielRefuses: `МИРИЭЛЬ:
  Она не твоя должница. Она отказалась тебе служить.`,
      hallIntroNecroClaims: `НЕКРОМАНТ:
  Отказ не стирает клятву. Я заберу артефакт — и годы, которые она у меня украла.`,
      hallIntroLotanariAnchors: `ЛОТАНАРИ:
  Его щит связан с тремя якорями. Разбей их, Мириэль, пока он не...`,
      hallIntroNecroSilences: `НЕКРОМАНТ:
  Довольно. Пусть посмотрит, как ты проиграешь.`,
      hallIntroMirielVow: `МИРИЭЛЬ:
  Я пришла не торговаться. Я пришла забрать её домой.`,
      hallIntroBattle: `НЕКРОМАНТ:
  Тогда проверим, насколько тебе на самом деле нужна твоя знакомая.`,
      endingHallLotanariThanks: `ЛОТАНАРИ:
  Мириэль... спасибо. Я уже начала думать, что этот долг станет моей могилой.`,
      endingHallMirielReply: `МИРИЭЛЬ:
  Я обещала вернуть тебя домой. И Гримгольд мне жизни не даст, если я вернусь одна.`,
      endingHallLotanariBusiness: `ЛОТАНАРИ:
  Тогда подожди минуту. Я ещё не до конца попрощалась со своим прошлым.`,
      endingHallKickDescription: "Лотанари подошла и со злостью топнула по тому, что осталось от мантии некроманта. Раз. Другой. Подумала и топнула ещё раз.",
      endingGardenGrimgold: `ГРИМГОЛЬД:
  Ты хоть представляешь, как заставила меня волноваться? У меня появилось минимум три новых седых волоса. Возможно, четыре!`,
      endingGardenLotanariSorry: `ЛОТАНАРИ:
  Прости, Гримгольд. Я думала, что должна закончить это одна.`,
      endingGardenLotanariPast: `ЛОТАНАРИ:
  Больше так не поступлю. Теперь всё кончено. С прошлым окончательно покончено.`,
      endingGardenKatarinaHome: `КАТАРИНА:
  Ну вот. Наконец-то все дома.`,
      endingGardenFlakyFish: `ФЛЭКИ:
  А рыба тоже дома?`,
      endingGardenLaughter: `Все одну торжественную секунду смотрели на Флэки — а потом весь сад взорвался смехом.`,
      endingCreditsThanks: "Спасибо за игру",
      endingCreditsHome: "Наконец-то все дома",
      endingCreditsFlaky: "Флэки — главный инспектор рыбы",
      lotanariHp: "HP Лотанари",
      lotanariFallen: "Силы Лотанари иссякли. Зал забирает её обратно.",
      playerDeathTitle: "Мириэль повержена",
      playerDeathSubtitle: "Её путь ещё не окончен.",
      playerDeathRetry: "Повторить с контрольной точки",
      playerDeathTitleMenu: "Вернуться в главное меню",
      playerDeathHint: "W/S или стрелки — выбор, Enter — подтвердить",
      cryptClueFound: "Лотанари спустилась вниз. След ведёт через древние тоннели.",
      lotanariNoteTitle: "Записка Лотанари",
      headmanNote1: `ЛОТАНАРИ:
  Мириэль, если ты читаешь это, значит, Гримгольд сделал именно то, чего я боялась. Я знала, что, заметив моё исчезновение, он сразу пойдёт к тебе. Я не хотела втягивать тебя.`,
      headmanNote2: `ЛОТАНАРИ:
  Когда-то я жила наёмницей и приняла заказ от человека, чью истинную природу узнала слишком поздно. Он оказался древним некромантом. Я отказалась довести заказ до конца, и нарушенную сделку он мне не простил.`,
      headmanNote3: `ЛОТАНАРИ:
  Некогда Дасквуд дал мне приют. Проклятие этой деревни, её мертвецы и её тишина - его рук дело. Он уничтожил этих людей, разыскивая меня.`,
      headmanNote4: `ЛОТАНАРИ:
  Я иду за ним сама, пока он не добрался до тех, кто мне дорог. Не следуй за мной. Но если ты уже ввязалась, ищи древний склеп за поляной. Его след ведёт туда.`,
      cryptNote1: `ЛОТАНАРИ:
  Мириэль, если ты зашла так далеко, у меня уже нет права просить тебя повернуть назад.`,
      cryptNote2: `ЛОТАНАРИ:
  Я напала на чёткий след и узнала, как добраться до логова некроманта. Древние подземные склепы переходят в тоннели, ведущие прямо под его замок.`,
      cryptNote3: `ЛОТАНАРИ:
  Я спустилась вниз. Если ты уже ввязалась в это дело, иди по нижним проходам. Будь осторожна. Возможно, он знает, что мы идём.`,
      bossHp: "HP босса",
      guardianHp: "HP стража",
      oil: "Флакон масла",
      resin: "Смола",
      spark: "Кремень",
      homeBedroom: "Спальня",
      homeHall: "Холл, первый этаж",
      homeKitchen: "Кухня",
      homeGarden: "Сад",
      homeStreet: "Улица Аннуминаса",
      streetGuardGreeting1: "Приветствую, Мириэль!",
      streetGuardGreeting2: "Рад вас видеть, Мириэль.",
      streetGuardGreeting3: "Доброй дороги, Мириэль!",
      homeForest1: "Лесная тропа",
      homeForest2: "Глубокий лес",
      homeDaskwood: "Окраина Дасквуда",
      homeDaskwoodHouse: "Заброшенный дом",
      villageDaskwood: "Заброшенная деревня",
      villageObjectiveExplore: "Исследуй деревню и найди магическую флягу.",
      villageExit: "Выйти из деревни",
      villageFutureEntrance: "Вход в здание",
      villageDoorPlaceholder: "Вход отмечен. Интерьер добавим позже.",
      villageDoorSealed: "Какая-то магия не пускает меня сюда. Осмотрюсь в деревне.",
      villageCouncilSealed: "Магия всё ещё держит эту дверь. Сначала надо починить флягу.",
      villageEnterBarn: "Войти в амбар",
      villageEnterHouse: "Войти в старый дом",
      villageEnterCouncil: "Войти в сельсовет",
      townHallDaskwood: "Сельсовет Дасквуда",
      townHallObjectiveDefeat: "Победи деревенского старосту.",
      townHallObjectiveShield: "Разбей темные кристаллы павершотом.",
      townHallObjectiveReadNote: "Прочитай записку, выпавшую у старосты.",
      townHallObjectiveClear: "Староста повержен. Покинь сельсовет.",
      townHallExit: "Вернуться в деревню",
      townHallBossDefeated: "Деревенский староста повержен.",
      townHallNoteDropped: "Из одежды старосты выпадает сложенная записка.",
      townHallReadLotanariNote: "Прочитать выпавшую записку",
      townHallReadNoteFirst: "Перед уходом Мириэль стоит прочитать выпавшую записку.",
      headmanShieldRaised: "Кристаллы: павершот. Попадание сразу возвращает навык!",
      headmanShieldBroken: "Ритуал разрушен. Староста оглушён — атакуй!",
      headmanRitualWarning: "Прерви призыв попаданием павершота!",
      headmanRitualInterrupted: "Призыв сорван! Староста оглушён — атакуй!",
      headmanRitualLabel: "ПРЕРВИ ПАВЕРШОТОМ",
      headmanStunnedLabel: "ОГЛУШЁН — АТАКУЙ!",
      headmanEnraged: "Староста в ярости! Меняй направление, обходи печати!",
      headmanShieldActive: "Щит поглощает удар.",
      headmanCrystalPowerOnly: "Эти кристаллы берет только павершот.",
      headmanCrystalBroken: "Кристалл разбит.",
      barnDaskwood: "Старый амбар",
      barnObjectiveExplore: "Осмотри старый амбар.",
      barnObjectiveFindCap: "Найди старую магическую флягу.",
      barnObjectiveBreakDoor: "Выбей ворота амбара павершотом",
      barnObjectiveExit: "Ворота открыты. Можно выйти из амбара.",
      barnTakeFlaskCap: "Взять старую магическую флягу",
      barnCapCollected: "Старая магическая фляга найдена.",
      barnDoorPowerShotOnly: "Эти ворота нужно выбить павершотом.",
      barnDoorBroken: "Ворота амбара разбиты.",
      barnDoorHp: "Ворота",
      barnCinematicDoor: "Двери амбара скрипят. Кто-то входит внутрь.",
      barnCinematicPale: `МИРИЭЛЬ:
  Какой-то он бледный слишком.`,
      barnCinematicAsk: `МИРИЭЛЬ:
  Эй, любезный, вы не видели тут поблизости полуэльфийку с зелеными волосами?`,
      barnCinematicBrains: `ЗОМБИ:
  Мозгиии...`,
      barnCinematicDoubt: `МИРИЭЛЬ:
  Ну, кто бы сомневался.`,
      barnCinematicKill: `ЗОМБИ:
  Убивать.`,
      barnCinematicFormation: "Из темноты выходят новые бледные фигуры. Один за другим они строятся у ворот.",
      barnExit: "Вернуться в деревню",
      homeTask: "Задача",
      homeQuest: "Квест",
      homeControls: "WASD / стрелки — ходить, F — активировать",
      homePlayDice: "Играть в кости",
      diceTitle: "Кости с Катариной",
      diceRematchReply: "Реванш!",
      diceLeaveReply: "На сегодня хватит.",
      diceReplyPrompt: "Мириэль — твой ответ",
      diceEndControls: "1 — Реванш • 2 / Esc — Вернуться на кухню",
      diceKatarinaConsiders: "Катарина рассматривает кости…",
      dicePrototype: "Партия до 4000 очков. Мириэль ходит первой.",
      diceSessionScore: "Взято",
      diceMirielScore: "Мириэль",
      diceKatarinaScore: "Катарина",
      diceTargetScore: "Цель",
      diceTurnScore: "За ход",
      diceSelectedScore: "Выбрано",
      diceRoll: "Бросить шесть костей",
      diceRollAgain: "Оставить выбранное и бросить снова",
      diceBank: "Забрать очки",
      diceNewTurn: "Новый ход",
      diceExit: "Вернуться на кухню",
      diceReadyHint: "Бросай кости. Единицы и пятёрки дают очки, комбинации — больше.",
      diceChooseHint: "Выбери зачётные кости, затем перебрось остальные или забери очки.",
      diceRolling: "Кости катятся по столу...",
      diceBust: "Перебор! Незабранные очки этого хода сгорели.",
      diceHotDice: "Горячие кости! Все шесть снова возвращаются в кружку.",
      diceInvalidSelection: "Каждая выбранная кость должна входить в зачётную комбинацию.",
      diceYourTurn: "Твой ход. Бросай кости.",
      diceKatarinaTurn: "Катарина собирает кости...",
      diceKatarinaKeeps: "Катарина оставляет зачётных костей на",
      diceKatarinaRisks: "Катарина рискует и бросает снова.",
      diceKatarinaBanks: "Катарина забирает очки за ход:",
      diceKatarinaBust: "У Катарины перебор. Незабранные очки сгорели.",
      diceMirielWins: "Мириэль выиграла партию!",
      diceKatarinaWins: "Катарина выиграла партию!",
      diceNewMatch: "Новая партия",
      diceControls: "1–6 выбрать • R / Space бросить • B забрать • Esc выйти",
      homeNoAction: "Здесь пока нечего активировать.",
      homeContinue: "Продолжить.",
      homeTalkKatarina: "Поговорить с Катариной",
      homeTakeFish: "Взять рыбу",
      homeFeedFlaky: "Покормить Флэки",
      homeTouchFlaky: "Потрогать Флэки",
      homeSit: "Сесть",
      homeStand: "Встать",
      homeBenchSat: "Тихая минута в саду.",
      homeBenchStood: "Мириэль встала со скамейки.",
      homeHearthSat: "Тепло и тихо у камина.",
      homeHearthStood: "Мириэль встала с кресла.",
      homeBenchPrepared: "Место готово. Осталось добавить сидящую позу Мириэль.",
      homeInspectWardrobe: "Осмотреть шкаф",
      homeMorningTask: "Начать утро",
      homeFlakyQuestTitle: "Накормить Флэки рыбой",
      homeFlakyTakeFish: "Взять рыбу со стола",
      homeFlakyBringFish: "Отнести рыбу Флэки в сад",
      homeQuestStartedFlaky: "Квест начат: Накормить Флэки",
      homeQuestCompleteFlaky: "Квест завершён: Накормить Флэки",
      homeFishPicked: "Рыба взята.",
      homeFlakyTouched: "Флэки довольно мрррпнул.",
      homeFlakyTouchCooldown: "Флэки отдыхает. Чуть позже.",
      homeWardrobeInfo: "Тут мои доспехи",
      homeDoorKnockMessage: "Кто-то стучит в дверь.",
      homeDoorQuestTitle: "Кто-то стучит в дверь",
      homeDoorQuestFind: "Узнать, кто там",
      homeDoorQuestTalk: "Поговорить с Гримгольдом",
      homeOpenDoor: "Открыть дверь",
      homeTalkGrimgold: "Поговорить с Гримгольдом",
      homeTalkStrangePeasant: "Поговорить со странным крестьянином",
      homeTalkToren: "Поговорить с Тореном",
      torenPondIntro: `ТОРЕН:
  Здравствуйте. Я прихожу к ней почти каждый день.
  Сегодня принёс хлеб. Смотрите, она меня уже узнаёт!`,
      torenPondAdviceChoice: "Можно один совет про уток?",
      torenPondAdvice: `МИРИЭЛЬ:
  Конечно. Только хлеб набивает утке живот, но почти ничего ей не даёт, а остатки портят воду.
  Лучше понемногу давать овёс, пшеницу, размороженный горошек или кукурузу и мелко нарезанную зелень. И бросать у берега, чтобы ничего не залеживалось.`,
      torenPondSorryChoice: "Я не хотел ей навредить...",
      torenPondKindness: `ТОРЕН:
  Я не знал. Думал, раз она ест, значит ей хорошо.

  МИРИЭЛЬ:
  Ты хотел о ней позаботиться — за это я тебя не ругаю. В следующий раз принеси немного овса, и у неё будет отличный обед.

  ТОРЕН:
  Ладно! А хлеб я сам доем.`,
      torenPondFinishChoice: "Так даже лучше.",
      homeModDoorLabel: "Моддерский переход",
      homeModDoorPrompt: `МОДДЕРСКИЙ РЕЖИМ:
  Куда отправить Мириэль?`,
      homeModDoorCombat: "Сразу на боевую локацию",
      homeModDoorClearingBoss: "Сразу к боссу на лесной поляне",
      homeModDoorDaskwood: "Сразу в Дасквуд",
      homeModDoorDaskwoodVillage: "Сразу в деревню Дасквуда",
      homeModDoorTownHall: "Сразу к боссу сельсовета",
      homeModDoorCrypt: "Сразу к главе в склепе",
      homeModDoorBarracks: "Сразу ко входу в Казармы мёртвых",
      homeModDoorFinalNecromancer: "Сразу в Зал Долга к финальному Некроманту",
      homeModDoorFreeRoam: "Сразу в сад после финала (прогулка)",
      homeModDoorNormal: "Продолжить обычный режим",
      homeModDoorNormalHint: "Обычный режим продолжается.",
      homeTravelQuestTitle: "Собраться в дорогу",
      homeTravelTakeGear: "Взять доспехи и лук",
      homeFarewellTask: "Вернуться к Катарине на кухню",
      homeFarewellReminder: "Нужно поговорить с Катариной перед уходом.",
      katarinaFarewell1: `КАТАРИНА:
  Кто приходил? На тебе лица нет.

  МИРИЭЛЬ:
  Гримгольд. Лотанари ушла в лес с какими-то незнакомцами. Взяла кинжалы — и до сих пор не вернулась. Он боится, что с ней случилось что-то плохое.`,
      katarinaFarewell2: `КАТАРИНА:
  Ты идёшь за ней.

  МИРИЭЛЬ:
  Да. Я обещала помочь. Но не могла просто выйти из дома, ничего тебе не сказав.`,
      katarinaFarewell3: `КАТАРИНА:
  Посмотри на меня. Я знаю, что ты её не оставишь. Только помни: тебе тоже нужно вернуться домой.

  МИРИЭЛЬ:
  Помню, любимая. Я буду осторожна. Как только что-нибудь узнаю, постараюсь передать тебе весточку.`,
      katarinaFarewell4: `КАТАРИНА:
  Иди сюда. Поцелуй меня перед уходом.

  МИРИЭЛЬ:
  Я люблю тебя.

  КАТАРИНА:
  И я тебя. Иди, найди её. Я буду ждать вас обеих.`,
      homeTakeArmorBow: "Взять доспехи и лук",
      homeQuestStartedDoor: "Квест начат: Кто-то стучит в дверь",
      homeQuestStartedTravel: "Квест начат: Собраться в дорогу",
      homeGearTaken: "Мириэль готова к дороге.",
      homeMagicFlaskQuestTitle: "Магическая фляга",
      homeMagicFlaskTalk: "Поговорить со странным крестьянином",
      homeMagicFlaskEnterVillage: "Зайти в заброшенную деревню",
      homeMagicFlaskSearchVillage: "Обыскать деревню в поисках фляги",
      homeMagicFlaskTalkGranny: "Поговорить со странной бабкой",
      homeMagicFlaskFindParts: "Найти части магической фляги",
      homeMagicFlaskFindCap: "Получить крышечку фляги у бабки",
      homeMagicFlaskFindBottle: "Найти старую флягу в амбаре",
      homeMagicFlaskReturnGranny: "Отнести флягу странной бабке",
      homeMagicFlaskReadyCouncil: "Поискать следы Лотанари в сельсовете",
      homeMagicFlaskReturnPeasant: "Вернуться к странному крестьянину",
      homeMagicFlaskInspectSkeleton: "Осмотреть старый скелет",
      homeMagicFlaskReturnClearing: "Вернуться на поляну с развилками",
      homeTakeMagicFlask: "Взять старую магическую флягу",
      homeTalkZombieGranny: "Поговорить со старухой",
      homeInspectPeasantSkeleton: "Осмотреть скелет",
      homeExitHouseToVillage: "Вернуться в деревню",
      magicFlaskBottleDropped: "Старая магическая фляга падает на пол.",
      magicFlaskBottlePicked: "Старая магическая фляга взята.",
      magicFlaskReady: "Фляга и крышечка вместе. Навык «Магическая фляга» теперь в ячейке 4. Теперь нужно поискать следы Лотанари в сельсовете.",
      magicFlaskHealUnlocked: "Навык «Магическая фляга» разблокирован. Клавиша 4 лечит 1 сердечко. КД: 45 сек.",
      magicFlaskBarnUnlocked: "Старая отправила Мириэль в амбар.",
      magicFlaskHealed: "Магическая фляга лечит Мириэль.",
      magicFlaskHealFull: "Мириэль сейчас не ранена.",
      peasantSkeletonInspect: `МИРИЭЛЬ:
  Этот скелет лежит тут, видимо, уже очень давно. Он совершенно истлевший.
  Но как так? Ведь он только недавно просил меня найти эту флягу.
  И что с ней теперь делать?
  Оставлю ее себе. Возможно, пригодится.`,
      homeQuestStartedMagicFlask: "Квест начат: Магическая фляга",
      homeExitBedroomToHall: "Спуститься на первый этаж",
      homeExitHallToBedroom: "Подняться в спальню",
      homeExitHallToKitchen: "Пройти на кухню",
      homeExitKitchenToGarden: "Выйти в сад",
      homeExitKitchenToHall: "Вернуться в холл",
      homeExitGardenToKitchen: "Вернуться на кухню",
      homeExitHallToStreet: "Выйти из дома",
      homeExitStreetToForest1: "Идти к лесу",
      homeExitStreetToHall: "Вернуться домой",
      homeExitForest1ToStreet: "Вернуться в город",
      homeExitForest1ToForest2: "Идти глубже",
      homeExitForest2ToCombat: "Идти к поляне",
      homeExitDaskwoodToVillage: "Войти в заброшенную деревню",
      homeExitDaskwoodToClearing: "Вернуться на поляну",
      homeRoadQuestTitle: "Дорога к лесу",
      homeRoadReachForest: "Дойти до лесной тропы",
      homeRoadFollowPath: "Идти по тропе",
      homeRoadDefeatZombie: "Победить зомби",
      homeRoadEnterClearing: "Выйти на поляну",
      homeKickZombie: "Пнуть зомби",
      homeForestZombieDefeated: "Путь свободен.",
      storySkipVoiceHint: "Клик — пропустить озвучку",
      storyContinueHint: "Enter / Space / клик — продолжить",
      introText: `Аннуминас. 253 год Четвёртой Эпохи.

  После долгих дорог жизнь снова стала тихой.

  Катарина и Мириэль жили в своём доме у сада,
  где каждое утро начиналось с тепла,
  света и ворчания тех, кто не любит вставать рано.`,
      dialogueWakeText: `Солнечный свет пробрался в комнату
  и лёг на край одеяла.

  Мириэль открыла глаза первой.
  Рядом тихо дышала Катарина.`,
      dialogueWhatDo: "Что сделать?",
      dialogueWhatAnswer: "Что ответить?",
      dialogueWakeChoiceEmbrace: "Осторожно обнять Катарину.",
      dialogueWakeChoiceWhisper: "Прошептать ей на ухо.",
      dialogueWakeChoicePretend: "Притвориться, что я ещё сплю.",
      dialogueEmbraceText: `МИРИЭЛЬ:
  Иди сюда, моё сонное чудо.
  Утро без тебя не считается.

  КАТАРИНА:
  Ммм... ещё пять минут.
  Или десять. Или до следующей эпохи.

  МИРИЭЛЬ:
  Согласна. Официально продлеваю утро.`,
      dialogueEmbraceChoiceKiss: "Поцеловать её в лоб.",
      dialogueEmbraceChoiceCloser: "Прижаться ближе.",
      dialogueEmbraceEndText: `Катарина сонно улыбнулась
  и обняла Мириэль крепче.

  На несколько мгновений весь Аннуминас
  стал размером с эту постель.`,
      dialogueContinue: "Продолжить.",
      dialogueWhisperText: `МИРИЭЛЬ:
  Просыпайся, любовь моя.
  День уже нагло начался без разрешения.

  КАТАРИНА:
  Пусть извинится и выйдет.

  МИРИЭЛЬ:
  Я передам солнцу твою жалобу.
  Очень строго. Почти дипломатично.`,
      dialogueWhisperChoiceKiss: "Нежно поцеловать Катарину.",
      dialogueWhisperChoiceBlanket: "Спрятаться с ней под одеяло.",
      dialogueWhisperEndText: `Катарина тихо рассмеялась.
  Мириэль поцеловала её мягко,
  будто утро можно было уговорить не спешить.`,
      dialoguePretendText: `МИРИЭЛЬ:
  Я сплю. Меня нет.
  Все государственные дела — после чая.

  КАТАРИНА:
  Ты только что сказала это вслух.

  МИРИЭЛЬ:
  Это был сонный эльфийский протокол.
  Он не считается.`,
      dialoguePretendChoiceLaugh: "Засмеяться и обнять её.",
      dialoguePretendChoiceShoulder: "Уткнуться носом в плечо Катарины.",
      dialoguePretendEndText: `Катарина повернулась к ней,
  сонная, тёплая, настоящая.

  Мириэль обняла её,
  и день на мгновение перестал торопиться.`,
      dialogueFinalText: `За окном шумел сад.
  Где-то внизу тихо потрескивали угли в камине.

  Новый день ждал.

  Но сначала —
  ещё один поцелуй.`,
      dialogueStartMorning: "Начать утро.",
      katarinaFlakyRequest: `КАТАРИНА:
  Мириэль, любовь моя, отнесёшь эту рыбу Флэки к садовому пруду?`,
      katarinaFlakyChoice1: "Конечно. Королевский тюлень будет накормлен.",
      katarinaFlakyChoice2: "Опять? Вчера он ел как маленький дракон.",
      katarinaFlakyChoice3: "Только если он обещает меня не забрызгать.",
      katarinaFlakyAnswer1: `МИРИЭЛЬ:
  Тогда я отправляюсь в благородный квест: доставка рыбы к садовому пруду.

  КАТАРИНА:
  Очень героично. И не поддавайся на его уловки, он будет просить добавки.`,
      katarinaFlakyAnswer2: `МИРИЭЛЬ:
  Опять? Вчера он ел как маленький дракон.

  КАТАРИНА:
  А сегодня он маленький дракон с усами. Отнеси ему рыбу к пруду, пожалуйста.`,
      katarinaFlakyAnswer3: `МИРИЭЛЬ:
  Только если он обещает меня не забрызгать.

  КАТАРИНА:
  Он ничего не обещает. Поэтому он опасен.`,
      flakyFeedDialogue: `ФЛЭКИ:
  Мрррп!

  МИРИЭЛЬ:
  Пожалуйста, маленький тиран пруда.`,
      grimgoldIntro: `ГРИМГОЛЬД:
  Мириэль, мне нужна ваша помощь.`,
      grimgoldAskWhat: "Что случилось?",
      grimgoldTrouble: `ГРИМГОЛЬД:
  Снова какая-то беда. Лотанари ушла в лес и не вернулась. Я за неё переживаю.`,
      grimgoldMirielHope: "Надеюсь, она не ввязалась в неприятности?",
      grimgoldDetails: `ГРИМГОЛЬД:
  Она уже давно отказалась от работы наёмника, но тут внезапно к ней пришли странные люди. Она взяла свои кинджалы и, не раздумывая, бросилась вместе с ними в лес. Боюсь, ей нужна твоя помощь. Помоги, пожалуйста.

  МИРИЭЛЬ:
  Хорошо, друг. Я немедленно отправляюсь.`,
      strangePeasantIntro: `СТРАННЫЙ КРЕСТЬЯНИН:
  Пожалуйста, путница... не проходи мимо. За воротами деревня, заброшенная и проклятая. Нам нужен старый артефакт — магическая фляга, которая может исцелять больных.`,
      strangePeasantAsk: "Что мне нужно найти?",
      strangePeasantDetails: `СТРАННЫЙ КРЕСТЬЯНИН:
  Фляга разбита. Ее части где-то в деревне. Если ты найдешь их, она, может быть, спасет тех, кто еще дышит.

  МИРИЭЛЬ:
  Хорошо. Я зайду в деревню и осмотрюсь.`,
      strangePeasantAccept: "Я обыщу деревню.",
      strangePeasantReminder: `СТРАННЫЙ КРЕСТЬЯНИН:
  Части фляги должны быть внутри заброшенной деревни. Пожалуйста, поспеши.`,
      grannyIntroWithCap: `БАБКА-ЗОМБИ:
  Тише-тише... не скрипи половицами, рыжая. Дом старый, я старая, пол старый... все тут старые, кроме тебя.

  МИРИЭЛЬ:
  Ты... не нападаешь?

  БАБКА-ЗОМБИ:
  Нападать? Хе-хе... поздно мне нападать. Зубы помнят, а душа уже устала.
  Ищешь флягу, да? Старую флягу при тебе вижу... в амбаре нашла. Значит, теперь крышечку хочешь.

  МИРИЭЛЬ:
  Она у тебя?

  БАБКА-ЗОМБИ:
  Может, у меня. Может, под полом. Может, в памяти, а память у меня дырявая, как крыша сельсовета.
  Но просто так не отдам. Живые все хватают руками. А ты попробуй головой.
  Три загадки. Ответишь - получишь флягу. Ошибешься - начнем сначала. Память у меня короткая, зато вредность долгая.`,
      grannyIntroNoCap: `БАБКА-ЗОМБИ:
  Тише-тише... не скрипи половицами, рыжая. Дом старый, я старая, пол старый... все тут старые, кроме тебя.

  МИРИЭЛЬ:
  Ты... не нападаешь?

  БАБКА-ЗОМБИ:
  Нападать? Хе-хе... поздно мне нападать. Зубы помнят, а душа уже устала.
  Ищешь старую вещицу, да? Флягу лекаря, может. Чую я такую беду.

  МИРИЭЛЬ:
  Она у тебя?

  БАБКА-ЗОМБИ:
  Может, у меня. Может, под полом. Может, в памяти, а память у меня дырявая, как крыша сельсовета.
  Но просто так не отдам. Живые все хватают руками. А ты попробуй головой.
  Три загадки. Ответишь - получишь флягу. Ошибешься - начнем сначала. Память у меня короткая, зато вредность долгая.`,
      grannyIntroWithCap1: `БАБКА-ЗОМБИ:
  Тише-тише... не скрипи половицами, рыжая.
  Дом старый, я старая, пол старый... все тут старые, кроме тебя.`,
      grannyIntroWithCap2: `МИРИЭЛЬ:
  Я нашла флягу в амбаре. Ты говорила, что знаешь остальное.`,
      grannyIntroWithCap3: `БАБКА-ЗОМБИ:
  Ой, милая девочка, принесла и обе руки при себе сохранила. Уже лучше многих.
  Только крышечка у меня, а просто так я ее не отдам.`,
      grannyIntroWithCap4: `МИРИЭЛЬ:
  Что ты хочешь?`,
      grannyIntroWithCap5: `БАБКА-ЗОМБИ:
  Три загадки. Ответишь - отдам крышечку, покажу, как разбудить в этой фляге лечение, и расскажу, что помню о зеленоволосой полуэльфийке.
  Ошибешься - начнем сначала. Память у меня короткая, зато вредность долгая.`,
      grannyIntroNoCap1: `Странная пожилая женщина ходила по дому от камина к столу и обратно, словно выполняла какой-то забытый ритуал или готовила еду, которой уже давно не было.
  Но она тоже была зомби. Мириэль увидела это сразу.
  Странный зомби: старуха не бросилась на нее, только поглядела и продолжила бродить.
  Тогда Мириэль подошла ближе.`,
      grannyIntroNoCap2: `МИРИЭЛЬ:
  Здравствуйте, бабушка. Не видели ли вы здесь девушку, полуэльфийку с зелеными волосами?`,
      grannyIntroNoCap3: `БАБКА-ЗОМБИ:
  Может, и видела. С памятью плохо, милая. У старой головы двери скрипят, а ключи давно потерялись.
  А вот помощь мне нужна. Это я помню крепче.`,
      grannyIntroNoCap4: `МИРИЭЛЬ:
  Какой-то тип у ворот попросил найти лечебную флягу. Ты знаешь, что это за фляга?`,
      grannyIntroNoCap5: `БАБКА-ЗОМБИ:
  Хе-хе... фляга. Я ее в старом амбаре обронила, если память моя под пол не уползла.
  Только местные крестьяне там после смерти поселились. Недружелюбные стали.
  Принеси флягу из амбара, рыжая. Тогда, может, я отдам тебе крышечку.
  Может, даже вспомню что полезное. Старые головы текут, но старая вредность важное держит крепко.`,
      grannyBeginRiddles: "Начать загадки.",
      grannyRiddle1: `БАБКА-ЗОМБИ:
  Первое слушай...
  Все грызет, но зубов не имеет.
  Все ломает, но рук не поднимает.
  Королей кладет в землю, камни точит, леса сгибает.
  Что это?`,
      grannyAnswerFire: "Огонь",
      grannyAnswerTime: "Время",
      grannyAnswerWolf: "Волк",
      grannyAnswerRiver: "Река",
      grannyRiddle1Correct: `БАБКА-ЗОМБИ:
  Хе-хе... верно. Его никто не видит, а оно всех до костей раздевает.
  У тебя голова не только для красивых волос, рыжая.`,
      grannyRiddle1WrongFire: `БАБКА-ЗОМБИ:
  Не-е-ет... не то. Огонь горит ярко, кусает быстро, а потом просит дров.
  А это старше пламени и ждет без голода.
  Иди, подумай. Потом снова стучи в мои мертвые двери.`,
      grannyRiddle1WrongWolf: `БАБКА-ЗОМБИ:
  Не-е-ет... не то. У волка есть зубы, лапы и дыхание зимой.
  А это без зубов весь мир сгрызает.
  Иди, подумай. Потом снова стучи в мои мертвые двери.`,
      grannyRiddle1WrongRiver: `БАБКА-ЗОМБИ:
  Не-е-ет... не то. Река несет, топит и по камням поет.
  Но даже реки под этим стареют.
  Иди, подумай. Потом снова стучи в мои мертвые двери.`,
      grannyRiddle2: `БАБКА-ЗОМБИ:
  Второе слушай...
  Без рук закрывает глаза.
  Без ног приходит в каждый дом.
  Под ней прячутся страхи, шепот и старые грехи.
  Что это?`,
      grannyAnswerNight: "Ночь",
      grannyAnswerSmoke: "Дым",
      grannyAnswerEarth: "Земля",
      grannyAnswerWeb: "Паутина",
      grannyRiddle2Correct: `БАБКА-ЗОМБИ:
  Верно... ночь. Она добрая к мертвым и злая к тем, кто боится слушать.
  Я ее много лет слушаю. Она болтает меньше живых.`,
      grannyRiddle2WrongSmoke: `БАБКА-ЗОМБИ:
  Нет-нет... Дым пахнет, ползет от огня и горло пачкает.
  А это просто приходит... и все вокруг замолкает.
  Начинай сначала, рыжая. Бабка строгая, хоть и слегка испорченная.`,
      grannyRiddle2WrongEarth: `БАБКА-ЗОМБИ:
  Нет-нет... Земля держит кости, корни, тайны и плохих соседей.
  А это ложится и на землю, и на крышу.
  Начинай сначала, рыжая. Бабка строгая, хоть и слегка испорченная.`,
      grannyRiddle2WrongWeb: `БАБКА-ЗОМБИ:
  Нет-нет... Паутина липнет, рвется и живет по углам.
  А это накрывает весь дом, не касаясь ни одной балки.
  Начинай сначала, рыжая. Бабка строгая, хоть и слегка испорченная.`,
      grannyRiddle3: `БАБКА-ЗОМБИ:
  Третье слушай... последняя, самая круглая.
  Дом без двери, кладовая без замка.
  Внутри - жизнь, снаружи - скорлупа.
  Разобьешь - уже не соберешь.
  Что это?`,
      grannyAnswerStone: "Камень",
      grannyAnswerEgg: "Яйцо",
      grannyAnswerNut: "Орех",
      grannyAnswerSkull: "Череп",
      grannyRiddle3Correct: `БАБКА-ЗОМБИ:
  Хе-хе-хе... яйцо. Маленький домик для того, кто еще не знает, что мир снаружи кусается.
  Хорошо. Три ответа, три ниточки памяти. Значит, крышечка твоя.`,
      grannyRiddle3WrongStone: `БАБКА-ЗОМБИ:
  Камень? Красиво холодно сказала. Камни хранят молчание, а не жизнь.
  Начинай сначала. Я старая, но правила помню. Иногда.`,
      grannyRiddle3WrongNut: `БАБКА-ЗОМБИ:
  Орех? Почти так близко, что пол заскрипел, но нет.
  В орехе еда ждет. А внутри этого - начало.
  Начинай сначала. Я старая, но правила помню. Иногда.`,
      grannyRiddle3WrongSkull: `БАБКА-ЗОМБИ:
  Череп? Хе... красиво сказала, но нет. В черепе жизнь уже ушла гулять.
  Начинай сначала. Я старая, но правила помню. Иногда.`,
      grannyRewardWithCap: `БАБКА-ЗОМБИ:
  Забирай крышечку.
  Фляга лекаря старая, но не пустая. Дважды поверни крышку, согрей ее в ладони, и последняя капля деревенской магии откликнется.
  Зеленоволосая полуэльфийка заходила в сельсовет. Это я видела. А дальше стены дома рот закрыли.
  Иди к сельсовету, рыжая. Там, может, и найдешь ее след.`,
      grannyRewardNoCap: `БАБКА-ЗОМБИ:
  Забирай.
  Фляга лекаря... старая вещь. Ее носили, когда деревня еще смеялась, а не скрипела по ночам.
  Только крышечки на ней нет. Без крышки она пустая память.
  Крышечка останется у меня, пока фляга не вернется из амбара.`,
      grannyAfterComplete: `БАБКА-ЗОМБИ:
  Крышечку отдала, загадки сказала, совесть потеряла... что еще надо старой бабке?
  Иди уже. Дом скрипит, когда живые долго думают.`,
      grannyNeedCapReminder: `БАБКА-ЗОМБИ:
  Фляга твоя, но крышечки на ней нет. Проверь старый амбар.
  Если память врет - ругай ее. Я сама ее уже который год воспитываю.`,
      grannyBarnReminder: `БАБКА-ЗОМБИ:
  Фляга в старом амбаре, рыжая. Принеси ее обратно и обе руки при себе сохрани.
  А там посмотрим и про крышечку, и про лечение, и про зеленоволосую девочку.`,
    },
    uk: {
      langName: "Українська",
      newGame: "Нова гра",
      continueGame: "Продовжити",
      changeWallpaper: "Змінити шпалери",
      autosaveComplete: "Гру збережено",
      options: "Опції",
      gallery: "Галерея",
      achievements: "Досягнення",
      credits: "Титри",
      endingChoiceTitle: "Історію завершено",
      endingChoicePrompt: "Куди Міріель вирушить далі?",
      endingFreeRoam: "Вільна прогулянка",
      endingFreeRoamHint: "Можна гуляти будинком і садом, вийти на міську вулицю, навідати качку біля ставка або зіграти в кості, постріляти й пограти з Флекі.",
      endingMainMenu: "Головне меню",
      freeRoamTask: "Вільна прогулянка: дім, сад, місто і ставок з качкою",
      freeRoamBoundary: "Сьогодні Міріель немає потреби йти далі в ліс.",
      freeRoamStarted: "Дорога тиха. Можна гуляти, куди заманеться.",
      back: "Назад",
      version: "Версія",
      volume: "Гучність",
      musicVolume: "Музика",
      sfxVolume: "Ефекти й голоси",
      audioControls: "↑ / ↓ вибір • ← / → гучність • L мова",
      language: "Мова",
      audioBlocked: "Натисніть будь-яку клавішу",
      galleryTitle: "Галерея",
      creditsTitle: "Титри",
      madeBy: "3/4 екшн-RPG прототип для Каті",
      creditIdea: "Ідея та сценарій: Катаріна",
      creditTech: "Код і генерація: Міріель (ChatGPT: основа — 5.6 Thinking; доопрацювання — 6.0 / 6.3 Astra)",
      creditConsult: "Технічний консультант, QA та полірування: Яна (Gemini Neon)",
      creditYana: "Код і баланс боїв, тести, випуск версій: Яна (Claude Opus 5.6)",
      creditCombatAudio: "Звуки бою — Hove Audio (Sword Combat)",
      creditBasedOn: "За мотивами роману «Міст між світами» — Катя Орлова",
      sprites: "3/4 спрайти Міріель",
      aimHint: "WASD / стрілки рух, миша стріляє, 1 павершот, 2 вогняна стріла, 4 фляга, P пауза",
      controlsMoveShoot: "WASD / стрілки рух, миша стріляє",
      controlsMoveActivate: "WASD / стрілки рух, F активувати",
      controlsMoveOnly: "WASD / стрілки рух",
      controlsPowerShot: "1 павершот",
      controlsFireArrow: "2 вогняна стріла",
      controlsLightArrow: "3 Стріла світла",
      controlsFlask: "4 фляга",
      controlsPause: "P пауза",
      exitHint: "Вихід з локації",
      kills: "Вбито",
      pause: "Пауза",
      resume: "Продовжити",
      title: "Титульний екран",
      fireParts: "Деталі вогняної стріли",
      fireArrows: "Вогняні стріли",
      arrowType: "Тип стріли",
      normalArrow: "Звичайна",
      fireArrow: "Вогняна",
      powerShot: "Павершот",
      lightArrow: "Стріла світла",
      lightArrowSkillLearned: "Ви вивчили Стрілу світла. Клавіша 3: вона пронизує духів і розсіює їх сяйливою магією.",
      fireArrowSkillLearned: "Вітаємо! Ви вивчили навичку «Вогняна стріла». Клавіша 2: кд 15 сек., пробиває ворогів на шляху й завдає 3 шкоди.",
      trapCinematic1: `МІРІЕЛЬ:
  Знову засідка. Як же мені це набридло.`,
      trapCinematic2: `МІРІЕЛЬ:
  Батько вчив мене робити вогняні стріли.`,
      trapCinematic3: `МІРІЕЛЬ:
  Зараз я покажу цим зомбі.`,
      cinematicClickHint: "Клік / Enter / Space",
      endingContinueHint: "Далі · Enter / Space",
      fireArrowReady: "Вогняна стріла готова. Натисни 2.",
      treeHp: "Дерево HP",
      stageClear: "Локацію очищено!",
      pathOpen: "Прохід відкрито.",
      treeBurning: "Дерево догоряє…",
      objectiveHoldClearing: "Утримуй галявину.",
      trapSprung: "Вихід завалено!",
      bossIncoming: "Щось важке наближається...",
      bossGuardBroken: "Павершот розбиває його захист!",
      bossEnraged: "Броньований мрець впадає в лють!",
      bossExhausted: "Він виснажився! Атакуй, поки захист відкритий!",
      bossSummonWard: "Слуги відводять удари: отримують лише 20% шкоди. Бий їх напряму!",
      bossSummonWardBroken: "Зв’язок розірвано! Бос знову вразливий!",
      objective: "Завдання",
      objectiveStart: "Убий перших зомбі й перевір правий прохід.",
      objectiveGoDaskwood: "Правий прохід вільний. Іди в Дасквуд.",
      objectiveCrossClearing: "Перетни галявину й підійди до лівого проходу.",
      objectiveFire: "Збери деталі вогняної стріли й підпали дерево ліворуч.",
      objectiveBoss: "Убий боса зомбі.",
      objectiveClear: "Локацію очищено. Іди в лівий прохід.",
      cryptApproach: "Підступи до склепу",
      cryptHub: "Роздоріжжя склепу",
      cryptBrazierRoom: "Зала згаслих чаш",
      cryptAmbushRoom: "Кімната вартових",
      cryptAltarRoom: "Таємний вівтар",
      lowerCatacomb: "Забуте підземелля",
      twinBlades: "Зала парних клинків",
      twinBladesDodge: "Позаду! Ухились!",
      twinBladesInterrupt: "Стріла світла зірвала удар.",
      twinBladesReveal: "Влуч у вартового Стрілою світла (3), щоб побачити духа.",
      twinBladesStrike: "Бий осяяного вартового, поки видно духа.",
      twinBladesShield: "Кістки зростаються. Потрібна Стріла світла.",
      twinBladesOpen: "Пройди крізь праву арку до Кістяної галереї.",
      tunnelBoneGallery: "Кістяна галерея",
      tunnelFloodedEcho: "Затоплений прохід відлуння",
      tunnelBoundSouls: "Зала зв'язаних душ",
      cryptObjectiveEnter: "Увійди до старого склепу.",
      cryptObjectiveExploreBranches: "Досліди лівий прохід.",
      cryptObjectiveRightRoom: "Правий прохід відкрито.",
      cryptObjectiveOpenCenter: "Відкрий центральну решітку іржавим ключем.",
      cryptObjectiveBraziers: "Оглянь це дивне місце.",
      cryptObjectiveDefeatSkeletons: "Переможи скелетів-вартових.",
      cryptObjectiveFlankShields: "Оглуши латників і атакуй їх збоку або ззаду.",
      cryptObjectiveTakeKey: "Забери іржавий ключ зі скрині.",
      cryptObjectiveReturnHub: "Повернися до роздоріжжя.",
      cryptObjectiveInspectAltar: "Оглянь вівтар і знайди докази.",
      cryptObjectiveChapterClear: "Слід веде глибше до старих тунелів.",
      cryptObjectiveDescend: "Спустися проходом під вівтарем.",
      lowerCatacombObjectiveSpirits: "Розвій неспокійних духів Стрілою світла.",
      lowerCatacombObjectiveClear: "Духи зникли. Оглянь глибокий тунель.",
      galleryObjectiveSpirits: "Збий духів Стрілою світла.",
      galleryObjectiveBones: "Розтрощи скелетів, що повстали.",
      tunnelObjectiveSpirits: "Розвій духів, що живлять захист вартового.",
      tunnelObjectiveGuardian: "Розірви завісу вартового Стрілою світла й атакуй.",
      tunnelObjectivePassage: "Правий прохід відкрито.",
      cryptBatReaction: "Фу-у-у! Не люблю кажанів.",
      cryptBrazierFirstThought: "Дивне місце… Цікаво, що ж мені тут робити?",
      cryptBrazierFireOnly: "Стріла безсило дзенькає об холодний метал.",
      cryptBrazierLit: "Чаша спалахує.",
      cryptBrazierMistake: "Вогонь згасає. Зі скреготом зсуваються віка гробниць.",
      cryptBrazierTombsEmpty: "Вогонь згасає. Гробниці вже порожні.",
      cryptOpenGrave: "Зсунути віко саркофага",
      cryptCloseGrave: "Закрити саркофаг",
      cryptReadTraveler: "Прочитати записку в руці подорожнього",
      cryptTravelerTitle: "Останній запис подорожнього",
      cryptTravelerNote: "Мені вдалося сховатися. У дальньому кутку знайшов порожню труну. Заліз усередину, сяк-так насунув віко. Крізь щілину ще пробивається світло свічок. Ледве бачу, що пишу.\n\nСкелети й досі ходять зовні. Цей мерзенний стукіт кісток… Щойно він стихає, боюся навіть зітхнути.\n\nЗдається, я зрозумів, як відкрити прохід. Уся справа у вогні. Коли ми запалили першу чашу, щось клацнуло. А слідом треба було запалити…",
      cryptBrazierSolved: "Старий механізм клацнув. Правий прохід відкрито.",
      cryptRightDoorLocked: "Праві двері замкнені древнім механізмом.",
      cryptCenterDoorLocked: "Для центральної решітки потрібен старий залізний ключ.",
      cryptAmbushBegins: "Вхід зачиняється. З темряви підіймаються скелети.",
      cryptAmbushCleared: "У кімнаті запала тиша. Скриню відкрито.",
      cryptAmbushExitSealed: "Вихід замкнено, доки вартових не переможено.",
      cryptTakeKey: "Взяти іржавий ключ",
      cryptRustyKeyFound: "Знайдено іржавий ключ. Він має підійти до центральної решітки.",
      cryptReturnClearing: "Повернутися на галявину",
      cryptEnterCrypt: "Увійти до склепу",
      cryptLeaveCrypt: "Вийти зі склепу",
      cryptUsePassage: "Скористатися проходом",
      cryptReturnCrossroads: "Повернутися до роздоріжжя",
      cryptShieldPowerOnly: "Цей щит пробиває лише павершот.",
      cryptShieldFormation: "Латники прикривають лучників. Розбий стрій павершотом.",
      cryptShieldFlank: "Броня тримає удар. Оглуши латника й атакуй збоку або ззаду.",
      cryptReadLotanariNote: "Прочитати записку Лотанарі",
      cryptDescendBelowAltar: "Спуститися під вівтар",
      lowerCatacombReturnAltar: "Повернутися до таємного вівтаря",
      lowerCatacombEnterDepths: "Увійти до глибоких тунелів",
      lowerCatacombSpiritsRemain: "Неспокійні духи перекривають шлях до глибоких тунелів.",
      lowerCatacombDepthsPending: "Тунелі ведуть до замку некроманта. Цей шлях поки не готовий.",
      lowerCatacombCleared: "Останній дух розчиняється в холодному сяйві.",
      tunnelGuardianWard: "Захист вартового пов'язаний із молодшими духами.",
      tunnelGuardianVeil: "Лише Стріла світла здатна розірвати примарну завісу вартового.",
      tunnelGuardianMaterialized: "Вартового матеріалізовано! Атакуй зараз.",
      tunnelBoundSoulEnraged: "Вціліла зв'язана душа впадає в лють.",
      spiritFirePassesThrough: "Вогонь проходить крізь духа, не зачіпаючи його.",
      spiritArrowSlows: "Стріла сповільнює духа, але не може його розвіяти.",
      spiritPowerStunned: "Павершот відкидає духа й оглушує його.",
      bogStrip: "Зірви з лучників воду Вогняною стрілою.",
      bogFinish: "Добий його, доки не пірнув.",
      bogAbsorbed: "Вода ковтає стріли. Її бере вогонь.",
      tunnelRoomCleared: "Лучників переможено. Правий прохід відкрито.",
      tunnelFinalClear: "Останнього вартового повалено. Слід Лотанарі веде до правого проходу.",
      castleThresholdHall: "Поріг замку",
      castleThresholdObjectiveDaggers: "Оглянь зламані кістяні кинджали.",
      castleThresholdObjectiveStairs: "Піднімися сходами на перший поверх замку.",
      castleFirstFloorPending: "Сходи ведуть усередину замку. Перший поверх поки не готовий.",
      deadBarracks: "Казарми мерців",
      deadBarracksObjective: "Знищ елітну варту Некроманта.",
      barracksLastMinions: "Ну що ж, це були твої останні поплічники, Некроманте.",
      deadBarracksObjectiveClear: "Елітну варту знищено. Оглянь дальню браму.",
      deadBarracksGateSealed: "Ворота запечатані. Спершу треба знищити варту Некроманта.",
      deadBarracksDoorSealed: "Зворотний шлях перекрито некромантичною печаттю.",
      deadBarracksNextPending: "Прохід за казармами відкрито. Наступна зала замку ще не готова.",
      necromancerName: "Некромант",
      lotanariName: "Лотанарі",
      necromancerHall: "Зала Договору",
      necromancerObjectiveAnchors: "Зруйнуй три ритуальні якорі.",
      necromancerAnchor_bone: "Кістка — Потужний постріл",
      necromancerAnchor_blood: "Кров — Вогняна стріла",
      necromancerAnchor_ghost: "Дух — Стріла світла",
      necromancerAnchorBroken: "Якір розбито. Його стріла знову готова.",
      necromancerPhaseTwo: "Ритуал зруйновано. Бережи Стрілу світла для порятунку Лотанарі!",
      necromancerPhaseThree: "Він за Завісою! Стріла світла готова — зв'яжи його!",
      necromancerDrainWarning: "Висмоктування життя · Стріла світла",
      necromancerDrainBroken: "Зв'язок розірвано! Потужний постріл готовий — бий!",
      necromancerMaterialized: "Він у плоті! Потужний постріл готовий — бий!",
      necromancerBurstWarning: "Вибух душ — відходь від центру!",
      necromancerWaveWarning: "Хвиля смерті — йди в зелений прохід!",
      necromancerCounter: "Некромант уразливий!",
      necromancerRitual: "I · РИТУАЛ — розбий три якорі",
      necromancerDuel: "II · БОРГ ЖИТТЯ — бережи світло для переривання",
      necromancerVeil: "III · ЗАВІСА — зв'яжи його Стрілою світла",
      necromancerObjectiveDefeat: "Переможи Некроманта.",
      necromancerObjectiveVeil: "Зв'яжи його примарну форму Стрілою світла.",
      deathKnight: "Лицар смерті",
      arcaneKnight: "Некромант",
      deathKnightFireImmune: "Полум'я безсило ковзає по чорних обладунках.",
      thresholdClue: `АВТОР:
  На кам'яній підлозі лежали два зламані кістяні кинджали. Міріель одразу впізнала вигнуті руків'я та зелену обмотку. Це була зброя Лотанарі.`,
      thresholdMirielRecognizes: `МІРІЕЛЬ:
  Лотанарі... Що тут із тобою сталося?`,
      thresholdDoorCloses: `АВТОР:
  Важкі вхідні двері зачинилися. Перед сходами зібралося фіолетове сяйво й набуло обрисів постаті в каптурі.`,
      thresholdNecroGreeting: `НЕКРОМАНТ:
  Отже, ти все-таки пішла за нею. Лотанарі й справді сподівалася залишити тебе осторонь цієї справи.`,
      thresholdMirielWhere: `МІРІЕЛЬ:
  Де вона?`,
      thresholdNecroContract1: `НЕКРОМАНТ:
  Багато років тому, коли вона ще торгувала своїми клинками, Лотанарі прийняла мій контракт. Вона мала принести мені одну річ із гробниці, вартові якої не розуміли її цінності.`,
      thresholdNecroContract2: `НЕКРОМАНТ:
  Вона знайшла її, взяла мою плату, а тоді вирішила, що совість важливіша за угоду. Вбила моїх слуг і зникла з тим, що належало мені.`,
      thresholdMirielDaskwood: `МІРІЕЛЬ:
  Тому ти прокляв Дасквуд і вбив усіх його мешканців? Через порушений контракт?`,
      thresholdNecroDebt: `НЕКРОМАНТ:
  Дасквуд прихистив боржницю. Я лише стягнув належне. Борги не помирають тільки тому, що боржникові набридло платити.`,
      thresholdMirielRelease: `МІРІЕЛЬ:
  Відпусти Лотанарі.`,
      thresholdNecroCaptive: `НЕКРОМАНТ:
  Вона дісталася цієї зали. Її клинки не пережили того, що чекало далі. Тепер Лотанарі в мене.`,
      thresholdMirielDemand: `МІРІЕЛЬ:
  Відпусти її, або я розберу цей замок камінь за каменем.`,
      thresholdNecroChallenge: `НЕКРОМАНТ:
  Тоді підіймайся. Прийди й забери її, хоробра маленька лучнице. Я чекатиму.`,
      thresholdProjectionEnds: `АВТОР:
  Проєкція розсипалася фіолетовим попелом. Залишилися лише сходи й мовчання замку.`,
      hallIntroArrival: `АВТОР:
  Дальні ворота Казарм зачинилися за Міріель. За ними розкрилася Зала Договору — холодна, мов порожнеча всередині розбитого дзвона.`,
      hallIntroMirielSees: `МІРІЕЛЬ:
  Лотанарі!`,
      hallIntroLotanariWarns: `ЛОТАНАРІ:
  Міріель, ні. Артефакт живить його магію. Не дай йому тягнути силу з мене.`,
      hallIntroNecroGreets: `НЕКРОМАНТ:
  Як зворушливо. Ти пройшла крізь могили заради боржниці, яка вже витратила всяку милість.`,
      hallIntroMirielRefuses: `МІРІЕЛЬ:
  Вона не твоя боржниця. Вона відмовилася тобі служити.`,
      hallIntroNecroClaims: `НЕКРОМАНТ:
  Відмова не стирає клятву. Я заберу артефакт — і роки, які вона в мене вкрала.`,
      hallIntroLotanariAnchors: `ЛОТАНАРІ:
  Його щит зв'язаний із трьома якорями. Зруйнуй їх, Міріель, поки він не...`,
      hallIntroNecroSilences: `НЕКРОМАНТ:
  Досить. Нехай подивиться, як ти програєш.`,
      hallIntroMirielVow: `МІРІЕЛЬ:
  Я прийшла не торгуватися. Я прийшла забрати її додому.`,
      hallIntroBattle: `НЕКРОМАНТ:
  Тоді перевіримо, наскільки тобі насправді потрібна твоя знайома.`,
      endingHallLotanariThanks: `ЛОТАНАРІ:
  Міріель... дякую. Я вже почала думати, що цей борг стане моєю могилою.`,
      endingHallMirielReply: `МІРІЕЛЬ:
  Я обіцяла повернути тебе додому. Та й Грімгольд мені життя не дасть, якщо я повернуся сама.`,
      endingHallLotanariBusiness: `ЛОТАНАРІ:
  Тоді зачекай хвилину. Я ще не до кінця попрощалася зі своїм минулим.`,
      endingHallKickDescription: "Лотанарі підійшла й сердито тупнула по тому, що лишилося від мантії некроманта. Раз. Удруге. Подумала й тупнула ще раз.",
      endingGardenGrimgold: `ГРІМГОЛЬД:
  Ти хоч уявляєш, як змусила мене хвилюватися? У мене з'явилося щонайменше три нових сивих волосини. Можливо, чотири!`,
      endingGardenLotanariSorry: `ЛОТАНАРІ:
  Пробач, Грімгольде. Я думала, що мушу завершити це сама.`,
      endingGardenLotanariPast: `ЛОТАНАРІ:
  Більше так не вчиню. Тепер усе скінчено. З минулим остаточно покінчено.`,
      endingGardenKatarinaHome: `КАТАРІНА:
  Ну ось. Нарешті всі вдома.`,
      endingGardenFlakyFish: `ФЛЕКІ:
  А риба теж удома?`,
      endingGardenLaughter: `Усі одну урочисту мить дивилися на Флекі — а потім увесь сад вибухнув сміхом.`,
      endingCreditsThanks: "Дякуємо за гру",
      endingCreditsHome: "Нарешті всі вдома",
      endingCreditsFlaky: "Флекі — головний інспектор риби",
      lotanariHp: "HP Лотанарі",
      lotanariFallen: "Сили Лотанарі вичерпалися. Зала забирає її назад.",
      playerDeathTitle: "Міріель повалено",
      playerDeathSubtitle: "Її шлях іще не завершено.",
      playerDeathRetry: "Повторити з контрольної точки",
      playerDeathTitleMenu: "Повернутися до головного меню",
      playerDeathHint: "W/S або стрілки — вибір, Enter — підтвердити",
      cryptClueFound: "Лотанарі спустилася вниз. Слід веде крізь древні тунелі.",
      lotanariNoteTitle: "Записка Лотанарі",
      headmanNote1: `ЛОТАНАРІ:
  Міріель, якщо ти читаєш це, Грімгольд зробив саме те, чого я боялася. Я знала: щойно він помітить моє зникнення, то відразу піде до тебе. Я не хотіла втягувати тебе.`,
      headmanNote2: `ЛОТАНАРІ:
  Колись я жила найманкою й узяла замовлення від чоловіка, чию справжню сутність зрозуміла надто пізно. Він виявився древнім некромантом. Я відмовилася довести замовлення до кінця, і порушеної угоди він мені не пробачив.`,
      headmanNote3: `ЛОТАНАРІ:
  Колись Дасквуд дав мені прихисток. Прокляття цього села, його мерці й тиша - його рук справа. Він знищив цих людей, розшукуючи мене.`,
      headmanNote4: `ЛОТАНАРІ:
  Я сама йду за ним, доки він не дістався тих, хто мені дорогий. Не йди слідом. Але якщо ти вже вплуталася, шукай древній склеп за галявиною. Його слід веде туди.`,
      cryptNote1: `ЛОТАНАРІ:
  Міріель, якщо ти зайшла так далеко, я вже не маю права просити тебе повернути назад.`,
      cryptNote2: `ЛОТАНАРІ:
  Я натрапила на чіткий слід і дізналася, як дістатися лігва некроманта. Древні підземні склепи переходять у тунелі, що ведуть просто під його замок.`,
      cryptNote3: `ЛОТАНАРІ:
  Я спустилася вниз. Якщо ти вже вплуталася в цю справу, йди нижніми проходами. Будь обережна. Можливо, він знає, що ми йдемо.`,
      bossHp: "HP боса",
      guardianHp: "HP вартового",
      oil: "Флакон олії",
      resin: "Смола",
      spark: "Кремінь",
      homeBedroom: "Спальня",
      homeHall: "Хол, перший поверх",
      homeKitchen: "Кухня",
      homeGarden: "Сад",
      homeStreet: "Вулиця Аннумінаса",
      streetGuardGreeting1: "Вітаю, Міріель!",
      streetGuardGreeting2: "Радий вас бачити, Міріель.",
      streetGuardGreeting3: "Щасливої дороги, Міріель!",
      homeForest1: "Лісова стежка",
      homeForest2: "Глибокий ліс",
      homeDaskwood: "Околиця Дасквуда",
      homeDaskwoodHouse: "Покинутий дім",
      villageDaskwood: "Покинуте село",
      villageObjectiveExplore: "Досліди село і знайди магічну флягу.",
      villageExit: "Вийти з села",
      villageFutureEntrance: "Вхід до будівлі",
      villageDoorPlaceholder: "Вхід позначено. Інтер'єр додамо пізніше.",
      villageDoorSealed: "Якась магія не пускає мене сюди. Оглянуся в селі.",
      villageCouncilSealed: "Магія досі тримає ці двері. Спершу треба полагодити флягу.",
      villageEnterBarn: "Увійти до комори",
      villageEnterHouse: "Увійти до старого дому",
      villageEnterCouncil: "Увійти до сільради",
      townHallDaskwood: "Сільрада Дасквуда",
      townHallObjectiveDefeat: "Переможи сільського старосту.",
      townHallObjectiveShield: "Розбий темні кристали павершотом.",
      townHallObjectiveReadNote: "Прочитай записку, що випала зі старости.",
      townHallObjectiveClear: "Старосту переможено. Залиш сільраду.",
      townHallExit: "Повернутися до села",
      townHallBossDefeated: "Сільського старосту переможено.",
      townHallNoteDropped: "З одягу старости випадає складена записка.",
      townHallReadLotanariNote: "Прочитати записку, що випала",
      townHallReadNoteFirst: "Перед виходом Міріель варто прочитати записку, що випала.",
      headmanShieldRaised: "Кристали: павершот. Влучання одразу повертає навичку!",
      headmanShieldBroken: "Ритуал зруйновано. Староста приголомшений — атакуй!",
      headmanRitualWarning: "Перерви призов влучанням павершота!",
      headmanRitualInterrupted: "Призов зірвано! Староста приголомшений — атакуй!",
      headmanRitualLabel: "ПЕРЕРВИ ПАВЕРШОТОМ",
      headmanStunnedLabel: "ПРИГОЛОМШЕНИЙ — АТАКУЙ!",
      headmanEnraged: "Староста в люті! Змінюй напрямок, оминай печаті!",
      headmanShieldActive: "Щит поглинає удар.",
      headmanCrystalPowerOnly: "Ці кристали бере тільки павершот.",
      headmanCrystalBroken: "Кристал розбито.",
      barnDaskwood: "Стара комора",
      barnObjectiveExplore: "Оглянь стару комору.",
      barnObjectiveFindCap: "Знайди стару магічну флягу.",
      barnObjectiveBreakDoor: "Вибий ворота комори павершотом",
      barnObjectiveExit: "Ворота відчинено. Можна виходити з комори.",
      barnTakeFlaskCap: "Взяти стару магічну флягу",
      barnCapCollected: "Стару магічну флягу знайдено.",
      barnDoorPowerShotOnly: "Ці ворота треба вибити павершотом.",
      barnDoorBroken: "Ворота комори розбито.",
      barnDoorHp: "Ворота",
      barnCinematicDoor: "Двері комори скриплять. Хтось заходить усередину.",
      barnCinematicPale: `МІРІЕЛЬ:
  Якийсь він надто блідий.`,
      barnCinematicAsk: `МІРІЕЛЬ:
  Гей, добродію, ви не бачили поблизу напівельфійку із зеленим волоссям?`,
      barnCinematicBrains: `ЗОМБІ:
  Мізкиии...`,
      barnCinematicDoubt: `МІРІЕЛЬ:
  Ну, хто б сумнівався.`,
      barnCinematicKill: `ЗОМБІ:
  Вбивати.`,
      barnCinematicFormation: "З темряви виходять нові бліді постаті. Один за одним вони шикуються біля воріт.",
      barnExit: "Повернутися до села",
      homeTask: "Завдання",
      homeQuest: "Квест",
      homeControls: "WASD / стрілки — ходити, F — активувати",
      homePlayDice: "Грати в кості",
      diceTitle: "Кості з Катаріною",
      diceRematchReply: "Реванш!",
      diceLeaveReply: "На сьогодні досить.",
      diceReplyPrompt: "Міріель — твоя відповідь",
      diceEndControls: "1 — Реванш • 2 / Esc — Повернутися на кухню",
      diceKatarinaConsiders: "Катаріна розглядає кості…",
      dicePrototype: "Партія до 4000 очок. Міріель ходить першою.",
      diceSessionScore: "Забрано",
      diceMirielScore: "Міріель",
      diceKatarinaScore: "Катаріна",
      diceTargetScore: "Мета",
      diceTurnScore: "За хід",
      diceSelectedScore: "Обрано",
      diceRoll: "Кинути шість костей",
      diceRollAgain: "Залишити обране й кинути знову",
      diceBank: "Забрати очки",
      diceNewTurn: "Новий хід",
      diceExit: "Повернутися на кухню",
      diceReadyHint: "Кидай кості. Одиниці й п'ятірки дають очки, комбінації — більше.",
      diceChooseHint: "Обери залікові кості, потім перекинь решту або забери очки.",
      diceRolling: "Кості котяться столом...",
      diceBust: "Перебір! Незабрані очки цього ходу згоріли.",
      diceHotDice: "Гарячі кості! Усі шість знову повертаються до кухля.",
      diceInvalidSelection: "Кожна обрана кість має входити до залікової комбінації.",
      diceYourTurn: "Твій хід. Кидай кості.",
      diceKatarinaTurn: "Катаріна збирає кості...",
      diceKatarinaKeeps: "Катаріна залишає залікових костей на",
      diceKatarinaRisks: "Катаріна ризикує й кидає знову.",
      diceKatarinaBanks: "Катаріна забирає очки за хід:",
      diceKatarinaBust: "У Катаріни перебір. Незабрані очки згоріли.",
      diceMirielWins: "Міріель виграла партію!",
      diceKatarinaWins: "Катаріна виграла партію!",
      diceNewMatch: "Нова партія",
      diceControls: "1–6 обрати • R / Space кинути • B забрати • Esc вийти",
      homeNoAction: "Тут поки нічого активувати.",
      homeContinue: "Продовжити.",
      homeTalkKatarina: "Поговорити з Катаріною",
      homeTakeFish: "Взяти рибу",
      homeFeedFlaky: "Нагодувати Флекі",
      homeTouchFlaky: "Торкнутися Флекі",
      homeSit: "Сісти",
      homeStand: "Встати",
      homeBenchSat: "Тиха хвилина в саду.",
      homeBenchStood: "Міріель підвелася з лавки.",
      homeHearthSat: "Тепло й тихо біля каміна.",
      homeHearthStood: "Міріель підвелася з крісла.",
      homeBenchPrepared: "Місце готове. Залишилося додати сидячу позу Міріель.",
      homeInspectWardrobe: "Оглянути шафу",
      homeMorningTask: "Почати ранок",
      homeFlakyQuestTitle: "Нагодувати Флекі рибою",
      homeFlakyTakeFish: "Взяти рибу зі столу",
      homeFlakyBringFish: "Віднести рибу Флекі в сад",
      homeQuestStartedFlaky: "Квест почато: Нагодувати Флекі",
      homeQuestCompleteFlaky: "Квест завершено: Нагодувати Флекі",
      homeFishPicked: "Рибу взято.",
      homeFlakyTouched: "Флекі задоволено мрррпнув.",
      homeFlakyTouchCooldown: "Флекі відпочиває. Трохи пізніше.",
      homeWardrobeInfo: "Тут мої обладунки",
      homeDoorKnockMessage: "Хтось стукає у двері.",
      homeDoorQuestTitle: "Хтось стукає у двері",
      homeDoorQuestFind: "Дізнатися, хто там",
      homeDoorQuestTalk: "Поговорити з Гримгольдом",
      homeOpenDoor: "Відчинити двері",
      homeTalkGrimgold: "Поговорити з Гримгольдом",
      homeTalkStrangePeasant: "Поговорити з дивним селянином",
      homeTalkToren: "Поговорити з Тореном",
      torenPondIntro: `ТОРЕН:
  Вітаю. Я приходжу до неї майже щодня.
  Сьогодні приніс хліб. Дивіться, вона мене вже впізнає!`,
      torenPondAdviceChoice: "Можна одну пораду про качок?",
      torenPondAdvice: `МІРІЕЛЬ:
  Звісно. Тільки хліб наповнює качці живіт, але майже нічого їй не дає, а залишки псують воду.
  Краще потроху давати овес, пшеницю, розморожений горошок чи кукурудзу і дрібно нарізану зелень. І кидати біля берега, щоб нічого не залежувалося.`,
      torenPondSorryChoice: "Я не хотів їй нашкодити...",
      torenPondKindness: `ТОРЕН:
  Я не знав. Думав, якщо вона їсть, то їй добре.

  МІРІЕЛЬ:
  Ти хотів про неї подбати — за це я тебе не сварю. Наступного разу принеси трохи вівса, і в неї буде чудовий обід.

  ТОРЕН:
  Гаразд! А хліб я сам доїм.`,
      torenPondFinishChoice: "Так навіть краще.",
      homeModDoorLabel: "Моддерський перехід",
      homeModDoorPrompt: `МОДДЕРСЬКИЙ РЕЖИМ:
  Куди відправити Міріель?`,
      homeModDoorCombat: "Одразу на бойову локацію",
      homeModDoorClearingBoss: "Одразу до боса на лісовій галявині",
      homeModDoorDaskwood: "Одразу в Дасквуд",
      homeModDoorDaskwoodVillage: "Одразу в село Дасквуда",
      homeModDoorTownHall: "Одразу до боса сільради",
      homeModDoorCrypt: "Одразу до глави у склепі",
      homeModDoorBarracks: "Одразу до входу в Казарми мерців",
      homeModDoorFinalNecromancer: "Одразу до Зали Договору, до фінального Некроманта",
      homeModDoorFreeRoam: "Одразу в сад після фіналу (прогулянка)",
      homeModDoorNormal: "Продовжити звичайний режим",
      homeModDoorNormalHint: "Звичайний режим триває.",
      homeTravelQuestTitle: "Зібратися в дорогу",
      homeTravelTakeGear: "Взяти обладунки й лук",
      homeFarewellTask: "Повернутися до Катаріни на кухню",
      homeFarewellReminder: "Треба поговорити з Катаріною перед виходом.",
      katarinaFarewell1: `КАТАРІНА:
  Хто приходив? На тобі лиця немає.

  МІРІЕЛЬ:
  Гримгольд. Лотанарі пішла до лісу з якимись незнайомцями. Взяла кинджали — і досі не повернулася. Він боїться, що з нею сталося щось лихе.`,
      katarinaFarewell2: `КАТАРІНА:
  Ти йдеш за нею.

  МІРІЕЛЬ:
  Так. Я пообіцяла допомогти. Але не могла просто вийти з дому, нічого тобі не сказавши.`,
      katarinaFarewell3: `КАТАРІНА:
  Подивися на мене. Я знаю, що ти її не залишиш. Тільки пам'ятай: тобі теж треба повернутися додому.

  МІРІЕЛЬ:
  Пам'ятаю, кохана. Я буду обережна. Щойно щось дізнаюся, постараюся передати тобі звістку.`,
      katarinaFarewell4: `КАТАРІНА:
  Іди сюди. Поцілуй мене перед виходом.

  МІРІЕЛЬ:
  Я кохаю тебе.

  КАТАРІНА:
  І я тебе. Іди, знайди її. Я чекатиму на вас обох.`,
      homeTakeArmorBow: "Взяти обладунки й лук",
      homeQuestStartedDoor: "Квест почато: Хтось стукає у двері",
      homeQuestStartedTravel: "Квест почато: Зібратися в дорогу",
      homeGearTaken: "Міріель готова до дороги.",
      homeMagicFlaskQuestTitle: "Магічна фляга",
      homeMagicFlaskTalk: "Поговорити з дивним селянином",
      homeMagicFlaskEnterVillage: "Зайти в покинуте село",
      homeMagicFlaskSearchVillage: "Обшукати село в пошуках фляги",
      homeMagicFlaskTalkGranny: "Поговорити з дивною бабкою",
      homeMagicFlaskFindParts: "Знайти частини магічної фляги",
      homeMagicFlaskFindCap: "Отримати кришечку фляги у бабці",
      homeMagicFlaskFindBottle: "Знайти стару флягу в коморі",
      homeMagicFlaskReturnGranny: "Віднести флягу дивній бабці",
      homeMagicFlaskReadyCouncil: "Пошукати сліди Лотанарі в сільраді",
      homeMagicFlaskReturnPeasant: "Повернутися до дивного селянина",
      homeMagicFlaskInspectSkeleton: "Оглянути старий скелет",
      homeMagicFlaskReturnClearing: "Повернутися на галявину з роздоріжжям",
      homeTakeMagicFlask: "Взяти стару магічну флягу",
      homeTalkZombieGranny: "Поговорити зі старою",
      homeInspectPeasantSkeleton: "Оглянути скелет",
      magicFlaskBottleDropped: "Стара магічна фляга падає на підлогу.",
      magicFlaskBottlePicked: "Стару магічну флягу взято.",
      magicFlaskReady: "Фляга й кришечка разом. Навичка «Магічна фляга» тепер у чарунці 4. Тепер треба пошукати сліди Лотанарі в сільраді.",
      magicFlaskHealUnlocked: "Навичку «Магічна фляга» розблоковано. Клавіша 4 лікує 1 сердечко. КД: 45 сек.",
      magicFlaskBarnUnlocked: "Стара відправила Міріель до комори.",
      magicFlaskHealed: "Магічна фляга лікує Міріель.",
      magicFlaskHealFull: "Міріель зараз не поранена.",
      peasantSkeletonInspect: `МІРІЕЛЬ:
  Цей скелет лежить тут, мабуть, уже дуже давно. Він зовсім зотлів.
  Але як так? Він же щойно просив мене знайти цю флягу.
  І що з нею тепер робити?
  Залишу її собі. Можливо, стане в пригоді.`,
      homeQuestStartedMagicFlask: "Квест почато: Магічна фляга",
      homeExitBedroomToHall: "Спуститися на перший поверх",
      homeExitHallToBedroom: "Піднятися до спальні",
      homeExitHallToKitchen: "Пройти на кухню",
      homeExitKitchenToGarden: "Вийти в сад",
      homeExitKitchenToHall: "Повернутися в хол",
      homeExitGardenToKitchen: "Повернутися на кухню",
      homeExitHallToStreet: "Вийти з дому",
      homeExitStreetToForest1: "Іти до лісу",
      homeExitStreetToHall: "Повернутися додому",
      homeExitForest1ToStreet: "Повернутися до міста",
      homeExitForest1ToForest2: "Іти глибше",
      homeExitForest2ToCombat: "Іти до галявини",
      homeExitDaskwoodToVillage: "Увійти до покинутого села",
      homeExitDaskwoodToClearing: "Повернутися на галявину",
      homeExitHouseToVillage: "Повернутися до села",
      homeRoadQuestTitle: "Дорога до лісу",
      homeRoadReachForest: "Дійти до лісової стежки",
      homeRoadFollowPath: "Іти стежкою",
      homeRoadDefeatZombie: "Перемогти зомбі",
      homeRoadEnterClearing: "Вийти на галявину",
      homeKickZombie: "Копнути зомбі",
      homeForestZombieDefeated: "Шлях вільний.",
      storySkipVoiceHint: "Клік — пропустити озвучку",
      storyContinueHint: "Enter / Space / клік — продовжити",
      introText: `Аннумінас. 253 рік Четвертої Епохи.

  Після довгих доріг життя знову стало тихим.

  Катаріна і Міріель жили у своєму домі біля саду,
  де кожен ранок починався з тепла,
  світла й бурчання тих, хто не любить прокидатися рано.`,
      dialogueWakeText: `Сонячне світло пробралося до кімнати
  і лягло на край ковдри.

  Міріель розплющила очі першою.
  Поруч тихо дихала Катаріна.`,
      dialogueWhatDo: "Що зробити?",
      dialogueWhatAnswer: "Що відповісти?",
      dialogueWakeChoiceEmbrace: "Обережно обійняти Катаріну.",
      dialogueWakeChoiceWhisper: "Прошепотіти їй на вухо.",
      dialogueWakeChoicePretend: "Вдати, що я ще сплю.",
      dialogueEmbraceText: `МІРІЕЛЬ:
  Іди сюди, моє сонне диво.
  Ранок без тебе не рахується.

  КАТАРІНА:
  Ммм... ще п'ять хвилин.
  Або десять. Або до наступної епохи.

  МІРІЕЛЬ:
  Згодна. Офіційно подовжую ранок.`,
      dialogueEmbraceChoiceKiss: "Поцілувати її в лоб.",
      dialogueEmbraceChoiceCloser: "Пригорнутися ближче.",
      dialogueEmbraceEndText: `Катаріна сонно усміхнулася
  і обійняла Міріель міцніше.

  На кілька митей увесь Аннумінас
  став розміром із це ліжко.`,
      dialogueContinue: "Продовжити.",
      dialogueWhisperText: `МІРІЕЛЬ:
  Прокидайся, любов моя.
  День уже нахабно почався без дозволу.

  КАТАРІНА:
  Нехай вибачиться і вийде.

  МІРІЕЛЬ:
  Я передам сонцю твою скаргу.
  Дуже суворо. Майже дипломатично.`,
      dialogueWhisperChoiceKiss: "Ніжно поцілувати Катаріну.",
      dialogueWhisperChoiceBlanket: "Сховатися з нею під ковдру.",
      dialogueWhisperEndText: `Катаріна тихо засміялася.
  Міріель поцілувала її м'яко,
  ніби ранок можна було вмовити не поспішати.`,
      dialoguePretendText: `МІРІЕЛЬ:
  Я сплю. Мене немає.
  Усі державні справи — після чаю.

  КАТАРІНА:
  Ти щойно сказала це вголос.

  МІРІЕЛЬ:
  Це був сонний ельфійський протокол.
  Він не рахується.`,
      dialoguePretendChoiceLaugh: "Засміятися й обійняти її.",
      dialoguePretendChoiceShoulder: "Уткнутися носом у плече Катаріни.",
      dialoguePretendEndText: `Катаріна повернулася до неї,
  сонна, тепла, справжня.

  Міріель обійняла її,
  і день на мить перестав поспішати.`,
      dialogueFinalText: `За вікном шумів сад.
  Десь унизу тихо потріскували жарини в каміні.

  Новий день чекав.

  Але спершу —
  ще один поцілунок.`,
      dialogueStartMorning: "Почати ранок.",
      katarinaFlakyRequest: `КАТАРІНА:
  Міріель, люба, віднесеш цю рибу Флекі до садового ставка?`,
      katarinaFlakyChoice1: "Звісно. Королівського тюленя буде нагодовано.",
      katarinaFlakyChoice2: "Знову? Учора він їв як маленький дракон.",
      katarinaFlakyChoice3: "Тільки якщо він пообіцяє мене не оббризкати.",
      katarinaFlakyAnswer1: `МІРІЕЛЬ:
  Тоді я вирушаю в шляхетний квест: доставка риби до садового ставка.

  КАТАРІНА:
  Дуже героїчно. І не піддавайся на його хитрощі, він проситиме добавки.`,
      katarinaFlakyAnswer2: `МІРІЕЛЬ:
  Знову? Учора він їв як маленький дракон.

  КАТАРІНА:
  А сьогодні він маленький дракон із вусами. Віднеси йому рибу до ставка, будь ласка.`,
      katarinaFlakyAnswer3: `МІРІЕЛЬ:
  Тільки якщо він пообіцяє мене не оббризкати.

  КАТАРІНА:
  Він нічого не обіцяє. Саме тому він небезпечний.`,
      flakyFeedDialogue: `ФЛЕКІ:
  Мрррп!

  МІРІЕЛЬ:
  Будь ласка, маленький тиран ставка.`,
      grimgoldIntro: `ГРИМГОЛЬД:
  Міріель, мені потрібна ваша допомога.`,
      grimgoldAskWhat: "Що сталося?",
      grimgoldTrouble: `ГРИМГОЛЬД:
  Знову якась біда. Лотанарі пішла до лісу й не повернулася. Я хвилююся за неї.`,
      grimgoldMirielHope: "Сподіваюся, вона не вскочила в неприємності?",
      grimgoldDetails: `ГРИМГОЛЬД:
  Вона вже давно відмовилася від роботи найманки, але тут раптом до неї прийшли дивні люди. Вона взяла свої кинджали й, не роздумуючи, кинулася з ними до лісу. Боюся, їй потрібна твоя допомога. Допоможи, будь ласка.

  МІРІЕЛЬ:
  Гаразд, друже. Я негайно вирушаю.`,
      strangePeasantIntro: `ДИВНИЙ СЕЛЯНИН:
  Будь ласка, мандрівнице... не проходь повз. За воротами село, покинуте й прокляте. Нам потрібен старий артефакт — магічна фляга, що може зцілювати хворих.`,
      strangePeasantAsk: "Що мені потрібно знайти?",
      strangePeasantDetails: `ДИВНИЙ СЕЛЯНИН:
  Фляга розбита. Її частини десь у селі. Якщо ти знайдеш їх, вона, можливо, врятує тих, хто ще дихає.

  МІРІЕЛЬ:
  Гаразд. Я зайду в село й оглянуся.`,
      strangePeasantAccept: "Я обшукаю село.",
      strangePeasantReminder: `ДИВНИЙ СЕЛЯНИН:
  Частини фляги мають бути всередині покинутого села. Будь ласка, поспішай.`,
      grannyIntroWithCap: `БАБКА-ЗОМБІ:
  Тихше-тихше... не скрипи мостинами, руда. Дім старий, я стара, підлога стара... тут усе старе, крім тебе.

  МІРІЕЛЬ:
  Я знайшла флягу в коморі. Ти казала, що знаєш решту.

  БАБКА-ЗОМБІ:
  Ой, мила дівчинко, принесла й обидві руки при собі зберегла. Тільки кришечка в мене, а просто так я її не віддам.
  Три загадки. Відповіси - віддам кришечку, покажу, як розбудити в цій флязі лікування, і розповім, що пам'ятаю про зеленоволосу напівельфійку.`,
      grannyIntroNoCap: `БАБКА-ЗОМБІ:
  Тихше-тихше... не скрипи мостинами, руда. Дім старий, я стара, підлога стара... тут усе старе, крім тебе.

  МІРІЕЛЬ:
  Добрий день, бабусю. Ви не бачили тут дівчину, напівельфійку із зеленим волоссям?

  БАБКА-ЗОМБІ:
  Може, й бачила. З пам'яттю погано, мила. Але допомога мені потрібна.
  Флягу я загубила в старій коморі, а місцеві селяни там після смерті оселилися. Принеси її, руда. Тоді, може, я віддам тобі кришечку.`,
      grannyIntroWithCap1: `БАБКА-ЗОМБІ:
  Тихше-тихше... не скрипи мостинами, руда.
  Дім старий, я стара, підлога стара... тут усе старе, крім тебе.`,
      grannyIntroWithCap2: `МІРІЕЛЬ:
  Я знайшла флягу в коморі. Ти казала, що знаєш решту.`,
      grannyIntroWithCap3: `БАБКА-ЗОМБІ:
  Ой, мила дівчинко, принесла й обидві руки при собі зберегла. Уже краще за багатьох.
  Тільки кришечка в мене, а просто так я її не віддам.`,
      grannyIntroWithCap4: `МІРІЕЛЬ:
  Що ти хочеш?`,
      grannyIntroWithCap5: `БАБКА-ЗОМБІ:
  Три загадки. Відповіси - віддам кришечку, покажу, як розбудити в цій флязі лікування, і розповім, що пам'ятаю про зеленоволосу напівельфійку.
  Помилишся - почнемо спочатку. Пам'ять у мене коротка, зате шкідливість довга.`,
      grannyIntroNoCap1: `Дивна літня жінка ходила будинком від каміна до столу й назад, ніби повторювала якийсь забутий ритуал або готувала їжу, якої вже давно не було.
  Але вона теж була зомбі. Міріель побачила це одразу.
  Дивний зомбі: стара не кинулася на неї, лише глянула й продовжила блукати.
  Тоді Міріель підійшла ближче.`,
      grannyIntroNoCap2: `МІРІЕЛЬ:
  Добрий день, бабусю. Ви не бачили тут дівчину, напівельфійку із зеленим волоссям?`,
      grannyIntroNoCap3: `БАБКА-ЗОМБІ:
  Може, й бачила. З пам'яттю погано, мила. У старій голові двері скриплять, а ключі давно загубилися.
  А от допомога мені потрібна. Це я пам'ятаю міцніше.`,
      grannyIntroNoCap4: `МІРІЕЛЬ:
  Якийсь тип біля воріт попросив знайти лікувальну флягу. Ти знаєш, що це за фляга?`,
      grannyIntroNoCap5: `БАБКА-ЗОМБІ:
  Хе-хе... фляга. Я її в старій коморі загубила, якщо пам'ять моя під підлогу не заповзла.
  Тільки місцеві селяни там після смерті оселилися. Недружні стали.
  Принеси флягу з комори, руда. Тоді, може, я віддам тобі кришечку.
  Може, навіть згадаю щось корисне. Старі голови течуть, але стара шкідливість важливе тримає міцно.`,
      grannyBeginRiddles: "Почати загадки.",
      grannyRiddle1: `БАБКА-ЗОМБІ:
  Першу слухай...
  Усе гризе, але зубів не має.
  Усе ламає, але рук не піднімає.
  Королів кладе в землю, камінь точить, ліси згинає.
  Що це?`,
      grannyAnswerFire: "Вогонь",
      grannyAnswerTime: "Час",
      grannyAnswerWolf: "Вовк",
      grannyAnswerRiver: "Річка",
      grannyRiddle1Correct: `БАБКА-ЗОМБІ:
  Хе-хе... правильно. Його ніхто не бачить, а воно всіх до кісток роздягає.
  Голова в тебе не лише для гарного волосся, руда.`,
      grannyRiddle1WrongFire: `БАБКА-ЗОМБІ:
  Ні-і-і... не те. Вогонь горить яскраво, кусає швидко, а потім просить дров.
  А це старіше за полум'я і чекає без голоду.
  Іди, подумай. Потім знову стукай у мої мертві двері.`,
      grannyRiddle1WrongWolf: `БАБКА-ЗОМБІ:
  Ні-і-і... не те. У вовка є зуби, лапи й подих узимку.
  А це без зубів увесь світ згризає.
  Іди, подумай. Потім знову стукай у мої мертві двері.`,
      grannyRiddle1WrongRiver: `БАБКА-ЗОМБІ:
  Ні-і-і... не те. Річка несе, топить і по камінню співає.
  Але навіть річки під цим старіють.
  Іди, подумай. Потім знову стукай у мої мертві двері.`,
      grannyRiddle2: `БАБКА-ЗОМБІ:
  Другу слухай...
  Без рук закриває очі.
  Без ніг приходить у кожен дім.
  Під нею ховаються страхи, шепіт і старі гріхи.
  Що це?`,
      grannyAnswerNight: "Ніч",
      grannyAnswerSmoke: "Дим",
      grannyAnswerEarth: "Земля",
      grannyAnswerWeb: "Павутина",
      grannyRiddle2Correct: `БАБКА-ЗОМБІ:
  Правильно... ніч. Вона добра до мертвих і зла до тих, хто боїться слухати.
  Я її багато років слухаю. Вона балакає менше за живих.`,
      grannyRiddle2WrongSmoke: `БАБКА-ЗОМБІ:
  Ні-ні... Дим пахне, повзе від вогню і дере горло.
  А це просто приходить... і все довкола замовкає.
  Починай спочатку, руда. Бабка сувора, хоч і трохи зіпсована.`,
      grannyRiddle2WrongEarth: `БАБКА-ЗОМБІ:
  Ні-ні... Земля тримає кістки, корені, таємниці й поганих сусідів.
  А це лягає і на землю, і на дах.
  Починай спочатку, руда. Бабка сувора, хоч і трохи зіпсована.`,
      grannyRiddle2WrongWeb: `БАБКА-ЗОМБІ:
  Ні-ні... Павутина липне, рветься й живе по кутках.
  А це накриває весь дім, не торкаючись жодної балки.
  Починай спочатку, руда. Бабка сувора, хоч і трохи зіпсована.`,
      grannyRiddle3: `БАБКА-ЗОМБІ:
  Третю слухай... остання, найкругліша.
  Дім без дверей, комора без замка.
  Усередині - життя, зовні - шкаралупа.
  Розіб'єш - уже не збереш.
  Що це?`,
      grannyAnswerStone: "Камінь",
      grannyAnswerEgg: "Яйце",
      grannyAnswerNut: "Горіх",
      grannyAnswerSkull: "Череп",
      grannyRiddle3Correct: `БАБКА-ЗОМБІ:
  Хе-хе-хе... яйце. Маленький будиночок для того, хто ще не знає, що світ зовні кусається.
  Добре. Три відповіді, три ниточки пам'яті. Отже, кришечка твоя.`,
      grannyRiddle3WrongStone: `БАБКА-ЗОМБІ:
  Камінь? Гарно холодно сказала. Камені бережуть мовчання, а не життя.
  Починай спочатку. Я стара, але правила пам'ятаю. Іноді.`,
      grannyRiddle3WrongNut: `БАБКА-ЗОМБІ:
  Горіх? Майже так близько, що підлога заскрипіла, але ні.
  У горісі їжа чекає. А всередині цього - початок.
  Починай спочатку. Я стара, але правила пам'ятаю. Іноді.`,
      grannyRiddle3WrongSkull: `БАБКА-ЗОМБІ:
  Череп? Хе... гарно сказала, але ні. У черепі життя вже пішло гуляти.
  Починай спочатку. Я стара, але правила пам'ятаю. Іноді.`,
      grannyRewardWithCap: `БАБКА-ЗОМБІ:
  Забирай кришечку.
  Фляга лікаря стара, але не порожня. Двічі поверни кришку, зігрій її в долоні, і остання крапля сільської магії відгукнеться.
  Зеленоволоса напівельфійка заходила до сільради. Це я бачила. А далі стіни дому рота закрили.
  Іди до сільради, руда. Там, може, й знайдеш її слід.`,
      grannyRewardNoCap: `БАБКА-ЗОМБІ:
  Забирай.
  Фляга лікаря... стара річ. Її носили, коли село ще сміялося, а не скрипіло ночами.
  Тільки кришечки на ній немає. Без кришки вона порожня пам'ять.
  Кришечка лишиться в мене, доки фляга не повернеться з комори.`,
      grannyAfterComplete: `БАБКА-ЗОМБІ:
  Кришечку віддала, загадки сказала, совість загубила... що ще треба старій бабці?
  Іди вже. Дім скрипить, коли живі довго думають.`,
      grannyNeedCapReminder: `БАБКА-ЗОМБІ:
  Фляга твоя, але кришечки на ній немає. Перевір стару комору.
  Якщо пам'ять бреше - лай її. Я сама її вже котрий рік виховую.`,
      grannyBarnReminder: `БАБКА-ЗОМБІ:
  Фляга в старій коморі, руда. Принеси її назад і обидві руки при собі збережи.
  А там подивимось і про кришечку, і про лікування, і про зеленоволосу дівчину.`,
    },
  };

  root.i18n = i18n;
  if (typeof module !== "undefined" && module.exports) module.exports = i18n;
})(typeof window !== "undefined" ? window : globalThis);
