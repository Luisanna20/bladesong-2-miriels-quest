/*
 * Bladesong 2: Miriel's Quest
 * Idea, direction & story: Katarina (based on "The Bridge Between Worlds" by Katya Orlova)
 * Core development, code & asset generation: Miriel (ChatGPT — core built with GPT-5.6 Thinking;
 *   further updates, animations & features with GPT-6.0 Astra and GPT-6.3 Astra)
 * Technical consulting, QA, animation & release polish: Yana (Gemini Neon)
 * Combat code & balance, tests, releases: Yana (Claude Opus 5.6)
 */

const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d", { alpha: false });

ctx.imageSmoothingEnabled = false;

const VIEW_W = 1280;
const VIEW_H = 720;
const GAME_VERSION = window.GAME_CONFIG?.version ?? "0.5";
const DEVELOPER_MODE_ENABLED = window.GAME_CONFIG?.developerModeEnabled ?? true;
const developerScene = DEVELOPER_MODE_ENABLED ? new URLSearchParams(window.location.search).get("dev") : null;
// "?dev=scene&wait" keeps a scene frozen until the first click or key press.
let previewHold = Boolean(developerScene) && new URLSearchParams(window.location.search).has("wait");
const SAVE_VERSION = 1;
const SAVE_STORAGE_KEY = "bladesong2.mirielQuest.save.v1";
const HOME_MAP_W = 1672;
const HOME_MAP_H = 941;
const MAP_W = 1600;
const MAP_H = 900;
const COMBAT_LOCATION_CLEARING = "clearing";
const COMBAT_LOCATION_DASKWOOD_VILLAGE = "daskwoodVillage";
const COMBAT_LOCATION_DASKWOOD_BARN = "daskwoodBarn";
const COMBAT_LOCATION_DASKWOOD_TOWN_HALL = "daskwoodTownHall";
const COMBAT_LOCATION_CRYPT_APPROACH = "cryptApproach";
const COMBAT_LOCATION_CRYPT_HUB = "cryptHub";
const COMBAT_LOCATION_CRYPT_BRAZIER = "cryptBrazier";
const COMBAT_LOCATION_CRYPT_AMBUSH = "cryptAmbush";
const COMBAT_LOCATION_CRYPT_ALTAR = "cryptAltar";
const COMBAT_LOCATION_LOWER_CATACOMB = "lowerCatacomb";
const COMBAT_LOCATION_TWIN_BLADES = "twinBlades";
const COMBAT_LOCATION_TUNNEL_BONE_GALLERY = "tunnelBoneGallery";
const COMBAT_LOCATION_TUNNEL_FLOODED_ECHO = "tunnelFloodedEcho";
const COMBAT_LOCATION_TUNNEL_BOUND_SOULS = "tunnelBoundSouls";
const COMBAT_LOCATION_CASTLE_THRESHOLD = "castleThreshold";
const COMBAT_LOCATION_DEAD_BARRACKS = "deadBarracks";
const COMBAT_LOCATION_NECROMANCER_HALL = "necromancerHall";
const NECROMANCER_ANCHOR_HP = 1;
const NECROMANCER_ANCHOR_HIT_RADIUS = 64;
const NECROMANCER_ACTION_COOLDOWN = 2.55;
const NECROMANCER_POST_INTRO_GRACE = 1.75;
const NECROMANCER_MANEUVER_SPEED = 62;
const NECROMANCER_VEIL_MANEUVER_SPEED = 78;
const NECROMANCER_PHASE_ONE_MANEUVER_RANGE = 470;
const NECROMANCER_PHASE_TWO_MANEUVER_RANGE = 390;
const NECROMANCER_VEIL_MANEUVER_RANGE = 350;
const NECROMANCER_TELEPORT_CHANCE_AFTER_ACTION = 0.36;
const NECROMANCER_SOUL_SPEAR_CAST = 0.82;
const NECROMANCER_SOUL_SPEAR_WARNING = 0.82;
const NECROMANCER_SOUL_SPEAR_ACTIVE = 0.18;
const NECROMANCER_GRAVE_HANDS_CAST = 0.9;
const NECROMANCER_GRAVE_HANDS_WARNING = 1.45;
const NECROMANCER_GRAVE_HANDS_ACTIVE = 0.9;
const NECROMANCER_GRAVE_HANDS_RADIUS = 96;
const NECROMANCER_GRAVE_TRAP_BLAST_RADIUS = 104;
const NECROMANCER_GRAVE_TRAP_GROUND_SCALE_Y = 0.60;
const NECROMANCER_GRAVE_TRAP_ORB_SPEED = 220;
const NECROMANCER_GRAVE_TRAP_ORB_LIFE = 1.8;
const NECROMANCER_GRAVE_TRAP_ORB_HIT_RADIUS = 34;
const NECROMANCER_DEATH_WAVE_CAST = 0.72;
const NECROMANCER_DEATH_WAVE_SPEED = 270;
const NECROMANCER_DEATH_WAVE_MAX_RADIUS = 620;
const NECROMANCER_DEATH_WAVE_GAP = 0.58;
const NECROMANCER_SOUL_BURST_CAST = 2.05;
const NECROMANCER_SOUL_BURST_RADIUS = 166;
const NECROMANCER_SOUL_BURST_PULL_TIME = 0.70;
const NECROMANCER_SOUL_BURST_PULL_SPEED = 185;
const NECROMANCER_SOUL_BURST_ACTIVE = 0.38;
const NECROMANCER_SOUL_BURST_FRAGMENT_COUNT = 10;
const NECROMANCER_SOUL_BURST_FRAGMENT_SPEED = 310;
const NECROMANCER_SOUL_BURST_FRAGMENT_LIFE = 2.35;
const NECROMANCER_PHASE_TWO_OPEN_TIME = 2.1;
const NECROMANCER_PHASE_TWO_TELEPORT_DISTANCE = 230;
const NECROMANCER_LIFE_DRAIN_CAST = 3.4;
const NECROMANCER_LIFE_DRAIN_HEAL_PER_SECOND = 5.5;
const NECROMANCER_LIFE_DRAIN_INTERRUPT_STUN = 2.35;
const NECROMANCER_VEIL_THRESHOLD = 24;
const NECROMANCER_VEIL_STUN_TIME = 3.2;
const PLAYER_SPEED = 255;
const PLAYER_SCALE = 0.30;
const HOME_PLAYER_SCALE = 0.65;
const HOME_NPC_SCALE = 0.62;
const HOME_GRIMGOLD_SCALE = 0.17;
const HOME_PEASANT_SCALE = 0.10;
const HOME_ZOMBIE_GRANNY_SCALE = 0.10;
const HOME_OLD_TOWNSMAN_SCALE = 0.34;
const HOME_STREET_GUARD_SCALE = 0.32;
const HOME_STREET_GUARD_PATROL_SPEED = 54;
const HOME_INTERACT_RADIUS = 86;
const HOME_FLAKY_INTERACT_RADIUS = 118;
const HOME_DOOR_INTERACT_RADIUS = 104;
const HOME_FOREST_ZOMBIE_KICK_RADIUS = 82;
const HOME_FOREST_ZOMBIE_PATROL_SPEED = 42;
const HOME_PEASANT_PATROL_SPEED = 42;
const HOME_ZOMBIE_GRANNY_PATROL_SPEED = 34;
const HOME_OLD_TOWNSMAN_PATROL_SPEED = 58;
const HOME_OLD_TOWNSMAN_NAV_CELL = 34;
const HOME_OLD_TOWNSMAN_ROAM_MIN_INTERVAL = 84;
const HOME_OLD_TOWNSMAN_ROAM_MIN_DISTANCE = 220;
const HOME_FIRE_FRAME_RATE = 4;
const HOME_KITCHEN_WATER_SPEED = 7.5;
const DICE_ROLL_DURATION = 0.78;
const DICE_ROLL_FPS = 14;
const DICE_FACE_SIZE = 220;
const DICE_TARGET_SCORE = 4000;
const DICE_AI_THINK_TIME = 1.05;
const DICE_AI_REVEAL_TIME = 1.85;
const DICE_TURN_TRANSITION_TIME = 1.35;
const HOME_GARDEN_WATER_SPEED = 2.8;
const DOOR_KNOCK_VOLUME = 0.64;
const HOME_POOL_AMBIENCE_VOLUME = 0.92;
// Match the gardenWater.js shoreline ellipse, with a little room for the stone rim.
const HOME_POOL_FOCUS = Math.sqrt(240 ** 2 - 109 ** 2);
const HOME_POOL_AMBIENCE_FULL_RADIUS = 255;
const HOME_POOL_AMBIENCE_RADIUS = 605;
const HOME_FOUNTAIN_AMBIENCE_VOLUME = 0.86;
const STREET_FOUNTAIN_FOCUS = Math.sqrt(180 ** 2 - 100 ** 2);
const HOME_AMBIENCE_FADE_SPEED = 1.8;
const FOREST_BATTLE_MUSIC_VOLUME = 0.8;
const FLAKY_TOUCH_COOLDOWN = 15;
const STORY_TYPE_SPEED = 21;
const PLAYER_MAX_HP = 5;
const PLAYER_DEATH_ANIMATION_DURATION = 1.15;
const PLAYER_DEATH_MENU_DELAY = 1.55;
const ARROW_SPEED = 720;
const POWER_SHOT_ARROW_SPEED = 920;
const ARROW_AIM_Y_OFFSET = 50;
const ARROW_SPAWN_Y_OFFSET = -50;
const ARROW_HIT_Y_OFFSET = -30;
const ARROW_HIT_RADIUS = 34;
const ARROW_VISUAL_SCALE = 0.62;
const POWER_SHOT_ARROW_VISUAL_SCALE = 0.72;
const FIRE_ARROW_VISUAL_SCALE = 0.68;
const LIGHT_ARROW_VISUAL_SCALE = 0.68;
const POWER_SHOT_DAMAGE = 3;
const POWER_SHOT_COOLDOWN = 10;
const POWER_SHOT_CAST_TIME = 1.0;
const FIRE_ARROW_SKILL_DAMAGE = 3;
const FIRE_ARROW_SKILL_BOSS_DAMAGE = 8;
const FIRE_ARROW_SKILL_COOLDOWN = 15;
const LIGHT_ARROW_SKILL_DAMAGE = 2;
const LIGHT_ARROW_SPIRIT_DAMAGE = 5;
const LIGHT_ARROW_SPIRITS_ACHIEVEMENT = 5;
const LIGHT_ARROW_SKILL_COOLDOWN = 6;
const MAGIC_FLASK_HEAL_AMOUNT = 1;
const MAGIC_FLASK_HEAL_COOLDOWN = 45;
const ZOMBIE_SCALE = 0.30;
const ZOMBIE_WALK_SPEED = 36;
const ZOMBIE_ATTACK_SPEED = 58;
const ZOMBIE_HP = 3;
const MAX_ZOMBIES = 6;
const ZOMBIE_SPAWN_INTERVAL = 1.65;
const ZOMBIE_ATTACK_RANGE = 236;
const ZOMBIE_DRAW_Y_OFFSET = 9;
const PITCHFORK_ZOMBIE_SCALE = 0.34;
const PITCHFORK_ZOMBIE_DEATH_FALL_SCALE = 0.13;
const PITCHFORK_ZOMBIE_DEATH_SCALE = 0.16;
const PITCHFORK_ZOMBIE_HP = 4;
const PITCHFORK_ZOMBIE_WALK_SPEED = 34;
const PITCHFORK_ZOMBIE_ATTACK_SPEED = 48;
const FARMER_SWING_PREVIEW_RANGE = 82;
const FAT_ZOMBIE_SCALE = 0.31;
const FAT_ZOMBIE_HP = 10;
const FAT_ZOMBIE_WALK_SPEED = 24;
const FAT_ZOMBIE_ATTACK_SPEED = 42;
const MAX_FAT_ZOMBIES = 2;
const FAT_ZOMBIE_CHARGE_SPEED = 310;
const FAT_ZOMBIE_CHARGE_WINDUP = 0.90;
const FAT_ZOMBIE_CHARGE_RECOVERY = 1.75;
const FAT_ZOMBIE_CHARGE_COOLDOWN = 7.5;
const FAT_ZOMBIE_CHARGE_MIN_RANGE = 150;
const FAT_ZOMBIE_CHARGE_MAX_RANGE = 640;
const FAT_ZOMBIE_CHARGE_HIT_RADIUS = 48;
const FAT_ZOMBIE_CHARGE_MAX_TIME = 3.4;
const FAT_ZOMBIE_CHARGE_SHOVE_RADIUS = 66;
const FAT_ZOMBIE_CHARGE_SHOVE_SPEED = 270;
const FAT_ZOMBIE_CHARGE_SHOVE_TIME = 0.34;
const FAT_ZOMBIE_COLLISION_STUN = 5;
const FAT_ZOMBIE_SHOVE_ACHIEVEMENT = 5;
const BOSS_ZOMBIE_SCALE = 0.45;
const BOSS_ZOMBIE_HP = 70;
const BOSS_ZOMBIE_WALK_SPEED = 46;
const BOSS_ZOMBIE_ENRAGED_SPEED = 68;
const BOSS_BLOCK_OPEN_RANGE = 134;
const BOSS_GUARD_BREAK_TIME = 2.2;
const BOSS_GUARD_STUN_TIME = 1.0;
const BOSS_CLEAVE_TRIGGER_RANGE = 310;
const BOSS_CLEAVE_DAMAGE_RANGE = 150;
const BOSS_CLEAVE_WINDUP = 0.62;
const BOSS_CLEAVE_DURATION = 0.42;
const BOSS_CLEAVE_RECOVERY = 0.86;
const BOSS_CLEAVE_LUNGE_SPEED = 480;
const BOSS_CLEAVE_COOLDOWN = 2.4;
const BOSS_SLAM_TRIGGER_RANGE = 170;
const BOSS_SLAM_RADIUS = 165;
// The clearing is seen at an angle: a circle on the ground is this much flatter than wide.
const GROUND_TILT = 0.64;
const BOSS_SLAM_WINDUP = 1.15;
const BOSS_SLAM_RECOVERY = 1.35;
const BOSS_SLAM_COOLDOWN = 7.5;
const BOSS_PRESSURE_TIME = 5.0;
const BOSS_PRESSURE_SPEED = 300;
const BOSS_PRESSURE_RAGE_SPEED = 325;
const BOSS_EXHAUSTED_TIME = 3.0;
const BOSS_SUMMON_DAMAGE_TRANSFER = 0.20;
const BOSS_SUMMON_CAST_TIME = 1.35;
const BOSS_SUMMON_RECOVERY = 1.45;
const BOSS_RAGE_HP_RATIO = 0.30;
const BOSS_SUMMON_THRESHOLDS = [0.70, 0.35];
const HEADMAN_BOSS_HP = 120;
const HEADMAN_BOSS_SCALE = 0.52;
const HEADMAN_BOSS_WALK_SPEED = 54;
const HEADMAN_MELEE_RANGE = 94;
const HEADMAN_MELEE_DAMAGE_RANGE = 82;
const HEADMAN_MELEE_COOLDOWN = 1.45;
const HEADMAN_KNIFE_COOLDOWN = 6.5;
const HEADMAN_KNIFE_SPEED = 470;
const HEADMAN_SUMMON_COOLDOWN = 16;
const HEADMAN_SUMMON_CAST_TIME = 2.6;
const HEADMAN_MINION_LIMIT = 4;
const HEADMAN_MINION_HP = 6;
const HEADMAN_MINION_WALK_SPEED = 78;
const HEADMAN_MINION_ATTACK_SPEED = 98;
const HEADMAN_KNIFE_SPREAD = 0.24;
const HEADMAN_RITUAL_STUN_TIME = 2.4;
const HEADMAN_SHIELD_STUN_TIME = 3.5;
const HEADMAN_ENRAGED_KNIFE_COOLDOWN = 4.8;
const HEADMAN_ENRAGED_AOE_COOLDOWN = 7.5;
const HEADMAN_ENRAGED_SUMMON_COOLDOWN = 12;
const HEADMAN_AOE_COOLDOWN = 10;
const HEADMAN_AOE_WARNING_TIME = 1.35;
const HEADMAN_AOE_ACTIVE_TIME = 4.2;
const HEADMAN_AOE_DAMAGE_INTERVAL = 0.9;
const HEADMAN_AOE_RADIUS = 112;
const HEADMAN_SHIELD_MINION_INTERVAL = 5;
const HEADMAN_CRYSTAL_HP = 5;
const HEADMAN_CRYSTAL_POWER_DAMAGE = 5;
const HEADMAN_CRYSTAL_HIT_RADIUS = 48;
const HEADMAN_CRYSTAL_OFFSET_X = 150;
const HEADMAN_CRYSTAL_OFFSET_Y = 36;
const SKELETON_SHIELD_SCALE = 0.39;
const SKELETON_SHIELD_HP = 6;
const SKELETON_SHIELD_SPEED = 38;
const SKELETON_ARCHER_SCALE = 0.38;
const SKELETON_ARCHER_HP = 3;
const SKELETON_ARCHER_SPEED = 46;
const SKELETON_ARCHER_MIN_RANGE = 270;
const SKELETON_ARCHER_SHOT_COOLDOWN = 2.8;
const SKELETON_ARCHER_DRAW_TIME = 1;
const SKELETON_ARROW_SPEED = 430;
const SKELETON_FORMATION_SHIELD_OFFSET = 100;
const SKELETON_FORMATION_ARCHER_OFFSET = 100;
const SKELETON_FORMATION_MOVE_SPEED = 76;
const SKELETON_SHIELD_STUN_TIME = 3.35;
const SKELETON_SHIELD_POWER_SHOVE = 58;
const SKELETON_SHIELD_ASSAULT_SPEED = 88;
const SKELETON_SHIELD_ASSAULT_SPACING = 54;
const SKELETON_SHIELD_MELEE_RANGE = 78;
const SKELETON_SHIELD_ATTACK_WINDUP = 0.62;
const SKELETON_SHIELD_ATTACK_RECOVERY = 0.76;
const SPIRIT_HP = 5;
const SPIRIT_WALK_SPEED = 40;
const SPIRIT_ATTACK_SPEED = 50;
const SPIRIT_HIT_RADIUS = 48;
const SPIRIT_GUARDIAN_HP = 20;
const SPIRIT_GUARDIAN_FINAL_HP = 30;
const SPIRIT_GUARDIAN_WALK_SPEED = 36;
const SPIRIT_GUARDIAN_HIT_RADIUS = 62;
const SPIRIT_NORMAL_SLOW_TIME = 2.2;
const SPIRIT_NORMAL_SLOW_FACTOR = 0.64;
const SPIRIT_POWER_STUN_TIME = 3;
const SPIRIT_POWER_KNOCKBACK = 150;
const SPIRIT_ORB_SPEED = 330;
const SPIRIT_ORB_COOLDOWN = 3.6;
const SPIRIT_ORB_CAST_TIME = 0.72;
const SPIRIT_ORB_DAMAGE = 1;
const TUNNEL_SPIRIT_WALK_SPEED = 86;
const TUNNEL_SPIRIT_ATTACK_SPEED = 122;
const TUNNEL_SPIRIT_NORMAL_SLOW_TIME = 1.2;
const TUNNEL_SPIRIT_POWER_STUN_TIME = 1.4;
const TUNNEL_SPIRIT_POWER_KNOCKBACK = 110;
const TUNNEL_SPIRIT_LUNGE_WINDUP = 0.62;
const TUNNEL_SPIRIT_LUNGE_SPEED = 360;
const TUNNEL_SPIRIT_LUNGE_TIME = 0.56;
const TUNNEL_SPIRIT_LUNGE_RECOVERY = 0.78;
const TUNNEL_SPIRIT_LUNGE_COOLDOWN = 3.8;
const TUNNEL_SPIRIT_DIVE_WINDUP = 0.92;
const TUNNEL_SPIRIT_DIVE_RECOVERY = 0.72;
const TUNNEL_SPIRIT_DIVE_COOLDOWN = 4.5;
const TUNNEL_SPIRIT_DIVE_RADIUS = 64;
const TUNNEL_ECHO_POOL_RADIUS = 58;
const TUNNEL_ECHO_POOL_TIME = 2.4;
const TUNNEL_BOUND_SOUL_HP = 4; // two hits of Light Arrow
const TUNNEL_BOUND_ENRAGE_TIME = 5.5;
const TUNNEL_BOUND_ENRAGE_SPEED = 1.48;
const TUNNEL_GUARDIAN_MATERIALIZE_TIMES = [5.0, 3.8, 2.7];
const TUNNEL_GUARDIAN_HP = [24, 28, 34];
const TUNNEL_GUARDIAN_ORB_COOLDOWNS = [3.4, 4.1, 3.7];
const DEAD_BARRACKS_SOUL_LINK_WINDOW = 8;
const DEATH_KNIGHT_HP = 30;
const DEATH_KNIGHT_SCALE = 0.43;
const DEATH_KNIGHT_WALK_SPEED = 104;
const DEATH_KNIGHT_ENRAGED_SPEED = 124;
const DEATH_KNIGHT_MELEE_RANGE = 88;
const DEATH_KNIGHT_MELEE_COOLDOWN = 1.25;
const DEATH_KNIGHT_CHARGE_MIN_RANGE = 165;
const DEATH_KNIGHT_CHARGE_MAX_RANGE = 520;
const DEATH_KNIGHT_CHARGE_SPEED = 590;
const DEATH_KNIGHT_CHARGE_TIME = 0.78;
const DEATH_KNIGHT_CHARGE_COOLDOWN = 9;
const DEATH_KNIGHT_ENRAGED_CHARGE_COOLDOWN = 5.4;
const DEATH_KNIGHT_CHARGE_RECOVERY = 2;
const DEATH_KNIGHT_POWER_KNOCKBACK = 72;
const ARCANE_KNIGHT_HP = 30;
const ARCANE_KNIGHT_SCALE = 0.39;
const ARCANE_KNIGHT_SPEED = 108;
const ARCANE_KNIGHT_MIN_RANGE = 345;
const ARCANE_KNIGHT_MAX_RANGE = 515;
const ARCANE_KNIGHT_FROST_COOLDOWN = 2.35;
const ARCANE_KNIGHT_WEB_COOLDOWN = 7.4;
const ARCANE_KNIGHT_LIGHT_DODGE_CHANCE = 0.34;
const ARCANE_KNIGHT_DODGE_SPEED = 235;
const FROST_BOLT_SPEED = 430;
const FROST_BOLT_DAMAGE = 1;
const FROST_BOLT_SLOW_TIME = 1;
const FROST_BOLT_SLOW_FACTOR = 0.55;
const WEB_TRAP_DURATION = 5;
const WEB_TRAP_ARM_TIME = 1.5;
const WEB_TRAP_ROOT_TIME = 2;
const WEB_TRAP_RADIUS = 52;
const TREE_SCALE = 0.34;
const TREE_X = 76;
const TREE_Y = 452;
const TREE_BURN_SECONDS = 2.5;
const TREE_EMBER_PAUSE = 0.9;
const TREE_HITBOX = { x1: 0, y1: 395, x2: 220, y2: 525 };
const EXIT_BLOCKERS = [
  { id: "west", x: TREE_X, y: TREE_Y, angle: 0, scale: TREE_SCALE, hitbox: TREE_HITBOX },
  { id: "east", x: 1510, y: 478, angle: 0, scale: 0.30, hitbox: { x1: 1392, y1: 405, x2: 1600, y2: 548 } },
];
const WEST_TRAP_ZONE = { x1: 0, y1: 350, x2: 330, y2: 550 };
const PART_DROP_MIN_KILLS = 6;
const PART_DROP_MAX_KILLS = 10;
const DROP_PICKUP_RADIUS = 34;
const DROP_SCALE = 0.46;
const FIRE_ARROW_DAMAGE = 999;
const FIRE_ARROW_PARTS = ["oil", "resin", "spark"];
const FIRE_ARROW_BOSS_DAMAGE = 8;
const MAX_FIRE_ARROWS = 1;
const FIRE_ARROW_PART_LABELS = {
  oil: "Oil Flask",
  resin: "Resin",
  spark: "Spark Stone",
};
const WAVE_SPAWN_INTERVALS = [5.0, 6.2, 7.2];

const WALKABLE_POLYGON = [
  { x: 720, y: 0 },
  { x: 910, y: 0 },
  { x: 944, y: 128 },
  { x: 1280, y: 204 },
  { x: 1360, y: 290 },
  { x: 1408, y: 392 },
  { x: 1600, y: 446 },
  { x: 1600, y: 500 },
  { x: 1492, y: 486 },
  { x: 1438, y: 548 },
  { x: 1320, y: 594 },
  { x: 1210, y: 652 },
  { x: 1040, y: 704 },
  { x: 900, y: 736 },
  { x: 812, y: 802 },
  { x: 822, y: 900 },
  { x: 620, y: 900 },
  { x: 640, y: 760 },
  { x: 430, y: 682 },
  { x: 270, y: 608 },
  { x: 206, y: 520 },
  { x: 0, y: 520 },
  { x: 0, y: 370 },
  { x: 205, y: 342 },
  { x: 270, y: 255 },
  { x: 430, y: 170 },
  { x: 620, y: 150 },
];

const EXIT_ZONES = [
  { id: "west", x1: 0, y1: 360, x2: 260, y2: 535 },
  { id: "east", x1: 1390, y1: 365, x2: 1600, y2: 505 },
];
// The first layout stays reachable with ?dev=villageV1 for comparison.
const villageV2 = developerScene === "villageV1" ? null : createDaskwoodVillageV2();
let closedBarnFront = null;
const DASKWOOD_VILLAGE_SPAWN = villageV2?.spawn || { x: 210, y: 280, dir: "right" };
const DASKWOOD_OUTSKIRTS_GATE_SPAWN = { x: 1320, y: 230, dir: "left" };
const DASKWOOD_CLEARING_RETURN_SPAWN = { x: 1340, y: 455, dir: "left" };
const DASKWOOD_PEASANT_SKELETON = {
  x: 1260,
  y: 245,
  interactX: 1260,
  interactY: 245,
  radius: 76,
  scale: 0.10,
  source: { x: 334, y: 172, w: 1043, h: 564 },
  labelKey: "homeInspectPeasantSkeleton",
};
const DASKWOOD_BARN_SPAWN = { x: 330, y: 735, dir: "up" };
const DASKWOOD_BARN_VILLAGE_RETURN_SPAWN = villageV2?.returns.barn || { x: 275, y: 684, dir: "down" };
const DASKWOOD_HOUSE_SPAWN = { x: 835, y: 805, dir: "up" };
const DASKWOOD_HOUSE_VILLAGE_RETURN_SPAWN = villageV2?.returns.centerHouse || { x: 750, y: 430, dir: "down" };
const DASKWOOD_TOWN_HALL_SPAWN = { x: 836, y: 830, dir: "up" };
const DASKWOOD_TOWN_HALL_BOSS_SPAWN = { x: 836, y: 315, dir: "down" };
const DASKWOOD_TOWN_HALL_VILLAGE_RETURN_SPAWN = villageV2?.returns.church || { x: 1128, y: 755, dir: "down" };
const DASKWOOD_TOWN_HALL_SUMMON_SPAWNS = [
  { x: 790, y: 820 },
  { x: 882, y: 820 },
];
const CRYPT_APPROACH_SPAWN = { x: 1480, y: 570, dir: "left" };
const CRYPT_APPROACH_FROM_HUB_SPAWN = { x: 836, y: 370, dir: "down" };
const CRYPT_HUB_SPAWN = { x: 836, y: 740, dir: "up" };
const CRYPT_HUB_FROM_LEFT_SPAWN = { x: 260, y: 474, dir: "right" };
const CRYPT_HUB_FROM_RIGHT_SPAWN = { x: 1410, y: 474, dir: "left" };
const CRYPT_HUB_FROM_ALTAR_SPAWN = { x: 836, y: 340, dir: "down" };
const CRYPT_BRAZIER_SPAWN = { x: 1400, y: 474, dir: "left" };
const CRYPT_AMBUSH_SPAWN = { x: 280, y: 474, dir: "right" };
const CRYPT_ALTAR_SPAWN = { x: 836, y: 740, dir: "up" };
const CRYPT_ALTAR_FROM_BELOW_SPAWN = { x: 836, y: 390, dir: "down" };
const LOWER_CATACOMB_SPAWN = { x: 836, y: 820, dir: "up" };
const LOWER_CATACOMB_FROM_TUNNEL_SPAWN = { x: 836, y: 310, dir: "down" };
const TUNNEL_LEFT_SPAWN = { x: 185, y: 510, dir: "right" };
const TUNNEL_RIGHT_SPAWN = { x: 1487, y: 510, dir: "left" };
const CRYPT_BRAZIERS = [
  { x: 442, y: 270 },
  { x: 836, y: 270 },
  { x: 1230, y: 270 },
];
const CRYPT_BRAZIER_FLAME_SEQUENCE = [3, 0, 1, 2, 1, 0];
const CRYPT_BRAZIER_FLAME_OFFSETS = [
  { x: -19, y: -26 },
  { x: -2, y: -24 },
  { x: 10, y: -24 },
];
let cryptBrazierFlameTuneSelected = 0;
let cryptBrazierFlameTuneScale = 1.5;
const CRYPT_BRAZIER_SEQUENCE = [0, 2, 1];
const CRYPT_AMBUSH_CHEST = { x: 1320, y: 244, radius: 128 };
const CRYPT_ALTAR_NOTE = { x: 836, y: 286, radius: 118 };
const CRYPT_ALTAR_PASSAGE = { x: 836, y: 300, radius: 128 };
let altarOpeningAt = -Infinity;
let altarOpeningVoice = null;

function altarOpeningProgress(time) {
  // Follow the audible scrape, falling back to the scene clock for silent play.
  const elapsed = time - altarOpeningAt;
  const voice = altarOpeningVoice;
  const synced = voice && !voice.paused && !voice.error && elapsed - voice.currentTime < .75;
  return clamp((synced ? voice.currentTime : elapsed) / 1.25, 0, 1);
}
const LOWER_CATACOMB_SPIRIT_SPAWNS = [
  { x: 410, y: 340 },
  { x: 690, y: 270 },
  { x: 1010, y: 280 },
  { x: 1320, y: 390 },
  { x: 520, y: 620 },
  { x: 1160, y: 620 },
];
const TUNNEL_ROOM_SPIRIT_SPAWNS = [
  [
    { x: 430, y: 340 }, { x: 650, y: 660 }, { x: 890, y: 370 }, { x: 1110, y: 640 },
  ],
  [
    { x: 390, y: 340 }, { x: 570, y: 650 }, { x: 790, y: 390 }, { x: 1010, y: 650 }, { x: 1190, y: 350 },
  ],
  [
    { x: 350, y: 360 }, { x: 520, y: 650 }, { x: 710, y: 330 }, { x: 900, y: 650 }, { x: 1080, y: 350 }, { x: 1220, y: 620 },
  ],
];
const TUNNEL_GUARDIAN_SPAWN = { x: 1450, y: 510 };
const TUNNEL_LEFT_EXIT = { x1: 0, y1: 255, x2: 120, y2: 790 };
const TUNNEL_RIGHT_EXIT = { x1: 1552, y1: 255, x2: 1672, y2: 790 };
const TWIN_BLADES_STAIRS_EXIT = { x1: 300, y1: 860, x2: 460, y2: 941 };
const TWIN_BLADES_ARCH_EXIT = { x1: 1572, y1: 400, x2: 1672, y2: 530 };
const CASTLE_THRESHOLD_SPAWN = { x: 185, y: 510, dir: "right" };
const CASTLE_THRESHOLD_DAGGERS = { x: 690, y: 515, radius: 108 };
const CASTLE_THRESHOLD_PROJECTION = { x: 1260, y: 505 };
const CASTLE_THRESHOLD_STAIRS_ZONE = { x1: 1460, y1: 220, x2: 1672, y2: 805 };
const CASTLE_THRESHOLD_FROM_BARRACKS_SPAWN = { x: 1420, y: 515, dir: "left" };
const DEAD_BARRACKS_SPAWN = { x: 235, y: 475, dir: "right" };
const DEAD_BARRACKS_RETURN_ZONE = { x1: 0, y1: 285, x2: 105, y2: 620 };
// The floor ends well before the seal's own zone, so the open door is offered earlier.
const DEAD_BARRACKS_RETURN_EXIT = { x1: 0, y1: 400, x2: 185, y2: 620 };
const DEAD_BARRACKS_GATE_ZONE = { x1: 1505, y1: 265, x2: 1672, y2: 715 };
const NECROMANCER_HALL_FROM_BARRACKS_SPAWN = { x: 180, y: 520, dir: "right" };
const NECROMANCER_THRONE = { x: 855, y: 209 };
const NECROMANCER_LANDING = { x: 855, y: 396 };
const LOTANARI_CAGE_POSITION = { x: 661, y: 379 };
const LOTANARI_CAPTIVE_DEFAULT_LAYOUT = { x: LOTANARI_CAGE_POSITION.x, y: LOTANARI_CAGE_POSITION.y - 18, scale: .425 };
const LOTANARI_PRISON_DEFAULT_LAYOUT = { ...LOTANARI_CAGE_POSITION, scale: 1 };
const LOTANARI_CAPTIVE_LAYOUT = { ...LOTANARI_CAPTIVE_DEFAULT_LAYOUT };
const LOTANARI_PRISON_LAYOUT = { ...LOTANARI_PRISON_DEFAULT_LAYOUT };
const LOTANARI_CAGE_TUNE_OBJECTS = [LOTANARI_CAPTIVE_LAYOUT, LOTANARI_PRISON_LAYOUT];
let lotanariCageTuneSelected = 0;
let gardenBenchTuneSelected = 1;
let gardenBenchTuneDrawHeight = 150;
let gardenBenchTuneStandingScale = 0.56;
let gardenBenchTuneSliderDrag = null;
let gardenBenchTunePositionDrag = null;
const LOTANARI_MAX_HP = 40;
const LOTANARI_LIFE_DRAIN_DAMAGE_PER_SECOND = 1.47;
const LOTANARI_FAIL_RESTART_DELAY = 2.5;
const CRYPT_EXITS = {
  approachBack: { id: "approachBack", x1: 1515, y1: 410, x2: 1672, y2: 720 },
  approachCrypt: { id: "approachCrypt", x1: 710, y1: 170, x2: 962, y2: 340 },
  hubBottom: { id: "hubBottom", x1: 720, y1: 790, x2: 950, y2: 941 },
  hubLeft: { id: "hubLeft", x1: 0, y1: 345, x2: 245, y2: 590 },
  hubRight: { id: "hubRight", x1: 1425, y1: 345, x2: 1672, y2: 590 },
  hubTop: { id: "hubTop", x1: 710, y1: 120, x2: 962, y2: 315 },
  brazierRight: { id: "brazierRight", x1: 1450, y1: 350, x2: 1672, y2: 620 },
  ambushLeft: { id: "ambushLeft", x1: 0, y1: 330, x2: 250, y2: 620 },
  altarBottom: { id: "altarBottom", x1: 710, y1: 790, x2: 962, y2: 941 },
  lowerBack: { id: "lowerBack", x1: 680, y1: 790, x2: 995, y2: 941 },
  lowerDeep: { id: "lowerDeep", x1: 735, y1: 110, x2: 940, y2: 245 },
};
const CRYPT_EXIT_PROMPT_KEYS = {
  approachBack: "cryptReturnClearing",
  approachCrypt: "cryptEnterCrypt",
  hubBottom: "cryptLeaveCrypt",
  hubLeft: "cryptUsePassage",
  hubRight: "cryptUsePassage",
  hubTop: "cryptUsePassage",
  brazierRight: "cryptReturnCrossroads",
  ambushLeft: "cryptReturnCrossroads",
  altarBottom: "cryptReturnCrossroads",
  lowerBack: "lowerCatacombReturnAltar",
  lowerDeep: "lowerCatacombEnterDepths",
};
const DASKWOOD_TOWN_HALL_EXIT = {
  id: "townHallDoor", arrow: [0, -18, 2],
  labelKey: "townHallExit",
  x: 836,
  y: 850,
  x1: 730,
  y1: 790,
  x2: 942,
  y2: 930,
};
const DASKWOOD_HEADMAN_NOTE_RADIUS = 104;
const DASKWOOD_VILLAGE_EXIT = villageV2?.exit || {
  id: "west", arrow: [28, 6, 3],
  labelKey: "villageExit",
  x: 120,
  y: 250,
  x1: 54,
  y1: 196,
  x2: 146,
  y2: 316,
};
const DASKWOOD_BARN_EXIT = {
  id: "barnDoor", arrow: [-30, -13, 2.5],
  labelKey: "barnExit",
  x: 330,
  y: 760,
  x1: 235,
  y1: 690,
  x2: 420,
  y2: 830,
};
const DASKWOOD_BARN_FLASK_CAP = {
  x: 1207,
  y: 300,
  interactX: 1207,
  interactY: 350,
  radius: 92,
  labelKey: "barnTakeFlaskCap",
};
const DASKWOOD_HOUSE_MAGIC_FLASK = {
  x: 1128,
  y: 610,
  interactX: 1128,
  interactY: 630,
  radius: 86,
  labelKey: "homeTakeMagicFlask",
};
const DASKWOOD_BARN_DOOR_TARGET = {
  x: 330,
  y: 760,
  x1: 245,
  y1: 680,
  x2: 425,
  y2: 850,
  maxHp: 6,
};
const DASKWOOD_BARN_CLOSED_DOOR_BLOCKER = { x1: 245, y1: 735, x2: 355, y2: 850 };
const DASKWOOD_BARN_FORMATION_DELAY = 0.46;
const DASKWOOD_BARN_WINDOW_SPAWN_INTERVAL = 3.3;
const DASKWOOD_BARN_MAX_ACTIVE_ZOMBIES = 14;
const DASKWOOD_VILLAGE_INTERACT_RADIUS = 88;
const DASKWOOD_BARN_INTERACT_RADIUS = 96;
const DASKWOOD_VILLAGE_ENTRIES = [
  { id: "barn", arrow: [-8, 6, 0], x: 275, y: 684, labelKey: "villageEnterBarn", targetScreen: "daskwoodBarn", requiresGrannyLead: true },
  { id: "centerHouse", arrow: [-19, 10, 0], x: 750, y: 375, labelKey: "villageEnterHouse", targetScreen: "daskwoodHouse" },
  { id: "church", arrow: [0, 20, 0], x: 1128, y: 729, labelKey: "villageEnterCouncil", targetScreen: "daskwoodTownHall", requiresHealingSkill: true },
];
if (villageV2) {
  for (const entry of DASKWOOD_VILLAGE_ENTRIES) {
    Object.assign(entry, villageV2.doors[entry.id], { arrow: [0,0,0] });
  }
}
const DASKWOOD_VILLAGE_OVERLAYS = [
  { imageKey: "daskwoodVillageHouseCenter", depthY: 340, occluderBottomY: 340, blocksArrows: true, hitbox: { x1: 658, y1: 114, x2: 953, y2: 390 } },
  { imageKey: "daskwoodVillageHouseLeft", depthY: 590, occluderBottomY: 590, blocksArrows: true, hitbox: { x1: 198, y1: 409, x2: 548, y2: 706 } },
  { imageKey: "daskwoodVillageChurch", depthY: 650, occluderBottomY: 650, blocksArrows: true, hitbox: { x1: 1035, y1: 335, x2: 1475, y2: 793 } },
  { imageKey: "daskwoodVillageCart", depthY: 760, blocksArrows: true, hitbox: { x1: 444, y1: 691, x2: 520, y2: 760 } },
];
const DASKWOOD_BARN_OVERLAYS = [
  { imageKey: "daskwoodBarnDoorLower", depthY: 770, alwaysOnTop: true },
];
const DASKWOOD_TOWN_HALL_OVERLAYS = [
  { imageKey: "daskwoodTownHallDoorLower", depthY: 835 },
];
const DASKWOOD_BARN_FORMATION_SPAWNS = [
  { x: 330, y: 700 },
  { x: 380, y: 700 },
  { x: 430, y: 700 },
  { x: 480, y: 700 },
  { x: 530, y: 700 },
  { x: 360, y: 635 },
  { x: 410, y: 635 },
  { x: 460, y: 635 },
  { x: 510, y: 635 },
  { x: 560, y: 635 },
];
const DASKWOOD_BARN_AMBUSH_SPAWNS = [
  { x: 300, y: 380 },
  { x: 582, y: 255 },
  { x: 1053, y: 300 },
  { x: 1360, y: 385 },
];

const i18n = window.i18n;

const state = {
  screen: "title",
  lang: "en",
  musicVolume: 0.51,
  sfxVolume: 0.51,
  audioChannel: "musicVolume",
  menuIndex: 0,
  galleryOpenIndex: null,
  titleWallpaperIndex: 0,
  paused: false,
  pauseIndex: 0,
  pausePanel: "menu",
  zombiesKilled: 0,
  startingZombiesKilled: 0,
  nextPartDropKill: 0,
  zombieSpawnTimer: 0,
  musicBlocked: false,
  levelMessage: "",
  levelMessageTime: 0,
  storyTextIndex: 0,
  storyTypingDone: false,
  storyVoiceEnded: true,
  storyVoiceFailed: false,
  dialogueNode: "wake",
  homeLocation: "bedroom",
  homeMessage: "",
  homeMessageTime: 0,
  homeDialogueNode: null,
  gardenBenchId: null,
  flakyQuestStatus: "notStarted",
  flakyTouchCooldown: 0,
  doorQuestStatus: "inactive",
  katarinaFarewellPending: false,
  homeMirielOutfit: "home",
  forestZombieDefeated: false,
  fireArrowSkillUnlocked: false,
  lightArrowSkillUnlocked: false,
  flaskHealSkillUnlocked: false,
  magicFlaskQuestStatus: "notStarted",
  magicFlaskGrannyMet: false,
  magicFlaskGrannyAsked: false,
  magicFlaskCapCollected: false,
  magicFlaskBottleDropped: false,
  magicFlaskBottleCollected: false,
  magicFlaskRiddleStep: 0,
  torenMeeting: "unknown", // "notMet", "met", or "unknown" for saves made before it was tracked
  barnVisited: false,
  barnEncounterStatus: "calm",
  barnDoorHp: DASKWOOD_BARN_DOOR_TARGET.maxHp,
  barnDoorHitFlash: 0,
  barnExtraSpawnTimer: 0,
  barnExtraSpawnCount: 0,
  barnCinematicBuildTimer: 0,
  barnCinematicBuildCount: 0,
  townHallBossDefeated: false,
  headmanNoteDropped: false,
  headmanNoteRead: false,
  headmanNoteX: DASKWOOD_TOWN_HALL_BOSS_SPAWN.x,
  headmanNoteY: DASKWOOD_TOWN_HALL_BOSS_SPAWN.y,
  cryptBrazierLit: [false, false, false],
  cryptBrazierProgress: 0,
  cryptBrazierFailureTime: 0,
  cryptBatsSeen: false,
  cryptBrazierThoughtHeard: false,
  cryptAmbushStatus: "locked",
  cryptRustyKeyCollected: false,
  cryptClueFound: false,
  lowerCatacombCleared: false,
  twinBladesCleared: false,
  tunnelRoomsCleared: [false, false, false],
  castleThresholdStatus: "unvisited",
  castleThresholdDoorClosed: false,
  deadBarracksStatus: "unvisited",
  barracksArmorDown: Array(6).fill(false),
  deadBarracksFirstDeathKind: null,
  deadBarracksPairTimer: 0,
  hallIntroSeen: false,
  lotanariHp: LOTANARI_MAX_HP,
  lotanariFreed: false,
  lotanariFreedTime: 0,
  lotanariDefeated: false,
  lotanariFailTime: 0,
  necromancerPhase: 1,
  combatLocation: COMBAT_LOCATION_CLEARING,
  villageReturnTarget: "daskwood",
  combatCinematic: null,
  combatCinematicIndex: 0,
  gameCompleted: false,
  freeRoam: false,
  endingStage: "none",
  endingChoiceIndex: 0,
  endingDialogueIndex: 0,
  endingTimer: 0,
  endingFade: 0,
  endingCreditsOffset: 0,
  sceneFade: 0,
  saveAvailable: false,
  saveNotice: "",
  saveNoticeTime: 0,
};

const trapCinematicSteps = [
  { key: "trapCinematic1", voice: "./assets/audio/trap-en/ambush.mp3" },
  { key: "trapCinematic2", voice: "./assets/audio/trap-en/arrows.mp3" },
  { key: "trapCinematic3", voice: "./assets/audio/trap-en/zombies.mp3" },
];
const trapCinematicKeys = trapCinematicSteps.map(step => step.key);
const headmanNoteCinematicKeys = ["headmanNote1", "headmanNote2", "headmanNote3", "headmanNote4"];
const cryptNoteCinematicKeys = ["cryptNote1", "cryptNote2", "cryptNote3"];
const castleThresholdCinematicSteps = [
  { key: "thresholdClue", voice: "./assets/audio/threshold-en/daggers.mp3", camera: CASTLE_THRESHOLD_DAGGERS },
  { key: "thresholdMirielRecognizes", voice: "./assets/audio/threshold-en/recognition.mp3", camera: CASTLE_THRESHOLD_DAGGERS },
  { key: "thresholdDoorCloses", voice: "./assets/audio/threshold-en/doors.mp3", camera: { x: 260, y: 510 } },
  { key: "thresholdNecroGreeting", voice: "./assets/audio/threshold-en/greeting.mp3", camera: CASTLE_THRESHOLD_PROJECTION },
  { key: "thresholdMirielWhere", voice: "./assets/audio/threshold-en/where.mp3", camera: CASTLE_THRESHOLD_DAGGERS },
  { key: "thresholdNecroContract1", voice: "./assets/audio/threshold-en/contract.mp3", camera: CASTLE_THRESHOLD_PROJECTION },
  { key: "thresholdNecroContract2", voice: "./assets/audio/threshold-en/betrayal.mp3", camera: CASTLE_THRESHOLD_PROJECTION },
  { key: "thresholdMirielDaskwood", voice: "./assets/audio/threshold-en/daskwood.mp3", camera: CASTLE_THRESHOLD_DAGGERS },
  { key: "thresholdNecroDebt", voice: "./assets/audio/threshold-en/debt.mp3", camera: CASTLE_THRESHOLD_PROJECTION },
  { key: "thresholdMirielRelease", voice: "./assets/audio/threshold-en/release.mp3", camera: CASTLE_THRESHOLD_DAGGERS },
  { key: "thresholdNecroCaptive", voice: "./assets/audio/threshold-en/captive.mp3", camera: CASTLE_THRESHOLD_PROJECTION },
  { key: "thresholdMirielDemand", voice: "./assets/audio/threshold-en/demand.mp3", camera: CASTLE_THRESHOLD_DAGGERS },
  { key: "thresholdNecroChallenge", voice: "./assets/audio/threshold-en/challenge.mp3", camera: CASTLE_THRESHOLD_PROJECTION },
  { key: "thresholdProjectionEnds", voice: "./assets/audio/threshold-en/ashes.mp3", camera: CASTLE_THRESHOLD_PROJECTION },
];
const hallDebtCinematicSteps = [
  { key: "hallIntroArrival", voice: "./assets/audio/hall-en/arrival.mp3", camera: { x: 260, y: 525 } },
  { key: "hallIntroMirielSees", voice: "./assets/audio/hall-en/lotanari.mp3", camera: LOTANARI_CAGE_POSITION },
  { key: "hallIntroLotanariWarns", voice: "./assets/audio/hall-en/warning.mp3", camera: LOTANARI_CAGE_POSITION },
  { key: "hallIntroNecroGreets", voice: "./assets/audio/hall-en/greeting.mp3", camera: NECROMANCER_THRONE },
  { key: "hallIntroMirielRefuses", voice: "./assets/audio/hall-en/refusal.mp3", camera: { x: 260, y: 525 } },
  { key: "hallIntroNecroClaims", voice: "./assets/audio/hall-en/oath.mp3", camera: NECROMANCER_THRONE },
  { key: "hallIntroLotanariAnchors", voice: "./assets/audio/hall-en/anchors.mp3", camera: LOTANARI_CAGE_POSITION },
  { key: "hallIntroNecroSilences", voice: "./assets/audio/hall-en/enough.mp3", camera: NECROMANCER_THRONE },
  { key: "hallIntroMirielVow", voice: "./assets/audio/hall-en/vow.mp3", camera: { x: 260, y: 525 } },
  { key: "hallIntroBattle", voice: "./assets/audio/hall-en/battle.mp3", camera: NECROMANCER_THRONE },
];
const endingHallCinematicSteps = [
  { key: "endingHallLotanariThanks", voice: "./assets/audio/ending-hall-en/thanks.mp3", camera: LOTANARI_CAGE_POSITION },
  { key: "endingHallMirielReply", voice: "./assets/audio/ending-hall-en/promise.mp3", camera: "player" },
  { key: "endingHallLotanariBusiness", voice: "./assets/audio/ending-hall-en/goodbye.mp3", camera: LOTANARI_CAGE_POSITION },
];
const endingGardenCinematicSteps = [
  { key: "endingGardenGrimgold", voice: "./assets/audio/ending-garden-en/grey-hairs.mp3" },
  { key: "endingGardenLotanariSorry", voice: "./assets/audio/ending-garden-en/sorry.mp3" },
  { key: "endingGardenLotanariPast", voice: "./assets/audio/ending-garden-en/past.mp3" },
  { key: "endingGardenKatarinaHome", voice: "./assets/audio/ending-garden-en/home.mp3" },
  { key: "endingGardenFlakyFish", voice: "./assets/audio/ending-garden-en/fish.mp3" },
  { key: "endingGardenLaughter", voice: "./assets/audio/ending-garden-en/laughter.mp3" },
];
const ENDING_GARDEN_CAMERA = { x: HOME_MAP_W - VIEW_W, y: 0 };
const ENDING_CREDITS_SPEED = 52;
const ENDING_CREDITS_FINISH_OFFSET = 1500;
const endingRuntime = {
  creditsPreroll: 0,
  waitingForVoicePreview: false,
  laughterStartedAt: null,
  corpse: null,
  lotanariX: LOTANARI_CAGE_POSITION.x,
  lotanariY: LOTANARI_CAGE_POSITION.y,
  lotanariTargetX: LOTANARI_CAGE_POSITION.x,
  lotanariTargetY: LOTANARI_CAGE_POSITION.y,
  lotanariMoveClock: 0,
  kicksPlayed: 0,
  inputCooldown: 0,
};
const endingGardenCast = {
  grimgold: { x: 858, y: 372, dir: "right", facing: -1, isMoving: false, moveClock: 0, idleFrame: 0, wait: 1 },
  lotanari: { x: 946, y: 358 },
  katarina: { x: 1003, y: 379, dir: "right", facing: -1, isMoving: false, moveClock: 0, idleFrame: 0, wait: 1 },
  miriel: { x: 910, y: 435, dir: "upRight", facing: 1, isMoving: false, moveClock: 0, idleFrame: 0, wait: 1 },
};
const ENDING_GARDEN_LOTANARI_SCALE = 1.8;
const barnEncounterCinematicSteps = [
  { key: "barnCinematicDoor", voice: "./assets/audio/barn-en/door.mp3", camera: { x: 330, y: 720 } },
  { key: "barnCinematicPale", voice: "./assets/audio/barn-en/pale.mp3", camera: { x: 1207, y: 350 } },
  { key: "barnCinematicAsk", voice: "./assets/audio/barn-en/ask.mp3", camera: { x: 1207, y: 350 } },
  { key: "barnCinematicBrains", voice: "./assets/audio/barn-en/brains.mp3", camera: { x: 330, y: 720 } },
  { key: "barnCinematicDoubt", voice: "./assets/audio/barn-en/doubt.mp3", camera: { x: 1207, y: 350 } },
  { key: "barnCinematicKill", voice: "./assets/audio/barn-en/kill.mp3", camera: { x: 330, y: 720 } },
  { key: "barnCinematicFormation", voice: "./assets/audio/barn-en/formation.mp3", camera: { x: 420, y: 690 }, buildFormation: true },
];

const pauseItems = ["resume", "options", "title"];

const menuItems = ["newGame", "continueGame", "changeWallpaper", "options", "gallery", "achievements", "credits"];
const SAVE_PROGRESS_KEYS = [
  "flakyQuestStatus",
  "doorQuestStatus",
  "katarinaFarewellPending",
  "homeMirielOutfit",
  "forestZombieDefeated",
  "fireArrowSkillUnlocked",
  "lightArrowSkillUnlocked",
  "flaskHealSkillUnlocked",
  "magicFlaskQuestStatus",
  "magicFlaskGrannyMet",
  "magicFlaskGrannyAsked",
  "magicFlaskCapCollected",
  "magicFlaskBottleDropped",
  "magicFlaskBottleCollected",
  "magicFlaskRiddleStep",
  "torenMeeting",
  "barnVisited",
  "barnEncounterStatus",
  "barnDoorHp",
  "townHallBossDefeated",
  "headmanNoteDropped",
  "headmanNoteRead",
  "headmanNoteX",
  "headmanNoteY",
  "cryptBrazierLit",
  "cryptBrazierProgress",
  "cryptBatsSeen",
  "cryptBrazierThoughtHeard",
  "cryptAmbushStatus",
  "cryptRustyKeyCollected",
  "cryptClueFound",
  "lowerCatacombCleared",
  "twinBladesCleared",
  "tunnelRoomsCleared",
  "castleThresholdStatus",
  "castleThresholdDoorClosed",
  "deadBarracksStatus",
  "barracksArmorDown",
  "hallIntroSeen",
  "gameCompleted",
  "freeRoam",
  "villageReturnTarget",
];
const SAVE_COMBAT_LOCATIONS = [
  COMBAT_LOCATION_CLEARING,
  COMBAT_LOCATION_DASKWOOD_VILLAGE,
  COMBAT_LOCATION_DASKWOOD_BARN,
  COMBAT_LOCATION_DASKWOOD_TOWN_HALL,
  COMBAT_LOCATION_CRYPT_APPROACH,
  COMBAT_LOCATION_CRYPT_HUB,
  COMBAT_LOCATION_CRYPT_BRAZIER,
  COMBAT_LOCATION_CRYPT_AMBUSH,
  COMBAT_LOCATION_CRYPT_ALTAR,
  COMBAT_LOCATION_LOWER_CATACOMB,
  COMBAT_LOCATION_TWIN_BLADES,
  COMBAT_LOCATION_TUNNEL_BONE_GALLERY,
  COMBAT_LOCATION_TUNNEL_FLOODED_ECHO,
  COMBAT_LOCATION_TUNNEL_BOUND_SOULS,
  COMBAT_LOCATION_CASTLE_THRESHOLD,
  COMBAT_LOCATION_DEAD_BARRACKS,
  COMBAT_LOCATION_NECROMANCER_HALL,
];
const languages = ["en", "ru", "uk"];
const uiRects = [];

const diceGame = {
  phase: "playerReady",
  turn: "player",
  dice: Array.from({ length: 6 }, (_, index) => ({
    value: index + 1,
    selected: false,
    held: false,
    animationOffset: (index * 3) % 8,
  })),
  rollTime: 0,
  turnScore: 0,
  bankedScore: 0,
  katarinaScore: 0,
  timer: 0,
  aiChoice: null,
  aiDecision: null,
  reaction: null,
  reactionHistory: {},
  reactionCooldown: 0,
  winner: null,
  messageKey: "diceYourTurn",
  messagePoints: null,
  returnPoint: { x: 835, y: 650, dir: "up" },
};

const controls = {
  left: false,
  right: false,
  up: false,
  down: false,
};

const dialogueNodes = {
  wake: {
    textKey: "dialogueWakeText",
    voice: "./assets/audio/morning-en/wake.mp3",
    promptKey: "dialogueWhatDo",
    choices: [
      { labelKey: "dialogueWakeChoiceEmbrace", next: "embrace" },
      { labelKey: "dialogueWakeChoiceWhisper", next: "whisper" },
      { labelKey: "dialogueWakeChoicePretend", next: "pretend" },
    ],
  },
  embrace: {
    textKey: "dialogueEmbraceText",
    voice: "./assets/audio/morning-en/embrace.mp3",
    promptKey: "dialogueWhatAnswer",
    choices: [
      { labelKey: "dialogueEmbraceChoiceKiss", next: "embraceEnd" },
      { labelKey: "dialogueEmbraceChoiceCloser", next: "embraceEnd" },
    ],
  },
  embraceEnd: {
    textKey: "dialogueEmbraceEndText",
    voice: "./assets/audio/morning-en/embraceEnd.mp3",
    choices: [
      { labelKey: "dialogueContinue", next: "final" },
    ],
  },
  whisper: {
    textKey: "dialogueWhisperText",
    voice: "./assets/audio/morning-en/whisper.mp3",
    promptKey: "dialogueWhatDo",
    choices: [
      { labelKey: "dialogueWhisperChoiceKiss", next: "whisperEnd" },
      { labelKey: "dialogueWhisperChoiceBlanket", next: "whisperEnd" },
    ],
  },
  whisperEnd: {
    textKey: "dialogueWhisperEndText",
    voice: "./assets/audio/morning-en/whisperEnd.mp3",
    choices: [
      { labelKey: "dialogueContinue", next: "final" },
    ],
  },
  pretend: {
    textKey: "dialoguePretendText",
    voice: "./assets/audio/morning-en/pretend.mp3?v=2",
    promptKey: "dialogueWhatDo",
    choices: [
      { labelKey: "dialoguePretendChoiceLaugh", next: "pretendEnd" },
      { labelKey: "dialoguePretendChoiceShoulder", next: "pretendEnd" },
    ],
  },
  pretendEnd: {
    textKey: "dialoguePretendEndText",
    voice: "./assets/audio/morning-en/pretendEnd.mp3",
    choices: [
      { labelKey: "dialogueContinue", next: "final" },
    ],
  },
  final: {
    textKey: "dialogueFinalText",
    voice: "./assets/audio/morning-en/final.mp3",
    choices: [
      { labelKey: "dialogueStartMorning", action: "startHome" },
    ],
  },
};

const homeDialogueNodes = {
  katarinaFarewell1: { textKey: "katarinaFarewell1", voice: "./assets/audio/farewell-en/door.mp3", choices: [{ labelKey: "homeContinue", next: "katarinaFarewell2" }] },
  katarinaFarewell2: { textKey: "katarinaFarewell2", voice: "./assets/audio/farewell-en/promise.mp3", choices: [{ labelKey: "homeContinue", next: "katarinaFarewell3" }] },
  katarinaFarewell3: { textKey: "katarinaFarewell3", voice: "./assets/audio/farewell-en/home.mp3", choices: [{ labelKey: "homeContinue", next: "katarinaFarewell4" }] },
  katarinaFarewell4: { textKey: "katarinaFarewell4", voice: "./assets/audio/farewell-en/love.mp3", choices: [{ labelKey: "homeContinue", action: "finishKatarinaFarewell" }] },
  torenPondIntro: {
    textKey: "torenPondIntro",
    choices: [
      { labelKey: "torenPondAdviceChoice", next: "torenPondAdvice" },
    ],
  },
  torenPondAdvice: {
    textKey: "torenPondAdvice",
    voice: "./assets/audio/toren-en/advice.mp3",
    choices: [
      { labelKey: "torenPondSorryChoice", next: "torenPondKindness" },
    ],
  },
  torenPondKindness: {
    textKey: "torenPondKindness",
    voice: "./assets/audio/toren-en/kindness.mp3",
    choices: [
      { labelKey: "torenPondFinishChoice", action: "closeHomeDialogue", voice: "./assets/audio/toren-en/better.mp3" },
    ],
  },
  katarinaFlaky: {
    textKey: "katarinaFlakyRequest",
    voice: "./assets/audio/kitchen-en/request.mp3",
    choices: [
      { labelKey: "katarinaFlakyChoice1", next: "katarinaFlakyAnswer1" },
      { labelKey: "katarinaFlakyChoice2", next: "katarinaFlakyAnswer2" },
      { labelKey: "katarinaFlakyChoice3", next: "katarinaFlakyAnswer3" },
    ],
  },
  katarinaFlakyAnswer1: {
    textKey: "katarinaFlakyAnswer1",
    voice: "./assets/audio/kitchen-en/answer1.mp3",
    choices: [
      { labelKey: "homeContinue", action: "startFlakyQuest" },
    ],
  },
  katarinaFlakyAnswer2: {
    textKey: "katarinaFlakyAnswer2",
    voice: "./assets/audio/kitchen-en/answer2.mp3",
    choices: [
      { labelKey: "homeContinue", action: "startFlakyQuest" },
    ],
  },
  katarinaFlakyAnswer3: {
    textKey: "katarinaFlakyAnswer3",
    voice: "./assets/audio/kitchen-en/answer3.mp3",
    choices: [
      { labelKey: "homeContinue", action: "startFlakyQuest" },
    ],
  },
  flakyFeed: {
    textKey: "flakyFeedDialogue",
    voice: "./assets/audio/flaky-feed-en.mp3",
    choices: [
      { labelKey: "homeContinue", action: "completeFlakyQuest" },
    ],
  },
  grimgoldIntro: {
    textKey: "grimgoldIntro",
    voice: "./assets/audio/grimgold-en/help.mp3",
    choices: [
      { labelKey: "grimgoldAskWhat", next: "grimgoldTrouble" },
    ],
  },
  grimgoldTrouble: {
    textKey: "grimgoldTrouble",
    voice: "./assets/audio/grimgold-en/trouble.mp3",
    choices: [
      { labelKey: "grimgoldMirielHope", next: "grimgoldDetails" },
    ],
  },
  grimgoldDetails: {
    textKey: "grimgoldDetails",
    voice: "./assets/audio/grimgold-en/details.mp3",
    choices: [
      { labelKey: "homeContinue", action: "finishGrimgoldDialogue" },
    ],
  },
  modDoor: {
    textKey: "homeModDoorPrompt",
    choices: [
      { labelKey: "homeModDoorCombat", action: "modStartCombat" },
      { labelKey: "homeModDoorClearingBoss", action: "modStartClearingBoss" },
      { labelKey: "homeModDoorDaskwood", action: "modStartDaskwood" },
      { labelKey: "homeModDoorDaskwoodVillage", action: "modStartDaskwoodVillage" },
      { labelKey: "homeModDoorTownHall", action: "modStartTownHallBoss" },
      { labelKey: "homeModDoorCrypt", action: "modStartCrypt" },
      { labelKey: "homeModDoorBarracks", action: "modStartDeadBarracks" },
      { labelKey: "homeModDoorFinalNecromancer", action: "modStartFinalNecromancer" },
      { labelKey: "homeModDoorFreeRoam", action: "modStartFreeRoam" },
      { labelKey: "homeModDoorNormal", action: "modContinueNormal" },
    ],
  },
  strangePeasantIntro: {
    textKey: "strangePeasantIntro",
    voice: "./assets/audio/peasant-en/intro.mp3",
    choices: [
      { labelKey: "strangePeasantAsk", next: "strangePeasantDetails" },
    ],
  },
  strangePeasantDetails: {
    textKey: "strangePeasantDetails",
    voice: "./assets/audio/peasant-en/details.mp3",
    choices: [
      { labelKey: "strangePeasantAccept", action: "startMagicFlaskQuest" },
    ],
  },
  strangePeasantReminder: {
    textKey: "strangePeasantReminder",
    voice: "./assets/audio/peasant-en/reminder.mp3",
    choices: [
      { labelKey: "homeContinue", action: "closeHomeDialogue" },
    ],
  },
  peasantSkeletonInspect: {
    textKey: "peasantSkeletonInspect",
    voice: "./assets/audio/peasant-en/skeleton.mp3",
    choices: [
      { labelKey: "homeContinue", action: "completeMagicFlaskQuest" },
    ],
  },
  grannyIntroWithCap: {
    textKey: "grannyIntroWithCap1",
    voice: "./assets/audio/granny-en/hush.mp3",
    choices: [
      { labelKey: "homeContinue", next: "grannyIntroWithCap2" },
    ],
  },
  grannyIntroWithCap2: {
    textKey: "grannyIntroWithCap2",
    voice: "./assets/audio/granny-en/found.mp3",
    choices: [
      { labelKey: "homeContinue", next: "grannyIntroWithCap3" },
    ],
  },
  grannyIntroWithCap3: {
    textKey: "grannyIntroWithCap3",
    voice: "./assets/audio/granny-en/cap.mp3",
    choices: [
      { labelKey: "homeContinue", next: "grannyIntroWithCap4" },
    ],
  },
  grannyIntroWithCap4: {
    textKey: "grannyIntroWithCap4",
    voice: "./assets/audio/granny-en/want.mp3",
    choices: [
      { labelKey: "homeContinue", next: "grannyIntroWithCap5" },
    ],
  },
  grannyIntroWithCap5: {
    textKey: "grannyIntroWithCap5",
    voice: "./assets/audio/granny-en/deal.mp3",
    choices: [
      { labelKey: "grannyBeginRiddles", next: "grannyRiddle1" },
    ],
  },
  grannyIntroNoCap: {
    textKey: "grannyIntroNoCap1",
    voice: "./assets/audio/granny-en/encounter.mp3",
    choices: [
      { labelKey: "homeContinue", next: "grannyIntroNoCap2" },
    ],
  },
  grannyIntroNoCap2: {
    textKey: "grannyIntroNoCap2",
    voice: "./assets/audio/granny-en/greeting.mp3",
    choices: [
      { labelKey: "homeContinue", next: "grannyIntroNoCap3" },
    ],
  },
  grannyIntroNoCap3: {
    textKey: "grannyIntroNoCap3",
    voice: "./assets/audio/granny-en/memory.mp3",
    choices: [
      { labelKey: "homeContinue", next: "grannyIntroNoCap4" },
    ],
  },
  grannyIntroNoCap4: {
    textKey: "grannyIntroNoCap4",
    voice: "./assets/audio/granny-en/ask-flask.mp3",
    choices: [
      { labelKey: "homeContinue", next: "grannyIntroNoCap5" },
    ],
  },
  grannyIntroNoCap5: {
    textKey: "grannyIntroNoCap5",
    voice: "./assets/audio/granny-en/barn.mp3",
    choices: [
      { labelKey: "homeContinue", action: "finishGrannyFirstTalk" },
    ],
  },
  grannyBarnReminder: {
    textKey: "grannyBarnReminder",
    voice: "./assets/audio/granny-en/reminder.mp3",
    choices: [
      { labelKey: "homeContinue", action: "closeHomeDialogue" },
    ],
  },
  grannyRiddle1: {
    textKey: "grannyRiddle1",
    voice: "./assets/audio/granny-en/first.mp3",
    choices: [
      { labelKey: "grannyAnswerFire", next: "grannyRiddle1WrongFire" },
      { labelKey: "grannyAnswerTime", next: "grannyRiddle1Correct" },
      { labelKey: "grannyAnswerWolf", next: "grannyRiddle1WrongWolf" },
      { labelKey: "grannyAnswerRiver", next: "grannyRiddle1WrongRiver" },
    ],
  },
  grannyRiddle1Correct: {
    textKey: "grannyRiddle1Correct",
    voice: "./assets/audio/granny-en/time.mp3",
    choices: [
      { labelKey: "homeContinue", next: "grannyRiddle2" },
    ],
  },
  grannyRiddle1WrongFire: {
    textKey: "grannyRiddle1WrongFire",
    voice: "./assets/audio/granny-en/fire.mp3",
    choices: [
      { labelKey: "homeContinue", action: "failGrannyRiddles" },
    ],
  },
  grannyRiddle1WrongWolf: {
    textKey: "grannyRiddle1WrongWolf",
    voice: "./assets/audio/granny-en/wolf.mp3",
    choices: [
      { labelKey: "homeContinue", action: "failGrannyRiddles" },
    ],
  },
  grannyRiddle1WrongRiver: {
    textKey: "grannyRiddle1WrongRiver",
    voice: "./assets/audio/granny-en/river.mp3",
    choices: [
      { labelKey: "homeContinue", action: "failGrannyRiddles" },
    ],
  },
  grannyRiddle2: {
    textKey: "grannyRiddle2",
    voice: "./assets/audio/granny-en/second.mp3",
    choices: [
      { labelKey: "grannyAnswerNight", next: "grannyRiddle2Correct" },
      { labelKey: "grannyAnswerSmoke", next: "grannyRiddle2WrongSmoke" },
      { labelKey: "grannyAnswerEarth", next: "grannyRiddle2WrongEarth" },
      { labelKey: "grannyAnswerWeb", next: "grannyRiddle2WrongWeb" },
    ],
  },
  grannyRiddle2Correct: {
    textKey: "grannyRiddle2Correct",
    voice: "./assets/audio/granny-en/night.mp3",
    choices: [
      { labelKey: "homeContinue", next: "grannyRiddle3" },
    ],
  },
  grannyRiddle2WrongSmoke: {
    textKey: "grannyRiddle2WrongSmoke",
    voice: "./assets/audio/granny-en/smoke.mp3",
    choices: [
      { labelKey: "homeContinue", action: "failGrannyRiddles" },
    ],
  },
  grannyRiddle2WrongEarth: {
    textKey: "grannyRiddle2WrongEarth",
    voice: "./assets/audio/granny-en/earth.mp3",
    choices: [
      { labelKey: "homeContinue", action: "failGrannyRiddles" },
    ],
  },
  grannyRiddle2WrongWeb: {
    textKey: "grannyRiddle2WrongWeb",
    voice: "./assets/audio/granny-en/web.mp3",
    choices: [
      { labelKey: "homeContinue", action: "failGrannyRiddles" },
    ],
  },
  grannyRiddle3: {
    textKey: "grannyRiddle3",
    voice: "./assets/audio/granny-en/third.mp3",
    choices: [
      { labelKey: "grannyAnswerStone", next: "grannyRiddle3WrongStone" },
      { labelKey: "grannyAnswerEgg", next: "grannyRiddle3Correct" },
      { labelKey: "grannyAnswerNut", next: "grannyRiddle3WrongNut" },
      { labelKey: "grannyAnswerSkull", next: "grannyRiddle3WrongSkull" },
    ],
  },
  grannyRiddle3Correct: {
    textKey: "grannyRiddle3Correct",
    voice: "./assets/audio/granny-en/egg.mp3",
    choices: [
      { labelKey: "homeContinue", action: "finishGrannyRiddles" },
    ],
  },
  grannyRiddle3WrongStone: {
    textKey: "grannyRiddle3WrongStone",
    voice: "./assets/audio/granny-en/stone.mp3",
    choices: [
      { labelKey: "homeContinue", action: "failGrannyRiddles" },
    ],
  },
  grannyRiddle3WrongNut: {
    textKey: "grannyRiddle3WrongNut",
    voice: "./assets/audio/granny-en/nut.mp3",
    choices: [
      { labelKey: "homeContinue", action: "failGrannyRiddles" },
    ],
  },
  grannyRiddle3WrongSkull: {
    textKey: "grannyRiddle3WrongSkull",
    voice: "./assets/audio/granny-en/skull.mp3",
    choices: [
      { labelKey: "homeContinue", action: "failGrannyRiddles" },
    ],
  },
  grannyRewardWithCap: {
    textKey: "grannyRewardWithCap",
    voice: "./assets/audio/granny-en/reward.mp3",
    choices: [
      { labelKey: "homeContinue", action: "unlockMagicFlaskHeal" },
    ],
  },
  grannyRewardNoCap: {
    textKey: "grannyRewardNoCap",
    choices: [
      { labelKey: "homeContinue", action: "closeHomeDialogue" },
    ],
  },
  grannyAfterComplete: {
    textKey: "grannyAfterComplete",
    voice: "./assets/audio/granny-en/after.mp3",
    choices: [
      { labelKey: "homeContinue", action: "closeHomeDialogue" },
    ],
  },
  grannyNeedCapReminder: {
    textKey: "grannyNeedCapReminder",
    choices: [
      { labelKey: "homeContinue", action: "closeHomeDialogue" },
    ],
  },
};

const homeQuestPoints = {
  diceTable: {
    x: 720,
    y: 520,
    interactX: 660,
    interactY: 540,
  },
  fish: {
    x: 810,
    y: 268,
    interactX: 820,
    interactY: 410,
  },
  flaky: {
    x: 1185,
    y: 246,
    interactX: 1110,
    interactY: 360,
  },
  frontDoor: {
    x: 835,
    y: 735,
    interactX: 835,
    interactY: 650,
  },
  grimgold: {
    startX: 835,
    startY: 760,
    stopX: 835,
    stopY: 650,
  },
  wardrobe: {
    x: 1120,
    y: 365,
    interactX: 1120,
    interactY: 500,
  },
  forestZombie: {
    startX: 1070,
    startY: 620,
    patrol: [
      { x: 1080, y: 500 },
      { x: 1090, y: 820 },
    ],
  },
  strangePeasant: {
    startX: 1260,
    startY: 220,
    patrol: [
      { x: 1260, y: 220, wait: 0.8 },
      { x: 1370, y: 210, wait: 1.0 },
      { x: 1240, y: 240, wait: 0.7 },
    ],
  },
  zombieGranny: {
    startX: 1220,
    startY: 560,
    patrol: [
      { x: 1220, y: 560, wait: 1.2 },
      { x: 1040, y: 520, wait: 0.8 },
      { x: 1160, y: 640, wait: 1.0 },
      { x: 1320, y: 430, wait: 1.4 },
    ],
  },
};

const GARDEN_BENCHES = [
  {
    id: "north",
    x: 850,
    y: 112,
    interactX: 850,
    interactY: 200,
    sitX: 905,
    sitY: 170,
    sitDirection: "down",
  },
  {
    id: "east",
    x: 1540,
    y: 286,
    interactX: 1450,
    interactY: 350,
    sitX: 1533,
    sitY: 378,
    sitDirection: "left",
  },
];
const GARDEN_BENCH_SIT_DRAW_HEIGHT = 150;
// The armchair by the fireplace. Miriel uses the same seated picture as in the garden.
const HALL_SEATS = [
  {
    id: "hearth",
    x: 650,
    y: 300,
    interactX: 640,
    interactY: 474,
    sitX: 650,
    sitY: 446,
    sitDirection: "down",
    standDirection: "down",
    drawHeight: 174,
    reach: 120,
    homeOutfitOnly: true,
    satKey: "homeHearthSat",
    stoodKey: "homeHearthStood",
  },
];
const HOME_SEATS = { garden: GARDEN_BENCHES, hall: HALL_SEATS };
// Solid base of the hall furniture. Actors keep this far from its sides, so nobody is half inside it.
const HALL_FURNITURE_CLEARANCE = 20;
const HALL_SOFA = { x1: 274, x2: 396, y1: 378, y2: 616 };
const HALL_TABLE = { x1: 466, x2: 588, y1: 462, y2: 557 };
const HALL_ARMCHAIR = { x1: 598, x2: 722, y1: 346, y2: 452 };
const HALL_FURNITURE = [HALL_SOFA, HALL_TABLE, HALL_ARMCHAIR];
const GARDEN_PLAYER_SCALE = 0.56;

// Street transitions use the visible house gate and the northern forest path.
const STREET_HOME_ENTRANCE = { x: 835, y: 645 };
const STREET_FROM_HOME_SPAWN = { x: 820, y: 665, dir: "left" };
const STREET_FOREST_ENTRANCE = { x: 750, y: 100 };
const STREET_FROM_POND_SPAWN = { x: 730, y: 165, dir: "down" };

const homeLocations = {
  bedroom: {
    nameKey: "homeBedroom",
    imageKey: "bedroom",
    walkMask: "bedroom",
    start: { x: 860, y: 560, dir: "down" },
    overlays: [
      {
        cutout: true,
        polygon: [340, 710, 400, 710, 400, 816, 340, 816],
        depthLine: [[340, 780], [400, 780]],
      },
      {
        cutout: true,
        polygon: [410, 712, 434, 712, 444, 692, 480, 692, 492, 712, 550, 712, 550, 816, 410, 816],
        depthLine: [[410, 780], [550, 780]],
      },
      {
        cutout: true,
        polygon: [562, 720, 582, 720, 586, 715, 606, 715, 610, 720, 626, 720, 626, 816, 562, 816],
        depthLine: [[562, 780], [626, 780]],
      },
      {
        cutout: true,
        polygon: [661, 755, 752, 755, 752, 826, 661, 826],
        depthLine: [[661, 805], [752, 805]],
      },
      {
        cutout: true,
        polygon: [948, 612, 954, 602, 972, 602, 978, 612, 978, 626, 1184, 626, 1188, 616, 1208, 616, 1212, 626, 1316, 626, 1352, 656, 1352, 690, 948, 690],
        depthLine: [[948, 652], [1352, 652]],
      },
      {
        cutout: true,
        polygon: [1244, 426, 1258, 426, 1260, 478, 1278, 478, 1278, 546, 1244, 546],
        depthLine: [[1244, 542], [1278, 542]],
      },
      {
        cutout: true,
        polygon: [1278, 396, 1396, 396, 1396, 570, 1278, 570],
        depthLine: [[1278, 565], [1396, 565]],
      },
      {
        cutout: true,
        polygon: [1336, 546, 1362, 520, 1392, 526, 1412, 558, 1404, 628, 1344, 628, 1332, 574],
        depthLine: [[1332, 622], [1412, 622]],
      },
    ],
    exits: [
      { id: "stairs", labelKey: "homeExitBedroomToHall", arrow: [49, 11, 1.5], x: 1000, y: 600, target: "hall", spawn: { x: 1060, y: 525, dir: "down" } },
    ],
  },
  bathroom: {
    nameKey: "bathName", imageKey: "bathroom", start: {x: 475, y: 538, dir: "right"},
    exits: [
      {id: "bathHall", labelKey: "homeExitKitchenToHall", arrow: [14, 0, 3], x: 413, y: 533, target: "hall", spawn: {x: 1455, y: 626, dir: "left"}},
      {id: "privy", labelKey: "bathPrivy", arrow: [0, 0, 0], x: 499, y: 426, target: "privy", spawn: {x: 836, y: 585, dir: "up"}},
    ],
  },
  privy: {
    nameKey: "privyName", imageKey: "privy", start: {x: 836, y: 585, dir: "up"},
    exits: [{id: "backBath", labelKey: "bathBack", arrow: [0, 12, 2], x: 836, y: 605, target: "bathroom", spawn: {x: 511, y: 472, dir: "down"}}],
  },
  hall: {
    nameKey: "homeHall",
    imageKey: "hall",
    walkMask: "hall",
    start: { x: 1060, y: 525, dir: "down" },
    overlays: [
      {
        imageKey: "hallArmchair",
        solid: HALL_ARMCHAIR,
        bounds: { x1: 600, y1: 300, x2: 724, y2: 452 },
        depthLine: [[600, 438], [724, 438]],
      },
      {
        cutout: true,
        solid: HALL_SOFA,
        polygon: [296, 366, 308, 348, 336, 348, 346, 366, 396, 366, 396, 442, 290, 442],
        depthLine: [[290, 425], [396, 425]],
      },
      {
        cutout: true,
        solid: HALL_SOFA,
        polygon: [282, 442, 396, 442, 396, 536, 276, 536],
        depthLine: [[276, 528], [396, 528]],
      },
      {
        cutout: true,
        solid: HALL_SOFA,
        polygon: [274, 536, 396, 536, 396, 610, 372, 610, 366, 638, 306, 638, 300, 616, 274, 616],
        depthLine: [[274, 614], [306, 638], [366, 638], [396, 614]],
      },
      {
        cutout: true,
        solid: HALL_TABLE,
        polygon: [
          468, 439, 497, 439, 500, 431, 510, 431,
          513, 421, 519, 421, 522, 431, 532, 431,
          535, 439, 582, 439, 582, 556, 468, 556,
        ],
        depthLine: [[468, 550], [582, 550]],
      },
      {
        cutout: true,
        playerSilhouetteAlpha: 0.32,
        polygon: [
          140, 728, 192, 728, 196, 738, 408, 738,
          410, 676, 420, 668, 446, 668, 456, 676, 456, 688,
          660, 688, 660, 676, 670, 668, 696, 668, 706, 676, 706, 688,
          742, 688, 764, 688, 776, 680, 802, 672, 836, 672, 862, 680, 874, 688, 896, 688,
          936, 688, 936, 676, 946, 668, 972, 668, 982, 676, 982, 688,
          1224, 688, 1224, 676, 1234, 668, 1260, 668, 1270, 676, 1270, 738,
          1478, 738, 1482, 728, 1535, 728,
          1535, HOME_MAP_H, 140, HOME_MAP_H,
        ],
        depthLine: [[140, HOME_MAP_H + 1], [1535, HOME_MAP_H + 1]],
      },
    ],
    exits: [
      { id: "upstairs", labelKey: "homeExitHallToBedroom", arrow: [-10, 0, 0], x: 1060, y: 525, target: "bedroom", spawn: { x: 1000, y: 600, dir: "up" } },
      { id: "kitchen", labelKey: "homeExitHallToKitchen", arrow: [0, 6, 0], x: 1390, y: 285, target: "kitchen", spawn: { x: 835, y: 760, dir: "up" } },
      { id: "bathroom", labelKey: "bathEnter", arrow: [0, 0, 1], x: 1510, y: 631, target: "bathroom" },
      { id: "frontDoor", labelKey: "homeExitHallToStreet", arrow: [-14, -85, 2], x: 835, y: 735, target: "street", spawn: STREET_FROM_HOME_SPAWN, requiresDoorStatus: "armed" },
    ],
  },
  kitchen: {
    nameKey: "homeKitchen",
    imageKey: "kitchen",
    walkMask: "kitchen",
    start: { x: 835, y: 760, dir: "up" },
    overlays: [
      // Center table body + lavender bouquet
      {
        cutout: true,
        polygon: [
          720, 446, 902, 446, 908, 434, 922, 430, 938, 434, 944, 446,
          974, 446, 974, 660, 720, 660,
        ],
        depthLine: [[720, 652], [974, 652]],
      },
      // Left upper chair (sorted at its own Y so it never cuts Miriel's head when standing by the lower chair)
      {
        cutout: true,
        polygon: [658, 478, 672, 478, 676, 500, 720, 500, 720, 552, 658, 552],
        depthLine: [[658, 548], [720, 548]],
      },
      // Left lower chair
      {
        cutout: true,
        polygon: [658, 552, 720, 552, 720, 648, 658, 648],
        depthLine: [[658, 644], [720, 644]],
      },
      // Right bench upper half
      {
        cutout: true,
        polygon: [974, 488, 1034, 488, 1034, 560, 974, 560],
        depthLine: [[974, 556], [1034, 556]],
      },
      // Right bench lower half
      {
        cutout: true,
        polygon: [974, 560, 1034, 560, 1034, 648, 974, 648],
        depthLine: [[974, 644], [1034, 644]],
      },
      {
        cutout: true,
        playerSilhouetteAlpha: 0.32,
        polygon: [
          220, 760, 254, 760, 258, 766, 428, 766,
          428, 718, 436, 708, 462, 708, 470, 718, 470, 728,
          696, 728, 696, 712, 704, 702, 732, 702, 740, 712,
          740, HOME_MAP_H, 220, HOME_MAP_H,
        ],
        depthLine: [[220, HOME_MAP_H + 1], [740, HOME_MAP_H + 1]],
      },
      {
        cutout: true,
        playerSilhouetteAlpha: 0.32,
        polygon: [
          928, HOME_MAP_H, 928, 712, 936, 702, 964, 702, 972, 712, 972, 728,
          1184, 728, 1184, 718, 1192, 708, 1220, 708, 1228, 718, 1228, 766,
          1400, 766, 1404, 760, 1440, 760, 1440, HOME_MAP_H,
        ],
        depthLine: [[928, HOME_MAP_H + 1], [1440, HOME_MAP_H + 1]],
      },
    ],
    exits: [
      { id: "garden", labelKey: "homeExitKitchenToGarden", arrow: [-44, 9, 0], x: 390, y: 370, target: "garden", spawn: { x: 320, y: 650, dir: "right" } },
      { id: "hall", labelKey: "homeExitKitchenToHall", arrow: [0, 0, 2], x: 835, y: 760, target: "hall", spawn: { x: 1390, y: 360, dir: "down" } },
    ],
  },
  garden: {
    nameKey: "homeGarden",
    imageKey: "garden",
    walkMask: "garden",
    start: { x: 320, y: 650, dir: "right" },
    overlays: [
      { imageKey: "gardenForegroundTrees", depthY: HOME_MAP_H + 1, playerSilhouetteAlpha: 0.34 },
    ],
    exits: [
      { id: "kitchen", labelKey: "homeExitGardenToKitchen", arrow: [-5, 20, 3], x: 320, y: 650, target: "kitchen", spawn: { x: 390, y: 410, dir: "down" } },
    ],
  },
  street: {
    nameKey: "homeStreet",
    imageKey: "street",
    walkMask: "street",
    start: STREET_FROM_HOME_SPAWN,
    overlays: [
      { animationKey: "streetFountain", depthY: 746 },
      {
        // Near stair parapet and the curved rail in front of the bridge deck.
        cutout: true,
        polygon: [1221, 917, 1248, 897, 1281, 866, 1299, 840, 1296, 825, 1310, 815, 1311, 802, 1317, 788, 1325, 804, 1324, 815, 1338, 821, 1338, 813, 1348, 806, 1349, 816, 1372, 818, 1402, 825, 1434, 838, 1460, 858, 1485, 881, 1494, 886, 1495, 869, 1501, 864, 1508, 881, 1507, 889, 1515, 893, 1515, 940,
          // Leave the moving water visible in the opening under the arch.
          1466, 940, 1440, 889, 1410, 866, 1376, 858, 1351, 864, 1351, 900, 1260, 940, 1222, 940],
        depthLine: [[1221,940],[1317,883],[1340,859],[1410,866],[1498,940]],
      },
      { imageKey: "streetForeground", depthY: HOME_MAP_H + 2 },
    ],
    exits: [
      { id: "forest1", labelKey: "homeExitStreetToForest1", arrow: [-10, -8, 0.5], ...STREET_FOREST_ENTRANCE, target: "forest1", spawn: { x: 80, y: 450, dir: "right" } },
      { id: "hallFreeRoam", labelKey: "homeExitStreetToHall", arrow: [0, 23, 0], ...STREET_HOME_ENTRANCE, target: "hall", spawn: { x: 835, y: 650, dir: "up" }, requiresFreeRoam: true },
    ],
  },
  forest1: {
    nameKey: "homeForest1",
    imageKey: "forest1",
    walkMask: "forest1",
    start: { x: 80, y: 450, dir: "right" },
    exits: [
      { id: "forest2", labelKey: "homeExitForest1ToForest2", arrow: [4, -19, 0.5], x: 1595, y: 170, target: "forest2", spawn: { x: 120, y: 250, dir: "right" } },
      { id: "streetFreeRoam", labelKey: "homeExitForest1ToStreet", arrow: [8, -14, 3], x: 80, y: 450, target: "street", spawn: STREET_FROM_POND_SPAWN, requiresFreeRoam: true },
    ],
  },
  forest2: {
    nameKey: "homeForest2",
    imageKey: "forest2",
    walkMask: "forest2",
    start: { x: 120, y: 250, dir: "right" },
    exits: [
      { id: "combat", labelKey: "homeExitForest2ToCombat", arrow: [0, 0, 2], x: 1040, y: 900, targetScreen: "combat", requiresForestZombieDefeated: true },
    ],
  },
  daskwood: {
    nameKey: "homeDaskwood",
    imageKey: "daskwood",
    walkMask: "daskwood",
    start: { x: 200, y: 800, dir: "right" },
    exits: [
      { id: "clearing", labelKey: "homeExitDaskwoodToClearing", arrow: [45, 37, 2.5], x: 200, y: 800, targetScreen: "clearing", requiresMagicFlaskComplete: true },
      { id: "village", labelKey: "homeExitDaskwoodToVillage", arrow: [-28, -22, 0], x: 1370, y: 210, targetScreen: "daskwoodVillage", requiresMagicFlaskStarted: true },
    ],
  },
  daskwoodHouse: {
    nameKey: "homeDaskwoodHouse",
    imageKey: "daskwoodHouse",
    walkMask: "daskwoodHouse",
    start: DASKWOOD_HOUSE_SPAWN,
    exits: [
      { id: "village", labelKey: "homeExitHouseToVillage", arrow: [0, 0, 2], x: 835, y: 820, targetScreen: "daskwoodVillage", spawn: DASKWOOD_HOUSE_VILLAGE_RETURN_SPAWN },
    ],
  },
};

const katarinaHome = {
  x: 1080,
  y: 570,
  dir: "right",
  facing: 1,
  moveClock: 0,
  walkCycle: [0, 1, 2, 3, 4, 5],
  walkFps: 8,
  idleFrame: 0,
  isMoving: false,
  wait: 0.8,
  routeIndex: 0,
  route: [
    { x: 1120, y: 410, wait: 1.0, label: "upper counter" },
    { x: 930, y: 410, wait: 1.0, label: "cauldron" },
    { x: 760, y: 410, wait: 0.8, label: "hearth" },
    { x: 930, y: 410, wait: 0.7, label: "cauldron" },
    { x: 1120, y: 410, wait: 1.0, label: "upper counter" },
    { x: 1160, y: 560, wait: 0.9, label: "right kitchen side" },
    { x: 1080, y: 570, wait: 0.8, label: "right kitchen side" },
  ],
};

// After the ending Lotanari lives at home and strolls around the garden.
const LOTANARI_HOME_SPEED = 66;
const LOTANARI_HOME_NOTICE_RADIUS = 78;
// The north bench has room for two: Lotanari on the left, Miriel moves over to the right.
const LOTANARI_BENCH_SEAT = { x: 875, y: 173 };
const LOTANARI_BENCH_MIRIEL_SEAT = { x: 926, y: 161 };
const LOTANARI_BENCH_MIRIEL_STAND = { x: 900, y: 214 };
const LOTANARI_BENCH_LOOP = 22;
const LOTANARI_BENCH_LOOPS = 2;
// Seconds Miriel has to spend with each scene for its achievement.
const BENCH_TOGETHER_TIME = 12;
const VOLLEY_WATCH_TIME = 25;
const DICE_WATCH_TIME = 45;
// Dagger tosses inside one loop: start, flight time, height in pixels, full turns.
const LOTANARI_DAGGER_TOSSES = [
  { at: 3, time: 0.62, height: 30, turns: 1 },
  { at: 4.2, time: 0.62, height: 30, turns: 1 },
  { at: 5.5, time: 1.05, height: 78, turns: 3 },
  { at: 16.6, time: 0.62, height: 30, turns: 1 },
  { at: 18, time: 1.05, height: 78, turns: 3 },
];
const LOTANARI_DAGGER_INSPECT = { from: 10.4, to: 14.6 };
const LOTANARI_BENCH_BLINKS = [1.5, 8.4, 8.75, 15.6, 20.6];
const lotanariHome = {
  x: 1060,
  y: 395,
  dir: "up",
  facing: 1,
  moveClock: 0,
  walkFps: 9,
  idleFrame: 0,
  isMoving: false,
  wait: 3,
  routeIndex: 1,
  onBench: false,
  benchClock: 0,
  route: [
    { x: 1060, y: 395, wait: 4.5, look: "up" },
    { x: 860, y: 505, wait: 0 },
    { x: 1110, y: 665, wait: 3, look: "down" },
    { x: 860, y: 505, wait: 0 },
    { x: 660, y: 590, wait: 0 },
    { x: 500, y: 655, wait: 2.6, look: "down" },
    { x: 660, y: 590, wait: 0 },
    { x: 700, y: 400, wait: 3.2, look: "left" },
    { x: 775, y: 265, wait: 0 },
    { ...window.gardenVolley.SPOT, wait: 0.8, volley: true },
    { x: 873, y: 206, wait: 0, bench: true },
    { x: 850, y: 380, wait: 0 },
  ],
};

const grimgoldHome = {
  x: homeQuestPoints.grimgold.startX,
  y: homeQuestPoints.grimgold.startY,
  dir: "up",
  facing: 1,
  isMoving: false,
  idleFrame: 0,
  walkFps: 7,
  moveClock: 0,
  wait: 1,
};

const oldTownsmanHome = {
  x: 900,
  y: 780,
  dir: "up",
  facing: 1,
  moveClock: 0,
  idleFrame: 0,
  isMoving: false,
  walkFps: 7,
  wait: 0.8,
  path: [],
  pathIndex: 0,
  roamTarget: null,
  stuckClock: 0,
};

const forestZombieHome = {
  walkDistance: 0,
  x: homeQuestPoints.forestZombie.startX,
  y: homeQuestPoints.forestZombie.startY,
  dir: "down",
  facing: 1,
  moveClock: 0,
  wait: 0,
  routeIndex: 0,
  hitClock: 0,
  kind: "normal",
  state: "walk",
  stateTime: 0,
  pulse: 0,
  blockFlash: 0,
};

const strangePeasantHome = {
  x: homeQuestPoints.strangePeasant.startX,
  y: homeQuestPoints.strangePeasant.startY,
  dir: "right",
  facing: -1,
  moveClock: 0,
  walkFps: 6,
  isMoving: false,
  wait: 0.8,
  routeIndex: 1,
};

const zombieGrannyHome = {
  x: homeQuestPoints.zombieGranny.startX,
  y: homeQuestPoints.zombieGranny.startY,
  dir: "right",
  facing: -1,
  moveClock: 0,
  wait: 1.1,
  routeIndex: 1,
};

const TOREN_POND = {
  name: "Toren",
  x: 690,
  y: 590,
  interactX: 760,
  interactY: 570,
  radius: 96,
  drawSize: 66,
};
const STREET_GUARD_POST = { x: 455, y: 470 };
const STREET_GUARD_PATROL_ROUTE = [
  { x: 455, y: 470, wait: 3.0, lookDir: "down", lookFacing: 1 },
  { x: 640, y: 315, wait: 2.6, lookDir: "down", lookFacing: 1 },
  { x: 355, y: 545, wait: 2.8, lookDir: "right", lookFacing: 1 },
  { x: 580, y: 690, wait: 3.0, lookDir: "up", lookFacing: 1 },
];
const streetGuardHome = {
  x: STREET_GUARD_POST.x,
  y: STREET_GUARD_POST.y,
  dir: "down",
  facing: 1,
  moveClock: 0,
  idleFrame: 0,
  isMoving: false,
  walkFps: 6.5,
  walkCycle: [0, 1, 2, 3, 4, 5], // Keep the original stride duration for eight-frame side walks.
  wait: 1.8,
  routeIndex: 0,
  path: [],
  pathIndex: 0,
  stuckClock: 0,
};
const STREET_GUARD_GREETING_RADIUS = 145;
const STREET_GUARD_GREETING_LEAVE_RADIUS = 210;
const STREET_GUARD_GREETING_COOLDOWN = 120;
const STREET_GUARD_GREETING_DURATION = 4.5;
const streetGuardGreeting = { cooldown: 0, visibleTime: 0, armed: true, lineIndex: -1 };

const daskwoodHouseMice = window.createAmbientMouseGroup({
  id: "granny-house",
  count: 2,
  seed: developerScene === "houseMice" ? 2 : (Date.now() ^ 0x4d495345) >>> 0,
  bounds: { x1: 170, y1: 170, x2: 1500, y2: 850 },
});
const daskwoodBarnMice = window.createAmbientMouseGroup({
  id: "barn",
  count: 3,
  seed: developerScene === "barnMice" ? 6 : (Date.now() ^ 0x4241524e) >>> 0,
  bounds: { x1: 190, y1: 175, x2: 1490, y2: 845 },
});
const gardenButterflies = window.createGardenButterflies({
  count: 6,
  seed: (Date.now() ^ 0x42555454) >>> 0,
});
const streetBirds = window.createStreetBirds({
  seed: (Date.now() ^ 0x53545242) >>> 0,
});
// Row order in street-birds-v2: sparrow, white dove, swallow.
const birdCalls = [
  { gain: 0.27, clips: [new Audio("./assets/audio/street-birds/sparrow0.ogg"), new Audio("./assets/audio/street-birds/sparrow1.ogg")] },
  { gain: 0.43, clips: [new Audio("./assets/audio/street-birds/dove0.ogg"), new Audio("./assets/audio/street-birds/dove1.ogg")] },
  { gain: 0.22, clips: [new Audio("./assets/audio/street-birds/swallow0.ogg")] },
];
let streetBirdVoice = null;
let nextPreviewBird = 0;
const gardenFlakySwimmer = window.createGardenFlakySwimmer();
const volleyHits = [
  new Audio("./assets/audio/flaky-volley/palm.ogg"),
  new Audio("./assets/audio/flaky-volley/bump.ogg"),
];
const volleyFlakyHit = new Audio("./assets/audio/flaky-volley/flaky.ogg");
const volleySplashes = [
  new Audio("./assets/audio/flaky-volley/splash-1.ogg"),
  new Audio("./assets/audio/flaky-volley/splash-2.ogg"),
];

function gardenVolleyGain(x, y) {
  const fade = distanceFade(Math.hypot(player.x - x, player.y - y), 180, 605);
  return fade * fade * (3 - 2 * fade);
}
let gardenSplashIndex = 0;
const gardenVolley = window.gardenVolley.create({
  onHit: (contact, x, y) => {
    const gain = gardenVolleyGain(x, y);
    if (!gain || !state.sfxVolume) return;
    if (contact === "flaky" || contact === "return") {
      playSfx(volleyFlakyHit, gain * (contact === "return" ? 0.46 : 0.66));
    } else {
      playSfx(volleyHits[contact === "bump" ? 1 : 0], gain * 0.84);
    }
  },
  onSplash: (x, y) => {
    gardenFlakySwimmer.splash(x, y, 1);
    const gain = gardenVolleyGain(x, y);
    if (gain && state.sfxVolume) playSfx(volleySplashes[gardenSplashIndex++ % volleySplashes.length], gain * 0.94);
  },
  onRipple: (x, y) => gardenFlakySwimmer.splash(x, y, 0.4),
});
const homeSunlight = typeof window.createHomeSunlight === "function" ? window.createHomeSunlight() : null;

const player = {
  x: 760,
  y: 520,
  dir: "down",
  facing: 1,
  moveClock: 0,
  walkCycle: [0, 1, 2, 3, 4, 5],
  walkFps: 8,
  idleFrame: 0,
  idleClock: 0,
  idleDelay: 2,
  idleCycle: [0, 1, 2, 3, 4, 5, 0, 0, 0, 0, 0, 0],
  idleFps: 3,
  shootClock: 0,
  shootDuration: 0.32,
  shootFromCharge: false,
  attackVoiceShotCount: 0,
  nextAttackVoiceShot: 7 + Math.floor(Math.random() * 4),
  hurtClock: 0,
  hurtEffectTime: 0,
  hurtEffectKind: "physical",
  hp: PLAYER_MAX_HP,
  lastAimX: 1,
  lastAimY: 0,
  shotAimX: 1,
  shotAimY: 0,
  aimTargetX: null,
  aimTargetY: null,
  powerShotCooldown: 0,
  powerShotCastTime: 0,
  powerShotAimX: 1,
  powerShotAimY: 0,
  fireArrowSkillCooldown: 0,
  lightArrowSkillCooldown: 0,
  magicFlaskCooldown: 0,
  healFlash: 0,
  frostSlowTime: 0,
  webRootTime: 0,
  fireArrows: 0,
  fireArrowParts: {
    oil: false,
    resin: false,
    spark: false,
  },
};
const playerDeath = {
  active: false,
  timer: 0,
  menuVisible: false,
  menuIndex: 0,
};
const playerDeathMenuItems = ["playerDeathRetry", "playerDeathTitleMenu"];

const camera = { x: 0, y: 0 };
const arrows = [];
const skeletonArrows = [];
const spiritOrbs = [];
const spiritEchoPools = [];
const frostBolts = [];
const webTraps = [];
const headmanKnives = [];
const headmanAoes = [];
const headmanCrystals = [];
const necromancerAnchors = [];
const necromancerSoulSpearLines = [];
const necromancerGraveHands = [];
const necromancerDeathWaves = [];
const necromancerSoulBursts = [];
const necromancerSoulFragments = [];
const necromancerGraveTrapOrbs = [];
const firePartDrops = [];
let nextZombieId = 1;
let zombies = createZombies();
const spawnHoles = [];

const levelState = {
  trapTriggered: false,
  trapApproachPending: false,
  treeSpawned: false,
  treeHp: 3,
  treeBurnLeft: 0,
  phase: 0,
  waveSpawningActive: false,
  bossSpawned: false,
  bossDefeated: false,
  exitUnlocked: false,
};

const AUDIO_SETTINGS_STORAGE_KEY = "mirielAudioSettingsV1";
loadAudioSettings();
const LANGUAGE_STORAGE_KEY = "mirielLanguageV1";
loadLanguage();
const activeSfx = new Map();
let audioSliderDrag = null;
const titleMusic = new Audio("./assets/audio/main-menu.mp3");
titleMusic.loop = true;
titleMusic.volume = state.musicVolume;

const levelMusic = new Audio("./assets/audio/forest-ambush.mp3");
levelMusic.loop = true;
levelMusic.volume = state.musicVolume * FOREST_BATTLE_MUSIC_VOLUME;
const forestMusic = new Audio("./assets/audio/twilight-pixel-grove.mp3");
const outskirtsMusic = new Audio("./assets/audio/at-the-old-gate.ogg");
const villageMusic = new Audio("./assets/audio/empty-windows.ogg");
const explorationTracks = [forestMusic, outskirtsMusic, villageMusic];
for (const track of explorationTracks) {
  track.loop = true;
  track.volume = state.musicVolume;
}
let daskwoodMusic = forestMusic;
let outgoingExplorationMusic = null;
let explorationFade = 1;
const cryptMusic = new Audio("./assets/audio/where-the-pillars-sleep.mp3");
cryptMusic.preload = "auto";
cryptMusic.loop = true;
cryptMusic.volume = state.musicVolume;
const castleMusic = new Audio("./assets/audio/beneath-the-granite-arch.mp3");
castleMusic.preload = "auto";
castleMusic.loop = true;
castleMusic.volume = state.musicVolume;
// The music sinks after the knights fall, so the wind and the chains can be heard.
const BARRACKS_CALM_MUSIC = 0.12;
const BARRACKS_CALM_FADE = 5;
let barracksMusicGain = 1;
const finalBossMusic = new Audio("./assets/audio/crown-of-obsidian.mp3");
finalBossMusic.preload = "auto";
finalBossMusic.loop = true;
finalBossMusic.volume = state.musicVolume;
const creditsMusic = new Audio("./assets/audio/homeward.mp3");
creditsMusic.preload = "auto";
creditsMusic.volume = state.musicVolume;
const homeMusicTracks = [
  new Audio("./assets/audio/home-music-01.mp3"),
  new Audio("./assets/audio/home-music-02.mp3"),
];
let homeMusicIndex = 0;
let homeMusicNeedsGesture = false;
for (const track of homeMusicTracks) {
  track.preload = "auto";
  track.volume = state.musicVolume * 0.34;
  track.addEventListener("ended", playNextHomeMusicTrack);
}

const guardGreetingSound = new Audio("./assets/audio/guard-greeting-en.mp3");
guardGreetingSound.preload = "auto";
const morningVoice = new Audio();
const brazierThoughtSrc = "./assets/audio/crypt-en/strange-place.mp3";
let brazierThoughtTime = 0;
morningVoice.preload = "none";
const introVoiceSound = new Audio("./assets/audio/intro-annuminas-en.ogg");
introVoiceSound.preload = "auto";
introVoiceSound.volume = state.sfxVolume;
introVoiceSound.addEventListener("ended", () => {
  state.storyVoiceEnded = true;
});
introVoiceSound.addEventListener("error", () => {
  state.storyVoiceEnded = true;
  state.storyVoiceFailed = true;
});

const bowShotSound = new Audio("./assets/audio/bow-shot.mp3");
const footstepBanks = Object.fromEntries(Object.entries({
  wood: 0.26, rug: 0.23, stone: 0.26, grass: 0.36,
}).map(([surface, gain]) => [surface, {
  gain,
  clips: Array.from({ length: 4 }, (_, i) => new Audio(`./assets/audio/footsteps/${surface}${i}.ogg`)),
}]));
bowShotSound.preload = "auto";
const diceThrowSounds = [1, 2, 3].map((index) => new Audio(`./assets/audio/dice/kenney-dice-throw-${index}.ogg`));
for (const sound of diceThrowSounds) sound.preload = "auto";
const mirielAttackVoiceSounds = [
  new Audio("./assets/audio/miriel/attack1.ogg"),
  new Audio("./assets/audio/miriel/attack2.ogg"),
  new Audio("./assets/audio/miriel/attack3.ogg"),
];
const mirielFireVoiceSound = new Audio("./assets/audio/miriel/burn.ogg");
const mirielHealVoiceSounds = [1, 2, 3].map((index) => new Audio(`./assets/audio/miriel/healed${index}.ogg`));
const mirielDamageVoiceSounds = [1, 2, 3].map((index) => new Audio(`./assets/audio/miriel/damaged${index}.ogg`));
for (const sound of [
  ...mirielAttackVoiceSounds,
  mirielFireVoiceSound,
  ...mirielHealVoiceSounds,
  ...mirielDamageVoiceSounds,
]) sound.preload = "none";
const doorKnockSound = new Audio("./assets/audio/door-knock.mp3");
doorKnockSound.preload = "auto";
doorKnockSound.loop = true;
doorKnockSound.volume = state.sfxVolume * DOOR_KNOCK_VOLUME;
// Each short clip contains the latch releasing and the wood settling behind the visitor.
const homeDoors = [
  { from: "hall", to: "bathroom", clip: new Audio("./assets/audio/doors/bathroom.ogg") },
  { from: "bathroom", to: "privy", clip: new Audio("./assets/audio/doors/privy.ogg") },
  { from: "kitchen", to: "garden", clip: new Audio("./assets/audio/doors/garden.ogg") },
  { from: "hall", to: "street", clip: new Audio("./assets/audio/doors/front.ogg") },
];
let lastDoorSound = null;
const lockedGateSound = new Audio("./assets/audio/doors/iron-gate.mp3");
const altarOpeningSound = new Audio("./assets/audio/doors/stone-passage.mp3");
altarOpeningSound.preload = "auto";
const castleDoorsSound = new Audio("./assets/audio/doors/castle-doors.ogg");
const cryptChestSound = new Audio("./assets/audio/doors/crypt-chest.ogg");
cryptChestSound.preload = "auto";
let cryptChestTime = null;
castleDoorsSound.preload = "auto";
let gateRattle = null;
// Small Group Laughter by mrmunk, CC0, trimmed and faded.
// https://freesound.org/people/mrmunk/sounds/337795/
const gardenLaughter = new Audio("./assets/audio/garden-laughter.mp3");
const flowingWaterTrack = "./assets/audio/garden-pool.mp3";
const flakyPoolSound = new Audio(flowingWaterTrack);
flakyPoolSound.preload = "auto";
flakyPoolSound.loop = true;
flakyPoolSound.volume = 0;
const flakyTalkSound = new Audio("./assets/audio/flaky-talk.mp3");
flakyTalkSound.preload = "auto";
// World coordinates of the flame in hallFire.js and kitchenCauldron.js.
const homeHearths = {
  hall: { x: 436, y: 268, volume: 0.88 },
  kitchen: { x: 648, y: 349, volume: 0.72 },
};
const fireplaceSound = new Audio("./assets/audio/fireplace.mp3");
fireplaceSound.preload = "auto";
fireplaceSound.loop = true;
fireplaceSound.volume = 0;
const streetFountainSound = new Audio(flowingWaterTrack);
const streetRiverSound = new Audio("./assets/audio/ambience/street-river.mp3");
streetRiverSound.loop = true;
streetRiverSound.volume = 0;
streetFountainSound.preload = "auto";
streetFountainSound.loop = true;
streetFountainSound.volume = 0;
const woodlandSound = new Audio("./assets/audio/ambience/woodland.ogg");
const gardenBirdSound = new Audio("./assets/audio/ambience/garden.ogg");
for (const sound of [woodlandSound, gardenBirdSound]) {
  sound.loop = true;
  sound.volume = 0;
}
const owlCalls = [
  new Audio("./assets/audio/ambience/owl-1.ogg"),
  new Audio("./assets/audio/ambience/owl-2.ogg"),
];
const nightBird = { delay: null, next: 0, voice: null };
const houseCreaks = {
  shutter: new Audio("./assets/audio/ambience/creak-shutter.mp3"),
  board: new Audio("./assets/audio/ambience/creak-board.mp3"),
  beam: new Audio("./assets/audio/ambience/creak-beam.mp3"),
};
const creakRooms = {
  outskirts: { sounds: ["shutter", "beam"], gain: 0.39 },
  village: { sounds: ["shutter", "beam", "board"], gain: 0.52 },
  cottage: { sounds: ["board", "shutter"], gain: 0.68 },
  barn: { sounds: ["beam", "board"], gain: 0.68 },
  council: { sounds: ["board", "beam"], gain: 0.61 },
};
const houseCreak = { room: null, delay: 0, last: null, voice: null };
const villageCicadas = new Audio("./assets/audio/ambience/village-cicadas.mp3");
villageCicadas.loop = true;
villageCicadas.volume = 0;
const metalBlockSound = new Audio("./assets/audio/arrow-metal-block.mp3");
metalBlockSound.preload = "auto";
const guardianAudioDir = "./assets/audio/spirit-guardian";
// Thirty clips at once would hold up the music on the title screen and in the credits,
// so they load on the way to the hall (loadGuardianClips).
const guardianClips = new Set();
let guardianClipsLoaded = false;
function loadGuardianClips() {
  if (guardianClipsLoaded) return;
  guardianClipsLoaded = true;
  for (const clip of guardianClips) {
    clip.preload = "auto";
    clip.load();
  }
}
function guardianClip(name) {
  const clip = new Audio();
  clip.preload = "none";
  clip.src = `${guardianAudioDir}/${name}.ogg`;
  guardianClips.add(clip);
  return clip;
}
const guardianSounds = Object.fromEntries([
  "orb-charge", "orb-release", "veil-tear", "veil-close", "death", "soul-lunge", "soul-rage",
].map(name => [name, guardianClip(name)]));
const impactBanks = {
  ward: createImpactBank("ward-", 4, guardianAudioDir, 1),
  veil: createImpactBank("veil-", 3, guardianAudioDir, 1),
  guardianHit: createImpactBank("hit-", 4, guardianAudioDir, 1),
  soulHurt: createImpactBank("soul-hurt-", 2, guardianAudioDir, 1),
  soulGone: createImpactBank("soul-gone-", 2, guardianAudioDir, 1),
  bone: createImpactBank("bone", 4),
  shield: createImpactBank("shield", 4),
  armor: createImpactBank("armor", 3),
};
impactBanks.shield.clips.push(metalBlockSound);
const fireArrowFlightSound = new Audio("./assets/audio/fire-arrow-flight.mp3");
fireArrowFlightSound.preload = "auto";
const bossSummonGrowlSound = new Audio("./assets/audio/boss-summon-growl.mp3");
bossSummonGrowlSound.preload = "auto";
// The guardian has a separate set of wordless recordings from the CC0 boss voices.
const bossVoiceBanks = {
  spiritGuardian: {
    action: ["voice-action-1", "voice-action-2", "voice-action-3"],
    hurt: ["voice-hurt-1", "voice-hurt-2", "voice-hurt-3"],
    phase: ["voice-phase"], death: ["voice-death"],
  },
  mainNecromancer: { action: ["G05"], hurt: ["G01", "G05"], ritual: ["G01"], phase: ["G02", "G04"], death: ["G03"] },
  boss: { action: ["M01", "M06", "M08", "M10"], hurt: ["M02", "M03", "M04", "M05", "M07", "M09"], phase: ["M06", "M08"], death: ["M06", "M10"] },
  headmanBoss: { action: ["R01", "R02", "R04", "R05", "R12"], hurt: ["R03", "R14", "R15"], phase: ["R05", "R12"], death: ["R14", "R15"] },
  deathKnight: { action: ["R06", "R09", "R10", "R13", "R16"], hurt: ["R09", "R13", "R16"], phase: ["R07", "R08"], death: ["R07", "R08", "R11"] },
};
const bossVoiceSounds = Object.fromEntries([...new Set(Object.values(bossVoiceBanks).flatMap(bank => Object.values(bank).flat()))].map(id => {
  const sound = id.startsWith("voice-") ? guardianClip(id)
    : new Audio(`./assets/audio/boss-voices/${id}.ogg`);
  if (!guardianClips.has(sound)) sound.preload = "auto";
  return [id, sound];
}));
const zombieHitSounds = [
  new Audio("./assets/audio/zombie-hit-1.mp3"),
  new Audio("./assets/audio/zombie-hit-2.mp3"),
];
for (const sound of zombieHitSounds) sound.preload = "auto";
const pitchforkActionSounds = [
  new Audio("./assets/audio/pitchfork/VOXEfrt_ActionGrunt_HoveAud_SwordCombat_29.ogg"),
  new Audio("./assets/audio/pitchfork/VOXEfrt_ActionGrunt_HoveAud_SwordCombat_07.ogg"),
  new Audio("./assets/audio/pitchfork/VOXEfrt_ActionGrunt_HoveAud_SwordCombat_23.ogg"),
];
const pitchforkHurtSounds = [
  new Audio("./assets/audio/pitchfork/VOXScrm_DamageGrunt_HoveAudio_SwordCombat_01.ogg"),
  new Audio("./assets/audio/pitchfork/VOXScrm_DamageGrunt_HoveAudio_SwordCombat_22.ogg"),
  new Audio("./assets/audio/pitchfork/VOXScrm_DamageGrunt_HoveAudio_SwordCombat_13.ogg"),
];
const pitchforkWoodSwingSounds = [
  new Audio("./assets/audio/pitchfork/WEAPSwrd_WoodwWhoosh_HoveAud_SwordCombat_03.ogg"),
  new Audio("./assets/audio/pitchfork/WEAPSwrd_WoodwWhoosh_HoveAud_SwordCombat_06.ogg"),
];
const pitchforkMetalImpactSounds = [
  new Audio("./assets/audio/pitchfork/WEAPSwrd_BaseMetal_HoveAud_SwordCombat_03.ogg"),
  new Audio("./assets/audio/pitchfork/WEAPSwrd_BaseMetal_HoveAud_SwordCombat_06.ogg"),
];
const headmanActionSounds = [
  new Audio("./assets/audio/headman/VOXEfrt_ActionGrunt_HoveAud_SwordCombat_54.ogg"),
  new Audio("./assets/audio/headman/VOXEfrt_ActionGrunt_HoveAud_SwordCombat_01.ogg"),
];
const headmanHurtSounds = [
  new Audio("./assets/audio/headman/VOXScrm_DamageGrunt_HoveAudio_SwordCombat_27.ogg"),
  new Audio("./assets/audio/headman/VOXScrm_DamageGrunt_HoveAudio_SwordCombat_13.ogg"),
];
for (const sound of [
  ...pitchforkActionSounds,
  ...pitchforkHurtSounds,
  ...pitchforkWoodSwingSounds,
  ...pitchforkMetalImpactSounds,
  ...headmanActionSounds,
  ...headmanHurtSounds,
]) sound.preload = "none";
const deathKnightActionSounds = [
  new Audio("./assets/audio/castle/death-knight-action-1.ogg"),
  new Audio("./assets/audio/castle/death-knight-action-2.ogg"),
  new Audio("./assets/audio/castle/death-knight-action-3.ogg"),
];
const castleEnemyHurtSounds = [
  new Audio("./assets/audio/castle/enemy-hurt-1.ogg"),
  new Audio("./assets/audio/castle/enemy-hurt-2.ogg"),
];
const castleEnemyDeathSound = new Audio("./assets/audio/castle/enemy-death.ogg");
const greatswordWhooshSounds = [
  new Audio("./assets/audio/castle/fantasy/heavy-sword-swing-1.ogg"),
  new Audio("./assets/audio/castle/fantasy/heavy-sword-swing-2.ogg"),
  new Audio("./assets/audio/castle/fantasy/heavy-sword-swing-3.ogg"),
];
const greatswordImpactSounds = [
  new Audio("./assets/audio/castle/fantasy/heavy-sword-hit-1.ogg"),
  new Audio("./assets/audio/castle/fantasy/heavy-sword-hit-2.ogg"),
  new Audio("./assets/audio/castle/fantasy/heavy-sword-hit-3.ogg"),
];
const castleMagicRingSounds = [
  new Audio("./assets/audio/castle/magic-ring-1.ogg"),
  new Audio("./assets/audio/castle/magic-ring-2.ogg"),
  new Audio("./assets/audio/castle/magic-ring-3.ogg"),
];
const frostBuildupSound = new Audio("./assets/audio/castle/fantasy/ice-buildup.ogg");
const frostLaunchSounds = [1, 2, 3].map((index) => new Audio(`./assets/audio/castle/fantasy/ice-launch-${index}.ogg`));
const frostImpactSounds = [1, 2, 3].map((index) => new Audio(`./assets/audio/castle/fantasy/ice-impact-${index}.ogg`));
const webCastSound = new Audio("./assets/audio/castle/fantasy/web-cast.ogg");
const webTriggerSound = new Audio("./assets/audio/castle/fantasy/web-trigger.ogg");
const resurrectionChantSound = new Audio("./assets/audio/castle/fantasy/resurrection-chant.ogg");
const magicShieldSounds = [1, 2].map((index) => new Audio(`./assets/audio/castle/fantasy/magic-shield-${index}.ogg`));
for (const sound of [
  ...deathKnightActionSounds,
  ...castleEnemyHurtSounds,
  castleEnemyDeathSound,
  ...greatswordWhooshSounds,
  ...greatswordImpactSounds,
  ...castleMagicRingSounds,
  frostBuildupSound,
  ...frostLaunchSounds,
  ...frostImpactSounds,
  webCastSound,
  webTriggerSound,
  resurrectionChantSound,
  ...magicShieldSounds,
]) sound.preload = "none";

for (const track of [levelMusic, ...explorationTracks, cryptMusic, castleMusic, finalBossMusic, ...homeMusicTracks]) {
  track.preload = "none";
}

const titleArt = new Image();
titleArt.fetchPriority = "high";
titleArt.src = "./assets/ui/title.webp";

const mapImage = new Image();

let miriel = null;
let homeMiriel = null;
let homeKatarina = null;
let homeLotanari = null;
let homeGrimgold = null;
let kitchenDiceFrames = null;
const kitchenDiceTable = window.kitchenDice.create({ onThrow: () => playRandomSfx(diceThrowSounds, 0.3) });
let homePeasant = null;
let homeOldTownsman = null;
let homeStreetGuard = null;
let homeZombieGranny = null;
let grannyWalkFrames = null;
let zombieSprites = null;
let pitchforkZombieSprites = null;
let fatZombieSprites = null;
let bossZombieSprites = null;
let headmanBossSprites = null;
let mainNecromancerSprites = null;
let skeletonShieldSprites = null;
let skeletonArcherSprites = null;
let deathKnightSprites = null;
let arcaneKnightSprites = null;
const locationImages = {
  bathroom: new Image(),
  privy: new Image(),
  story: new Image(),
  bedroomDialog: new Image(),
  bedroom: new Image(),
  hall: new Image(),
  kitchen: new Image(),
  garden: new Image(),
  street: new Image(),
  forest1: new Image(),
  forest2: new Image(),
  daskwood: new Image(),
  daskwoodHouse: new Image(),
  daskwoodVillage: new Image(),
  daskwoodBarn: new Image(),
  daskwoodTownHall: new Image(),
  cryptApproach: new Image(),
  cryptHub: new Image(),
  cryptBrazier: new Image(),
  cryptAmbush: new Image(),
  cryptChestOpen: new Image(),
  cryptAltar: new Image(),
  cryptAltarStairs: new Image(),
  castleThresholdDoor: new Image(),
  lowerCatacomb: new Image(),
  twinBlades: new Image(),
  tunnelBoneGallery: new Image(),
  tunnelFloodedEcho: new Image(),
  tunnelBoundSouls: new Image(),
  castleThreshold: new Image(),
  deadBarracks: new Image(),
  necromancerHall: new Image(),
};
const homeImages = {
  fish: new Image(),
  ambientMouse: new Image(),
  gardenButterflies: new Image(),
  gardenFlakySprites: new Image(),
  gardenFlakySwim: new Image(),
  gardenVolleyBall: new Image(),
  gardenBenchSit: new Image(),
  hallFire: [new Image(), new Image()],
  forestDuck: new Image(),
  forestPondMask: new Image(),
  torenPond: new Image(),
  hallArmchair: new Image(),
  kitchenTable: new Image(),
  streetLanternUpper: new Image(),
  streetLanternLower: new Image(),
  streetBirds: new Image(),
  streetForeground: new Image(),
  streetGuardPost: new Image(),
  bridgeCouple: new Image(),
  gardenPoolWater: [new Image(), new Image(), new Image(), new Image()],
  gardenFlaky: [new Image(), new Image(), new Image(), new Image()],
  gardenForegroundTrees: new Image(),
  daskwoodVillageMist: new Image(),
  daskwoodVillageHouseCenter: new Image(),
  daskwoodVillageHouseLeft: new Image(),
  daskwoodVillageChurch: new Image(),
  daskwoodVillageCart: new Image(),
  daskwoodBarnDoorLower: new Image(),
  daskwoodBarnDoorClosed: new Image(),
  daskwoodTownHallDoorLower: new Image(),
  peasantSkeleton: new Image(),
  magicFlaskBottle: new Image(),
  kitchenWater: new Image(),
};
const diceImages = {
  table: new Image(),
  faces: Array.from({ length: 6 }, () => new Image()),
  roll: Array.from({ length: 8 }, () => new Image()),
};
const homeWalkMasks = window.homeWalkMasks || {};
const hudImages = {
  heartFull: new Image(),
  heartBroken: new Image(),
  noteParchment: new Image(),
  droppedLetter: new Image(),
};
const skillImages = {
  powerShot: new Image(),
  fireArrow: new Image(),
  lightArrow: new Image(),
  magicFlask: new Image(),
};
const arenaImages = {
  fallenTree: new Image(),
  fallenTreeBurned: new Image(),
  oil: new Image(),
  resin: new Image(),
  spark: new Image(),
  fireArrow: new Image(),
  fireArrowIcon: new Image(),
  magicFlaskCap: new Image(),

  bruteChargeLane: new Image(),
  commanderFx: new Image(),
  commanderDust: new Image(),
  headmanAoe: new Image(),
  headmanCrystal: new Image(),
  headmanShield: new Image(),
  necromancerShield: new Image(),
  necromancerSoulSpearSheet: new Image(),
  necromancerSoulVortexSheet: new Image(),
  necromancerSoulFragment: new Image(),
  necromancerDeathWave: new Image(),
  necromancerSafeRunes: new Image(),
  necromancerTrapBorder: new Image(),
  necromancerTrapOrb: new Image(),
  necromancerLifeDrainSheet: new Image(),
  necromancerGraveTrapSheet: new Image(),
  gardenLaughter: new Image(),
  lotanariStomp: new Image(),
  lotanariFreedSheet: new Image(),
  necromancerAnchorBone: new Image(),
  necromancerAnchorBlood: new Image(),
  necromancerAnchorGhost: new Image(),
  wanderingSpirit: new Image(),
  drownedEchoSpirit: new Image(),
  boundSoulSpirit: new Image(),
  spectralGuardian: new Image(),
  spectralGuardianWard: new Image(),
  spectralGuardianBinding: new Image(),
  spectralBoneLance: new Image(),
  spectralDrownedEcho: new Image(),
  spectralBoundSoul: new Image(),
  spectralRuneTrail: new Image(),
  spectralEchoPool: new Image(),
  arcaneFrostBolt: new Image(),
  arcaneWebTrap: new Image(),
  arcaneResurrectionAura: new Image(),
  mirielHitPhysical: new Image(),
  mirielHitSpectral: new Image(),
  mirielHitFrost: new Image(),
  mirielWebRoot: new Image(),
  mirielHealAuraSheet: new Image(),
  mirielPowerShotChargeSheet: new Image(),
  mirielDeathSheet: new Image(),
  brokenBoneDaggers: new Image(),
  necromancerProjection: new Image(),
  lotanariCaptive: new Image(),
  cryptBrazierFlame: [new Image(), new Image(), new Image(), new Image()],
};
const galleryImages = [
  new Image(),
  new Image(),
  new Image(),
  new Image(),
  new Image(),
  new Image(),
  new Image(),
  new Image(),
  new Image(),
  new Image(),
  new Image(),
];
const drawVillageMist = villageV2 && window.createVillageMist?.(homeImages.daskwoodVillageMist, villageV2.width, villageV2.height);
let previousTime = performance.now();
let loadError = "";
const IMAGE_RETRY_DELAYS = [250, 700, 1500, 3000];
let gameAssetsPreloadStarted = false;

function startGameAssetPreload() {
  if (gameAssetsPreloadStarted) return;
  gameAssetsPreloadStarted = true;
  mapImage.src = "./assets/maps/forest-clearing-fresh-concept-v2.webp";
  hudImages.heartFull.src = "./assets/ui/hud/heart-full.webp";
hudImages.heartBroken.src = "./assets/ui/hud/heart-broken.webp";
  hudImages.noteParchment.src = "./assets/ui/note-parchment.webp";
  hudImages.droppedLetter.src = "./assets/ui/dropped-letter.webp";
skillImages.powerShot.src = "./assets/ui/skills/power-shot-skill.webp";
skillImages.fireArrow.src = "./assets/ui/skills/fire-arrow-skill.webp";
skillImages.lightArrow.src = "./assets/ui/skills/light-arrow-skill.webp";
skillImages.magicFlask.src = "./assets/ui/skills/magic-flask-skill.webp";
arenaImages.fallenTree.src = "./assets/arena/fallen-tree.webp";
arenaImages.fallenTreeBurned.src = "./assets/arena/fallen-tree-burned.webp";
arenaImages.oil.src = "./assets/arena/oil-flask.webp";
arenaImages.resin.src = "./assets/arena/resin-chunk.webp";
arenaImages.spark.src = "./assets/arena/spark-stone.webp";
arenaImages.fireArrow.src = "./assets/arena/fire-arrow.webp";
arenaImages.fireArrowIcon.src = "./assets/arena/fire-arrow-icon.webp";
galleryImages[0].src = "./assets/gallery/miri-001.webp";
galleryImages[1].src = "./assets/gallery/miri-002.webp";
galleryImages[2].src = "./assets/gallery/miri-003.webp";
galleryImages[3].src = "./assets/gallery/miri-004.webp";
galleryImages[4].src = "./assets/gallery/miri-005.webp";
galleryImages[5].src = "./assets/gallery/miri-006-katarina-kitchen.webp";
galleryImages[6].src = "./assets/gallery/miri-007-sunset-archery.webp";
galleryImages[7].src = "./assets/gallery/miri-008-lake-together.webp";
galleryImages[8].src = "./assets/gallery/miri-009-pillow-fight.webp";
galleryImages[9].src = "./assets/gallery/miri-010-feeding-flaky.webp";
galleryImages[10].src = "./assets/gallery/miri-011-flaky-fish-mountain.webp";
locationImages.story.src = "./assets/locations/story-page-001.webp";
locationImages.bedroomDialog.src = "./assets/locations/bedroom-dialog.webp";
locationImages.bedroom.src = "./assets/locations/bedroom-clean.webp";
locationImages.bathroom.src = "./assets/locations/bathroom-concept-v1.webp";
locationImages.privy.src = "./assets/bathroom/privy.webp";
locationImages.hall.src = "./assets/locations/hall-first-floor.webp";
locationImages.kitchen.src = "./assets/locations/kitchen.webp";
locationImages.garden.src = "./assets/locations/garden-fresh-concept-v2-no-flaky-1672x941.webp";
locationImages.street.src = "./assets/locations/street-fresh-concept-v1.webp";
locationImages.forest1.src = "./assets/locations/forest01-fresh-concept-v1.webp";
locationImages.forest2.src = "./assets/locations/forest02-fresh-concept-v1.webp";
locationImages.daskwood.src = "./assets/locations/daskwood.webp";
locationImages.daskwoodHouse.src = "./assets/locations/daskwood-house.webp";
locationImages.daskwoodVillage.src = villageV2 ? "./assets/locations/daskwood-village-v2-2508.webp" : "./assets/locations/daskwood-village.webp";
locationImages.daskwoodBarn.src = "./assets/locations/daskwood-barn.webp";
locationImages.daskwoodTownHall.src = "./assets/locations/daskwood-town-hall.webp";
locationImages.cryptApproach.src = "./assets/locations/crypt/crypt-approach.webp";
locationImages.cryptHub.src = "./assets/locations/crypt/crypt-hub.webp";
locationImages.cryptBrazier.src = "./assets/locations/crypt/crypt-brazier-room.webp";
locationImages.cryptAmbush.src = "./assets/locations/crypt/crypt-ambush-room.webp";
locationImages.cryptChestOpen.src = "./assets/locations/overlays/crypt-chest-open.webp";
locationImages.cryptAltar.src = "./assets/locations/crypt/crypt-altar-room.webp";
locationImages.cryptAltarStairs.src = "./assets/locations/overlays/crypt-altar-stairs.webp";
locationImages.lowerCatacomb.src = "./assets/locations/crypt/lower-catacomb.webp";
locationImages.twinBlades.src = "./assets/locations/crypt/crypt-twin-blades.webp";
locationImages.tunnelBoneGallery.src = "./assets/locations/crypt/tunnel-bone-gallery.webp";
locationImages.tunnelFloodedEcho.src = "./assets/locations/crypt/tunnel-flooded-echo.webp";
locationImages.tunnelBoundSouls.src = "./assets/locations/crypt/tunnel-bound-souls.webp";
locationImages.castleThreshold.src = "./assets/locations/crypt/castle-threshold-hall.webp";
locationImages.castleThresholdDoor.src = "./assets/locations/overlays/castle-threshold-door.webp";
locationImages.deadBarracks.src = "./assets/locations/castle/dead-barracks.webp";
locationImages.necromancerHall.src = "./assets/locations/castle/hall-of-debt.webp";
homeImages.fish.src = "./assets/ui/hud/fish-icon.webp";
homeImages.ambientMouse.src = "./assets/characters/ambient/field-mouse-ik-v2.webp";
homeImages.gardenButterflies.src = "./assets/characters/ambient/garden-butterflies-v1.webp";
homeImages.gardenFlakySprites.src = "./assets/minigames/flaky-pool/flaky-poses-v1.webp";
homeImages.gardenFlakySwim.src = "./assets/minigames/flaky-pool/flaky-swim-v2.webp";
homeImages.gardenVolleyBall.src = "./assets/minigames/flaky-pool/ball-rotations-v1.webp";
homeImages.gardenBenchSit.src = "./assets/miriel_home_34/garden-bench-sit-v1.webp";
homeImages.hallFire[0].src = "./assets/locations/overlays/hall-fire-source-v1-frame-0.webp";
homeImages.hallFire[1].src = "./assets/locations/overlays/hall-fire-source-v1-frame-1.webp";
homeImages.forestDuck.src = "./assets/locations/forest-pond/mallard-poses-v1.webp";
homeImages.forestPondMask.src = "./assets/locations/forest-pond/pond-water-mask-v1.webp";
homeImages.torenPond.src = "./assets/characters/toren/toren-pond-poses-v1.webp?v=20260907-1";
homeImages.hallArmchair.src = "./assets/locations/overlays/hall-armchair.webp";
homeImages.kitchenTable.src = "./assets/locations/overlays/kitchen-table.webp";
homeImages.streetLanternUpper.src = "./assets/locations/overlays/street-lantern-upper.webp";
homeImages.streetLanternLower.src = "./assets/locations/overlays/street-lantern-lower.webp";
homeImages.streetBirds.src = "./assets/characters/ambient/street-birds-v2.webp";
homeImages.streetForeground.src = "./assets/locations/overlays/street-foreground-v1.webp";
homeImages.streetGuardPost.src = "./assets/characters/city-npcs/arnor-guard-idle-v5.webp?v=20261124-1";
homeImages.bridgeCouple.src = "./assets/characters/city-npcs/bridge-couple-ik-v3.webp";
homeImages.gardenPoolWater[0].src = "./assets/locations/overlays/garden-pool-water-anim-v1-frame-0.webp";
homeImages.gardenPoolWater[1].src = "./assets/locations/overlays/garden-pool-water-anim-v1-frame-1.webp";
homeImages.gardenPoolWater[2].src = "./assets/locations/overlays/garden-pool-water-anim-v1-frame-2.webp";
homeImages.gardenPoolWater[3].src = "./assets/locations/overlays/garden-pool-water-anim-v1-frame-3.webp";
homeImages.gardenFlaky[0].src = "./assets/locations/overlays/garden-flaky-anim-v1-frame-0.webp";
homeImages.gardenFlaky[1].src = "./assets/locations/overlays/garden-flaky-anim-v1-frame-1.webp";
homeImages.gardenFlaky[2].src = "./assets/locations/overlays/garden-flaky-anim-v1-frame-2.webp";
homeImages.gardenFlaky[3].src = "./assets/locations/overlays/garden-flaky-anim-v1-frame-3.webp";
homeImages.gardenForegroundTrees.src = "./assets/locations/overlays/garden-foreground-trees-v1.webp";
homeImages.daskwoodVillageMist.src = "./assets/locations/overlays/daskwood-village-mist-v1.webp";
homeImages.daskwoodVillageHouseCenter.src = "./assets/locations/overlays/daskwood-village-house-center.webp";
homeImages.daskwoodVillageHouseLeft.src = "./assets/locations/overlays/daskwood-village-house-left.webp";
homeImages.daskwoodVillageChurch.src = "./assets/locations/overlays/daskwood-village-church.webp";
homeImages.daskwoodVillageCart.src = "./assets/locations/overlays/daskwood-village-cart.webp";
homeImages.daskwoodBarnDoorLower.src = "./assets/locations/overlays/daskwood-barn-door-lower.webp";
homeImages.daskwoodBarnDoorClosed.src = "./assets/locations/overlays/daskwood-barn-door-closed.webp";
homeImages.daskwoodTownHallDoorLower.src = "./assets/locations/overlays/daskwood-town-hall-door-lower.webp";
homeImages.peasantSkeleton.src = "./assets/locations/props/strange-peasant-skeleton-alpha.webp";
homeImages.magicFlaskBottle.src = "./assets/items/magic-flask.webp";
homeImages.kitchenWater.src = "./assets/locations/kitchen01.webp";
diceImages.table.src = "./assets/minigames/dice/kitchen-dice-table-v1.webp";
diceImages.faces.forEach((image, index) => {
  image.src = `./assets/minigames/dice/dice-bone-face-${index + 1}-v1.webp`;
});
diceImages.roll.forEach((image, index) => {
  image.src = `./assets/minigames/dice/roll-frames-v1/dice-roll-frame-${String(index + 1).padStart(2, "0")}-v1.webp`;
});
arenaImages.magicFlaskCap.src = "./assets/items/magic-flask-cap.webp";

arenaImages.bruteChargeLane.src = "./assets/effects/brute-charge-lane-v1.webp";
arenaImages.commanderFx.src = "./assets/effects/clearing-boss-v1.webp";
arenaImages.commanderDust.src = "./assets/effects/brute-charge-dust-v1.webp";
arenaImages.headmanAoe.src = "./assets/effects/headman-aoe-sheet-alpha.webp";
arenaImages.headmanCrystal.src = "./assets/effects/headman-crystal.webp";
arenaImages.headmanShield.src = "./assets/effects/headman-shield.webp";
arenaImages.necromancerShield.src = "./assets/effects/necromancer-shield-v1.webp";
arenaImages.necromancerSoulSpearSheet.src = "./assets/effects/necromancer-soul-spear-sheet-v1.webp";
arenaImages.necromancerSoulVortexSheet.src = "./assets/effects/necromancer-soul-vortex-sheet-v2.webp";
arenaImages.necromancerSoulFragment.src = "./assets/effects/necromancer-soul-fragment-v1.webp";
arenaImages.necromancerDeathWave.src = "./assets/effects/necromancer-death-wave-v1.webp";
arenaImages.necromancerSafeRunes.src = "./assets/effects/necromancer-safe-runes-v1.webp";
arenaImages.necromancerTrapBorder.src = "./assets/effects/necromancer-trap-border-v1.webp";
arenaImages.necromancerTrapOrb.src = "./assets/effects/necromancer-trap-orb-v1.webp";
arenaImages.necromancerLifeDrainSheet.src = "./assets/effects/necromancer-life-drain-sheet-v1.webp";
arenaImages.necromancerGraveTrapSheet.src = "./assets/effects/necromancer-grave-trap-sheet-v1.webp";
arenaImages.gardenLaughter.src = "./assets/characters/garden-laughter.webp";
arenaImages.lotanariStomp.src = "./assets/characters/lotanari-stomp.webp";
arenaImages.lotanariFreedSheet.src = "./assets/characters/lotanari-freed-sheet-v4.webp";
arenaImages.necromancerAnchorBone.src = "./assets/effects/necromancer-anchor-bone-v1.webp";
arenaImages.necromancerAnchorBlood.src = "./assets/effects/necromancer-anchor-blood-v1.webp";
arenaImages.necromancerAnchorGhost.src = "./assets/effects/necromancer-anchor-ghost-v1.webp";
arenaImages.wanderingSpirit.src = "./assets/enemies/wandering-spirit.webp";
arenaImages.drownedEchoSpirit.src = "./assets/enemies/drowned-echo-spirit.webp";
arenaImages.boundSoulSpirit.src = "./assets/enemies/bound-soul-spirit.webp";
arenaImages.spectralGuardian.src = "./assets/enemies/guardian-v3.webp";
arenaImages.spectralGuardianWard.src = "./assets/effects/spectral-guardian-ward-v1.webp";
arenaImages.spectralGuardianBinding.src = "./assets/effects/spectral-guardian-binding-v1.webp";
arenaImages.spectralBoneLance.src = "./assets/effects/spectral-bone-lance-v1.webp";
arenaImages.spectralDrownedEcho.src = "./assets/effects/spectral-drowned-echo-v1.webp";
arenaImages.spectralBoundSoul.src = "./assets/effects/spectral-bound-soul-v1.webp";
arenaImages.spectralRuneTrail.src = "./assets/effects/spectral-rune-trail-v1.webp";
arenaImages.spectralEchoPool.src = "./assets/effects/spectral-echo-pool-v1.webp";
arenaImages.arcaneFrostBolt.src = "./assets/effects/arcane-frost-bolt-v1.webp";
arenaImages.arcaneWebTrap.src = "./assets/effects/arcane-web-trap-v1.webp";
arenaImages.arcaneResurrectionAura.src = "./assets/effects/arcane-resurrection-aura-v1.webp";
arenaImages.mirielHitPhysical.src = "./assets/effects/miriel-hit-physical-v1.webp";
arenaImages.mirielHitSpectral.src = "./assets/effects/miriel-hit-spectral-v1.webp";
arenaImages.mirielHitFrost.src = "./assets/effects/miriel-hit-frost-v1.webp";
arenaImages.mirielWebRoot.src = "./assets/effects/miriel-web-root-v1.webp";
arenaImages.mirielHealAuraSheet.src = "./assets/effects/miriel-heal-aura-sheet-v1.webp";
arenaImages.mirielPowerShotChargeSheet.src = "./assets/effects/miriel-power-shot-charge-sheet-v1.webp";
arenaImages.mirielDeathSheet.src = "./assets/characters/miriel-death-sheet-v1.webp";
arenaImages.brokenBoneDaggers.src = "./assets/items/broken-bone-daggers.webp";
arenaImages.necromancerProjection.src = "./assets/characters/necromancer-projection.webp";
arenaImages.lotanariCaptive.src = "./assets/characters/lotanari-bound.webp";
arenaImages.cryptBrazierFlame[0].src = "./assets/effects/crypt-brazier-flame-frame-0.webp";
arenaImages.cryptBrazierFlame[1].src = "./assets/effects/crypt-brazier-flame-frame-1.webp";
arenaImages.cryptBrazierFlame[2].src = "./assets/effects/crypt-brazier-flame-frame-2.webp";
arenaImages.cryptBrazierFlame[3].src = "./assets/effects/crypt-brazier-flame-frame-3.webp";

loadMirielFrames().then((frames) => {
  miriel = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadCharacterFrames("mirielHome34Meta").then((frames) => {
  homeMiriel = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadCharacterFrames("katarinaHome34Meta").then((frames) => {
  homeKatarina = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadCharacterFrames(window.kitchenDice.meta()).then((frames) => {
  kitchenDiceFrames = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadCharacterFrames("lotanariHome34Meta").then((frames) => {
  homeLotanari = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadCharacterFrames("grimgoldHome34Meta").then((frames) => {
  homeGrimgold = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadCharacterFrames("peasantHome34Meta").then((frames) => {
  homePeasant = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadCharacterFrames("oldTownsmanTest34Meta").then((frames) => {
  homeOldTownsman = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

if (window.arnorGuardHome34Meta || document.scripts) {
  loadCharacterFrames("arnorGuardHome34Meta").then((frames) => {
    homeStreetGuard = frames;
  }).catch((error) => {
    loadError = error instanceof Error ? error.message : String(error);
  });
}

{
  // Register each pose by the head centre and the planted sole.
  const anchors = {
    down: [97, 101, 99, 91, 94, 101],
    up: [94, 102, 102, 101, 96, 105],
    right: [101, 101, 110, 103, 97, 104],
  };
  const walk = {};
  for (const [dir, xs] of Object.entries(anchors)) {
    const order = dir === "up" ? [0, 1, 2, 5, 3, 4] : [0, 1, 2, 3, 4, 5];
    walk[dir] = order.map(i => ({
      src: `./assets/zombie_granny_home_34/walk/${dir}/frame-${i}.webp`,
      width: 196, height: 320, anchorX: xs[i], anchorY: 312,
    }));
  }
  loadCharacterFrames(walk).then(frames => {
    grannyWalkFrames = frames;
    zombieGrannyHome.walkFps = 5.5;
  }).catch(error => console.warn("Granny walk unavailable", error));
}

loadCharacterFrames("zombieGrannyHome34Meta").then((frames) => {
  homeZombieGranny = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadZombieFrames().then((frames) => {
  zombieSprites = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadEnemyFrames("pitchforkZombie34Meta").then((frames) => {
  // The front row repeats the leading foot. Reflect only the legs below the tunic.
  const pose = frames.walkDown[2];
  const corrected = document.createElement("canvas");
  corrected.width = pose.width;
  corrected.height = pose.height;
  const painter = corrected.getContext("2d");
  painter.drawImage(pose.image, 0, 0, 336, 143, 0, 0, 336, 143);
  painter.translate(2 * pose.anchorX, 0);
  painter.scale(-1, 1);
  painter.drawImage(pose.image, 0, 143, 336, 89, 0, 143, 336, 89);
  pose.image = corrected;
  pitchforkZombieSprites = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadEnemyFrames("fatZombie34Meta").then((frames) => {
  completeBrutePoses(frames);
  fatZombieSprites = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadEnemyFrames("bossZombie34Meta").then((frames) => {
  frames.blockDown = frames.block;
  // Alternate the planted leg without reversing the sword or the armour.
  for (const [row, y, half] of [[frames.walkDown, 184, 54], [frames.walkUp, 197, 50]]) {
    for (const frame of row.slice(2)) {
      const c = document.createElement("canvas");
      c.width = frame.width;
      c.height = frame.height;
      const g = c.getContext("2d");
      g.drawImage(frame.image, 0, 0);
      const x = frame.anchorX - half;
      g.clearRect(x, y, half * 2, frame.height - y);
      g.translate(frame.anchorX * 2, 0);
      g.scale(-1, 1);
      g.drawImage(frame.image, x, y, half * 2, frame.height - y, x, y, half * 2, frame.height - y);
      frame.image = c;
    }
  }
  bossZombieSprites = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadCharacterFrames("headmanBoss34Meta").then((frames) => {
  headmanBossSprites = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadCharacterFrames("mainNecromancer34Meta").then((frames) => {
  mainNecromancerSprites = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadCharacterFrames("skeletonShield34Meta").then((frames) => {
  skeletonShieldSprites = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadCharacterFrames("skeletonArcher34Meta").then((frames) => {
  skeletonArcherSprites = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadCharacterFrames("deathKnight34Meta").then((frames) => {
  deathKnightSprites = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

loadCharacterFrames("arcaneKnight34Meta").then((frames) => {
  arcaneKnightSprites = frames;
}).catch((error) => {
  loadError = error instanceof Error ? error.message : String(error);
});

}

state.saveAvailable = hasValidSaveGame();
tryPlayTitleMusic();
requestAnimationFrame(loop);
const developerSaveTest = new URLSearchParams(window.location.search).get("saveTest") === "1";
// The list is in achievementList.js. Developer scenes show the toasts but never touch the real progress.
const achievementsAreSaved = !developerScene || developerSaveTest;
const achievementChime = window.achievementEngine.createChime(() => state.sfxVolume);
const achievements = window.achievementEngine.create({
  list: window.achievementList,
  storage: achievementsAreSaved ? browserStorage() : null,
  onUnlock: () => achievementChime(),
});
// Seconds of each home scene that Miriel has really seen on screen.
const sceneWatch = { volley: 0, dice: 0, together: 0 };
if (achievementsAreSaved) setTimeout(grantPastAchievements, 0);
if (developerScene || titleArt.complete) {
  startGameAssetPreload();
} else {
  titleArt.addEventListener("load", startGameAssetPreload, { once: true });
  titleArt.addEventListener("error", startGameAssetPreload, { once: true });
  setTimeout(startGameAssetPreload, 1500);
}
if (developerScene === "morningVoices") {
  // Wait for a user gesture on the final intro page so browsers allow playback.
  state.lang = "ru";
  pauseTitleMusic();
  state.screen = "story";
  state.storyTextIndex = currentIntroText().length;
  state.storyTypingDone = true;
} else if (developerScene === "bathToys") {
  setTimeout(() => {
    state.lang = "ru";
    state.gameCompleted = state.freeRoam = true;
    state.flakyQuestStatus = "complete";
    startHomeMode("bathroom", {x:944, y:550, dir:"up"});
    bath.activate("fill");
    bath.update(6);
    bath.activate("foam");
    bath.update(2);
    bath.activate("change");
    bath.activate("playBath");
  }, 0);
} else if (developerScene === "bathroom" || developerScene === "bathroomPost") {
  setTimeout(() => {
    state.lang = "ru";
    state.gameCompleted = state.freeRoam = developerScene === "bathroomPost";
    state.flakyQuestStatus = "complete";
    startHomeMode("hall", {x: 1455, y: 626, dir: "right"});
  }, 0);
} else if (developerScene?.startsWith("crypt")) {
  setTimeout(() => startCryptDeveloperScene(developerScene), 0);
} else if (developerScene?.startsWith("clearingTrap")) {
  setTimeout(() => startClearingTrapDeveloperScene(developerScene), 0);
} else if (developerScene === "finalNecromancer") {
  setTimeout(() => startCryptDeveloperScene(developerScene), 0);
} else if (developerScene === "townHallNote") {
  setTimeout(() => startTownHallNoteDeveloperScene(), 0);
} else if (developerScene === "garden") {
  setTimeout(() => startFreeRoam(), 0);
} else if (developerScene === "lotanariBench") {
  setTimeout(() => {
    startFreeRoam();
    startHomeMode("garden", { x: 820, y: 300, dir: "up" });
    lotanariHome.x = LOTANARI_BENCH_SEAT.x;
    lotanariHome.y = LOTANARI_BENCH_SEAT.y;
    lotanariHome.routeIndex = lotanariHome.route.findIndex((point) => point.bench) + 1;
    sitLotanariOnBench();
  }, 0);
} else if (developerScene === "lotanariVolley") {
  setTimeout(() => {
    startFreeRoam();
    startHomeMode("garden", { x: 880, y: 400, dir: "up" });
    lotanariHome.routeIndex = lotanariHome.route.findIndex((point) => point.volley) + 1;
    startLotanariVolley();
  }, 0);
} else if (developerScene === "kitchenDice") {
  setTimeout(() => {
    startFreeRoam();
    startHomeMode("kitchen", { x: 835, y: 720, dir: "up" });
  }, 0);
} else if (developerScene === "modDoor") {
  setTimeout(() => startModDoorDeveloperScene(), 0);
} else if (developerScene === "ending") {
  setTimeout(() => startEndingDeveloperScene(), 0);
} else if (developerScene === "endingGarden") {
  setTimeout(() => {
    startEndingDeveloperScene();
    state.lang = "ru";
    enterEndingGarden(true);
    camera.x = ENDING_GARDEN_CAMERA.x;
    camera.y = ENDING_GARDEN_CAMERA.y;
  }, 0);
} else if (developerScene === "endingFlakyTitle") {
  setTimeout(() => {
    startEndingDeveloperScene();
    state.endingStage = "flakyCloseup";
    state.endingTimer = 0;
    state.endingFade = 0;
  }, 0);
} else if (developerScene === "endingCredits") {
  pauseTitleMusic();
  state.lang = "ru";
  state.screen = "ending";
  state.gameCompleted = true;
  state.endingStage = "creditsPreview";
} else if (developerScene === "endingChoice") {
  setTimeout(() => {
    state.lang = "ru";
    state.screen = "ending";
    state.gameCompleted = true;
    state.freeRoam = true;
    showEndingChoice();
  }, 0);
} else if (developerScene === "forestPond" || developerScene === "forestPondBoy") {
  setTimeout(() => {
    if (developerScene === "forestPondBoy") state.lang = "ru";
    state.homeMirielOutfit = "combat";
    startHomeMode(
      "forest1",
      developerScene === "forestPondBoy"
        ? { x: TOREN_POND.interactX, y: TOREN_POND.interactY, dir: "left" }
        : { x: 530, y: 430, dir: "down" },
    );
    if (developerScene === "forestPondBoy" && new URLSearchParams(window.location.search).get("talk") === "1") {
      state.homeDialogueNode = "torenPondIntro";
    }
  }, 0);
} else if (developerScene === "armorIdle") {
  setTimeout(() => {
    state.lang = "ru";
    state.homeMirielOutfit = "combat";
    startHomeMode("street", { x: 610, y: 560, dir: "right" });
  }, 0);
} else if (developerScene === "homeStretch") {
  setTimeout(() => {
    state.lang = "ru";
    state.homeMirielOutfit = "home";
    startHomeMode("bedroom");
  }, 0);
} else if (developerScene === "gatePeasant") {
  setTimeout(() => {
    state.lang = "ru";
    prepareDaskwoodProgress();
    pauseTitleMusic();
    if (new URLSearchParams(location.search).has("voice")) strangePeasantHome.wait = Infinity;
    startHomeMode("daskwood", { x: 1220, y: 284, dir: "up" });
  }, 0);
} else if (developerScene === "peasantSkeleton") {
  setTimeout(() => {
    state.lang = "ru";
    prepareDaskwoodProgress();
    pauseTitleMusic();
    state.magicFlaskQuestStatus = "returnToPeasant";
    state.flaskHealSkillUnlocked = true;
    const skeleton = DASKWOOD_PEASANT_SKELETON;
    startHomeMode("daskwood", { x: skeleton.interactX, y: skeleton.interactY + 48, dir: "up" });
  }, 0);
} else if (["barnMice", "houseMice", "houseSpider"].includes(developerScene)) {
  setTimeout(() => {
    state.lang = "ru";
    prepareDaskwoodProgress();
    state.magicFlaskQuestStatus = "villageEntered";
    pauseTitleMusic();
    const spawn = developerScene === "houseSpider"
      ? { x: 1122, y: 490, dir: "up" }
      : { x: 580, y: 520, dir: "left" };
    if (developerScene === "barnMice") startDaskwoodBarn(spawn);
    else startHomeMode("daskwoodHouse", spawn);
  }, 0);
} else if (developerScene === "barnVoices") {
  setTimeout(() => {
    state.lang = "ru";
    state.magicFlaskQuestStatus = "villageEntered";
    state.magicFlaskGrannyAsked = true;
    startDaskwoodBarn({ x: DASKWOOD_BARN_FLASK_CAP.interactX, y: DASKWOOD_BARN_FLASK_CAP.interactY });
  }, 0);
} else if (developerScene === "grannyFirst" || developerScene === "grannyReturn") {
  setTimeout(() => {
    state.lang = "ru";
    prepareDaskwoodProgress();
    pauseTitleMusic();
    state.magicFlaskQuestStatus = "villageEntered";
    state.magicFlaskGrannyAsked = state.magicFlaskBottleCollected = developerScene === "grannyReturn";
    startHomeMode("daskwoodHouse", { x: 1220, y: 625, dir: "up" });
    zombieGrannyHome.wait = Infinity;
  }, 0);
} else if (developerScene === "grannyWalk") {
  setTimeout(() => {
    // Exercise all four directions inside the preview room.
    homeQuestPoints.zombieGranny.patrol = [
      { x: 1220, y: 560 }, { x: 1080, y: 560 },
      { x: 1080, y: 455 }, { x: 1220, y: 455 },
    ];
    state.lang = "ru";
    startHomeMode("daskwoodHouse", { x: 1010, y: 670, dir: "up" });
  });
} else if (developerScene === "barnDoors") {
  setTimeout(() => {
    state.lang = "ru";
    state.magicFlaskQuestStatus = "villageEntered";
    state.magicFlaskGrannyAsked = true;
    pauseTitleMusic();
    startDaskwoodVillageCombat({x: 371, y: 1064, dir: "left"});
  }, 0);
} else if (developerScene === "villageV2" || developerScene === "villageV1") {
  setTimeout(() => {
    state.lang = "ru";
    prepareDaskwoodProgress();
    state.magicFlaskQuestStatus = "started";
    pauseTitleMusic();
    const from = new URLSearchParams(window.location.search).get("from");
    if (from === "gate") {
      startHomeMode("daskwood", { x: 1340, y: 221, dir: "up" });
    } else if (villageV2 && from === "behind") {
      startDaskwoodVillageCombat({ x: 800 * villageV2.scale, y: 235 * villageV2.scale, dir: "right" });
    } else startDaskwoodVillageCombat();
  }, 0);
} else if (developerScene === "daskwoodScore") {
  setTimeout(() => showScorePreview(1), 0);
} else if (developerScene === "daskwoodOwl") {
  setTimeout(() => {
    state.lang = "ru";
    prepareDaskwoodProgress();
    state.magicFlaskQuestStatus = "started";
    pauseTitleMusic();
    startHomeMode("daskwood", { x: 730, y: 530, dir: "left" });
  }, 0);
} else if (developerScene === "deepForest") {
  setTimeout(() => {
    state.lang = "ru";
    state.flakyQuestStatus = "complete";
    state.doorQuestStatus = "armed";
    state.homeMirielOutfit = "combat";
    pauseTitleMusic();
    startHomeMode("forest2");
  }, 0);
} else if (developerScene === "natureSounds") {
  setTimeout(() => showNaturePreview(1), 0);
} else if (developerScene === "homeDoors") {
  setTimeout(() => {
    state.lang = "ru";
    state.gameCompleted = state.freeRoam = true;
    state.flakyQuestStatus = "complete";
    state.doorQuestStatus = "armed";
    startHomeMode("hall", { x: 1455, y: 626, dir: "right" });
  }, 0);
} else if (developerScene === "streetBirds") {
  setTimeout(() => {
    state.lang = "ru";
    state.homeMirielOutfit = "combat";
    state.flakyQuestStatus = "complete";
    state.doorQuestStatus = "armed";
    startHomeMode("street", { x: 790, y: 690, dir: "left" });
  }, 0);
} else if (developerScene === "streetBridge") {
  setTimeout(() => {
    state.lang = "ru";
    state.homeMirielOutfit = "combat";
    state.flakyQuestStatus = "complete";
    state.doorQuestStatus = "armed";
    startHomeMode("street", { x: 1500, y: 866, dir: "right" });
  }, 0);
} else if (developerScene === "streetCanal") {
  setTimeout(() => {
    state.homeMirielOutfit = "combat";
    startHomeMode("street", { x: 1080, y: 856, dir: "right" });
  }, 0);
} else if (developerScene === "streetNpcs") {
  setTimeout(() => {
    state.lang = "ru";
    state.homeMirielOutfit = "combat";
    const guardPreview = new URLSearchParams(window.location.search).has("guard");
    startHomeMode("street", guardPreview
      ? { x: 610, y: 560, dir: "left" }
      : { x: 900, y: 760, dir: "right" });
  }, 0);
} else if (developerScene === "flakySwim") {
  setTimeout(() => {
    state.homeMirielOutfit = "home";
    startHomeMode("garden", { x: 1150, y: 410, dir: "up" });
  }, 0);
} else if (developerScene === "gardenButterflies") {
  setTimeout(() => {
    state.homeMirielOutfit = "home";
    startHomeMode("garden", { x: 820, y: 570, dir: "down" });
    gardenFlakySwimmer.flaky.vx = -28;
    gardenFlakySwimmer.flaky.vy = 0;
    gardenFlakySwimmer.flaky.targetX = 1035;
    gardenFlakySwimmer.flaky.targetY = 225;
  }, 0);
} else if (developerScene === "hallArmchair") {
  setTimeout(() => {
    state.lang = "ru";
    state.flakyQuestStatus = "complete";
    startHomeMode("hall", { x: HALL_SEATS[0].interactX, y: HALL_SEATS[0].interactY, dir: "up" });
    sitOnGardenBench(HALL_SEATS[0]);
  }, 0);
} else if (developerScene === "gardenBenchTune") {
  setTimeout(() => {
    state.homeMirielOutfit = "home";
    gardenBenchTuneSelected = 1;
    const bench = GARDEN_BENCHES[gardenBenchTuneSelected];
    startHomeMode("garden", { x: bench.interactX, y: bench.interactY, dir: "up" });
    sitOnGardenBench(bench);
  }, 0);
} else if (developerScene === "gardenBenchNorth" || developerScene === "gardenBenchEast") {
  setTimeout(() => {
    state.homeMirielOutfit = "home";
    const bench = GARDEN_BENCHES.find((candidate) => candidate.id === (developerScene === "gardenBenchEast" ? "east" : "north"));
    startHomeMode("garden", { x: bench.interactX, y: bench.interactY, dir: "up" });
    sitOnGardenBench(bench);
  }, 0);
} else if (developerScene === "flakyFeedVoice") {
  setTimeout(() => {
    state.lang = "ru";
    pauseTitleMusic();
    state.flakyQuestStatus = "hasFish";
    const { interactX, interactY } = homeQuestPoints.flaky;
    startHomeMode("garden", { x: interactX, y: interactY, dir: "up" });
  }, 0);
} else if (developerScene === "kitchenVoices" || developerScene === "farewellVoices") {
  setTimeout(() => {
    state.lang = "ru";
    pauseTitleMusic();
    if (developerScene === "farewellVoices") {
      state.flakyQuestStatus = "complete";
      state.katarinaFarewellPending = true;
      state.doorQuestStatus = "armed";
      state.homeMirielOutfit = "combat";
    }
    startHomeMode("kitchen", { x: 1148, y: 570, dir: "left" });
    katarinaHome.wait = Infinity;
  }, 0);
} else if (developerScene === "kitchenCauldron") {
  setTimeout(() => {
    state.homeMirielOutfit = "home";
    startHomeMode("kitchen", { x: 650, y: 500, dir: "up" });
  }, 0);
} else if (developerScene === "diceTest") {
  setTimeout(() => {
    state.lang = "ru";
    state.homeLocation = "kitchen";
    player.x = homeQuestPoints.diceTable.interactX;
    player.y = homeQuestPoints.diceTable.interactY;
    player.dir = "up";
    startDiceMinigame();
  }, 0);
} else if (developerScene === "flakyVolleyTest") {
  setTimeout(() => {
    state.lang = "ru";
    state.homeMirielOutfit = "home";
    startHomeMode("garden", { x: homeQuestPoints.flaky.interactX, y: homeQuestPoints.flaky.interactY, dir: "up" });
    startFlakyVolley();
  }, 0);
}

function t(key) {
  return i18n[state.lang][key] || i18n.en[key] || key;
}

function currentGameControlsHint() {
  if (isCastleThresholdCombat()) return t("controlsMoveOnly");
  return canShootInCurrentLocation() ? currentCombatControlsHint() : currentExploreControlsHint();
}

function currentCombatControlsHint() {
  const parts = [t("controlsMoveShoot"), t("controlsPowerShot")];
  if (state.fireArrowSkillUnlocked || player.fireArrows > 0) parts.push(t("controlsFireArrow"));
  if (state.lightArrowSkillUnlocked) parts.push(t("controlsLightArrow"));
  if (state.flaskHealSkillUnlocked) parts.push(t("controlsFlask"));
  parts.push(t("controlsPause"));
  return parts.join(", ");
}

function currentExploreControlsHint() {
  return [t("controlsMoveActivate"), t("controlsPause")].join(", ");
}

function currentIntroText() {
  return t("introText");
}

function introVoiceCanAdvance() {
  return state.storyVoiceEnded || introVoiceSound.ended || state.storyVoiceFailed;
}

function dialogueText(node) {
  return node.textKey ? t(node.textKey) : node.text;
}

function dialoguePrompt(node) {
  return node.promptKey ? t(node.promptKey) : node.prompt;
}

function dialogueChoiceLabel(choice) {
  return choice.labelKey ? t(choice.labelKey) : choice.label;
}

async function loadMirielFrames() {
  const frames = await loadCharacterFrames("miriel34Meta");
  const rest = frames.hair[0];
  // Keep the boots fixed below the moving tip of the bow.
  function composite(frame, paint) {
    const image = document.createElement("canvas");
    image.width = frame.width;
    image.height = frame.height;
    const g = image.getContext("2d");
    g.drawImage(frame.image, 0, 0);
    paint(g);
    return { ...frame, image };
  }
  frames.bow[0] = rest;
  for (const poses of [frames.hair, frames.bow]) {
    for (let i = 1; i < poses.length; i++) {
      const dx = poses[i].anchorX - rest.anchorX;
      poses[i] = composite(poses[i], g => {
        g.clearRect(75 + dx, 189, 52, 51);
        g.drawImage(rest.image, 75, 189, 52, 51, 75 + dx, 189, 52, 51);
      });
    }
  }
  // Reuse the closed eyelids from the hair gesture. No per-frame canvas allocation.
  const lids = frames.hair[3].image;
  frames.blink = {
    down: composite(rest, g => g.drawImage(lids, 86, 36, 31, 11, 85, 36, 31, 11)),
    right: composite(frames.right[0], g => g.drawImage(lids, 107, 36, 11, 11, 118, 35, 13, 11)),
    downRight: composite(frames.downRight[0], g => {
      g.drawImage(lids, 87, 36, 12, 11, 111, 35, 13, 11);
      g.drawImage(lids, 107, 36, 11, 11, 131, 35, 5, 10);
    }),
  };
  return frames;
}

// A failed <script> request leaves no frame table for the image loader to retry.
// Reuse the original URL (including its version) and wait for the named export.
async function recoverFrameTable(name) {
  const tag = Array.from(document.scripts || []).find(s => s.src.split("?")[0].endsWith("/" + name + ".js"));
  if (tag) {
    for (const delay of IMAGE_RETRY_DELAYS) {
      await new Promise(resolve => setTimeout(resolve, delay));
      if (window[name]) return window[name];
      await new Promise(resolve => {
        const retry = document.createElement("script");
        retry.onload = retry.onerror = () => { retry.remove(); resolve(); };
        retry.src = tag.src;
        document.head.appendChild(retry);
      });
      if (window[name]) return window[name];
    }
  }
  throw new Error("Could not load sprite data: " + name + ".js");
}

async function loadCharacterFrames(meta) {
  if (typeof meta === "string") meta = window[meta] || await recoverFrameTable(meta);
  const result = {};

  for (const [group, frames] of Object.entries(meta)) {
    result[group] = await Promise.all(frames.map(async (frame) => ({
      ...frame,
      image: await loadImage(frame.src),
    })));
  }

  return result;
}

async function loadZombieFrames() {
  return loadEnemyFrames("zombie34Meta");
}

async function loadEnemyFrames(meta) {
  if (typeof meta === "string") meta = window[meta] || await recoverFrameTable(meta);
  const attackFrames = await loadFrameList(meta.attack);
  const attackUpFrames = await loadFrameList(meta.attackUp);
  const result = {
    walkDown: await loadFrameList(meta.walkDown),
    walkRight: await loadFrameList(meta.walkRight),
    walkUp: await loadFrameList(meta.walkUp),
    attack: attackFrames,
    attackDown: meta.attackDown ? await loadFrameList(meta.attackDown) : attackFrames,
    attackRight: meta.attackRight ? await loadFrameList(meta.attackRight) : attackFrames,
    attackUp: attackUpFrames,
    summon: meta.summon ? await loadFrameList(meta.summon) : null,
    block: meta.block ? await loadFrameList(meta.block) : null,
    blockDown: meta.blockDown ? await loadFrameList(meta.blockDown) : null,
    blockRight: meta.blockRight ? await loadFrameList(meta.blockRight) : null,
    blockUp: meta.blockUp ? await loadFrameList(meta.blockUp) : null,
    death: await loadFrameList(meta.death),
    spawn: null,
  };

  if (meta.spawn) {
    result.spawn = {
      head: await loadFrame(meta.spawn.head),
      rise: meta.spawn.rise ? await loadFrameList(meta.spawn.rise) : null,
      hole: await loadFrame(meta.spawn.hole),
    };
  }

  return result;
}

function loadFrameList(frames) {
  return Promise.all(frames.map(loadFrame));
}

async function loadFrame(frame) {
  return {
    ...frame,
    image: await loadImage(frame.src),
  };
}

// One lost picture would hide the whole character until a reload, so try it again first.
function loadImage(src, attempt = 0) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => {
      if (attempt >= IMAGE_RETRY_DELAYS.length) return reject(new Error(`Could not load ${src}`));
      setTimeout(() => loadImage(src, attempt + 1).then(resolve, reject), IMAGE_RETRY_DELAYS[attempt]);
    };
    image.src = src;
  });
}

// Game feel (optional, see src/gameFeel.js). Safe no-op when the module is missing.
function feel(tier) {
  if (state.screen === "game") globalThis.gameFeel?.trigger(tier);
}

function releasePreview(event) {
  if (!previewHold) return;
  previewHold = false;
  // This press only starts the scene. It must not also shoot or skip anything.
  event.preventDefault();
  event.stopImmediatePropagation();
  twinBlades.startPreview();
  resumeBlockedHomeMusic();
}
if (previewHold) {
  window.addEventListener("keydown", releasePreview, { capture: true });
  window.addEventListener("pointerdown", releasePreview, { capture: true });
}

function loop(now) {
  const elapsed = Math.max(0, (now - previousTime) / 1000);
  const dt = Math.min(0.033, elapsed || 0.016);
  previousTime = now;

  const gameFeel = globalThis.gameFeel;
  const feelActive = Boolean(gameFeel) && state.screen === "game" && !state.paused;
  gameFeel?.tick(Math.min(elapsed, 0.05), feelActive);
  const feelScale = feelActive ? gameFeel.timeScale() : 1;

  if (!previewHold) update(dt * feelScale, document.hidden ? 0 : Math.min(elapsed, 0.25));

  achievements.update(Math.min(elapsed, 0.1), achievementToastsWait());

  const shake = feelActive ? gameFeel.shakeOffset() : null;
  if (shake) {
    camera.x += shake.x;
    camera.y += shake.y;
  }
  draw(now * 0.001);
  if (shake) {
    camera.x -= shake.x;
    camera.y -= shake.y;
  }
  if (feelActive) gameFeel.drawOverlay(ctx, VIEW_W, VIEW_H);
  if (previewHold) {
    ctx.fillStyle = "rgba(2, 5, 9, .55)";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    drawPixelText("Клик или пробел — начать", VIEW_W / 2, VIEW_H / 2, 28, "#fff0b8", "center");
  }
  requestAnimationFrame(loop);
}

function update(dt, idleDt = dt) {
  bath.syncSound();
  if (developerScene === "necromancerPoses" || developerScene === "spiritPoses" || developerScene === "barracksPoses" || developerScene === "skeletonPoses" || developerScene === "headmanPoses" || developerScene === "bossPoses" || developerScene === "farmerWalk" || developerScene === "shambler" || developerScene === "shieldWalk") return;
  if (state.saveNoticeTime > 0) {
    state.saveNoticeTime = Math.max(0, state.saveNoticeTime - dt);
    if (state.saveNoticeTime === 0) state.saveNotice = "";
  }
  updateHomeAmbience(dt);

  if (state.screen === "bathToys") { bathToys.update(dt); return; }
  if (state.screen === "archery") {
    archeryView.update(dt);
    checkArcheryAchievement();
    return;
  }
  if (state.screen === "flakyVolley") {
    flakyVolleyView.update(dt);
    checkFlakyVolleyAchievements();
    return;
  }

  if (state.screen === "dice") {
    updateDiceMinigame(dt);
    return;
  }

  if (state.screen === "ending") {
    updateEndingSequence(dt);
    return;
  }

  if (state.screen === "story") {
    updateStory(dt);
    return;
  }

  if (state.screen === "home") {
    if (!state.paused) updateHome(dt, idleDt);
    return;
  }

  if (state.screen !== "game") return;
  if (state.sceneFade > 0) state.sceneFade = Math.max(0, state.sceneFade - dt);
  if (playerDeath.active) {
    updatePlayerDeath(dt);
    return;
  }
  if (state.paused) return;

  if (isCryptApproachCombat()) cryptBats.approach();
  if (isDaskwoodBarnCombat()) {
    daskwoodBarnMice.update(dt, (x, y) => isWalkablePoint(x, y), [player]);
  }

  if (state.combatCinematic) {
    if (twinBlades.opening()) {
      twinBlades.advanceTombs(idleDt);
      return;
    }
    if (state.combatCinematic === "barracksVictory") {
      updateBarracksVictory(idleDt);
      return;
    }
    updateCombatCinematic(dt);
    player.moveClock = 0;
    updateCamera();
    return;
  }

  if (player.powerShotCooldown > 0) {
    player.powerShotCooldown = Math.max(0, player.powerShotCooldown - dt);
  }
  if (player.fireArrowSkillCooldown > 0) {
    player.fireArrowSkillCooldown = Math.max(0, player.fireArrowSkillCooldown - dt);
  }
  if (player.lightArrowSkillCooldown > 0) {
    player.lightArrowSkillCooldown = Math.max(0, player.lightArrowSkillCooldown - dt);
  }
  if (player.magicFlaskCooldown > 0) {
    player.magicFlaskCooldown = Math.max(0, player.magicFlaskCooldown - dt);
  }
  if (player.healFlash > 0) {
    player.healFlash = Math.max(0, player.healFlash - dt);
  }
  if (player.frostSlowTime > 0) {
    player.frostSlowTime = Math.max(0, player.frostSlowTime - dt);
  }
  if (player.webRootTime > 0) {
    player.webRootTime = Math.max(0, player.webRootTime - dt);
  }
  const castingPowerShot = player.powerShotCastTime > 0;
  if (castingPowerShot) updatePowerShotCast(dt);

  const dx = Number(controls.right) - Number(controls.left);
  const dy = Number(controls.down) - Number(controls.up);
  const length = Math.hypot(dx, dy) || 1;
  const movementFactor = player.webRootTime > 0 ? 0 : player.frostSlowTime > 0 ? FROST_BOLT_SLOW_FACTOR : 1;
  const moving = !castingPowerShot && movementFactor > 0 && (dx !== 0 || dy !== 0);

  if (moving) {
    const nx = dx / length;
    const ny = dy / length;
    const fromX = player.x, fromY = player.y;
    movePlayer(nx * PLAYER_SPEED * movementFactor * dt, ny * PLAYER_SPEED * movementFactor * dt);
    updatePlayerFootsteps(fromX, fromY, dt);
    player.lastAimX = nx;
    player.lastAimY = ny;
    player.moveClock += dt;
    setPlayerDirection(nx, ny);
  } else {
    player.moveClock = 0;
  }

  player.combatRest = moving || castingPowerShot || player.shootClock > 0
    ? 0 : (player.combatRest || 0) + idleDt;

  if (player.shootClock > 0) {
    player.shootClock = Math.max(0, player.shootClock - dt);
  }
  if (player.hurtClock > 0) {
    player.hurtClock = Math.max(0, player.hurtClock - dt);
  }
  if (player.hurtEffectTime > 0) {
    player.hurtEffectTime = Math.max(0, player.hurtEffectTime - dt);
  }
  if (state.levelMessageTime > 0) {
    state.levelMessageTime = Math.max(0, state.levelMessageTime - dt);
  }
  updateSealedDoors();

  if (updateCastleThresholdEncounter()) return;
  holdBarracksSeals();

  updateDaskwoodBarnEncounter(dt);
  updateCryptEncounter(dt);
  updateLevel(dt);
  updateDeadBarracksEncounter(dt);
  updateNecromancerHallEncounter(dt);
  if (isDeadBarracksCombat()) updateZombies(dt);
  updateArrows(dt);
  updateSkeletonArrows(dt);
  updateSpiritOrbs(dt);
  updateSpiritEchoPools(dt);
  updateFrostBolts(dt);
  if (!isDeadBarracksCombat()) updateZombies(dt);
  updateDaskwoodTownHallEncounter(dt);
  updateFirePartDrops(dt);
  updateSpawnHoles(dt);
  updateCamera();
}

function updateStory(dt) {
  if (state.storyTypingDone) return;

  const introText = currentIntroText();
  state.storyTextIndex += STORY_TYPE_SPEED * dt;
  if (state.storyTextIndex >= introText.length) {
    state.storyTextIndex = introText.length;
    state.storyTypingDone = true;
  }
}

function updateHome(dt, idleDt = dt) {
  if (state.homeLocation === "forest2" && !document.hidden && !state.homeDialogueNode) forestWildlife.update(dt);
  if (state.homeLocation === "daskwood" && !document.hidden) hollowTime = (hollowTime + dt) % 29;
  if (state.sceneFade > 0) state.sceneFade = Math.max(0, state.sceneFade - dt);
  if (state.homeLocation === "bathroom") {
    bath.update(dt);
    if (bath.seated) {
      state.homeMessageTime = Math.max(0, state.homeMessageTime - dt);
      return;
    }
  }
  maybeStartDoorQuest();

  if (state.homeLocation === "garden") {
    gardenButterflies.update(dt);
    updateGardenVolley(dt);
    gardenFlakySwimmer.update(dt);
  }
  if (state.homeLocation === "street") {
    const idle = !state.homeDialogueNode && !document.hidden && !player.homeVelX && !player.homeVelY &&
      !controls.left && !controls.right && !controls.up && !controls.down;
    streetRiverRenderer?.update(dt, player, idle);
    streetBirds.update(dt, developerScene !== "streetBirds");
    if (developerScene === "streetBirds" && !streetBirds.flights.length && imageReady(homeImages.streetBirds)) {
      previewStreetBird(nextPreviewBird, false);
    }
    updateStreetBirdCall();
  }
  if (homeSunlight) {
    const sunActors = state.homeLocation === "kitchen" ? [player, katarinaHome] : [player];
    homeSunlight.update(state.homeLocation, dt, sunActors);
  }

  if (state.homeLocation === "daskwoodHouse") {
    updateHearthSpider(dt);
    daskwoodHouseMice.update(
      dt,
      (x, y) => isHomeWalkablePoint(x, y, "daskwoodHouse"),
      [player, zombieGrannyHome],
    );
  }

  if (state.flakyTouchCooldown > 0) {
    state.flakyTouchCooldown = Math.max(0, state.flakyTouchCooldown - dt);
  }

  if (state.homeDialogueNode) {
    player.homeVelX = 0;
    player.homeVelY = 0;
    player.moveClock = 0;
    player.idleClock = 0;
    if (state.homeMessageTime > 0) {
      state.homeMessageTime = Math.max(0, state.homeMessageTime - dt);
    }
    updateHomeCamera();
    return;
  }

  const dx = Number(controls.right) - Number(controls.left);
  const dy = Number(controls.down) - Number(controls.up);
  const length = Math.hypot(dx, dy) || 1;
  const moving = dx !== 0 || dy !== 0;

  const targetVx = moving ? (dx / length) * PLAYER_SPEED : 0;
  const targetVy = moving ? (dy / length) * PLAYER_SPEED : 0;
  const blendRate = moving ? 26 : 22;
  const blend = 1 - Math.exp(-Math.min(dt, 0.05) * blendRate);
  player.homeVelX = (player.homeVelX || 0) + (targetVx - (player.homeVelX || 0)) * blend;
  player.homeVelY = (player.homeVelY || 0) + (targetVy - (player.homeVelY || 0)) * blend;
  if (!moving && Math.hypot(player.homeVelX, player.homeVelY) < 6) {
    player.homeVelX = 0;
    player.homeVelY = 0;
  }

  const fromX = player.x, fromY = player.y;
  const velSpeed = Math.hypot(player.homeVelX, player.homeVelY);
  if (velSpeed > 0.1) {
    const moved = moveHomePlayer(player.homeVelX * dt, player.homeVelY * dt);
    if (!moved && !moving) {
      player.homeVelX = 0;
      player.homeVelY = 0;
    }
  }

  if (moving) {
    const nx = dx / length;
    const ny = dy / length;
    updatePlayerFootsteps(fromX, fromY, dt);
    player.moveClock += dt;
    player.idleClock = 0;
    setPlayerDirection(nx, ny);
  } else {
    player.moveClock = 0;
    const previousIdle = player.idleClock;
    player.idleClock += idleDt;
    if (state.homeMirielOutfit === "combat" &&
        armorIdleCycle(previousIdle) !== armorIdleCycle(player.idleClock)) {
      const inspectBow = Math.random() < (isForestHomeLocation() ? 0.75 : 0.3);
      player.armorGesture = inspectBow ? "bow" : "hair";
    }
  }

  if (state.homeMessageTime > 0) {
    state.homeMessageTime = Math.max(0, state.homeMessageTime - dt);
  }

  updateKatarinaHome(dt);
  updateLotanariHome(dt);
  updateGrimgoldHome(dt);
  updateOldTownsmanHome(dt);
  updateStreetGuardHome(dt);
  updateStreetGuardGreeting(dt);
  updateForestZombieHome(dt);
  updateStrangePeasantHome(dt);
  updateZombieGrannyHome(dt);
  updateHomeCamera();
}

const HOME_NAV_CELL = 4;
const HOME_NAV_SLIDE_ANGLES = [12, -12, 24, -24, 36, -36, 48, -48, 60, -60, 72, -72, 82, -82]
  .map((deg) => (deg * Math.PI) / 180);
const homeNavFieldCache = new Map();

function getHomeWalkNavField(locationId) {
  if (bath.inside(locationId)) return null;
  const location = homeLocations[locationId] || homeLocations.bedroom;
  const mask = locationId === COMBAT_LOCATION_DASKWOOD_VILLAGE && villageV2
    ? villageV2 : homeWalkMasks[location.walkMask];
  if (!mask) return null;

  const cached = homeNavFieldCache.get(locationId);
  if (cached && cached.mask === mask) return cached;

  const cols = Math.ceil(mask.width / HOME_NAV_CELL);
  const rows = Math.ceil(mask.height / HOME_NAV_CELL);
  const size = cols * rows;
  const inside = new Uint8Array(size);
  const dist = new Float32Array(size);
  const INF = 1e6;

  for (let gy = 0; gy < rows; gy += 1) {
    const wy = gy * HOME_NAV_CELL + HOME_NAV_CELL * 0.5;
    for (let gx = 0; gx < cols; gx += 1) {
      const wx = gx * HOME_NAV_CELL + HOME_NAV_CELL * 0.5;
      const idx = gy * cols + gx;
      const ok = isHomeWalkablePoint(wx, wy, locationId);
      inside[idx] = ok ? 1 : 0;
      dist[idx] = ok ? INF : 0;
    }
  }

  // Two-pass Chamfer distance transform (distance in cells to nearest blocked cell).
  const DIAG = 1.41421356;
  for (let gy = 0; gy < rows; gy += 1) {
    for (let gx = 0; gx < cols; gx += 1) {
      const idx = gy * cols + gx;
      let d = dist[idx];
      if (d === 0) continue;
      if (gx > 0) d = Math.min(d, dist[idx - 1] + 1);
      if (gy > 0) {
        const up = idx - cols;
        d = Math.min(d, dist[up] + 1);
        if (gx > 0) d = Math.min(d, dist[up - 1] + DIAG);
        if (gx + 1 < cols) d = Math.min(d, dist[up + 1] + DIAG);
      }
      dist[idx] = d;
    }
  }
  for (let gy = rows - 1; gy >= 0; gy -= 1) {
    for (let gx = cols - 1; gx >= 0; gx -= 1) {
      const idx = gy * cols + gx;
      let d = dist[idx];
      if (d === 0) continue;
      if (gx + 1 < cols) d = Math.min(d, dist[idx + 1] + 1);
      if (gy + 1 < rows) {
        const dn = idx + cols;
        d = Math.min(d, dist[dn] + 1);
        if (gx > 0) d = Math.min(d, dist[dn - 1] + DIAG);
        if (gx + 1 < cols) d = Math.min(d, dist[dn + 1] + DIAG);
      }
      dist[idx] = d;
    }
  }

  const field = { mask, cols, rows, dist };
  homeNavFieldCache.set(locationId, field);
  return field;
}

function sampleHomeWalkNormal(field, x, y) {
  if (!field) return null;
  const gx = clamp(Math.floor(x / HOME_NAV_CELL), 1, field.cols - 2);
  const gy = clamp(Math.floor(y / HOME_NAV_CELL), 1, field.rows - 2);
  const idx = gy * field.cols + gx;
  const nx = field.dist[idx + 1] - field.dist[idx - 1];
  const ny = field.dist[idx + field.cols] - field.dist[idx - field.cols];
  const len = Math.hypot(nx, ny);
  if (len < 0.01) return null;
  return { x: nx / len, y: ny / len };
}

function moveHomeActorWithSoftSlide(actor, dx, dy, locationId = state.homeLocation) {
  const stepLen = Math.hypot(dx, dy);
  if (stepLen < 0.0001) return false;

  // The foot of the canal stairs lies below the usual camera margin.
  const village = locationId === COMBAT_LOCATION_DASKWOOD_VILLAGE && villageV2;
  const maxX = (village ? village.width : HOME_MAP_W) - 38;
  const maxY = (village ? village.height : HOME_MAP_H) - 42 + (locationId === "street" ? clamp(actor.x - 1070, 0, 27) : 0);
  const nextX = clamp(actor.x + dx, 38, maxX);
  const nextY = clamp(actor.y + dy, 88, maxY);

  if (isHomeWalkablePoint(nextX, nextY, locationId)) {
    actor.x = nextX;
    actor.y = nextY;
    return true;
  }

  // 1. Project movement onto the smooth wall tangent from the SDF normal.
  const field = getHomeWalkNavField(locationId);
  const normal = sampleHomeWalkNormal(field, actor.x, actor.y)
    || sampleHomeWalkNormal(field, nextX, nextY);
  if (normal) {
    const intoWall = dx * normal.x + dy * normal.y;
    if (intoWall < 0) {
      let tx = dx - intoWall * normal.x;
      let ty = dy - intoWall * normal.y;
      const tLen = Math.hypot(tx, ty);
      if (tLen > 0.05) {
        // Preserve smooth sliding speed along curves/diagonals.
        const slideScale = Math.min(1.0, (stepLen * 0.92) / tLen);
        tx *= slideScale;
        ty *= slideScale;
        const sx = clamp(actor.x + tx, 38, maxX);
        const sy = clamp(actor.y + ty, 88, maxY);
        if (isHomeWalkablePoint(sx, sy, locationId)) {
          actor.x = sx;
          actor.y = sy;
          return true;
        }
        // Slight inward nudge along normal to glide cleanly around rounded furniture corners.
        const nudgedX = clamp(sx + normal.x * 1.2, 38, maxX);
        const nudgedY = clamp(sy + normal.y * 1.2, 88, maxY);
        if (isHomeWalkablePoint(nudgedX, nudgedY, locationId)) {
          actor.x = nudgedX;
          actor.y = nudgedY;
          return true;
        }
      }
    }
  }

  // 2. Fan-angle corner steering so the character flows around tight corners smoothly.
  for (const angle of HOME_NAV_SLIDE_ANGLES) {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    const retain = Math.max(0.45, Math.cos(angle * 0.55));
    const rx = (dx * c - dy * s) * retain;
    const ry = (dx * s + dy * c) * retain;
    const cx = clamp(actor.x + rx, 38, maxX);
    const cy = clamp(actor.y + ry, 88, maxY);
    if (isHomeWalkablePoint(cx, cy, locationId)) {
      actor.x = cx;
      actor.y = cy;
      return true;
    }
  }

  // 3. Classic axis-separated fallback for tight horizontal/vertical slots.
  let moved = false;
  if (isHomeWalkablePoint(nextX, actor.y, locationId)) {
    actor.x = nextX;
    moved = true;
  }
  if (isHomeWalkablePoint(actor.x, nextY, locationId)) {
    actor.y = nextY;
    moved = true;
  }
  return moved;
}

function moveHomePlayer(dx, dy) {
  return moveHomeActorWithSoftSlide(player, dx, dy, state.homeLocation);
}

function moveHomeActor(actor, dx, dy, locationId = state.homeLocation) {
  return moveHomeActorWithSoftSlide(actor, dx, dy, locationId);
}

function isHomeWalkablePoint(x, y, locationId = state.homeLocation) {
  if (villageV2 && locationId === COMBAT_LOCATION_DASKWOOD_VILLAGE) return pointInHomeWalkMask(x,y,villageV2);
  if (bath.inside(locationId)) return bath.walkable(locationId, x, y);
  if (locationId === "hall" && x > 1522 && y > 510 && y < 676) return false;
  if (locationId === "hall" && HALL_FURNITURE.some((item) => y >= item.y1 && y <= item.y2
    && x > item.x1 - HALL_FURNITURE_CLEARANCE && x < item.x2 + HALL_FURNITURE_CLEARANCE)) return false;
  const location = homeLocations[locationId] || homeLocations.bedroom;
  if (!location.walkMask) return true;

  const mask = homeWalkMasks[location.walkMask];
  if (!mask) return true;

  return pointInHomeWalkMask(x, y, mask);
}

// Older saves may hold a point that is now too close to the furniture, or the armchair itself.
function nearestHomeWalkablePoint(point, locationId) {
  if (isHomeWalkablePoint(point.x, point.y, locationId)) return point;
  for (let radius = 4; radius <= 160; radius += 4) {
    for (let turn = 0; turn < 16; turn += 1) {
      const angle = Math.PI / 2 + turn * Math.PI / 8;
      const x = point.x + Math.cos(angle) * radius;
      const y = point.y + Math.sin(angle) * radius;
      if (isHomeWalkablePoint(x, y, locationId)) return { ...point, x, y };
    }
  }
  return point;
}

function pointInHomeWalkMask(x, y, mask) {
  const px = Math.round(x);
  const py = Math.round(y);
  if (px < 0 || py < 0 || px >= mask.width || py >= mask.height) return false;

  const row = mask.rows[py];
  if (!row) return false;

  for (let index = 0; index < row.length; index += 2) {
    if (px >= row[index] && px <= row[index + 1]) return true;
  }

  return false;
}

function isDaskwoodVillageCombat() {
  return state.combatLocation === COMBAT_LOCATION_DASKWOOD_VILLAGE;
}

function isDaskwoodBarnCombat() {
  return state.combatLocation === COMBAT_LOCATION_DASKWOOD_BARN;
}

function isDaskwoodTownHallCombat() {
  return state.combatLocation === COMBAT_LOCATION_DASKWOOD_TOWN_HALL;
}

function isCryptApproachCombat() {
  return state.combatLocation === COMBAT_LOCATION_CRYPT_APPROACH;
}

function isCryptHubCombat() {
  return state.combatLocation === COMBAT_LOCATION_CRYPT_HUB;
}

function isCryptBrazierCombat() {
  return state.combatLocation === COMBAT_LOCATION_CRYPT_BRAZIER;
}

function isCryptAmbushCombat() {
  return state.combatLocation === COMBAT_LOCATION_CRYPT_AMBUSH;
}

function isCryptAltarCombat() {
  return state.combatLocation === COMBAT_LOCATION_CRYPT_ALTAR;
}

function isLowerCatacombCombat() {
  return state.combatLocation === COMBAT_LOCATION_LOWER_CATACOMB;
}

function isTwinBladesCombat() {
  return state.combatLocation === COMBAT_LOCATION_TWIN_BLADES;
}

function currentTunnelRoomIndex() {
  if (state.combatLocation === COMBAT_LOCATION_TUNNEL_BONE_GALLERY) return 0;
  if (state.combatLocation === COMBAT_LOCATION_TUNNEL_FLOODED_ECHO) return 1;
  if (state.combatLocation === COMBAT_LOCATION_TUNNEL_BOUND_SOULS) return 2;
  return -1;
}

function isTunnelRoomCombat() {
  return currentTunnelRoomIndex() >= 0;
}

function isCastleThresholdCombat() {
  return state.combatLocation === COMBAT_LOCATION_CASTLE_THRESHOLD;
}

function isDeadBarracksCombat() {
  return state.combatLocation === COMBAT_LOCATION_DEAD_BARRACKS;
}

function isNecromancerHallCombat() {
  return state.combatLocation === COMBAT_LOCATION_NECROMANCER_HALL;
}

function isCryptCombat() {
  return isCryptApproachCombat()
    || isCryptHubCombat()
    || isCryptBrazierCombat()
    || isCryptAmbushCombat()
    || isCryptAltarCombat()
    || isLowerCatacombCombat()
    || isTwinBladesCombat()
    || isTunnelRoomCombat()
    || isCastleThresholdCombat()
    || isDeadBarracksCombat()
    || isNecromancerHallCombat();
}

function isDaskwoodExplorationCombat() {
  return isDaskwoodVillageCombat() || isDaskwoodBarnCombat() || isDaskwoodTownHallCombat();
}

function canShootInCurrentLocation() {
  if (isDaskwoodBarnCombat()) return state.barnEncounterStatus === "fight";
  if (isCryptBrazierCombat()) return true;
  if (isCryptAmbushCombat()) return state.cryptAmbushStatus === "fight";
  if (isLowerCatacombCombat()) return true;
  if (isTwinBladesCombat()) return true;
  if (isTunnelRoomCombat()) return true;
  if (isDeadBarracksCombat()) return true;
  if (isNecromancerHallCombat()) return true;
  if (isCryptCombat()) return false;
  return !isDaskwoodVillageCombat();
}

function currentCombatMapWidth() {
  if (villageV2 && isDaskwoodVillageCombat()) return villageV2.width;
  return isDaskwoodExplorationCombat() || isCryptCombat() ? HOME_MAP_W : MAP_W;
}

function currentCombatMapHeight() {
  if (villageV2 && isDaskwoodVillageCombat()) return villageV2.height;
  return isDaskwoodExplorationCombat() || isCryptCombat() ? HOME_MAP_H : MAP_H;
}

function currentCombatMapImage() {
  if (isDaskwoodVillageCombat()) return locationImages.daskwoodVillage;
  if (isDaskwoodBarnCombat()) return locationImages.daskwoodBarn;
  if (isDaskwoodTownHallCombat()) return locationImages.daskwoodTownHall;
  if (isCryptApproachCombat()) return locationImages.cryptApproach;
  if (isCryptHubCombat()) return locationImages.cryptHub;
  if (isCryptBrazierCombat()) return locationImages.cryptBrazier;
  if (isCryptAmbushCombat()) return locationImages.cryptAmbush;
  if (isCryptAltarCombat()) return locationImages.cryptAltar;
  if (isLowerCatacombCombat()) return locationImages.lowerCatacomb;
  if (isTwinBladesCombat()) return locationImages.twinBlades;
  if (state.combatLocation === COMBAT_LOCATION_TUNNEL_BONE_GALLERY) return locationImages.tunnelBoneGallery;
  if (state.combatLocation === COMBAT_LOCATION_TUNNEL_FLOODED_ECHO) return locationImages.tunnelFloodedEcho;
  if (state.combatLocation === COMBAT_LOCATION_TUNNEL_BOUND_SOULS) return locationImages.tunnelBoundSouls;
  if (isCastleThresholdCombat()) return locationImages.castleThreshold;
  if (isDeadBarracksCombat()) return locationImages.deadBarracks;
  if (isNecromancerHallCombat()) return locationImages.necromancerHall;
  return mapImage;
}

function isKitchenDiceVisible() {
  return state.freeRoam && state.homeLocation === "kitchen";
}

function isKatarinaPlayingDice() {
  return isKitchenDiceVisible() && kitchenDiceTable.game.seated;
}

function placeKatarinaByDiceBench() {
  Object.assign(katarinaHome, window.kitchenDice.STAND, { dir: "right", facing: 1, isMoving: false, moveClock: 0, wait: 0.8, routeIndex: 0 });
}

function updateKatarinaHome(dt) {
  if (state.homeLocation !== "kitchen") return;

  if (isKitchenDiceVisible()) {
    if (kitchenDiceTable.game.clock === 0) sceneWatch.dice = 0;
    if (isOnScreen(850, 590)) sceneWatch.dice += dt;
    if (kitchenDiceTable.update(dt) === "leave") {
      if (sceneWatch.dice >= DICE_WATCH_TIME) achievements.unlock("kitchenDice");
      placeKatarinaByDiceBench();
    }
  }
  if (isKatarinaPlayingDice()) return;

  if (katarinaHome.wait > 0) {
    katarinaHome.wait = Math.max(0, katarinaHome.wait - dt);
    katarinaHome.moveClock = 0;
    katarinaHome.isMoving = false;
    return;
  }

  const target = katarinaHome.route[katarinaHome.routeIndex];
  const dx = target.x - katarinaHome.x;
  const dy = target.y - katarinaHome.y;
  const distance = Math.hypot(dx, dy);

  if (distance < 5) {
    katarinaHome.x = target.x;
    katarinaHome.y = target.y;
    katarinaHome.wait = target.wait;
    katarinaHome.routeIndex = (katarinaHome.routeIndex + 1) % katarinaHome.route.length;
    katarinaHome.moveClock = 0;
    katarinaHome.isMoving = false;
    if (state.freeRoam && katarinaHome.routeIndex === 0) kitchenDiceTable.finishLap();
    return;
  }

  const speed = 132;
  const nx = dx / distance;
  const ny = dy / distance;
  const moved = moveHomeActor(katarinaHome, nx * speed * dt, ny * speed * dt, "kitchen");
  katarinaHome.moveClock = moved ? katarinaHome.moveClock + dt : 0;
  katarinaHome.isMoving = moved;
  setHomeNpcDirection(katarinaHome, nx, ny);
}

function isLotanariHomeVisible() {
  return state.freeRoam && state.homeLocation === "garden";
}

function mirielSharesLotanariBench() {
  return state.homeLocation === "garden" && state.gardenBenchId === "north";
}

function isLotanariOnBench() {
  return isLotanariHomeVisible() && lotanariHome.onBench;
}

function sitLotanariOnBench() {
  const actor = lotanariHome;
  actor.onBench = true;
  actor.benchClock = 0;
  actor.moveClock = 0;
  actor.isMoving = false;
  actor.dir = "down";
  actor.facing = 1;
}

function updateLotanariBench(dt) {
  const actor = lotanariHome;
  const ease = Math.min(1, dt * 9);
  actor.x += (LOTANARI_BENCH_SEAT.x - actor.x) * ease;
  actor.y += (LOTANARI_BENCH_SEAT.y - actor.y) * ease;
  if (mirielSharesLotanariBench()) {
    player.x += (LOTANARI_BENCH_MIRIEL_SEAT.x - player.x) * ease;
    player.y += (LOTANARI_BENCH_MIRIEL_SEAT.y - player.y) * ease;
  }
  const loop = Math.floor(actor.benchClock / LOTANARI_BENCH_LOOP);
  actor.benchClock += dt;
  const nextLoop = Math.floor(actor.benchClock / LOTANARI_BENCH_LOOP);
  const seen = isOnScreen(actor.x, actor.y - 40);
  const t = actor.benchClock % LOTANARI_BENCH_LOOP;
  if (seen && LOTANARI_DAGGER_TOSSES.some((toss) => t >= toss.at + toss.time && t - dt < toss.at + toss.time)) achievements.unlock("dagger");
  sceneWatch.together = mirielSharesLotanariBench() ? sceneWatch.together + dt : 0;
  if (sceneWatch.together >= BENCH_TOGETHER_TIME) achievements.unlock("together");
  // Leave only between loops, with the dagger in hand, and never while Miriel sits next to her.
  if (nextLoop > loop && nextLoop >= LOTANARI_BENCH_LOOPS && !mirielSharesLotanariBench()) actor.onBench = false;
}

// Pose name and, while the dagger is in the air, its offset from the feet and its turn (0..1).
function lotanariBenchPose(clock) {
  const t = clock % LOTANARI_BENCH_LOOP;
  for (const toss of LOTANARI_DAGGER_TOSSES) {
    const u = (t - toss.at) / toss.time;
    if (u < 0 || u >= 1) continue;
    return {
      pose: u < 0.5 ? "throw" : "catch",
      dagger: {
        x: -33 + 2 * u,
        y: -76 + 13 * u - 4 * toss.height * u * (1 - u),
        turn: (u * toss.turns) % 1,
      },
    };
  }
  if (t >= LOTANARI_DAGGER_INSPECT.from && t < LOTANARI_DAGGER_INSPECT.to) return { pose: "inspect", dagger: null };
  const blink = LOTANARI_BENCH_BLINKS.some((start) => t >= start && t < start + 0.15);
  return { pose: blink ? "blink" : "hold", dagger: null };
}

function isLotanariPlayingVolley() {
  return isLotanariHomeVisible() && gardenVolley.game.active;
}

function startLotanariVolley() {
  const actor = lotanariHome;
  actor.x = window.gardenVolley.SPOT.x;
  actor.y = window.gardenVolley.SPOT.y;
  actor.dir = "right";
  actor.facing = 1;
  actor.moveClock = 0;
  actor.isMoving = false;
  sceneWatch.volley = 0;
  gardenVolley.start();
}

// Runs before Flaky swims, so he always knows where the ball is waiting for him.
function updateGardenVolley(dt) {
  const seal = gardenFlakySwimmer.flaky;
  if (isLotanariPlayingVolley()) {
    if (isOnScreen((window.gardenVolley.SPOT.x + window.gardenVolley.FLAKY.x) / 2, window.gardenVolley.SPOT.y)) sceneWatch.volley += dt;
    if (gardenVolley.update(dt, seal) === "done" && sceneWatch.volley >= VOLLEY_WATCH_TIME) achievements.unlock("volleyMatch");
  }
  const playing = isLotanariPlayingVolley();
  if (seal.play && !playing) gardenFlakySwimmer.chooseTarget();
  seal.play = playing ? gardenVolley.flakyTarget() : null;
  seal.hop = playing ? gardenVolley.game.hop : 0;
}

function updateLotanariHome(dt) {
  if (!isLotanariHomeVisible()) return;

  const actor = lotanariHome;
  if (gardenVolley.game.active) return;
  if (actor.onBench) {
    updateLotanariBench(dt);
    return;
  }
  const joiningMiriel = mirielSharesLotanariBench() && actor.route[actor.routeIndex].bench;
  const playerDx = player.x - actor.x;
  const playerDy = player.y - actor.y;
  // Stop and look at Miriel instead of walking through her.
  if (!joiningMiriel && Math.hypot(playerDx, playerDy) < LOTANARI_HOME_NOTICE_RADIUS) {
    actor.moveClock = 0;
    actor.isMoving = false;
    setHomeNpcDirection(actor, playerDx, playerDy);
    return;
  }

  if (actor.wait > 0) {
    actor.wait = Math.max(0, actor.wait - dt);
    actor.moveClock = 0;
    actor.isMoving = false;
    return;
  }

  const target = actor.route[actor.routeIndex];
  const dx = target.x - actor.x;
  const dy = target.y - actor.y;
  const distance = Math.hypot(dx, dy);
  const step = LOTANARI_HOME_SPEED * dt;
  if (distance <= Math.max(2, step)) {
    actor.x = target.x;
    actor.y = target.y;
    actor.wait = target.wait;
    actor.routeIndex = (actor.routeIndex + 1) % actor.route.length;
    if (target.bench) sitLotanariOnBench();
    if (target.volley) startLotanariVolley();
    if (target.look) {
      actor.dir = target.look === "left" ? "right" : target.look;
      actor.facing = target.look === "left" ? -1 : 1;
    }
    return;
  }

  actor.isMoving = moveHomeActor(actor, dx / distance * step, dy / distance * step, "garden");
  actor.moveClock = actor.isMoving ? actor.moveClock + dt : 0;
  setHomeNpcDirection(actor, dx, dy);
}

function maybeStartDoorQuest() {
  if (state.homeLocation !== "kitchen") return;
  if (state.flakyQuestStatus !== "complete") return;
  if (state.doorQuestStatus !== "inactive") return;

  state.doorQuestStatus = "knocking";
  showHomeMessage("homeDoorKnockMessage", 3.0);
  startDoorKnockLoop();
}

function resetGrimgoldHome() {
  grimgoldHome.x = homeQuestPoints.grimgold.startX;
  grimgoldHome.y = homeQuestPoints.grimgold.startY;
  grimgoldHome.dir = "up";
  grimgoldHome.facing = 1;
  grimgoldHome.isMoving = false;
  grimgoldHome.moveClock = 0;
  grimgoldHome.wait = 1;
}

function isGrimgoldVisible() {
  return state.homeLocation === "hall"
    && (state.doorQuestStatus === "entering"
      || state.doorQuestStatus === "talkReady"
      || state.doorQuestStatus === "leaving");
}

function openFrontDoor() {
  if (state.doorQuestStatus !== "knocking") return;

  state.doorQuestStatus = "entering";
  resetGrimgoldHome();
  stopDoorKnockLoop();
  playHomeDoor("street", "hall");
}

function updateGrimgoldHome(dt) {
  if (state.homeLocation !== "hall") return;

  if (state.doorQuestStatus === "entering") {
    grimgoldHome.isMoving = true;
    const reached = moveGrimgoldToward(homeQuestPoints.grimgold.stopX, homeQuestPoints.grimgold.stopY, dt);
    if (reached) {
      state.doorQuestStatus = "talkReady";
      grimgoldHome.dir = "down";
      grimgoldHome.isMoving = false;
      grimgoldHome.moveClock = 0;
    }
    return;
  }

  if (state.doorQuestStatus === "leaving") {
    grimgoldHome.isMoving = true;
    const reached = moveGrimgoldToward(homeQuestPoints.grimgold.startX, homeQuestPoints.grimgold.startY, dt);
    if (reached) {
      state.doorQuestStatus = "travelPrep";
      playHomeDoor("hall", "street");
      resetGrimgoldHome();
      showHomeMessage("homeQuestStartedTravel", 3.0);
      autosaveGame("grimgold_request_accepted");
    }
    return;
  }

  grimgoldHome.isMoving = false;
}

function updateOldTownsmanHome(dt) {
  if (state.homeLocation !== "street") return;

  if (oldTownsmanHome.wait > 0) {
    oldTownsmanHome.wait = Math.max(0, oldTownsmanHome.wait - dt);
    oldTownsmanHome.moveClock = 0;
    oldTownsmanHome.isMoving = false;
    oldTownsmanHome.stuckClock = 0;
    return;
  }

  if (!oldTownsmanHome.path || oldTownsmanHome.pathIndex >= oldTownsmanHome.path.length) {
    chooseOldTownsmanRoamTarget();
  }

  const npc = oldTownsmanHome;
  const speed = HOME_OLD_TOWNSMAN_PATROL_SPEED;
  let remaining = speed * dt;
  const startX = npc.x, startY = npc.y;
  // Consume only the distance available this tick, even across path corners.
  while (remaining > 0 && npc.pathIndex < npc.path.length) {
    const target = npc.path[npc.pathIndex];
    const dx = target.x - npc.x, dy = target.y - npc.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 0.01) {
      npc.pathIndex++;
      continue;
    }
    const step = Math.min(distance, remaining);
    moveHomeActor(npc, dx * step / distance, dy * step / distance, "street");
    remaining -= step;
    if (Math.hypot(target.x - npc.x, target.y - npc.y) < 0.01) npc.pathIndex++;
    else break;
  }

  const dx = npc.x - startX, dy = npc.y - startY;
  const travelled = Math.hypot(dx, dy);
  if (npc.pathIndex >= npc.path.length) {
    npc.wait = npc.path.length ? 0.45 + Math.random() * 1.1 : 0.4;
    npc.moveClock = 0;
    npc.isMoving = false;
    npc.stuckClock = 0;
    return;
  }
  npc.isMoving = travelled > 0.001;
  if (npc.isMoving) {
    npc.moveClock += travelled / speed;
    npc.stuckClock = 0;
    setHomeNpcDirection(npc, dx, dy);
  } else {
    npc.stuckClock += dt;
    if (npc.stuckClock > 0.35) {
      chooseOldTownsmanRoamTarget();
      npc.stuckClock = 0;
    }
  }
}

function chooseOldTownsmanRoamTarget() {
  for (let attempt = 0; attempt < 12; attempt += 1) {
    const target = randomStreetRoamPoint(oldTownsmanHome);
    const path = target ? buildHomeWalkPath(oldTownsmanHome, target, "street", HOME_OLD_TOWNSMAN_NAV_CELL) : null;
    if (!path || !path.length) continue;
    oldTownsmanHome.roamTarget = target;
    oldTownsmanHome.path = path;
    oldTownsmanHome.pathIndex = 0;
    return;
  }

  oldTownsmanHome.roamTarget = null;
  oldTownsmanHome.path = [];
  oldTownsmanHome.pathIndex = 0;
}

function faceActorToward(actor, targetX, targetY) {
  const dx = targetX - actor.x;
  const dy = targetY - actor.y;
  if (Math.abs(dx) > Math.abs(dy) * 1.15) {
    actor.dir = "right";
    actor.facing = dx < 0 ? -1 : 1;
  } else {
    actor.dir = dy < 0 ? "up" : "down";
    actor.facing = dx < 0 ? -1 : 1;
  }
}

function advanceStreetGuardRouteTarget() {
  for (let attempt = 0; attempt < STREET_GUARD_PATROL_ROUTE.length; attempt += 1) {
    streetGuardHome.routeIndex = (streetGuardHome.routeIndex + 1) % STREET_GUARD_PATROL_ROUTE.length;
    const wp = STREET_GUARD_PATROL_ROUTE[streetGuardHome.routeIndex];
    const path = buildHomeWalkPath(streetGuardHome, wp, "street", HOME_OLD_TOWNSMAN_NAV_CELL);
    if (path && path.length) {
      streetGuardHome.path = path;
      streetGuardHome.pathIndex = 0;
      return;
    }
  }
  streetGuardHome.path = [];
  streetGuardHome.pathIndex = 0;
}

function updateStreetGuardHome(dt) {
  if (state.homeLocation !== "street") return;

  const distToPlayer = Math.hypot(player.x - streetGuardHome.x, player.y - streetGuardHome.y);
  // Politely pause and face Miriel while greeting her or when she stands right beside him
  if (streetGuardGreeting.visibleTime > 0 || distToPlayer < 96) {
    streetGuardHome.moveClock = 0;
    streetGuardHome.isMoving = false;
    streetGuardHome.stuckClock = 0;
    faceActorToward(streetGuardHome, player.x, player.y);
    return;
  }

  if (streetGuardHome.wait > 0) {
    streetGuardHome.wait = Math.max(0, streetGuardHome.wait - dt);
    streetGuardHome.moveClock = 0;
    streetGuardHome.isMoving = false;
    streetGuardHome.stuckClock = 0;
    return;
  }

  if (!streetGuardHome.path || streetGuardHome.pathIndex >= streetGuardHome.path.length) {
    advanceStreetGuardRouteTarget();
  }

  const target = streetGuardHome.path[streetGuardHome.pathIndex];
  if (!target) {
    streetGuardHome.wait = 1.0;
    streetGuardHome.moveClock = 0;
    streetGuardHome.isMoving = false;
    return;
  }

  const dx = target.x - streetGuardHome.x;
  const dy = target.y - streetGuardHome.y;
  const distance = Math.hypot(dx, dy);

  if (distance < 7) {
    streetGuardHome.x = target.x;
    streetGuardHome.y = target.y;
    streetGuardHome.pathIndex += 1;
    if (streetGuardHome.pathIndex >= streetGuardHome.path.length) {
      const wp = STREET_GUARD_PATROL_ROUTE[streetGuardHome.routeIndex];
      streetGuardHome.wait = wp ? wp.wait : 2.5;
      if (wp && wp.lookDir) {
        streetGuardHome.dir = wp.lookDir;
        streetGuardHome.facing = wp.lookFacing || 1;
      }
    }
    streetGuardHome.moveClock = 0;
    streetGuardHome.isMoving = false;
    streetGuardHome.stuckClock = 0;
    return;
  }

  const nx = dx / distance;
  const ny = dy / distance;
  const moved = moveHomeActor(
    streetGuardHome,
    nx * HOME_STREET_GUARD_PATROL_SPEED * dt,
    ny * HOME_STREET_GUARD_PATROL_SPEED * dt,
    "street",
  );
  streetGuardHome.moveClock = moved ? streetGuardHome.moveClock + dt : 0;
  streetGuardHome.isMoving = moved;
  streetGuardHome.stuckClock = moved ? 0 : streetGuardHome.stuckClock + dt;
  if (streetGuardHome.stuckClock > 0.8) {
    advanceStreetGuardRouteTarget();
    streetGuardHome.wait = 0.25;
    streetGuardHome.stuckClock = 0;
  }
  setHomeNpcDirection(streetGuardHome, nx, ny);
}

function randomStreetRoamPoint(actor) {
  const mask = homeWalkMasks.street;
  if (!mask) return null;

  for (let attempt = 0; attempt < 90; attempt += 1) {
    const y = randomInt(360, Math.min(mask.height - 70, 835));
    const row = mask.rows[y] || [];
    const intervals = [];

    for (let index = 0; index < row.length; index += 2) {
      const x1 = Math.max(48, row[index]);
      const x2 = Math.min(mask.width - 48, row[index + 1]);
      if (x2 - x1 >= HOME_OLD_TOWNSMAN_ROAM_MIN_INTERVAL) intervals.push({ x1, x2 });
    }

    if (!intervals.length) continue;
    const interval = intervals[randomInt(0, intervals.length - 1)];
    const x = randomInt(Math.ceil(interval.x1 + 18), Math.floor(interval.x2 - 18));
    if (actor && attempt < 55 && Math.hypot(x - actor.x, y - actor.y) < HOME_OLD_TOWNSMAN_ROAM_MIN_DISTANCE) continue;
    return { x, y };
  }

  return { x: 900, y: 780 };
}

function buildHomeWalkPath(start, target, locationId, cellSize) {
  const location = homeLocations[locationId] || homeLocations.bedroom;
  const mask = homeWalkMasks[location.walkMask];
  if (!mask || !pointInHomeWalkMask(target.x, target.y, mask)) return null;

  const cols = Math.ceil(mask.width / cellSize);
  const rows = Math.ceil(mask.height / cellSize);
  const startCell = nearestHomeWalkCell(start, mask, cellSize, cols, rows);
  const targetCell = nearestHomeWalkCell(target, mask, cellSize, cols, rows);
  if (!startCell || !targetCell) return null;

  const key = (cell) => `${cell.x},${cell.y}`;
  const queue = [startCell];
  const cameFrom = new Map([[key(startCell), null]]);
  const neighbors = [
    { x: 1, y: 0 },
    { x: -1, y: 0 },
    { x: 0, y: 1 },
    { x: 0, y: -1 },
  ];
  let found = null;

  for (let head = 0; head < queue.length; head += 1) {
    const cell = queue[head];
    if (cell.x === targetCell.x && cell.y === targetCell.y) {
      found = cell;
      break;
    }

    for (const step of neighbors) {
      const next = { x: cell.x + step.x, y: cell.y + step.y };
      if (next.x < 0 || next.y < 0 || next.x >= cols || next.y >= rows) continue;
      const nextKey = key(next);
      if (cameFrom.has(nextKey) || !isHomeWalkCell(next, mask, cellSize)) continue;
      cameFrom.set(nextKey, cell);
      queue.push(next);
    }
  }

  if (!found) return null;

  const cells = [];
  for (let cell = found; cell; cell = cameFrom.get(key(cell))) cells.push(cell);
  cells.reverse();

  const path = [];
  let lastDirection = null;
  for (let index = 1; index < cells.length; index += 1) {
    const prev = cells[index - 1];
    const cell = cells[index];
    const direction = `${Math.sign(cell.x - prev.x)},${Math.sign(cell.y - prev.y)}`;
    if (lastDirection && direction === lastDirection && index < cells.length - 1) continue;
    path.push(homeWalkCellCenter(cell, mask, cellSize));
    lastDirection = direction;
  }
  path.push(target);
  return path;
}

function nearestHomeWalkCell(point, mask, cellSize, cols, rows) {
  const base = {
    x: clamp(Math.floor(point.x / cellSize), 0, cols - 1),
    y: clamp(Math.floor(point.y / cellSize), 0, rows - 1),
  };

  for (let radius = 0; radius <= 5; radius += 1) {
    for (let y = base.y - radius; y <= base.y + radius; y += 1) {
      for (let x = base.x - radius; x <= base.x + radius; x += 1) {
        const cell = { x, y };
        if (x < 0 || y < 0 || x >= cols || y >= rows) continue;
        if (isHomeWalkCell(cell, mask, cellSize)) return cell;
      }
    }
  }

  return null;
}

function isHomeWalkCell(cell, mask, cellSize) {
  const point = homeWalkCellCenter(cell, mask, cellSize);
  return pointInHomeWalkMask(point.x, point.y, mask);
}

function homeWalkCellCenter(cell, mask, cellSize) {
  return {
    x: clamp(cell.x * cellSize + cellSize / 2, 0, mask.width - 1),
    y: clamp(cell.y * cellSize + cellSize / 2, 0, mask.height - 1),
  };
}

function resetForestZombieHome() {
  forestZombieHome.x = homeQuestPoints.forestZombie.startX;
  forestZombieHome.y = homeQuestPoints.forestZombie.startY;
  forestZombieHome.dir = "down";
  forestZombieHome.facing = 1;
  forestZombieHome.moveClock = 0;
  forestZombieHome.wait = 0;
  forestZombieHome.routeIndex = 0;
  forestZombieHome.hitClock = 0;
  forestZombieHome.state = "walk";
  forestZombieHome.stateTime = 0;
  forestZombieHome.pulse = 0;
  forestZombieHome.walkDistance = 0;
}

function isForestZombieVisible() {
  return state.homeLocation === "forest2" && !state.forestZombieDefeated;
}

function updateForestZombieHome(dt) {
  if (!isForestZombieVisible()) return;

  forestZombieHome.stateTime += dt;
  forestZombieHome.pulse += dt;

  const target = homeQuestPoints.forestZombie.patrol[forestZombieHome.routeIndex];
  const dx = target.x - forestZombieHome.x;
  const dy = target.y - forestZombieHome.y;
  const distance = Math.hypot(dx, dy);
  if (distance < 6) {
    forestZombieHome.routeIndex = (forestZombieHome.routeIndex + 1) % homeQuestPoints.forestZombie.patrol.length;
    forestZombieHome.moveClock = 0;
    return;
  }

  const nx = dx / distance;
  const ny = dy / distance;
  const moved = moveHomeActor(forestZombieHome, nx * HOME_FOREST_ZOMBIE_PATROL_SPEED * dt, ny * HOME_FOREST_ZOMBIE_PATROL_SPEED * dt, "forest2");
  forestZombieHome.moveClock = moved ? forestZombieHome.moveClock + dt : 0;
  if (moved) forestZombieHome.walkDistance += HOME_FOREST_ZOMBIE_PATROL_SPEED * dt;
  setZombieDirection(forestZombieHome, nx, ny);
}

function defeatForestZombie() {
  if (state.forestZombieDefeated) return;
  state.forestZombieDefeated = true;
  forestZombieHome.state = "dying";
  forestZombieHome.stateTime = 0;
  showHomeMessage("homeForestZombieDefeated", 2.4);
  playRandomZombieDeath();
}

function resetStrangePeasantHome() {
  strangePeasantHome.x = homeQuestPoints.strangePeasant.startX;
  strangePeasantHome.y = homeQuestPoints.strangePeasant.startY;
  strangePeasantHome.dir = "right";
  strangePeasantHome.facing = -1;
  strangePeasantHome.moveClock = 0;
  strangePeasantHome.isMoving = false;
  strangePeasantHome.wait = 0.8;
  strangePeasantHome.routeIndex = 1;
}

function isStrangePeasantVisible() {
  return state.homeLocation === "daskwood"
    && state.magicFlaskQuestStatus !== "returnToPeasant"
    && state.magicFlaskQuestStatus !== "complete";
}

function shouldShowPeasantSkeleton() {
  return state.homeLocation === "daskwood"
    && (state.magicFlaskQuestStatus === "returnToPeasant" || state.magicFlaskQuestStatus === "complete");
}

function updateStrangePeasantHome(dt) {
  if (!isStrangePeasantVisible()) return;

  if (strangePeasantHome.wait > 0) {
    strangePeasantHome.wait = Math.max(0, strangePeasantHome.wait - dt);
    strangePeasantHome.moveClock = 0;
    return;
  }

  const target = homeQuestPoints.strangePeasant.patrol[strangePeasantHome.routeIndex];
  const dx = target.x - strangePeasantHome.x;
  const dy = target.y - strangePeasantHome.y;
  const distance = Math.hypot(dx, dy);

  const step = HOME_PEASANT_PATROL_SPEED * dt;
  if (distance <= step) {
    strangePeasantHome.x = target.x;
    strangePeasantHome.y = target.y;
    strangePeasantHome.wait = target.wait || 0.7;
    strangePeasantHome.routeIndex = (strangePeasantHome.routeIndex + 1) % homeQuestPoints.strangePeasant.patrol.length;
    strangePeasantHome.moveClock = 0;
    strangePeasantHome.isMoving = false;
    return;
  }

  const nx = dx / distance;
  const ny = dy / distance;
  const oldX = strangePeasantHome.x, oldY = strangePeasantHome.y;
  moveHomeActor(strangePeasantHome, nx * step, ny * step, "daskwood");
  const travelled = Math.hypot(strangePeasantHome.x - oldX, strangePeasantHome.y - oldY);
  strangePeasantHome.isMoving = travelled > 0.001;
  strangePeasantHome.moveClock += travelled / HOME_PEASANT_PATROL_SPEED;
  setHomeNpcDirection(strangePeasantHome, nx, ny);
}

function resetZombieGrannyHome() {
  zombieGrannyHome.x = homeQuestPoints.zombieGranny.startX;
  zombieGrannyHome.y = homeQuestPoints.zombieGranny.startY;
  zombieGrannyHome.dir = "right";
  zombieGrannyHome.facing = -1;
  zombieGrannyHome.moveClock = 0;
  zombieGrannyHome.wait = 1.1;
  zombieGrannyHome.routeIndex = 1;
}

function isZombieGrannyVisible() {
  return state.homeLocation === "daskwoodHouse";
}

function updateZombieGrannyHome(dt) {
  if (!isZombieGrannyVisible()) return;

  if (zombieGrannyHome.wait > 0) {
    zombieGrannyHome.wait = Math.max(0, zombieGrannyHome.wait - dt);
    zombieGrannyHome.moveClock = 0;
    return;
  }

  const target = homeQuestPoints.zombieGranny.patrol[zombieGrannyHome.routeIndex];
  const dx = target.x - zombieGrannyHome.x;
  const dy = target.y - zombieGrannyHome.y;
  const distance = Math.hypot(dx, dy);

  if (distance < 5) {
    zombieGrannyHome.x = target.x;
    zombieGrannyHome.y = target.y;
    zombieGrannyHome.wait = target.wait || 0.9;
    zombieGrannyHome.routeIndex = (zombieGrannyHome.routeIndex + 1) % homeQuestPoints.zombieGranny.patrol.length;
    zombieGrannyHome.moveClock = 0;
    return;
  }

  const nx = dx / distance;
  const ny = dy / distance;
  const moved = moveHomeActor(zombieGrannyHome, nx * HOME_ZOMBIE_GRANNY_PATROL_SPEED * dt, ny * HOME_ZOMBIE_GRANNY_PATROL_SPEED * dt, "daskwoodHouse");
  zombieGrannyHome.moveClock = moved ? zombieGrannyHome.moveClock + dt : 0;
  setHomeNpcDirection(zombieGrannyHome, nx, ny);
}

function moveGrimgoldToward(targetX, targetY, dt) {
  const dx = targetX - grimgoldHome.x;
  const dy = targetY - grimgoldHome.y;
  const distance = Math.hypot(dx, dy);
  if (distance < 4) {
    grimgoldHome.x = targetX;
    grimgoldHome.y = targetY;
    return true;
  }

  const speed = 108;
  const step = Math.min(distance, speed * dt);
  const nx = dx / distance;
  const ny = dy / distance;
  grimgoldHome.x += nx * step;
  grimgoldHome.y += ny * step;
  grimgoldHome.moveClock += dt;
  setHomeNpcDirection(grimgoldHome, nx, ny);
  return false;
}

function startGrimgoldLeaving() {
  state.doorQuestStatus = "leaving";
  grimgoldHome.dir = "down";
  grimgoldHome.moveClock = 0;
}

function takeTravelGear() {
  if (state.doorQuestStatus !== "travelPrep") return;

  state.homeMirielOutfit = "combat";
  player.idleClock = 0;
  player.armorGesture = null;
  state.doorQuestStatus = "armed";
  showHomeMessage(state.katarinaFarewellPending ? "homeFarewellReminder" : "homeGearTaken", 2.8);
  autosaveGame("road_quest_started");
}

function movePlayer(dx, dy) {
  if (villageV2 && isDaskwoodVillageCombat()) {
    moveHomeActorWithSoftSlide(player, dx, dy, COMBAT_LOCATION_DASKWOOD_VILLAGE);
    return;
  }
  const stepLen = Math.hypot(dx, dy);
  if (stepLen < 0.0001) return;

  const mapW = currentCombatMapWidth();
  const mapH = currentCombatMapHeight();
  const tunnelRoomIndex = currentTunnelRoomIndex();
  const canStepTo = (x, y) => {
    if (tunnelRoomIndex===1 && y<326 && x>=185 && x<=1460) return false;
    if (isTwinBladesCombat() && !state.twinBladesCleared && x>1554) return false;
    if (tunnelRoomIndex >= 0 && !state.tunnelRoomsCleared[tunnelRoomIndex] && x > 1545) return false;
    if (isCastleThresholdCombat() && state.castleThresholdDoorClosed && x < 150) return false;
    return isWalkablePoint(x, y);
  };

  const nextX = clamp(player.x + dx, 24, mapW - 24);
  const nextY = clamp(player.y + dy, 24, mapH - 24);
  if (canStepTo(nextX, nextY)) {
    player.x = nextX;
    player.y = nextY;
    return;
  }

  // Smooth angled wall-sliding along isometric houses, fences, and curved masks.
  for (const angle of HOME_NAV_SLIDE_ANGLES) {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    const retain = Math.max(0.5, Math.cos(angle * 0.55));
    const rx = (dx * c - dy * s) * retain;
    const ry = (dx * s + dy * c) * retain;
    const cx = clamp(player.x + rx, 24, mapW - 24);
    const cy = clamp(player.y + ry, 24, mapH - 24);
    if (canStepTo(cx, cy)) {
      player.x = cx;
      player.y = cy;
      return;
    }
  }

  if (canStepTo(nextX, player.y)) player.x = nextX;
  if (canStepTo(player.x, nextY)) player.y = nextY;
}

function updateArrows(dt) {
  for (const arrow of arrows) {
    arrow.x += arrow.vx * dt;
    arrow.y += arrow.vy * dt;
    arrow.life -= dt;

    if (isDeadBarracksCombat() && barracksArmor.hitShot(arrow,dt)) {
      arrow.life = 0;
      continue;
    }

    if (isDaskwoodVillageCombat() && arrowHitsDaskwoodVillageBlocker(arrow)) {
      arrow.life = 0;
      continue;
    }

    if (isDaskwoodBarnCombat() && arrowHitsDaskwoodBarnDoor(arrow)) {
      hitDaskwoodBarnDoor(arrow);
      arrow.life = 0;
      continue;
    }

    const cryptBrazier = cryptBrazierHitByArrow(arrow);
    if (cryptBrazier) {
      lightCryptBrazier(cryptBrazier.index, arrow);
      arrow.life = 0;
      continue;
    }

    if (!isDaskwoodExplorationCombat() && !isCryptCombat() && treeCanBeHit() && arrowHitsTree(arrow)) {
      if (arrow.type === "fire") {
        damageTree();
      }
      arrow.life = 0;
      continue;
    }

    const headmanCrystal = headmanCrystalHitByArrow(arrow);
    if (headmanCrystal) {
      hitHeadmanCrystal(headmanCrystal, arrow);
      arrow.life = 0;
      continue;
    }

    const necromancerAnchor = necromancerAnchorHitByArrow(arrow);
    if (necromancerAnchor) {
      hitNecromancerAnchor(necromancerAnchor, arrow);
      arrow.life = 0;
      continue;
    }

    for (const zombie of zombies) {
      if (!isZombieTargetable(zombie)) continue;
      if (zombie.kind==="galleryBone" && arrow.type==="light") continue;
      if (zombie.kind === "spirit" && zombie.state === "spiritDiveTelegraph") continue;
      if (arrow.hitTargets?.has(zombie.id)) continue;

      if (zombie.kind === "mainNecromancer" && zombie.state === "lifeDrain" && arrow.type === "light") {
        const insideDrainSilhouette = Math.abs(arrow.x - zombie.x) <= 82
          && arrow.y >= zombie.y - 188
          && arrow.y <= zombie.y + 20;
        if (insideDrainSilhouette) {
          arrow.life = 0;
          interruptNecromancerLifeDrain(zombie);
          break;
        }
      }

      const hitY = zombie.y + ARROW_HIT_Y_OFFSET;
      const guardianSilhouetteHit = zombie.kind === "spiritGuardian"
        && Math.abs(zombie.x - arrow.x) <= 92
        && arrow.y >= zombie.y - 178
        && arrow.y <= zombie.y + 18;
      const daggerHit = zombie.kind==="daggerWraith" && Math.abs(zombie.x-arrow.x)<32 &&
        arrow.y>=zombie.y-(zombie.exposed>0?96:84) && arrow.y<=zombie.y+4;
      if (daggerHit || guardianSilhouetteHit || Math.hypot(zombie.x - arrow.x, hitY - arrow.y) < zombie.hitRadius) {
        if (zombie.kind==="bogArcher") {
          if (bogArchers.absorb(zombie,arrow)) {arrow.life=0;break;}
          if (arrow.type==="light") continue;
          if (arrow.type==="power") zombie.stunTime=2;
        }
        if (zombie.kind==="daggerWraith" && (arrow.type==="light" || zombie.exposed<=0)) {
          if (!arrow.hitTargets) arrow.hitTargets=new Set();
          arrow.hitTargets.add(zombie.id);
          if (arrow.type==="light") {
            twinBlades.light(zombie);
          } else {
            zombie.blockFlash=.18;
            if(state.levelMessageTime<=.2) showLevelMessage(t("twinBladesShield"),1.5);
            playImpact("bone",.46);
          }
          if (!arrow.piercing || arrow.hitTargets.size >= (arrow.maxHits || Infinity)) {
            arrow.life=0;
            break;
          }
          continue;
        }
        if (zombie.kind === "spiritGuardian" && developerScene?.startsWith("cryptTunnelDuel")) {
          zombie.debugArrowContacts = (zombie.debugArrowContacts || 0) + 1;
          zombie.debugLastArrowType = arrow.type;
        }
        const gain = arrow.hitTargets?.size ? 0.6 : 1;
        const spectralEnemy = isSpectralEnemy(zombie);
        const materializedTunnelGuardian = zombie.kind === "spiritGuardian"
          && currentTunnelRoomIndex() >= 0
          && zombie.materialized;
        const spectralIntangible = spectralEnemy && !materializedTunnelGuardian;
        if (zombie.kind === "deathKnight" && (arrow.type === "fire" || arrow.type === "fireSkill")) {
          zombie.hit = 0.10;
          zombie.blockFlash = 0.26;
          if (!arrow.hitTargets) arrow.hitTargets = new Set();
          arrow.hitTargets.add(zombie.id);
          if (state.levelMessageTime <= 0.2) showLevelMessage(t("deathKnightFireImmune"), 1.6);
          playImpact("shield", 0.72);
          continue;
        }

        if (zombie.kind === "deathKnight" && arrow.type === "power") {
          knockBackSpirit(zombie, arrow, DEATH_KNIGHT_POWER_KNOCKBACK);
        }

        if (spectralIntangible && (arrow.type === "fire" || arrow.type === "fireSkill")) {
          if (state.levelMessageTime <= 0.2) showLevelMessage(t("spiritFirePassesThrough"), 1.5);
          continue;
        }

        if (zombie.kind === "skeletonShield") {
          if (arrow.type === "power") {
            arrow.life = 0;
            stunAndDisplaceSkeletonShield(zombie, arrow);
            break;
          }
          const formationActive = Boolean(activeAmbushArcher(zombie.linkedArcherId));
          const vulnerableFlank = !formationActive
            && zombie.stunTime > 0
            && skeletonShieldFlankIsOpen(zombie);
          if (!vulnerableFlank) {
            arrow.life = 0;
            zombie.hit = 0.12;
            zombie.blockFlash = 0.32;
            if (state.levelMessageTime <= 0.2) {
              showLevelMessage(t(formationActive ? "cryptShieldFormation" : "cryptShieldFlank"), 1.55);
            }
            playImpact("shield", 0.82);
            break;
          }
        }

        if (zombie.kind === "spiritGuardian" && activeOrdinarySpiritCount() > 0) {
          arrow.life = 0;
          zombie.blockFlash = 0.30;
          if (state.levelMessageTime <= 0.2) showLevelMessage(t("tunnelGuardianWard"), 1.8);
          if (zombie.roomIndex === 2) playImpact("ward", 0.74 * gain);
          else playSfx(metalBlockSound, 0.44);
          break;
        }

        if (
          zombie.kind === "spiritGuardian"
          && currentTunnelRoomIndex() >= 0
          && !zombie.materialized
        ) {
          arrow.life = 0;
          if (arrow.type === "light") {
            materializeSpectralGuardian(zombie, gain);
          } else {
            zombie.blockFlash = 0.28;
            if (state.levelMessageTime <= 0.2) showLevelMessage(t("tunnelGuardianVeil"), 1.7);
            if (zombie.roomIndex === 2) playImpact("veil", 0.82 * gain);
            else playRandomSfx(magicShieldSounds, 0.48);
          }
          break;
        }

        if (spectralIntangible && arrow.type === "normal") {
          zombie.hit = 0.14;
          const slowTime = currentTunnelRoomIndex() >= 0 ? TUNNEL_SPIRIT_NORMAL_SLOW_TIME : SPIRIT_NORMAL_SLOW_TIME;
          zombie.slowTime = Math.max(zombie.slowTime || 0, slowTime);
          arrow.life = 0;
          if (state.levelMessageTime <= 0.2) showLevelMessage(t("spiritArrowSlows"), 1.5);
          break;
        }

        if (spectralIntangible && arrow.type === "power") {
          zombie.hit = 0.22;
          const tunnelSpirit = currentTunnelRoomIndex() >= 0;
          zombie.stunTime = Math.max(
            zombie.stunTime || 0,
            tunnelSpirit ? TUNNEL_SPIRIT_POWER_STUN_TIME : SPIRIT_POWER_STUN_TIME
          );
          knockBackSpirit(zombie, arrow, tunnelSpirit ? TUNNEL_SPIRIT_POWER_KNOCKBACK : SPIRIT_POWER_KNOCKBACK);
          if (!arrow.hitTargets) arrow.hitTargets = new Set();
          arrow.hitTargets.add(zombie.id);
          if (arrow.hitTargets.size >= (arrow.maxHits || Infinity)) arrow.life = 0;
          if (state.levelMessageTime <= 0.2) showLevelMessage(t("spiritPowerStunned"), 1.7);
          if (arrow.life <= 0) break;
          continue;
        }

        if (zombie.kind === "headmanBoss" && headmanShieldActive()) {
          arrow.life = 0;
          zombie.blockFlash = 0.24;
          if (state.levelMessageTime <= 0.2) showLevelMessage(t("headmanShieldActive"), 1.6);
          playRandomSfx(magicShieldSounds, 0.62);
          break;
        }

        if (zombie.kind === "mainNecromancer" && necromancerShieldActive()) {
          arrow.life = 0;
          zombie.blockFlash = 0.24;
          zombie.hit = 0.12;
          if (state.levelMessageTime <= 0.2) showLevelMessage(t("necromancerObjectiveAnchors"), 1.3);
          playRandomSfx(magicShieldSounds, 0.62);
          break;
        }

        if (zombie.kind === "mainNecromancer" && zombie.soulBurstShield) {
          arrow.life = 0;
          zombie.blockFlash = 0.24;
          zombie.hit = 0.10;
          if (state.levelMessageTime <= 0.2) showLevelMessage(t("necromancerBurstWarning"), 1.3);
          playRandomSfx(magicShieldSounds, 0.60);
          break;
        }

        if (zombie.kind === "mainNecromancer" && state.necromancerPhase === 3 && !zombie.materialized) {
          if (arrow.type === "light") {
            arrow.life = 0;
            materializeNecromancer(zombie);
            break;
          }
          zombie.hit = 0.08;
          zombie.blockFlash = 0.18;
          if (!arrow.hitTargets) arrow.hitTargets = new Set();
          arrow.hitTargets.add(zombie.id);
          if (state.levelMessageTime <= 0.2) showLevelMessage(t("necromancerObjectiveVeil"), 1.5);
          continue;
        }

        if (zombie.kind === "boss" && (zombie.state === "summon" || zombie.summonWardActive)) {
          transferClearingBossDamage(zombie, arrow);
          arrow.life = 0;
          zombie.hit = 0.10;
          zombie.blockFlash = 0.30;
          if (state.levelMessageTime <= 0.2) showLevelMessage(t("bossSummonWard"), 1.4);
          playRandomSfx(magicShieldSounds, 0.54);
          break;
        }

        const openRange = zombie.kind === "boss" ? BOSS_BLOCK_OPEN_RANGE : ZOMBIE_ATTACK_RANGE;
        const bruteIsOpen = Math.hypot(player.x - zombie.x, player.y - zombie.y) < openRange;
        const bossGuarded = zombie.kind === "boss" && !bruteIsOpen && clearingBossGuardActive(zombie);
        if (bossGuarded && arrow.type === "power") {
          zombie.guardBrokenTime = BOSS_GUARD_BREAK_TIME;
          zombie.stunTime = BOSS_GUARD_STUN_TIME;
          zombie.actionTime = 0;
          zombie.state = "stunned";
          zombie.stateTime = 0;
          zombie.blockFlash = 0.46;
          zombie.attackCooldown = Math.max(zombie.attackCooldown || 0, 1.1);
          showLevelMessage(t("bossGuardBroken"), 1.35);
          playImpact("shield", 0.94);
        }
        const bossCanBlock = bossGuarded && arrow.type === "normal";
        if ((zombie.canBlock && zombie.kind !== "skeletonShield" && arrow.type === "normal" && !bruteIsOpen && !(zombie.stunTime > 0)) || bossCanBlock) {
          arrow.life = 0;
          zombie.hit = 0.12;
          zombie.blockFlash = 0.28;
          playImpact("shield", 0.82);
          break;
        }
        zombie.hit = 0.22;
        const dealtDamage = arrowDamageForTarget(arrow, zombie);
        zombie.hp -= dealtDamage;
        if (dealtDamage > 0) {
          // Keep a piercing shot through a group from drowning out the other effects.
          if (zombie.roomIndex === 2 && zombie.kind === "spiritGuardian") playImpact("guardianHit", 0.76 * gain);
          if (zombie.roomIndex === 2 && zombie.kind === "spirit" && zombie.hp > 0) playImpact("soulHurt", 0.53 * gain);
          if (zombie.kind==="galleryBone" && arrow.type==="power" && zombie.hp>0) {
            zombie.state="reel";
            zombie.stateTime=0;
          }
          if (zombie.kind === "skeletonShield" || zombie.kind === "skeletonArcher" || zombie.kind === "daggerWraith" || zombie.kind==="galleryBone") {
            playImpact("bone", 0.64 * gain);
          } else if (zombie.kind === "deathKnight" || zombie.kind === "arcaneKnight") {
            playImpact("armor", 0.50 * gain);
          }
        }
        feel(arrow.type === "power" ? "medium" : "small");
        if (zombie.kind === "headmanBoss" && zombie.hp > 0) interruptHeadmanRitual(zombie, arrow);
        if (zombie.kind === "spiritGuardian" && developerScene?.startsWith("cryptTunnelDuel")) {
          zombie.debugDamageHits = (zombie.debugDamageHits || 0) + 1;
          zombie.debugLastDamage = dealtDamage;
        }
        if (zombie.hp > 0) playCastleEnemyHurt(zombie, gain);
        if (!arrow.hitTargets) arrow.hitTargets = new Set();
        arrow.hitTargets.add(zombie.id);
        if (arrow.type === "light" && zombie.kind === "spirit" && zombie.hp <= 0) {
          arrow.spiritsHit = (arrow.spiritsHit || 0) + 1;
          if (arrow.spiritsHit >= LIGHT_ARROW_SPIRITS_ACHIEVEMENT) achievements.unlock("ghostTrain");
        }
        if (!arrow.piercing || arrow.hitTargets.size >= (arrow.maxHits || Infinity)) arrow.life = 0;
        if (zombie.kind === "mainNecromancer" && state.necromancerPhase === 2 && zombie.hp <= NECROMANCER_VEIL_THRESHOLD) {
          beginNecromancerVeilPhase(zombie);
        } else if (zombie.hp <= 0) {
          killZombie(zombie, gain);
        }
        if (arrow.life <= 0) break;
      }
    }
  }

  for (let index = arrows.length - 1; index >= 0; index -= 1) {
    const arrow = arrows[index];
    if (arrow.life <= 0 || arrow.x < 0 || arrow.y < 0 || arrow.x > currentCombatMapWidth() || arrow.y > currentCombatMapHeight()) {
      arrows.splice(index, 1);
    }
  }
}

function isSpectralEnemy(zombie) {
  return zombie.kind === "spirit" || zombie.kind === "spiritGuardian";
}

function knockBackSpirit(spirit, arrow, distance) {
  const length = Math.hypot(arrow.vx, arrow.vy) || 1;
  const nx = arrow.vx / length;
  const ny = arrow.vy / length;
  const steps = 6;
  for (let step = 0; step < steps; step += 1) {
    moveZombie(spirit, nx * distance / steps, ny * distance / steps);
  }
}

function stunAndDisplaceSkeletonShield(shield, arrow) {
  const length = Math.hypot(arrow.vx, arrow.vy) || 1;
  const nx = arrow.vx / length;
  const ny = arrow.vy / length;
  const sideSign = shield.formationSlot || (shield.id % 2 === 0 ? 1 : -1);
  const shoveX = -ny * sideSign;
  const shoveY = nx * sideSign;
  const steps = 10;
  for (let step = 0; step < steps; step += 1) {
    if (!moveZombie(shield, shoveX * SKELETON_SHIELD_POWER_SHOVE / steps, shoveY * SKELETON_SHIELD_POWER_SHOVE / steps)) break;
  }
  shield.stunTime = Math.max(shield.stunTime || 0, SKELETON_SHIELD_STUN_TIME);
  shield.state = "stunned";
  shield.stateTime = 0;
  shield.actionTime = 0;
  shield.actionTriggered = false;
  shield.blockFlash = 0.46;
  const archer = activeAmbushArcher(shield.linkedArcherId);
  if (archer) archer.coverDisruptedTime = Math.max(archer.coverDisruptedTime || 0, SKELETON_SHIELD_STUN_TIME - 0.18);
  playImpact("shield", 0.98);
}

function skeletonShieldFlankIsOpen(shield) {
  const dx = player.x - shield.x;
  const dy = player.y - shield.y;
  const distance = Math.hypot(dx, dy) || 1;
  const toPlayerX = dx / distance;
  const toPlayerY = dy / distance;
  const guardX = Number.isFinite(shield.guardDirX) ? shield.guardDirX : toPlayerX;
  const guardY = Number.isFinite(shield.guardDirY) ? shield.guardDirY : toPlayerY;
  return toPlayerX * guardX + toPlayerY * guardY < 0.42;
}

function arrowHitsDaskwoodVillageBlocker(arrow) {
  if (villageV2) return !pointInHomeWalkMask(arrow.x,arrow.y,villageV2);
  return DASKWOOD_VILLAGE_OVERLAYS.some((overlay) => {
    if (!overlay.blocksArrows) return false;
    return overlay.hitbox && pointInRect(arrow.x, arrow.y, overlay.hitbox);
  });
}

function arrowHitsDaskwoodBarnDoor(arrow) {
  return state.barnEncounterStatus === "fight"
    && state.barnDoorHp > 0
    && pointInRect(arrow.x, arrow.y, DASKWOOD_BARN_DOOR_TARGET);
}

function hitDaskwoodBarnDoor(arrow) {
  state.barnDoorHitFlash = 0.18;
  if (arrow.type !== "power") {
    return;
  }

  state.barnDoorHp = Math.max(0, state.barnDoorHp - 1);
  if (state.barnDoorHp <= 0) {
    showLevelMessage(t("barnDoorBroken"), 2.0);
  }
}

function cryptBrazierHitByArrow(arrow) {
  if (
    !isCryptBrazierCombat()
    || state.cryptAmbushStatus !== "locked"
    || state.cryptBrazierFailureTime > 0
  ) return null;
  return CRYPT_BRAZIERS
    .map((brazier, index) => ({ ...brazier, index }))
    .find((brazier) => (
      !state.cryptBrazierLit[brazier.index]
      && Math.hypot(brazier.x - arrow.x, brazier.y - 18 - arrow.y) <= 70
    )) || null;
}

function lightCryptBrazier(index, arrow) {
  if (arrow.type !== "fireSkill") {
    if (state.levelMessageTime <= 0.2) showLevelMessage(t("cryptBrazierFireOnly"), 1.6);
    return;
  }

  const expectedIndex = CRYPT_BRAZIER_SEQUENCE[state.cryptBrazierProgress];
  state.cryptBrazierLit[index] = true;
  if (index !== expectedIndex) {
    state.cryptBrazierProgress = 0;
    state.cryptBrazierFailureTime = 0.48;
    const risen = cryptGraves.wake();
    showLevelMessage(t(risen ? "cryptBrazierMistake" : "cryptBrazierTombsEmpty"), 2.8);
    return;
  }

  state.cryptBrazierProgress += 1;
  if (state.cryptBrazierProgress >= CRYPT_BRAZIER_SEQUENCE.length) {
    state.cryptAmbushStatus = state.cryptAmbushStatus === "locked" ? "ready" : state.cryptAmbushStatus;
    showLevelMessage(t("cryptBrazierSolved"), 2.8);
  } else {
    showLevelMessage(t("cryptBrazierLit"), 1.4);
  }
}

function headmanCrystalHitByArrow(arrow) {
  if (!isDaskwoodTownHallCombat() || headmanCrystals.length === 0) return null;
  return headmanCrystals.find((crystal) => (
    crystal.hp > 0
    && Math.hypot(crystal.x - arrow.x, crystal.y - 12 - arrow.y) <= HEADMAN_CRYSTAL_HIT_RADIUS
  )) || null;
}

function hitHeadmanCrystal(crystal, arrow) {
  crystal.hitFlash = 0.18;
  if (arrow.type !== "power") {
    if (state.levelMessageTime <= 0.2) showLevelMessage(t("headmanCrystalPowerOnly"), 1.6);
    playRandomSfx(castleMagicRingSounds, 0.62);
    return;
  }

  crystal.hp = Math.max(0, crystal.hp - HEADMAN_CRYSTAL_POWER_DAMAGE);
  playRandomSfx(castleMagicRingSounds, 0.72);
  if (crystal.hp <= 0) {
    // Reward a successful crystal hit; misses retain the normal cooldown.
    player.powerShotCooldown = 0;
    showLevelMessage(t("headmanCrystalBroken"), 1.6);
  }
}

function necromancerAnchorHitByArrow(arrow) {
  if (!isNecromancerHallCombat() || state.necromancerPhase !== 1) return null;
  return necromancerAnchors.find((anchor) => (
    !anchor.broken
    && Math.hypot(anchor.x - arrow.x, anchor.y - 12 - arrow.y) <= NECROMANCER_ANCHOR_HIT_RADIUS
  )) || null;
}

function hitNecromancerAnchor(anchor, arrow) {
  anchor.hitFlash = 0.18;
  const fireArrow = arrow.type === "fire" || arrow.type === "fireSkill";
  const correct = anchor.type === "bone"
    ? arrow.type === "power"
    : anchor.type === "blood"
      ? fireArrow
      : arrow.type === "light";
  if (!correct) {
    showLevelMessage(t(`necromancerAnchor_${anchor.type}`), 2.2);
    playRandomSfx(magicShieldSounds, 0.54);
    return;
  }

  anchor.hp = Math.max(0, anchor.hp - 1);
  playRandomSfx(castleMagicRingSounds, 0.74);
  if (anchor.hp <= 0) {
    anchor.broken = true;
    // Completing the ritual is a skill check, not a cooldown tax.
    if (anchor.type === "bone") player.powerShotCooldown = 0;
    const captiveBoss = zombies.find(z => z.kind === "mainNecromancer");
    if (captiveBoss) {
      captiveBoss.lotanariGesture = 4;
      captiveBoss.lotanariResponse = 1.4;
    }
    if (anchor.type === "blood") player.fireArrowSkillCooldown = 0;
    if (anchor.type === "ghost") player.lightArrowSkillCooldown = 0;
    state.necromancerPhase = necromancerAnchors.every((item) => item.broken) ? 2 : 1;
    if (state.necromancerPhase === 2) beginNecromancerSecondPhase();
    if (state.necromancerPhase === 2) showLevelMessage(t("necromancerDuel"), 3);
    else showLevelMessage(t("necromancerAnchorBroken"), 1.5);
  }
}

function necromancerShieldActive() {
  return isNecromancerHallCombat()
    && state.necromancerPhase === 1
    && necromancerAnchors.some((anchor) => !anchor.broken);
}

function beginNecromancerSecondPhase() {
  const boss = zombies.find((zombie) => zombie.kind === "mainNecromancer");
  if (!boss) return;
  playBossVoice(boss, "phase");
  boss.canBlock = false;
  boss.state = "walk";
  boss.soulBurstShield = false;
  boss.pendingTeleport = false;
  boss.attackSequenceIndex = -1;
  boss.actionTime = 0;
  boss.actionTriggered = false;
  boss.attackCooldown = 0.9;
  boss.openTime = NECROMANCER_PHASE_TWO_OPEN_TIME;
  player.lightArrowSkillCooldown = 0;
  boss.teleportFlash = 0.5;
  necromancerSoulSpearLines.length = 0;
  necromancerGraveHands.length = 0;
  necromancerDeathWaves.length = 0;
  necromancerSoulBursts.length = 0;
  necromancerSoulFragments.length = 0;
  necromancerGraveTrapOrbs.length = 0;
}

function beginNecromancerVeilPhase(boss) {
  if (state.necromancerPhase >= 3) return;
  playBossVoice(boss, "phase");
  state.necromancerPhase = 3;
  boss.hp = Math.max(1, boss.hp);
  boss.actionTime = 0;
  boss.actionTriggered = false;
  boss.pendingTeleport = false;
  boss.materialized = false;
  boss.state = "walk";
  boss.stunTime = 0;
  boss.openTime = 0;
  boss.soulBurstShield = false;
  boss.attackSequenceIndex = -1;
  player.lightArrowSkillCooldown = 0;
  boss.canBlock = false;
  boss.attackCooldown = 0.9;
  necromancerSoulSpearLines.length = 0;
  necromancerGraveHands.length = 0;
  necromancerDeathWaves.length = 0;
  necromancerSoulBursts.length = 0;
  necromancerSoulFragments.length = 0;
  necromancerGraveTrapOrbs.length = 0;
  showLevelMessage(t("necromancerVeil"), 3);
}

function arrowDamageForTarget(arrow, zombie) {
  if (zombie.kind==="bogArcher" && (arrow.type==="light" || !bogArchers.exposed(zombie))) return 0;
  if (zombie.kind==="galleryBone" && (arrow.type==="light" || !isZombieTargetable(zombie))) return 0;
  if (zombie.kind==="daggerWraith" && (arrow.type==="light" || !zombie.exposed)) return 0;

  const bossTarget = zombie.kind === "boss" || zombie.kind === "headmanBoss" || zombie.kind === "mainNecromancer";
  if (zombie.kind === "deathKnight" && arrow.type === "normal") return 0.5;
  if (zombie.kind === "deathKnight" && (arrow.type === "fire" || arrow.type === "fireSkill")) return 0;
  // Bound souls hold on to each other: light wears them down instead of dispersing them at once.
  if (arrow.type === "light" && zombie.kind === "spirit" && zombie.roomIndex === 2) return LIGHT_ARROW_SKILL_DAMAGE;
  if (arrow.type === "light" && zombie.kind === "spirit") return LIGHT_ARROW_SPIRIT_DAMAGE;
  if (arrow.type === "light" && zombie.kind === "spiritGuardian") return LIGHT_ARROW_SPIRIT_DAMAGE;
  if (zombie.kind === "spiritGuardian" && zombie.materialized) return arrow.damage || 1;
  if (isSpectralEnemy(zombie)) return 0;
  if (arrow.type === "fire" && bossTarget) return FIRE_ARROW_BOSS_DAMAGE;
  if (arrow.type === "fireSkill" && bossTarget) return FIRE_ARROW_SKILL_BOSS_DAMAGE;
  return arrow.damage || 1;
}

function updatePowerShotCast(dt) {
  player.powerShotCastTime = Math.max(0, player.powerShotCastTime - dt);
  player.moveClock = 0;
  if (player.powerShotCastTime > 0) return;

  fireArrowInDirection(player.powerShotAimX, player.powerShotAimY, "power");
  player.powerShotCooldown = POWER_SHOT_COOLDOWN;
}

function updateZombies(dt) {
  for (const zombie of zombies) {
    zombie.stateTime += dt;
    if (zombie.steamTime>0) zombie.steamTime=Math.max(0,zombie.steamTime-dt);
    zombie.pulse += dt;
    if (zombie.lotanariResponse > 0) zombie.lotanariResponse = Math.max(0, zombie.lotanariResponse - dt);
    zombie.hit = Math.max(0, zombie.hit - dt);
    if (zombie.blockFlash > 0) zombie.blockFlash -= dt;
    if (zombie.slowTime > 0) zombie.slowTime = Math.max(0, zombie.slowTime - dt);
    if (zombie.stunTime > 0) zombie.stunTime = Math.max(0, zombie.stunTime - dt);
    if (zombie.audioHurtCooldown > 0) zombie.audioHurtCooldown = Math.max(0, zombie.audioHurtCooldown - dt);
    if (zombie.bossVoiceCooldown > 0) zombie.bossVoiceCooldown = Math.max(0, zombie.bossVoiceCooldown - dt);
    updateClearingChargeShoveMotion(zombie, dt);

    if (zombie.stateTime < 0) continue;

    if (zombie.state === "spawning") {
      if (zombie.grave) {
        cryptGraves.climb(zombie);
        continue;
      }
      if (zombie.stateTime > 1.15) {
        zombie.state = "walk";
        zombie.stateTime = 0;
        spawnHoles.push({ x: zombie.spawnX, y: zombie.spawnY, time: 2.4, kind: zombie.kind });
      }
      continue;
    }

    if (zombie.state === "dying" || zombie.state === "fallen") continue;

    if (zombie.stunTime > 0) {
      zombie.state = "stunned";
      continue;
    }

    if (zombie.kind === "boss") {
      updateBossZombie(zombie, dt);
      continue;
    }

    if (zombie.kind === "headmanBoss") {
      updateHeadmanBoss(zombie, dt);
      continue;
    }

    if (zombie.kind === "mainNecromancer") {
      const wasSpear = zombie.state === "soulSpear" && zombie.attackSequenceIndex !== 2;
      zombie.releaseTime = Math.max(0, (zombie.releaseTime || 0) - dt);
      updateMainNecromancer(zombie, dt);
      if (wasSpear && zombie.state === "walk") {
        zombie.releaseTime = .17;
        zombie.releasePose = zombie.dir === "right" ? "spearRight" : zombie.dir === "up" ? "spearUp" : "spearDown";
      }
      continue;
    }

    if (zombie.kind === "skeletonShield" || zombie.kind === "skeletonArcher") {
      const x = zombie.x, y = zombie.y;
      if (zombie.kind === "skeletonShield") updateSkeletonShield(zombie, dt);
      else updateSkeletonArcher(zombie, dt);
      const dx = zombie.x - x, dy = zombie.y - y;
      zombie.walkDistance += Math.hypot(dx, dy);
      zombie.backStep = dx * zombie.dirX + dy * zombie.dirY < 0;
      continue;
    }

    if (zombie.kind === "daggerWraith") {
      twinBlades.update(zombie,dt);
      continue;
    }
    if (zombie.kind==="bogArcher") {
      bogArchers.update(zombie,dt);
      continue;
    }
    if (zombie.kind==="galleryBone") {
      galleryBones.update(zombie,dt);
      continue;
    }
    if (zombie.kind === "spirit") {
      updateWanderingSpirit(zombie, dt);
      continue;
    }

    if (zombie.kind === "spiritGuardian") {
      updateSpectralGuardian(zombie, dt);
      continue;
    }

    if (zombie.kind === "deathKnight" || zombie.kind === "arcaneKnight") {
      const x = zombie.x, y = zombie.y;
      if (zombie.kind === "deathKnight") updateDeathKnight(zombie, dt);
      else updateArcaneKnight(zombie, dt);
      advanceBarracksPose(zombie, x, y);
      continue;
    }

    if (zombie.kind === "brute" && state.combatLocation === COMBAT_LOCATION_CLEARING) {
      const x = zombie.x, y = zombie.y;
      updateClearingShieldZombie(zombie, dt);
      advanceBrutePose(zombie, x, y, dt);
      continue;
    }

    const dx = player.x - zombie.x;
    const dy = player.y - zombie.y;
    const distance = Math.hypot(dx, dy) || 1;
    zombie.dirX = dx / distance;
    zombie.dirY = dy / distance;
    setZombieDirection(zombie, zombie.dirX, zombie.dirY);

    zombie.state = distance < ZOMBIE_ATTACK_RANGE ? "attack" : "walk";
    const speed = zombie.state === "attack" ? zombie.attackSpeed : zombie.walkSpeed;
    const fromX = zombie.x, fromY = zombie.y;
    moveZombie(zombie, zombie.dirX * speed * dt, zombie.dirY * speed * dt);
    if (zombie.kind === "brute") {
      advanceBrutePose(zombie, fromX, fromY, dt);
    } else if (zombie.kind === "pitchfork") {
      advanceFarmerPose(zombie, Math.hypot(zombie.x - fromX, zombie.y - fromY), distance, dt);
    } else if (zombie.kind === "normal") {
      zombie.walkDistance += Math.hypot(zombie.x - fromX, zombie.y - fromY);
      zombie.reachTime = distance < 58 ? (zombie.reachTime ?? 0) + dt : 0;
    }

    if (distance < 36 && player.hurtClock <= 0 && player.hp > 0) {
      if (zombie.kind === "pitchfork") {
        playRandomSfx(pitchforkActionSounds, 0.96);
        playRandomSfx(pitchforkWoodSwingSounds, 1.00);
        playRandomSfx(pitchforkMetalImpactSounds, 0.56);
      } else if (state.combatLocation === COMBAT_LOCATION_CLEARING && (zombie.kind === "normal" || zombie.kind === "brute")) {
        playRandomSfx(zombie.kind === "brute" ? headmanActionSounds : pitchforkActionSounds, zombie.kind === "brute" ? 0.72 : 0.84);
      }
      damagePlayerFromEnemy(1, 0.9);
    }
  }

  for (let index = zombies.length - 1; index >= 0; index -= 1) {
    if (zombies[index].state === "dying" && zombies[index].stateTime > 3.1) {
      zombies.splice(index, 1);
    }
  }
}

function updateWanderingSpirit(spirit, dt) {
  const slowFactor = spirit.slowTime > 0 ? SPIRIT_NORMAL_SLOW_FACTOR : 1;
  if (isLowerCatacombCombat() && player.y > 755) {
    const targetX = spirit.spawnX + Math.sin(spirit.pulse * 0.72 + spirit.id * 1.3) * 34;
    const targetY = spirit.spawnY + Math.cos(spirit.pulse * 0.58 + spirit.id * 0.9) * 22;
    const dx = targetX - spirit.x;
    const dy = targetY - spirit.y;
    const distance = Math.hypot(dx, dy) || 1;
    spirit.dirX = dx / distance;
    spirit.dirY = dy / distance;
    spirit.state = "walk";
    setZombieDirection(spirit, spirit.dirX, spirit.dirY);
    moveZombie(spirit, spirit.dirX * SPIRIT_WALK_SPEED * 0.42 * slowFactor * dt, spirit.dirY * SPIRIT_WALK_SPEED * 0.42 * slowFactor * dt);
    return;
  }

  if (spirit.roomIndex >= 0) {
    updateTunnelSpirit(spirit, dt, slowFactor);
    return;
  }

  const dx = player.x - spirit.x;
  const dy = player.y - spirit.y;
  const distance = Math.hypot(dx, dy) || 1;
  spirit.dirX = dx / distance;
  spirit.dirY = dy / distance;
  setZombieDirection(spirit, spirit.dirX, spirit.dirY);
  spirit.state = distance < 165 ? "attack" : "walk";
  const speed = spirit.state === "attack" ? spirit.attackSpeed : spirit.walkSpeed;
  moveZombie(spirit, spirit.dirX * speed * slowFactor * dt, spirit.dirY * speed * slowFactor * dt);

  if (distance < 42 && player.hurtClock <= 0 && player.hp > 0) {
    damagePlayerFromEnemy(1, 1.0, "spectral");
  }
}

function tunnelSpiritAbilityInProgress(exceptSpirit = null) {
  return zombies.some((enemy) => (
    enemy !== exceptSpirit
    && enemy.kind === "spirit"
    && [
      "spiritLungeWindup",
      "spiritLunge",
      "spiritDiveTelegraph",
      "spiritDiveStrike",
    ].includes(enemy.state)
  ));
}

function tunnelGuardianCastInProgress() {
  const guardian = activeSpectralGuardian();
  return Boolean(guardian && guardian.orbCastTime > 0);
}

function beginTunnelSpiritLunge(spirit, nx, ny) {
  spirit.state = "spiritLungeWindup";
  spirit.stateTime = 0;
  spirit.actionTime = TUNNEL_SPIRIT_LUNGE_WINDUP;
  spirit.actionDirX = nx;
  spirit.actionDirY = ny;
  spirit.actionHit = false;
  spirit.abilityCooldown = TUNNEL_SPIRIT_LUNGE_COOLDOWN;
  setZombieDirection(spirit, nx, ny);
}

function beginDrownedSpiritDive(spirit) {
  spirit.state = "spiritDiveTelegraph";
  spirit.stateTime = 0;
  spirit.actionTime = TUNNEL_SPIRIT_DIVE_WINDUP;
  spirit.actionTargetX = player.x;
  spirit.actionTargetY = player.y;
  spirit.actionHit = false;
  spirit.abilityCooldown = TUNNEL_SPIRIT_DIVE_COOLDOWN;
}

function findSpiritEmergencePoint(targetX, targetY) {
  if (isWalkablePoint(targetX, targetY)) return { x: targetX, y: targetY };
  for (const radius of [28, 52, 78, 104]) {
    for (let index = 0; index < 12; index += 1) {
      const angle = index * Math.PI * 2 / 12;
      const x = targetX + Math.cos(angle) * radius;
      const y = targetY + Math.sin(angle) * radius;
      if (isWalkablePoint(x, y)) return { x, y };
    }
  }
  return null;
}

function updateTunnelSpirit(spirit, dt, slowFactor) {
  spirit.abilityCooldown = Math.max(0, (spirit.abilityCooldown || 0) - dt);
  spirit.boundEnragedTime = Math.max(0, (spirit.boundEnragedTime || 0) - dt);
  if (spirit.state === "stunned") {
    spirit.state = "walk";
    spirit.stateTime = 0;
    spirit.actionTime = 0;
    spirit.abilityCooldown = Math.max(spirit.abilityCooldown, 0.9);
  }

  if (spirit.roomIndex === 1) {
    updateDrownedEchoSpirit(spirit, dt, slowFactor);
    return;
  }

  if (spirit.state === "spiritLungeWindup") {
    spirit.actionTime = Math.max(0, spirit.actionTime - dt);
    if (spirit.actionTime <= 0) {
      spirit.state = "spiritLunge";
      if (spirit.roomIndex === 2) playSfx(guardianSounds["soul-lunge"], 0.46);
      spirit.stateTime = 0;
      spirit.actionTime = TUNNEL_SPIRIT_LUNGE_TIME;
    }
    return;
  }

  if (spirit.state === "spiritLunge") {
    spirit.actionTime = Math.max(0, spirit.actionTime - dt);
    const speedMultiplier = spirit.boundEnragedTime > 0 ? 1.18 : 1;
    const moved = moveZombie(
      spirit,
      spirit.actionDirX * TUNNEL_SPIRIT_LUNGE_SPEED * speedMultiplier * dt,
      spirit.actionDirY * TUNNEL_SPIRIT_LUNGE_SPEED * speedMultiplier * dt
    );
    if (!spirit.actionHit && Math.hypot(player.x - spirit.x, player.y - spirit.y) <= 48) {
      spirit.actionHit = true;
      if (player.hurtClock <= 0 && player.hp > 0) damagePlayerFromEnemy(1, 0.92, "spectral");
    }
    if (!moved || spirit.actionTime <= 0) {
      spirit.state = "spiritLungeRecovery";
      spirit.stateTime = 0;
      spirit.actionTime = TUNNEL_SPIRIT_LUNGE_RECOVERY;
    }
    return;
  }

  if (spirit.state === "spiritLungeRecovery") {
    spirit.actionTime = Math.max(0, spirit.actionTime - dt);
    if (spirit.actionTime <= 0) {
      spirit.state = "walk";
      spirit.stateTime = 0;
    }
    return;
  }

  const dx = player.x - spirit.x;
  const dy = player.y - spirit.y;
  const distance = Math.hypot(dx, dy) || 1;
  spirit.dirX = dx / distance;
  spirit.dirY = dy / distance;
  setZombieDirection(spirit, spirit.dirX, spirit.dirY);
  if (
    spirit.abilityCooldown <= 0
    && distance >= 155
    && distance <= 470
    && !tunnelSpiritAbilityInProgress(spirit)
    && !tunnelGuardianCastInProgress()
  ) {
    beginTunnelSpiritLunge(spirit, spirit.dirX, spirit.dirY);
    return;
  }

  spirit.state = distance < 155 ? "attack" : "walk";
  const enragedMultiplier = spirit.boundEnragedTime > 0 ? TUNNEL_BOUND_ENRAGE_SPEED : 1;
  const speed = spirit.state === "attack" ? spirit.attackSpeed : spirit.walkSpeed;
  moveZombie(spirit, spirit.dirX * speed * slowFactor * enragedMultiplier * dt, spirit.dirY * speed * slowFactor * enragedMultiplier * dt);
  if (distance < 44 && player.hurtClock <= 0 && player.hp > 0) damagePlayerFromEnemy(1, 0.92, "spectral");
}

function updateDrownedEchoSpirit(spirit, dt, slowFactor) {
  if (spirit.state === "spiritDiveTelegraph") {
    spirit.actionTime = Math.max(0, spirit.actionTime - dt);
    if (spirit.actionTime <= 0) {
      const emergence = findSpiritEmergencePoint(spirit.actionTargetX, spirit.actionTargetY);
      if (emergence) {
        spirit.x = emergence.x;
        spirit.y = emergence.y;
      }
      spirit.state = "spiritDiveStrike";
      spirit.stateTime = 0;
      spirit.actionTime = 0.38;
      spirit.actionHit = false;
    }
    return;
  }

  if (spirit.state === "spiritDiveStrike") {
    spirit.actionTime = Math.max(0, spirit.actionTime - dt);
    if (!spirit.actionHit) {
      spirit.actionHit = true;
      if (
        Math.hypot(player.x - spirit.x, player.y - spirit.y) <= TUNNEL_SPIRIT_DIVE_RADIUS
        && player.hurtClock <= 0
        && player.hp > 0
      ) damagePlayerFromEnemy(1, 0.92, "spectral");
    }
    if (spirit.actionTime <= 0) {
      spirit.state = "spiritDiveRecovery";
      spirit.stateTime = 0;
      spirit.actionTime = TUNNEL_SPIRIT_DIVE_RECOVERY;
    }
    return;
  }

  if (spirit.state === "spiritDiveRecovery") {
    spirit.actionTime = Math.max(0, spirit.actionTime - dt);
    if (spirit.actionTime <= 0) {
      spirit.state = "walk";
      spirit.stateTime = 0;
    }
    return;
  }

  const dx = player.x - spirit.x;
  const dy = player.y - spirit.y;
  const distance = Math.hypot(dx, dy) || 1;
  spirit.dirX = dx / distance;
  spirit.dirY = dy / distance;
  setZombieDirection(spirit, spirit.dirX, spirit.dirY);
  if (
    spirit.abilityCooldown <= 0
    && distance >= 140
    && distance <= 520
    && !tunnelSpiritAbilityInProgress(spirit)
    && !tunnelGuardianCastInProgress()
  ) {
    beginDrownedSpiritDive(spirit);
    return;
  }

  spirit.state = distance < 155 ? "attack" : "walk";
  const speed = spirit.state === "attack" ? spirit.attackSpeed : spirit.walkSpeed;
  moveZombie(spirit, spirit.dirX * speed * slowFactor * dt, spirit.dirY * speed * slowFactor * dt);
  if (distance < 44 && player.hurtClock <= 0 && player.hp > 0) damagePlayerFromEnemy(1, 0.92, "spectral");
}

function updateSpectralGuardian(guardian, dt) {
  guardian.orbCooldown = Math.max(0, (guardian.orbCooldown || 0) - dt);
  guardian.materializedTime = Math.max(0, (guardian.materializedTime || 0) - dt);
  if (guardian.materialized) {
    guardian.state = "materialized";
    if (guardian.materializedTime <= 0) {
      guardian.materialized = false;
      guardian.state = "walk";
      guardian.stateTime = 0;
      guardian.orbCooldown = Math.max(guardian.orbCooldown, 1.0);
      if (guardian.roomIndex === 2) fireGuardianRadialBurst(guardian);
    }
    return;
  }
  if (guardian.orbCastTime > 0) {
    guardian.orbCastTime = Math.max(0, guardian.orbCastTime - dt);
    guardian.state = "cast";
    if (!guardian.orbReleased && guardian.orbCastTime <= 0.30) {
      fireGuardianOrb(guardian);
      guardian.orbReleased = true;
    }
    if (guardian.orbCastTime <= 0) {
      guardian.state = "walk";
      guardian.orbReleased = false;
    }
    return;
  }

  // Room three has a long upper wall. Keep the guardian inside the combat band
  // and let its movement slide along navmesh edges instead of wedging diagonally.
  if (guardian.roomIndex === 2 && guardian.y < 330) {
    guardian.state = "walk";
    guardian.dirX = 0;
    guardian.dirY = 1;
    setZombieDirection(guardian, 0, 1);
    moveSpectralGuardianSafely(guardian, 0, guardian.walkSpeed * dt);
    return;
  }

  const dx = player.x - guardian.x;
  const dy = player.y - guardian.y;
  const distance = Math.hypot(dx, dy) || 1;
  guardian.dirX = dx / distance;
  guardian.dirY = dy / distance;
  setZombieDirection(guardian, guardian.dirX, guardian.dirY);

  if (guardian.orbCooldown <= 0 && distance > 95 && !tunnelSpiritAbilityInProgress()) {
    guardian.state = "cast";
    guardian.orbCastTime = SPIRIT_ORB_CAST_TIME;
    if (guardian.roomIndex === 2) {
      guardian.chargeSound = playSfx(guardianSounds["orb-charge"], 1);
      playBossVoice(guardian, "action");
    }
    guardian.orbReleased = false;
    guardian.orbTargetX = player.x;
    guardian.orbTargetY = player.y;
    guardian.orbCooldown = TUNNEL_GUARDIAN_ORB_COOLDOWNS[guardian.roomIndex] || SPIRIT_ORB_COOLDOWN;
    return;
  }

  guardian.state = distance < 150 ? "attack" : "walk";
  const speed = guardian.state === "attack" ? guardian.attackSpeed : guardian.walkSpeed;
  const slowFactor = guardian.slowTime > 0 ? SPIRIT_NORMAL_SLOW_FACTOR : 1;
  if (distance < 210) {
    moveSpectralGuardianSafely(guardian, -guardian.dirX * speed * slowFactor * dt, -guardian.dirY * speed * slowFactor * dt);
  } else if (distance > 520) {
    moveSpectralGuardianSafely(guardian, guardian.dirX * speed * slowFactor * dt, guardian.dirY * speed * slowFactor * dt);
  } else {
    const orbitSign = guardian.id % 2 === 0 ? 1 : -1;
    moveSpectralGuardianSafely(guardian, -guardian.dirY * speed * 0.42 * orbitSign * dt, guardian.dirX * speed * 0.42 * orbitSign * dt);
  }

  if (distance < 56 && player.hurtClock <= 0 && player.hp > 0) {
    damagePlayerFromEnemy(2, 1.1, "spectral");
  }
}

function moveSpectralGuardianSafely(guardian, dx, dy) {
  if (moveZombie(guardian, dx, dy)) return true;
  const horizontalFirst = Math.abs(dx) >= Math.abs(dy);
  const attempts = horizontalFirst ? [[dx, 0], [0, dy]] : [[0, dy], [dx, 0]];
  let moved = false;
  for (const [stepX, stepY] of attempts) {
    if ((stepX !== 0 || stepY !== 0) && moveZombie(guardian, stepX, stepY)) moved = true;
  }
  return moved;
}

function updateDeathKnight(knight, dt) {
  if (knight.state === "revive") {
    knight.actionTime = Math.max(0, knight.actionTime - dt);
    if (knight.actionTime <= 0) {
      knight.state = "walk";
      knight.stateTime = 0;
    }
    return;
  }
  if (knight.debugHold) {
    knight.state = "walk";
    return;
  }

  if (knight.state === "chargeWindup") {
    knight.actionTime = Math.max(0, knight.actionTime - dt);
    if (knight.actionTime <= 0) {
      knight.state = "charge";
      knight.stateTime = 0;
      knight.chargeTime = DEATH_KNIGHT_CHARGE_TIME;
      knight.chargeHit = false;
      playRandomSfx(greatswordWhooshSounds, 0.72);
    }
    return;
  }

  if (knight.state === "charge") {
    knight.chargeTime = Math.max(0, knight.chargeTime - dt);
    setZombieDirection(knight, knight.chargeDirX, knight.chargeDirY);
    moveZombie(
      knight,
      knight.chargeDirX * DEATH_KNIGHT_CHARGE_SPEED * dt,
      knight.chargeDirY * DEATH_KNIGHT_CHARGE_SPEED * dt
    );
    barracksArmor.strike(knight,knight.chargeDirX,knight.chargeDirY,66);
    if (!knight.chargeHit && Math.hypot(player.x - knight.x, player.y - knight.y) <= 60) {
      damagePlayerFromEnemy(knight.enraged ? 2 : 1, 1.0);
      playRandomSfx(greatswordImpactSounds, 0.70);
      knight.chargeHit = true;
      beginDeathKnightRecovery(knight);
      return;
    }
    if (knight.chargeTime <= 0) beginDeathKnightRecovery(knight);
    return;
  }

  if (knight.state === "chargeRecovery") {
    knight.actionTime = Math.max(0, knight.actionTime - dt);
    if (knight.actionTime <= 0) {
      knight.state = "walk";
      knight.stateTime = 0;
    }
    return;
  }

  if (knight.state === "melee") {
    knight.actionTime = Math.max(0, knight.actionTime - dt);
    if (!knight.actionTriggered && knight.actionTime <= 0.24) {
      barracksArmor.strike(knight,knight.dirX,knight.dirY,DEATH_KNIGHT_MELEE_RANGE);
      if (Math.hypot(player.x - knight.x, player.y - knight.y) <= DEATH_KNIGHT_MELEE_RANGE + 18) {
        damagePlayerFromEnemy(knight.enraged ? 2 : 1, 0.92);
        playRandomSfx(greatswordImpactSounds, 0.58);
      }
      knight.actionTriggered = true;
    }
    if (knight.actionTime <= 0) {
      knight.state = "walk";
      knight.stateTime = 0;
      knight.actionTriggered = false;
    }
    return;
  }

  knight.meleeCooldown = Math.max(0, knight.meleeCooldown - dt);
  knight.chargeCooldown = Math.max(0, knight.chargeCooldown - dt);
  const dx = player.x - knight.x;
  const dy = player.y - knight.y;
  const distance = Math.hypot(dx, dy) || 1;
  const nx = dx / distance;
  const ny = dy / distance;
  knight.dirX = nx;
  knight.dirY = ny;
  setZombieDirection(knight, nx, ny);

  if (
    knight.chargeCooldown <= 0
    && distance >= DEATH_KNIGHT_CHARGE_MIN_RANGE
    && distance <= DEATH_KNIGHT_CHARGE_MAX_RANGE
  ) {
    knight.state = "chargeWindup";
    knight.stateTime = 0;
    knight.actionTime = 0.42;
    knight.chargeDirX = nx;
    knight.chargeDirY = ny;
    knight.chargeCooldown = knight.enraged
      ? DEATH_KNIGHT_ENRAGED_CHARGE_COOLDOWN
      : DEATH_KNIGHT_CHARGE_COOLDOWN;
    playBossVoice(knight, "action");
    return;
  }

  if (distance <= DEATH_KNIGHT_MELEE_RANGE && knight.meleeCooldown <= 0) {
    knight.state = "melee";
    knight.stateTime = 0;
    knight.actionTime = 0.68;
    knight.actionTriggered = false;
    knight.meleeCooldown = DEATH_KNIGHT_MELEE_COOLDOWN;
    if (Math.random() < 0.62) playBossVoice(knight, "action");
    playRandomSfx(greatswordWhooshSounds, 0.58);
    return;
  }

  knight.state = "walk";
  const speed = knight.enraged ? DEATH_KNIGHT_ENRAGED_SPEED : DEATH_KNIGHT_WALK_SPEED;
  moveZombie(knight, nx * speed * dt, ny * speed * dt);
}

function beginDeathKnightRecovery(knight) {
  knight.state = "chargeRecovery";
  knight.stateTime = 0;
  knight.actionTime = DEATH_KNIGHT_CHARGE_RECOVERY;
}

function updateArcaneKnight(mage, dt) {
  mage.frostCooldown = Math.max(0, mage.frostCooldown - dt);
  mage.webCooldown = Math.max(0, mage.webCooldown - dt);

  if (mage.state === "resurrect") {
    mage.actionTime = Math.max(0, mage.actionTime - dt);
    if (mage.actionTime <= 0) {
      mage.state = "walk";
      mage.stateTime = 0;
    }
    return;
  }
  if (mage.debugHold) {
    mage.state = "walk";
    return;
  }
  if (mage.debugDodgeOnly && mage.dodgeTime <= 0) {
    tryBeginArcaneDodge(mage);
    if (mage.dodgeTime <= 0) {
      mage.state = "walk";
      return;
    }
  }

  if (mage.actionTime <= 0) tryBeginArcaneDodge(mage);
  if (mage.dodgeTime > 0) {
    mage.dodgeTime = Math.max(0, mage.dodgeTime - dt);
    mage.state = "walk";
    setZombieDirection(mage, mage.dodgeX, mage.dodgeY);
    moveZombie(mage, mage.dodgeX * ARCANE_KNIGHT_DODGE_SPEED * dt, mage.dodgeY * ARCANE_KNIGHT_DODGE_SPEED * dt);
    return;
  }

  if (mage.actionTime > 0) {
    mage.actionTime = Math.max(0, mage.actionTime - dt);
    if (!mage.actionTriggered && mage.actionTime <= 0.28) {
      if (mage.state === "castFrost") fireArcaneFrostBolt(mage);
      else if (mage.state === "castWeb") placeArcaneWebTrap(mage.actionTargetX, mage.actionTargetY);
      mage.actionTriggered = true;
    }
    if (mage.actionTime <= 0) {
      mage.state = "walk";
      mage.stateTime = 0;
      mage.actionTriggered = false;
    }
    return;
  }

  const dx = player.x - mage.x;
  const dy = player.y - mage.y;
  const distance = Math.hypot(dx, dy) || 1;
  const nx = dx / distance;
  const ny = dy / distance;
  mage.dirX = nx;
  mage.dirY = ny;
  setZombieDirection(mage, nx, ny);

  if (mage.webCooldown <= 0 && webTraps.length === 0) {
    const target = predictedWebTrapPoint();
    beginArcaneAction(mage, "castWeb", 0.86, target.x, target.y);
    mage.webCooldown = ARCANE_KNIGHT_WEB_COOLDOWN;
    return;
  }

  if (mage.frostCooldown <= 0) {
    beginArcaneAction(mage, "castFrost", 0.72, player.x, player.y);
    mage.frostCooldown = ARCANE_KNIGHT_FROST_COOLDOWN + Math.random() * 0.35;
    return;
  }

  mage.state = "walk";
  if (distance < ARCANE_KNIGHT_MIN_RANGE) {
    moveZombie(mage, -nx * ARCANE_KNIGHT_SPEED * dt, -ny * ARCANE_KNIGHT_SPEED * dt);
  } else if (distance > ARCANE_KNIGHT_MAX_RANGE) {
    moveZombie(mage, nx * ARCANE_KNIGHT_SPEED * 0.78 * dt, ny * ARCANE_KNIGHT_SPEED * 0.78 * dt);
  } else {
    const strafeSign = Math.sin(mage.pulse * 0.82 + mage.id) >= 0 ? 1 : -1;
    moveZombie(mage, -ny * strafeSign * ARCANE_KNIGHT_SPEED * 0.72 * dt, nx * strafeSign * ARCANE_KNIGHT_SPEED * 0.72 * dt);
  }
}

function beginArcaneAction(mage, stateName, duration, targetX, targetY) {
  mage.state = stateName;
  mage.stateTime = 0;
  mage.actionTime = duration;
  mage.actionTriggered = false;
  mage.actionTargetX = targetX;
  mage.actionTargetY = targetY;
  if (stateName === "castFrost") playSfx(frostBuildupSound, 0.54);
  else if (stateName === "castWeb") playSfx(webCastSound, 0.58);
}

function tryBeginArcaneDodge(mage) {
  for (const arrow of arrows) {
    if (arrow.arcaneDodgeChecked || arrow.life <= 0) continue;
    const speedSquared = arrow.vx * arrow.vx + arrow.vy * arrow.vy || 1;
    const targetX = mage.x - arrow.x;
    const targetY = mage.y - 30 - arrow.y;
    const timeToClosest = (targetX * arrow.vx + targetY * arrow.vy) / speedSquared;
    if (timeToClosest <= 0 || timeToClosest > 0.62) continue;
    const closestX = arrow.x + arrow.vx * timeToClosest;
    const closestY = arrow.y + arrow.vy * timeToClosest;
    if (Math.hypot(mage.x - closestX, mage.y - 30 - closestY) > mage.hitRadius + 28) continue;

    arrow.arcaneDodgeChecked = true;
    const willDodge = mage.forceLightDodge
      || (arrow.type === "light" ? Math.random() < ARCANE_KNIGHT_LIGHT_DODGE_CHANCE : true);
    if (!willDodge) continue;
    const speed = Math.hypot(arrow.vx, arrow.vy) || 1;
    let dodgeX = -arrow.vy / speed;
    let dodgeY = arrow.vx / speed;
    const side = (mage.x - closestX) * dodgeX + (mage.y - closestY) * dodgeY;
    if (side < 0) {
      dodgeX *= -1;
      dodgeY *= -1;
    }
    if (!isWalkablePoint(mage.x + dodgeX * 95, mage.y + dodgeY * 95)) {
      dodgeX *= -1;
      dodgeY *= -1;
    }
    mage.dodgeX = dodgeX;
    mage.dodgeY = dodgeY;
    mage.dodgeTime = 0.44;
    return;
  }
}

function predictedWebTrapPoint() {
  const inputX = Number(controls.right) - Number(controls.left);
  const inputY = Number(controls.down) - Number(controls.up);
  const length = Math.hypot(inputX, inputY) || 1;
  const lead = inputX !== 0 || inputY !== 0 ? 82 : 0;
  const x = clamp(player.x + inputX / length * lead, 80, currentCombatMapWidth() - 80);
  const y = clamp(player.y + inputY / length * lead, 100, currentCombatMapHeight() - 80);
  return isWalkablePoint(x, y) ? { x, y } : { x: player.x, y: player.y };
}

function fireArcaneFrostBolt(mage) {
  const startX = mage.x + mage.dirX * 28;
  const startY = mage.y - 52 + mage.dirY * 12;
  const dx = mage.actionTargetX - startX;
  const dy = mage.actionTargetY - 24 - startY;
  const distance = Math.hypot(dx, dy) || 1;
  frostBolts.push({
    x: startX,
    y: startY,
    vx: dx / distance * FROST_BOLT_SPEED,
    vy: dy / distance * FROST_BOLT_SPEED,
    life: 4.2,
    pulse: Math.random() * Math.PI * 2,
  });
  playRandomSfx(frostLaunchSounds, 0.68);
}

function placeArcaneWebTrap(x, y) {
  webTraps.length = 0;
  webTraps.push({
    x,
    y,
    life: WEB_TRAP_DURATION,
    armTime: WEB_TRAP_ARM_TIME,
    pulse: Math.random() * Math.PI * 2,
  });
}

function fireGuardianOrb(guardian) {
  if (guardian.roomIndex === 2) playSfx(guardianSounds["orb-release"], 0.51);
  const startX = guardian.x + guardian.dirX * 34;
  const startY = guardian.y - 58 + guardian.dirY * 16;
  const dx = guardian.orbTargetX - startX;
  const dy = guardian.orbTargetY - 22 - startY;
  const distance = Math.hypot(dx, dy) || 1;
  const baseAngle = Math.atan2(dy, dx);
  if (guardian.roomIndex === 0) {
    for (const offset of [-0.24, 0, 0.24]) {
      spawnSpiritOrb(startX, startY, baseAngle + offset, SPIRIT_ORB_SPEED * 0.92, { kind: "fan" });
    }
    return;
  }
  if (guardian.roomIndex === 1) {
    spawnSpiritOrb(startX, startY, baseAngle, SPIRIT_ORB_SPEED, { kind: "water", waterSlow: true });
    spawnSpiritOrb(startX, startY, baseAngle, SPIRIT_ORB_SPEED, {
      kind: "echo",
      waterSlow: true,
      delay: 0.82,
    });
    return;
  }
  spawnSpiritOrb(startX, startY, baseAngle, SPIRIT_ORB_SPEED * 1.04, { kind: "bound" });
}

function spawnSpiritOrb(x, y, angle, speed, options = {}) {
  spiritOrbs.push({
    x,
    y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    life: 4.2,
    pulse: Math.random() * Math.PI * 2,
    delay: options.delay || 0,
    kind: options.kind || "normal",
    waterSlow: Boolean(options.waterSlow),
  });
}

function fireGuardianRadialBurst(guardian) {
  if (guardian.roomIndex === 2) playSfx(guardianSounds["veil-close"], 0.54);
  for (let index = 0; index < 8; index += 1) {
    const angle = index * Math.PI * 2 / 8 + Math.PI / 8;
    spawnSpiritOrb(guardian.x, guardian.y - 52, angle, 235, { kind: "radial" });
  }
}

function activeAmbushArcher(preferredId = null) {
  if (preferredId !== null) {
    return zombies.find((enemy) => (
      enemy.id === preferredId
      && enemy.kind === "skeletonArcher"
      && enemy.state !== "dying"
    )) || null;
  }
  return zombies.find((enemy) => enemy.kind === "skeletonArcher" && enemy.state !== "dying") || null;
}

function activeAmbushShield(preferredId = null) {
  const preferred = zombies.find((enemy) => (
    enemy.id === preferredId
    && enemy.kind === "skeletonShield"
    && enemy.state !== "dying"
  ));
  // A paired archer does not cross the room to hide behind somebody else's shield.
  if (preferred || preferredId !== null) return preferred || null;
  return zombies.find((enemy) => enemy.kind === "skeletonShield" && enemy.state !== "dying") || null;
}

function moveEnemyTowardPoint(enemy, targetX, targetY, speed, dt) {
  const dx = targetX - enemy.x;
  const dy = targetY - enemy.y;
  const distance = Math.hypot(dx, dy) || 1;
  if (distance <= 7) return distance;
  moveZombie(enemy, dx / distance * speed * dt, dy / distance * speed * dt);
  return distance;
}

function startSkeletonShieldAttack(shield) {
  const dx = player.x - shield.x;
  const dy = player.y - shield.y;
  const distance = Math.hypot(dx, dy) || 1;
  if (distance > SKELETON_SHIELD_MELEE_RANGE || shield.attackCooldown > 0) return false;
  shield.guardDirX = shield.dirX = dx / distance;
  shield.guardDirY = shield.dirY = dy / distance;
  setZombieDirection(shield, shield.dirX, shield.dirY);
  shield.state = "shieldAttackWindup";
  shield.stateTime = 0;
  shield.actionTime = SKELETON_SHIELD_ATTACK_WINDUP;
  shield.actionTriggered = false;
  shield.attackCooldown = 1.35;
  playRandomSfx(greatswordWhooshSounds, 0.46);
  return true;
}

function updateSkeletonShield(shield, dt) {
  shield.attackCooldown = Math.max(0, (shield.attackCooldown || 0) - dt);
  if (shield.stunTime > 0) {
    shield.state = "stunned";
    shield.actionTime = 0;
    shield.actionTriggered = false;
    return;
  }
  if (shield.state === "stunned") {
    shield.state = "walk";
    shield.stateTime = 0;
    shield.actionTime = 0;
    shield.actionTriggered = false;
    shield.attackCooldown = Math.max(shield.attackCooldown, 0.85);
  }

  if (shield.state === "shieldAttackWindup") {
    shield.actionTime = Math.max(0, shield.actionTime - dt);
    if (!shield.actionTriggered && shield.actionTime <= 0.22) {
      shield.actionTriggered = true;
      if (Math.hypot(player.x - shield.x, player.y - shield.y) <= SKELETON_SHIELD_MELEE_RANGE + 16) {
        damagePlayerFromEnemy(1, 0.92);
        playImpact("shield", 0.52);
      }
    }
    if (shield.actionTime <= 0) {
      shield.state = "shieldAttackRecovery";
      shield.stateTime = 0;
      shield.actionTime = SKELETON_SHIELD_ATTACK_RECOVERY;
    }
    return;
  }

  if (shield.state === "shieldAttackRecovery") {
    shield.actionTime = Math.max(0, shield.actionTime - dt);
    if (shield.actionTime <= 0) {
      shield.state = "walk";
      shield.stateTime = 0;
      shield.actionTriggered = false;
    }
    return;
  }

  const protectedArcher = activeAmbushArcher(shield.linkedArcherId);
  if (protectedArcher) {
    shield.assaultMode = false;
    // The guard holds its post, but nobody gets to stand next to it for free.
    if (startSkeletonShieldAttack(shield)) return;
    const dx = player.x - protectedArcher.x;
    const dy = player.y - protectedArcher.y;
    const distance = Math.hypot(dx, dy) || 1;
    const nx = dx / distance;
    const ny = dy / distance;
    shield.guardDirX = nx;
    shield.guardDirY = ny;
    shield.dirX = nx;
    shield.dirY = ny;
    setZombieDirection(shield, nx, ny);
    const desiredX = protectedArcher.x + nx * SKELETON_FORMATION_SHIELD_OFFSET;
    const desiredY = protectedArcher.y + ny * SKELETON_FORMATION_SHIELD_OFFSET;
    const formationDistance = moveEnemyTowardPoint(shield, desiredX, desiredY, SKELETON_FORMATION_MOVE_SPEED, dt);
    shield.state = formationDistance > 16 ? "walk" : "guard";
    shield.blockFlash = Math.max(shield.blockFlash || 0, 0.055);
    return;
  }

  shield.assaultMode = true;
  const dx = player.x - shield.x;
  const dy = player.y - shield.y;
  const distance = Math.hypot(dx, dy) || 1;
  const nx = dx / distance;
  const ny = dy / distance;
  shield.guardDirX = nx;
  shield.guardDirY = ny;
  shield.dirX = nx;
  shield.dirY = ny;
  setZombieDirection(shield, nx, ny);
  if (startSkeletonShieldAttack(shield)) return;
  shield.state = "walk";
  const assaultShields = zombies.filter((enemy) => (
    enemy.kind === "skeletonShield"
    && enemy.state !== "dying"
    && !activeAmbushArcher(enemy.linkedArcherId)
  ));
  let moveX = nx;
  let moveY = ny;
  if (assaultShields.length > 1) {
    const groupCenterX = assaultShields.reduce((sum, enemy) => sum + enemy.x, 0) / assaultShields.length;
    const groupCenterY = assaultShields.reduce((sum, enemy) => sum + enemy.y, 0) / assaultShields.length;
    const groupDx = player.x - groupCenterX;
    const groupDy = player.y - groupCenterY;
    const groupDistance = Math.hypot(groupDx, groupDy) || 1;
    const tangentX = -groupDy / groupDistance;
    const tangentY = groupDx / groupDistance;
    const sideSign = shield.formationSlot || (shield.id % 2 === 0 ? 1 : -1);
    const targetX = player.x + tangentX * sideSign * SKELETON_SHIELD_ASSAULT_SPACING;
    const targetY = player.y + tangentY * sideSign * SKELETON_SHIELD_ASSAULT_SPACING;
    const targetDx = targetX - shield.x;
    const targetDy = targetY - shield.y;
    const targetDistance = Math.hypot(targetDx, targetDy) || 1;
    moveX = targetDx / targetDistance;
    moveY = targetDy / targetDistance;
  }
  moveZombie(shield, moveX * SKELETON_SHIELD_ASSAULT_SPEED * dt, moveY * SKELETON_SHIELD_ASSAULT_SPEED * dt);
}

function updateSkeletonArcher(archer, dt) {
  archer.shotCooldown = Math.max(0, archer.shotCooldown - dt);
  archer.coverDisruptedTime = Math.max(0, (archer.coverDisruptedTime || 0) - dt);
  const dx = player.x - archer.x;
  const dy = player.y - archer.y;
  const distance = Math.hypot(dx, dy) || 1;
  const nx = dx / distance;
  const ny = dy / distance;
  archer.dirX = nx;
  archer.dirY = ny;
  setZombieDirection(archer, nx, ny);

  const shield = activeAmbushShield(archer.linkedShieldId);
  if (shield && archer.coverDisruptedTime <= 0 && shield.stunTime <= 0) {
    const guardX = Number.isFinite(shield.guardDirX) ? shield.guardDirX : nx;
    const guardY = Number.isFinite(shield.guardDirY) ? shield.guardDirY : ny;
    const desiredX = shield.x - guardX * SKELETON_FORMATION_ARCHER_OFFSET;
    const desiredY = shield.y - guardY * SKELETON_FORMATION_ARCHER_OFFSET;
    const coverDistance = moveEnemyTowardPoint(archer, desiredX, desiredY, SKELETON_FORMATION_MOVE_SPEED + 8, dt);
    if (coverDistance > 22) {
      archer.state = "walk";
      return;
    }
    archer.state = "attack";
    if (archer.shotCooldown <= 0) {
      fireSkeletonArrow(archer, nx, ny);
      archer.shotCooldown = SKELETON_ARCHER_SHOT_COOLDOWN + Math.random() * 0.45;
      archer.stateTime = 0;
    }
    return;
  }

  // An archer without a shield holds its ground and shoots across the room. It never
  // walks at Miriel, and steps back from her only between shots.
  const drawing = archer.shotCooldown <= SKELETON_ARCHER_DRAW_TIME;
  if (distance < SKELETON_ARCHER_MIN_RANGE && !drawing) {
    const moved = moveZombie(archer, -nx * archer.walkSpeed * dt, -ny * archer.walkSpeed * dt);
    archer.state = moved ? "walk" : "attack";
    return;
  }

  archer.state = "attack";
  if (archer.shotCooldown <= 0) {
    fireSkeletonArrow(archer, nx, ny);
    archer.shotCooldown = SKELETON_ARCHER_SHOT_COOLDOWN + Math.random() * 0.45;
    archer.stateTime = 0;
  }
}

function fireSkeletonArrow(archer, nx, ny) {
  skeletonArrows.push({
    x: archer.x + nx * 28,
    y: archer.y - 28 + ny * 14,
    vx: nx * SKELETON_ARROW_SPEED,
    vy: ny * SKELETON_ARROW_SPEED,
    angle: Math.atan2(ny, nx),
    life: 3.1, // enough to cross the widest crypt room
  });
  playSfx(bowShotSound, 0.52);
}

function updateSkeletonArrows(dt) {
  for (const arrow of skeletonArrows) {
    arrow.x += arrow.vx * dt;
    arrow.y += arrow.vy * dt;
    arrow.life -= dt;
    if (Math.hypot(player.x - arrow.x, player.y - 26 - arrow.y) < 28) {
      if (arrow.bog && player.hurtClock<=0) player.frostSlowTime=Math.max(player.frostSlowTime,1.2);
      damagePlayerFromEnemy(1, 0.9);
      arrow.life = 0;
    }
  }

  for (let index = skeletonArrows.length - 1; index >= 0; index -= 1) {
    const arrow = skeletonArrows[index];
    if (arrow.life <= 0 || arrow.x < 0 || arrow.y < 0 || arrow.x > currentCombatMapWidth() || arrow.y > currentCombatMapHeight()) {
      skeletonArrows.splice(index, 1);
    }
  }
}

function updateSpiritOrbs(dt) {
  for (const orb of spiritOrbs) {
    orb.pulse += dt * 6;
    if ((orb.delay || 0) > 0) {
      orb.delay = Math.max(0, orb.delay - dt);
      continue;
    }
    orb.x += orb.vx * dt;
    orb.y += orb.vy * dt;
    orb.life -= dt;
    if (Math.hypot(player.x - orb.x, player.y - 28 - orb.y) < 30) {
      damagePlayerFromEnemy(SPIRIT_ORB_DAMAGE, 0.85, "spectral");
      if (orb.waterSlow) {
        player.frostSlowTime = Math.max(player.frostSlowTime, 1.0);
        spiritEchoPools.push({ x: orb.x, y: orb.y + 28, time: TUNNEL_ECHO_POOL_TIME, pulse: orb.pulse });
      }
      orb.life = 0;
    }
  }

  for (let index = spiritOrbs.length - 1; index >= 0; index -= 1) {
    const orb = spiritOrbs[index];
    if (orb.life <= 0 || orb.x < 0 || orb.y < 0 || orb.x > currentCombatMapWidth() || orb.y > currentCombatMapHeight()) {
      spiritOrbs.splice(index, 1);
    }
  }
}

function updateSpiritEchoPools(dt) {
  for (const pool of spiritEchoPools) {
    pool.time = Math.max(0, pool.time - dt);
    pool.pulse += dt * 4;
    const dx = (player.x - pool.x) / TUNNEL_ECHO_POOL_RADIUS;
    const dy = (player.y - pool.y) / (TUNNEL_ECHO_POOL_RADIUS * 0.52);
    if (dx * dx + dy * dy <= 1) player.frostSlowTime = Math.max(player.frostSlowTime, 0.36);
  }
  for (let index = spiritEchoPools.length - 1; index >= 0; index -= 1) {
    if (spiritEchoPools[index].time <= 0) spiritEchoPools.splice(index, 1);
  }
}

function updateFrostBolts(dt) {
  for (const bolt of frostBolts) {
    bolt.x += bolt.vx * dt;
    bolt.y += bolt.vy * dt;
    bolt.life -= dt;
    bolt.pulse += dt * 7;
    if (isDeadBarracksCombat() && barracksArmor.hitShot(bolt,dt)) {
      bolt.life = 0;
      continue;
    }
    if (Math.hypot(player.x - bolt.x, player.y - 28 - bolt.y) < 30) {
      damagePlayerFromEnemy(FROST_BOLT_DAMAGE, 0.86, "frost");
      player.frostSlowTime = Math.max(player.frostSlowTime, FROST_BOLT_SLOW_TIME);
      playRandomSfx(frostImpactSounds, 0.68);
      bolt.life = 0;
    }
  }

  for (let index = frostBolts.length - 1; index >= 0; index -= 1) {
    const bolt = frostBolts[index];
    if (bolt.life <= 0 || bolt.x < 0 || bolt.y < 0 || bolt.x > currentCombatMapWidth() || bolt.y > currentCombatMapHeight()) {
      frostBolts.splice(index, 1);
    }
  }
}

function updateDeadBarracksEncounter(dt) {
  if (!isDeadBarracksCombat()) return;
  barracksArmor.update(dt);

  for (const trap of webTraps) {
    trap.life -= dt;
    trap.armTime = Math.max(0, trap.armTime - dt);
    trap.pulse += dt * 4;
    if (trap.armTime <= 0 && Math.hypot(player.x - trap.x, player.y - trap.y) <= WEB_TRAP_RADIUS) {
      player.webRootTime = Math.max(player.webRootTime, WEB_TRAP_ROOT_TIME);
      playSfx(webTriggerSound, 0.62);
      trap.life = 0;
    }
  }
  for (let index = webTraps.length - 1; index >= 0; index -= 1) {
    if (webTraps[index].life <= 0) webTraps.splice(index, 1);
  }

  if (state.deadBarracksStatus !== "fight" || !state.deadBarracksFirstDeathKind) return;
  state.deadBarracksPairTimer = Math.max(0, state.deadBarracksPairTimer - dt);
  if (state.deadBarracksPairTimer > 0) return;

  if (state.deadBarracksFirstDeathKind === "deathKnight") {
    const knight = deadBarracksEnemy("deathKnight");
    const mage = deadBarracksEnemy("arcaneKnight");
    if (knight?.state === "fallen" && mage && mage.state !== "fallen") {
      knight.hp = knight.maxHp;
      knight.state = "revive";
      knight.stateTime = 0;
      knight.actionTime = 0.82;
      knight.hit = 0;
      knight.enraged = false;
      mage.state = "resurrect";
      mage.stateTime = 0;
      mage.actionTime = 0.72;
      mage.actionTriggered = true;
      playSfx(resurrectionChantSound, 0.62);
      playRandomSfx(magicShieldSounds, 0.44);
    }
  }
  state.deadBarracksFirstDeathKind = null;
  state.deadBarracksPairTimer = 0;
}

function deadBarracksEnemy(kind) {
  return zombies.find((zombie) => zombie.kind === kind) || null;
}

function traceClearingChargeEndpoint(startX, startY, nx, ny) {
  const mapW = currentCombatMapWidth();
  const mapH = currentCombatMapHeight();
  let endX = startX;
  let endY = startY;
  const maxDistance = Math.hypot(mapW, mapH);
  for (let distance = 16; distance <= maxDistance; distance += 16) {
    const x = startX + nx * distance;
    const y = startY + ny * distance;
    if (x < 24 || x > mapW - 24 || y < 24 || y > mapH - 24 || !isWalkablePoint(x, y)) break;
    endX = x;
    endY = y;
  }
  return { x: endX, y: endY };
}

function beginClearingShieldCharge(brute, nx, ny) {
  const endpoint = traceClearingChargeEndpoint(brute.x, brute.y, nx, ny);
  const distance = Math.hypot(endpoint.x - brute.x, endpoint.y - brute.y);
  if (distance < 110) {
    brute.chargeCooldown = 2.2;
    return false;
  }
  brute.chargeDirX = nx;
  brute.chargeDirY = ny;
  brute.chargeStartX = brute.x;
  brute.chargeStartY = brute.y;
  brute.chargeEndX = endpoint.x;
  brute.chargeEndY = endpoint.y;
  brute.chargeHitPlayer = false;
  brute.chargeTurned = false;
  brute.chargeShovedEnemies = new Set();
  brute.chargeShoveCount = 0;
  brute.chargeCount = (brute.chargeCount || 0) + 1;
  brute.state = "bruteChargeWindup";
  brute.stateTime = 0;
  brute.actionTime = FAT_ZOMBIE_CHARGE_WINDUP;
  setZombieDirection(brute, nx, ny);
  playRandomSfx(headmanActionSounds, 0.78);
  return true;
}

function beginClearingShieldChargeRecovery(brute) {
  brute.lastChargeDuration = brute.stateTime;
  brute.state = "bruteChargeRecovery";
  brute.stateTime = 0;
  brute.actionTime = FAT_ZOMBIE_CHARGE_RECOVERY;
  brute.chargeCooldown = FAT_ZOMBIE_CHARGE_COOLDOWN;
  brute.chargeTurned = false;
  playRandomSfx(greatswordImpactSounds, 0.56);
}

function updateClearingChargeShoveMotion(zombie, dt) {
  if ((zombie.chargeShoveTime || 0) <= 0) {
    zombie.chargeShoveFlash = Math.max(0, (zombie.chargeShoveFlash || 0) - dt);
    return;
  }
  zombie.chargeShoveTime = Math.max(0, zombie.chargeShoveTime - dt);
  zombie.chargeShoveFlash = Math.max(0, (zombie.chargeShoveFlash || 0) - dt);
  const moved = moveZombie(
    zombie,
    (zombie.chargeShoveVelocityX || 0) * dt,
    (zombie.chargeShoveVelocityY || 0) * dt
  );
  const drag = Math.pow(0.035, dt);
  zombie.chargeShoveVelocityX *= drag;
  zombie.chargeShoveVelocityY *= drag;
  if (!moved) zombie.chargeShoveTime = 0;
}

// Two shield zombies crash into each other: both bounce back, drop the guard and stand dazed.
function collideClearingShieldZombies(brute, other) {
  for (const [zombie, side] of [[brute, -1], [other, 1]]) {
    zombie.chargeShoveVelocityX = brute.chargeDirX * side * FAT_ZOMBIE_CHARGE_SHOVE_SPEED * 0.6;
    zombie.chargeShoveVelocityY = brute.chargeDirY * side * FAT_ZOMBIE_CHARGE_SHOVE_SPEED * 0.6;
    zombie.chargeShoveTime = FAT_ZOMBIE_CHARGE_SHOVE_TIME;
    zombie.chargeShoveFlash = 0.32;
    zombie.stunTime = FAT_ZOMBIE_COLLISION_STUN;
    zombie.state = "stunned";
    zombie.stateTime = 0;
    zombie.actionTime = 0;
    zombie.blockFlash = 0;
    setZombieDirection(zombie, -brute.chargeDirX * side, -brute.chargeDirY * side);
    zombie.chargeCooldown = FAT_ZOMBIE_CHARGE_COOLDOWN;
  }
  feel("large");
  playImpact("shield", 0.94);
  playRandomSfx(greatswordImpactSounds, 0.8);
  achievements.unlock("headOn");
}

function shoveClearingZombiesFromCharge(brute) {
  if (!(brute.chargeShovedEnemies instanceof Set)) brute.chargeShovedEnemies = new Set();
  for (let index = 0; index < zombies.length; index += 1) {
    const target = zombies[index];
    if (
      target === brute
      || target.kind === "boss"
      || !isZombieTargetable(target)
      || brute.chargeShovedEnemies.has(target)
    ) continue;
    const dx = target.x - brute.x;
    const dy = target.y - brute.y;
    if (Math.hypot(dx, dy) > FAT_ZOMBIE_CHARGE_SHOVE_RADIUS + (target.radius || 24) * 0.45) continue;
    if (target.kind === "brute") {
      collideClearingShieldZombies(brute, target);
      return;
    }

    const side = dx * -brute.chargeDirY + dy * brute.chargeDirX;
    const sideSign = Math.abs(side) > 2 ? Math.sign(side) : (index % 2 === 0 ? -1 : 1);
    const shoveX = -brute.chargeDirY * sideSign + brute.chargeDirX * 0.18;
    const shoveY = brute.chargeDirX * sideSign + brute.chargeDirY * 0.18;
    const shoveLength = Math.hypot(shoveX, shoveY) || 1;
    target.chargeShoveVelocityX = shoveX / shoveLength * FAT_ZOMBIE_CHARGE_SHOVE_SPEED;
    target.chargeShoveVelocityY = shoveY / shoveLength * FAT_ZOMBIE_CHARGE_SHOVE_SPEED;
    target.chargeShoveTime = FAT_ZOMBIE_CHARGE_SHOVE_TIME;
    target.chargeShoveFlash = 0.32;
    brute.chargeShovedEnemies.add(target);
    brute.chargeShoveCount = (brute.chargeShoveCount || 0) + 1;
    if (brute.chargeShoveCount >= FAT_ZOMBIE_SHOVE_ACHIEVEMENT) achievements.unlock("makeWay");
    playRandomSfx(greatswordImpactSounds, 0.34);
  }
}

function updateClearingShieldZombie(brute, dt) {
  brute.chargeCooldown = Math.max(0, (brute.chargeCooldown || 0) - dt);

  if (brute.state === "stunned") {
    brute.state = "walk";
    brute.stateTime = 0;
    brute.actionTime = 0;
    brute.chargeCooldown = Math.max(brute.chargeCooldown, 2.4);
  }

  if (brute.state === "bruteChargeWindup") {
    brute.actionTime = Math.max(0, brute.actionTime - dt);
    if (brute.actionTime <= 0) {
      brute.state = "bruteCharge";
      brute.stateTime = 0;
      brute.actionTime = FAT_ZOMBIE_CHARGE_MAX_TIME;
      playRandomSfx(greatswordWhooshSounds, 0.70);
    }
    return;
  }

  if (brute.state === "bruteCharge") {
    brute.actionTime = Math.max(0, brute.actionTime - dt);
    const moved = moveZombie(
      brute,
      brute.chargeDirX * FAT_ZOMBIE_CHARGE_SPEED * dt,
      brute.chargeDirY * FAT_ZOMBIE_CHARGE_SPEED * dt
    );
    shoveClearingZombiesFromCharge(brute);
    if (brute.state === "stunned") return;
    if (!brute.chargeHitPlayer && Math.hypot(player.x - brute.x, player.y - brute.y) <= FAT_ZOMBIE_CHARGE_HIT_RADIUS) {
      brute.chargeHitPlayer = true;
      if (player.hurtClock <= 0 && player.hp > 0) {
        damagePlayerFromEnemy(1, 0.95);
        movePlayer(brute.chargeDirX * 86, brute.chargeDirY * 86);
        playRandomSfx(greatswordImpactSounds, 0.80);
      }
    }
    const reachedEndpoint = Math.hypot(brute.chargeEndX - brute.x, brute.chargeEndY - brute.y) <= 18;
    if (!moved || reachedEndpoint || brute.actionTime <= 0) beginClearingShieldChargeRecovery(brute);
    return;
  }

  if (brute.state === "bruteChargeRecovery") {
    brute.actionTime = Math.max(0, brute.actionTime - dt);
    if (!brute.chargeTurned && brute.actionTime <= FAT_ZOMBIE_CHARGE_RECOVERY * 0.52) {
      brute.chargeTurned = true;
      setZombieDirection(brute, -brute.chargeDirX, -brute.chargeDirY);
    }
    if (brute.actionTime <= 0) {
      brute.state = "walk";
      brute.stateTime = 0;
    }
    return;
  }

  const dx = player.x - brute.x;
  const dy = player.y - brute.y;
  const distance = Math.hypot(dx, dy) || 1;
  brute.dirX = dx / distance;
  brute.dirY = dy / distance;
  setZombieDirection(brute, brute.dirX, brute.dirY);

  if (
    brute.chargeCooldown <= 0
    && distance >= FAT_ZOMBIE_CHARGE_MIN_RANGE
    && distance <= FAT_ZOMBIE_CHARGE_MAX_RANGE
    && beginClearingShieldCharge(brute, brute.dirX, brute.dirY)
  ) return;

  brute.state = distance < ZOMBIE_ATTACK_RANGE ? "attack" : "walk";
  const speed = brute.state === "attack" ? brute.attackSpeed : brute.walkSpeed;
  moveZombie(brute, brute.dirX * speed * dt, brute.dirY * speed * dt);
  if (distance < 36 && player.hurtClock <= 0 && player.hp > 0) {
    playRandomSfx(headmanActionSounds, 0.72);
    damagePlayerFromEnemy(1, 0.9);
  }
}

function transferClearingBossDamage(boss, arrow) {
  const minion = zombies.filter(enemy => enemy !== boss && enemy.kind !== "boss"
    && enemy.hp > 0 && isZombieTargetable(enemy))
    .sort((a, b) => Math.hypot(a.x - boss.x, a.y - boss.y) - Math.hypot(b.x - boss.x, b.y - boss.y))[0];
  // Until the summoned creatures emerge, the casting protection still absorbs hits.
  if (!minion) return;
  const damage = arrowDamageForTarget(arrow, boss) * BOSS_SUMMON_DAMAGE_TRANSFER;
  minion.hp = Math.max(0, Math.round((minion.hp - damage) * 1000) / 1000);
  minion.hit = 0.22;
  if (minion.hp <= 0) killZombie(minion);
  else playCastleEnemyHurt(minion);
}

function clearingBossGuardActive(boss) {
  return boss.kind === "boss"
    && !boss.enraged
    && (boss.guardBrokenTime || 0) <= 0
    && boss.state === "walk";
}

function setClearingBossAction(boss, action, duration) {
  if (action === "bossRecovery") boss.recoveringFrom = boss.state;
  boss.state = action;
  boss.stateTime = 0;
  boss.actionTime = duration;
  boss.actionDuration = duration;
  boss.actionTriggered = false;
}

function beginClearingBossCleave(boss, nx, ny) {
  boss.lungeDirX = nx;
  boss.lungeDirY = ny;
  setZombieDirection(boss, nx, ny);
  setClearingBossAction(boss, "bossCleaveWindup", boss.enraged ? BOSS_CLEAVE_WINDUP * 0.78 : BOSS_CLEAVE_WINDUP);
  boss.attackCooldown = boss.enraged ? BOSS_CLEAVE_COOLDOWN * 0.70 : BOSS_CLEAVE_COOLDOWN;
  playBossVoice(boss, "action");
}

function beginClearingBossSlam(boss) {
  boss.slamX = boss.x;
  boss.slamY = boss.y;
  setClearingBossAction(boss, "bossSlamWindup", boss.enraged ? BOSS_SLAM_WINDUP * 0.82 : BOSS_SLAM_WINDUP);
  boss.slamCooldown = boss.enraged ? BOSS_SLAM_COOLDOWN * 0.72 : BOSS_SLAM_COOLDOWN;
  playBossVoice(boss, "action");
}

// Distances along the ground, so the hit matches the tilted marks drawn on it.
function groundVector(dx, dy) {
  const y = dy / GROUND_TILT;
  const length = Math.hypot(dx, y) || 1;
  return { x: dx / length, y: y / length, length };
}

function hitPlayerWithClearingBossCleave(boss) {
  const dx = player.x - boss.x;
  const dy = player.y - boss.y;
  const distance = Math.hypot(dx, dy) || 1;
  const toPlayer = groundVector(dx, dy);
  const lunge = groundVector(boss.lungeDirX, boss.lungeDirY);
  const facing = toPlayer.x * lunge.x + toPlayer.y * lunge.y;
  if (toPlayer.length > BOSS_CLEAVE_DAMAGE_RANGE || facing < 0.15 || player.hurtClock > 0 || player.hp <= 0) return false;
  damagePlayerFromEnemy(1, 0.95);
  boss.debugDamageHits = (boss.debugDamageHits || 0) + 1;
  if (boss.debugSingleCleave) boss.attackCooldown = 999;
  movePlayer(dx / distance * 54, dy / distance * 54);
  playRandomSfx(greatswordImpactSounds, 0.82);
  return true;
}

function impactClearingBossSlam(boss) {
  boss.slamImpactTime = 0.68;
  const dx = player.x - boss.x;
  const dy = player.y - boss.y;
  const distance = Math.hypot(dx, dy) || 1;
  if (groundVector(dx, dy).length <= BOSS_SLAM_RADIUS && player.hurtClock <= 0 && player.hp > 0) {
    damagePlayerFromEnemy(1, 1.0);
    boss.debugDamageHits = (boss.debugDamageHits || 0) + 1;
    movePlayer(dx / distance * 105, dy / distance * 105);
  }
  playRandomSfx(greatswordImpactSounds, 0.96);
}

function updateBossZombie(boss, dt) {
  if (boss.entryLeft > 0) {
    boss.entryLeft = Math.max(0, boss.entryLeft - dt);
    boss.state = "walk";
    boss.dirX = 1;
    boss.dirY = 0;
    setZombieDirection(boss, 1, 0);
    const x = boss.x;
    moveZombie(boss, boss.walkSpeed * dt, 0);
    boss.walkDistance += boss.x - x;
    return;
  }
  if (boss.state === "bossExhausted") {
    boss.actionTime = Math.max(0, boss.actionTime - dt);
    if (boss.actionTime <= 0) {
      boss.pressureTime = BOSS_PRESSURE_TIME;
      boss.state = "walk";
      boss.stateTime = 0;
      boss.attackCooldown = 0.35;
      boss.slamCooldown = Math.max(boss.slamCooldown, 1.4);
    }
    return;
  }
  if (!boss.summonWardActive && boss.state !== "summon") {
    boss.pressureTime = Math.max(0, (boss.pressureTime ?? BOSS_PRESSURE_TIME) - dt);
  }
  boss.guardBrokenTime = Math.max(0, (boss.guardBrokenTime || 0) - dt);
  boss.attackCooldown = Math.max(0, (boss.attackCooldown || 0) - dt);
  boss.slamCooldown = Math.max(0, (boss.slamCooldown || 0) - dt);
  boss.slamImpactTime = Math.max(0, (boss.slamImpactTime || 0) - dt);
  boss.cleaveTrailTime = Math.max(0, (boss.cleaveTrailTime || 0) - dt);

  const hpRatio = clamp(boss.hp / boss.maxHp, 0, 1);
  if (!boss.enraged && hpRatio <= BOSS_RAGE_HP_RATIO) {
    boss.enraged = true;
    boss.guardBrokenTime = 0;
    boss.attackCooldown = Math.min(boss.attackCooldown, 0.55);
    boss.slamCooldown = Math.min(boss.slamCooldown, 1.4);
    showLevelMessage(t("bossEnraged"), 1.8);
    playBossVoice(boss, "phase");
  }

  if (boss.summonWardActive && boss.state !== "summon" && activeNonBossEnemyCount() === 0) {
    boss.summonWardActive = false;
    boss.pressureTime = BOSS_PRESSURE_TIME;
    boss.guardBrokenTime = Math.max(boss.guardBrokenTime, 1.5);
    boss.attackCooldown = Math.max(boss.attackCooldown, 0.75);
    showLevelMessage(t("bossSummonWardBroken"), 1.35);
    playRandomSfx(magicShieldSounds, 0.66);
  }

  if (boss.state === "stunned") {
    boss.state = "walk";
    boss.stateTime = 0;
    boss.actionTime = 0;
  }

  if (boss.state === "summon") {
    boss.actionTime = Math.max(0, boss.actionTime - dt);
    if (!boss.actionTriggered && boss.actionTime <= 0.38) {
      boss.actionTriggered = true;
      spawnWave({ normalZombies: 2, shieldFatZombies: 1, maxFatZombies: 1, delayStep: 0.22 });
      showLevelMessage(t("bossSummonWard"), 3.5);
    }
    if (boss.actionTime <= 0) setClearingBossAction(boss, "bossRecovery", BOSS_SUMMON_RECOVERY);
    return;
  }

  if (boss.state === "bossCleaveWindup") {
    boss.actionTime = Math.max(0, boss.actionTime - dt);
    if (boss.actionTime <= 0) {
      setClearingBossAction(boss, "bossCleave", BOSS_CLEAVE_DURATION);
      boss.cleaveTrailTime = BOSS_CLEAVE_DURATION + 0.52;
      playRandomSfx(greatswordWhooshSounds, boss.enraged ? 0.92 : 0.80);
    }
    return;
  }

  if (boss.state === "bossCleave") {
    boss.actionTime = Math.max(0, boss.actionTime - dt);
    const lungeSpeed = boss.enraged ? BOSS_CLEAVE_LUNGE_SPEED * 1.12 : BOSS_CLEAVE_LUNGE_SPEED;
    moveZombie(boss, boss.lungeDirX * lungeSpeed * dt, boss.lungeDirY * lungeSpeed * dt);
    if (
      !boss.actionTriggered
      && boss.actionTime <= BOSS_CLEAVE_DURATION * 0.88
      && hitPlayerWithClearingBossCleave(boss)
    ) boss.actionTriggered = true;
    if (boss.actionTime <= 0) {
      setClearingBossAction(boss, "bossRecovery", boss.enraged ? 0.45 : 0.60);
    }
    return;
  }

  if (boss.state === "bossSlamWindup") {
    boss.actionTime = Math.max(0, boss.actionTime - dt);
    if (boss.actionTime <= 0) {
      impactClearingBossSlam(boss);
      setClearingBossAction(boss, "bossRecovery", boss.enraged ? BOSS_SLAM_RECOVERY * 0.78 : BOSS_SLAM_RECOVERY);
    }
    return;
  }

  if (boss.state === "bossRecovery") {
    boss.actionTime = Math.max(0, boss.actionTime - dt);
    if (boss.actionTime <= 0) {
      boss.state = "walk";
      boss.stateTime = 0;
    }
    return;
  }

  const dx = player.x - boss.x;
  const dy = player.y - boss.y;
  const distance = Math.hypot(dx, dy) || 1;
  boss.dirX = dx / distance;
  boss.dirY = dy / distance;
  setZombieDirection(boss, boss.dirX, boss.dirY);

  const summonThreshold = BOSS_SUMMON_THRESHOLDS[boss.summonStage];
  if (summonThreshold !== undefined && !boss.enraged && hpRatio <= summonThreshold && activeNonBossEnemyCount() === 0) {
    boss.summonStage += 1;
    boss.summonWardActive = true;
    setClearingBossAction(boss, "summon", BOSS_SUMMON_CAST_TIME);
    playBossVoice(boss, "phase");
    return;
  }

  if (!boss.summonWardActive && boss.pressureTime <= 0) {
    setClearingBossAction(boss, "bossExhausted", BOSS_EXHAUSTED_TIME);
    showLevelMessage(t("bossExhausted"), BOSS_EXHAUSTED_TIME);
    return;
  }

  if (boss.slamCooldown <= 0 && groundVector(dx, dy).length <= BOSS_SLAM_TRIGGER_RANGE) {
    beginClearingBossSlam(boss);
    return;
  }

  if (boss.attackCooldown <= 0 && distance <= BOSS_CLEAVE_TRIGGER_RANGE) {
    beginClearingBossCleave(boss, boss.dirX, boss.dirY);
    return;
  }

  boss.state = "walk";
  const slowFactor = boss.slowTime > 0 ? 0.68 : 1;
  const speed = (boss.summonWardActive ? (boss.enraged ? BOSS_ZOMBIE_ENRAGED_SPEED : boss.walkSpeed)
    : boss.enraged ? BOSS_PRESSURE_RAGE_SPEED : BOSS_PRESSURE_SPEED) * slowFactor;
  const x = boss.x, y = boss.y;
  moveZombie(boss, boss.dirX * speed * dt, boss.dirY * speed * dt);
  const oldStep = Math.floor(boss.walkDistance / 24);
  boss.walkDistance += Math.min(Math.hypot(boss.x - x, boss.y - y), 144 * dt);
  if (oldStep !== Math.floor(boss.walkDistance / 24)) {
    boss.stepX = boss.x + (oldStep % 2 ? 15 : -15);
    boss.stepY = boss.y;
    boss.stepTime = boss.pulse;
  }
}

function updateMainNecromancer(boss, dt) {
  if (state.lotanariDefeated) return;
  if (state.necromancerPhase === 3) {
    updateVeilNecromancer(boss, dt);
    return;
  }

  boss.attackCooldown = Math.max(0, (boss.attackCooldown || 0) - dt);
  boss.openTime = Math.max(0, (boss.openTime || 0) - dt);
  boss.teleportFlash = Math.max(0, (boss.teleportFlash || 0) - dt);
  if (boss.actionTime > 0) {
    boss.actionTime = Math.max(0, boss.actionTime - dt);
    if (!boss.actionTriggered && boss.state === "soulSpear" && boss.actionTime <= 0.28) {
      boss.actionTriggered = true;
    } else if (!boss.actionTriggered && boss.state === "graveHands" && boss.actionTime <= 0.30) {
      createNecromancerGraveHands(boss.actionTargetX, boss.actionTargetY);
      boss.actionTriggered = true;
    }
    if (boss.state === "soulBurst") pullPlayerIntoSoulBurst(boss, dt);
    if (boss.state === "lifeDrain") {
      boss.hp = Math.min(boss.maxHp, boss.hp + NECROMANCER_LIFE_DRAIN_HEAL_PER_SECOND * dt);
      drainLotanariLife(boss, dt);
      if (boss.actionTime <= 0) {
        boss.lotanariGesture = 12;
        boss.lotanariResponse = 1.4;
      }
    }
    if (boss.actionTime <= 0) {
      boss.soulBurstShield = false;
      boss.state = "walk";
      boss.stateTime = 0;
      boss.actionTriggered = false;
      boss.openTime = state.necromancerPhase === 2 ? NECROMANCER_PHASE_TWO_OPEN_TIME : 0;
      boss.pendingTeleport = state.necromancerPhase === 2
        && Math.random() < NECROMANCER_TELEPORT_CHANCE_AFTER_ACTION;
      boss.attackCooldown = NECROMANCER_ACTION_COOLDOWN;
    }
    return;
  }

  const dx = player.x - boss.x;
  const dy = player.y - boss.y;
  const distance = Math.hypot(dx, dy) || 1;
  const nx = dx / distance;
  const ny = dy / distance;
  boss.dirX = nx;
  boss.dirY = ny;
  setZombieDirection(boss, nx, ny);

  if (state.necromancerPhase === 2) {
    if (boss.openTime > 0) {
      boss.state = "walk";
      return;
    }
    if (boss.pendingTeleport) {
      teleportMainNecromancer(boss);
      boss.pendingTeleport = false;
      boss.attackCooldown = Math.max(boss.attackCooldown, 0.5);
      return;
    }
    if (boss.attackCooldown <= 0) {
      beginMainNecromancerAction(boss);
      return;
    }
    boss.state = "walk";
    maneuverMainNecromancer(boss, dt, NECROMANCER_PHASE_TWO_MANEUVER_RANGE);
    return;
  }

  if (boss.attackCooldown <= 0 && necromancerAnchors.some((anchor) => !anchor.broken)) {
    beginMainNecromancerAction(boss);
    return;
  }

  boss.state = "walk";
  maneuverMainNecromancer(boss, dt, NECROMANCER_PHASE_ONE_MANEUVER_RANGE);
}

function drainLotanariLife(boss, dt) {
  if (state.lotanariFreed || state.lotanariDefeated) return;
  state.lotanariHp = Math.max(0, state.lotanariHp - LOTANARI_LIFE_DRAIN_DAMAGE_PER_SECOND * dt);
  if (state.lotanariHp > 0) return;

  state.lotanariDefeated = true;
  achievements.unlock("lotanariLost");
  state.lotanariFailTime = LOTANARI_FAIL_RESTART_DELAY;
  boss.actionTime = 0;
  boss.soulBurstShield = false;
  showLevelMessage(t("lotanariFallen"), LOTANARI_FAIL_RESTART_DELAY);
}

function maneuverMainNecromancer(boss, dt, desiredDistance, speed = NECROMANCER_MANEUVER_SPEED) {
  const dx = player.x - boss.x;
  const dy = player.y - boss.y;
  const distance = Math.hypot(dx, dy) || 1;
  const nx = dx / distance;
  const ny = dy / distance;

  if (!boss.strafeDirection) boss.strafeDirection = Math.random() < 0.5 ? -1 : 1;
  boss.strafeTimer = (boss.strafeTimer ?? 1.6) - dt;
  if (boss.strafeTimer <= 0) {
    boss.strafeDirection *= -1;
    boss.strafeTimer = 1.35 + Math.random() * 1.05;
  }

  const radial = clamp((distance - desiredDistance) / 150, -0.68, 0.64);
  const tangentX = -ny * boss.strafeDirection;
  const tangentY = nx * boss.strafeDirection;
  // Keep a destination across casts, including the forced return to centre.
  if (boss.crossingSouth == null || boss.y < 415) boss.crossingSouth = true;
  if (boss.y > 645) boss.crossingSouth = false;
  const toward = boss.crossingSouth ? 1 : -1;
  const avoid = distance < 165 ? (boss.x < player.x ? -1 : 1) * .95 : 0;
  const moveX = nx * radial + tangentX * .68 + avoid + clamp((836-boss.x)/580,-.6,.6);
  const moveY = ny * radial * .52 + tangentY * .47 + toward * .94;
  const moveLength = Math.hypot(moveX, moveY) || 1;
  const vx = moveX / moveLength;
  const vy = moveY / moveLength;
  setZombieDirection(boss, vx, vy);

  if (!moveZombie(boss, vx * speed * dt, vy * speed * dt)) {
    const fallbackX = boss.x < 836 ? 1 : -1;
    const fallbackY = toward * .25;
    const fallbackLength = Math.hypot(fallbackX, fallbackY) || 1;
    moveZombie(
      boss,
      fallbackX / fallbackLength * speed * dt,
      fallbackY / fallbackLength * speed * dt
    );
  }
}

function beginMainNecromancerAction(boss) {
  const attackCount = state.necromancerPhase === 2 ? 4 : 3;
  const attack = ((boss.attackSequenceIndex ?? -1) + 1) % attackCount;
  boss.attackSequenceIndex = attack;
  playBossVoice(boss, attack === 3 ? "ritual" : "action");
  boss.actionTriggered = false;
  boss.stateTime = 0;
  if (attack === 0) {
    boss.state = "soulSpear";
    boss.actionTime = NECROMANCER_SOUL_SPEAR_CAST;
    boss.actionTargetX = player.x;
    boss.actionTargetY = player.y;
    createNecromancerSoulSpear(boss, boss.actionTargetX, boss.actionTargetY);
    if (state.necromancerPhase === 2) {
      const angle = Math.atan2(player.y - boss.y, player.x - boss.x);
      for (const offset of [-0.30, 0.30]) {
        createNecromancerSoulSpear(boss, boss.x + Math.cos(angle + offset) * 650, boss.y + Math.sin(angle + offset) * 650);
      }
    }
  } else if (attack === 1) {
    boss.state = "graveHands";
    boss.actionTime = NECROMANCER_GRAVE_HANDS_CAST;
    boss.actionTargetX = player.x;
    boss.actionTargetY = player.y;
  } else if (attack === 2) {
    beginNecromancerSoulBurst(boss);
  } else {
    boss.state = "lifeDrain";
    boss.actionTime = NECROMANCER_LIFE_DRAIN_CAST;
    boss.actionTriggered = true;
    showLevelMessage(t("necromancerDrainWarning"), NECROMANCER_LIFE_DRAIN_CAST);
  }
}

function beginNecromancerSoulBurst(boss) {
  boss.x = 836;
  boss.y = 500;
  boss.dir = "down";
  boss.facing = 1;
  boss.state = "soulBurst";
  boss.stateTime = 0;
  boss.actionTime = NECROMANCER_SOUL_BURST_CAST;
  boss.actionTriggered = false;
  boss.soulBurstShield = true;
  boss.teleportFlash = 0.56;
  necromancerSoulBursts.length = 0;
  necromancerSoulBursts.push({
    x: boss.x,
    y: boss.y,
    warningTime: NECROMANCER_SOUL_BURST_CAST,
    activeTime: NECROMANCER_SOUL_BURST_ACTIVE,
    released: false,
    hit: false,
    pulse: 0,
  });
}

function pullPlayerIntoSoulBurst(boss, dt) {
  if (boss.actionTime < NECROMANCER_SOUL_BURST_CAST - NECROMANCER_SOUL_BURST_PULL_TIME) return;
  const dx = boss.x - player.x;
  const dy = boss.y - player.y;
  const distance = Math.hypot(dx, dy) || 1;
  if (distance <= 92) return;
  movePlayer(dx / distance * NECROMANCER_SOUL_BURST_PULL_SPEED * dt, dy / distance * NECROMANCER_SOUL_BURST_PULL_SPEED * dt);
}

function teleportMainNecromancer(boss) {
  const playerAngle = Math.atan2(player.y - boss.y, player.x - boss.x);
  const angle = playerAngle + Math.PI + (Math.random() - 0.5) * 1.35;
  const targetX = clamp(boss.x + Math.cos(angle) * NECROMANCER_PHASE_TWO_TELEPORT_DISTANCE, 130, currentCombatMapWidth() - 130);
  const targetY = clamp(boss.y + Math.sin(angle) * NECROMANCER_PHASE_TWO_TELEPORT_DISTANCE, 130, currentCombatMapHeight() - 130);
  if (isWalkablePoint(targetX, targetY) && Math.hypot(targetX - player.x, targetY - player.y) > 130) {
    boss.x = targetX;
    boss.y = targetY;
  }
  boss.teleportFlash = 0.5;
}

function interruptNecromancerLifeDrain(boss) {
  boss.lotanariGesture = 16;
  boss.lotanariResponse = 1.4;
  playBossVoice(boss, "hurt", true);
  boss.actionTime = 0;
  boss.actionTriggered = false;
  boss.state = "stunned";
  boss.stunTime = NECROMANCER_LIFE_DRAIN_INTERRUPT_STUN;
  boss.openTime = 0;
  boss.pendingTeleport = false;
  boss.attackCooldown = 1.1;
  player.powerShotCooldown = 0;
  showLevelMessage(t("necromancerDrainBroken"), 2.2);
  playRandomSfx(castleMagicRingSounds, 0.82);
}

function materializeNecromancer(boss) {
  playBossVoice(boss, "hurt", true);
  boss.materialized = true;
  boss.actionTime = 0;
  boss.actionTriggered = false;
  boss.soulBurstShield = false;
  boss.state = "stunned";
  necromancerSoulSpearLines.length = 0;
  necromancerGraveHands.length = 0;
  necromancerDeathWaves.length = 0;
  necromancerSoulBursts.length = 0;
  necromancerSoulFragments.length = 0;
  necromancerGraveTrapOrbs.length = 0;
  player.powerShotCooldown = 0;
  boss.stunTime = NECROMANCER_VEIL_STUN_TIME;
  boss.hit = 0.24;
  showLevelMessage(t("necromancerMaterialized"), 2.2);
  playRandomSfx(castleMagicRingSounds, 0.88);
}

function updateVeilNecromancer(boss, dt) {
  boss.attackCooldown = Math.max(0, (boss.attackCooldown || 0) - dt);
  if (boss.materialized) {
    boss.materialized = false;
    boss.state = "walk";
    boss.attackCooldown = 0.9;
    player.lightArrowSkillCooldown = Math.min(player.lightArrowSkillCooldown, 1.2);
    return;
  }
  if (boss.actionTime > 0) {
    boss.actionTime = Math.max(0, boss.actionTime - dt);
    if (!boss.actionTriggered && boss.state === "soulSpear" && boss.actionTime <= 0.22) {
      boss.actionTriggered = true;
    } else if (!boss.actionTriggered && boss.state === "graveHands" && boss.actionTime <= 0.24) {
      createNecromancerGraveHands(boss.actionTargetX, boss.actionTargetY);
      boss.actionTriggered = true;
    }
    if (boss.state === "soulBurst") pullPlayerIntoSoulBurst(boss, dt);
    if (boss.actionTime <= 0) {
      boss.soulBurstShield = false;
      boss.state = "walk";
      boss.actionTriggered = false;
      boss.attackCooldown = 1.85;
    }
    return;
  }
  if (boss.attackCooldown <= 0) {
    const attack = ((boss.attackSequenceIndex ?? -1) + 1) % 3;
    boss.attackSequenceIndex = attack;
    playBossVoice(boss, "action");
    boss.actionTriggered = false;
    boss.stateTime = 0;
    if (attack === 0) {
      boss.state = "soulSpear";
      boss.actionTime = 0.92;
      setZombieDirection(boss, player.x - boss.x, player.y - boss.y);
      boss.actionTargetX = player.x;
      boss.actionTargetY = player.y;
      createNecromancerSoulSpear(boss, boss.actionTargetX, boss.actionTargetY);
    } else if (attack === 1) {
      boss.state = "graveHands";
      boss.actionTime = 0.72;
      boss.actionTargetX = player.x;
      boss.actionTargetY = player.y;
    } else {
      boss.state = "soulSpear";
      boss.actionTime = 1.2;
      boss.actionTriggered = true;
      createNecromancerDeathWave(boss);
      showLevelMessage(t("necromancerWaveWarning"), 2.0);
    }
  } else {
    boss.state = "walk";
    maneuverMainNecromancer(
      boss,
      dt,
      NECROMANCER_VEIL_MANEUVER_RANGE,
      NECROMANCER_VEIL_MANEUVER_SPEED
    );
  }
}

function createNecromancerSoulSpear(boss, targetX, targetY) {
  const startX = boss.x;
  const startY = boss.y - 26;
  const dx = targetX - startX;
  const dy = targetY - 20 - startY;
  const distance = Math.hypot(dx, dy) || 1;
  necromancerSoulSpearLines.push({
    x: startX,
    y: startY,
    dx: dx / distance,
    dy: dy / distance,
    length: 1700,
    warningTime: NECROMANCER_SOUL_SPEAR_WARNING,
    activeTime: NECROMANCER_SOUL_SPEAR_ACTIVE,
    hit: false,
  });
}

function createNecromancerGraveHands(x, y) {
  necromancerGraveHands.push({
    x,
    y,
    warningTime: NECROMANCER_GRAVE_HANDS_WARNING,
    activeTime: 0,
    exploded: false,
    blastHit: false,
    pulse: 0,
  });
}

function createNecromancerDeathWave(boss) {
  necromancerDeathWaves.push({
    x: boss.x,
    y: boss.y - 12,
    radius: 20,
    previousRadius: 20,
    gapAngle: Math.atan2(player.y - (boss.y - 12), player.x - boss.x) + Math.PI / 4,
    warningTime: 1.2,
    life: 3.0,
    hit: false,
  });
}

function updateNecromancerHallEncounter(dt) {
  if (!isNecromancerHallCombat()) return;

  if (state.lotanariFreed) state.lotanariFreedTime += dt;
  if (state.lotanariDefeated) {
    state.lotanariFailTime = Math.max(0, state.lotanariFailTime - dt);
    if (state.lotanariFailTime <= 0) {
      player.hp = PLAYER_MAX_HP;
      startCryptLocation(COMBAT_LOCATION_NECROMANCER_HALL, NECROMANCER_HALL_FROM_BARRACKS_SPAWN);
    }
    return;
  }

  for (const spear of necromancerSoulSpearLines) {
    if (spear.warningTime > 0) {
      spear.warningTime = Math.max(0, spear.warningTime - dt);
      continue;
    }
    spear.activeTime = Math.max(0, spear.activeTime - dt);
    if (!spear.hit && pointToSegmentDistance(player.x, player.y - 20, spear.x, spear.y, spear.x + spear.dx * spear.length, spear.y + spear.dy * spear.length) <= 30) {
      spear.hit = true;
      damagePlayerFromEnemy(1, 0.9, "spectral");
    }
  }
  for (let index = necromancerSoulSpearLines.length - 1; index >= 0; index -= 1) {
    const spear = necromancerSoulSpearLines[index];
    if (spear.warningTime <= 0 && spear.activeTime <= 0) necromancerSoulSpearLines.splice(index, 1);
  }

  for (const hands of necromancerGraveHands) {
    hands.pulse += dt * 5;
    if (hands.warningTime > 0) {
      hands.warningTime = Math.max(0, hands.warningTime - dt);
      continue;
    }
    if (!hands.exploded) {
      hands.exploded = true;
      hands.activeTime = NECROMANCER_GRAVE_HANDS_ACTIVE;
      explodeNecromancerGraveTrap(hands);
    }
    if (!hands.blastHit && Math.hypot(player.x - hands.x, (player.y - hands.y) / NECROMANCER_GRAVE_TRAP_GROUND_SCALE_Y) <= NECROMANCER_GRAVE_TRAP_BLAST_RADIUS) {
      hands.blastHit = true;
      damagePlayerFromEnemy(1, 0.9, "spectral");
    }
    hands.activeTime = Math.max(0, hands.activeTime - dt);
  }
  for (let index = necromancerGraveHands.length - 1; index >= 0; index -= 1) {
    const trap = necromancerGraveHands[index];
    if (trap.exploded && trap.activeTime <= 0) necromancerGraveHands.splice(index, 1);
  }

  for (const wave of necromancerDeathWaves) {
    if (wave.warningTime > 0) {
      wave.warningTime = Math.max(0, wave.warningTime - dt);
      continue;
    }
    wave.life -= dt;
    wave.previousRadius = wave.radius;
    wave.radius += NECROMANCER_DEATH_WAVE_SPEED * dt;
    const distance = Math.hypot(player.x - wave.x, player.y - wave.y);
    const angle = Math.atan2(player.y - wave.y, player.x - wave.x);
    const delta = Math.abs(Math.atan2(Math.sin(angle - wave.gapAngle), Math.cos(angle - wave.gapAngle)));
    if (!wave.hit && distance >= wave.previousRadius && distance <= wave.radius && delta > NECROMANCER_DEATH_WAVE_GAP) {
      wave.hit = true;
      damagePlayerFromEnemy(1, 0.9, "spectral");
    }
  }
  for (let index = necromancerDeathWaves.length - 1; index >= 0; index -= 1) {
    if (necromancerDeathWaves[index].life <= 0 || necromancerDeathWaves[index].radius >= NECROMANCER_DEATH_WAVE_MAX_RADIUS) necromancerDeathWaves.splice(index, 1);
  }

  for (const burst of necromancerSoulBursts) {
    burst.pulse += dt * 5;
    if (burst.warningTime > 0) {
      burst.warningTime = Math.max(0, burst.warningTime - dt);
      continue;
    }
    if (!burst.released) {
      releaseNecromancerSoulBurst(burst);
      burst.released = true;
    }
    burst.activeTime = Math.max(0, burst.activeTime - dt);
    if (!burst.hit && burst.activeTime > 0 && Math.hypot(player.x - burst.x, player.y - burst.y) <= NECROMANCER_SOUL_BURST_RADIUS) {
      burst.hit = true;
      damagePlayerFromEnemy(1, 0.9, "spectral");
    }
  }
  for (let index = necromancerSoulBursts.length - 1; index >= 0; index -= 1) {
    const burst = necromancerSoulBursts[index];
    if (burst.warningTime <= 0 && burst.activeTime <= 0) necromancerSoulBursts.splice(index, 1);
  }

  for (const fragment of necromancerSoulFragments) {
    fragment.x += fragment.vx * dt;
    fragment.y += fragment.vy * dt;
    fragment.life -= dt;
    fragment.pulse += dt * 9;
    if (!fragment.hit && Math.hypot(player.x - fragment.x, player.y - 22 - fragment.y) <= 30) {
      fragment.hit = true;
      fragment.life = 0;
      damagePlayerFromEnemy(1, 0.9, "spectral");
    }
  }
  for (let index = necromancerSoulFragments.length - 1; index >= 0; index -= 1) {
    const fragment = necromancerSoulFragments[index];
    if (fragment.life <= 0 || fragment.x < -60 || fragment.y < -60 || fragment.x > currentCombatMapWidth() + 60 || fragment.y > currentCombatMapHeight() + 60) {
      necromancerSoulFragments.splice(index, 1);
    }
  }

  for (const orb of necromancerGraveTrapOrbs) {
    orb.x += orb.vx * dt;
    orb.y += orb.vy * dt;
    orb.life -= dt;
    orb.pulse += dt * 12;
    if (!orb.hit && Math.hypot(player.x - orb.x, player.y - 20 - orb.y) <= NECROMANCER_GRAVE_TRAP_ORB_HIT_RADIUS) {
      orb.hit = true;
      orb.life = 0;
      damagePlayerFromEnemy(1, 0.9, "spectral");
    }
  }
  for (let index = necromancerGraveTrapOrbs.length - 1; index >= 0; index -= 1) {
    const orb = necromancerGraveTrapOrbs[index];
    if (orb.life <= 0 || orb.x < -40 || orb.y < -40 || orb.x > currentCombatMapWidth() + 40 || orb.y > currentCombatMapHeight() + 40) {
      necromancerGraveTrapOrbs.splice(index, 1);
    }
  }
}

function explodeNecromancerGraveTrap(trap) {
  for (const angle of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) {
    necromancerGraveTrapOrbs.push({
      x: trap.x,
      y: trap.y - 12,
      vx: Math.cos(angle) * NECROMANCER_GRAVE_TRAP_ORB_SPEED,
      vy: Math.sin(angle) * NECROMANCER_GRAVE_TRAP_ORB_SPEED,
      life: NECROMANCER_GRAVE_TRAP_ORB_LIFE,
      hit: false,
      pulse: angle,
    });
  }
}

function releaseNecromancerSoulBurst(burst) {
  const gapOffset = Math.random() * Math.PI * 2;
  for (let index = 0; index < NECROMANCER_SOUL_BURST_FRAGMENT_COUNT; index += 1) {
    const angle = gapOffset + index * Math.PI * 2 / NECROMANCER_SOUL_BURST_FRAGMENT_COUNT;
    necromancerSoulFragments.push({
      x: burst.x,
      y: burst.y - 18,
      vx: Math.cos(angle) * NECROMANCER_SOUL_BURST_FRAGMENT_SPEED,
      vy: Math.sin(angle) * NECROMANCER_SOUL_BURST_FRAGMENT_SPEED,
      life: NECROMANCER_SOUL_BURST_FRAGMENT_LIFE,
      hit: false,
      pulse: index * 0.7,
    });
  }
  playRandomSfx(magicShieldSounds, 0.82);
}

function pointToSegmentDistance(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lengthSquared = dx * dx + dy * dy || 1;
  const t = clamp(((px - ax) * dx + (py - ay) * dy) / lengthSquared, 0, 1);
  return Math.hypot(px - (ax + dx * t), py - (ay + dy * t));
}

function updateHeadmanBoss(boss, dt) {
  if (headmanCrystals.length > 0) {
    updateHeadmanShieldPhase(boss, dt);
    return;
  }

  if (boss.recoveryTime > 0) {
    boss.recoveryTime = Math.max(0, boss.recoveryTime - dt);
    boss.state = boss.recoveryTime > 0 ? "ritualStunned" : "walk";
    if (boss.recoveryTime === 0 && boss.enraged && boss.recoveryDuration === HEADMAN_SHIELD_STUN_TIME) {
      showLevelMessage(t("headmanEnraged"), 3);
    }
    return;
  }

  boss.meleeCooldown = Math.max(0, boss.meleeCooldown - dt);
  boss.knifeCooldown = Math.max(0, boss.knifeCooldown - dt);
  boss.summonCooldown = Math.max(0, boss.summonCooldown - dt);
  boss.aoeCooldown = Math.max(0, boss.aoeCooldown - dt);

  const dx = player.x - boss.x;
  const dy = player.y - boss.y;
  const distance = Math.hypot(dx, dy) || 1;
  if (boss.actionTime <= 0) {
    boss.dirX = dx / distance;
    boss.dirY = dy / distance;
    setZombieDirection(boss, boss.dirX, boss.dirY);
  }

  if (boss.actionTime > 0) {
    boss.actionTime = Math.max(0, boss.actionTime - dt);

    if (!boss.actionTriggered && boss.state === "knife" && boss.actionTime <= 0.30) {
      throwHeadmanKnife(boss);
      boss.actionTriggered = true;
    } else if (!boss.actionTriggered && boss.state === "summon" && boss.actionTime <= 0.34) {
      summonHeadmanMinions(boss.summonPoints);
      boss.summonPoints = null;
      boss.actionTriggered = true;
    } else if (!boss.actionTriggered && boss.state === "aoe" && boss.actionTime <= 0.28) {
      createHeadmanAoe(boss.actionTargetX, boss.actionTargetY);
      if (boss.enraged) createHeadmanInterceptAoe();
      boss.actionTriggered = true;
    } else if (!boss.actionTriggered && boss.state === "melee" && boss.actionTime <= 0.20) {
      if (Math.hypot(player.x - boss.x, player.y - boss.y) <= HEADMAN_MELEE_DAMAGE_RANGE) {
        damagePlayerFromEnemy(2, 1.0);
        if (Math.random() < 0.35) playRandomSfx(greatswordImpactSounds, 0.90);
      }
      boss.actionTriggered = true;
    }

    if (boss.actionTime <= 0) {
      boss.state = "walk";
      boss.stateTime = 0;
      boss.actionTriggered = false;
    }
    return;
  }

  if (!boss.shieldUsed && boss.hp <= boss.maxHp * 0.5) {
    beginHeadmanShieldPhase(boss);
    return;
  }

  if (boss.summonCooldown <= 0 && activeHeadmanMinionCount() < HEADMAN_MINION_LIMIT) {
    boss.summonPoints = chooseHeadmanSummonPoints();
    beginHeadmanAction(boss, "summon", HEADMAN_SUMMON_CAST_TIME);
    boss.summonCooldown = boss.enraged ? HEADMAN_ENRAGED_SUMMON_COOLDOWN : HEADMAN_SUMMON_COOLDOWN;
    showLevelMessage(t("headmanRitualWarning"), HEADMAN_SUMMON_CAST_TIME);
    playBossVoice(boss, "phase");
    return;
  }

  if (distance <= HEADMAN_MELEE_RANGE && boss.meleeCooldown <= 0) {
    beginHeadmanAction(boss, "melee", 0.72);
    boss.meleeCooldown = HEADMAN_MELEE_COOLDOWN;
    playBossVoice(boss, "action");
    return;
  }

  if (boss.aoeCooldown <= 0) {
    beginHeadmanAction(boss, "aoe", 1.05, player.x, player.y);
    boss.aoeCooldown = boss.enraged ? HEADMAN_ENRAGED_AOE_COOLDOWN : HEADMAN_AOE_COOLDOWN;
    playBossVoice(boss, "action");
    return;
  }

  if (distance > 150 && boss.knifeCooldown <= 0) {
    beginHeadmanAction(boss, "knife", 0.92, player.x, player.y);
    boss.knifeCooldown = boss.enraged ? HEADMAN_ENRAGED_KNIFE_COOLDOWN : HEADMAN_KNIFE_COOLDOWN;
    playBossVoice(boss, "action");
    return;
  }

  boss.state = "walk";
  const oldX = boss.x, oldY = boss.y;
  moveZombie(boss, boss.dirX * boss.walkSpeed * dt, boss.dirY * boss.walkSpeed * dt);
  const step = Math.hypot(boss.x - oldX, boss.y - oldY);
  boss.walkDistance += step;
  boss.standing = step === 0;
}

function headmanShieldActive() {
  return headmanCrystals.some((crystal) => crystal.hp > 0);
}

function recoverHeadman(boss, duration) {
  boss.state = "ritualStunned";
  boss.stateTime = 0;
  boss.actionTime = 0;
  boss.actionTriggered = false;
  boss.summonPoints = null;
  boss.recoveryTime = duration;
  boss.recoveryDuration = duration;
  boss.meleeCooldown = Math.max(boss.meleeCooldown, 0.8);
  boss.knifeCooldown = Math.max(boss.knifeCooldown, 1.6);
  boss.aoeCooldown = Math.max(boss.aoeCooldown, 2.5);
  boss.summonCooldown = Math.max(boss.summonCooldown, 6);
}

function interruptHeadmanRitual(boss, arrow) {
  if (arrow.type !== "power" || boss.state !== "summon" || boss.actionTime <= 0
    || boss.actionTriggered || headmanShieldActive()) return false;
  recoverHeadman(boss, HEADMAN_RITUAL_STUN_TIME);
  showLevelMessage(t("headmanRitualInterrupted"), 2.4);
  playRandomSfx(castleMagicRingSounds, 0.78);
  return true;
}

function beginHeadmanShieldPhase(boss) {
  headmanCrystals.length = 0;
  boss.state = "summon";
  boss.stateTime = 0;
  boss.actionTime = 0;
  boss.actionTriggered = false;
  boss.shieldUsed = true;
  boss.shieldMinionTimer = 1.6;
  boss.summonPoints = chooseHeadmanSummonPoints();
  spawnHeadmanCrystals(boss);
  // This compulsory mechanic must not punish spending Power Shot on the ritual.
  player.powerShotCooldown = 0;
  playBossVoice(boss, "phase");
  showLevelMessage(t("headmanShieldRaised"), 2.4);
}

function updateHeadmanShieldPhase(boss, dt) {
  if (!headmanShieldActive()) {
    headmanCrystals.length = 0;
    boss.enraged = true;
    recoverHeadman(boss, HEADMAN_SHIELD_STUN_TIME);
    showLevelMessage(t("headmanShieldBroken"), 3.5);
    return;
  }
  boss.state = "summon";
  boss.actionTime = 0;
  boss.actionTriggered = false;
  boss.shieldMinionTimer = Math.max(0, boss.shieldMinionTimer - dt);
  if (boss.shieldMinionTimer <= 1.6 && boss.summonPoints === null) {
    boss.summonPoints = chooseHeadmanSummonPoints();
  }

  if (boss.shieldMinionTimer <= 0) {
    summonHeadmanMinions(boss.summonPoints);
    boss.summonPoints = null;
    boss.shieldMinionTimer = HEADMAN_SHIELD_MINION_INTERVAL;
  }
}

function spawnHeadmanCrystals(boss) {
  const baseY = clamp(boss.y + HEADMAN_CRYSTAL_OFFSET_Y, 150, HOME_MAP_H - 140);
  const leftX = clamp(boss.x - HEADMAN_CRYSTAL_OFFSET_X, 120, HOME_MAP_W - 120);
  const rightX = clamp(boss.x + HEADMAN_CRYSTAL_OFFSET_X, 120, HOME_MAP_W - 120);
  headmanCrystals.push(createHeadmanCrystal(leftX, baseY, -1));
  headmanCrystals.push(createHeadmanCrystal(rightX, baseY, 1));
}

function createHeadmanCrystal(x, y, side) {
  return {
    x,
    y,
    side,
    hp: HEADMAN_CRYSTAL_HP,
    maxHp: HEADMAN_CRYSTAL_HP,
    pulse: 0,
    hitFlash: 0,
  };
}

function beginHeadmanAction(boss, stateName, duration, targetX = player.x, targetY = player.y) {
  boss.state = stateName;
  boss.stateTime = 0;
  boss.actionTime = duration;
  boss.actionTriggered = false;
  boss.actionTargetX = targetX;
  boss.actionTargetY = targetY;
}

function throwHeadmanKnife(boss) {
  const startX = boss.x + boss.dirX * 30;
  const startY = boss.y - 52 + boss.dirY * 18;
  const dx = boss.actionTargetX - startX;
  const dy = boss.actionTargetY - 18 - startY;
  const distance = Math.hypot(dx, dy) || 1;
  const aimAngle = Math.atan2(dy, dx);
  for (const offset of headmanKnifeOffsets(boss)) {
    const angle = aimAngle + offset;
    headmanKnives.push({
    x: startX,
    y: startY,
    vx: Math.cos(angle) * HEADMAN_KNIFE_SPEED,
    vy: Math.sin(angle) * HEADMAN_KNIFE_SPEED,
    angle,
    remaining: Math.max(720, distance + 180),
    hitPlayer: false,
  });
  }
}

function headmanKnifeOffsets(boss) {
  return (boss.enraged ? [-2, -1, 0, 1, 2] : [-1, 0, 1]).map(index => index * HEADMAN_KNIFE_SPREAD);
}

function createHeadmanInterceptAoe() {
  // Mark the predicted position once; changing direction beats the prediction.
  const dx = Number(controls.right) - Number(controls.left);
  const dy = Number(controls.down) - Number(controls.up);
  const length = Math.hypot(dx, dy) || 1;
  const lead = player.powerShotCastTime > 0 ? 0 : PLAYER_SPEED * HEADMAN_AOE_WARNING_TIME;
  const x = clamp(player.x + dx / length * lead, 120, HOME_MAP_W - 120);
  const y = clamp(player.y + dy / length * lead, 150, HOME_MAP_H - 140);
  const target = isWalkablePoint(x, y) ? { x, y } : { x: player.x, y: player.y };
  // Avoid stacking both pools on an immobile player for invisible double damage.
  if (headmanAoes.some(aoe => aoe.warningTime > 0
    && Math.hypot(aoe.x - target.x, aoe.y - target.y) < HEADMAN_AOE_RADIUS)) return;
  createHeadmanAoe(target.x, target.y);
}

function activeHeadmanMinionCount() {
  return zombies.filter((enemy) => enemy.headmanMinion && enemy.hp > 0
    && enemy.state !== "dying" && enemy.state !== "fallen").length;
}

function chooseHeadmanSummonPoints() {
  const slots = Math.max(0, Math.min(2, HEADMAN_MINION_LIMIT - activeHeadmanMinionCount()));
  const candidates = [...DASKWOOD_TOWN_HALL_SUMMON_SPAWNS,
    { x: 300, y: 740 }, { x: 1372, y: 740 }, { x: 300, y: 260 }, { x: 1372, y: 260 }];
  return candidates.filter((point) => Math.hypot(player.x - point.x, player.y - point.y) >= 180
    && isWalkablePoint(point.x, point.y)).slice(0, slots);
}

function summonHeadmanMinions(points = []) {
  for (const point of points || []) {
    if (activeHeadmanMinionCount() >= HEADMAN_MINION_LIMIT) break;
    // Never relocate a marked spawn without warning, or spawn on the player.
    if (Math.hypot(player.x - point.x, player.y - point.y) < 100) continue;
    const zombie = createPitchforkZombie(point.x, point.y, 0);
    zombie.headmanMinion = true;
    zombie.hp = HEADMAN_MINION_HP;
    zombie.maxHp = HEADMAN_MINION_HP;
    zombie.walkSpeed = HEADMAN_MINION_WALK_SPEED;
    zombie.attackSpeed = HEADMAN_MINION_ATTACK_SPEED;
    zombie.dir = "up";
    zombie.facing = 1;
    zombies.push(zombie);
  }
}

function createHeadmanAoe(x, y) {
  headmanAoes.push({
    x,
    y,
    warningTime: HEADMAN_AOE_WARNING_TIME,
    activeTime: HEADMAN_AOE_ACTIVE_TIME,
    damageClock: 0,
    pulse: 0,
  });
}

function updateDaskwoodTownHallEncounter(dt) {
  if (!isDaskwoodTownHallCombat()) return;

  updateHeadmanCrystals(dt);

  for (const knife of headmanKnives) {
    const step = HEADMAN_KNIFE_SPEED * dt;
    knife.x += knife.vx * dt;
    knife.y += knife.vy * dt;
    knife.remaining -= step;
    if (!knife.hitPlayer && Math.hypot(player.x - knife.x, player.y - 20 - knife.y) < 28) {
      knife.hitPlayer = true;
      knife.remaining = 0;
      damagePlayerFromEnemy(1, 0.9);
    }
  }

  for (let index = headmanKnives.length - 1; index >= 0; index -= 1) {
    if (headmanKnives[index].remaining <= 0) headmanKnives.splice(index, 1);
  }

  for (const aoe of headmanAoes) {
    aoe.pulse += dt;
    if (aoe.warningTime > 0) {
      aoe.warningTime = Math.max(0, aoe.warningTime - dt);
      continue;
    }

    aoe.activeTime = Math.max(0, aoe.activeTime - dt);
    aoe.damageClock = Math.max(0, aoe.damageClock - dt);
    if (aoe.activeTime > 0
      && aoe.damageClock <= 0
      && Math.hypot(player.x - aoe.x, player.y - aoe.y) <= HEADMAN_AOE_RADIUS) {
      damagePlayerFromEnemy(1, 0.75);
      aoe.damageClock = HEADMAN_AOE_DAMAGE_INTERVAL;
    }
  }

  for (let index = headmanAoes.length - 1; index >= 0; index -= 1) {
    if (headmanAoes[index].warningTime <= 0 && headmanAoes[index].activeTime <= 0) {
      headmanAoes.splice(index, 1);
    }
  }
}

function updateHeadmanCrystals(dt) {
  for (const crystal of headmanCrystals) {
    crystal.pulse += dt;
    crystal.hitFlash = Math.max(0, crystal.hitFlash - dt);
  }

  for (let index = headmanCrystals.length - 1; index >= 0; index -= 1) {
    if (headmanCrystals[index].hp <= 0) headmanCrystals.splice(index, 1);
  }
}

const UNTOUCHED_BOSSES = ["boss", "headmanBoss", "mainNecromancer"];

function damagePlayerFromEnemy(amount, invulnerabilityTime, effectKind = "physical") {
  if (player.hurtClock > 0 || player.hp <= 0) return;
  player.hp = Math.max(0, player.hp - amount);
  for (const enemy of zombies) if (UNTOUCHED_BOSSES.includes(enemy.kind)) enemy.mirielWasHit = true;
  player.hurtClock = invulnerabilityTime;
  player.hurtEffectKind = effectKind;
  player.hurtEffectTime = 0.34;
  playMirielDamageVoice();
  feel("hurt");
  if (player.hp <= 0) startPlayerDeath();
}

function startPlayerDeath() {
  if (playerDeath.active || state.screen !== "game") return;
  stopBrazierThought();
  feel("death");
  achievements.unlock("fallen");
  player.hp = 0;
  playerDeath.active = true;
  playerDeath.timer = 0;
  playerDeath.menuVisible = false;
  playerDeath.menuIndex = 0;
  state.paused = false;
  player.moveClock = 0;
  player.shootClock = 0;
  player.powerShotCastTime = 0;
  player.healFlash = 0;
  player.webRootTime = 0;
  player.frostSlowTime = 0;
  player.aimTargetX = null;
  player.aimTargetY = null;
  controls.left = false;
  controls.right = false;
  controls.up = false;
  controls.down = false;
}

function updatePlayerDeath(dt) {
  playerDeath.timer += dt;
  if (playerDeath.timer >= PLAYER_DEATH_MENU_DELAY) playerDeath.menuVisible = true;
}

function resetPlayerDeathState() {
  playerDeath.active = false;
  playerDeath.timer = 0;
  playerDeath.menuVisible = false;
  playerDeath.menuIndex = 0;
}

function activatePlayerDeathMenuItem() {
  if (!playerDeath.menuVisible) return;
  const choice = playerDeath.menuIndex;
  resetPlayerDeathState();
  if (choice === 0) {
    // The checkpoint keeps the health she arrived with, which may be a single heart.
    if (continueSavedGame()) player.hp = PLAYER_MAX_HP;
    else startGame();
  } else {
    returnToTitle();
  }
}

function clearingTrapIsArmed() {
  return state.magicFlaskQuestStatus === "complete";
}

function updateSpawnHoles(dt) {
  for (const hole of spawnHoles) {
    hole.time -= dt;
  }

  for (let index = spawnHoles.length - 1; index >= 0; index -= 1) {
    if (spawnHoles[index].time <= 0) {
      spawnHoles.splice(index, 1);
    }
  }
}

function updateLevel(dt) {
  if (isDaskwoodExplorationCombat() || isCryptCombat()) return;

  if (!clearingTrapIsArmed()) {
    if (!levelState.exitUnlocked && state.startingZombiesKilled >= 2) {
      levelState.exitUnlocked = true;
      showLevelMessage(t("pathOpen"), 2.0);
    }
    return;
  }

  if (!levelState.trapTriggered
    && (levelState.trapApproachPending || state.startingZombiesKilled >= 2)
    && pointInRect(player.x, player.y, WEST_TRAP_ZONE)) {
    triggerTrap();
  }

  if (levelState.waveSpawningActive) {
    state.zombieSpawnTimer -= dt;
    if (state.zombieSpawnTimer <= 0) {
      spawnPhaseWave();
      state.zombieSpawnTimer = WAVE_SPAWN_INTERVALS[levelState.phase] + Math.random() * 1.25;
    }
  }

  if (levelState.treeBurnLeft > 0) {
    const before = levelState.treeBurnLeft;
    levelState.treeBurnLeft = Math.max(0, before - dt);
    if (before > TREE_EMBER_PAUSE && levelState.treeBurnLeft <= TREE_EMBER_PAUSE) {
      showLevelMessage(t("pathOpen"), 2);
    }
    return;
  }
  if (levelState.phase === 3 && !levelState.bossSpawned && activeNonBossEnemyCount() === 0) {
    spawnBossFromLeftExit();
  }
}

function updateDaskwoodBarnEncounter(dt) {
  if (!isDaskwoodBarnCombat()) return;

  state.barnDoorHitFlash = Math.max(0, state.barnDoorHitFlash - dt);
  if (state.barnEncounterStatus !== "fight") return;

  if (state.barnDoorHp > 0) {
    state.barnExtraSpawnTimer -= dt;
    if (state.barnExtraSpawnTimer <= 0) {
      if (activeZombieCount() < DASKWOOD_BARN_MAX_ACTIVE_ZOMBIES) {
        const point = DASKWOOD_BARN_AMBUSH_SPAWNS[state.barnExtraSpawnCount % DASKWOOD_BARN_AMBUSH_SPAWNS.length];
        zombies.push(createPitchforkZombie(point.x, point.y, 0));
        state.barnExtraSpawnCount += 1;
        state.barnExtraSpawnTimer = DASKWOOD_BARN_WINDOW_SPAWN_INTERVAL;
      } else {
        state.barnExtraSpawnTimer = 0.8;
      }
    }
  }

  if (state.barnDoorHp <= 0 && activeZombieCount() === 0) {
    state.barnEncounterStatus = "cleared";
    arrows.length = 0;
    showLevelMessage(t("barnDoorBroken"), 2.4);
    updateMagicFlaskProgress();
  }
}

function updateCastleThresholdEncounter() {
  if (!isCastleThresholdCombat() || state.castleThresholdStatus !== "waiting") return false;
  const distance = Math.hypot(player.x - CASTLE_THRESHOLD_DAGGERS.x, player.y - CASTLE_THRESHOLD_DAGGERS.y);
  if (distance > CASTLE_THRESHOLD_DAGGERS.radius) return false;

  state.castleThresholdStatus = "cinematic";
  state.castleThresholdDoorClosed = true;
  arrows.length = 0;
  skeletonArrows.length = 0;
  spiritOrbs.length = 0;
  startCombatCinematic("castleThreshold");
  if (castleMusic.paused) tryPlayCastleMusic();
  enterVoicedCinematicStep();
  return true;
}

// The seals only stop her while the guards of the barracks still stand.
function holdBarracksSeals() {
  if (!isDeadBarracksCombat() || state.deadBarracksStatus === "cleared") return;
  if (pointInRect(player.x, player.y, DEAD_BARRACKS_RETURN_ZONE)) {
    player.x = DEAD_BARRACKS_RETURN_ZONE.x2 + 24;
    if (state.levelMessageTime <= 0.2) showLevelMessage(t("deadBarracksDoorSealed"), 2.6);
  } else if (pointInRect(player.x, player.y, DEAD_BARRACKS_GATE_ZONE)) {
    player.x = DEAD_BARRACKS_GATE_ZONE.x1 - 24;
    if (state.levelMessageTime <= 0.2) showLevelMessage(t("deadBarracksGateSealed"), 3.2);
  }
}

// Passages of the lower crypt: no door is ever taken without a key press, so a step
// into an archway during a fight cannot throw Miriel out of the room.
function tunnelExitAt(x, y) {
  const at = (zone) => pointInRect(x, y, zone);
  const to = (zone, location, spawn) => ({ ...zone, id: "tunnelPassage", location, spawn });

  if (isDeadBarracksCombat()) {
    if (state.deadBarracksStatus !== "cleared") return null;
    if (at(DEAD_BARRACKS_RETURN_EXIT)) return to(DEAD_BARRACKS_RETURN_EXIT, COMBAT_LOCATION_CASTLE_THRESHOLD, CASTLE_THRESHOLD_FROM_BARRACKS_SPAWN);
    if (at(DEAD_BARRACKS_GATE_ZONE)) return to(DEAD_BARRACKS_GATE_ZONE, COMBAT_LOCATION_NECROMANCER_HALL, NECROMANCER_HALL_FROM_BARRACKS_SPAWN);
    return null;
  }
  if (isCastleThresholdCombat()) {
    if (state.castleThresholdStatus === "waiting" && at(TUNNEL_LEFT_EXIT)) return to(TUNNEL_LEFT_EXIT, COMBAT_LOCATION_TUNNEL_BOUND_SOULS, TUNNEL_RIGHT_SPAWN);
    if (state.castleThresholdStatus === "complete" && at(CASTLE_THRESHOLD_STAIRS_ZONE)) return to(CASTLE_THRESHOLD_STAIRS_ZONE, COMBAT_LOCATION_DEAD_BARRACKS, DEAD_BARRACKS_SPAWN);
    return null;
  }
  if (isLowerCatacombCombat()) {
    return state.lowerCatacombCleared && at(CRYPT_EXITS.lowerDeep)
      ? to(CRYPT_EXITS.lowerDeep, COMBAT_LOCATION_TWIN_BLADES, twinBlades.entry) : null;
  }
  if (isTwinBladesCombat()) {
    if (at(TWIN_BLADES_STAIRS_EXIT)) return to(TWIN_BLADES_STAIRS_EXIT, COMBAT_LOCATION_LOWER_CATACOMB, LOWER_CATACOMB_FROM_TUNNEL_SPAWN);
    if (state.twinBladesCleared && at(TWIN_BLADES_ARCH_EXIT)) return to(TWIN_BLADES_ARCH_EXIT, COMBAT_LOCATION_TUNNEL_BONE_GALLERY, TUNNEL_LEFT_SPAWN);
    return null;
  }

  const roomIndex = currentTunnelRoomIndex();
  if (roomIndex < 0) return null;
  const rooms = [COMBAT_LOCATION_TUNNEL_BONE_GALLERY, COMBAT_LOCATION_TUNNEL_FLOODED_ECHO, COMBAT_LOCATION_TUNNEL_BOUND_SOULS];
  if (at(TUNNEL_LEFT_EXIT)) {
    return roomIndex === 0
      ? to(TUNNEL_LEFT_EXIT, COMBAT_LOCATION_TWIN_BLADES, twinBlades.fromGallery)
      : to(TUNNEL_LEFT_EXIT, rooms[roomIndex - 1], TUNNEL_RIGHT_SPAWN);
  }
  if (state.tunnelRoomsCleared[roomIndex] && at(TUNNEL_RIGHT_EXIT)) {
    return roomIndex === 2
      ? to(TUNNEL_RIGHT_EXIT, COMBAT_LOCATION_CASTLE_THRESHOLD, CASTLE_THRESHOLD_SPAWN)
      : to(TUNNEL_RIGHT_EXIT, rooms[roomIndex + 1], TUNNEL_LEFT_SPAWN);
  }
  return null;
}

// The clearing outside the crypt: the open exit she stands at, if any.
function clearingExit() {
  if (isCryptCombat() || isDaskwoodExplorationCombat() || !levelState.exitUnlocked) return null;
  const exit = currentExitZone();
  if (exit?.id === "east" && !clearingTrapIsArmed()) return exit;
  if (exit?.id === "west" && clearingTrapIsArmed() && levelState.bossDefeated) return exit;
  return null;
}

function tryCombatExitTransition() {
  const exit = clearingExit();
  if (!exit) return false;
  if (exit.id === "east") {
    startDaskwoodAfterBoss();
  } else {
    startCryptLocation(COMBAT_LOCATION_CRYPT_APPROACH, CRYPT_APPROACH_SPAWN);
    autosaveGame("crypt_chapter_started");
  }
  return true;
}

function updateFirePartDrops(dt) {
  if (!canDropFireArrowPart() && firePartDrops.length > 0) {
    firePartDrops.length = 0;
    return;
  }

  for (const drop of firePartDrops) {
    drop.pulse += dt;
    if (Math.hypot(player.x - drop.x, player.y - drop.y) < DROP_PICKUP_RADIUS) {
      player.fireArrowParts[drop.type] = true;
      drop.collected = true;
      if (hasAllFireArrowParts() && player.fireArrows < MAX_FIRE_ARROWS) {
        player.fireArrows = Math.min(MAX_FIRE_ARROWS, player.fireArrows + 1);
        clearFireArrowParts();
        firePartDrops.length = 0;
        showLevelMessage(t("fireArrowReady"), 1.8);
        return;
      }
    }
  }

  for (let index = firePartDrops.length - 1; index >= 0; index -= 1) {
    if (firePartDrops[index].collected) firePartDrops.splice(index, 1);
  }
}

function triggerTrap() {
  if (levelState.trapTriggered) return;
  levelState.trapApproachPending = false;
  levelState.trapTriggered = true;
  levelState.treeSpawned = true;
  levelState.treeHp = 3;
  levelState.phase = 0;
  levelState.waveSpawningActive = false;
  state.zombieSpawnTimer = 1.2;
  scheduleNextPartDrop();
  startCombatCinematic("trap");
  if (levelMusic.paused) tryPlayLevelMusic(false);
  enterVoicedCinematicStep();
}

function spawnPhaseWave() {
  if (levelState.phase === 0) {
    spawnWave({ normalZombies: 3, shieldFatZombies: 0, maxFatZombies: 0, delayStep: 0.28 });
  } else if (levelState.phase === 1) {
    spawnWave({ normalZombies: 3, shieldFatZombies: 1, maxFatZombies: 1, delayStep: 0.24 });
  } else if (levelState.phase === 2) {
    spawnWave({ normalZombies: 3, shieldFatZombies: 2, maxFatZombies: 2, delayStep: 0.20 });
  }
}

function spawnWave({ normalZombies = 0, shieldFatZombies = 0, maxFatZombies = MAX_FAT_ZOMBIES, delayStep = 0.22 }) {
  let delay = 0;
  for (let index = 0; index < normalZombies; index += 1) {
    const point = randomWalkableSpawnPoint();
    zombies.push(createZombie(point.x, point.y, delay));
    delay += delayStep;
  }
  const allowedFatZombies = Math.max(0, maxFatZombies - activeFatZombieCount());
  const fatZombiesToSpawn = Math.min(shieldFatZombies, allowedFatZombies);
  for (let index = 0; index < fatZombiesToSpawn; index += 1) {
    const point = randomWalkableSpawnPoint();
    zombies.push(createFatZombie(point.x, point.y, delay));
    delay += delayStep;
  }
}

function spawnBossFromLeftExit() {
  levelState.bossSpawned = true;
  showLevelMessage(t("bossIncoming"), 2.3);
  const boss = createBossZombie(24, TREE_Y);
  setZombieDirection(boss, 1, 0);
  boss.entryLeft = (92 - boss.x) / boss.walkSpeed;
  zombies.push(boss);
}

function treeCanBeHit() {
  return levelState.treeSpawned && levelState.treeHp > 0;
}

function arrowHitsTree(arrow) {
  return arrow.x >= TREE_HITBOX.x1 && arrow.x <= TREE_HITBOX.x2
    && arrow.y >= TREE_HITBOX.y1 && arrow.y <= TREE_HITBOX.y2;
}

function damageTree() {
  if (!treeCanBeHit()) return;
  levelState.treeHp = Math.max(0, levelState.treeHp - 1);
  levelState.phase = 3 - levelState.treeHp;
  if (levelState.treeHp <= 0) {
    levelState.waveSpawningActive = false;
    levelState.phase = 3;
    levelState.treeBurnLeft = TREE_BURN_SECONDS + TREE_EMBER_PAUSE;
    showLevelMessage(t("treeBurning"), TREE_BURN_SECONDS);
    feel("medium");
    return;
  }
  levelState.waveSpawningActive = true;
  state.zombieSpawnTimer = 0.8;
  showLevelMessage(`${t("treeHp")}: ${levelState.treeHp}/3`, 1.7);
}

function dropRandomFireArrowPart(x, y) {
  if (!canDropFireArrowPart()) return;
  const missing = FIRE_ARROW_PARTS.filter((part) => !player.fireArrowParts[part]);
  if (missing.length === 0) return;
  const type = missing[Math.floor(Math.random() * missing.length)];
  firePartDrops.push({
    type,
    x,
    y,
    pulse: Math.random() * 2,
    collected: false,
  });
}

function scheduleNextPartDrop() {
  state.nextPartDropKill = state.zombiesKilled + randomInt(PART_DROP_MIN_KILLS, PART_DROP_MAX_KILLS);
}

function canDropFireArrowPart() {
  return !state.fireArrowSkillUnlocked && player.fireArrows < MAX_FIRE_ARROWS;
}

function hasAllFireArrowParts() {
  return FIRE_ARROW_PARTS.every((part) => player.fireArrowParts[part]);
}

function clearFireArrowParts() {
  for (const part of FIRE_ARROW_PARTS) {
    player.fireArrowParts[part] = false;
  }
}

function currentCombatCinematicKeys() {
  if (state.combatCinematic === "trap") return trapCinematicKeys;
  if (state.combatCinematic === "barnEncounter") {
    return barnEncounterCinematicSteps.map((step) => step.key);
  }
  if (state.combatCinematic === "headmanNote") return headmanNoteCinematicKeys;
  if (state.combatCinematic === "cryptNote") return cryptNoteCinematicKeys;
  if (state.combatCinematic === "travelerNote") return ["cryptTravelerNote"];
  if (state.combatCinematic === "castleThreshold") {
    return castleThresholdCinematicSteps.map((step) => step.key);
  }
  if (state.combatCinematic === "hallDebt") {
    return hallDebtCinematicSteps.map((step) => step.key);
  }
  return [];
}

function startCombatCinematic(id) {
  if (id === "hallDebt") {
    const boss = zombies.find(z => z.kind === "mainNecromancer");
    if (boss) Object.assign(boss, NECROMANCER_THRONE, { dir:"down", facing:1, throneTime:0 });
    camera.y = 0;
  }
  state.combatCinematic = id;
  state.combatCinematicIndex = 0;
  controls.left = false;
  controls.right = false;
  controls.up = false;
  controls.down = false;
  player.moveClock = 0;
}

// The entrance doors slam first; the narrator speaks about it once the echo has started.
const THRESHOLD_DOOR = { step: 2, start: .22, slam: .64, words: .98, x: 90, y: 150, w: 370, h: 420, frames: 13, columns: 5 };
let thresholdDoorClock = Infinity;

function thresholdDoorsSwinging() {
  return state.combatCinematic === "castleThreshold" && state.combatCinematicIndex === THRESHOLD_DOOR.step
    && thresholdDoorClock < THRESHOLD_DOOR.words;
}

function updateThresholdDoors(dt) {
  const before = thresholdDoorClock;
  thresholdDoorClock += dt;
  const passed = (moment) => before < moment && thresholdDoorClock >= moment;
  if (passed(THRESHOLD_DOOR.start) && state.sfxVolume) playSfx(castleDoorsSound, .9);
  if (passed(THRESHOLD_DOOR.slam)) feel("medium");
  if (passed(THRESHOLD_DOOR.words)) playMorningVoice(castleThresholdCinematicSteps[THRESHOLD_DOOR.step].voice);
}

function drawThresholdDoors() {
  if (!state.castleThresholdDoorClosed) return;
  const { step, start, slam, x, y, w, h, frames, columns } = THRESHOLD_DOOR;
  let frame = frames - 1;
  if (state.combatCinematic === "castleThreshold") {
    if (state.combatCinematicIndex < step) return;
    if (state.combatCinematicIndex === step) {
      if (thresholdDoorClock < start) return;
      // The leaves gather speed inside the sheet; its frames follow each other evenly.
      const p = Math.min(1, (thresholdDoorClock - start) / (slam - start));
      frame = Math.min(frame, Math.floor(p * frame + .001));
    }
  }
  const image = locationImages.castleThresholdDoor;
  if (imageReady(image)) ctx.drawImage(image, frame % columns * w, Math.floor(frame / columns) * h, w, h, x - Math.round(camera.x), y - Math.round(camera.y), w, h);
}

function updateCombatCinematic(dt) {
  if (cryptBats.active()) return cryptBats.update(dt);
  if (thresholdDoorsSwinging()) return updateThresholdDoors(dt);
  if (state.combatCinematic === "hallDebt" && state.combatCinematicIndex >= hallDebtCinematicSteps.length) {
    const boss = zombies.find(z => z.kind === "mainNecromancer");
    if (!boss) return finishCombatCinematic();
    boss.throneTime += dt;
    const t = clamp((boss.throneTime - .42) / .98, 0, 1);
    boss.y = lerp(NECROMANCER_THRONE.y, NECROMANCER_LANDING.y, t*t*(3-2*t));
    if (t === 1) finishCombatCinematic();
    return;
  }
  if (state.combatCinematic !== "barnEncounter") return;

  const step = barnEncounterCinematicSteps[state.combatCinematicIndex];
  if (!step?.buildFormation) return;

  state.barnCinematicBuildTimer += dt;
  while (
    state.barnCinematicBuildTimer >= DASKWOOD_BARN_FORMATION_DELAY
    && state.barnCinematicBuildCount < DASKWOOD_BARN_FORMATION_SPAWNS.length
  ) {
    state.barnCinematicBuildTimer -= DASKWOOD_BARN_FORMATION_DELAY;
    state.barnCinematicBuildCount += 1;
  }
}

function advanceCombatCinematic() {
  if (twinBlades.opening()) {
    if (twinBlades.startPreview()) return true;
    twinBlades.endTombs();
    return true;
  }
  if (cryptBats.active()) return true;
  if (!state.combatCinematic) return false;
  if (state.combatCinematic === "barracksVictory") return true;

  if (state.combatCinematic === "barnEncounter") {
    const step = barnEncounterCinematicSteps[state.combatCinematicIndex];
    if (step?.buildFormation && state.barnCinematicBuildCount < DASKWOOD_BARN_FORMATION_SPAWNS.length) {
      state.barnCinematicBuildCount = DASKWOOD_BARN_FORMATION_SPAWNS.length;
      state.barnCinematicBuildTimer = 0;
      return true;
    }
  }

  if (state.combatCinematic === "hallDebt" && state.combatCinematicIndex >= hallDebtCinematicSteps.length) return true;
  // An impatient press skips the pause, not the line.
  if (thresholdDoorsSwinging()) {
    updateThresholdDoors(THRESHOLD_DOOR.words);
    return true;
  }
  state.combatCinematicIndex += 1;
  if (state.combatCinematic === "hallDebt" && state.combatCinematicIndex === hallDebtCinematicSteps.length) {
    // The final advance starts the descent from the throne, without another text page.
    morningVoice.pause();
    return true;
  }
  if (state.combatCinematicIndex >= currentCombatCinematicKeys().length) {
    finishCombatCinematic();
  } else {
    enterVoicedCinematicStep();
  }
  return true;
}

function isVoicedCombatCinematic() {
  if (cryptBats.active()) return true;
  return state.combatCinematic === "trap" || state.combatCinematic === "hallDebt" || state.combatCinematic === "castleThreshold" || state.combatCinematic === "barnEncounter";
}

function enterVoicedCinematicStep() {
  if (state.combatCinematic === "trap") {
    playMorningVoice(trapCinematicSteps[state.combatCinematicIndex].voice);
    return;
  }
  if (state.combatCinematic === "hallDebt") {
    playMorningVoice(hallDebtCinematicSteps[state.combatCinematicIndex].voice);
    return;
  }
  if (state.combatCinematic === "castleThreshold") {
    if (state.combatCinematicIndex === THRESHOLD_DOOR.step) {
      thresholdDoorClock = 0;
      morningVoice.pause();
      return;
    }
    playMorningVoice(castleThresholdCinematicSteps[state.combatCinematicIndex].voice);
    return;
  }
  if (state.combatCinematic !== "barnEncounter") return;

  const step = barnEncounterCinematicSteps[state.combatCinematicIndex];
  if (!step) return;
  playMorningVoice(step.voice);
  state.barnCinematicBuildTimer = 0;
  if (step?.buildFormation) {
    state.barnCinematicBuildCount = Math.max(state.barnCinematicBuildCount, 1);
    return;
  }

  if (state.combatCinematicIndex >= 5) {
    state.barnCinematicBuildCount = Math.max(state.barnCinematicBuildCount, 2);
  } else {
    state.barnCinematicBuildCount = Math.max(state.barnCinematicBuildCount, 1);
  }
}

function finishCombatCinematic() {
  const cinematic = state.combatCinematic;
  state.combatCinematic = null;
  state.combatCinematicIndex = 0;
  state.sceneFade = 0;
  if (cinematic === "trap") {
    morningVoice.pause();
    startTrapWave();
  }
  if (cinematic === "barnEncounter") {
    morningVoice.pause();
    startDaskwoodBarnAmbush();
  }
  if (cinematic === "headmanNote") {
    state.headmanNoteDropped = false;
    state.headmanNoteRead = true;
    autosaveGame("headman_note_read");
  }
  if (cinematic === "cryptNote") {
    state.cryptClueFound = true;
    altarOpeningAt = performance.now() / 1000;
    altarOpeningVoice = state.sfxVolume ? playSfx(altarOpeningSound, 0.74) : null;
    state.lightArrowSkillUnlocked = true;
    player.lightArrowSkillCooldown = 0;
    showLevelMessage(t("lightArrowSkillLearned"), 6.0);
    autosaveGame("light_arrow_unlocked");
  }
  if (cinematic === "castleThreshold") {
    morningVoice.pause();
    state.castleThresholdStatus = "complete";
    autosaveGame("castle_threshold_cinematic_complete", {
      screen: "game",
      location: COMBAT_LOCATION_CASTLE_THRESHOLD,
      spawn: CASTLE_THRESHOLD_SPAWN,
    });
  }
  if (cinematic === "hallDebt") {
    state.hallIntroSeen = true;
    const boss = zombies.find((zombie) => zombie.kind === "mainNecromancer");
    if (boss) {
      Object.assign(boss, NECROMANCER_LANDING);
      delete boss.throneTime;
      boss.attackCooldown = NECROMANCER_POST_INTRO_GRACE;
      boss.attackSequenceIndex = 0;
    }
    autosaveGame("hall_of_debt_intro_complete", {
      screen: "game",
      location: COMBAT_LOCATION_NECROMANCER_HALL,
      spawn: NECROMANCER_HALL_FROM_BARRACKS_SPAWN,
    });
  }
}

function startEndingSequence(corpse, playDialogue = true) {
  endingRuntime.laughterStartedAt = null;
  pauseFinalBossMusic();
  state.screen = "ending";
  state.paused = false;
  state.combatCinematic = null;
  state.combatCinematicIndex = 0;
  state.endingStage = "hallDialogue";
  state.endingDialogueIndex = 0;
  state.endingTimer = 0;
  state.endingFade = 0;
  state.endingCreditsOffset = 0;
  state.gameCompleted = true;
  state.sceneFade = 0;
  state.levelMessage = "";
  state.levelMessageTime = 0;

  corpse.hp = 0;
  corpse.state = "dying";
  corpse.stateTime = 0;
  corpse.hit = 0;
  endingRuntime.corpse = corpse;
  endingRuntime.lotanariX = LOTANARI_CAGE_POSITION.x;
  endingRuntime.lotanariY = LOTANARI_CAGE_POSITION.y;
  const approachSide = corpse.x >= LOTANARI_CAGE_POSITION.x ? -1 : 1;
  endingRuntime.lotanariTargetX = corpse.x + approachSide * 48;
  endingRuntime.lotanariTargetY = corpse.y + 2;
  endingRuntime.lotanariMoveClock = 0;
  endingRuntime.kicksPlayed = 0;
  // Let the last combat clicks settle before accepting deliberate dialogue input.
  endingRuntime.inputCooldown = 1.5;
  endingRuntime.waitingForVoicePreview = developerScene === "ending" && new URLSearchParams(location.search).has("voice");
  if (endingRuntime.waitingForVoicePreview) {
    state.lang = "ru";
    endingRuntime.inputCooldown = 0;
  } else if (playDialogue) {
    playMorningVoice(endingHallCinematicSteps[0].voice);
  }

  arrows.length = 0;
  skeletonArrows.length = 0;
  spiritOrbs.length = 0;
  spiritEchoPools.length = 0;
  frostBolts.length = 0;
  webTraps.length = 0;
  controls.left = false;
  controls.right = false;
  controls.up = false;
  controls.down = false;
  player.moveClock = 0;
  player.shootClock = 0;

  const focusX = (LOTANARI_CAGE_POSITION.x + corpse.x) / 2;
  const focusY = (LOTANARI_CAGE_POSITION.y + corpse.y) / 2;
  camera.x = clamp(focusX - VIEW_W * 0.5, 0, currentCombatMapWidth() - VIEW_W);
  camera.y = clamp(focusY - VIEW_H * 0.5, 0, currentCombatMapHeight() - VIEW_H);
}

const LOTANARI_STOMPS = [.94, 2.18, 4.02];
const LOTANARI_STOMP_END = 5.6;

function updateEndingSequence(dt) {
  if (state.endingStage === "credits" && document.hidden) return;
  if (state.endingStage === "credits" && endingRuntime.creditsPreroll > 0) {
    // Allow the audio device to start before scrolling. Never wait on a failed load.
    if (!creditsMusic.currentTime && !creditsMusic.error) {
      endingRuntime.creditsPreroll -= dt;
      return;
    }
    endingRuntime.creditsPreroll = 0;
  }
  state.lotanariFreedTime += dt;
  // Hold the remains in place for Lotanari after the collapse.
  if (endingRuntime.corpse) endingRuntime.corpse.stateTime = Math.min(1, endingRuntime.corpse.stateTime + dt);
  state.endingTimer += dt;
  endingRuntime.inputCooldown = Math.max(0, endingRuntime.inputCooldown - dt);

  if (state.endingStage === "hallDialogue") {
    const step = endingHallCinematicSteps[state.endingDialogueIndex];
    const focus = step?.camera === "player" ? player : step?.camera || LOTANARI_CAGE_POSITION;
    updateEndingHallCamera(focus);
    return;
  }

  if (state.endingStage === "hallWalk") {
    if (state.endingTimer < .45) return;
    endingRuntime.lotanariMoveClock += dt;
    const dx = endingRuntime.lotanariTargetX - endingRuntime.lotanariX;
    const dy = endingRuntime.lotanariTargetY - endingRuntime.lotanariY;
    const distance = Math.hypot(dx, dy);
    if (distance <= 7) {
      endingRuntime.lotanariX = endingRuntime.lotanariTargetX;
      endingRuntime.lotanariY = endingRuntime.lotanariTargetY;
      state.endingStage = "hallKick";
      state.endingTimer = 0;
      return;
    }
    const speed = 128;
    endingRuntime.lotanariX += dx / distance * Math.min(distance, speed * dt);
    endingRuntime.lotanariY += dy / distance * Math.min(distance, speed * dt);
    updateEndingHallCamera({
      x: (endingRuntime.lotanariX + endingRuntime.corpse.x) / 2,
      y: (endingRuntime.lotanariY + endingRuntime.corpse.y) / 2,
    });
    return;
  }

  if (state.endingStage === "hallKick") {
    updateEndingHallCamera({ x: endingRuntime.corpse.x, y: endingRuntime.corpse.y });
    while (endingRuntime.kicksPlayed < LOTANARI_STOMPS.length && state.endingTimer >= LOTANARI_STOMPS[endingRuntime.kicksPlayed]) {
      endingRuntime.kicksPlayed += 1;
      const kickDirection = endingRuntime.corpse.x >= endingRuntime.lotanariX ? 1 : -1;
      endingRuntime.corpse.x += kickDirection * 4;
      playRandomSfx(greatswordImpactSounds, 0.34);
    }
    if (state.endingTimer >= LOTANARI_STOMP_END) {
      state.endingStage = "hallAfterKick";
      playMorningVoice("./assets/audio/ending-hall-en/stomps.mp3");
      endingRuntime.inputCooldown = 0.65;
      state.endingTimer = 0;
    }
    return;
  }

  if (state.endingStage === "fadeToGarden") {
    state.endingFade = clamp(state.endingTimer / 1.15, 0, 1);
    if (state.endingTimer >= 1.15) {
      state.endingStage = "gardenFadeIn";
      state.endingTimer = 0;
      state.endingFade = 1;
      camera.x = ENDING_GARDEN_CAMERA.x;
      camera.y = ENDING_GARDEN_CAMERA.y;
    }
    return;
  }

  if (state.endingStage === "gardenFadeIn") {
    gardenFlakySwimmer.update(dt);
    state.endingFade = 1 - clamp(state.endingTimer / 1.15, 0, 1);
    if (state.endingTimer >= 1.15) {
      enterEndingGarden();
    }
    return;
  }

  if (state.endingStage === "gardenDialogue") {
    const line = endingGardenCinematicSteps[state.endingDialogueIndex].key;
    gardenFlakySwimmer.update(dt);
    if (line === "endingGardenFlakyFish" || line === "endingGardenLaughter") {
      const seal = gardenFlakySwimmer.flaky;
      seal.state = "swim";
      seal.opacity = 1;
      seal.view = "front";
      seal.targetX = 1140;
      seal.targetY = 256;
      seal.pauseTime = Math.hypot(seal.x-1140, seal.y-256) < 18 ? .5 : 0;
    }
    if (line === "endingGardenLaughter" && endingRuntime.laughterStartedAt === null && gardenLaughReady()) {
      endingRuntime.laughterStartedAt = state.endingTimer;
      endingRuntime.inputCooldown = 2.2;
      playSfx(gardenLaughter, .46);
    }
    state.endingFade = 0;
    return;
  }

  if (state.endingStage === "flakyCloseup") {
    state.endingFade = clamp((state.endingTimer - 2.75) / 1.15, 0, 1);
    if (state.endingTimer >= 3.90) beginEndingCredits();
    return;
  }

  if (state.endingStage === "credits") {
    // Catch up after slow frames, retaining the normal clock if audio is unavailable.
    state.endingTimer = Math.max(state.endingTimer, creditsMusic.currentTime || 0);
    state.endingCreditsOffset = state.endingTimer * ENDING_CREDITS_SPEED;
    if (state.endingCreditsOffset >= ENDING_CREDITS_FINISH_OFFSET) showEndingChoice();
  }
}

function updateEndingHallCamera(focus) {
  const targetX = clamp(focus.x - VIEW_W * 0.46, 0, currentCombatMapWidth() - VIEW_W);
  const targetY = clamp(focus.y - VIEW_H * 0.54, 0, currentCombatMapHeight() - VIEW_H);
  camera.x = lerp(camera.x, targetX, 0.10);
  camera.y = lerp(camera.y, targetY, 0.10);
}

function enterEndingGarden(preview = false) {
  state.endingStage = "gardenDialogue";
  state.endingDialogueIndex = 0;
  state.endingTimer = 0;
  state.endingFade = 0;
  endingRuntime.waitingForVoicePreview = preview;
  endingRuntime.inputCooldown = preview ? 0 : 0.65;
  if (!preview) playMorningVoice(endingGardenCinematicSteps[0].voice);
}

function gardenLaughReady() {
  // Follow the narrator's last word, with a timer fallback for unavailable audio.
  if (morningVoice.paused || !morningVoice.volume) return state.endingTimer >= 1.4;
  return morningVoice.currentTime >= 6.9 || state.endingTimer >= 8;
}

function advanceEndingSequence() {
  if (state.screen !== "ending") return false;
  if (endingRuntime.inputCooldown > 0) return false;
  if (state.endingStage === "creditsPreview") {
    beginEndingCredits();
    return true;
  }

  if (state.endingStage === "hallAfterKick") {
    morningVoice.pause();
    state.endingStage = "fadeToGarden";
    state.endingTimer = 0;
    return true;
  }

  if (state.endingStage === "hallDialogue") {
    endingRuntime.inputCooldown = 0.65;
    if (endingRuntime.waitingForVoicePreview) {
      endingRuntime.waitingForVoicePreview = false;
      playMorningVoice(endingHallCinematicSteps[0].voice);
    } else if (state.endingDialogueIndex < endingHallCinematicSteps.length - 1) {
      state.endingDialogueIndex += 1;
      playMorningVoice(endingHallCinematicSteps[state.endingDialogueIndex].voice);
    } else {
      morningVoice.pause();
      state.endingStage = "hallWalk";
      state.endingTimer = 0;
    }
    return true;
  }

  if (state.endingStage === "gardenDialogue") {
    endingRuntime.inputCooldown = 0.65;
    if (endingRuntime.waitingForVoicePreview || state.endingDialogueIndex < endingGardenCinematicSteps.length - 1) {
      if (!endingRuntime.waitingForVoicePreview) state.endingDialogueIndex += 1;
      endingRuntime.waitingForVoicePreview = false;
      state.endingTimer = 0;
      const step = endingGardenCinematicSteps[state.endingDialogueIndex];
      playMorningVoice(step.voice);
      if (step.key === "endingGardenLaughter") endingRuntime.inputCooldown = Infinity;
    } else {
      morningVoice.pause();
      state.endingStage = "flakyCloseup";
      state.endingTimer = 0;
      state.endingFade = 0;
    }
    return true;
  }

  if (state.endingStage === "credits" && state.endingTimer >= 4) {
    showEndingChoice();
    return true;
  }

  return false;
}

function beginEndingCredits() {
  state.endingStage = "credits";
  endingRuntime.creditsPreroll = state.musicVolume > 0 ? 0.25 : 0;
  creditsMusic.currentTime = 0;
  creditsMusic.volume = state.musicVolume;
  if (!document.hidden) playCreditsMusic();
  state.endingTimer = 0;
  state.endingFade = 0;
  state.endingCreditsOffset = 0;
  state.freeRoam = true;
  state.homeMirielOutfit = "home";
  player.hp = PLAYER_MAX_HP;
  autosaveGame("game_completed", {
    screen: "home",
    location: "garden",
    spawn: { x: 1110, y: 360, dir: "down" },
  });
}

function playCreditsMusic() {
  creditsMusic.play().catch(() => { /* Credits can still run without audio. */ });
}

function showEndingChoice() {
  creditsMusic.pause();
  state.endingStage = "postCredits";
  achievements.unlock("finale");
  if (state.torenMeeting === "notMet") achievements.unlock("torenMissed");
  state.endingTimer = 0;
  state.endingFade = 0;
  state.endingChoiceIndex = 0;
}

function startFreeRoam() {
  state.freeRoam = true;
  kitchenDiceTable.sit();
  gardenVolley.stop();
  state.gameCompleted = true;
  state.flakyQuestStatus = "complete";
  state.doorQuestStatus = "armed";
  state.homeMirielOutfit = "home";
  state.forestZombieDefeated = true;
  state.homeDialogueNode = null;
  state.gardenBenchId = null;
  state.endingStage = "none";
  state.endingTimer = 0;
  state.endingFade = 0;
  state.endingCreditsOffset = 0;
  endingRuntime.corpse = null;
  player.hp = PLAYER_MAX_HP;
  startHomeMode("garden", { x: 820, y: 570, dir: "down" });
  showHomeMessage("freeRoamStarted", 3.2);
  autosaveGame("free_roam_started", {
    screen: "home",
    location: "garden",
    spawn: { x: 820, y: 570, dir: "down" },
  });
}

function activateEndingChoice(index = state.endingChoiceIndex) {
  if (index === 0) startFreeRoam();
  else finishEndingSequence();
}

function finishEndingSequence() {
  state.endingStage = "none";
  state.endingTimer = 0;
  state.endingFade = 0;
  state.endingCreditsOffset = 0;
  endingRuntime.corpse = null;
  returnToTitle();
}

function drawEndingSequence(time) {
  if (["hallDialogue", "hallWalk", "hallKick", "hallAfterKick", "fadeToGarden"].includes(state.endingStage)) {
    drawEndingHall(time);
  } else if (["gardenFadeIn", "gardenDialogue"].includes(state.endingStage)) {
    drawEndingGarden(time);
  } else if (state.endingStage === "flakyCloseup") {
    drawEndingFlakyCloseup(time);
  } else if (state.endingStage === "creditsPreview") {
    drawEndingCredits();
    drawPixelText(t("endingCreditsHome"), VIEW_W / 2, 311, 36, "#f1c75f", "center");
    const button = {type: "endingContinue", x: VIEW_W / 2 - 160, y: 370, w: 320, h: 52};
    drawGlassPanel(button.x, button.y, button.w, button.h, 0.88);
    drawPixelText(t("endingContinueHint"), VIEW_W / 2, 403, 18, "#c9f3a4", "center");
    uiRects.push(button);
  } else if (state.endingStage === "credits") {
    drawEndingCredits();
  } else if (state.endingStage === "postCredits") {
    drawEndingPostCredits();
  }

  if (state.endingFade > 0) {
    ctx.save();
    ctx.globalAlpha = clamp(state.endingFade, 0, 1);
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    ctx.restore();
  }
}

function drawEndingHall(time) {
  drawCombatBackground();
  const entities = [
    { type: "player", y: player.y },
    { type: "lotanari", y: state.endingStage === "hallKick" || state.endingStage === "hallAfterKick" ? Infinity : endingRuntime.lotanariY },
  ];
  if (endingRuntime.corpse) entities.push({ type: "corpse", y: endingRuntime.corpse.y });
  entities.sort((a, b) => a.y - b.y);

  for (const entity of entities) {
    if (entity.type === "player") drawPlayer();
    else if (entity.type === "corpse") {
      const corpse = endingRuntime.corpse;
      const age = lotanariImpactAge();
      const press = age < .32 ? Math.sin(Math.sqrt(age / .32) * Math.PI) * (endingRuntime.kicksPlayed === 3 ? .24 : .17) : 0;
      ctx.save();
      const x = corpse.x - camera.x, y = corpse.y - camera.y + 8;
      ctx.translate(x,y);
      ctx.scale(1 + press*.32, 1 - press);
      ctx.translate(-x,-y);
      drawZombie(corpse,time);
      ctx.restore();
    }
    else {
      if (state.endingStage === "hallDialogue" && state.lotanariFreedTime < 1.25) {
        drawLotanariCage(time, null, Math.max(.001,state.lotanariFreedTime / 1.25));
      } else drawLotanariFinale();
    }
  }

  if (lotanariImpactAge() < .62) drawEndingKickImpact();

  if (state.endingStage === "hallDialogue") {
    const step = endingHallCinematicSteps[state.endingDialogueIndex];
    if (endingRuntime.waitingForVoicePreview) drawEndingDialogue("Послушать разговор после победы");
    else if (step) drawEndingDialogue(t(step.key));
  }
  if (state.endingStage === "hallAfterKick") {
    drawEndingDialogue(t("endingHallKickDescription"), true);
  }
}

function drawEndingLotanari(worldX, worldY, frameIndex = 3, scale = 1) {
  const image = arenaImages.lotanariFreedSheet;
  if (!imageReady(image)) return;
  const frame = clamp(Math.floor(frameIndex), 0, 3);
  const sourceX = Math.floor(frame * image.naturalWidth / 4);
  const sourceRight = Math.floor((frame + 1) * image.naturalWidth / 4);
  const sourceW = sourceRight - sourceX;
  const drawH = 82 * scale;
  const drawW = drawH * sourceW / image.naturalHeight;
  const x = worldX - camera.x;
  const y = worldY - camera.y;
  ctx.save();
  ctx.globalAlpha = 0.97;
  ctx.shadowColor = "#9ccf8c";
  ctx.shadowBlur = 8;
  ctx.drawImage(image, sourceX, 0, sourceW, image.naturalHeight, x - drawW / 2, y - drawH, drawW, drawH);
  ctx.restore();
}

function drawLotanariFinale() {
  const image = arenaImages.lotanariStomp;
  const { lotanariX, lotanariY, corpse } = endingRuntime;
  const x = Math.round(lotanariX-camera.x), y = Math.round(lotanariY-camera.y);
  const facing = corpse.x >= lotanariX ? 1 : -1;
  const t = state.endingTimer;
  let pose = 11;
  if (state.endingStage === "hallDialogue") {
    const sheet = arenaImages.lotanariCaptive;
    if (!imageReady(sheet)) return;
    const frame = state.lotanariFreedTime < 1.7 ? 1 : 2;
    ctx.drawImage(sheet,frame*256,4*272,256,272,x-38,y-79,76,82);
    return;
  }
  if (!imageReady(image)) return;
  if (state.endingStage === "hallWalk") {
    pose = t < .45 ? 4 : Math.floor(endingRuntime.lotanariMoveClock*8)%4;
  } else if (state.endingStage === "hallKick") {
    pose = 4;
    for (let i=0;i<LOTANARI_STOMPS.length;i++) {
      const age = t - LOTANARI_STOMPS[i];
      const base = i === 1 ? 8 : 4;
      if (age < (i === 2 ? -.65 : -.38)) break;
      pose = age < 0 ? base+1 : age < .32 ? base+2 : i===2 && age>.67 ? 11 : base;
    }
  }
  const pivot = [139,145,139,145,122,113,107,122,128,114,110,132][pose];
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(facing,1);
  ctx.globalAlpha = .36;
  drawPixelEllipse(-24,-5,48,10,"#080511");
  ctx.globalAlpha = 1;
  const scale = pose===6 || pose===10 ? .266 : .29;
  ctx.drawImage(image,(pose%4)*256,Math.floor(pose/4)*272,256,272,-pivot*scale,-261*scale,256*scale,272*scale);
  ctx.restore();
}

function lotanariImpactAge() {
  if (state.endingStage !== "hallKick" || !endingRuntime.kicksPlayed) return Infinity;
  return Math.max(0, state.endingTimer - LOTANARI_STOMPS[endingRuntime.kicksPlayed - 1]);
}

function drawEndingKickImpact() {
  const age = lotanariImpactAge();
  const hit = endingRuntime.kicksPlayed;
  const side = Math.sign(endingRuntime.corpse.x - endingRuntime.lotanariX);
  const x = endingRuntime.lotanariX - camera.x + side * (hit === 2 ? 19 : 25);
  const y = endingRuntime.lotanariY - camera.y - 3;
  const strength = hit === 3 ? 1.22 : .92;
  drawFootDust(x, y, age, strength, side*.3, 0, hit);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.shadowColor = "#9a50ff";
  ctx.shadowBlur = 5;
  for (let i=0; i<13; i++) {
    const seed = i*17 + hit*7;
    const t = age / (.38 + seed%7 * .04);
    if (t >= 1) continue;
    const dx = Math.sin(seed*2.37) * (10 + seed%23) * strength;
    const rise = (9 + seed%19) * strength;
    const px = x + dx*(1-(1-t)**2);
    const py = y - rise*4*t*(1-t) - t*5;
    ctx.globalAlpha = (1-t)*.88;
    block(px,py,i%3 ? 2 : 3,2,i%3 ? "#9149d6" : "#dfbaff");
  }
  ctx.restore();
}

// Atlas rows, standing heights and staggered turn delays. Preserve the conversation circle.
const LOTANARI_GARDEN_FOOT_OFFSET = 28;
const gardenTurns = {
  lotanari: [0, 84, .09],
  miriel: [1, 83, .17],
  katarina: [2, 91, 0],
  grimgold: [3, 83, .13],
};

function drawGardenReaction(type) {
  const image = arenaImages.gardenLaughter;
  if (!imageReady(image) || endingGardenCinematicSteps[state.endingDialogueIndex]?.key !== "endingGardenLaughter") return false;
  const [row, height, delay] = gardenTurns[type];
  const t = state.endingTimer - delay;
  if (t < 0 || (type === "miriel" && t < .12)) return false;
  const actor = endingGardenCast[type];
  const x = actor.x - camera.x;
  const y = actor.y - camera.y - (type === "lotanari" ? LOTANARI_GARDEN_FOOT_OFFSET : 0);
  const laugh = endingRuntime.laughterStartedAt === null ? -1 : t - endingRuntime.laughterStartedAt;
  const beat = Math.sin(laugh * (13 + row * .7));
  const laughing = laugh > 0 && laugh < 3.85;
  const frame = laughing ? (beat > 0 ? 3 : 2) : t < .2 && type !== "miriel" ? 0 : 1;
  const scale = height / 240;
  const sway = laughing ? Math.round(beat*1.5) : 0;
  ctx.save();
  ctx.globalAlpha = .30;
  drawPixelEllipse(x-24,y-8,48,13,"#07100a");
  ctx.globalAlpha = 1;
  ctx.drawImage(image,frame*200,row*256,200,256,Math.round(x-100*scale)+sway,
    Math.round(y-247*scale),Math.round(200*scale),Math.round(256*scale));
  ctx.restore();
  return true;
}

function drawEndingGarden(time) {
  camera.x = ENDING_GARDEN_CAMERA.x;
  camera.y = ENDING_GARDEN_CAMERA.y;
  drawHomeBackground(homeLocations.garden);
  drawGardenPoolWater(time);
  drawGardenFlaky(time);

  const cast = [
    { type: "grimgold", y: endingGardenCast.grimgold.y },
    { type: "lotanari", y: endingGardenCast.lotanari.y },
    { type: "katarina", y: endingGardenCast.katarina.y },
    { type: "miriel", y: endingGardenCast.miriel.y },
  ].sort((a, b) => a.y - b.y);

  for (const member of cast) {
    if (drawGardenReaction(member.type)) continue;
    if (member.type === "lotanari") {
      const { x, y } = endingGardenCast.lotanari;
      ctx.save();
      ctx.globalAlpha = .30;
      drawPixelEllipse(x-camera.x-24, y-camera.y-LOTANARI_GARDEN_FOOT_OFFSET-8, 48, 13, "#07100a");
      ctx.restore();
    }
    if (member.type === "grimgold") drawHomeCharacter(homeGrimgold, endingGardenCast.grimgold, time, 0.13);
    else if (member.type === "lotanari") drawEndingLotanari(
      endingGardenCast.lotanari.x,
      endingGardenCast.lotanari.y,
      2,
      ENDING_GARDEN_LOTANARI_SCALE
    );
    else if (member.type === "katarina") drawHomeCharacter(homeKatarina, endingGardenCast.katarina, time, 0.42);
    else drawHomeCharacter(miriel, endingGardenCast.miriel, time, 0.36);
  }

  drawHomeOverlay({ imageKey: "gardenForegroundTrees" }, time);
  drawEndingEveningTint(time);

  if (state.endingStage === "gardenDialogue") {
    const step = endingGardenCinematicSteps[state.endingDialogueIndex];
    if (endingRuntime.waitingForVoicePreview) drawEndingDialogue("Послушать разговор в саду");
    else if (step) drawEndingDialogue(t(step.key));
  }
}

function drawEndingEveningTint(time) {
  ctx.save();
  const tint = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  tint.addColorStop(0, "rgba(25, 31, 72, 0.42)");
  tint.addColorStop(0.58, "rgba(35, 43, 74, 0.24)");
  tint.addColorStop(1, "rgba(68, 45, 66, 0.18)");
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  ctx.globalCompositeOperation = "lighter";
  for (let index = 0; index < 8; index += 1) {
    const x = 180 + (index * 173) % 980;
    const y = 120 + (index * 89) % 410 + Math.sin(time * 1.7 + index) * 5;
    ctx.globalAlpha = 0.18 + Math.sin(time * 2.3 + index * 0.8) * 0.08;
    ctx.fillStyle = "#d8ef8e";
    ctx.beginPath();
    ctx.arc(x, y, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawEndingFlakyCloseup(time) {
  const sourceX = 880;
  const sourceY = 45;
  const sourceW = 600;
  const sourceH = sourceW * VIEW_H / VIEW_W;
  const background = locationImages.garden;
  if (imageReady(background)) ctx.drawImage(background, sourceX, sourceY, sourceW, sourceH, 0, 0, VIEW_W, VIEW_H);

  ctx.save();
  ctx.scale(VIEW_W / sourceW, VIEW_H / sourceH);
  ctx.translate(-sourceX, -sourceY);
  drawGardenWaterOverlay(time);
  ctx.restore();

  const flakyFrameIndex = state.endingTimer < 0.72
    ? 0
    : state.endingTimer < 1.05
      ? 1
      : 2;
  const flakyFrame = homeImages.gardenFlaky[flakyFrameIndex];
  if (imageReady(flakyFrame)) {
    ctx.save();
    ctx.scale(VIEW_W / sourceW, VIEW_H / sourceH);
    ctx.translate(-sourceX, -sourceY);
    drawGardenFlakyFrame(flakyFrame);
    ctx.restore();
  }

  drawEndingEveningTint(time);
  ctx.save();
  const vignette = ctx.createRadialGradient(VIEW_W * 0.56, VIEW_H * 0.50, 120, VIEW_W * 0.56, VIEW_H * 0.50, 690);
  vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
  vignette.addColorStop(0.72, "rgba(0, 0, 0, 0.10)");
  vignette.addColorStop(1, "rgba(0, 0, 0, 0.58)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.restore();
}

function drawEndingDialogue(text, canContinue = true) {
  const panelX = 64;
  const panelY = VIEW_H - 184;
  const panelW = VIEW_W - 128;
  const panelH = 144;
  drawGlassPanel(panelX, panelY, panelW, panelH, 0.78);
  drawHomeDialogueText(text, panelX + 32, panelY + 28, panelW - 64, 25, 19);
  if (!canContinue) return;
  const button = { type: "endingContinue", x: panelX + panelW - 278, y: panelY + panelH - 42, w: 256, h: 32 };
  const ready = endingRuntime.inputCooldown <= 0;
  drawGlassPanel(button.x, button.y, button.w, button.h, ready ? 0.88 : 0.45);
  drawPixelText(t("endingContinueHint"), button.x + button.w / 2, button.y + 22, 14, ready ? "#c9f3a4" : "#8c9687", "center");
  if (ready) uiRects.push(button);
}

function endingCreditsLines() {
  return [
    { text: "BLADESONG 2", size: 44, color: "#f1c75f", gap: 70 },
    { text: "MIRIEL'S QUEST", size: 28, color: "#f7efd5", gap: 92 },
    { text: t("endingCreditsHome"), size: 20, color: "#bfe8a2", gap: 100 },
    { text: t("creditIdea"), size: 19, color: "#fff0b8", gap: 58 },
    { text: t("creditTech"), size: 19, color: "#fff0b8", gap: 58 },
    { text: t("creditConsult"), size: 19, color: "#fff0b8", gap: 58 },
    { text: t("creditCombatAudio"), size: 19, color: "#fff0b8", gap: 58 },
    { text: t("creditBasedOn"), size: 18, color: "#e5d8b5", gap: 68 },
    { text: "MIRIEL • KATARINA • LOTANARI • GRIMGOLD", size: 20, color: "#d8efa7", gap: 76 },
    { text: t("endingCreditsFlaky"), size: 21, color: "#f1c75f", gap: 124 },
    { text: t("endingCreditsThanks"), size: 30, color: "#ffffff", gap: 120 },
  ];
}

function drawEndingCredits() {
  ctx.fillStyle = "#020807";
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const glow = ctx.createRadialGradient(VIEW_W / 2, VIEW_H * 0.48, 40, VIEW_W / 2, VIEW_H * 0.48, 620);
  glow.addColorStop(0, "rgba(31, 83, 60, 0.24)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  let y = VIEW_H + 30 - state.endingCreditsOffset;
  for (const line of endingCreditsLines()) {
    drawWrappedText(line.text, VIEW_W / 2, y, 1040, line.size + 8, line.size, line.color, "center");
    y += line.gap;
  }
}

function drawEndingPostCredits() {
  ctx.fillStyle = "#020807";
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const glow = ctx.createRadialGradient(VIEW_W / 2, VIEW_H * 0.44, 30, VIEW_W / 2, VIEW_H * 0.44, 620);
  glow.addColorStop(0, "rgba(42, 102, 70, 0.32)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  const panelX = 220;
  const panelY = 108;
  const panelW = VIEW_W - panelX * 2;
  const panelH = 500;
  drawGlassPanel(panelX, panelY, panelW, panelH, 0.84);
  drawPixelText(t("endingChoiceTitle"), VIEW_W / 2, panelY + 74, 34, "#f1c75f", "center");
  drawPixelText(t("endingChoicePrompt"), VIEW_W / 2, panelY + 122, 20, "#e9e1c8", "center");

  const buttons = [
    { label: t("endingFreeRoam"), y: panelY + 174 },
    { label: t("endingMainMenu"), y: panelY + 252 },
  ];
  for (let index = 0; index < buttons.length; index += 1) {
    const button = buttons[index];
    const x = VIEW_W / 2 - 230;
    drawSmallButton(x, button.y, 460, 58, button.label, state.endingChoiceIndex === index);
    uiRects.push({ type: "endingChoice", index, x, y: button.y, w: 460, h: 58 });
  }
  drawWrappedText(t("endingFreeRoamHint"), VIEW_W / 2, panelY + 354, panelW - 130, 26, 17, "#bfe8a2", "center");
  drawPixelText("↑ / ↓  •  Enter", VIEW_W / 2, panelY + panelH - 34, 15, "#9fcf92", "center");
}

function startTrapWave() {
  levelState.waveSpawningActive = true;
  state.zombieSpawnTimer = 1.2;
  showLevelMessage(t("objectiveFire"), 2.4);
}

function startDaskwoodBarnCinematic() {
  state.barnEncounterStatus = "cinematic";
  arrows.length = 0;
  zombies = createDaskwoodBarnFormationZombies(true);
  state.barnCinematicBuildTimer = 0;
  state.barnCinematicBuildCount = 1;

  const firstZombie = zombies[0];
  const dx = firstZombie.x - player.x;
  const dy = firstZombie.y - player.y;
  setPlayerDirection(dx, dy);
  player.moveClock = 0;
  player.shootClock = 0.4;
  player.shootDuration = 0.4;
  player.shootFromCharge = false;
  startCombatCinematic("barnEncounter");
  if (daskwoodMusic.paused) tryPlayDaskwoodMusic(false);
  enterVoicedCinematicStep();
}

function startDaskwoodBarnAmbush() {
  state.barnEncounterStatus = "fight";
  state.barnDoorHp = DASKWOOD_BARN_DOOR_TARGET.maxHp;
  state.barnDoorHitFlash = 0;
  state.barnExtraSpawnTimer = DASKWOOD_BARN_WINDOW_SPAWN_INTERVAL;
  state.barnExtraSpawnCount = 0;
  state.barnCinematicBuildTimer = 0;
  state.barnCinematicBuildCount = 0;
  arrows.length = 0;
  if (!zombies.some((zombie) => zombie.cinematicFormation)) {
    zombies = createDaskwoodBarnFormationZombies(false);
  }
  for (const zombie of zombies) {
    if (zombie.cinematicFormation) {
      delete zombie.cinematicFormation;
      delete zombie.cinematicFormationIndex;
    }
    zombie.stateTime = Math.max(0, zombie.stateTime);
    zombie.state = "walk";
  }
}

function showLevelMessage(message, seconds = 1.6) {
  state.levelMessage = message;
  state.levelMessageTime = seconds;
}

function randomInt(min, max) {
  return Math.floor(min + Math.random() * (max - min + 1));
}

function moveZombie(zombie, dx, dy) {
  const mapW = currentCombatMapWidth();
  const mapH = currentCombatMapHeight();
  const nextX = clamp(zombie.x + dx, 24, mapW - 24);
  const nextY = clamp(zombie.y + dy, 24, mapH - 24);
  if (zombie.kind === "spirit" && isLowerCatacombCombat() && nextY > 755) return false;
  if (isWalkablePoint(nextX, nextY)) {
    zombie.x = nextX;
    zombie.y = nextY;
    return true;
  }
  return false;
}

function isZombieTargetable(zombie) {
  if (zombie.kind==="bogArcher" && !bogArchers.land(zombie)) return false;
  return zombie.state !== "spawning"
    && zombie.state !== "boneFlight"
    && zombie.state !== "boneRise"
    && zombie.state !== "vanish"
    && zombie.state !== "dying"
    && zombie.state !== "fallen"
    && zombie.state !== "revive"
    && zombie.stateTime >= 0;
}

function killZombie(zombie, gain = 1) {
  if (zombie.roomIndex === 2 && zombie.kind === "spirit") playImpact("soulGone", 0.57 * gain);
  if (zombie.roomIndex === 2 && zombie.kind === "spiritGuardian") {
    stopGuardianCharge(zombie);
    playSfx(guardianSounds.death, 0.9 * gain);
  }
  if (zombie.kind==="spirit" && zombie.roomIndex===0 && currentTunnelRoomIndex()===0 && galleryBones.possess(zombie)) return;
  feel(zombie.kind === "boss" || zombie.kind === "headmanBoss" || zombie.kind === "mainNecromancer" ? "large" : "medium");
  if (isDeadBarracksCombat() && (zombie.kind === "deathKnight" || zombie.kind === "arcaneKnight")) {
    handleDeadBarracksEnemyDeath(zombie);
    return;
  }
  if (zombie.kind === "spirit" && zombie.roomIndex === 2 && zombie.linkedPartnerId !== null) {
    const partner = zombies.find((enemy) => (
      enemy.id === zombie.linkedPartnerId
      && enemy.kind === "spirit"
      && enemy.state !== "dying"
    ));
    if (partner) {
      partner.boundEnragedTime = TUNNEL_BOUND_ENRAGE_TIME;
      playSfx(guardianSounds["soul-rage"], 0.48 * gain);
      partner.abilityCooldown = Math.min(partner.abilityCooldown || 0.8, 0.55);
    }
  }
  zombie.state = "dying";
  zombie.stateTime = 0;
  const bossAchievement = { boss: "commander", headmanBoss: "headman", mainNecromancer: "lotanari" }[zombie.kind];
  if (bossAchievement) {
    achievements.unlock(bossAchievement);
    if (!zombie.mirielWasHit) achievements.unlock("untouched");
  }
  if (zombie.kind === "headmanBoss") {
    state.townHallBossDefeated = true;
    state.headmanNoteDropped = true;
    state.headmanNoteRead = false;
    state.headmanNoteX = zombie.x;
    state.headmanNoteY = zombie.y;
    if (state.magicFlaskQuestStatus !== "complete") state.magicFlaskQuestStatus = "returnToPeasant";
    headmanKnives.length = 0;
    headmanAoes.length = 0;
    headmanCrystals.length = 0;
    for (const minion of zombies) {
      if (minion !== zombie && minion.state !== "dying") {
        minion.state = "dying";
        minion.stateTime = 2.4;
      }
    }
    showLevelMessage(t("townHallNoteDropped"), 4.0);
  } else if (zombie.kind === "mainNecromancer") {
    state.necromancerPhase = 4;
    state.lotanariFreed = true;
    state.lotanariFreedTime = 0;
    state.lotanariDefeated = false;
    necromancerSoulSpearLines.length = 0;
    necromancerGraveHands.length = 0;
    necromancerDeathWaves.length = 0;
    necromancerSoulBursts.length = 0;
    necromancerSoulFragments.length = 0;
    necromancerGraveTrapOrbs.length = 0;
    startEndingSequence(zombie);
  } else if (zombie.kind === "boss") {
    levelState.bossDefeated = true;
    levelState.exitUnlocked = true;
    levelState.waveSpawningActive = false;
    tryPlayDaskwoodMusic(true);
    for (const minion of zombies) {
      if (minion !== zombie && minion.kind !== "boss" && minion.state !== "dying") {
        minion.state = "dying";
        minion.stateTime = 2.4;
      }
    }
    state.fireArrowSkillUnlocked = true;
    player.fireArrowSkillCooldown = 0;
    player.magicFlaskCooldown = 0;
    player.healFlash = 0;
    player.fireArrows = 0;
    clearFireArrowParts();
    firePartDrops.length = 0;
    showLevelMessage(t("fireArrowSkillLearned"), 6.0);
  } else {
    if (zombie.kind === "spiritGuardian") spiritOrbs.length = 0;
    state.zombiesKilled += 1;
    if (!levelState.trapTriggered && zombie.isStartingZombie) state.startingZombiesKilled += 1;
    if (levelState.trapTriggered && canDropFireArrowPart() && state.zombiesKilled >= state.nextPartDropKill) {
      dropRandomFireArrowPart(zombie.x, zombie.y);
      scheduleNextPartDrop();
    }
  }
  if (zombie.kind==="daggerWraith") {
    playImpact("bone",.86);
    player.lightArrowSkillCooldown=0; // the freed soul gives the light back
  }
  else if (zombie.kind==="bogArcher" && currentTunnelRoomIndex()===1) player.fireArrowSkillCooldown=0;
  else if (zombie.kind==="galleryBone") playImpact("bone",.8);
  else if (bossVoiceBanks[zombie.kind]) playBossVoice(zombie, "death", false, gain);
  else if (zombie.kind !== "spirit" && zombie.kind !== "spiritGuardian") playRandomZombieDeath();
}

function handleDeadBarracksEnemyDeath(enemy) {
  enemy.hp = 0;
  enemy.state = "fallen";
  enemy.stateTime = 0;
  enemy.actionTime = 0;
  enemy.actionTriggered = false;
  if (enemy.kind === "deathKnight") playBossVoice(enemy, "death");
  else playSfx(castleEnemyDeathSound, 0.48);
  if (enemy.kind === "arcaneKnight") playRandomSfx(magicShieldSounds, 0.36);

  const otherKind = enemy.kind === "deathKnight" ? "arcaneKnight" : "deathKnight";
  const other = deadBarracksEnemy(otherKind);
  if (!other || other.state === "fallen") {
    completeDeadBarracksEncounter();
    return;
  }

  if (!state.deadBarracksFirstDeathKind) {
    state.deadBarracksFirstDeathKind = enemy.kind;
    state.deadBarracksPairTimer = DEAD_BARRACKS_SOUL_LINK_WINDOW;
  }

  if (enemy.kind === "arcaneKnight" && other.kind === "deathKnight") {
    other.enraged = true;
    other.chargeCooldown = Math.min(other.chargeCooldown, 1.35);
    playBossVoice(other, "phase");
  }
}

const barracksCenter = {x:840, y:484, dir:"right"};
const barracksVictory = {clock:0, zoom:1, speech:0, path:[], startX:0, startY:0, voice:false};

// Only a few positions tucked behind the lower bunks require a detour.
function pathToBarracksCenter(start) {
  const clear = (a,b) => {
    const steps = Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)*2);
    for (let i=1;i<=steps;i++) {
      if (!isWalkablePoint(lerp(a.x,b.x,i/steps),lerp(a.y,b.y,i/steps))) return false;
    }
    return true;
  };
  if (clear(start,barracksCenter)) return [barracksCenter];
  let best=null, shortest=Infinity;
  for (let dx=-240;dx<=240;dx+=8) {
    const via={x:start.x+dx,y:start.y-120};
    const length=Math.hypot(dx,120)+Math.hypot(via.x-barracksCenter.x,via.y-barracksCenter.y);
    if (length<shortest && clear(start,via) && clear(via,barracksCenter)) {
      best=via;
      shortest=length;
    }
  }
  return best ? [best,barracksCenter] : [barracksCenter];
}

function beginBarracksVictory() {
  startCombatCinematic("barracksVictory");
  Object.assign(barracksVictory,{clock:0,zoom:1,speech:0,voice:false,voiceElapsed:0,
    startX:camera.x,startY:camera.y,path:pathToBarracksCenter(player)});
  player.powerShotCastTime=player.shootClock=player.healFlash=player.combatRest=0;
  player.hurtEffectTime=player.hurtClock=0;
  player.aimTargetX=player.aimTargetY=null;
  state.levelMessageTime=0;
}

function updateBarracksVictory(dt) {
  const scene=barracksVictory;
  scene.clock+=dt;
  updateZombies(dt); // finish both death animations
  updateArrows(dt);
  barracksArmor.update(dt);
  for (const key of ["powerShotCooldown","fireArrowSkillCooldown","lightArrowSkillCooldown","magicFlaskCooldown"]) {
    player[key]=Math.max(0,player[key]-dt);
  }
  if (scene.clock>.55 && scene.path.length) {
    const next=scene.path[0];
    const x=player.x,y=player.y,dx=next.x-x,dy=next.y-y;
    const distance=Math.hypot(dx,dy);
    const step=dt*184;
    if (distance>0) {
      setPlayerDirection(dx/distance,dy/distance);
      player.x=lerp(x,next.x,Math.min(1,step/distance));
      player.y=lerp(y,next.y,Math.min(1,step/distance));
      updatePlayerFootsteps(x,y,dt);
      player.moveClock+=dt*.81;
    }
    if (distance<=step) scene.path.shift();
    if (!scene.path.length) {
      player.moveClock=0;
      player.lastAimX=1; player.lastAimY=0;
      setPlayerDirection(1,0);
    }
  }
  if (!scene.voice && !scene.path.length && scene.clock>=2.6) {
    scene.voice=true;
    playMorningVoice("./assets/audio/crypt-en/last-minions.mp3");
  }
  if (scene.voice) {
    scene.voiceElapsed+=dt;
    // Follow playback, with a bounded wait if the browser stalls or denies audio.
    const playing=!morningVoice.paused && morningVoice.currentTime>0;
    scene.speech=playing ? Math.max(morningVoice.currentTime,scene.voiceElapsed-.75) : scene.speech+dt;
  }
  // Pull back across the room, drift toward the sealed gate, then return
  // to the normal gameplay framing without a cut or a camera correction.
  const smooth=n=>{const u=clamp(n,0,1);return u*u*(3-2*u);};
  const wide=smooth(scene.clock/3.65), gate=smooth((scene.speech-.95)/3.65);
  const back=smooth((scene.speech-4.6)/1.9);
  scene.zoom=lerp(lerp(lerp(1,.776,wide),1.09,gate),1,back);
  const w=VIEW_W/scene.zoom,h=VIEW_H/scene.zoom;
  const right=HOME_MAP_W-w, bottom=HOME_MAP_H-h;
  camera.x=lerp(lerp(lerp(scene.startX,right*.33,wide),right*.98,gate),barracksCenter.x-VIEW_W*.46,back);
  camera.y=lerp(lerp(lerp(scene.startY,bottom*.64,wide),bottom*.32,gate),barracksCenter.y-VIEW_H*.54,back);
  camera.x=clamp(camera.x,0,right);
  camera.y=clamp(camera.y,0,bottom);
  if (scene.speech>=6.5) {
    morningVoice.pause();
    finishCombatCinematic();
    showLevelMessage(t("deadBarracksObjectiveClear"),4);
  }
}

function drawBarracksVictory() {
  const {clock,speech}=barracksVictory;
  const band=46*clamp(Math.min(clock,6.5-speech)/.8,0,1);
  ctx.save();
  ctx.fillStyle="#030409";
  ctx.fillRect(0,0,VIEW_W,band);
  ctx.fillRect(0,VIEW_H-band,VIEW_W,band);
  if (speech>2.25 && speech<5.85) {
    ctx.globalAlpha=clamp(Math.min(speech-2.25,5.85-speech)*5,0,1);
    drawPixelText(t("barracksLastMinions"),VIEW_W/2,VIEW_H-16,22,"#ffefcf","center");
  }
  ctx.restore();
}

function completeDeadBarracksEncounter() {
  if (state.deadBarracksStatus === "cleared") return;
  state.deadBarracksStatus = "cleared";
  achievements.unlock("barracks");
  state.deadBarracksFirstDeathKind = null;
  state.deadBarracksPairTimer = 0;
  frostBolts.length = 0;
  webTraps.length = 0;
  player.frostSlowTime = 0;
  player.webRootTime = 0;
  if (!isDeadBarracksCombat()) return;
  beginBarracksVictory();
  autosaveGame("dead_barracks_cleared",{screen:"game",location:COMBAT_LOCATION_DEAD_BARRACKS,spawn:barracksCenter});
}

function setZombieDirection(zombie, dx, dy) {
  if (Math.abs(dx) > Math.abs(dy) * 1.15) {
    zombie.dir = "right";
    zombie.facing = dx >= 0 ? 1 : -1;
  } else if (dy < 0) {
    zombie.dir = "up";
  } else {
    zombie.dir = "down";
  }
}

function updateCamera() {
  if (bogArchers.zoom()<1) return bogArchers.frame();
  if (isTwinBladesCombat() && twinBlades.zoom()<1) {
    twinBlades.frameRoom();
    return;
  }
  const focus = currentCombatCameraFocus();
  camera.x = lerp(camera.x, clamp(focus.x - VIEW_W * 0.46, 0, currentCombatMapWidth() - VIEW_W), 0.16);
  camera.y = lerp(camera.y, clamp(focus.y - VIEW_H * 0.54, 0, currentCombatMapHeight() - VIEW_H), 0.16);
}

function currentCombatCameraFocus() {
  if (cryptBats.active()) return { x: 725, y: 350 };
  if (state.combatCinematic === "barnEncounter") {
    return barnEncounterCinematicSteps[state.combatCinematicIndex]?.camera || player;
  }

  if (state.combatCinematic === "castleThreshold") {
    return castleThresholdCinematicSteps[state.combatCinematicIndex]?.camera || player;
  }

  if (state.combatCinematic === "hallDebt") {
    const focus = hallDebtCinematicSteps[state.combatCinematicIndex]?.camera || NECROMANCER_THRONE;
    return { x: focus.x, y: focus.x === 260 ? 424 : 300 };
  }

  return player;
}

function updateHomeCamera() {
  if (bath.inside(state.homeLocation)) {
    camera.x = 196;
    camera.y = 110;
    return;
  }
  if (developerScene?.startsWith("forestPond") && state.homeLocation === "forest1") {
    camera.x = 0;
    camera.y = Math.max(0, HOME_MAP_H - VIEW_H);
    return;
  }
  camera.x = lerp(camera.x, clamp(player.x - VIEW_W * 0.50, 0, HOME_MAP_W - VIEW_W), 0.18);
  camera.y = lerp(camera.y, clamp(player.y - VIEW_H * 0.58, 0, HOME_MAP_H - VIEW_H), 0.18);
}

function setPlayerDirection(dx, dy) {
  const activeSprites = state.screen === "home" && state.homeMirielOutfit === "home" ? homeMiriel : miriel;
  if (
    Math.abs(dx) > 0.25 &&
    Math.abs(dy) > 0.25 &&
    activeSprites?.downRight?.length &&
    activeSprites?.upRight?.length
  ) {
    player.dir = dy < 0 ? "upRight" : "downRight";
    player.facing = dx >= 0 ? 1 : -1;
    return;
  }
  if (Math.abs(dx) > Math.abs(dy) * 1.15) {
    player.dir = "right";
    player.facing = dx >= 0 ? 1 : -1;
  } else if (dy < 0) {
    player.dir = "up";
  } else {
    player.dir = "down";
  }
}

function setHomeNpcDirection(npc, dx, dy) {
  if (Math.abs(dx) > Math.abs(dy) * 1.15) {
    npc.dir = "right";
    npc.facing = dx >= 0 ? 1 : -1;
  } else if (dy < 0) {
    npc.dir = "up";
  } else {
    npc.dir = "down";
  }
}

function draw(time) {
  ctx.imageSmoothingEnabled = false;
  uiRects.length = 0;
  if (developerScene === "necromancerPoses") return drawNecromancerPreview(time);
  if (developerScene === "spiritPoses") return drawSpiritPreview(time);
  if (developerScene === "barracksPoses") return drawBarracksPreview(time);
  if (developerScene === "skeletonPoses") return drawSkeletonPreview(time);
  if (developerScene === "headmanPoses") return drawHeadmanPreview(time);
  if (developerScene === "bossPoses") {
    drawCommanderPreview(time);
    return;
  }
  if (developerScene === "shieldWalk") {
    drawBrutePreview(time);
    return;
  }
  if (developerScene === "shambler") {
    drawShamblerPreview(time);
    return;
  }
  if (developerScene === "farmerWalk") {
    drawFarmerPreview(time);
    return;
  }

  if (state.screen === "title") {
    drawTitle();
  } else if (state.screen === "story") {
    drawStoryIntro();
  } else if (state.screen === "dialogue") {
    drawDialogueScene();
  } else if (state.screen === "ending") {
    drawEndingSequence(time);
  } else if (state.screen === "home") {
    drawHome(time);
    drawFlakyVolleyEntry();
    drawArcheryEntry();
    if (state.paused) {
      if (state.pausePanel === "options") drawPauseOptions();
      else drawPauseMenu();
    }
  } else if (state.screen === "bathToys") {
    bathToys.draw();
  } else if (state.screen === "archery") {
    archeryView.draw(ctx, state.lang);
  } else if (state.screen === "flakyVolley") {
    flakyVolleyView.draw(ctx, state.lang);
  } else if (state.screen === "dice") {
    drawDiceMinigame(time);
  } else if (state.screen === "options") {
    drawTitleBackdrop();
    drawOptions();
  } else if (state.screen === "gallery") {
    drawTitleBackdrop();
    drawGallery();
  } else if (state.screen === "credits") {
    drawTitleBackdrop();
    drawCredits();
  } else if (state.screen === "achievements") {
    drawTitleBackdrop();
    achievements.drawPage(achievementUi());
  } else {
    if (state.combatCinematic === "barracksVictory") {
      ctx.save();
      ctx.scale(barracksVictory.zoom,barracksVictory.zoom);
      ctx.translate(Math.round(camera.x)-camera.x,Math.round(camera.y)-camera.y);
      drawGame(time);
      ctx.restore();
      drawBarracksVictory();
    } else if (bogArchers.zoom()<1) {
      ctx.save();
      ctx.scale(bogArchers.zoom(),bogArchers.zoom());
      ctx.translate(Math.round(camera.x)-camera.x,Math.round(camera.y)-camera.y);
      drawGame(time);
      ctx.restore();
      drawCryptHud();
    } else if (isTwinBladesCombat() && twinBlades.zoom()<1) {
      ctx.save();
      ctx.scale(twinBlades.zoom(),twinBlades.zoom());
      ctx.translate(Math.round(camera.x)-camera.x,Math.round(camera.y)-camera.y);
      drawGame(time);
      ctx.restore();
      if (!twinBlades.opening()) drawCryptHud();
      if (twinBlades.previewPending() && !state.paused) {
        drawGlassPanel(VIEW_W / 2 - 214, VIEW_H - 78, 428, 46, .9);
        drawPixelText("Клик или пробел — начать сцену", VIEW_W / 2, VIEW_H - 48, 19, "#fff0b8", "center");
      }
    } else drawGame(time);
    if (state.paused) {
      if (state.pausePanel === "options") drawPauseOptions();
      else drawPauseMenu();
    }
  }

  if (state.screen === "game" && playerDeath.active) drawPlayerDeathOverlay();
  if (developerScene === "daskwoodScore" && !state.paused && !state.homeDialogueNode &&
      ((state.screen === "home" && state.homeLocation === "daskwood") || (state.screen === "game" && isDaskwoodVillageCombat()))) {
    drawGlassPanel(420, 14, 440, 42, 0.87);
    const hint = daskwoodMusic.paused ? "Нажми 1 или 2, чтобы включить музыку" : "1 · Окраина      2 · Заброшенное село";
    drawPixelText(hint, VIEW_W / 2, 42, 17, "#fff0b8", "center");
  }

  if (state.sceneFade > 0) {
    ctx.save();
    ctx.globalAlpha = clamp(state.sceneFade / 0.62, 0, 1);
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    ctx.restore();
  }
  if (state.combatCinematic !== "barracksVictory" && !twinBlades.opening()) drawSaveNotice();
  achievements.drawToast(achievementUi());
}

function achievementUi() {
  return {
    ctx,
    lang: state.lang,
    width: VIEW_W,
    // In combat the bottom right corner is the only place that hides neither enemies nor the HUD.
    toastY: state.screen === "game" ? VIEW_H - 108 : 84,
    panel: drawGlassPanel,
    roundedRect: roundedRectPath,
    text: drawPixelText,
    wrap: drawWrappedText,
    button(x, y, w, h, label, type, step) {
      drawSmallButton(x, y, w, h, label, false);
      uiRects.push({ type, step, x, y, w, h });
    },
    back(x, y) {
      drawSmallButton(x, y, 180, 50, t("back"), true);
      uiRects.push({ type: "back", x, y, w: 180, h: 50 });
    },
  };
}

// No toasts over cutscenes, dialogues and the ending: they wait in the queue.
function achievementToastsWait() {
  return (state.screen === "ending" && state.endingStage !== "postCredits")
    || (state.screen === "game" && (Boolean(state.combatCinematic) || (playerDeath.active && !playerDeath.menuVisible)))
    || (state.screen === "home" && Boolean(state.homeDialogueNode))
    || state.screen === "story" || state.screen === "dialogue";
}

// Private browsing can forbid storage altogether; then progress lives until the page is closed.
function browserStorage() {
  try {
    return window.localStorage || null;
  } catch {
    return null;
  }
}

// People who played before achievements existed get what their save already proves.
function grantPastAchievements() {
  const past = readSaveGame()?.progress || {};
  const proven = {
    commander: past.fireArrowSkillUnlocked,
    headman: past.townHallBossDefeated,
    barracks: past.deadBarracksStatus === "cleared",
    lotanari: past.gameCompleted,
    finale: past.gameCompleted,
  };
  for (const [id, done] of Object.entries(proven)) if (done || past.gameCompleted) achievements.unlock(id, { quiet: true });
  if (bath.secretMode) achievements.unlock("lakeCode", { quiet: true });
  try {
    // The archery range keeps its best score as "distance:wind".
    if (JSON.parse(browserStorage()?.getItem("miriel.archery.records.v1") || "{}")?.["30:1"] === 50) achievements.unlock("bullseye", { quiet: true });
  } catch {}
}

function checkArcheryAchievement() {
  const round = archeryView.game.state;
  if (round.phase === "over" && round.total === 50 && round.distance === 30 && round.windEnabled) achievements.unlock("bullseye");
}

function checkFlakyVolleyAchievements() {
  const match = flakyVolleyView.game.state;
  if (match.mode !== "competition" || match.difficulty !== "pro" || match.winner !== "player") return;
  achievements.unlock("flakyPro");
  if (match.flakyScore === 0) achievements.unlock("flakyShutout");
}

function isOnScreen(x, y) {
  return x >= camera.x && x <= camera.x + VIEW_W && y >= camera.y && y <= camera.y + VIEW_H;
}

function drawSaveNotice() {
  if (state.saveNoticeTime <= 0 || !state.saveNotice) return;
  drawHudNotice(state.saveNotice, state.saveNoticeTime, 40, 260, VIEW_W - 34, "#bfe8a2", "right");
}

function drawPlayerDeathOverlay() {
  const fade = clamp((playerDeath.timer - 0.42) / 0.92, 0, 0.68);
  if (fade > 0) {
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.fillStyle = "#030405";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    ctx.restore();
  }
  if (!playerDeath.menuVisible) return;

  const panelW = 620;
  const panelH = 306;
  const panelX = Math.round((VIEW_W - panelW) / 2);
  const panelY = Math.round((VIEW_H - panelH) / 2);
  drawGlassPanel(panelX, panelY, panelW, panelH, 0.82);
  drawPixelText(t("playerDeathTitle"), VIEW_W / 2, panelY + 58, 32, "#ffe2b1", "center");
  drawPixelText(t("playerDeathSubtitle"), VIEW_W / 2, panelY + 91, 16, "#bfe8d0", "center");

  const buttonX = panelX + 84;
  const buttonW = panelW - 168;
  for (let index = 0; index < playerDeathMenuItems.length; index += 1) {
    const buttonY = panelY + 126 + index * 58;
    drawMenuRow(
      buttonX,
      buttonY,
      buttonW,
      46,
      t(playerDeathMenuItems[index]),
      playerDeath.menuIndex === index
    );
    uiRects.push({ type: "playerDeath", index, x: buttonX, y: buttonY, w: buttonW, h: 46 });
  }
  drawPixelText(t("playerDeathHint"), VIEW_W / 2, panelY + panelH - 24, 13, "#d9c990", "center");
}

function drawStoryIntro() {
  drawSceneImage(locationImages.story);

  const panelX = 70;
  const panelY = 446;
  const panelW = 1140;
  const panelH = 214;
  drawGlassPanel(panelX, panelY, panelW, panelH, 0.60);

  const introText = currentIntroText();
  const visibleText = introText.slice(0, Math.floor(state.storyTextIndex));
  drawWrappedText(visibleText.replace(/\n\n/g, "\n"), panelX + 34, panelY + 32, 900, 21, 18, "#f8e8bf");

  if (state.storyTypingDone) {
    const hint = introVoiceCanAdvance() ? t("storyContinueHint") : t("storySkipVoiceHint");
    drawPixelText(hint, panelX + panelW - 34, panelY + panelH - 26, 15, "#ffe38d", "right");
  }
}

function drawDialogueScene() {
  drawSceneImage(locationImages.bedroomDialog);

  const node = dialogueNodes[state.dialogueNode] || dialogueNodes.wake;
  const panelX = 54;
  const panelW = 1172;
  const text = dialogueText(node);
  const textMaxW = 660;
  const textLineH = 19;
  const textSize = 16;
  const textHeight = measureWrappedText(text, textMaxW, textLineH, textSize);
  const prompt = dialoguePrompt(node);
  const choicesHeight = (prompt ? 56 + 28 : 72) + Math.max(0, node.choices.length - 1) * 42 + 34 + 28;
  const panelH = Math.min(320, Math.max(230, textHeight + 78, choicesHeight));
  const panelY = VIEW_H - panelH - 34;
  drawGlassPanel(panelX, panelY, panelW, panelH, 0.68);
  drawGlassDivider(780, panelY + 24, panelH - 48);
  drawWrappedText(text, panelX + 34, panelY + 34, textMaxW, textLineH, textSize, "#f8e8bf");

  const choiceX = 806;
  let choiceY = prompt ? panelY + 56 : panelY + 72;
  if (prompt) {
    drawPixelText(prompt, choiceX, choiceY, 18, "#ffe38d", "left");
    choiceY += 28;
  }

  node.choices.forEach((choice, index) => {
    const y = choiceY + index * 42;
    drawGlassButton(choiceX, y, 360, 34, `${index + 1}. ${dialogueChoiceLabel(choice)}`);
    uiRects.push({ type: "dialogueChoice", index, x: choiceX, y, w: 360, h: 34 });
  });
}

function measureWrappedText(text, maxWidth, lineHeight, size) {
  ctx.font = `700 ${size}px "Trebuchet MS", Arial, sans-serif`;
  const paragraphs = String(text).split("\n");
  let height = 0;

  for (const paragraph of paragraphs) {
    if (!paragraph.trim()) {
      height += lineHeight;
      continue;
    }

    const words = paragraph.split(/\s+/);
    let line = "";
    let count = 0;

    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        count += 1;
        line = word;
      } else {
        line = test;
      }
    }

    if (line) count += 1;
    height += Math.max(1, count) * lineHeight;
  }

  return height;
}

function drawHomeDialoguePanel() {
  const node = homeDialogueNodes[state.homeDialogueNode];
  if (!node) return;

  const panelX = 54;
  const panelW = 1172;
  const text = t(node.textKey);
  const textMaxW = 620;
  const textLineH = 19;
  const textSize = 16;
  const textHeight = measureHomeDialogueText(text, textMaxW, textLineH, textSize);
  const choicesHeight = 54 + Math.max(0, node.choices.length - 1) * 48 + 38 + 28;
  const panelH = Math.min(VIEW_H - 68, Math.max(230, textHeight + 68, choicesHeight));
  const panelY = VIEW_H - panelH - 34;
  drawGlassPanel(panelX, panelY, panelW, panelH, 0.72);
  drawGlassDivider(730, panelY + 24, panelH - 48);
  drawHomeDialogueText(text, panelX + 34, panelY + 34, textMaxW, textLineH, textSize);

  const choiceX = 756;
  const choiceY = panelY + 54;
  node.choices.forEach((choice, index) => {
    const y = choiceY + index * 48;
    const label = `${index + 1}. ${t(choice.labelKey)}`;
    drawGlassButton(choiceX, y, 430, 38, label);
    uiRects.push({ type: "homeDialogueChoice", index, x: choiceX, y, w: 430, h: 38 });
  });
}

function drawHomeDialogueText(text, x, y, maxWidth, lineHeight, size) {
  ctx.save();
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  let lineY = y;
  const lines = String(text).split("\n");
  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      lineY += lineHeight;
      continue;
    }

    const isSpeaker = trimmed.endsWith(":") && trimmed.length <= 22;
    const color = isSpeaker ? homeSpeakerColor(trimmed) : "#f8e8bf";
    const lineSize = isSpeaker ? size + 1 : size;
    lineY = drawWrappedStyledLine(trimmed, x, lineY, maxWidth, lineHeight, lineSize, color);
  }

  ctx.restore();
}

function measureHomeDialogueText(text, maxWidth, lineHeight, size) {
  let height = 0;
  const lines = String(text).split("\n");
  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      height += lineHeight;
      continue;
    }

    const lineSize = trimmed.endsWith(":") && trimmed.length <= 22 ? size + 1 : size;
    height += measureWrappedStyledLine(trimmed, maxWidth, lineHeight, lineSize);
  }
  return height;
}

function measureWrappedStyledLine(text, maxWidth, lineHeight, size) {
  ctx.font = `700 ${size}px "Trebuchet MS", Arial, sans-serif`;
  const words = String(text).split(/\s+/);
  let line = "";
  let count = 0;

  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      count += 1;
      line = word;
    } else {
      line = test;
    }
  }

  if (line) count += 1;
  return Math.max(1, count) * lineHeight;
}

function homeSpeakerColor(label) {
  const upper = label.toUpperCase();
  if (upper.includes("MIRIEL") || upper.includes("МИР") || upper.includes("МІР")) return "#ffe38d";
  if (upper.includes("TOREN") || upper.includes("ТОРЕН")) return "#b9e29b";
  if (upper.includes("STRANGE") || upper.includes("PEASANT") || upper.includes("КРЕСТ") || upper.includes("СЕЛЯН")) return "#ffd089";
  if (upper.includes("GRANNY") || upper.includes("БАБ")) return "#d8d0a8";
  if (upper.includes("GRIMGOLD") || upper.includes("ГРИМГОЛЬД")) return "#ffd84f";
  if (upper.includes("KATARINA") || upper.includes("КАТАР")) return "#9ee48d";
  if (upper.includes("FLAKY") || upper.includes("ФЛ")) return "#86d7ff";
  return "#f8e8bf";
}

function drawWrappedStyledLine(text, x, y, maxWidth, lineHeight, size, color) {
  ctx.font = `700 ${size}px "Trebuchet MS", Arial, sans-serif`;
  ctx.lineWidth = Math.max(3, Math.floor(size / 5));
  ctx.strokeStyle = "#070b09";
  ctx.fillStyle = color;

  const words = String(text).split(/\s+/);
  let line = "";
  let lineY = y;

  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.strokeText(line, Math.round(x), Math.round(lineY));
      ctx.fillText(line, Math.round(x), Math.round(lineY));
      line = word;
      lineY += lineHeight;
    } else {
      line = test;
    }
  }

  if (line) {
    ctx.strokeText(line, Math.round(x), Math.round(lineY));
    ctx.fillText(line, Math.round(x), Math.round(lineY));
    lineY += lineHeight;
  }

  return lineY;
}

function drawHome(time) {
  const location = homeLocations[state.homeLocation] || homeLocations.bedroom;
  drawHomeBackground(location);
  drawHomeLocationEffects(location, time);
  drawHomeQuestItems(time);
  drawHomeHotspots(time);
  drawHomeEntities(time);
  if (state.homeLocation === "forest2") forestWildlife.drawLeaves();
  if (homeSunlight) homeSunlight.drawForegroundRays(ctx, location.imageKey, camera, time);
  drawStreetGuardGreeting();
  if (developerScene === "gardenBenchTune") drawGardenBenchTuneStandingReference(time);
  drawHomeHud();
  if (developerScene === "natureSounds" && !state.homeDialogueNode) {
    drawGlassPanel(400, 16, 480, 40, 0.86);
    const hint = homeMusicNeedsGesture ? "Нажми на игру, чтобы включить звук" : "1 · Сад     2 · Лес     3 · Дасквуд     4 · Сова";
    drawPixelText(hint, VIEW_W / 2, 43, 17, "#fff0b8", "center");
  }
  if (developerScene === "homeDoors" && !state.homeDialogueNode) {
    drawGlassPanel(360, 16, 560, 40, 0.86);
    drawPixelText("1 · Ванная     2 · Уборная     3 · Сад     4 · Улица", VIEW_W / 2, 43, 17, "#fff0b8", "center");
  }
  if (developerScene === "streetBirds" && state.homeLocation === "street" && !state.homeDialogueNode) {
    const hint = homeMusicNeedsGesture ? "Нажми на игру, чтобы включить звук" : "1 · Воробей     2 · Голубь     3 · Ласточка";
    drawGlassPanel(410, 16, 460, 40, 0.86);
    drawPixelText(hint, VIEW_W / 2, 43, 17, "#fff0b8", "center");
  }
  if (developerScene === "gardenBenchTune") drawGardenBenchTuneHud();
  if (state.homeDialogueNode) drawHomeDialoguePanel();

  if (loadError) {
    drawPixelPanel(318, 300, 644, 110, "#351717", "#e06c57");
    drawPixelText(loadError, 640, 365, 16, "#ffffff", "center");
  }
}

function drawSceneImage(image) {
  if (image.complete && image.naturalWidth > 0) {
    drawCoverImage(image, 0, 0, VIEW_W, VIEW_H);
  } else {
    ctx.fillStyle = "#122520";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }
}

function drawCoverImage(image, x, y, w, h) {
  const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight);
  const drawW = image.naturalWidth * scale;
  const drawH = image.naturalHeight * scale;
  const drawX = x + (w - drawW) / 2;
  const drawY = y + (h - drawH) / 2;
  ctx.drawImage(image, drawX, drawY, drawW, drawH);
}

function drawHomeBackground(location) {
  if (bath.inside(location.imageKey)) return bath.drawRoom(location.imageKey);
  const image = locationImages[location.imageKey];
  if (image?.complete && image.naturalWidth > 0) {
    ctx.drawImage(image, -Math.round(camera.x), -Math.round(camera.y), HOME_MAP_W, HOME_MAP_H);
  } else {
    ctx.fillStyle = "#20311f";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }
}

// Anchor points follow the chipped arch and the rubble on the hearth.
const hearthSilk = [
  [1125,212],[1136,200],[1150,196],[1166,195],[1180,198],[1196,197],
  [1214,202],[1229,211],[1235,226],[1227,241],[1224,258],[1202,254],
  [1187,249],[1173,257],[1154,250],[1135,255],[1129,241],[1134,227],
];
let hearthAlert = 0, hearthTime = 0;

function updateHearthSpider(dt) {
  const distance = Math.hypot(player.x - 1175, (player.y - 280) * 1.15);
  const target = clamp((193 - distance) / 78, 0, 1);
  hearthAlert += (target - hearthAlert) * (1 - Math.exp(-dt * 8));
  if (target === 0 && hearthAlert < 0.005) hearthAlert = hearthTime = 0;
  else hearthTime += dt;
}

function drawHearthSpider() {
  const t = hearthTime;
  const pulse = Math.pow(Math.max(0, Math.cos(t * 3.7 - 1.4)), 4);
  const shake = hearthAlert * (0.24 + pulse);
  const x = 1174 + shake * Math.sin(43 * t);
  const y = 222 + shake * 1.45 * Math.sin(36 * t);
  ctx.save();
  ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  // Slack cross threads move with the hub, fading towards the outer snags.
  ctx.strokeStyle = "#a2b8d0";
  ctx.lineWidth = 0.75;
  for (let ring = 0; ring <= 6; ring++) {
    ctx.globalAlpha = ring ? 0.38 - ring * 0.031 : 0.37;
    ctx.beginPath();
    hearthSilk.forEach(([ax, ay], i) => {
      if (!ring) {
        ctx.moveTo(x, y);
        ctx.lineTo(ax, ay);
        return;
      }
      if (ring > 3 && (i * 3 + ring) % 11 < 2) return;
      const [bx, by] = hearthSilk[(i + 1) % hearthSilk.length];
      const r = ring * 0.147;
      const u = (ax - x) * r, v = (ay - y) * r;
      const w = (bx - x) * r, h = (by - y) * r;
      ctx.moveTo(x + u, y + v);
      ctx.quadraticCurveTo(x + (u + w) * 0.44, y + (v + h) * 0.44 + r * 2, x + w, y + h);
    });
    ctx.stroke();
  }
  ctx.globalAlpha = 0.24;
  ctx.stroke(new Path2D("M1111 181 Q1130 205 1150 196 Q1137 210 1129 241 L1111 181 M1118 197 Q1134 219 1150 196 M1102 263 Q1132 255 1134 227 M1196 197 Q1237 208 1247 185 Q1226 222 1224 258 M1214 202 Q1236 220 1240 203 L1235 226 Q1242 249 1253 266"));
  ctx.globalAlpha = 1;
  ctx.translate(x, y);
  // Feet stay on the silk while the front knees twitch.
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    ctx.beginPath();
    for (const [kx, ky, fx, fy] of [[8,-9,13,-12],[11,-5,17,1],[10,1,14,10],[6,6,8,14]]) {
      ctx.moveTo(2, 2);
      ctx.lineTo(kx, ky + shake * Math.sin(t * 31 + side + ky));
      ctx.lineTo(fx, fy);
    }
    ctx.strokeStyle = "#050407";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.translate(-0.35, -0.5);
    ctx.strokeStyle = "#685c61";
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  }
  const shell = ctx.createRadialGradient(-2,-6,0,0,-3,7);
  shell.addColorStop(0, "#655456");
  shell.addColorStop(0.5, "#2d2026");
  shell.addColorStop(1, "#080609");
  ctx.fillStyle = shell;
  ctx.beginPath();
  ctx.ellipse(0,-3,5.6,6.8,0,0,Math.PI * 2);
  ctx.ellipse(0,4,4.6,4,0,0,Math.PI * 2);
  ctx.fill();
  const glint = hearthAlert * (0.24 + 0.76 * pulse);
  if (glint > 0) {
    ctx.globalAlpha = glint;
    ctx.shadowColor = "#ff4014";
    ctx.shadowBlur = 5;
    ctx.fillStyle = "#ff652a";
    for (const side of [-1, 1]) {
      ctx.fillRect(side * 3.5 - 0.6, 3, 1.2, 1.2);
      ctx.fillRect(side * 2 - 1, 4, 2, 2);
    }
    ctx.fillStyle = "#fff6bb";
    ctx.fillRect(-3, 4, 1.5, 1.2);
    ctx.fillRect(1, 4, 1.5, 1.2);
  }
  ctx.restore();
}

function drawHomeLocationEffects(location, time) {
  if (location.imageKey === "daskwoodHouse") drawHearthSpider();
  if (location.imageKey === "hall") {
    drawHallFire(time);
    drawHallLantern(time);
    bath.drawDoor();
  }
  else if (location.imageKey === "kitchen") drawKitchenCauldron(time);
  else if (location.imageKey === "daskwood") {
    drawOutdoorLanterns(time, daskwoodLanterns);
    drawHollowEyes();
  }
  else if (location.imageKey === "forest1") drawForestPond(time);
  else if (location.imageKey === "street") {
    drawStreetRiver(time);
    drawStreetBirds(ctx, homeImages.streetBirds, streetBirds, camera);
  }
  else if (location.imageKey === "garden") {
    drawGardenPoolWater(time);
    drawGardenFlaky(time);
  }
  if (homeSunlight) homeSunlight.drawFloorGlow(ctx, location.imageKey, camera, time);
}

let streetRiverRenderer = null;
function drawStreetRiver(time) {
  if (!imageReady(locationImages.street)) return;
  if (!streetRiverRenderer) {
    streetRiverRenderer = window.createStreetRiverRenderer(locationImages.street, index => {
      if (!document.hidden && state.sfxVolume) {
        playSfx(volleySplashes[index % volleySplashes.length], streetRiverGain() * .52);
      }
    }, homeImages.bridgeCouple);
  }
  ctx.save();
  ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
  const { bounds } = streetRiverRenderer;
  if (camera.x + VIEW_W > bounds.x && camera.y + VIEW_H > bounds.y) streetRiverRenderer.draw(ctx, time);
  ctx.restore();
}

function drawGardenBenchTuneHud() {
  const x = 24;
  const y = 414;
  drawGlassPanel(x, y, 610, 276, 0.82);
  drawPixelText("GARDEN BENCH CALIBRATION", x + 20, y + 28, 16, "#ffe38d", "left");
  drawPixelText("Drag Miriel | click bench row | arrows/WASD | Shift = 5 px", x + 20, y + 54, 12, "#f8e8bf", "left");
  for (let index = 0; index < GARDEN_BENCHES.length; index += 1) {
    const bench = GARDEN_BENCHES[index];
    const marker = index === gardenBenchTuneSelected ? ">" : " ";
    drawPixelText(
      `${marker} ${index + 1} ${bench.id.toUpperCase()}   x ${bench.sitX}   y ${bench.sitY}`,
      x + 24,
      y + 90 + index * 29,
      15,
      index === gardenBenchTuneSelected ? "#9dff8b" : "#f8e8bf",
      "left",
    );
    uiRects.push({ type: "gardenBenchTuneSelect", index, x: x + 18, y: y + 68 + index * 29, w: 430, h: 27 });
  }
  drawGardenBenchTuneSlider("SIT SIZE", gardenBenchTuneDrawHeight, 120, 240, x + 24, y + 150, 545, "sit");
  drawGardenBenchTuneSlider("STAND SCALE", gardenBenchTuneStandingScale, 0.45, 0.85, x + 24, y + 194, 545, "stand");
  drawPixelText("Send NORTH X/Y, EAST X/Y, SIT SIZE and STAND SCALE.", x + 24, y + 260, 12, "#ffd36b", "left");

  const bench = GARDEN_BENCHES[gardenBenchTuneSelected];
  const markerX = Math.round(bench.sitX - camera.x);
  const markerY = Math.round(bench.sitY - camera.y);
  ctx.save();
  ctx.strokeStyle = "#ff6464";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(markerX - 9, markerY);
  ctx.lineTo(markerX + 9, markerY);
  ctx.moveTo(markerX, markerY - 9);
  ctx.lineTo(markerX, markerY + 9);
  ctx.stroke();
  ctx.restore();
}

function drawGardenBenchTuneSlider(label, value, min, max, x, y, width, target) {
  const labelWidth = 154;
  const slider = { type: "gardenBenchTuneSlider", target, x: x + labelWidth, y: y - 15, w: width - labelWidth, h: 30 };
  const ratio = clamp((value - min) / (max - min), 0, 1);
  const shown = target === "sit" ? `${Math.round(value)} px` : `${Math.round(value * 100)}%`;
  drawPixelText(`${label} ${shown}`, x, y + 6, 13, "#f8e8bf", "left");
  ctx.save();
  ctx.fillStyle = "#142824";
  ctx.fillRect(slider.x, slider.y + 10, slider.w, 10);
  ctx.fillStyle = "#6ebf87";
  ctx.fillRect(slider.x + 3, slider.y + 13, Math.round((slider.w - 6) * ratio), 4);
  ctx.fillStyle = "#ffe38d";
  ctx.fillRect(slider.x + Math.round(slider.w * ratio) - 4, slider.y + 5, 8, 20);
  ctx.restore();
  uiRects.push(slider);
}

function setGardenBenchTuneSlider(target, pointX, slider) {
  const ratio = clamp((pointX - slider.x) / slider.w, 0, 1);
  if (target === "sit") gardenBenchTuneDrawHeight = Math.round(120 + ratio * 120);
  else gardenBenchTuneStandingScale = Math.round((0.45 + ratio * 0.40) * 100) / 100;
}

function handleGardenBenchTuneKey(event) {
  if (developerScene !== "gardenBenchTune") return false;
  if (/^(Digit|Numpad)[12]$/.test(event.code)) {
    gardenBenchTuneSelected = Number(event.code.slice(-1)) - 1;
    sitOnGardenBench(GARDEN_BENCHES[gardenBenchTuneSelected]);
    event.preventDefault();
    return true;
  }

  const bench = GARDEN_BENCHES[gardenBenchTuneSelected];
  const step = event.shiftKey ? 5 : 1;
  if (event.code === "ArrowLeft" || event.code === "KeyA") bench.sitX -= step;
  else if (event.code === "ArrowRight" || event.code === "KeyD") bench.sitX += step;
  else if (event.code === "ArrowUp" || event.code === "KeyW") bench.sitY -= step;
  else if (event.code === "ArrowDown" || event.code === "KeyS") bench.sitY += step;
  else if (event.code === "Equal" || event.code === "NumpadAdd") {
    gardenBenchTuneDrawHeight = Math.min(240, gardenBenchTuneDrawHeight + step);
  } else if (event.code === "Minus" || event.code === "NumpadSubtract") {
    gardenBenchTuneDrawHeight = Math.max(120, gardenBenchTuneDrawHeight - step);
  }
  else return false;
  player.x = bench.sitX;
  player.y = bench.sitY;
  updateHomeCamera();
  event.preventDefault();
  return true;
}

let kitchenCauldronRenderer = null;
function drawKitchenCauldron(time) {
  if (!kitchenCauldronRenderer) kitchenCauldronRenderer = window.createKitchenCauldronRenderer(homeImages.kitchenWater);
  ctx.save();
  ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
  kitchenCauldronRenderer.draw(ctx, time);
  if (camera.x + VIEW_W >= 1359) drawKitchenSink(ctx, time);
  ctx.restore();
}

function drawKitchenSink(ctx, time) {
  // Follow the stone lip, which widens toward the front of the basin.
  const phase = time % 3.8;
  const impact = phase - 1.62;
  ctx.save();
  // Occlusion on the exposed inner wall, stopping before the stone rim.
  ctx.beginPath();
  ctx.moveTo(1363, 531);
  ctx.lineTo(1433, 531);
  ctx.quadraticCurveTo(1432, 544, 1420, 544);
  ctx.lineTo(1376, 544);
  ctx.quadraticCurveTo(1363, 544, 1363, 531);
  const lip = ctx.createLinearGradient(0, 531, 0, 544);
  lip.addColorStop(0, "rgba(20,14,10,0)");
  lip.addColorStop(.7, "rgba(20,14,10,.78)");
  lip.addColorStop(1, "rgba(20,14,10,.42)");
  ctx.fillStyle = lip;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(1360, 502);
  ctx.quadraticCurveTo(1359, 494, 1369, 494);
  ctx.lineTo(1416, 494);
  ctx.quadraticCurveTo(1426, 494, 1427, 501);
  ctx.bezierCurveTo(1429, 513, 1432, 521, 1433, 531);
  ctx.quadraticCurveTo(1433, 540, 1420, 540);
  ctx.lineTo(1376, 540);
  ctx.bezierCurveTo(1368, 540, 1363, 537, 1363, 532);
  ctx.lineTo(1362, 516);
  ctx.closePath();
  ctx.clip();

  const water = ctx.createLinearGradient(1390, 494, 1390, 540);
  water.addColorStop(0, "rgba(21,68,78,.68)");
  water.addColorStop(.33, "rgba(33,123,141,.60)");
  water.addColorStop(.84, "rgba(54,162,164,.52)");
  water.addColorStop(1, "rgba(24,90,103,.67)");
  ctx.fillStyle = water;
  ctx.fillRect(1356, 487, 79, 59);
  // The front lip shades the water just inside the basin.
  const shade = ctx.createLinearGradient(0, 531, 0, 540);
  shade.addColorStop(0, "rgba(6,20,23,0)");
  shade.addColorStop(1, "rgba(6,20,23,.52)");
  ctx.fillStyle = shade;
  ctx.fillRect(1360, 531, 74, 9);

  // Broken reflections from the window and the warm brass fitting.
  for (let i = 0; i < 23; i++) {
    const wave = Math.sin(time * 1.7 + i * 2.41);
    const x = 1364 + (i * 19) % 59 + wave * 1.6;
    const y = 493 + (i * 13) % 49 + Math.sin(time * 1.2 + i);
    ctx.fillStyle = x > 1400 ? "#ffda87" : "#bdfffa";
    ctx.globalAlpha = .05 + .29 * Math.pow(.5 + .5 * wave, 2);
    ctx.fillRect(Math.round(x), Math.round(y), 3 + i % 6, 1);
  }
  for (let i = 0; i < 2; i++) {
    const p = (impact - i * .22) / 1.65;
    if (p < 0 || p >= 1) continue;
    const radius = 1 + 40 * p;
    ctx.globalAlpha = .86 * (1 - p) ** 2;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(1390, 514, radius, radius * .63, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "#caffff";
    ctx.stroke();
    ctx.translate(0, 1.3);
    ctx.strokeStyle = "#154d63";
    ctx.stroke();
    ctx.translate(0, -1.3);
  }
  ctx.restore();

  // Accumulate at the spout, then accelerate into the basin.
  if (impact >= 0) return;
  const size = Math.min(1, phase / 1.4);
  const fall = Math.max(0, (phase - 1.4) / .22);
  const y = 484 + 2 * size + 28 * fall ** 2;
  ctx.save();
  ctx.translate(1390, y);
  ctx.scale(size, size * (1 + .35 * size * (1 - fall)));
  ctx.fillStyle = "#72ccdc";
  ctx.beginPath();
  ctx.ellipse(0, 0, 1.8, 2.2 + .7 * fall, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff6ce";
  ctx.fillRect(-1.1, -1.5, 1.5, 1.6);
  ctx.restore();
}

let gardenWaterRenderer = null;
function drawGardenWaterOverlay(time) {
  const image = locationImages.garden;
  if (!imageReady(image)) return;
  if (!gardenWaterRenderer) gardenWaterRenderer = window.createGardenWater(image);
  gardenWaterRenderer.draw(ctx, time);
}
function drawGardenPoolWater(time) {
  ctx.save();
  ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
  drawGardenWaterOverlay(time);
  ctx.restore();
}

function drawGardenFlaky(time) {
  ctx.save();
  ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
  drawGardenFlakySwimmer(
    ctx,
    homeImages.gardenFlakySprites,
    gardenFlakySwimmer.flaky,
    { x: 0, y: 0 },
    time,
    homeImages.gardenFlakySwim,
  );
  ctx.restore();
}

function drawGardenFlakyFrame(frame) {
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(1185, 247, 55, 37, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(frame, 0, 0, HOME_MAP_W, HOME_MAP_H);
  ctx.restore();
}

let lanternGlow = null;
function getLanternGlow() {
  if (!lanternGlow) {
    lanternGlow = document.createElement("canvas");
    lanternGlow.width = 256;
    lanternGlow.height = 256;
    const light = lanternGlow.getContext("2d");
    const glow = light.createRadialGradient(128, 128, 0, 128, 128, 128);
    glow.addColorStop(0, "rgba(255, 208, 112, .68)");
    glow.addColorStop(.16, "rgba(255, 175, 68, .39)");
    glow.addColorStop(.5, "rgba(255, 153, 48, .13)");
    glow.addColorStop(1, "rgba(255, 144, 40, 0)");
    light.fillStyle = glow;
    light.fillRect(0, 0, 256, 256);
  }
  return lanternGlow;
}

// Only the eyes are visible inside the large hollow left of the winding road.
let hollowTime = 0;
const hollowVisits = [
  { start: 1.2, end: 7.4, blinks: [3.15, 5.86, 6.22] },
  { start: 11.6, end: 15.7, blinks: [13.1] },
  { start: 21.3, end: 26.8, blinks: [22.8, 25.46] },
];
function drawHollowEyes() {
  const visit = hollowVisits.find(v => hollowTime >= v.start && hollowTime < v.end);
  if (!visit) return;
  const reveal = Math.min(1, (hollowTime - visit.start) / .55, (visit.end - hollowTime) / .72);
  let open = 1;
  for (const blink of visit.blinks) {
    const age = hollowTime - blink;
    if (age > -.085 && age < .16) open = clamp((Math.abs(age) - .025) / (age < 0 ? .06 : .135), 0, 1);
  }
  drawOwlEyes(400, 375, 1, reveal, open);
}

// The gaze shifts the pupils a little inside the iris.
function drawOwlEyes(x, y, scale, reveal, open, lookX = 0, lookY = 0) {
  if (!open || reveal <= 0) return;
  ctx.save();
  ctx.translate(x - Math.round(camera.x), y - Math.round(camera.y));
  ctx.scale(scale, scale);
  ctx.globalAlpha = reveal * reveal * (3 - 2 * reveal);
  for (const x of [-7, 7]) {
    ctx.save();
    ctx.translate(x, 0);
    const glow = ctx.createRadialGradient(0, 0, 3, 0, 0, 9);
    glow.addColorStop(0, `rgba(255,142,18,${.32 * open})`);
    glow.addColorStop(1, "rgba(245,95,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(-9, -9, 18, 18);
    // Close the lids over the iris without squashing its round pupil.
    ctx.beginPath();
    ctx.rect(-6, -5 * open, 12, 10 * open);
    ctx.clip();
    ctx.fillStyle = "#ba580d";
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffbf36";
    ctx.beginPath();
    ctx.arc(0, .4, 4.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#110e08";
    ctx.beginPath();
    ctx.arc(.3 + lookX, .3 + lookY, 2.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fffad1";
    ctx.fillRect(-2, -2, 2, 2);
    ctx.restore();
  }
  ctx.restore();
}

// The owl in the big tree behind Granny's house wakes only when Miriel comes near.
const VILLAGE_OWL = { x: 1207 * 1.5, y: 183 * 1.5, wake: 400, sleep: 480 };
const villageOwl = { awake: false, reveal: 0, clock: 0, call: Infinity, quiet: 0 };
function updateVillageOwl(dt) {
  if (!villageV2 || state.screen !== "game" || !isDaskwoodVillageCombat()) {
    Object.assign(villageOwl, { awake: false, reveal: 0, clock: 0, call: Infinity });
    return;
  }
  if (state.paused || document.hidden) return;
  const distance = Math.hypot(player.x - VILLAGE_OWL.x, player.y - VILLAGE_OWL.y);
  const awake = distance < (villageOwl.awake ? VILLAGE_OWL.sleep : VILLAGE_OWL.wake);
  if (awake && !villageOwl.awake) {
    villageOwl.clock = 0;
    villageOwl.call = .9;
  }
  villageOwl.awake = awake;
  villageOwl.clock += dt;
  villageOwl.quiet = Math.max(0, villageOwl.quiet - dt);
  villageOwl.reveal = clamp(villageOwl.reveal + (awake ? dt / .5 : -dt / .7), 0, 1);
  villageOwl.call -= dt;
  if (awake && villageOwl.call <= 0) {
    villageOwl.call = Infinity;
    // Pacing to and fro in front of the tree should not make it hoot every time.
    if (!villageOwl.quiet && state.sfxVolume) {
      hootOwl(.6);
      villageOwl.quiet = 14;
    }
  }
}

function drawVillageOwl() {
  if (!villageV2 || !villageOwl.reveal) return;
  let open = 1;
  for (const blink of [2.3, 5.1, 5.45]) {
    const age = villageOwl.clock % 7 - blink;
    if (age > -.085 && age < .16) open = clamp((Math.abs(age) - .025) / (age < 0 ? .06 : .135), 0, 1);
  }
  const dx = player.x - VILLAGE_OWL.x, dy = player.y - VILLAGE_OWL.y, d = Math.hypot(dx, dy) || 1;
  drawOwlEyes(VILLAGE_OWL.x, VILLAGE_OWL.y, .95, villageOwl.reveal, open, dx / d * 1.1, dy / d * .8);
}

// Glass centre, pool of light on the path, and relative brightness.
const daskwoodLanterns = [
  [197, 803, 211, 834, 1],
  [535, 632, 548, 665, 1],
  [669, 464, 685, 495, 1],
  [1053, 384, 1064, 413, .95],
  [1146, 218, 1156, 256, .47],
  [1297, 116, 1312, 166, .86],
  [1423, 136, 1405, 180, .86],
];

const cryptEntranceLanterns = [
  [671, 212, 689, 253, 1],
  [874, 212, 856, 253, 1],
];

function drawOutdoorLanterns(time, lanterns) {
  const glow = getLanternGlow();
  const left = Math.round(camera.x);
  const top = Math.round(camera.y);
  ctx.save();
  ctx.translate(-left, -top);
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < lanterns.length; i++) {
    const [x, y, px, py, strength] = lanterns[i];
    if (px + 92 < left || px - 92 > left + VIEW_W ||
        py + 42 < top || y - 50 > top + VIEW_H) continue;
    const t = time * (.91 + .037 * i) + i * 2.17;
    const flicker = .64 + .17 * Math.sin(t * 2.6) + .11 * Math.sin(t * 4.3 + i)
      + .07 * Math.sin(t * 8.1);
    const power = strength * flicker;
    ctx.globalAlpha = power;
    ctx.drawImage(glow, x - 12, y - 15 + Math.sin(t * 5), 24, 30);
    ctx.globalAlpha = power * .55;
    ctx.drawImage(glow, x - 46, y - 50, 92, 100);
    ctx.globalAlpha = power * .43;
    ctx.drawImage(glow, px - 92, py - 42, 184, 84);
  }
  ctx.restore();
}

// Positions of the painted flames on each hanging candle holder.
const townHallCandles = [
  [[294,218],[302,211],[307,209],[314,222],[320,219]],
  [[127,465],[132,458],[135,474],[142,455],[149,465],[156,463]],
  [[73,648],[81,656],[88,638],[97,656],[103,648]],
  [[1350,225],[1356,231],[1363,215],[1371,232],[1377,224]],
  [[1516,463],[1527,459],[1531,456],[1538,474],[1540,461],[1545,466]],
  [[1569,653],[1575,661],[1583,644],[1591,660],[1598,654]],
];

function drawTownHallCandles(time) {
  const glow = getLanternGlow();
  const left = Math.round(camera.x);
  const top = Math.round(camera.y);
  ctx.save();
  ctx.translate(-left, -top);
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < townHallCandles.length; i++) {
    const flames = townHallCandles[i];
    const x = (flames[0][0] + flames[flames.length - 1][0]) / 2;
    const y = flames[0][1];
    if (x + 150 < left || x - 150 > left + VIEW_W ||
        y + 130 < top || y - 90 > top + VIEW_H) continue;
    const t = time * (.93 + i * .039) + i * 2.3;
    const light = .58 + .17 * Math.sin(2.8 * t) + .09 * Math.sin(5.3 * t + i);
    const inward = x < HOME_MAP_W / 2 ? 1 : -1;
    ctx.globalAlpha = light * .77;
    ctx.drawImage(glow, x - inward * 12 - 76, y - 90, 152, 166);
    ctx.globalAlpha = light * .34;
    ctx.drawImage(glow, x + inward * 54 - 96, y + 32, 192, 98);
    for (let j = 0; j < flames.length; j++) {
      const [fx, fy] = flames[j];
      const phase = t * (6 + j * .4) + j * 3.7;
      const sway = Math.sin(phase) * .9;
      const height = 4 + Math.sin(phase * 1.6);
      ctx.globalAlpha = light + .11 * Math.sin(phase);
      ctx.drawImage(glow, fx - 9 + sway, fy - 13, 18, 24);
      ctx.fillStyle = "#ffcc70";
      ctx.beginPath();
      ctx.moveTo(fx + sway, fy - height);
      ctx.quadraticCurveTo(fx + 3, fy + 2, fx, fy + 2);
      ctx.quadraticCurveTo(fx - 3, fy + 2, fx + sway, fy - height);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawHallLantern(time) {
  const hallLanternGlow = getLanternGlow();
  const warmth = .88 + .055 * Math.sin(time * 2.3) + .035 * Math.sin(time * 4.7 + 1.3)
    + .02 * Math.sin(time * 7.1);
  ctx.save();
  ctx.translate(1264 - Math.round(camera.x), 182 - Math.round(camera.y));
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = warmth;
  ctx.drawImage(hallLanternGlow, -94, -98, 188, 196);
  // Diffuse reflection on the boards just below the wall.
  ctx.globalAlpha = warmth * .32;
  ctx.drawImage(hallLanternGlow, -112, 43, 224, 98);
  ctx.restore();
}

let hallFireRenderer = null;
function drawHallFire(time) {
  if (!hallFireRenderer) hallFireRenderer = window.createHallFireRenderer(homeImages.hallFire);
  ctx.save();
  ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
  hallFireRenderer.draw(ctx, time);
  ctx.restore();
}

let forestPondRenderer = null;
function drawForestPond(time) {
  if (camera.y + VIEW_H < 590) return;
  const background = locationImages.forest1;
  if (!imageReady(background)) return;
  if (!forestPondRenderer) {
    forestPondRenderer = window.createForestPondRenderer(
      background,
      homeImages.forestDuck,
      homeImages.forestPondMask,
    );
  }
  ctx.save();
  ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
  forestPondRenderer.draw(ctx, time);
  ctx.restore();
}

function torenPondPose(time) {
  if (state.homeDialogueNode?.startsWith("torenPond")) return 0;
  const cycle = ((time % 12) + 12) % 12;
  if (cycle < 3.8) return 0;
  if (cycle < 5.7) return 1;
  if (cycle < 6.65) return 2;
  if (cycle < 9.8) return 3;
  return 1;
}

function drawTorenPond(time) {
  const image = homeImages.torenPond;
  if (!imageReady(image)) return;
  const cellW = image.naturalWidth / 2;
  const cellH = image.naturalHeight / 2;
  const cell = torenPondPose(time);
  const sourceX = cell % 2 * cellW;
  const sourceY = Math.floor(cell / 2) * cellH;
  const x = Math.round(TOREN_POND.x - camera.x);
  const y = Math.round(TOREN_POND.y - camera.y);
  const size = TOREN_POND.drawSize;

  ctx.save();
  ctx.globalAlpha = 0.28;
  drawPixelEllipse(x - 18, y - 6, 36, 10, "#07100a");
  ctx.globalAlpha = 1;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(image, sourceX, sourceY, cellW, cellH, x - size / 2, y - size, size, size);
  ctx.restore();
}

function updateStreetGuardGreeting(dt) {
  const greeting = streetGuardGreeting;
  greeting.cooldown = Math.max(0, greeting.cooldown - dt);
  greeting.visibleTime = Math.max(0, greeting.visibleTime - dt);
  if (state.homeLocation !== "street") {
    greeting.visibleTime = 0;
    greeting.armed = true;
    return;
  }
  const distance = Math.hypot(player.x - streetGuardHome.x, player.y - streetGuardHome.y);
  if (distance >= STREET_GUARD_GREETING_LEAVE_RADIUS) greeting.armed = true;
  if (distance > STREET_GUARD_GREETING_RADIUS || !greeting.armed || state.homeDialogueNode) return;
  greeting.armed = false;
  if (greeting.cooldown > 0) return;
  greeting.lineIndex = (greeting.lineIndex + 1) % 3;
  greeting.visibleTime = STREET_GUARD_GREETING_DURATION;
  greeting.cooldown = STREET_GUARD_GREETING_COOLDOWN;
  // Only the first of the three localized greetings has an English recording.
  if (greeting.lineIndex === 0 && state.sfxVolume > 0) playSfx(guardGreetingSound, 0.56);
}

function drawStreetGuardGreeting() {
  const greeting = streetGuardGreeting;
  if (state.homeLocation !== "street" || state.homeDialogueNode || greeting.visibleTime <= 0) return;
  const guardX = streetGuardHome.x - camera.x;
  const guardY = streetGuardHome.y - camera.y;
  if (guardX < -50 || guardX > VIEW_W + 50 || guardY < 0 || guardY > VIEW_H + 90) return;
  const text = t(`streetGuardGreeting${greeting.lineIndex + 1}`);
  const maxWidth = 270;
  ctx.save();
  ctx.font = '700 15px "Trebuchet MS", Arial, sans-serif';
  const width = Math.min(maxWidth, ctx.measureText(text).width) + 24;
  const height = measureWrappedText(text, width - 24, 20, 15) + 18;
  const x = clamp(guardX - width / 2, 12, VIEW_W - width - 12);
  const y = Math.max(12, guardY - 90 - height);
  const elapsed = STREET_GUARD_GREETING_DURATION - greeting.visibleTime;
  ctx.globalAlpha = Math.min(1, elapsed / 0.18, greeting.visibleTime / 0.6);
  drawGlassPanel(x, y, width, height, 0.88);
  drawWrappedText(text, x + width / 2, y + 9, width - 24, 20, 15, "#f8ebc6", "center");
  // Small speech tail attaches the caption to the guard rather than the HUD.
  const tailX = clamp(guardX, x + 14, x + width - 14);
  ctx.fillStyle = "rgba(10, 27, 25, 0.90)";
  ctx.beginPath();
  ctx.moveTo(tailX - 6, y + height - 1);
  ctx.lineTo(tailX, y + height + 7);
  ctx.lineTo(tailX + 6, y + height - 1);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawStreetGuardPost(time) {
  if (homeStreetGuard) {
    drawHomeCharacter(homeStreetGuard, streetGuardHome, time, HOME_STREET_GUARD_SCALE);
    return;
  }
  const image = homeImages.streetGuardPost;
  if (!imageReady(image)) return;

  const distToPlayer = Math.hypot(player.x - STREET_GUARD_POST.x, player.y - STREET_GUARD_POST.y);
  const greeting = streetGuardGreeting;
  const greetingElapsed = greeting.visibleTime > 0 ? STREET_GUARD_GREETING_DURATION - greeting.visibleTime : -1;

  // Natural guard posture rhythm: calm base -> spear grip lift -> glance/tilt -> occasional turn to watch opposite side.
  let frame = 0;
  let facing = 1;

  if (greetingElapsed >= 0) {
    facing = player.x < STREET_GUARD_POST.x - 18 ? -1 : 1;
    if (greetingElapsed < 0.25) frame = 1;
    else if (greetingElapsed < 1.55) frame = 2;
    else if (greetingElapsed < 1.85) frame = 1;
    else frame = 0;
  } else if (distToPlayer < 190) {
    facing = player.x < STREET_GUARD_POST.x - 18 ? -1 : 1;
    const nearCycle = [0, 0, 1, 2, 1, 0, 0, 3];
    frame = nearCycle[Math.floor(time * 0.9) % nearCycle.length];
  } else {
    // 14-second patrol-watch rhythm on post: mostly facing right-down, briefly turns left-down to watch the opposite side.
    const cycleT = ((time % 14) + 14) % 14;
    if (cycleT < 2.2) { frame = 0; facing = 1; }
    else if (cycleT < 2.55) { frame = 1; facing = 1; }
    else if (cycleT < 3.6) { frame = 2; facing = 1; }
    else if (cycleT < 3.95) { frame = 1; facing = 1; }
    else if (cycleT < 5.4) { frame = 0; facing = 1; }
    else if (cycleT < 7.6) { frame = 3; facing = 1; }
    else if (cycleT < 8.4) { frame = 0; facing = 1; }
    else if (cycleT < 9.4) { frame = 0; facing = -1; }
    else if (cycleT < 11.4) { frame = 3; facing = -1; }
    else if (cycleT < 12.1) { frame = 1; facing = -1; }
    else if (cycleT < 12.9) { frame = 0; facing = -1; }
    else { frame = 0; facing = 1; }
  }

  const cellW = image.naturalWidth / 4;
  const cellH = image.naturalHeight;
  const x = Math.round(STREET_GUARD_POST.x - camera.x);
  const y = Math.round(STREET_GUARD_POST.y - camera.y);
  const drawH = 90;
  const drawW = drawH * cellW / cellH;
  const spriteBottomY = y + 4;
  const breath = Math.sin(time * 2.1);
  const scaleY = 1 + breath * 0.014;
  const scaleX = (1 - breath * 0.005) * facing;

  ctx.save();
  ctx.globalAlpha = 0.28;
  drawPixelEllipse(x - 21, y - 6, 42, 11, "#07100a");
  ctx.globalAlpha = 1;
  ctx.imageSmoothingEnabled = true;
  ctx.translate(x, spriteBottomY);
  ctx.scale(scaleX, scaleY);
  ctx.drawImage(image, frame * cellW, 0, cellW, cellH, -drawW / 2, -drawH, drawW, drawH);
  ctx.restore();
}

function drawPulsingHomeLayer(image, time, baseAlpha, pulseAlpha, speed, blendMode = "source-over") {
  if (!image?.complete || image.naturalWidth <= 0) return;

  const alpha = baseAlpha + Math.sin(time * speed) * pulseAlpha;
  ctx.save();
  ctx.globalAlpha = clamp(alpha, 0, 1);
  ctx.globalCompositeOperation = blendMode;
  ctx.drawImage(image, -Math.round(camera.x), -Math.round(camera.y), HOME_MAP_W, HOME_MAP_H);
  ctx.restore();
}

function drawAlternatingHomeLayer(image, time, speed) {
  if (!image?.complete || image.naturalWidth <= 0) return;
  if (Math.floor(time * speed) % 2 === 0) return;

  ctx.drawImage(image, -Math.round(camera.x), -Math.round(camera.y), HOME_MAP_W, HOME_MAP_H);
  if (overlay.playerSilhouetteAlpha && state.screen === "home" && !state.gardenBenchId) {
    ctx.save();
    ctx.globalAlpha = overlay.playerSilhouetteAlpha;
    drawHomePlayer(time, true);
    ctx.restore();
  }
}

function drawHomeQuestItems(time) {
  if (state.homeLocation === "kitchen" && state.flakyQuestStatus === "needFish") {
    const fish = homeQuestPoints.fish;
    const bob = Math.sin(time * 5.2) * 2;
    const x = Math.round(fish.x - camera.x);
    const y = Math.round(fish.y - camera.y + bob);
    ctx.save();
    ctx.globalAlpha = 0.34;
    drawPixelEllipse(x - 17, y + 10, 34, 9, "#07100a");
    ctx.globalAlpha = 1;
    if (homeImages.fish.complete && homeImages.fish.naturalWidth > 0) {
      ctx.drawImage(homeImages.fish, x - 24, y - 24, 48, 48);
    } else {
      drawTinyFishIcon(x, y, 1);
    }
    ctx.restore();
  }

  if (state.homeLocation === "daskwoodHouse" && state.magicFlaskBottleDropped && !state.magicFlaskBottleCollected) {
    const flask = DASKWOOD_HOUSE_MAGIC_FLASK;
    const bob = Math.sin(time * 4.5) * 3;
    const pulse = 1 + Math.sin(time * 4.5) * 0.04;
    const x = Math.round(flask.x - camera.x);
    const y = Math.round(flask.y - camera.y + bob);
    ctx.save();
    if (homeImages.magicFlaskBottle.complete && homeImages.magicFlaskBottle.naturalWidth > 0) {
      const size = 46 * pulse;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(homeImages.magicFlaskBottle, x - size / 2, y - 34 - (size - 46) / 2, size, size);
      ctx.imageSmoothingEnabled = false;
    } else {
      drawPixelEllipse(x - 9, y - 20, 18, 28, "#93e4ff");
      block(x - 8, y - 30, 16, 8, "#c8d0d0");
    }
    ctx.restore();
  }

  if (shouldShowPeasantSkeleton()) drawPeasantSkeleton();
}

function drawPeasantSkeleton() {
  const image = homeImages.peasantSkeleton;
  const source = DASKWOOD_PEASANT_SKELETON.source;
  const scale = DASKWOOD_PEASANT_SKELETON.scale;
  const drawW = source.w * scale;
  const drawH = source.h * scale;
  const x = Math.round(DASKWOOD_PEASANT_SKELETON.x - camera.x);
  const y = Math.round(DASKWOOD_PEASANT_SKELETON.y - camera.y);

  ctx.save();
  ctx.globalAlpha = 0.34;
  drawPixelEllipse(x - drawW * 0.42, y + drawH * 0.20, drawW * 0.84, 18, "#07100a");
  ctx.globalAlpha = 1;
  if (image?.complete && image.naturalWidth > 0) {
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(
      image,
      source.x,
      source.y,
      source.w,
      source.h,
      Math.round(x - drawW / 2),
      Math.round(y - drawH / 2),
      Math.round(drawW),
      Math.round(drawH)
    );
    ctx.imageSmoothingEnabled = false;
  } else {
    block(x - 44, y - 16, 88, 24, "#8c7a5a");
  }
  ctx.restore();
}

// Offsets are visual only. Directions are clockwise quarter turns from north.
function drawExitArrow(exit, active) {
  const [dx, dy, turns] = exit.arrow;
  drawFloorArrow(Math.round(exit.x - camera.x) + dx, Math.round(exit.y - camera.y) + dy, turns, active);
}

const exitArrowPixels = [
  "      #      ",
  "     #L#     ",
  "    #LWG#    ",
  "    #LWG#    ",
  "   #LLWGG#   ",
  "  #LLLWGGG#  ",
  " #LLG#W#GGD# ",
  "#LG##LWG##GD#",
  "##  #LWG#  ##",
  "     #G#     ",
  "     #G#     ",
  "   # #G# #   ",
  "   #L#W#G#   ",
  "    #LAG#    ",
  "     #G#     ",
  "      #      ",
];
function drawFloorArrow(x, y, turns, active) {
  const colors = active
    ? { "#":"#351807", W:"#ffffff", L:"#fff9b8", G:"#ffd34d", D:"#e08b25", A:"#ffffff" }
    : { "#":"#251508", W:"#fff8ce", L:"#f9dc91", G:"#d6a045", D:"#945622", A:"#70e5bd" };
  ctx.save();
  ctx.translate(x, y);
  // Project after rotation so sideways arrows share the same floor perspective.
  for (const shadow of [true, false]) {
    ctx.save();
    if (shadow) ctx.translate(1, 2);
    ctx.scale(1, .69);
    ctx.rotate(turns * Math.PI / 2);
    ctx.globalAlpha = shadow ? .55 : active ? 1 : .91;
    for (const [row, pixels] of exitArrowPixels.entries()) {
      for (let col = 0; col < pixels.length; col++) {
        if (pixels[col] === " ") continue;
        ctx.fillStyle = shadow ? "#100900" : colors[pixels[col]];
        ctx.fillRect(2 * col - 13, 2 * row - 16, 2, 2);
      }
    }
    ctx.restore();
  }
  ctx.restore();
}

function drawHomeHotspots(time) {
  const nearestExit = nearestHomeExit();
  const nearestInteraction = nearestHomeInteraction();
  const location = homeLocations[state.homeLocation] || homeLocations.bedroom;

  for (const exit of location.exits) {
    if (!canUseHomeExit(exit)) continue;
    drawExitArrow(exit, exit === nearestExit);
  }

  if (canTalkToKatarina()) {
    drawQuestMarker(katarinaHome.x, katarinaHome.y - 170, time);
  }
  if (state.homeLocation === "kitchen" && state.flakyQuestStatus === "needFish") {
    drawQuestMarker(homeQuestPoints.fish.x, homeQuestPoints.fish.y - 34, time);
  }
  if (state.homeLocation === "garden" && state.flakyQuestStatus === "hasFish") {
    drawQuestMarker(gardenFlakySwimmer.flaky.x, gardenFlakySwimmer.flaky.y - 48, time);
  }
  if (state.homeLocation === "hall" && state.doorQuestStatus === "knocking") {
    drawQuestMarker(homeQuestPoints.frontDoor.x, homeQuestPoints.frontDoor.y - 72, time);
  }
  if (state.homeLocation === "hall" && state.doorQuestStatus === "talkReady") {
    drawQuestMarker(grimgoldHome.x, grimgoldHome.y - 122, time);
  }
  if (state.homeLocation === "bedroom" && state.doorQuestStatus === "travelPrep") {
    drawQuestMarker(homeQuestPoints.wardrobe.x, homeQuestPoints.wardrobe.y - 46, time);
  }
  if (isForestZombieVisible()) {
    drawQuestMarker(forestZombieHome.x, forestZombieHome.y - 54, time);
  }
  if (isStrangePeasantVisible() && state.magicFlaskQuestStatus === "notStarted") {
    drawQuestMarker(strangePeasantHome.x, strangePeasantHome.y - 92, time);
  }
  if (shouldShowPeasantSkeleton() && state.magicFlaskQuestStatus === "returnToPeasant") {
    drawQuestMarker(DASKWOOD_PEASANT_SKELETON.x, DASKWOOD_PEASANT_SKELETON.y - 58, time);
  }
  if (isZombieGrannyVisible() && !state.flaskHealSkillUnlocked) {
    drawQuestMarker(zombieGrannyHome.x, zombieGrannyHome.y - 92, time);
  }
  if (state.homeLocation === "daskwoodHouse" && state.magicFlaskBottleDropped && !state.magicFlaskBottleCollected) {
    drawQuestMarker(DASKWOOD_HOUSE_MAGIC_FLASK.x, DASKWOOD_HOUSE_MAGIC_FLASK.y - 44, time);
  }
  if (nearestInteraction && nearestInteraction.kind !== "exit" && nearestInteraction.kind !== "bath") {
    drawFloatingActionPrompt(nearestInteraction);
  }
}

function drawQuestMarker(worldX, worldY, time) {
  const pulse = 1 + Math.sin(time * 5.6) * 0.08;
  const x = Math.round(worldX - camera.x);
  const y = Math.round(worldY - camera.y + Math.sin(time * 4.2) * 4);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);
  drawPixelEllipse(-14, -14, 28, 28, "#2b1c08");
  drawPixelEllipse(-10, -10, 20, 20, "#ffd84f");
  drawPixelText("!", 0, 8, 24, "#3b2107", "center");
  ctx.restore();
}

function drawDroppedLetter(worldX, worldY, time) {
  const x = Math.round(worldX - camera.x);
  const y = Math.round(worldY - camera.y);
  const bob = Math.sin(time * 3.8) * 1.5;

  ctx.save();
  ctx.translate(x, y + bob);
  ctx.globalAlpha = 0.38;
  drawPixelEllipse(-24, 9, 48, 15, "#120d08");
  ctx.globalAlpha = 1;
  const img = hudImages.droppedLetter;
  if (img && img.complete && img.naturalWidth > 0) {
    const drawW = 54;
    const drawH = Math.round(drawW * (img.naturalHeight / img.naturalWidth));
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(img, -Math.round(drawW / 2), -Math.round(drawH / 2) - 2, drawW, drawH);
  } else {
    ctx.rotate(-0.08);
    ctx.fillStyle = "#d9c28a";
    ctx.fillRect(-18, -12, 36, 24);
    ctx.fillStyle = "#f0dfad";
    ctx.fillRect(-15, -9, 30, 18);
    ctx.strokeStyle = "#75512c";
    ctx.lineWidth = 2;
    ctx.strokeRect(-18, -12, 36, 24);
    ctx.fillStyle = "#8f5f36";
    ctx.fillRect(-10, -4, 20, 2);
    ctx.fillRect(-10, 2, 16, 2);
  }
  ctx.restore();
}

function drawFloatingActionPrompt(interaction) {
  const x = Math.round(interaction.x - camera.x);
  const y = Math.round(interaction.y - camera.y - 74);
  drawGlassPanel(x - 24, y - 26, 48, 36, 0.72);
  drawPixelText("F", x, y - 1, 20, "#ffe38d", "center");
}

function drawTinyFishIcon(x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#24364a";
  ctx.fillRect(-20, -6, 24, 12);
  ctx.fillRect(-10, -10, 15, 20);
  ctx.fillStyle = "#5fbfd4";
  ctx.fillRect(-18, -4, 23, 8);
  ctx.fillRect(-9, -8, 13, 16);
  ctx.fillStyle = "#f0d06d";
  ctx.beginPath();
  ctx.moveTo(5, 0);
  ctx.lineTo(21, -11);
  ctx.lineTo(18, 0);
  ctx.lineTo(21, 11);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#f8f1d2";
  ctx.fillRect(-15, -2, 9, 3);
  ctx.fillStyle = "#102027";
  ctx.fillRect(-17, -5, 3, 3);
  ctx.restore();
}

function drawHomeEntities(time) {
  const entities = [
    { type: "player", y: player.y },
  ];
  if (state.homeLocation === "forest2") forestWildlife.addAnimals(entities);

  if (state.homeLocation === "kitchen" && !isKatarinaPlayingDice()) {
    entities.push({ type: "katarina", y: katarinaHome.y });
  }
  if (isKitchenDiceVisible()) {
    entities.push({ type: "kitchenDice", y: window.kitchenDice.DEPTH_Y });
  }
  if (isLotanariHomeVisible()) {
    entities.push({ type: "lotanari", y: lotanariHome.y });
    entities.push({ type: "gardenVolleyBall", y: gardenVolley.game.active ? lotanariHome.y + 0.5 : gardenVolley.game.ball.y });
  }
  if (isGrimgoldVisible()) {
    entities.push({ type: "grimgold", y: grimgoldHome.y });
  }
  if (isForestZombieVisible()) {
    entities.push({ type: "forestZombie", y: forestZombieHome.y });
  }
  if (isStrangePeasantVisible()) {
    entities.push({ type: "strangePeasant", y: strangePeasantHome.y });
  }
  if (isZombieGrannyVisible()) {
    entities.push({ type: "zombieGranny", y: zombieGrannyHome.y });
  }
  if (state.homeLocation === "forest1") {
    entities.push({ type: "torenPond", y: TOREN_POND.y });
  }
  if (state.homeLocation === "street") {
    if (streetRiverRenderer) {
      for (const person of streetRiverRenderer.couple) {
        entities.push({ type: "bridgeFeeder", y: person.y, person });
      }
      entities.push({ type: "breadFlight", y: HOME_MAP_H });
    }
    entities.push({ type: "streetGuardPost", y: streetGuardHome.y });
    entities.push({ type: "oldTownsman", y: oldTownsmanHome.y });
  }
  if (state.homeLocation === "daskwoodHouse") {
    entities.push(...daskwoodHouseMice.mice.map((mouse) => ({ type: "ambientMouse", y: mouse.y, mouse })));
  }
  if (state.homeLocation === "garden") {
    entities.push(...gardenButterflies.butterflies.map((butterfly) => ({
      type: "gardenButterfly",
      y: butterfly.y,
      butterfly,
    })));
  }
  const depthOverlays = [];
  for (const overlay of homeLocations[state.homeLocation]?.overlays || []) {
    if (overlay.depthLine || overlay.cutout) {
      // Beside a piece of furniture, not behind it: the furniture must not cover Miriel.
      const solid = overlay.solid;
      const beside = solid && (player.x < solid.x1 || player.x > solid.x2);
      depthOverlays.push(beside ? { ...overlay, depthLine: [[0, solid.y1]] } : overlay);
    } else {
      entities.push({ type: "overlay", y: overlay.depthY, overlay });
    }
  }

  entities.sort((a, b) => a.y - b.y);

  for (let i = 0; i < entities.length; i += 1) {
    const entity = entities[i];
    if (entity.type === "katarina") drawHomeCharacter(homeKatarina, katarinaHome, time, HOME_NPC_SCALE);
    else if (entity.type === "lotanari" && lotanariHome.onBench) drawLotanariBench();
    else if (entity.type === "gardenVolleyBall") gardenVolley.drawBall(ctx, homeImages.gardenVolleyBall, camera);
    else if (entity.type === "kitchenDice") kitchenDiceTable.draw(ctx, kitchenDiceFrames, camera, drawSpriteFrame);
    else if (entity.type === "lotanari") drawHomeCharacter(homeLotanari, lotanariHome, time, 1);
    else if (entity.type === "grimgold") drawHomeCharacter(homeGrimgold, grimgoldHome, time, HOME_GRIMGOLD_SCALE);
    else if (entity.type === "strangePeasant") drawHomeCharacter(homePeasant, strangePeasantHome, time, HOME_PEASANT_SCALE);
    else if (entity.type === "zombieGranny") {
      const walking = grannyWalkFrames && zombieGrannyHome.moveClock > 0;
      drawHomeCharacter(walking ? grannyWalkFrames : homeZombieGranny, zombieGrannyHome, time,
        walking ? 78 / 308 : HOME_ZOMBIE_GRANNY_SCALE);
    }
    else if (entity.type === "oldTownsman") drawHomeCharacter(homeOldTownsman, oldTownsmanHome, time, HOME_OLD_TOWNSMAN_SCALE);
    else if (entity.type === "forestZombie") drawHomeZombie(time);
    else if (entity.type === "forestSquirrel") forestWildlife.drawSquirrel();
    else if (entity.type === "forestHare") forestWildlife.drawHare();
    else if (entity.type === "torenPond") drawTorenPond(time);
    else if (entity.type === "bridgeFeeder") streetRiverRenderer.drawPerson(ctx, camera, entity.person);
    else if (entity.type === "breadFlight") streetRiverRenderer.drawBread(ctx, camera);
    else if (entity.type === "streetGuardPost") drawStreetGuardPost(time);
    else if (entity.type === "ambientMouse") drawAmbientMouse(ctx, homeImages.ambientMouse, entity.mouse, camera);
    else if (entity.type === "gardenButterfly") drawGardenButterfly(ctx, homeImages.gardenButterflies, entity.butterfly, camera);
    else if (entity.type === "overlay") drawHomeOverlay(entity.overlay, time);
    else drawHomePlayer(time);

    if (depthOverlays.length > 0) {
      const prevY = entity.y;
      const nextY = i + 1 < entities.length ? entities[i + 1].y : Infinity;
      if (nextY > prevY) {
        for (const overlay of depthOverlays) {
          drawPerColumnHomeOverlay(overlay, prevY, nextY, time);
        }
      }
    }
  }
}

function evalOverlayDepthLine(depthLine, x) {
  if (!depthLine || depthLine.length === 0) return Infinity;
  if (depthLine.length === 1 || x <= depthLine[0][0]) return depthLine[0][1];
  const last = depthLine[depthLine.length - 1];
  if (x >= last[0]) return last[1];
  for (let i = 0; i < depthLine.length - 1; i += 1) {
    const [x0, y0] = depthLine[i];
    const [x1, y1] = depthLine[i + 1];
    if (x >= x0 && x <= x1) {
      const t = x1 === x0 ? 0 : (x - x0) / (x1 - x0);
      return y0 + (y1 - y0) * t;
    }
  }
  return last[1];
}

function drawPerColumnHomeOverlay(overlay, minDepthY, maxDepthY, time = performance.now() / 1000) {
  const camX = Math.round(camera.x);
  const camY = Math.round(camera.y);

  if (overlay.imageKey && overlay.depthLine) {
    const image = homeImages[overlay.imageKey];
    if (!image?.complete || image.naturalWidth <= 0) return;

    const bounds = overlay.bounds || { x1: 0, y1: 0, x2: HOME_MAP_W - 1, y2: HOME_MAP_H - 1 };
    const startX = Math.max(0, Math.floor(bounds.x1));
    const endX = Math.min(HOME_MAP_W - 1, Math.ceil(bounds.x2));
    const srcScaleX = image.naturalWidth / HOME_MAP_W;
    const srcScaleY = image.naturalHeight / HOME_MAP_H;
    const srcY = bounds.y1 * srcScaleY;
    const srcH = (bounds.y2 - bounds.y1) * srcScaleY;
    const dstY = bounds.y1 - camY;
    const dstH = bounds.y2 - bounds.y1;

    let runStart = -1;
    for (let x = startX; x <= endX + 1; x += 1) {
      const inBand = x <= endX && (() => {
        const d = evalOverlayDepthLine(overlay.depthLine, x);
        return d > minDepthY && d <= maxDepthY;
      })();
      if (inBand) {
        if (runStart < 0) runStart = x;
      } else if (runStart >= 0) {
        const runW = x - runStart;
        ctx.drawImage(
          image,
          runStart * srcScaleX,
          srcY,
          runW * srcScaleX,
          srcH,
          runStart - camX,
          dstY,
          runW,
          dstH
        );
        runStart = -1;
      }
    }
    return;
  }

  if (overlay.cutout && overlay.polygon && overlay.depthLine) {
    const location = homeLocations[state.homeLocation];
    const bg = location ? locationImages[location.imageKey] : null;
    if (!imageReady(bg)) return;

    const poly = overlay.polygon;
    let minX = Infinity;
    let maxX = -Infinity;
    for (let i = 0; i < poly.length; i += 2) {
      if (poly[i] < minX) minX = poly[i];
      if (poly[i] > maxX) maxX = poly[i];
    }
    const startX = Math.max(0, Math.floor(minX));
    const endX = Math.min(HOME_MAP_W - 1, Math.ceil(maxX));

    // Collect contiguous X bands whose depthLine(x) lies in (minDepthY, maxDepthY].
    const bands = [];
    let runStart = -1;
    for (let x = startX; x <= endX + 1; x += 1) {
      const inBand = x <= endX && (() => {
        const d = evalOverlayDepthLine(overlay.depthLine, x);
        return d > minDepthY && d <= maxDepthY;
      })();
      if (inBand) {
        if (runStart < 0) runStart = x;
      } else if (runStart >= 0) {
        bands.push([runStart, x]);
        runStart = -1;
      }
    }
    if (bands.length === 0) return;

    ctx.save();
    ctx.translate(-camX, -camY);
    ctx.beginPath();
    ctx.moveTo(poly[0], poly[1]);
    for (let i = 2; i < poly.length; i += 2) {
      ctx.lineTo(poly[i], poly[i + 1]);
    }
    ctx.closePath();
    ctx.clip();

    if (bands.length === 1 && bands[0][0] === startX && bands[0][1] === endX + 1) {
      ctx.drawImage(bg, 0, 0, HOME_MAP_W, HOME_MAP_H);
    } else {
      ctx.beginPath();
      for (const [bx0, bx1] of bands) {
        ctx.rect(bx0, 0, bx1 - bx0, HOME_MAP_H);
      }
      ctx.clip();
      ctx.drawImage(bg, 0, 0, HOME_MAP_W, HOME_MAP_H);
    }
    if (overlay.playerSilhouetteAlpha && player.y < maxDepthY) {
      ctx.save();
      ctx.translate(camX, camY);
      ctx.globalAlpha = overlay.playerSilhouetteAlpha;
      drawHomePlayer(time, true);
      ctx.restore();
    }
    ctx.restore();
  }
}

let streetWater;
function drawHomeOverlay(overlay, time = performance.now() / 1000) {
  if (overlay.animationKey === "streetFountain") {
    if (camera.x > 380) return;
    const street = locationImages.street;
    if (!imageReady(street)) return;
    streetWater ??= window.createSceneWater(street, true);
    ctx.save();
    ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
    // Keep the stonework in front of actors walking behind the fountain.
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(183, 746, 180, 100, 0, 0, Math.PI * 2);
    ctx.moveTo(120, 740);
    ctx.lineTo(120, 642);
    ctx.quadraticCurveTo(123, 629, 153, 627);
    ctx.lineTo(166, 590);
    ctx.lineTo(186, 627);
    ctx.quadraticCurveTo(221, 629, 221, 645);
    ctx.lineTo(221, 740);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(street, 0, 0, HOME_MAP_W, HOME_MAP_H);
    ctx.restore();
    streetWater(ctx, time);
    window.drawFountainStreams(ctx, time);
    ctx.restore();
    return;
  }
  const image = homeImages[overlay.imageKey];
  if (!image?.complete || image.naturalWidth <= 0) return;

  ctx.drawImage(image, -Math.round(camera.x), -Math.round(camera.y), HOME_MAP_W, HOME_MAP_H);
  if (overlay.playerSilhouetteAlpha && state.screen === "home" && !state.gardenBenchId) {
    ctx.save();
    ctx.globalAlpha = overlay.playerSilhouetteAlpha;
    drawHomePlayer(time, true);
    ctx.restore();
  }
}

function drawHomeZombie(time) {
  if (!zombieSprites) return;

  const frame = currentZombieFrame(forestZombieHome, zombieSprites);
  if (!frame) return;

  const x = Math.round(forestZombieHome.x - camera.x);
  const y = Math.round(forestZombieHome.y - camera.y);
  ctx.save();
  ctx.globalAlpha = 0.36;
  drawPixelEllipse(x - 25, y + 2, 50, 14, "#07100a");
  ctx.restore();
  drawSpriteFrame(frame, x, y + ZOMBIE_DRAW_Y_OFFSET, ZOMBIE_SCALE, frame.flip);
  drawShamblerEyes(frame, x, y + ZOMBIE_DRAW_Y_OFFSET, ZOMBIE_SCALE, time);
}

function drawHomePlayer(time, silhouetteOnly = false) {
  if (bath.inside(state.homeLocation) && bath.swimsuit) return bath.drawPlayer(silhouetteOnly);
  const seat = currentHomeSeat();
  if (seat) {
    if (silhouetteOnly) return;
    drawGardenBenchMiriel(player.idleClock, seat);
    if (seat.id === "hearth") drawHallArmchairArm();
    return;
  }
  const sprites = state.homeMirielOutfit === "combat" ? miriel : homeMiriel;
  drawHomeCharacter(sprites, player, time, currentHomePlayerScale(), silhouetteOnly);
}

function drawLotanariBench() {
  if (!homeLotanari?.bench_hold) return;
  const { pose, dagger } = lotanariBenchPose(lotanariHome.benchClock);
  const x = Math.round(lotanariHome.x - camera.x);
  const y = Math.round(lotanariHome.y - camera.y);
  drawSpriteFrame(homeLotanari[`bench_${pose}`][0], x, y, 1);
  if (!dagger) return;
  const turns = homeLotanari.bench_dagger;
  const frame = turns[Math.round(dagger.turn * turns.length) % turns.length];
  drawSpriteFrame(frame, x + Math.round(dagger.x), y + Math.round(dagger.y), 1);
}

// The near arm of the chair goes in front of the seated Miriel.
function drawHallArmchairArm() {
  const image = homeImages.hallArmchair;
  if (!imageReady(image)) return;
  ctx.save();
  ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
  ctx.beginPath();
  ctx.moveTo(657, 392);
  ctx.lineTo(700, 363);
  ctx.lineTo(718, 363);
  ctx.lineTo(718, 420);
  ctx.lineTo(676, 452);
  ctx.lineTo(657, 452);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(image, 0, 0, HOME_MAP_W, HOME_MAP_H);
  ctx.restore();
}

function drawGardenBenchMiriel(time, seat = null) {
  const image = homeImages.gardenBenchSit;
  if (!imageReady(image)) return;
  const cellW = image.naturalWidth / 2;
  const cellH = image.naturalHeight;
  const drawH = developerScene === "gardenBenchTune"
    ? gardenBenchTuneDrawHeight
    : seat?.drawHeight || GARDEN_BENCH_SIT_DRAW_HEIGHT;
  const scale = drawH / cellH;
  const x = Math.round(player.x - camera.x);
  const y = Math.round(player.y - camera.y);
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  // The two faces are 580 source pixels apart. Only replace the eyelids.
  ctx.translate(x - (cellW / 2 + 102.4) * scale, y - drawH);
  ctx.scale(scale, scale);
  ctx.drawImage(image, 0, 0, cellW, cellH, 0, 0, cellW, cellH);
  const visit = time % 26;
  if (time % 4.8 >= 4.64 || (visit >= 6.1 && visit < 6.55)) {
    ctx.drawImage(image, 991, 194, 128, 41, 411, 194, 128, 41);
  }
  const wings = homeImages.gardenButterflies;
  if (state.homeLocation === "garden" && visit >= 2 && visit < 12 && imageReady(wings)) {
    const landing = visit >= 5 && visit < 8;
    const u = visit < 5 ? (5 - visit) / 3 : Math.max(0, (visit - 8) / 4);
    const ease = u * u * (3 - 2 * u);
    const side = visit < 5 ? 1 : -1;
    const species = (1 + Math.floor(time / 26)) % 4;
    const w = wings.naturalWidth / 4;
    const h = wings.naturalHeight / 2;
    const folded = landing ? Math.sin(visit * 4) > -0.5 : Math.sin(visit * 29) > 0;
    ctx.translate(579 + side * ease * 930, 166 - ease * 370 + u * 95 * Math.sin(visit * 5));
    ctx.rotate(0.18 + u * Math.sin(visit * 4) * 0.4);
    ctx.globalAlpha *= Math.min(1, (1 - u) * 4);
    ctx.drawImage(wings, species * w, folded ? h : 0, w, h, -73, -73, 146, 146);
  }
  ctx.restore();
}

function currentHomePlayerScale() {
  if (state.homeLocation === "garden") return GARDEN_PLAYER_SCALE;
  return isTravelHomeLocation() ? PLAYER_SCALE : HOME_PLAYER_SCALE;
}

function drawGardenBenchTuneStandingReference(time) {
  if (!homeMiriel) return;
  const bench = GARDEN_BENCHES[gardenBenchTuneSelected];
  const actor = {
    x: bench.sitX - 112,
    y: bench.sitY + 30,
    dir: "down",
    facing: 1,
    isMoving: false,
    moveClock: 0,
    idleFrame: 0,
    wait: 1,
  };
  drawHomeCharacter(homeMiriel, actor, time, gardenBenchTuneStandingScale);
  drawPixelText(
    "STANDING REFERENCE",
    Math.round(actor.x - camera.x),
    Math.round(actor.y - camera.y - 168 * gardenBenchTuneStandingScale / 0.65),
    11,
    "#9dff8b",
    "center",
  );
}

function isTravelHomeLocation(locationId = state.homeLocation) {
  return locationId === "street" || locationId === "daskwood" || locationId === "daskwoodHouse" || isForestHomeLocation(locationId);
}

function usesHomeOutfit(actor, sprites) {
  return actor === player && state.homeMirielOutfit === "home" && sprites === homeMiriel;
}

function drawHomeCharacter(sprites, actor, time, scale, silhouetteOnly = false) {
  if (!sprites) return;

  const frame = currentHomeFrame(sprites, actor, time);
  scale *= frame.scaleFactor ?? 1;
  const x = Math.round(actor.x - camera.x);
  const y = Math.round(actor.y - camera.y);
  const shadowW = Math.max(48, (usesHomeOutfit(actor, sprites) ? sprites.standing[0].width : frame.width) * scale * 0.72);
  const shadowH = Math.max(13, frame.height * scale * 0.08);

  const sunExposure = !silhouetteOnly && homeSunlight
    ? homeSunlight.drawCharacterSunShadow(ctx, state.homeLocation, actor, x, y, shadowW, shadowH, time)
    : null;

  if (!silhouetteOnly) {
    ctx.save();
    ctx.globalAlpha = 0.30;
    drawPixelEllipse(x - shadowW / 2, y - shadowH * 0.62, shadowW, shadowH, "#07100a");
    ctx.restore();
  }
  // Keep the sprite and its sunlight overlay aligned around the foot anchor.
  if (frame.bodyWidth) {
    ctx.save();
    ctx.translate(x, 0);
    ctx.scale(frame.bodyWidth, 1);
    ctx.translate(-x, 0);
  }
  drawSpriteFrame(frame, x, y, scale, frame.flip);
  if (!silhouetteOnly && homeSunlight && sunExposure) {
    homeSunlight.drawCharacterSunHighlight(ctx, frame, x, y, scale, frame.flip, sunExposure);
  }
  if (frame.bodyWidth) ctx.restore();
}

const HOME_FACE_CAMERA_DELAY = 15;
const ARMOR_IDLE_PERIOD = 15;

function armorIdleCycle(clock) {
  return Math.floor((clock - HOME_FACE_CAMERA_DELAY) / ARMOR_IDLE_PERIOD);
}

function armorRestFrame(sprites, group, flip, clock) {
  const t = clock % 12;
  const closed = (t >= 0.85 && t < 1) || (t >= 4.6 && t < 4.74) || (t >= 9.25 && t < 9.4);
  const base = group === "down" ? sprites.hair[0] : sprites[group][0];
  const frame = closed && sprites.blink[group] ? sprites.blink[group] : base;
  return { ...frame, flip };
}

function idleTurnFrame(sprites, actor, elapsed) {
  // Turn only the rendered sprite. Interaction direction stays unchanged.
  const flip = actor.facing < 0;
  if (elapsed < 0.36 && actor.dir !== "down") {
    if (elapsed < 0.12 && actor.dir === "up") return { ...sprites.upRight[0], flip };
    if (actor.dir.startsWith("up")) {
      if (elapsed < 0.24) return { ...sprites.right[0], flip };
      return { ...sprites.downRight[0], flip };
    }
    if ((actor.dir === "right" || actor.dir === "left") && elapsed < 0.18) return { ...sprites.downRight[0], flip };
  }
  return null;
}

function homeStretchFrame(sprites, actor, elapsed) {
  const turning = idleTurnFrame(sprites, actor, elapsed);
  if (turning) return turning;
  const t = elapsed % 16;
  const edge = Math.min(t, 3.6 - t);
  if (edge < 0) return null;
  const phase = Math.max(0, edge - 0.36);
  const index = Math.min(5, Math.floor(phase / 0.145));
  return { ...sprites.stretch[index], flip: false };
}

// Small gestures also play before the first stretch when already facing forward.
const homeStandingKeys = [
  [0.65, 1], [0.79, 0],
  [2.1, 2], [2.29, 3], [2.57, 2], [2.76, 0],
  [3.0, 4], [3.34, 0],
  [5.22, 1], [5.36, 0],
  [8.1, 4], [8.42, 0], [8.7, 2], [8.92, 0],
  [10.1, 1], [10.24, 0],
];

function currentHomeFrame(sprites, actor, time) {
  if (actor === lotanariHome && isLotanariPlayingVolley()) {
    return { ...sprites[`volley_${gardenVolley.game.pose}`][0], flip: false };
  }
  let group = actor.dir || "down";
  let flip = false;

  const moving = actor === player
    ? controls.left || controls.right || controls.up || controls.down
    : typeof actor.isMoving === "boolean"
      ? actor.isMoving
      : actor.wait <= 0;
  const homeOutfit = usesHomeOutfit(actor, sprites);
  // A separate left walk can coexist with a mirrored right idle pose.
  const hasLeft = sprites.left?.length || (moving && sprites.walk_left?.length);
  if (group === "left" && !hasLeft) {
    group = "right";
    flip = true;
  } else if (group === "right") {
    if (actor.facing < 0 && hasLeft) {
      group = "left";
      flip = false;
    } else {
      flip = actor === strangePeasantHome || actor === zombieGrannyHome ? actor.facing > 0 : actor.facing < 0;
    }
  } else if (group === "downRight" || group === "upRight") {
    const leftGroup = group === "upRight" ? "upLeft" : "downLeft";
    if (actor.facing < 0 && sprites[leftGroup]?.length) {
      group = leftGroup;
      flip = false;
    } else if (sprites[group]?.length) {
      flip = actor.facing < 0;
    } else {
      group = group === "upRight" ? "up" : "down";
      flip = false;
    }
  }
  const steps = moving && (homeOutfit || actor === katarinaHome || actor === lotanariHome || actor === streetGuardHome || (actor === strangePeasantHome && !state.homeDialogueNode)) &&
    sprites["walk_" + group];
  const frames = steps || sprites[group] || sprites.down;
  const clock = actor === player ? player.moveClock : actor.moveClock;
  if (!moving && actor === player && sprites === miriel && state.homeMirielOutfit === "combat") {
    const elapsed = actor.idleClock - HOME_FACE_CAMERA_DELAY;
    if (elapsed < 0) return armorRestFrame(sprites, group, flip, actor.idleClock);
    const turning = idleTurnFrame(sprites, actor, elapsed);
    if (turning) return turning;
    const gesture = sprites[actor.armorGesture];
    const t = elapsed % ARMOR_IDLE_PERIOD;
    const edge = Math.min(t - 0.42, 3.12 - t);
    if (!gesture || edge < 0) return armorRestFrame(sprites, "down", false, actor.idleClock);
    return { ...gesture[Math.min(gesture.length - 1, Math.floor(edge / 0.17))], flip: false };
  }
  if (actor === oldTownsmanHome && !moving) {
    return { ...sprites.idle[actor.wait > 0.32 && actor.wait < 0.45 ? 2 : 0], flip: false };
  }
  const idleGroup = group === "right"
    ? "idleRight"
    : (group === "up" || group === "upRight")
      ? "idleUp"
      : "idleDown";
  const idleFrames = actor === player && state.homeMirielOutfit === "home"
    ? sprites[idleGroup]
    : null;
  if (!moving && homeOutfit) {
    const elapsed = actor.idleClock - HOME_FACE_CAMERA_DELAY;
    if (elapsed < 0) {
      if (group === "right" || group === "upRight" || group === "downRight") {
        return { ...sprites[group][0], flip };
      }
      if (group === "up") return { ...sprites.idleUp[0], flip: false, bodyWidth: 0.94 };
    }
    if (elapsed >= 0) {
      const stretch = homeStretchFrame(sprites, actor, elapsed);
      if (stretch) return stretch;
    }
    const t = elapsed < 0 ? actor.idleClock : elapsed % 16 - 3.6;
    let index = 0;
    for (const [start, pose] of homeStandingKeys) {
      if (t < start) break;
      index = pose;
    }
    return { ...sprites.standing[index], flip: false };
  }
  if (!moving && idleFrames?.length && actor.idleClock >= actor.idleDelay) {
    const idleClock = actor.idleClock - actor.idleDelay;
    const idleCycle = actor.idleCycle || idleFrames.map((_, index) => index);
    const idleFps = actor.idleFps || 3;
    const idleIndex = idleCycle[Math.floor(idleClock * idleFps) % idleCycle.length] % idleFrames.length;
    return { ...idleFrames[idleIndex], flip: idleGroup === "idleRight" ? flip : false };
  }
  const rawCycle = actor.walkCycle || null;
  const walkCycle = rawCycle && rawCycle.length === frames.length ? rawCycle : null;
  const baseWalkFps = actor.walkFps || 8;
  const walkFps = !walkCycle && rawCycle?.length && frames.length > rawCycle.length
    ? baseWalkFps * (frames.length / rawCycle.length)
    : baseWalkFps;
  const walkIndex = walkCycle
    ? walkCycle[Math.floor(clock * walkFps) % walkCycle.length] % frames.length
    : Math.floor(clock * walkFps) % frames.length;
  const idleIndex = Number.isInteger(actor.idleFrame)
    ? Math.max(0, Math.min(actor.idleFrame, frames.length - 1))
    : Math.min(1, frames.length - 1);
  const index = moving ? walkIndex : idleIndex;
  if (homeOutfit && group === "up") {
    return { ...frames[index], flip, bodyWidth: 0.94 };
  }
  return { ...frames[index], flip };
}

function drawHomeHud() {
  if (bath.inside(state.homeLocation)) return bath.drawHud();
  const location = homeLocations[state.homeLocation] || homeLocations.bedroom;
  const taskLines = layoutHomeTasks(currentHomeTasks(), 324);
  const panelH = Math.max(76, 62 + taskLines.length * 22);
  drawGlassPanel(24, 22, 360, panelH, 0.58);
  drawPixelText(homeLocationName(location), 42, 52, 20, "#ffe38d", "left");
  drawHomeTaskList(42, 76, taskLines);

  const interaction = state.homeDialogueNode ? null : nearestHomeInteraction();
  if (interaction) {
    const x = 418;
    const y = 632;
    drawGlassPanel(x, y, 444, 48, 0.62);
    drawPixelText("F", x + 34, y + 31, 21, "#ffe38d", "center");
    drawWrappedText(interaction.label, x + 64, y + 15, 350, 18, 16, "#f8e8bf");
  } else if (!state.fireArrowSkillUnlocked) {
    drawGlassPanel(24, VIEW_H - 48, 348, 30, 0.54);
    drawPixelText(t("homeControls"), 38, VIEW_H - 27, 13, "#fff0b8", "left");
  }

  if (state.homeMessageTime > 0) {
    drawHudNotice(state.homeMessage, state.homeMessageTime, 42, 460);
  }
}

// Splits tasks into rows that fit the panel; wrapped rows align under the task text.
function layoutHomeTasks(tasks, maxWidth) {
  const rows = [];
  ctx.save();
  ctx.font = '700 14px "Trebuchet MS", Arial, sans-serif';
  for (const task of tasks) {
    const color = task.done ? "#bfe8a2" : task.dim ? "#b7a983" : "#f8e8bf";
    const prefix = task.checkable ? (task.done ? "✓ " : "□ ") : "";
    const indent = prefix ? ctx.measureText(prefix).width : 0;
    let line = prefix;
    let lineX = 0;
    let hasWord = false;
    for (const word of task.text.split(/\s+/)) {
      const candidate = hasWord ? `${line} ${word}` : `${line}${word}`;
      if (hasWord && lineX + ctx.measureText(candidate).width > maxWidth) {
        rows.push({ text: line, x: lineX, color });
        line = word;
        lineX = indent;
      } else {
        line = candidate;
      }
      hasWord = true;
    }
    rows.push({ text: line, x: lineX, color });
  }
  ctx.restore();
  return rows;
}

function drawHomeTaskList(x, y, rows) {
  for (let index = 0; index < rows.length; index += 1) {
    const row = rows[index];
    drawPixelText(row.text, x + row.x, y + index * 22, 14, row.color, "left");
  }
}

function currentHomeTasks() {
  if (state.freeRoam) {
    return [{ text: t("freeRoamTask"), checkable: false }];
  }

  if (state.homeLocation === "daskwood" || state.homeLocation === "daskwoodHouse") {
    return currentMagicFlaskTasks();
  }

  if (state.katarinaFarewellPending) {
    return [
      { text: `${t("homeQuest")}: ${t("homeTravelQuestTitle")}`, checkable: false },
      { text: t("homeFarewellTask"), checkable: true, done: false },
      { text: t("homeTravelTakeGear"), checkable: true, done: state.homeMirielOutfit === "combat" },
    ];
  }

  if (state.doorQuestStatus === "knocking") {
    return [
      { text: `${t("homeQuest")}: ${t("homeDoorQuestTitle")}`, checkable: false },
      { text: t("homeDoorQuestFind"), checkable: true, done: false },
    ];
  }

  if (state.doorQuestStatus === "entering" || state.doorQuestStatus === "talkReady" || state.doorQuestStatus === "leaving") {
    return [
      { text: `${t("homeQuest")}: ${t("homeDoorQuestTitle")}`, checkable: false },
      { text: t("homeDoorQuestFind"), checkable: true, done: true },
      { text: t("homeDoorQuestTalk"), checkable: true, done: state.doorQuestStatus === "leaving" },
    ];
  }

  if (state.doorQuestStatus === "travelPrep") {
    return [
      { text: `${t("homeQuest")}: ${t("homeTravelQuestTitle")}`, checkable: false },
      { text: t("homeTravelTakeGear"), checkable: true, done: false },
    ];
  }

  if (state.doorQuestStatus === "armed") {
    return currentRoadTasks();
  }

  if (state.flakyQuestStatus === "notStarted") {
    return [{ text: `${t("homeTask")}: ${t("homeMorningTask")}`, checkable: false }];
  }

  if (state.flakyQuestStatus === "complete") {
    return [];
  }

  if (state.flakyQuestStatus === "needFish") {
    return [
      { text: `${t("homeQuest")}: ${t("homeFlakyQuestTitle")}`, checkable: false },
      { text: t("homeFlakyTakeFish"), checkable: true, done: false },
    ];
  }

  return [
    { text: `${t("homeQuest")}: ${t("homeFlakyQuestTitle")}`, checkable: false },
    { text: t("homeFlakyTakeFish"), checkable: true, done: true },
    { text: t("homeFlakyBringFish"), checkable: true, done: false },
  ];
}

function currentRoadTasks() {
  if (state.homeLocation === "forest2") {
    return [
      { text: `${t("homeQuest")}: ${t("homeRoadQuestTitle")}`, checkable: false },
      { text: t("homeRoadReachForest"), checkable: true, done: true },
      { text: t("homeRoadFollowPath"), checkable: true, done: true },
      { text: t("homeRoadDefeatZombie"), checkable: true, done: state.forestZombieDefeated },
      { text: t("homeRoadEnterClearing"), checkable: true, done: false, dim: !state.forestZombieDefeated },
    ];
  }

  return [
    { text: `${t("homeQuest")}: ${t("homeRoadQuestTitle")}`, checkable: false },
    { text: t("homeRoadReachForest"), checkable: true, done: isForestHomeLocation() },
    { text: t("homeRoadFollowPath"), checkable: true, done: state.homeLocation === "forest2" },
  ];
}

function knowsZombieGranny() {
  return state.magicFlaskGrannyMet || state.magicFlaskGrannyAsked
    || state.magicFlaskBottleCollected || state.flaskHealSkillUnlocked;
}

function currentMagicFlaskTasks() {
  if (state.magicFlaskQuestStatus === "complete") {
    return [
      { text: `${t("homeQuest")}: ${t("homeMagicFlaskQuestTitle")}`, checkable: false },
      { text: t("homeMagicFlaskReturnClearing"), checkable: true, done: false },
    ];
  }

  if (state.magicFlaskQuestStatus === "returnToPeasant") {
    return [
      { text: `${t("homeQuest")}: ${t("homeMagicFlaskQuestTitle")}`, checkable: false },
      { text: t("homeMagicFlaskTalk"), checkable: true, done: true },
      { text: t("homeMagicFlaskEnterVillage"), checkable: true, done: true },
      { text: t("homeMagicFlaskFindBottle"), checkable: true, done: true },
      { text: t("homeMagicFlaskFindCap"), checkable: true, done: true },
      { text: t("homeMagicFlaskReadyCouncil"), checkable: true, done: true },
      { text: t("homeMagicFlaskReturnPeasant"), checkable: true, done: state.homeLocation === "daskwood" },
      { text: t("homeMagicFlaskInspectSkeleton"), checkable: true, done: false, dim: state.homeLocation !== "daskwood" },
    ];
  }

  if (state.magicFlaskQuestStatus === "started" || state.magicFlaskQuestStatus === "villageEntered" || state.magicFlaskQuestStatus === "flaskReady") {
    const villageEntered = state.magicFlaskQuestStatus === "villageEntered" || state.magicFlaskQuestStatus === "flaskReady";
    const tasks = [
      { text: `${t("homeQuest")}: ${t("homeMagicFlaskQuestTitle")}`, checkable: false },
      { text: t("homeMagicFlaskTalk"), checkable: true, done: true },
      { text: t("homeMagicFlaskEnterVillage"), checkable: true, done: villageEntered },
    ];

    if (!villageEntered) return tasks;

    // Miriel cannot know about the old woman before she has stepped into her house.
    if (!knowsZombieGranny()) {
      tasks.push({ text: t("homeMagicFlaskSearchVillage"), checkable: true, done: false });
      return tasks;
    }

    tasks.push({
      text: t("homeMagicFlaskTalkGranny"),
      checkable: true,
      done: state.magicFlaskGrannyAsked || state.magicFlaskBottleCollected || state.flaskHealSkillUnlocked,
    });

    if (!state.magicFlaskGrannyAsked && !state.magicFlaskBottleCollected && !state.flaskHealSkillUnlocked) return tasks;

    tasks.push({ text: t("homeMagicFlaskFindBottle"), checkable: true, done: state.magicFlaskBottleCollected });
    if (!state.magicFlaskBottleCollected) return tasks;

    if (!state.flaskHealSkillUnlocked) {
      tasks.push({ text: t("homeMagicFlaskReturnGranny"), checkable: true, done: false });
      tasks.push({ text: t("homeMagicFlaskFindCap"), checkable: true, done: false });
      return tasks;
    }

    tasks.push({ text: t("homeMagicFlaskFindCap"), checkable: true, done: state.magicFlaskCapCollected });
    tasks.push({ text: t("homeMagicFlaskReadyCouncil"), checkable: true, done: false });
    return tasks;
  }

  return [
    { text: `${t("homeQuest")}: ${t("homeMagicFlaskQuestTitle")}`, checkable: false },
    { text: t("homeMagicFlaskTalk"), checkable: true, done: false },
  ];
}

function homeLocationName(location) {
  return location.nameKey ? t(location.nameKey) : location.name;
}

function homeExitLabel(exit) {
  return exit.labelKey ? t(exit.labelKey) : exit.label;
}

function drawWrappedText(text, x, y, maxWidth, lineHeight, size, color, align = "left", strokeColor = "#070b09") {
  ctx.save();
  ctx.font = `700 ${size}px "Trebuchet MS", Arial, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = "top";
  ctx.lineWidth = Math.max(3, Math.floor(size / 5));
  ctx.strokeStyle = strokeColor;
  ctx.fillStyle = color;

  const paragraphs = String(text).split("\n");
  let lineY = y;

  for (const paragraph of paragraphs) {
    if (!paragraph.trim()) {
      lineY += lineHeight;
      continue;
    }

    const words = paragraph.split(/\s+/);
    let line = "";

    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.strokeText(line, Math.round(x), Math.round(lineY));
        ctx.fillText(line, Math.round(x), Math.round(lineY));
        line = word;
        lineY += lineHeight;
      } else {
        line = test;
      }
    }

    if (line) {
      ctx.strokeText(line, Math.round(x), Math.round(lineY));
      ctx.fillText(line, Math.round(x), Math.round(lineY));
      lineY += lineHeight;
    }
  }

  ctx.restore();
}

function drawGame(time) {
  drawCombatBackground();
  const darkness = cryptDarkness[state.combatLocation];
  if (darkness) drawCryptLighting(darkness);

  if (isDaskwoodVillageCombat()) {
    drawVillageOwl();
    drawDaskwoodVillageHotspots(time);
    drawDaskwoodVillageEntities(time);
    if (villageV2) villageCrows.draw();
    drawVillageMist?.(ctx, camera, VIEW_W, VIEW_H, time);
    if (villageV2 && nearestDaskwoodVillageInteraction()) {
      drawFloatingActionPrompt({x:player.x, y:player.y-12});
    }
    drawDaskwoodVillageHud();
    if (loadError) {
      drawPixelPanel(318, 300, 644, 110, "#351717", "#e06c57");
      drawPixelText(loadError, 640, 365, 16, "#ffffff", "center");
    }
    return;
  }

  if (isDaskwoodBarnCombat()) {
    drawDaskwoodBarnHotspots(time);
    drawArrows();
    drawDaskwoodBarnEntities(time);
    drawDaskwoodBarnHud();
    if (state.combatCinematic) drawCombatCinematic();
    if (loadError) {
      drawPixelPanel(318, 300, 644, 110, "#351717", "#e06c57");
      drawPixelText(loadError, 640, 365, 16, "#ffffff", "center");
    }
    return;
  }

  if (isDaskwoodTownHallCombat()) {
    drawTownHallCandles(time);
    drawDaskwoodTownHallHotspot();
    drawHeadmanAoes(time);
    drawArrows();
    drawHeadmanKnives();
    drawDaskwoodTownHallEntities(time);
    drawDaskwoodTownHallHud();
    if (state.combatCinematic) drawCombatCinematic();
    if (loadError) {
      drawPixelPanel(318, 300, 644, 110, "#351717", "#e06c57");
      drawPixelText(loadError, 640, 365, 16, "#ffffff", "center");
    }
    return;
  }

  if (isCryptCombat()) {
    drawCryptScene(time);
    if (loadError) {
      drawPixelPanel(318, 300, 644, 110, "#351717", "#e06c57");
      drawPixelText(loadError, 640, 365, 16, "#ffffff", "center");
    }
    return;
  }

  drawClearingShieldChargeTelegraphs(time);
  drawClearingBossGroundEffects();
  drawSpawnHoles();
  drawFallenTree(time);
  drawFirePartDrops(time);
  drawArrows();
  drawEntities(time);
  drawHud();
  if (state.combatCinematic) drawCombatCinematic();

  if (loadError) {
    drawPixelPanel(318, 300, 644, 110, "#351717", "#e06c57");
    drawPixelText(loadError, 640, 365, 16, "#ffffff", "center");
  }
}

// The exterior stays open after entry, independently of the ambush inside.
function drawBarnFront(map, left, top) {
  if (!villageV2 || state.barnVisited) return;
  closedBarnFront ??= makeClosedBarnFront(map);
  ctx.drawImage(closedBarnFront, 190 - left, 865 - top);
}

function drawCombatBackground() {
  const image = currentCombatMapImage();
  if (image.complete && image.naturalWidth > 0) {
    const background=isTwinBladesCombat() ? twinBlades.moonless(image,spiritLights.twinBlades) : image;
    ctx.drawImage(background, -Math.round(camera.x), -Math.round(camera.y), currentCombatMapWidth(), currentCombatMapHeight());
    if (isDaskwoodVillageCombat()) drawBarnFront(image, Math.round(camera.x), Math.round(camera.y));
    if (isDeadBarracksCombat()) barracksArmor.draw(image);
  } else {
    ctx.fillStyle = "#2d642f";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }
}

// Darken the masonry before rendering flames, combat cues, actors and HUD.
const cryptDarkness = {
  cryptApproach: .10,
  cryptHub: .25,
  cryptBrazier: .20,
  cryptAmbush: .25,
  cryptAltar: .15,
  lowerCatacomb: .30,
  tunnelBoneGallery: .40,
  tunnelFloodedEcho: .30,
  tunnelBoundSouls: .25,
  castleThreshold: .20,
  deadBarracks: .20,
  necromancerHall: .15,
};

function drawCryptLighting(darkness) {
  ctx.save();
  ctx.fillStyle = `rgba(0, 2, 10, ${darkness})`;
  if (state.combatCinematic==="barracksVictory" || bogArchers.zoom()<1) ctx.fillRect(-1,-1,HOME_MAP_W+2,HOME_MAP_H+2);
  else ctx.fillRect(0,0,VIEW_W,VIEW_H);
  const x = player.x - camera.x;
  const y = player.y - camera.y - 16;
  const light = ctx.createRadialGradient(x, y, 0, x, y, 165);
  light.addColorStop(0, `rgba(168, 225, 210, ${darkness * .4})`);
  light.addColorStop(1, "rgba(168, 225, 210, 0)");
  ctx.fillStyle = light;
  ctx.fillRect(x - 165, y - 165, 330, 330);
  ctx.restore();
}

function drawClearingShieldChargeTelegraphs(time) {
  const image = arenaImages.bruteChargeLane;
  if (!imageReady(image)) return;
  for (const brute of zombies) {
    if (brute.kind !== "brute" || brute.state !== "bruteChargeWindup") continue;
    const startX = Math.round(brute.x - camera.x);
    const startY = Math.round(brute.y - camera.y);
    const endX = Math.round(brute.chargeEndX - camera.x);
    const endY = Math.round(brute.chargeEndY - camera.y);
    const dx = endX - startX;
    const dy = endY - startY;
    const length = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx);
    const progress = 1 - clamp(brute.actionTime / FAT_ZOMBIE_CHARGE_WINDUP, 0, 1);
    ctx.save();
    ctx.translate(startX, startY);
    ctx.rotate(angle);
    ctx.globalAlpha = 0.44 + progress * 0.24 + Math.sin(time * 12) * 0.04;
    ctx.drawImage(image, 8, -35, Math.max(0, length - 8), 70);
    ctx.restore();
  }
}

// Atlas pivots follow the bright rim, centre of the fracture and cutting edge.
// The warning rim (radius 222 in the source) stays on the damage boundary.
const commanderFx = {
  rim: [0, 0, 602, 578, 300, 296],
  cracks: [625, 0, 629, 566, 315, 305],
  blade: [30, 581, 580, 665, 53, 332],
  dust: [615, 581, 639, 664, 315, 329],
};

function drawCommanderFx(frame, scaleX, scaleY, opacity) {
  const atlas = arenaImages.commanderFx;
  if (!imageReady(atlas) || opacity <= 0) return;
  const [sx, sy, w, h, px, py] = frame;
  ctx.globalAlpha = clamp(opacity, 0, 1);
  ctx.drawImage(atlas, sx, sy, w, h, -px * scaleX, -py * scaleY, w * scaleX, h * scaleY);
}

// The blade's shadow is painted once at a fifth of its size: stretching it back softens the edge.
// A blur filter would do the same, but Firefox fills its whole rectangle with black here.
let commanderBladeShadow = null;
function drawCommanderBladeShadow(scaleX, scaleY, opacity) {
  const atlas = arenaImages.commanderFx;
  if (!imageReady(atlas) || opacity <= 0) return;
  const [sx, sy, w, h, px, py] = commanderFx.blade;
  if (!commanderBladeShadow) {
    commanderBladeShadow = document.createElement("canvas");
    commanderBladeShadow.width = w / 5;
    commanderBladeShadow.height = h / 5;
    const paint = commanderBladeShadow.getContext("2d");
    paint.imageSmoothingQuality = "high";
    paint.drawImage(atlas, sx, sy, w, h, 0, 0, w / 5, h / 5);
    paint.globalCompositeOperation = "source-in";
    paint.fillStyle = "#000";
    paint.fillRect(0, 0, w / 5, h / 5);
  }
  ctx.globalAlpha = clamp(opacity, 0, 1);
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(commanderBladeShadow, -px * scaleX, -py * scaleY, w * scaleX, h * scaleY);
}

function drawCommanderSwing(boss, x, y) {
  const p = 1 - boss.actionTime / BOSS_CLEAVE_DURATION;
  const sweep = clamp((p - .06) / .94, 0, 1);
  if (!sweep) return;
  const lunge = groundVector(boss.lungeDirX, boss.lungeDirY);
  const turn = globalThis.gameFeel?.settings.reduceMotion ? 0 : (sweep - .5) * .82 * boss.facing;
  const reach = BOSS_CLEAVE_DAMAGE_RANGE * (.78 + .22 * Math.sin(sweep * Math.PI));
  const fade = Math.min(1, sweep * 6, (1 - sweep) * 3);
  // The blade cuts parallel to the ground; its shadow below shows how low it goes.
  for (const [lift, shadow] of [[-ZOMBIE_DRAW_Y_OFFSET, true], [16, false]]) {
    ctx.save();
    ctx.translate(x, y - lift);
    ctx.scale(1, GROUND_TILT);
    ctx.rotate(Math.atan2(lunge.y, lunge.x) + turn);
    if (shadow) {
      drawCommanderBladeShadow(reach / 470, reach / 267, fade * .30);
    } else {
      if (boss.enraged) ctx.filter = "hue-rotate(-30deg) saturate(1.45)";
      drawCommanderFx(commanderFx.blade, reach / 470, reach / 267, fade);
    }
    ctx.restore();
  }
}

function drawClearingBossGroundEffects() {
  const boss = zombies.find(zombie => zombie.kind === "boss" && zombie.state !== "dying");
  if (!boss) return;
  const x = Math.round(boss.x - camera.x);
  const y = Math.round(boss.y - camera.y) + ZOMBIE_DRAW_Y_OFFSET;
  const lane = arenaImages.bruteChargeLane;
  const lunge = groundVector(boss.lungeDirX, boss.lungeDirY);
  const speed = BOSS_CLEAVE_LUNGE_SPEED * (boss.enraged ? 1.12 : 1);
  const heat = boss.enraged ? "hue-rotate(-30deg) saturate(1.45)" : "none";
  if (boss.state === "bossCleaveWindup") {
    const p = 1 - clamp(boss.actionTime / boss.actionDuration, 0, 1);
    const reach = BOSS_CLEAVE_DAMAGE_RANGE;
    // The boss covers screen pixels, the marks lie on the tilted ground.
    const travel = speed * BOSS_CLEAVE_DURATION * lunge.length;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, GROUND_TILT);
    ctx.rotate(Math.atan2(lunge.y, lunge.x));
    if (imageReady(lane)) {
      ctx.globalAlpha = .42 + .36 * p;
      ctx.filter = boss.enraged ? "sepia(.8) saturate(3) hue-rotate(-35deg)" : "saturate(1.8) brightness(1.25)";
      ctx.drawImage(lane, 0, -72, travel + reach - 15, 144);
    }
    ctx.filter = heat;
    ctx.translate(travel * .4, 0);
    drawCommanderFx(commanderFx.blade, reach / 470, reach / 267, .12 + .19 * p);
    ctx.translate(travel * .6, 0);
    drawCommanderFx(commanderFx.blade, reach / 470, reach / 267, .31 + .43 * p);
    ctx.restore();
  }

  if (boss.cleaveTrailTime > 0 && boss.state !== "bossCleaveWindup" && imageReady(arenaImages.commanderDust)) {
    const elapsed = BOSS_CLEAVE_DURATION + .52 - boss.cleaveTrailTime;
    const run = Math.min(elapsed, BOSS_CLEAVE_DURATION) * speed;
    ctx.save();
    ctx.translate(x, y);
    if (Math.abs(boss.lungeDirY) < .55) {
      // The dust is painted from the side: lean it a little, never stand it on end.
      if (boss.lungeDirX < 0) ctx.scale(-1, 1);
      ctx.rotate(Math.atan2(boss.lungeDirY, Math.abs(boss.lungeDirX)));
      const length = 42 + run;
      const height = 48 + elapsed * 90;
      ctx.globalAlpha = .85 * Math.min(1, boss.cleaveTrailTime / .52);
      ctx.drawImage(arenaImages.commanderDust, -length * .82, -height * .86, length, height);
    } else {
      for (let i = 0; i < 6; i += 1) {
        const born = i * BOSS_CLEAVE_DURATION / 6;
        const back = run - born * speed;
        drawFootDust(-boss.lungeDirX * back + (i % 2 ? 12 : -12), -boss.lungeDirY * back,
          (elapsed - born) * .7, 1.7, boss.lungeDirX, boss.lungeDirY, i);
      }
    }
    ctx.restore();
  }

  const winding = boss.state === "bossSlamWindup";
  if (!winding && !(boss.slamImpactTime > 0)) return;
  ctx.save();
  ctx.translate(Math.round(boss.slamX - camera.x), Math.round(boss.slamY - camera.y) + ZOMBIE_DRAW_Y_OFFSET);
  ctx.scale(1, GROUND_TILT);
  const radius = BOSS_SLAM_RADIUS;
  // Scorched soil ties the bright marks to the grass.
  const scorch = ctx.createRadialGradient(0, 0, radius * .1, 0, 0, radius);
  const soot = winding ? .16 + .16 * (1 - clamp(boss.actionTime / boss.actionDuration, 0, 1)) : .46 * boss.slamImpactTime / .68;
  scorch.addColorStop(0, `rgba(38, 20, 10, ${soot})`);
  scorch.addColorStop(.7, `rgba(38, 20, 10, ${soot * .55})`);
  scorch.addColorStop(1, "rgba(38, 20, 10, 0)");
  ctx.fillStyle = scorch;
  ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
  ctx.filter = heat;
  if (winding) {
    const p = 1 - clamp(boss.actionTime / boss.actionDuration, 0, 1);
    const spread = radius * (.18 + .63 * p);
    drawCommanderFx(commanderFx.cracks, spread / 310, spread / 275, .18 + .55 * p);
    drawCommanderFx(commanderFx.rim, radius / 222, radius / 222, .56 + .39 * p);
  } else {
    const p = 1 - clamp(boss.slamImpactTime / .68, 0, 1);
    const wave = 1 - (1 - p) ** 3;
    const spread = radius * (.84 + .16 * Math.min(1, p * 9));
    drawCommanderFx(commanderFx.cracks, spread / 310, spread / 275, Math.min(1, (1 - p) * 2));
    drawCommanderFx(commanderFx.rim, radius / 222, radius / 222, .8 - p * 3.6);
    ctx.filter = "none";
    const dust = radius * (.28 + .94 * wave) / 315;
    drawCommanderFx(commanderFx.dust, dust, dust, .93 * (1 - p) ** 1.3);
  }
  ctx.restore();
}

function drawEntities(time) {
  const entities = [
    ...zombies.map((zombie) => ({ type: "zombie", y: zombie.y, data: zombie })),
    { type: "player", y: player.y, data: player },
  ].sort((a, b) => a.y - b.y);

  for (const entity of entities) {
    if (entity.type === "zombie") drawZombie(entity.data, time);
    else drawPlayer();
  }
  drawMobHealth();
}

const cryptHubLights = [
  [156, 158], [342, 93], [519, 64],
  [1152, 64], [1330, 81], [1515, 159],
];

// The altar bowls also cast long reflections across the polished floor.
const cryptAltarLights = [
  [79, 592, .72], [222, 296, .5], [649, 183, 1.5, true],
  [1022, 184, 1.5, true], [1450, 301, .5], [1593, 593, .72],
];

let cryptBlueGlow = null;
function drawCryptBlueLights(time, lights) {
  if (!cryptBlueGlow) {
    cryptBlueGlow = document.createElement("canvas");
    cryptBlueGlow.width = cryptBlueGlow.height = 128;
    const light = cryptBlueGlow.getContext("2d");
    const halo = light.createRadialGradient(64, 64, 0, 64, 64, 64);
    halo.addColorStop(0, "rgba(159,231,255,.78)");
    halo.addColorStop(.18, "rgba(65,149,255,.52)");
    halo.addColorStop(.55, "rgba(48,96,238,.19)");
    halo.addColorStop(1, "rgba(32,72,210,0)");
    light.fillStyle = halo;
    light.fillRect(0, 0, 128, 128);
  }
  const left = Math.round(camera.x);
  const top = Math.round(camera.y);
  ctx.save();
  ctx.translate(-left, -top);
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < lights.length; i++) {
    const [x, y, size = 1, reflection = false] = lights[i];
    const radius = 62 * size;
    if (x + radius < left || x - radius > left + VIEW_W ||
        y + (reflection ? 238 : radius) < top || y - radius > top + VIEW_H) continue;
    const t = time * (1.32 + .067 * i) + i * 2.41;
    const pulse = .59 + .24 * Math.sin(t) + .11 * Math.sin(t * 2.7);
    const sway = 2.4 * Math.sin(t * 2.2) + Math.sin(t * 4.1);
    const rise = 11 + 5 * pulse + 2 * Math.sin(t * 3.3);
    if (reflection) {
      ctx.globalAlpha = pulse * .34;
      ctx.drawImage(cryptBlueGlow, x - 44, y + 102, 88, 136);
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);
    ctx.translate(-x, -y);
    ctx.globalAlpha = pulse;
    ctx.drawImage(cryptBlueGlow, x - 62, y - 62, 124, 124);
    ctx.drawImage(cryptBlueGlow, x - 11 + sway * .4, y - rise - 4, 22, rise + 14);
    ctx.fillStyle = "#8adfff";
    ctx.beginPath();
    ctx.moveTo(x, y + 5);
    ctx.bezierCurveTo(x - 7, y, x + sway, y - 6, x + sway, y - rise);
    ctx.bezierCurveTo(x + sway + 1, y - 6, x + 6, y, x, y + 5);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

// Flame centres and offsets to the nearest lit flagstones.
const guardRoomTorches = [
  [226, 193, 59, 76], [498, 125, 0, 118], [716, 127, 0, 113],
  [1456, 184, -63, 80], [99, 465, 67, 48], [1574, 457, -67, 48],
  [140, 788, 74, -16], [1527, 769, -73, -12],
];

// The floor goes on behind the front row of pillars and racks.
const GUARD_ROOM_BEHIND_PILLARS = { x1: 158, y1: 700, x2: 1512, y2: 812 };
const guardRoomForeground = [
  [62,722,74,715,112,716,122,728,122,790,130,800,142,770,152,800,146,812,174,812,173,738,190,736,194,806,203,806,203,740,216,738,221,800,236,806,236,784,260,786,264,768,272,758,320,760,324,770,324,806,364,808,368,784,390,784,414,794,436,792,458,806,484,806,484,788,498,784,500,750,506,748,532,750,554,748,564,788,576,788,578,722,586,714,626,715,632,724,630,760,634,820,642,866,62,866],
  [1022,866,1028,820,1036,790,1034,722,1040,714,1082,715,1088,724,1086,788,1096,786,1098,752,1122,748,1150,752,1152,788,1164,792,1166,806,1194,804,1210,798,1224,808,1240,808,1232,774,1244,774,1256,802,1262,802,1272,774,1284,774,1278,806,1288,794,1316,794,1322,804,1326,752,1334,744,1378,746,1388,756,1388,792,1436,792,1440,776,1450,790,1466,792,1470,756,1482,756,1482,790,1494,790,1500,756,1508,790,1516,772,1532,740,1542,774,1540,800,1552,790,1550,708,1560,700,1600,698,1614,712,1612,866],
];
let guardRoomPicture = null;

// Remembers the pillars as they are lit right now, before anyone steps behind them.
function keepGuardRoomForeground() {
  if (![player, ...zombies].some((actor) => actor.y > 715)) return false;
  guardRoomPicture ??= document.createElement("canvas");
  if (guardRoomPicture.width !== canvas.width || guardRoomPicture.height !== canvas.height) {
    guardRoomPicture.width = canvas.width;
    guardRoomPicture.height = canvas.height;
  }
  guardRoomPicture.getContext("2d").drawImage(canvas, 0, 0);
  return true;
}

// Laid back over the figures, they let a third of whoever stands behind show through.
function drawGuardRoomForeground() {
  ctx.save();
  ctx.beginPath();
  for (const outline of guardRoomForeground) {
    for (let i = 0; i < outline.length; i += 2) {
      const x = outline[i] - Math.round(camera.x), y = outline[i + 1] - Math.round(camera.y);
      if (i) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    }
    ctx.closePath();
  }
  ctx.clip();
  ctx.globalAlpha = .66;
  ctx.drawImage(guardRoomPicture, 0, 0, VIEW_W, VIEW_H);
  ctx.restore();
}

function drawGuardRoomTorches(time) {
  const glow = getLanternGlow();
  const left = Math.round(camera.x);
  const top = Math.round(camera.y);
  ctx.save();
  ctx.translate(-left, -top);
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < guardRoomTorches.length; i++) {
    const [x, y, dx, dy] = guardRoomTorches[i];
    if (x + 170 < left || x - 170 > left + VIEW_W ||
        y + 166 < top || y - 98 > top + VIEW_H) continue;
    const t = time * (.9 + i * .033) + i * 2.39;
    const flicker = .64 + .16 * Math.sin(t * 3.6) + .1 * Math.sin(t * 7.3)
      + .06 * Math.sin(t * 12.5);
    const lean = 3 * Math.sin(t * 4.1) + 1.6 * Math.sin(t * 8);
    const tip = y - 11 - flicker * 11 - 3 * Math.sin(t * 10);
    ctx.globalAlpha = flicker;
    ctx.drawImage(glow, x - 74, y - 98, 148, 172);
    ctx.globalAlpha = flicker * .35;
    ctx.drawImage(glow, x + dx - 96, y + dy - 48, 192, 96);
    ctx.globalAlpha = flicker + .03;
    ctx.fillStyle = "#ff932c";
    ctx.beginPath();
    ctx.moveTo(x, y + 5);
    ctx.bezierCurveTo(x - 10, y, x + lean, y - 9, x + lean, tip);
    ctx.bezierCurveTo(x + lean + 1, y - 9, x + 10, y, x, y + 5);
    ctx.fill();
    ctx.fillStyle = "#ffdc85";
    const age = (t * .71) % 1;
    ctx.globalAlpha = Math.sin(age * Math.PI) * .91;
    ctx.fillRect(Math.round(x + lean + age * 4 * Math.sin(t * 5)), Math.round(y - 9 - age * 34), 1.5, 2);
  }
  ctx.restore();
}

// Flame centres in the original maps. The echo passage has enclosed lanterns.
const spiritLights = {
  twinBlades: [[72,146],[334,146],[665,146],[1013,146],[1350,146],[1608,146],
    [73,342],[73,585],[1562,339],[1562,633],[196,794],[726,794],[1047,794],[1319,794]],
  necromancerHall: [
    [36,483],[386,239],[514,195],[1197,196],[1320,241],
    [1475,302],[1543,353],[1643,495],[466,786],[1241,789],
    [109,421,true],[255,349,true],[716,150,true,322],[998,150,true,322],
  ],
  castleThreshold: [
    [76,430],[331,203],[715,211,true],[915,211,true],
    [1316,260],[1574,137,true],[1625,446],[1340,585],
  ],
  deadBarracks: [
    [382,145,true],[841,146,true],[1447,353,true],[831,794,true],
    [1410,196],[210,340],[95,560],[1576,648],[442,795],[1274,809],
  ],
  lowerCatacomb: [
    [713,128],[967,128],[377,189],[1297,189],[674,204],[1004,205],
    [245,269],[362,295],[200,393],[1478,393],[1484,512],
    [676,702],[1002,703],[422,740],[1271,752],[660,855],[1016,856],
  ],
  tunnelBoneGallery: [
    [60,97],[435,130],[797,127],[1045,125],[1379,154],[1611,95],
    [139,289],[1524,283],[105,669],[1568,669],[239,776],[740,794],[1052,790],[1319,767],
  ],
  tunnelFloodedEcho: [[301,166],[519,151],[711,151],[949,151],[1160,151],[1376,168]],
  tunnelBoundSouls: [
    [248,134],[493,133],[835,134],[1176,134],[1420,134],
    [112,829],[407,829],[727,829],[936,828],[1264,829],[1559,829],
  ],
};

const spiritGlows = [];
function getSpiritGlow(violet) {
  const index = violet ? 1 : 0;
  if (spiritGlows[index]) return spiritGlows[index];
  const glow = document.createElement("canvas");
  glow.width = glow.height = 128;
  const g = glow.getContext("2d");
  const halo = g.createRadialGradient(64,64,0,64,64,64);
  halo.addColorStop(0, violet ? "rgba(212,176,255,.82)" : "rgba(143,255,255,.82)");
  halo.addColorStop(.23, violet ? "rgba(127,72,255,.43)" : "rgba(15,210,246,.43)");
  halo.addColorStop(1, violet ? "rgba(73,34,206,0)" : "rgba(0,124,192,0)");
  g.fillStyle = halo;
  g.fillRect(0,0,128,128);
  spiritGlows[index] = glow;
  return glow;
}

function drawSpiritLights(time, lights) {
  const zoom=state.combatCinematic==="barracksVictory" ? barracksVictory.zoom :
    isTwinBladesCombat() ? twinBlades.zoom() : bogArchers.zoom();
  const enclosed = lights === spiritLights.tunnelFloodedEcho;
  const size = lights === spiritLights.lowerCatacomb ? .72 : 1;
  for (let i = 0; i < lights.length; i++) {
    const [x,y,violet,reflectionY] = lights[i];
    if (x < camera.x - 68 || x > camera.x + VIEW_W/zoom + 68 ||
        (reflectionY ?? y) < camera.y - 68 || y > camera.y + VIEW_H/zoom + 68) continue;
    const t = time * (1.42 + .081 * (i % 7)) + 2.39 * i;
    const power = .56 + .24 * Math.sin(t) + .12 * Math.sin(2.65 * t);
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(size,size);
    ctx.globalCompositeOperation = "screen";
    ctx.globalAlpha = power;
    const spiritGlow = getSpiritGlow(violet);
    if (reflectionY) {
      ctx.globalAlpha = power * .22;
      ctx.drawImage(spiritGlow, -30, reflectionY - y - 37, 60, 74);
      ctx.globalAlpha = power;
    }
    ctx.drawImage(spiritGlow,-64,-68,128,128);
    ctx.drawImage(spiritGlow,-16,-23 + 2 * Math.sin(t * 3),32,42);
    if (!enclosed) {
      const drift = 4 * Math.sin(t * 2.3);
      ctx.fillStyle = violet ? "#bb8aff" : "#66ecff";
      ctx.beginPath();
      ctx.moveTo(0,5);
      ctx.bezierCurveTo(-10,-2,drift,-8,drift,-13-13*power);
      ctx.bezierCurveTo(drift+1,-9,10,-1,0,5);
      ctx.fill();
      for (let j = 0; j < 3; j++) {
        const age = (t * .41 + j / 3) % 1;
        ctx.globalAlpha = power * Math.sin(age * Math.PI);
        ctx.fillRect(7 * Math.sin(t+j*4+age*3),-8-age*34,1.6,2);
      }
    }
    ctx.restore();
  }
}

// Trace the waterline around fallen stones and the projecting supports.
const echoChannels = [
  { top: 248, bottom: 314, outline: [
    [241,297],[273,285],[301,291],[352,290],[362,278],[437,288],[501,278],[553,278],
    [600,261],[680,266],[687,248],[741,248],[750,267],[905,266],[916,248],
    [969,248],[980,270],[1030,275],[1070,274],[1130,290],[1180,280],
    [1310,278],[1360,289],[1421,282],[1421,314],[1218,314],[1204,300],[1187,302],
    [1178,314],[853,314],[831,301],[812,314],[241,314],
  ] },
  { top: 810, bottom: 866, outline: [
    [235,811],[394,811],[413,842],[500,842],[510,811],[596,811],[619,821],[643,811],
    [806,811],[829,823],[850,811],[1184,811],[1192,832],[1280,832],[1294,811],
    [1408,811],[1416,845],[1445,863],[1370,863],[1354,855],[1327,865],[1287,865],
    [1274,839],[1240,845],[1230,865],[869,865],[839,845],[791,865],[724,865],
    [688,851],[662,865],[476,865],[444,845],[408,865],[371,865],[354,832],[322,832],
    [311,865],[201,865],[235,846],
  ] },
];

function drawEchoWater(time) {
  const map = locationImages.tunnelFloodedEcho;
  if (!imageReady(map)) return;
  for (const {top,bottom,outline} of echoChannels) {
    if (bottom < camera.y || top > camera.y + VIEW_H/bogArchers.zoom()) continue;
    ctx.save();
    ctx.beginPath();
    for (const [x,y] of outline) ctx.lineTo(x,y);
    ctx.closePath();
    ctx.clip();
    // Refract the painted reflections directly, including in offline file mode.
    ctx.globalAlpha = .7;
    for (let y = top; y < bottom; y += 2) {
      const dx = 3 * Math.sin(y * .39 + time * 2.1) + 2 * Math.sin(y * .17 - time * 1.7);
      ctx.drawImage(map,190,y,1260,2,190+Math.round(dx),y,1260,2);
    }
    ctx.globalCompositeOperation = "screen";
    ctx.fillStyle = "#80f4ff";
    for (const [x] of spiritLights.tunnelFloodedEcho) {
      for (let j = 0; j < 12; j++) {
        const t = time * 2 + j * 2.4 + x;
        const y = top + (j * 17 + x) % (bottom - top);
        ctx.globalAlpha = .24 * Math.max(0, Math.sin(t));
        ctx.fillRect(x + 14 * Math.sin(t * .67) - 7, y + Math.cos(t), 6 + 6 * Math.cos(t), 1);
      }
    }
    if (top < 300) {
      ctx.strokeStyle = "#93eaff";
      for (const x of [714,943]) {
        for (let j = 0; j < 3; j++) {
          const age = (time * .45 + j / 3 + x * .01) % 1;
          ctx.globalAlpha = .48 * Math.sin(age * Math.PI) * (1-age);
          ctx.beginPath();
          ctx.ellipse(x,249+age*12,4+age*49,2+age*13,0,0,Math.PI);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }
}

function drawCryptScene(time) {
  if (isCryptApproachCombat()) drawOutdoorLanterns(time, cryptEntranceLanterns);
  if (isCryptHubCombat()) drawCryptBlueLights(time, cryptHubLights);
  if (isCryptAltarCombat()) drawCryptBlueLights(time, cryptAltarLights);
  if (isCryptAmbushCombat()) drawGuardRoomTorches(time);
  const lights = spiritLights[state.combatLocation];
  if (isDeadBarracksCombat()) barracksDraft.draw();
  if (isTwinBladesCombat()) {
    twinBlades.drawTombs();
    twinBlades.gate();
  }
  if (currentTunnelRoomIndex()===0) {
    galleryBones.drawNiches();
    boneGallery.drawBones();
    boneGallery.drawRats();
  }
  if (lights) {
    ctx.save();
    ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
    if (lights === spiritLights.tunnelFloodedEcho) drawEchoWater(time);
    drawSpiritLights(time, lights);
    ctx.restore();
  }
  if (isCastleThresholdCombat()) {
    drawCastleThresholdScene(time);
    return;
  }
  if (isCryptBrazierCombat()) {
    cryptGraves.draw(time);
    drawCryptBraziers(time);
  }
  if (isCryptAmbushCombat()) drawCryptAmbushReward(time);
  if (isCryptAltarCombat() && !state.cryptClueFound) {
    drawDroppedLetter(CRYPT_ALTAR_NOTE.x, CRYPT_ALTAR_NOTE.y, time);
    drawQuestMarker(CRYPT_ALTAR_NOTE.x, CRYPT_ALTAR_NOTE.y - 48, time);
  }
  if (isCryptAltarCombat() && state.cryptClueFound) {
    drawCryptAltarPassage(time);
  }
  if (isDeadBarracksCombat()) drawWebTraps(time);
  if (isNecromancerHallCombat()) drawNecromancerHallEffects(time);
  if (isTunnelRoomCombat()) {
    drawSpiritEchoPools(time);
    drawTunnelSpiritGroundEffects(time);
    drawBoundSpiritLinks(time);
  }

  const behindPillars = isCryptAmbushCombat() && keepGuardRoomForeground();
  drawSpawnHoles();
  drawArrows();
  drawSkeletonArrows();
  drawSpiritOrbs(time);
  drawFrostBolts(time);
  if (isCryptBrazierCombat() || isCryptAmbushCombat() || isLowerCatacombCombat() || isTwinBladesCombat() || isTunnelRoomCombat() || isDeadBarracksCombat() || isNecromancerHallCombat()) drawEntities(time);
  else drawPlayer();
  if (behindPillars) drawGuardRoomForeground();
  if (currentTunnelRoomIndex()===0) galleryBones.drawThrown();
  if (isDeadBarracksCombat() || (isTunnelRoomCombat() && player.frostSlowTime > 0)) drawPlayerControlEffects(time);
  if (isCryptApproachCombat()) {
    cryptBats.drawMist();
    if (cryptBats.active()) return cryptBats.draw();
  }
  if (state.combatCinematic === "barracksVictory" || (isTwinBladesCombat() && twinBlades.zoom()<1)) return;
  const interaction = nearestCryptInteraction();
  if (interaction) drawFloatingActionPrompt(interaction);
  if (bogArchers.zoom()<1) return;
  drawCryptHud();
  if (state.combatCinematic) drawCombatCinematic();
}

function drawCastleThresholdScene(time) {
  drawThresholdDoors();
  drawCastleThresholdDaggers(time);

  const showProjection = state.combatCinematic === "castleThreshold"
    && state.combatCinematicIndex >= 2 && !thresholdDoorsSwinging()
    && state.combatCinematicIndex < castleThresholdCinematicSteps.length - 1;
  if (showProjection) drawNecromancerProjection(time);
  drawPlayer();
  const interaction = state.combatCinematic ? null : nearestCryptInteraction();
  if (interaction) drawFloatingActionPrompt(interaction);
  drawCryptHud();
  if (state.combatCinematic) drawCombatCinematic();
}

function drawCastleThresholdDaggers(time) {
  const image = arenaImages.brokenBoneDaggers;
  if (!imageReady(image)) return;
  const x = Math.round(CASTLE_THRESHOLD_DAGGERS.x - camera.x);
  const y = Math.round(CASTLE_THRESHOLD_DAGGERS.y - camera.y);
  const drawW = 72;
  const drawH = drawW * image.naturalHeight / image.naturalWidth;

  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(image, x - drawW / 2, y - drawH / 2, drawW, drawH);
  ctx.restore();
  if (state.castleThresholdStatus === "waiting") {
    drawQuestMarker(CASTLE_THRESHOLD_DAGGERS.x, CASTLE_THRESHOLD_DAGGERS.y - 58, time);
  }
}

function drawNecromancerProjection(time) {
  const image = arenaImages.necromancerProjection;
  if (!imageReady(image)) return;
  const x = Math.round(CASTLE_THRESHOLD_PROJECTION.x - camera.x);
  const y = Math.round(CASTLE_THRESHOLD_PROJECTION.y - camera.y);
  const flicker = 0.76 + Math.sin(time * 13) * 0.08;
  const drawH = 238;
  const drawW = drawH * image.naturalWidth / image.naturalHeight;

  ctx.save();
  ctx.globalAlpha = flicker;
  ctx.shadowColor = "#985cff";
  ctx.shadowBlur = 22;
  ctx.translate(x, y);
  ctx.scale(-1, 1);
  ctx.drawImage(image, -drawW / 2, -drawH + 18, drawW, drawH);
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.fillStyle = "#74e8ff";
  for (let index = 0; index < 4; index += 1) {
    const lineY = y - 190 + ((time * 47 + index * 51) % 180);
    ctx.fillRect(x - drawW * 0.42, lineY, drawW * 0.84, 2);
  }
  ctx.restore();
}

function drawCryptAltarPassage(time) {
  const stairs = locationImages.cryptAltarStairs;
  if (imageReady(stairs)) {
    const p = altarOpeningProgress(time);
    const gap = Math.round(104 * p * p * (3 - 2 * p));
    ctx.save();
    ctx.translate(CRYPT_ALTAR_PASSAGE.x - Math.round(camera.x), 234 - Math.round(camera.y));
    ctx.drawImage(stairs, -104, 0);
    if (p < 1 && imageReady(locationImages.cryptAltar)) {
      // Slide the original masonry behind the stationary sides of the dais.
      ctx.beginPath();
      ctx.moveTo(-64, 2);
      ctx.lineTo(64, 2);
      ctx.lineTo(100, 110);
      ctx.lineTo(-100, 110);
      ctx.closePath();
      ctx.clip();
      for (const side of [-1, 1]) {
        const start = side < 0 ? -104 : 0;
        ctx.drawImage(locationImages.cryptAltar, 836 + start, 234, 104, 110,
          start + side * gap, 0, 104, 110);
        ctx.fillStyle = "#d2bfa4";
        ctx.globalAlpha = .55 * Math.sin(Math.PI * p);
        for (let i = 0; i < 18; i++) {
          const age = (p * 2 + i * .37) % 1;
          ctx.fillRect(side * (gap - age * 22), 100 - (i * 13 % 56) - age * 24, 1.5, 1.5);
        }
        ctx.globalAlpha = 1;
      }
    }
    ctx.restore();
  }
  drawQuestMarker(CRYPT_ALTAR_PASSAGE.x, CRYPT_ALTAR_PASSAGE.y - 58, time);
}

// The same soft falloff lights the recess, the paving and the coals at different scales.
let brazierGlow;
function drawCryptBrazierLight(x, y, time, index, scale) {
  if (!brazierGlow) {
    brazierGlow = document.createElement("canvas");
    brazierGlow.width = brazierGlow.height = 256;
    const light = brazierGlow.getContext("2d");
    const glow = light.createRadialGradient(128, 128, 0, 128, 128, 128);
    glow.addColorStop(0, "rgba(255,184,70,1)");
    glow.addColorStop(.28, "rgba(255,127,31,.68)");
    glow.addColorStop(.62, "rgba(245,88,14,.24)");
    glow.addColorStop(1, "rgba(211,62,6,0)");
    light.fillStyle = glow;
    light.fillRect(0, 0, 256, 256);
  }
  const t = time * (2.6 + index * .27) + index * 2.37;
  const settings = globalThis.gameFeel?.settings;
  const calm = settings?.reduceMotion || settings?.reduceFlash;
  const pulse = calm ? 1 : 1 + .085 * Math.sin(t) + .05 * Math.sin(t * 2.7) + .03 * Math.sin(t * 5.1);
  ctx.save();
  ctx.translate(x, y - 20);
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = .49 * pulse;
  ctx.drawImage(brazierGlow, -187, -203, 374, 346);
  ctx.globalAlpha = .31 * pulse;
  ctx.drawImage(brazierGlow, -183, 5, 366, 201);
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = .68 * pulse;
  ctx.drawImage(brazierGlow, -60, -26, 120, 53);
  ctx.globalAlpha = .36 * pulse;
  ctx.drawImage(brazierGlow, -70, -103 * scale, 140, 125 * scale);
  if (!settings?.reduceMotion) {
    for (let i = 0; i < 12; i++) {
      const age = (time * (.49 + (i % 4) * .09) + i * .618 + index * .31) % 1;
      const dx = Math.sin(i * 17 + index) * 30 + Math.sin(t + i) * age * 14;
      ctx.globalAlpha = (1 - age) * .92;
      ctx.fillStyle = i % 2 ? "#ff952f" : "#ffdb71";
      ctx.fillRect(Math.round(dx), -Math.round(age * (96 + i % 5 * 12) * scale), 2, 3);
    }
  }
  ctx.restore();
}

function drawCryptBraziers(time) {
  for (let index = 0; index < CRYPT_BRAZIERS.length; index += 1) {
    if (!state.cryptBrazierLit[index]) continue;
    const brazier = CRYPT_BRAZIERS[index];
    const offset = CRYPT_BRAZIER_FLAME_OFFSETS[index];
    const x = Math.round(brazier.x - camera.x + offset.x);
    const y = Math.round(brazier.y - camera.y + offset.y);
    // Separate tempos and fractional phases keep the three flames from ticking together.
    const flameTime = time * (7.3 + index * 0.83) + index * 2.37;
    const sequenceIndex = Math.floor(flameTime) % CRYPT_BRAZIER_FLAME_SEQUENCE.length;
    const frameIndex = CRYPT_BRAZIER_FLAME_SEQUENCE[sequenceIndex];
    const flame = arenaImages.cryptBrazierFlame[frameIndex];

    if (flame.complete && flame.naturalWidth > 0) {
      drawCryptBrazierLight(x, y, time, index, cryptBrazierFlameTuneScale / 1.5);
      const drawW = Math.round(62 * cryptBrazierFlameTuneScale);
      const drawH = Math.round(69 * cryptBrazierFlameTuneScale);
      ctx.save();
      ctx.globalAlpha = 0.94;
      ctx.drawImage(flame, x - drawW / 2, y - drawH - 3, drawW, drawH);
      ctx.restore();
    }
  }
}

function drawCryptAmbushReward(time) {
  if (state.cryptRustyKeyCollected) {
    const image = locationImages.cryptChestOpen;
    // The lid moves at 60 frames a second, the key shines at 30, then it is taken.
    const clock = cryptChestTime;
    const frame = clock === null ? 85 : clock < .9 ? Math.floor(clock * 60 + .001)
      : clock < 1.58 ? 54 + Math.min(23, Math.floor((clock - .9) * 35.3)) : 78 + Math.min(6, Math.floor((clock - 1.58) * 60));
    if (imageReady(image)) ctx.drawImage(image, frame % 10 * 160, Math.floor(frame / 10) * 190, 160, 190,
      1230 - Math.round(camera.x), 70 - Math.round(camera.y), 160, 190);
    return;
  }
  if (state.cryptAmbushStatus !== "reward") return;
  const x = Math.round(CRYPT_AMBUSH_CHEST.x - camera.x);
  const y = Math.round(CRYPT_AMBUSH_CHEST.y - camera.y);
  ctx.save();
  ctx.globalAlpha = 0.22 + Math.sin(time * 4) * 0.06;
  drawPixelEllipse(x - 48, y - 18, 96, 36, "#e5bd58");
  ctx.restore();
  drawPixelText("!", x, y - 54, 30, "#ffe38d", "center");
}

function drawSkeletonArrows() {
  for (const arrow of skeletonArrows) {
    const x = Math.round(arrow.x - camera.x);
    const y = Math.round(arrow.y - camera.y);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(arrow.angle);
    if (arrow.bog && imageReady(bogArchers.arrow)) {
      bogArchers.drawArrow(arrow);
      ctx.restore();
      continue;
    }
    ctx.fillStyle = "#6e472c";
    ctx.fillRect(-13, -2, 26, 4);
    ctx.fillStyle = "#d8d0ba";
    ctx.beginPath();
    ctx.moveTo(17, 0);
    ctx.lineTo(9, -5);
    ctx.lineTo(11, 0);
    ctx.lineTo(9, 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function drawSpiritOrbs(time) {
  for (const orb of spiritOrbs) {
    const x = Math.round(orb.x - camera.x);
    const y = Math.round(orb.y - camera.y);
    const pulse = 1 + Math.sin(time * 10 + orb.pulse) * 0.12;
    const angle = Math.atan2(orb.vy, orb.vx);

    if ((orb.delay || 0) > 0) {
      const trail = arenaImages.spectralRuneTrail;
      if (!imageReady(trail)) continue;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.globalAlpha = 0.20 + (1 - clamp(orb.delay / 0.82, 0, 1)) * 0.22;
      ctx.drawImage(trail, 10, -22, 270, 44);
      ctx.restore();
      continue;
    }

    const image = orb.kind === "water" || orb.kind === "echo"
      ? arenaImages.spectralDrownedEcho
      : orb.kind === "bound" || orb.kind === "radial"
        ? arenaImages.spectralBoundSoul
        : arenaImages.spectralBoneLance;
    if (!imageReady(image)) continue;
    const drawW = orb.kind === "bound" || orb.kind === "radial" ? 78 : 88;
    const drawH = drawW * image.naturalHeight / image.naturalWidth;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(pulse, pulse);
    ctx.globalAlpha = 0.94;
    ctx.drawImage(image, -drawW * 0.58, -drawH / 2, drawW, drawH);
    ctx.restore();
  }
}

function drawSpiritEchoPools(time) {
  const image = arenaImages.spectralEchoPool;
  if (!imageReady(image)) return;
  for (const pool of spiritEchoPools) {
    const x = Math.round(pool.x - camera.x);
    const y = Math.round(pool.y - camera.y);
    const fade = clamp(pool.time / 0.55, 0, 1);
    const pulse = 1 + Math.sin(time * 6 + pool.pulse) * 0.035;
    const drawW = TUNNEL_ECHO_POOL_RADIUS * 2.25 * pulse;
    const drawH = drawW * image.naturalHeight / image.naturalWidth;
    ctx.save();
    ctx.globalAlpha = 0.68 * fade;
    ctx.drawImage(image, x - drawW / 2, y - drawH / 2, drawW, drawH);
    ctx.restore();
  }
}

function drawTunnelSpiritGroundEffects(time) {
  const trail = arenaImages.spectralRuneTrail;
  const pool = arenaImages.spectralEchoPool;
  for (const spirit of zombies) {
    if (spirit.kind !== "spirit" || spirit.state === "dying" || spirit.stateTime < 0) continue;
    if (spirit.state === "spiritLungeWindup" && imageReady(trail)) {
      const progress = 1 - clamp(spirit.actionTime / TUNNEL_SPIRIT_LUNGE_WINDUP, 0, 1);
      const x = Math.round(spirit.x - camera.x);
      const y = Math.round(spirit.y - camera.y);
      const angle = Math.atan2(spirit.actionDirY || 0, spirit.actionDirX || 1);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.globalAlpha = 0.34 + progress * 0.38 + Math.sin(time * 13) * 0.04;
      if (spirit.roomIndex === 2) ctx.filter = "hue-rotate(42deg) saturate(1.25)";
      ctx.drawImage(trail, 16, -28, 238, 56);
      ctx.restore();
    }

    if (spirit.state === "spiritDiveTelegraph" && imageReady(pool)) {
      const progress = 1 - clamp(spirit.actionTime / TUNNEL_SPIRIT_DIVE_WINDUP, 0, 1);
      const x = Math.round(spirit.actionTargetX - camera.x);
      const y = Math.round(spirit.actionTargetY - camera.y);
      const scale = 1 - progress * 0.36;
      const drawW = TUNNEL_SPIRIT_DIVE_RADIUS * 2.35 * scale;
      const drawH = drawW * pool.naturalHeight / pool.naturalWidth;
      ctx.save();
      ctx.globalAlpha = 0.46 + progress * 0.36 + Math.sin(time * 10) * 0.05;
      ctx.drawImage(pool, x - drawW / 2, y - drawH / 2, drawW, drawH);
      ctx.restore();
    }
  }
}

function drawBoundSpiritLinks(time) {
  if (currentTunnelRoomIndex() !== 2) return;
  const trail = arenaImages.spectralRuneTrail;
  if (!imageReady(trail)) return;
  const activeSpirits = zombies.filter((enemy) => enemy.kind === "spirit" && enemy.state !== "dying" && enemy.stateTime >= 0);
  for (const spirit of activeSpirits) {
    if (spirit.linkedPartnerId === null || spirit.id > spirit.linkedPartnerId) continue;
    const partner = activeSpirits.find((enemy) => enemy.id === spirit.linkedPartnerId);
    if (!partner) continue;
    const x1 = Math.round(spirit.x - camera.x);
    const y1 = Math.round(spirit.y - camera.y - 52);
    const x2 = Math.round(partner.x - camera.x);
    const y2 = Math.round(partner.y - camera.y - 52);
    const dx = x2 - x1;
    const dy = y2 - y1;
    const length = Math.hypot(dx, dy);
    ctx.save();
    ctx.translate(x1, y1);
    ctx.rotate(Math.atan2(dy, dx));
    ctx.globalAlpha = 0.38 + Math.sin(time * 5 + spirit.id) * 0.08;
    ctx.filter = "hue-rotate(44deg) saturate(1.35)";
    ctx.drawImage(trail, 0, -14, length, 28);
    ctx.restore();
  }
}

function drawFrostBolts(time) {
  const image = arenaImages.arcaneFrostBolt;
  if (!imageReady(image)) return;
  for (const bolt of frostBolts) {
    const x = Math.round(bolt.x - camera.x);
    const y = Math.round(bolt.y - camera.y);
    const angle = Math.atan2(bolt.vy, bolt.vx);
    const pulse = 1 + Math.sin(time * 14 + bolt.pulse) * 0.12;
    const drawW = 92;
    const drawH = drawW * image.naturalHeight / image.naturalWidth;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(pulse, pulse);
    ctx.globalAlpha = 0.94;
    ctx.drawImage(image, -drawW * 0.58, -drawH / 2, drawW, drawH);
    ctx.restore();
  }
}

function drawWebTraps(time) {
  const image = arenaImages.arcaneWebTrap;
  if (!imageReady(image)) return;
  for (const trap of webTraps) {
    const x = Math.round(trap.x - camera.x);
    const y = Math.round(trap.y - camera.y);
    const armed = trap.armTime <= 0;
    const pulse = (armed ? 0.92 : 0.64) + Math.sin(time * 5 + trap.pulse) * 0.05;
    const drawW = WEB_TRAP_RADIUS * 3.0;
    const drawH = drawW * image.naturalHeight / image.naturalWidth;
    ctx.save();
    ctx.globalAlpha = pulse;
    ctx.filter = armed
      ? "brightness(1.26) saturate(1.28)"
      : "brightness(0.96) saturate(1.04)";
    ctx.drawImage(image, x - drawW / 2, y - drawH / 2, drawW, drawH);
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = armed ? 0.52 : 0.34;
    ctx.drawImage(image, x - drawW / 2, y - drawH / 2, drawW, drawH);
    ctx.restore();
  }
}

function drawPlayerControlEffects(time) {
  const x = Math.round(player.x - camera.x);
  const y = Math.round(player.y - camera.y);
  if (currentTunnelRoomIndex()===1 && player.frostSlowTime>0) bogArchers.drawSlow(x,y,time);
  const web = arenaImages.mirielWebRoot;
  if (player.webRootTime > 0 && imageReady(web)) {
    const sourceY = Math.floor(web.naturalHeight / 2);
    const sourceH = web.naturalHeight - sourceY;
    const drawH = 66;
    const drawW = 132 * web.naturalWidth / web.naturalHeight;
    ctx.save();
    ctx.globalAlpha = 0.84 + Math.sin(time * 7) * 0.06;
    ctx.drawImage(
      web,
      0,
      sourceY,
      web.naturalWidth,
      sourceH,
      x - drawW / 2,
      y - drawH + 10,
      drawW,
      drawH
    );
    ctx.restore();
  }
}

function drawCryptHud() {
  if (isNecromancerHallCombat()) {
    if (developerScene === "cryptLotanariTune") drawLotanariCageTuneHud();
    else if (!state.combatCinematic) drawNecromancerBossHud();
    return;
  }
  drawHearts();
  drawPixelText(currentCryptLocationName(), 24, 78, 20, "#ffe38d", "left");
  drawPixelText(`${t("objective")}: ${currentCryptObjectiveText()}`, 24, 106, 16, "#f8e8bf", "left");
  if (isCryptBrazierCombat()) drawSkillBar(VIEW_H - 65);
  else if (isCryptAmbushCombat() || isLowerCatacombCombat() || isTwinBladesCombat() || isTunnelRoomCombat() || isDeadBarracksCombat()) drawSkillBar();
  if (isDeadBarracksCombat()) drawDeadBarracksBossHud();
  else if (isTunnelRoomCombat()) drawBossHud();

  const interaction = nearestCryptInteraction();
  if (interaction) {
    const x = isCryptBrazierCombat() ? VIEW_W - 464 : 418;
    const y = isCryptBrazierCombat() ? 22 : 632;
    drawGlassPanel(x, y, 444, 48, 0.62);
    drawPixelText("F", x + 34, y + 31, 21, "#ffe38d", "center");
    drawWrappedText(interaction.label, x + 64, y + 15, 350, 18, 16, "#f8e8bf");
  } else {
    drawControlsHintPill(currentGameControlsHint(), "left");
  }
  if (state.levelMessageTime > 0) drawLevelMessage();
  if (brazierThoughtTime > 0 && isCryptBrazierCombat()) {
    drawHudNotice(t("cryptBrazierFirstThought"), brazierThoughtTime, VIEW_H - 151, 850, VIEW_W / 2, "#fff0d3");
  }
  if (developerScene?.startsWith("cryptBarracksTest")) drawDeadBarracksDebugHud();
  if (developerScene === "cryptAmbush") drawCryptFormationDebugHud();
  if (developerScene?.startsWith("cryptTunnelDuel")) drawGuardianHitboxDebugHud();
  if (developerScene === "cryptBrazierTune") drawCryptBrazierFlameTuneHud();
}

function drawCryptBrazierFlameTuneHud() {
  const x = 752;
  const y = 500;
  const names = ["LEFT", "CENTER", "RIGHT"];
  drawGlassPanel(x, y, 506, 190, 0.78);
  drawPixelText("BRAZIER FIRE CALIBRATION", x + 20, y + 28, 16, "#ffe38d", "left");
  drawPixelText("1/2/3 select | arrows move | Shift = 5 px | +/- size", x + 20, y + 54, 12, "#f8e8bf", "left");
  for (let index = 0; index < CRYPT_BRAZIER_FLAME_OFFSETS.length; index += 1) {
    const offset = CRYPT_BRAZIER_FLAME_OFFSETS[index];
    const marker = index === cryptBrazierFlameTuneSelected ? ">" : " ";
    drawPixelText(
      `${marker} ${index + 1} ${names[index]}   x ${offset.x}   y ${offset.y}`,
      x + 24,
      y + 84 + index * 25,
      14,
      index === cryptBrazierFlameTuneSelected ? "#9dff8b" : "#f8e8bf",
      "left"
    );
  }
  drawPixelText(`SIZE ${Math.round(cryptBrazierFlameTuneScale * 100)}%`, x + 318, y + 159, 15, "#ffd36b", "left");
}

function handleCryptBrazierFlameTuneKey(event) {
  if (developerScene !== "cryptBrazierTune") return false;
  if (/^(Digit|Numpad)[123]$/.test(event.code)) {
    cryptBrazierFlameTuneSelected = Number(event.code.slice(-1)) - 1;
    event.preventDefault();
    return true;
  }

  const offset = CRYPT_BRAZIER_FLAME_OFFSETS[cryptBrazierFlameTuneSelected];
  const step = event.shiftKey ? 5 : 1;
  if (event.code === "ArrowLeft") offset.x -= step;
  else if (event.code === "ArrowRight") offset.x += step;
  else if (event.code === "ArrowUp") offset.y -= step;
  else if (event.code === "ArrowDown") offset.y += step;
  else if (event.code === "Equal" || event.code === "NumpadAdd") {
    cryptBrazierFlameTuneScale = Math.min(1.5, cryptBrazierFlameTuneScale + 0.02);
  } else if (event.code === "Minus" || event.code === "NumpadSubtract") {
    cryptBrazierFlameTuneScale = Math.max(0.6, cryptBrazierFlameTuneScale - 0.02);
  } else {
    return false;
  }
  event.preventDefault();
  return true;
}

function drawLotanariCageTuneHud() {
  const x = 24;
  const y = 430;
  const names = ["LOTANARI", "CAGE"];
  drawGlassPanel(x, y, 590, 190, 0.82);
  drawPixelText("LOTANARI / CAGE CALIBRATION", x + 20, y + 28, 16, "#ffe38d", "left");
  drawPixelText("1/2 select | arrows move | Shift = 5 px | +/- size | R reset", x + 20, y + 54, 12, "#f8e8bf", "left");
  for (let index = 0; index < LOTANARI_CAGE_TUNE_OBJECTS.length; index += 1) {
    const layout = LOTANARI_CAGE_TUNE_OBJECTS[index];
    const marker = index === lotanariCageTuneSelected ? ">" : " ";
    drawPixelText(
      `${marker} ${index + 1} ${names[index]}   x ${layout.x}   y ${layout.y}   size ${Math.round(layout.scale * 100)}%`,
      x + 24,
      y + 88 + index * 31,
      14,
      index === lotanariCageTuneSelected ? "#9dff8b" : "#f8e8bf",
      "left"
    );
  }
  drawPixelText("Send me a screenshot with these final values.", x + 24, y + 166, 13, "#ffd36b", "left");
}

function handleLotanariCageTuneKey(event) {
  if (developerScene !== "cryptLotanariTune") return false;
  if (/^(Digit|Numpad)[12]$/.test(event.code)) {
    lotanariCageTuneSelected = Number(event.code.slice(-1)) - 1;
    event.preventDefault();
    return true;
  }

  const layout = LOTANARI_CAGE_TUNE_OBJECTS[lotanariCageTuneSelected];
  const moveStep = event.shiftKey ? 5 : 1;
  const scaleStep = event.shiftKey ? 0.10 : 0.02;
  if (event.code === "ArrowLeft") layout.x -= moveStep;
  else if (event.code === "ArrowRight") layout.x += moveStep;
  else if (event.code === "ArrowUp") layout.y -= moveStep;
  else if (event.code === "ArrowDown") layout.y += moveStep;
  else if (event.code === "Equal" || event.code === "NumpadAdd") {
    layout.scale = Math.min(2, layout.scale + scaleStep);
  } else if (event.code === "Minus" || event.code === "NumpadSubtract") {
    layout.scale = Math.max(0.4, layout.scale - scaleStep);
  } else if (event.code === "KeyR") {
    const defaults = lotanariCageTuneSelected === 0
      ? LOTANARI_CAPTIVE_DEFAULT_LAYOUT
      : LOTANARI_PRISON_DEFAULT_LAYOUT;
    layout.x = defaults.x;
    layout.y = defaults.y;
    layout.scale = defaults.scale;
  } else {
    return false;
  }
  event.preventDefault();
  return true;
}

function drawGuardianHitboxDebugHud() {
  const guardian = activeSpectralGuardian();
  if (!guardian) return;
  drawPixelText(
    `DEV mat ${guardian.materialized ? "yes" : "no"}:${(guardian.materializedTime || 0).toFixed(1)} | contacts ${guardian.debugArrowContacts || 0} | damage ${guardian.debugDamageHits || 0} | last ${guardian.debugLastArrowType || "-"}/${guardian.debugLastDamage || 0}`,
    VIEW_W - 18,
    132,
    13,
    "#b9f5ff",
    "right"
  );
}

function drawCryptFormationDebugHud() {
  const shields = zombies.filter((enemy) => enemy.kind === "skeletonShield" && enemy.state !== "dying");
  const archers = zombies.filter((enemy) => enemy.kind === "skeletonArcher" && enemy.state !== "dying");
  const shieldText = shields.map((shield) => `${shield.state}:${(shield.stunTime || 0).toFixed(1)}`).join(" | ");
  drawPixelText(
    `DEV archers ${archers.length} | shields ${shieldText}`,
    VIEW_W - 18,
    132,
    13,
    "#b9f5ff",
    "right"
  );
}

function drawDeadBarracksDebugHud() {
  const knight = deadBarracksEnemy("deathKnight");
  const knightState = knight
    ? `${knight.state} ${Math.max(0, knight.actionTime || knight.chargeTime || 0).toFixed(2)}`
    : "none";
  drawPixelText(
    `DEV HP ${player.hp.toFixed(1)} | root ${player.webRootTime.toFixed(1)} | slow ${player.frostSlowTime.toFixed(1)} | DK ${knightState}`,
    VIEW_W - 18,
    126,
    13,
    "#b9f5ff",
    "right"
  );
}

function cryptLocationName(location) {
  const current = state.combatLocation;
  state.combatLocation = location;
  const name = currentCryptLocationName();
  state.combatLocation = current;
  return name;
}

function currentCryptLocationName() {
  if (isCryptApproachCombat()) return t("cryptApproach");
  if (isCryptHubCombat()) return t("cryptHub");
  if (isCryptBrazierCombat()) return t("cryptBrazierRoom");
  if (isCryptAmbushCombat()) return t("cryptAmbushRoom");
  if (isLowerCatacombCombat()) return t("lowerCatacomb");
  if (isTwinBladesCombat()) return t("twinBlades");
  if (state.combatLocation === COMBAT_LOCATION_TUNNEL_BONE_GALLERY) return t("tunnelBoneGallery");
  if (state.combatLocation === COMBAT_LOCATION_TUNNEL_FLOODED_ECHO) return t("tunnelFloodedEcho");
  if (state.combatLocation === COMBAT_LOCATION_TUNNEL_BOUND_SOULS) return t("tunnelBoundSouls");
  if (isCastleThresholdCombat()) return t("castleThresholdHall");
  if (isDeadBarracksCombat()) return t("deadBarracks");
  if (isNecromancerHallCombat()) return t("necromancerHall");
  return t("cryptAltarRoom");
}

function currentCryptObjectiveText() {
  if (isCryptApproachCombat()) return t("cryptObjectiveEnter");
  if (isCryptHubCombat()) {
    if (state.cryptRustyKeyCollected) return t("cryptObjectiveOpenCenter");
    if (state.cryptAmbushStatus === "locked") return t("cryptObjectiveExploreBranches");
    return t("cryptObjectiveRightRoom");
  }
  if (isCryptBrazierCombat()) {
    return state.cryptAmbushStatus === "locked"
      ? t("cryptObjectiveBraziers")
      : t("cryptObjectiveReturnHub");
  }
  if (isCryptAmbushCombat()) {
    if (state.cryptAmbushStatus === "reward") return t("cryptObjectiveTakeKey");
    if (state.cryptAmbushStatus === "cleared") return t("cryptObjectiveReturnHub");
    if (!activeAmbushArcher()) return t("cryptObjectiveFlankShields");
    return t("cryptObjectiveDefeatSkeletons");
  }
  if (isTwinBladesCombat()) {
    if(state.twinBladesCleared) return t("twinBladesOpen");
    return t(zombies.some(z=>z.exposed>0 && z.hp>0) ? "twinBladesStrike" : "twinBladesReveal");
  }
  if (isLowerCatacombCombat()) {
    return state.lowerCatacombCleared
      ? t("lowerCatacombObjectiveClear")
      : t("lowerCatacombObjectiveSpirits");
  }
  if (isTunnelRoomCombat()) {
    const roomIndex = currentTunnelRoomIndex();
    if (state.tunnelRoomsCleared[roomIndex]) return t("tunnelObjectivePassage");
    if (roomIndex===0) return t(activeOrdinarySpiritCount()>0 ? "galleryObjectiveSpirits" : "galleryObjectiveBones");
    if (roomIndex===1) return t(zombies.some(bogArchers.exposed) ? "bogFinish" : "bogStrip");
    if (activeOrdinarySpiritCount() > 0) return t("tunnelObjectiveSpirits");
    return t("tunnelObjectiveGuardian");
  }
  if (isCastleThresholdCombat()) {
    return state.castleThresholdStatus === "complete"
      ? t("castleThresholdObjectiveStairs")
      : t("castleThresholdObjectiveDaggers");
  }
  if (isDeadBarracksCombat()) {
    return state.deadBarracksStatus === "cleared"
      ? t("deadBarracksObjectiveClear")
      : t("deadBarracksObjective");
  }
  if (isNecromancerHallCombat()) {
    if (state.necromancerPhase === 1) return t("necromancerObjectiveAnchors");
    if (state.necromancerPhase === 3 && !zombies.find((zombie) => zombie.kind === "mainNecromancer")?.materialized) {
      return t("necromancerObjectiveVeil");
    }
    return t("necromancerObjectiveDefeat");
  }
  return state.cryptClueFound ? t("cryptObjectiveDescend") : t("cryptObjectiveInspectAltar");
}

function drawFinalHealth(x, width, name, hp, max, fill, shine, pulse = 0) {
  drawPixelText(name, x, 30, 17, "#fff1ce", "left");
  drawPixelText(Math.max(0, Math.ceil(hp)) + " / " + max, x + width, 30, 16, "#fff1ce", "right");
  const filled = Math.round(width * clamp(hp / max, 0, 1));
  block(x - 2, 37, width + 4, 12, "#120f18");
  block(x, 39, width, 8, "#433344");
  block(x, 39, filled, 8, fill);
  block(x, 39, filled, 2, shine);
  if (pulse) {
    ctx.save();
    ctx.globalAlpha = pulse;
    block(x, 39, filled, 8, "#ff3546");
    ctx.restore();
  }
}

function drawNecromancerBossHud() {
  const boss = zombies.find(z => z.kind === "mainNecromancer" && z.state !== "dying");
  const shade = ctx.createLinearGradient(0, 0, 0, 76);
  shade.addColorStop(0, "#03030aef");
  shade.addColorStop(1, "#03030a00");
  block(0, 0, VIEW_W, 76, shade);
  drawHearts();
  drawSkillBar(VIEW_H - 68);
  if (!boss) return;

  const phase = state.necromancerPhase;
  const drain = boss.state === "lifeDrain" && boss.actionTime > 0;
  const burst = boss.state === "soulBurst";
  const counter = boss.stunTime > 0 || boss.openTime > 0;
  // Make room for Lotanari as the camera follows Miriel to the south wall.
  const clearance = clamp((camera.y - 148) / 51, 0, 1);
  const inset = clearance * clearance * (3 - 2 * clearance);
  const captiveX = LOTANARI_CAPTIVE_LAYOUT.x - camera.x;
  const shift = Math.max(0, captiveX + 66 - 447) * inset;
  const x = Math.round(447 + shift);
  const width = Math.min(386, 1020 - x);
  drawFinalHealth(x, width, ["", "I", "II", "III"][phase] + "   " + t("necromancerName"),
    boss.hp, boss.maxHp, "#9250d7", "#e0b5ff");
  if (!state.lotanariFreed) {
    drawFinalHealth(VIEW_W - 230, 205, t("lotanariName"), state.lotanariHp, LOTANARI_MAX_HP,
      "#58a76a", "#caffad", drain ? .61 + .35 * Math.sin(boss.actionTime * 8) : 0);
  }

  const wave = necromancerDeathWaves.find(w => w.warningTime > 0);
  const color = drain || state.lotanariDefeated ? "#ffada1" : burst || wave ? "#ffdc87"
    : counter ? "#baffb2" : "#e6d0ff";
  if (!state.lotanariDefeated && (counter || boss.actionTime > 0)) {
    const remaining = counter ? Math.max(boss.stunTime, boss.openTime || 0) : boss.actionTime;
    const duration = counter ? (boss.stunTime > 0
      ? (boss.materialized ? NECROMANCER_VEIL_STUN_TIME : NECROMANCER_LIFE_DRAIN_INTERRUPT_STUN)
      : NECROMANCER_PHASE_TWO_OPEN_TIME) : boss.actionTime + boss.stateTime;
    block(x, 51, width, 3, "#1b1422");
    block(x, 51, width * clamp(remaining / duration, 0, 1), 3, color);
  }

  // One line for the most urgent event. Never stack it with a phase banner.
  const urgent = state.lotanariDefeated ? "lotanariFallen" : drain ? "necromancerDrainWarning"
    : burst ? "necromancerBurstWarning" : wave ? "necromancerWaveWarning" : null;
  const message = urgent ? t(urgent) : state.levelMessageTime > 0 ? state.levelMessage
    : counter ? t("necromancerCounter") : "";
  if (message && !state.paused) {
    ctx.save();
    if (!urgent) ctx.globalAlpha = clamp((state.levelMessageTime > 0 ? state.levelMessageTime
      : Math.max(boss.stunTime, boss.openTime || 0)) / .45, 0, 1);
    drawPixelText(message, drain ? VIEW_W - 25 : x + width / 2, 77, 16, color, drain ? "right" : "center");
    ctx.restore();
  }
}

function drawDaskwoodVillageHotspots(time) {
  const nearest = nearestDaskwoodVillageInteraction();
  drawExitArrow(DASKWOOD_VILLAGE_EXIT, nearest?.kind === "exit");
  for (const entry of DASKWOOD_VILLAGE_ENTRIES) {
    drawExitArrow(entry, nearest?.entry === entry);
  }

  if (nearest && !villageV2) drawFloatingActionPrompt(nearest);
}

function drawDaskwoodVillageEntities(time) {
  if (villageV2) {
    drawPlayer();
    const left = Math.round(camera.x), top = Math.round(camera.y);
    const image = locationImages.daskwoodVillage;
    if (!imageReady(image)) return;
    const { scale, width, height, layers } = villageV2;
    for (const {path,base} of layers) {
      if (player.x < base[0][0]*scale-32 || player.x > base.at(-1)[0]*scale+32) continue;
      if (player.y >= evalOverlayDepthLine(base, player.x/scale)*scale) continue;
      ctx.save();
      ctx.translate(-left,-top);
      ctx.clip(path);
      ctx.drawImage(image,0,0,width,height);
      drawBarnFront(image, 0, 0);
      ctx.translate(left,top);
      ctx.globalAlpha = .34;
      drawPlayer(true);
      ctx.restore();
    }
    return;
  }
  const entities = [
    { type: "player", y: player.y },
    ...DASKWOOD_VILLAGE_OVERLAYS.map((overlay) => ({ type: "overlay", y: overlay.depthY, overlay })),
  ].sort((a, b) => a.y - b.y);

  let playerDrawn = false;
  let drewOverlayAfterPlayer = false;
  for (const entity of entities) {
    if (entity.type === "overlay") {
      drawDaskwoodVillageOverlay(entity.overlay);
      if (playerDrawn) drewOverlayAfterPlayer = true;
    } else {
      drawPlayer();
      playerDrawn = true;
    }
  }

  if (drewOverlayAfterPlayer) {
    ctx.save();
    ctx.globalAlpha = 0.36;
    drawPlayer(true);
    ctx.restore();
  }
}

function drawDaskwoodVillageOverlay(overlay) {
  const image = homeImages[overlay.imageKey];
  if (!image?.complete || image.naturalWidth <= 0) return;

  if (!Number.isFinite(overlay.occluderBottomY)) {
    drawHomeOverlay(overlay);
    return;
  }

  const sourceTop = Math.max(0, Math.floor(overlay.occluderTopY || 0));
  const sourceBottom = clamp(Math.ceil(overlay.occluderBottomY), sourceTop, HOME_MAP_H);
  const drawHeight = sourceBottom - sourceTop;
  if (drawHeight <= 0) return;

  const imageTop = Math.round((sourceTop / HOME_MAP_H) * image.naturalHeight);
  const imageHeight = Math.round((drawHeight / HOME_MAP_H) * image.naturalHeight);
  ctx.drawImage(
    image,
    0,
    imageTop,
    image.naturalWidth,
    imageHeight,
    -Math.round(camera.x),
    sourceTop - Math.round(camera.y),
    HOME_MAP_W,
    drawHeight
  );
}

function drawDaskwoodVillageHud() {
  drawHearts();
  drawPixelText(t("villageDaskwood"), 24, 78, 20, "#ffe38d", "left");
  drawPixelText(`${t("objective")}: ${currentDaskwoodVillageObjectiveText()}`, 24, 106, 16, "#f8e8bf", "left");

  const interaction = nearestDaskwoodVillageInteraction();
  if (interaction) {
    const x = 418;
    const y = 632;
    drawGlassPanel(x, y, 444, 48, 0.62);
    drawPixelText("F", x + 34, y + 31, 21, "#ffe38d", "center");
    drawWrappedText(interaction.label, x + 64, y + 15, 350, 18, 16, "#f8e8bf");
  } else {
    drawControlsHintPill(currentExploreControlsHint());
  }

  if (state.levelMessageTime > 0) drawLevelMessage();
}

function currentDaskwoodVillageObjectiveText() {
  if (state.magicFlaskQuestStatus === "returnToPeasant") return t("homeMagicFlaskReturnPeasant");
  if (state.magicFlaskQuestStatus === "complete") return t("homeMagicFlaskReturnClearing");
  if (state.flaskHealSkillUnlocked) return t("homeMagicFlaskReadyCouncil");
  if (state.magicFlaskBottleCollected) return t("homeMagicFlaskReturnGranny");
  if (state.magicFlaskGrannyAsked) return t("homeMagicFlaskFindBottle");
  return t(knowsZombieGranny() ? "homeMagicFlaskTalkGranny" : "villageObjectiveExplore");
}

function drawDaskwoodBarnHotspots(time) {
  drawDaskwoodBarnFlaskCap(time);

  const nearest = nearestDaskwoodBarnInteraction();
  if (barnExitAvailable()) drawExitArrow(DASKWOOD_BARN_EXIT, nearest?.kind === "exit");

  if (nearest) drawFloatingActionPrompt(nearest);
}

function drawDaskwoodBarnFlaskCap(time) {
  if (state.magicFlaskBottleCollected || state.barnEncounterStatus !== "calm") return;

  const image = homeImages.magicFlaskBottle;
  const x = Math.round(DASKWOOD_BARN_FLASK_CAP.x - camera.x);
  const y = Math.round(DASKWOOD_BARN_FLASK_CAP.y - camera.y);
  const pulse = 1 + Math.sin(time * 4.2) * 0.05;

  ctx.save();
  if (image?.complete && image.naturalWidth > 0) {
    const width = image.width * 0.72 * pulse;
    const height = image.height * 0.72 * pulse;
    ctx.drawImage(image, x - width / 2, y - height + 16, width, height);
  } else {
    block(x - 12, y - 24, 24, 18, "#9fd8ff");
  }
  ctx.restore();
}

function drawDaskwoodBarnEntities(time) {
  const doorClosed = daskwoodBarnDoorClosed();
  const frontOverlays = DASKWOOD_BARN_OVERLAYS.filter((overlay) => overlay.alwaysOnTop && !doorClosed);
  const entities = [
    ...zombies
      .filter((zombie) => daskwoodBarnZombieVisible(zombie))
      .map((zombie) => ({ type: "zombie", y: zombie.y, data: zombie })),
    { type: "player", y: player.y },
    ...daskwoodBarnMice.mice.map((mouse) => ({ type: "ambientMouse", y: mouse.y, mouse })),
    ...DASKWOOD_BARN_OVERLAYS
      .filter((overlay) => !overlay.alwaysOnTop)
      .map((overlay) => ({ type: "overlay", y: overlay.depthY, overlay })),
  ].sort((a, b) => a.y - b.y);

  for (const entity of entities) {
    if (entity.type === "zombie") drawZombie(entity.data, time);
    else if (entity.type === "ambientMouse") drawAmbientMouse(ctx, homeImages.ambientMouse, entity.mouse, camera);
    else if (entity.type === "overlay") drawHomeOverlay(entity.overlay);
    else drawPlayer();
  }

  if (doorClosed) {
    drawDaskwoodBarnClosedDoor();
  } else {
    for (const overlay of frontOverlays) drawHomeOverlay(overlay);
  }
  drawMobHealth();
}

function daskwoodBarnZombieVisible(zombie) {
  if (state.barnEncounterStatus !== "cinematic") return true;
  if (!Number.isFinite(zombie.cinematicFormationIndex)) return true;
  return zombie.cinematicFormationIndex < state.barnCinematicBuildCount;
}

function drawDaskwoodBarnClosedDoor() {
  const image = homeImages.daskwoodBarnDoorClosed;
  if (!image?.complete || image.naturalWidth <= 0) return;

  ctx.drawImage(image, -Math.round(camera.x), -Math.round(camera.y), HOME_MAP_W, HOME_MAP_H);

  if (state.barnDoorHitFlash > 0) {
    const alpha = clamp(state.barnDoorHitFlash / 0.18, 0, 1);
    const x = Math.round(DASKWOOD_BARN_DOOR_TARGET.x - camera.x);
    const y = Math.round(DASKWOOD_BARN_DOOR_TARGET.y - camera.y);
    ctx.save();
    ctx.globalAlpha = alpha * 0.52;
    drawPixelEllipse(x - 34, y - 12, 68, 24, "#ffe39a");
    ctx.globalAlpha = alpha * 0.86;
    ctx.strokeStyle = "#fff2b0";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 22, y - 5);
    ctx.lineTo(x - 7, y - 17);
    ctx.moveTo(x - 7, y + 4);
    ctx.lineTo(x + 15, y - 10);
    ctx.moveTo(x + 4, y + 10);
    ctx.lineTo(x + 26, y + 1);
    ctx.stroke();
    ctx.restore();
  }
}

function drawDaskwoodBarnHud() {
  drawHearts();
  if (state.barnEncounterStatus === "fight" || state.barnEncounterStatus === "cleared") drawKillCounter();
  drawPixelText(t("barnDaskwood"), 24, 78, 20, "#ffe38d", "left");
  drawPixelText(`${t("objective")}: ${currentDaskwoodBarnObjectiveText()}`, 24, 106, 16, "#f8e8bf", "left");
  if (state.barnEncounterStatus === "fight") {
    drawDaskwoodBarnDoorHud();
    drawSkillBar();
  }

  const interaction = nearestDaskwoodBarnInteraction();
  if (interaction) {
    const x = 418;
    const y = 632;
    drawGlassPanel(x, y, 444, 48, 0.62);
    drawPixelText("F", x + 34, y + 31, 21, "#ffe38d", "center");
    drawWrappedText(interaction.label, x + 64, y + 15, 350, 18, 16, "#f8e8bf");
  } else {
    drawControlsHintPill(currentGameControlsHint(), "left");
  }

  if (state.levelMessageTime > 0) drawLevelMessage();
}

function currentDaskwoodBarnObjectiveText() {
  if (state.barnEncounterStatus === "fight") {
    return `${t("barnObjectiveBreakDoor")}: ${DASKWOOD_BARN_DOOR_TARGET.maxHp - state.barnDoorHp}/${DASKWOOD_BARN_DOOR_TARGET.maxHp}`;
  }
  if (state.barnEncounterStatus === "cleared") return t("barnObjectiveExit");
  return t("barnObjectiveFindCap");
}

function drawDaskwoodBarnDoorHud() {
  const w = 260;
  const h = 16;
  const x = Math.round((VIEW_W - w) / 2);
  const y = 24;
  const ratio = clamp(state.barnDoorHp / DASKWOOD_BARN_DOOR_TARGET.maxHp, 0, 1);
  block(x - 4, y - 4, w + 8, h + 28, "rgba(5, 10, 8, 0.62)");
  block(x, y + 22, w, h, "#1b100d");
  block(x + 3, y + 25, Math.round((w - 6) * ratio), h - 6, "#8a4b2c");
  block(x + 3, y + 25, Math.round((w - 6) * ratio * 0.45), 4, "#d8a25a");
  drawPixelText(`${t("barnDoorHp")}: ${Math.max(0, state.barnDoorHp)}/${DASKWOOD_BARN_DOOR_TARGET.maxHp}`, VIEW_W / 2, y + 14, 16, "#fff0b8", "center");
}

function drawDaskwoodTownHallHotspot() {
  const interaction = nearestDaskwoodTownHallInteraction();
  if (!interaction) return;

  if (interaction.kind === "exit") {
    drawExitArrow(DASKWOOD_TOWN_HALL_EXIT, true);
  }
  drawFloatingActionPrompt(interaction);
}

function drawDaskwoodTownHallEntities(time) {
  const entities = [
    ...headmanCrystals.map((crystal) => ({ type: "headmanCrystal", y: crystal.y, data: crystal })),
    ...zombies.map((zombie) => ({ type: "zombie", y: zombie.y, data: zombie })),
    ...(state.headmanNoteDropped && !state.headmanNoteRead
      ? [{ type: "headmanNote", y: state.headmanNoteY + 8 }]
      : []),
    { type: "player", y: player.y },
    ...DASKWOOD_TOWN_HALL_OVERLAYS.map((overlay) => ({ type: "overlay", y: overlay.depthY, overlay })),
  ].sort((a, b) => a.y - b.y);

  for (const entity of entities) {
    if (entity.type === "headmanCrystal") drawHeadmanCrystal(entity.data, time);
    else if (entity.type === "zombie") {
      if (entity.data.kind === "headmanBoss" && headmanShieldActive()) {
        drawHeadmanShieldField(entity.data, time);
      }
      drawZombie(entity.data, time);
    }
    else if (entity.type === "headmanNote") {
      drawDroppedLetter(state.headmanNoteX, state.headmanNoteY, time);
      drawQuestMarker(state.headmanNoteX, state.headmanNoteY - 48, time);
    }
    else if (entity.type === "overlay") drawHomeOverlay(entity.overlay);
    else drawPlayer();
  }
  drawMobHealth();
}

function spawnNecromancerAnchors() {
  necromancerAnchors.push(
    { type: "bone", x: 390, y: 446, hp: NECROMANCER_ANCHOR_HP, broken: false, hitFlash: 0, pulse: 0 },
    { type: "blood", x: 1322, y: 446, hp: NECROMANCER_ANCHOR_HP, broken: false, hitFlash: 0, pulse: 0 },
    { type: "ghost", x: 856, y: 746, hp: NECROMANCER_ANCHOR_HP, broken: false, hitFlash: 0, pulse: 0 },
  );
}

function drawNecromancerHallEffects(time) {
  for (const anchor of necromancerAnchors) {
    anchor.hitFlash = Math.max(0, anchor.hitFlash - 1 / 60);
    if (anchor.broken) continue;
    const x = Math.round(anchor.x - camera.x);
    const y = Math.round(anchor.y - camera.y);
    drawPixelText(t(`necromancerAnchor_${anchor.type}`), x, y + 52, 13, "#fff0c8", "center");
    const colors = anchor.type === "bone"
      ? ["#d8d2bf", "#8a806d"]
      : anchor.type === "blood"
        ? ["#ff694d", "#7e1f37"]
        : ["#b3e9ff", "#4d65b4"];
    const image = anchor.type === "bone"
      ? arenaImages.necromancerAnchorBone
      : anchor.type === "blood"
        ? arenaImages.necromancerAnchorBlood
        : arenaImages.necromancerAnchorGhost;

    if (imageReady(image)) {
      const drawW = anchor.type === "ghost" ? 146 : 156;
      const drawH = Math.round(drawW * (image.naturalHeight / image.naturalWidth));
      const groundOffset = 38;
      const top = groundOffset - drawH;
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = 0.97;
      ctx.shadowColor = colors[0];
      ctx.shadowBlur = anchor.hitFlash > 0 ? 26 : 12;
      ctx.filter = anchor.hitFlash > 0 ? "brightness(1.5) saturate(1.25)" : "none";
      ctx.drawImage(image, -drawW / 2, top, drawW, drawH);
      ctx.restore();
      continue;
    }

    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = 0.9;
    ctx.shadowColor = colors[0];
    ctx.shadowBlur = anchor.hitFlash > 0 ? 24 : 12;
    ctx.strokeStyle = colors[0];
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = colors[1];
    ctx.beginPath();
    ctx.moveTo(0, -34);
    ctx.lineTo(25, 0);
    ctx.lineTo(0, 34);
    ctx.lineTo(-25, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = colors[0];
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  const boss = zombies.find((zombie) => zombie.kind === "mainNecromancer");
  if (!state.lotanariFreed) drawLotanariCage(time, boss);
  if (boss && boss.throneTime == null && (necromancerShieldActive() || boss.soulBurstShield)) drawNecromancerShieldSprite(boss, time);

  if (boss?.teleportFlash > 0) {
    const x = boss.x - camera.x;
    const y = boss.y - camera.y - 24;
    ctx.save();
    ctx.globalAlpha = boss.teleportFlash * 1.8;
    ctx.fillStyle = "#c77aff";
    ctx.shadowColor = "#b45cff";
    ctx.shadowBlur = 24;
    ctx.beginPath();
    ctx.arc(x, y, 58 * (1 - boss.teleportFlash), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (const burst of necromancerSoulBursts) {
    drawNecromancerSoulVortexSprite(burst, time);
  }

  for (const fragment of necromancerSoulFragments) {
    const x = fragment.x - camera.x;
    const y = fragment.y - camera.y;
    const alpha = clamp(fragment.life / NECROMANCER_SOUL_BURST_FRAGMENT_LIFE, 0.22, 0.95);
    const image = arenaImages.necromancerSoulFragment;
    ctx.save();
    ctx.globalAlpha = alpha;
    if (imageReady(image)) {
      ctx.translate(x, y);
      ctx.rotate(Math.atan2(fragment.vy, fragment.vx));
      ctx.drawImage(image, -52, -34, 104, 68);
    } else {
      ctx.fillStyle = "#e8d2ff";
      ctx.shadowColor = "#b14dff";
      ctx.shadowBlur = 15;
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  for (const spear of necromancerSoulSpearLines) {
    drawNecromancerSoulSpearSprite(spear, time);
  }

  for (const hands of necromancerGraveHands) {
    drawNecromancerGraveTrapSprite(hands);
  }

  for (const orb of necromancerGraveTrapOrbs) {
    const x = orb.x - camera.x;
    const y = orb.y - camera.y;
    const alpha = clamp(orb.life / NECROMANCER_GRAVE_TRAP_ORB_LIFE, 0.22, 0.96);
    const image = arenaImages.necromancerTrapOrb;
    ctx.save();
    ctx.globalAlpha = alpha;
    if (imageReady(image)) {
      ctx.translate(x, y);
      ctx.rotate(Math.atan2(orb.vy, orb.vx));
      ctx.drawImage(image, -34, -23, 68, 46);
    } else {
      ctx.fillStyle = "#f0d3ff";
      ctx.shadowColor = "#a84fe4";
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(x, y, 8 + Math.sin(orb.pulse) * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  for (const wave of necromancerDeathWaves) {
    const x = wave.x - camera.x;
    const y = wave.y - camera.y;
    ctx.save();
    // Rune rails mark the same fixed safe sector throughout the attack.
    const runes = arenaImages.necromancerSafeRunes;
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(wave.gapAngle + side * NECROMANCER_DEATH_WAVE_GAP);
      ctx.globalAlpha = 0.72 + Math.sin(time * 4) * 0.08;
      if (imageReady(runes)) {
        ctx.drawImage(runes, 0, -94, NECROMANCER_DEATH_WAVE_MAX_RADIUS, 188);
      } else {
        ctx.fillStyle = "#a4ffd0";
        ctx.fillRect(0, -1, NECROMANCER_DEATH_WAVE_MAX_RADIUS, 2);
      }
      ctx.restore();
    }
    const radius = wave.warningTime > 0 ? 70 + (1.2 - wave.warningTime) * 35 : wave.radius;
    drawNecromancerRingTexture(arenaImages.necromancerDeathWave, x, y, radius,
      time * 0.18, clamp(wave.life / 1.4, 0.22, 0.95), wave.gapAngle, NECROMANCER_DEATH_WAVE_GAP);
    ctx.restore();
  }
}

function drawNecromancerRingTexture(image, x, y, radius, rotation, alpha, gapAngle = 0, gapHalf = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  const start = gapAngle + gapHalf;
  const end = gapAngle + Math.PI * 2 - gapHalf;
  if (imageReady(image)) {
    // Confine the art to a narrow band around the actual hit radius. The angular
    // cutout is world-fixed; only the material inside that mask rotates.
    const halfWidth = Math.min(22, radius * 0.23);
    ctx.beginPath();
    ctx.arc(0, 0, radius + halfWidth, start, end);
    ctx.arc(0, 0, Math.max(0.5, radius - halfWidth), end, start, true);
    ctx.closePath();
    ctx.clip();
    ctx.rotate(rotation);
    const size = radius / 0.39;
    ctx.drawImage(image, -size / 2, -size / 2, size, size);
  } else {
    ctx.strokeStyle = "#c992ff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, radius, start, end);
    ctx.stroke();
  }
  ctx.restore();
}

function drawNecromancerGraveTrapSprite(trap) {
  const image = arenaImages.necromancerGraveTrapSheet;
  const x = trap.x - camera.x;
  const y = trap.y - camera.y;
  const warning = trap.warningTime > 0;
  const frame = warning
    ? trap.warningTime > NECROMANCER_GRAVE_HANDS_WARNING * 0.48 ? 0 : 1
    : trap.activeTime > NECROMANCER_GRAVE_HANDS_ACTIVE * 0.45 ? 2 : 3;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, NECROMANCER_GRAVE_TRAP_GROUND_SCALE_Y);
  if (imageReady(image)) {
    // Ground anchors are the rune centres, not the centres of the uneven cells.
    // Source coordinates refer to the original 2172x724 sheet.
    const frames = [
      { left: 0, right: 522, cx: 218, cy: 408, radius: 200 },
      { left: 522, right: 1048, cx: 750, cy: 386, radius: 228 },
      { left: 1048, right: 1767, cx: 1375, cy: 382, radius: 335 },
      { left: 1767, right: 2172, cx: 1962, cy: 410, radius: 194 },
    ];
    const source = frames[frame];
    const scale = NECROMANCER_GRAVE_TRAP_BLAST_RADIUS / source.radius;
    const sourceW = source.right - source.left;
    ctx.globalAlpha = warning ? 0.74 + Math.sin(trap.pulse) * 0.12 : 0.96;
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, NECROMANCER_GRAVE_TRAP_BLAST_RADIUS + 8, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(image, source.left, 0, sourceW, image.naturalHeight,
      (source.left - source.cx) * scale, -source.cy * scale,
      sourceW * scale, image.naturalHeight * scale);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  drawNecromancerRingTexture(arenaImages.necromancerTrapBorder, 0, 0,
    NECROMANCER_GRAVE_TRAP_BLAST_RADIUS, trap.pulse * 0.025, warning ? 0.78 : 0.96);
  ctx.restore();
}

function drawNecromancerShieldSprite(boss, time) {
  const image = arenaImages.necromancerShield;
  if (!imageReady(image)) {
    drawNecromancerShieldDome(boss, time);
    return;
  }

  const x = Math.round(boss.x - camera.x);
  const y = Math.round(boss.y - camera.y - 74);
  const pulse = 1 + Math.sin(time * 4.2) * 0.014;
  const drawW = 224 * pulse;
  const drawH = drawW * (image.naturalHeight / image.naturalWidth);
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = 0.82 + Math.sin(time * 5.2) * 0.05;
  ctx.drawImage(image, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = 0.12 + Math.sin(time * 7.4) * 0.025;
  ctx.drawImage(image, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();
}

function drawNecromancerSoulSpearSprite(spear, time) {
  const image = arenaImages.necromancerSoulSpearSheet;
  if (!imageReady(image)) {
    drawNecromancerSoulSpearEffect(spear, time);
    return;
  }

  const warning = spear.warningTime > 0;
  const charge = warning ? 1 - spear.warningTime / NECROMANCER_SOUL_SPEAR_WARNING : 1;
  const frame = warning ? (charge < 0.45 ? 0 : 1) : 2;
  const sourceX = Math.floor(frame * image.naturalWidth / 4);
  const sourceRight = Math.floor((frame + 1) * image.naturalWidth / 4);
  const sourceW = sourceRight - sourceX;
  const x = spear.x - camera.x;
  const y = spear.y - camera.y;
  const length = Math.min(spear.length, 1720);
  const alpha = warning ? 0.56 + charge * 0.30 : clamp(spear.activeTime / NECROMANCER_SOUL_SPEAR_ACTIVE, 0.42, 1);

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(spear.dy, spear.dx));
  ctx.globalAlpha = alpha;
  ctx.drawImage(image, sourceX, 0, sourceW, image.naturalHeight, -42, -108, length + 72, 216);
  ctx.restore();
}

function drawNecromancerSoulVortexSprite(burst, time) {
  const image = arenaImages.necromancerSoulVortexSheet;
  if (!imageReady(image)) {
    drawNecromancerSoulVortex(burst, time);
    return;
  }

  const warning = burst.warningTime > 0;
  const charge = warning ? 1 - burst.warningTime / NECROMANCER_SOUL_BURST_CAST : 1;
  const frame = warning ? Math.min(2, Math.floor(charge * 3)) : 3;
  const sourceW = Math.floor(image.naturalWidth / 2);
  const sourceH = Math.floor(image.naturalHeight / 2);
  const sourceX = (frame % 2) * sourceW;
  const sourceY = Math.floor(frame / 2) * sourceH;
  const x = burst.x - camera.x;
  const y = burst.y - camera.y;
  ctx.save();
  ctx.globalAlpha = warning ? 0.68 + charge * 0.20 : 0.96;
  ctx.drawImage(image, sourceX, sourceY, sourceW, sourceH, x - 196, y - 132, 392, 264);
  ctx.restore();
}

function drawNecromancerLifeDrainSprite(startX, startY, boss, time) {
  const image = arenaImages.necromancerLifeDrainSheet;
  if (!imageReady(image)) return false;
  const bossX = boss.x - camera.x;
  const bossY = boss.y - camera.y - 119;
  const dx = bossX - startX;
  const dy = bossY - startY;
  const distance = Math.hypot(dx, dy) || 1;
  const elapsed = NECROMANCER_LIFE_DRAIN_CAST - boss.actionTime;
  const frame = elapsed < 0.45 ? 0 : 1 + (Math.floor(time * 7) % 2);
  const sourceX = Math.floor(frame * image.naturalWidth / 4);
  const sourceRight = Math.floor((frame + 1) * image.naturalWidth / 4);
  const sourceW = sourceRight - sourceX;
  ctx.save();
  ctx.translate(startX, startY);
  ctx.rotate(Math.atan2(dy, dx));
  ctx.globalAlpha = 0.90;
  ctx.drawImage(image, sourceX, 0, sourceW, image.naturalHeight, -18, -48, distance + 36, 96);
  ctx.restore();
  return true;
}

function drawNecromancerShieldDome(boss, time) {
  const x = boss.x - camera.x;
  const y = boss.y - camera.y - 38;
  const soulBurstShield = Boolean(boss.soulBurstShield);
  const core = soulBurstShield ? "#f0c8ff" : "#c68aff";
  const edge = soulBurstShield ? "#9a4cff" : "#7138c7";
  const pulse = 0.80 + Math.sin(time * 5.6) * 0.08;

  ctx.save();
  ctx.translate(x, y);
  const fill = ctx.createRadialGradient(0, -16, 18, 0, -16, 124);
  fill.addColorStop(0, soulBurstShield ? "rgba(236, 181, 255, 0.26)" : "rgba(175, 102, 255, 0.18)");
  fill.addColorStop(0.62, "rgba(106, 48, 178, 0.10)");
  fill.addColorStop(1, "rgba(69, 29, 120, 0)");
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(0, 0, 79 + pulse * 3, 112 + pulse * 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = 0.72 + pulse * 0.14;
  ctx.strokeStyle = core;
  ctx.lineWidth = soulBurstShield ? 5 : 4;
  ctx.shadowColor = edge;
  ctx.shadowBlur = 25;
  ctx.setLineDash([18, 10]);
  ctx.lineDashOffset = -time * 38;
  ctx.beginPath();
  ctx.ellipse(0, 0, 76, 108, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.setLineDash([9, 17]);
  ctx.lineDashOffset = time * 52;
  ctx.globalAlpha = 0.52;
  ctx.strokeStyle = "#f0d3ff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, 56, 101, 0.18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, 0, 56, 101, -0.18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  for (let index = 0; index < 5; index += 1) {
    const angle = time * 1.7 + index * Math.PI * 2 / 5;
    const runeX = Math.cos(angle) * 72;
    const runeY = Math.sin(angle) * 102;
    ctx.globalAlpha = 0.62 + Math.sin(time * 6 + index) * 0.14;
    ctx.fillStyle = "#efd8ff";
    ctx.shadowColor = core;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(runeX, runeY, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawNecromancerSoulSpearEffect(spear, time) {
  const x = spear.x - camera.x;
  const y = spear.y - camera.y;
  const endX = x + spear.dx * spear.length;
  const endY = y + spear.dy * spear.length;
  const warning = spear.warningTime > 0;
  const charge = warning ? 1 - spear.warningTime / NECROMANCER_SOUL_SPEAR_WARNING : 1;

  ctx.save();
  if (warning) {
    const aim = ctx.createLinearGradient(x, y, endX, endY);
    aim.addColorStop(0, "rgba(232, 186, 255, 0.94)");
    aim.addColorStop(0.30, "rgba(170, 81, 245, 0.42)");
    aim.addColorStop(1, "rgba(138, 61, 208, 0.03)");
    ctx.globalAlpha = 0.54 + charge * 0.30;
    ctx.strokeStyle = aim;
    ctx.lineWidth = 2 + charge * 2;
    ctx.setLineDash([14, 14]);
    ctx.lineDashOffset = -time * 56;
    ctx.shadowColor = "#9b4ce0";
    ctx.shadowBlur = 17;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.stroke();
    ctx.setLineDash([]);

    const chargeRadius = 10 + charge * 18;
    const orb = ctx.createRadialGradient(x, y, 2, x, y, chargeRadius * 2.3);
    orb.addColorStop(0, "rgba(255, 247, 255, 1)");
    orb.addColorStop(0.28, "rgba(226, 164, 255, 0.92)");
    orb.addColorStop(1, "rgba(137, 49, 219, 0)");
    ctx.fillStyle = orb;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.arc(x, y, chargeRadius * 2.3, 0, Math.PI * 2);
    ctx.fill();

    for (let index = 0; index < 4; index += 1) {
      const trail = (time * 1.8 + index / 4) % 1;
      const particleX = x + spear.dx * spear.length * trail * 0.30;
      const particleY = y + spear.dy * spear.length * trail * 0.30;
      ctx.fillStyle = "#f4d8ff";
      ctx.globalAlpha = 0.48 + charge * 0.35;
      ctx.beginPath();
      ctx.arc(particleX, particleY, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    const intensity = clamp(spear.activeTime / NECROMANCER_SOUL_SPEAR_ACTIVE, 0.30, 1);
    const beam = ctx.createLinearGradient(x, y, endX, endY);
    beam.addColorStop(0, "rgba(255, 249, 255, 1)");
    beam.addColorStop(0.14, "rgba(239, 193, 255, 0.96)");
    beam.addColorStop(0.62, "rgba(183, 87, 255, 0.72)");
    beam.addColorStop(1, "rgba(126, 51, 210, 0.06)");
    ctx.globalAlpha = intensity;
    ctx.strokeStyle = "#9c4fe7";
    ctx.lineWidth = 20;
    ctx.shadowColor = "#b25cff";
    ctx.shadowBlur = 30;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.stroke();
    ctx.strokeStyle = beam;
    ctx.lineWidth = 8;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.stroke();
  }
  ctx.restore();
}

function drawNecromancerSoulVortex(burst, time) {
  const x = burst.x - camera.x;
  const y = burst.y - camera.y;
  const warning = burst.warningTime > 0;
  const charge = warning ? 1 - burst.warningTime / NECROMANCER_SOUL_BURST_CAST : 1;
  const radius = NECROMANCER_SOUL_BURST_RADIUS;
  const spin = time * (warning ? 3.8 : 9.2);

  ctx.save();
  ctx.translate(x, y);
  const ground = ctx.createRadialGradient(0, 0, 14, 0, 0, radius);
  ground.addColorStop(0, warning ? "rgba(231, 157, 255, 0.38)" : "rgba(251, 211, 255, 0.48)");
  ground.addColorStop(0.42, "rgba(127, 49, 196, 0.18)");
  ground.addColorStop(1, "rgba(75, 29, 123, 0)");
  ctx.fillStyle = ground;
  ctx.globalAlpha = warning ? 0.40 + charge * 0.26 : 0.78;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  for (let arm = 0; arm < 4; arm += 1) {
    ctx.beginPath();
    for (let step = 0; step <= 30; step += 1) {
      const ratio = step / 30;
      const angle = spin + arm * Math.PI / 2 + ratio * Math.PI * 2.2;
      const spiralRadius = 12 + ratio * (radius - 24);
      const pointX = Math.cos(angle) * spiralRadius;
      const pointY = Math.sin(angle) * spiralRadius * 0.66;
      if (step === 0) ctx.moveTo(pointX, pointY);
      else ctx.lineTo(pointX, pointY);
    }
    ctx.globalAlpha = warning ? 0.32 + charge * 0.26 : 0.70;
    ctx.strokeStyle = arm % 2 === 0 ? "#f0c3ff" : "#9950eb";
    ctx.lineWidth = warning ? 2.5 : 5;
    ctx.shadowColor = "#a84fe4";
    ctx.shadowBlur = warning ? 12 : 24;
    ctx.stroke();
  }

  ctx.globalAlpha = warning ? 0.72 : 0.96;
  ctx.strokeStyle = warning ? "#d99aff" : "#f2d5ff";
  ctx.lineWidth = warning ? 4 : 10;
  ctx.setLineDash(warning ? [18, 9] : []);
  ctx.lineDashOffset = -time * 52;
  ctx.shadowColor = "#a950dc";
  ctx.shadowBlur = warning ? 22 : 34;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.globalAlpha = 0.90;
  ctx.fillStyle = "#f3d7ff";
  ctx.shadowColor = "#c068ff";
  ctx.shadowBlur = 30;
  ctx.beginPath();
  ctx.arc(0, 0, 12 + Math.sin(time * 11) * 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function lotanariPose(boss, time) {
  const step = Math.floor(time * 3.2) % 6;
  const cycle = [0,1,2,3,2,1][step];
  if (state.lotanariDefeated) return 14;
  if (boss?.state === "lifeDrain" && boss.actionTime > 0) {
    const age = NECROMANCER_LIFE_DRAIN_CAST - boss.actionTime;
    return age < .18 ? 8 : age < .52 ? 9 : boss.actionTime < .55 ? 11 : 9 + Math.floor(age * 4) % 2;
  }
  if (boss?.lotanariResponse > 0) {
    const index = Math.min(3, Math.floor((1.4 - boss.lotanariResponse) / .35));
    return boss.lotanariGesture + index;
  }
  const health = state.lotanariHp / LOTANARI_MAX_HP;
  if (health < .32 || (health < .68 && time % 5 < 2.6)) return 12 + cycle;
  if (boss?.state === "soulBurst" || time % 8 > 6.5) return 4 + cycle;
  const breath = time % 4.2;
  return breath < 1.6 ? 0 : breath < 2.6 ? 1 : breath < 2.76 ? 2 : 3;
}

function drawLotanariSeal(time, x, y, scale, hands, drain, opacity) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(scale,scale);
  ctx.globalAlpha = opacity;
  ctx.shadowColor = drain ? "#69ed8e" : "#9c51ff";
  ctx.shadowBlur = 7;
  ctx.strokeStyle = drain ? "#8feeae" : "#b189f9";
  ctx.lineWidth = 1.5;
  for (const r of [52,62]) {
    ctx.beginPath();
    ctx.ellipse(0,0,r,r*.29,0,0,Math.PI*2);
    ctx.stroke();
  }
  for (let i=0; i<12; i++) {
    const a = i*Math.PI/6 + time*.37;
    ctx.save();
    ctx.translate(57*Math.cos(a),16.5*Math.sin(a));
    ctx.rotate(Math.PI/4);
    ctx.fillStyle = i%3 ? "#aa83ff" : "#f9d7ff";
    ctx.fillRect(-2,-2,4,4);
    ctx.restore();
  }
  for (let side of [-1,1]) {
    const i = side < 0 ? 0 : 2;
    const hx = (hands[i]-x)/scale, hy = (hands[i+1]-y)/scale;
    const sx = side*62;
    const bend = side*(drain ? 3 : 10 + Math.sin(time*3)*3);
    ctx.beginPath();
    ctx.moveTo(sx,0);
    ctx.quadraticCurveTo((sx+hx)/2+bend, hy*.55, hx,hy);
    ctx.stroke();
    ctx.fillStyle = drain ? "#dbffd6" : "#eddcff";
    for(let j=0;j<4;j++){
      const p = (time*(drain ? 1.4 : .46)+j/4)%1;
      ctx.beginPath();
      ctx.arc(sx+(hx-sx)*p+2*bend*p*(1-p), hy*p*(1+.1*(1-p)), 1.5,0,Math.PI*2);
      ctx.fill();
    }
  }
  ctx.restore();
}

// Wrist coordinates in each 256 x 272 cell. The tethers follow the cuffs.
const lotanariWrists = [
  [79,70,172,70],[69,70,168,70],[69,70,168,70],[69,70,168,70],
  [81,65,177,65],[80,57,170,56],[77,52,178,51],[81,65,177,65],
  [85,70,174,70],[69,61,184,63],[87,69,176,69],[96,77,151,77],
  [87,77,156,77],[87,77,154,77],[87,77,154,77],[87,77,154,77],
  [86,74,161,74],[103,61,161,74],[103,61,161,74],[72,65,181,65],
];

function drawLotanariCage(time, boss, release = 0) {
  const sheet = arenaImages.lotanariCaptive;
  if (!imageReady(sheet)) return;
  const draining = boss?.state === "lifeDrain" && boss.actionTime > 0 && !state.lotanariDefeated;
  const pose = release ? 16 + Math.min(3, Math.floor(release * 4)) : lotanariPose(boss, time);
  const prisonX = LOTANARI_PRISON_LAYOUT.x - camera.x;
  const prisonY = LOTANARI_PRISON_LAYOUT.y - camera.y;
  const scale = LOTANARI_CAPTIVE_LAYOUT.scale * (1 - .32 * release);
  const w = 256 * scale, h = 272 * scale;
  const sway = draining ? Math.sin(time*23)*1.5 : Math.sin(time*1.75)*3;
  const x = LOTANARI_CAPTIVE_LAYOUT.x - camera.x + sway;
  const y = LOTANARI_CAPTIVE_LAYOUT.y - camera.y + Math.sin(time*2.5)*4
    + (draining ? -7 : 0) + (state.lotanariDefeated ? 14 : 0) + release*22;
  const hands = lotanariWrists[pose].map((v,i)=>i%2 ? y-h+v*2*scale : x-w/2+v*scale);
  ctx.save();
  drawLotanariSeal(time, prisonX, prisonY, LOTANARI_PRISON_LAYOUT.scale, hands, draining,
    (1-release) * (draining ? .98 : .78));
  if (draining) drawNecromancerLifeDrainSprite(x, y-h*.52, boss, time);
  ctx.shadowBlur = draining ? 16 : 6;
  ctx.shadowColor = draining ? "#a1ed81" : "#7e51c2";
  ctx.drawImage(sheet, (pose%4)*256, Math.floor(pose/4)*272, 256,272,
    Math.round(x-w/2), Math.round(y-h), w,h);
  ctx.restore();
  if (developerScene === "cryptLotanariTune") {
    if (lotanariCageTuneSelected === 0) drawLotanariCageTuneBounds(x-w/2,y-h,w,h);
    else drawLotanariCageTuneBounds(prisonX-62,prisonY-18,124,36);
  }
}

function drawLotanariCageTuneBounds(x, y, w, h) {
  ctx.save();
  ctx.globalAlpha = 0.92;
  ctx.strokeStyle = "#ffe36c";
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 5]);
  ctx.strokeRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  ctx.setLineDash([]);
  ctx.fillStyle = "#9dff8b";
  ctx.fillRect(Math.round(x + w / 2) - 2, Math.round(y + h) - 2, 5, 5);
  ctx.restore();
}

function drawHeadmanCrystal(crystal, time) {
  const x = Math.round(crystal.x - camera.x);
  const y = Math.round(crystal.y - camera.y);
  const fallbackPulse = 1 + Math.sin((time + crystal.pulse) * 5.2) * 0.012;
  const flash = crystal.hitFlash > 0;
  const image = arenaImages.headmanCrystal;

  if (imageReady(image)) {
    const drawW = 176;
    const drawH = Math.round(drawW * (image.naturalHeight / image.naturalWidth));
    const groundOffset = 56;
    const top = groundOffset - drawH;

    ctx.save();
    ctx.translate(x, y);
    if (crystal.side < 0) ctx.scale(-1, 1);
    drawHeadmanCrystalMagicGlow(crystal, time, groundOffset, flash, drawW);
    ctx.globalAlpha = 0.97;
    ctx.shadowColor = flash ? "#f3c7ff" : "transparent";
    ctx.shadowBlur = flash ? 16 : 0;
    ctx.filter = flash ? "brightness(1.45) saturate(1.22)" : "none";
    ctx.drawImage(image, -drawW / 2, top, drawW, drawH);
    ctx.restore();

    const barW = 70;
    const barX = Math.round(x - barW / 2);
    const barY = Math.round(y + top - 12);
    const ratio = clamp(crystal.hp / crystal.maxHp, 0, 1);
    block(barX - 2, barY - 2, barW + 4, 8, "rgba(5, 3, 10, 0.72)");
    block(barX, barY, barW, 4, "#1a0d23");
    block(barX, barY, Math.round(barW * ratio), 4, "#b45cff");
    return;
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(fallbackPulse, fallbackPulse);
  ctx.globalAlpha = 0.95;
  ctx.shadowColor = flash ? "#f3c7ff" : "#7b1fd1";
  ctx.shadowBlur = flash ? 24 : 16;
  drawPixelEllipse(-42, -8, 84, 25, "rgba(14, 3, 24, 0.64)");

  ctx.fillStyle = flash ? "#f1c6ff" : "#2b073d";
  ctx.beginPath();
  ctx.moveTo(0, -108);
  ctx.lineTo(46, -42);
  ctx.lineTo(30, 30);
  ctx.lineTo(0, 58);
  ctx.lineTo(-32, 28);
  ctx.lineTo(-48, -40);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = flash ? "#ffffff" : "#68228f";
  ctx.beginPath();
  ctx.moveTo(0, -96);
  ctx.lineTo(18, -38);
  ctx.lineTo(5, 45);
  ctx.lineTo(-13, -24);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = flash ? "#ffd9ff" : "#14031f";
  ctx.beginPath();
  ctx.moveTo(-3, -102);
  ctx.lineTo(-38, -38);
  ctx.lineTo(-26, 22);
  ctx.lineTo(-11, -30);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = flash ? "#ffffff" : "#b16cff";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-10, -58);
  ctx.lineTo(7, -35);
  ctx.lineTo(-4, -10);
  ctx.lineTo(15, 15);
  ctx.stroke();

  ctx.restore();

  const barW = 70;
  const barX = Math.round(x - barW / 2);
  const barY = Math.round(y - 128);
  const ratio = clamp(crystal.hp / crystal.maxHp, 0, 1);
  block(barX - 2, barY - 2, barW + 4, 8, "rgba(5, 3, 10, 0.72)");
  block(barX, barY, barW, 4, "#1a0d23");
  block(barX, barY, Math.round(barW * ratio), 4, "#b45cff");
}

function drawHeadmanCrystalMagicGlow(crystal, time, groundOffset, flash, width) {
  const phase = time + crystal.pulse;
  const glow = 0.14 + Math.sin(phase * 3.7) * 0.025 + (flash ? 0.16 : 0);
  const coreY = groundOffset - 42;

  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  const aura = ctx.createRadialGradient(0, coreY, 3, 0, coreY, width * 0.58);
  aura.addColorStop(0, `rgba(220, 82, 255, ${clamp(glow * 1.55, 0, 0.42)})`);
  aura.addColorStop(0.42, `rgba(155, 31, 230, ${clamp(glow, 0, 0.26)})`);
  aura.addColorStop(1, "rgba(72, 0, 120, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.ellipse(0, coreY + 4, width * 0.56, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 7; i += 1) {
    const local = phase * (2.1 + i * 0.11) + i * 1.83;
    const flicker = (Math.sin(local * 2.4) + 1) / 2;
    const px = Math.sin(local) * width * 0.39;
    const py = coreY - 4 - flicker * 24;
    const h = 5 + flicker * 12;
    ctx.fillStyle = `rgba(217, 67, 255, ${0.08 + flicker * 0.18 + (flash ? 0.14 : 0)})`;
    ctx.fillRect(Math.round(px), Math.round(py), 2, h);
  }

  ctx.restore();
}

function drawHeadmanShieldField(boss, time) {
  const x = Math.round(boss.x - camera.x);
  const y = Math.round(boss.y - camera.y - 64);
  const image = arenaImages.headmanShield;

  if (imageReady(image)) {
    const pulse = 1 + Math.sin(time * 4.2) * 0.018;
    const drawW = 196 * pulse;
    const drawH = drawW * (image.naturalHeight / image.naturalWidth);
    const shimmer = 0.72 + Math.sin(time * 5.4) * 0.07;

    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = shimmer;
    ctx.drawImage(image, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 0.18 + Math.sin(time * 7.1) * 0.04;
    ctx.drawImage(image, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
    return;
  }

  const fallbackY = Math.round(boss.y - camera.y - 42);
  const pulse = 1 + Math.sin(time * 4.8) * 0.045;
  ctx.save();
  ctx.translate(x, fallbackY);
  ctx.scale(pulse, pulse);
  ctx.globalAlpha = 0.34 + Math.sin(time * 7) * 0.08;
  ctx.fillStyle = "rgba(93, 25, 150, 0.36)";
  ctx.strokeStyle = "rgba(214, 142, 255, 0.72)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(0, -8, 86, 116, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.globalAlpha = 0.22;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, -8, 66, 92, 0, Math.PI * 0.15, Math.PI * 1.20);
  ctx.stroke();
  ctx.restore();
}

function drawHeadmanKnives() {
  for (const knife of headmanKnives) {
    const x = Math.round(knife.x - camera.x);
    const y = Math.round(knife.y - camera.y);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(knife.angle);
    ctx.fillStyle = "#1a1716";
    ctx.fillRect(-13, -3, 23, 7);
    ctx.fillStyle = "#d7d1bc";
    ctx.fillRect(-4, -2, 18, 4);
    ctx.fillStyle = "#f3e7c1";
    ctx.beginPath();
    ctx.moveTo(18, 0);
    ctx.lineTo(9, -5);
    ctx.lineTo(11, 0);
    ctx.lineTo(9, 5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#8b5a35";
    ctx.fillRect(-17, -2, 8, 5);
    ctx.restore();
  }
}

function drawHeadmanAoes(time) {
  drawHeadmanTelegraphs(time);
  const image = arenaImages.headmanAoe;
  for (const aoe of headmanAoes) {
    const x = Math.round(aoe.x - camera.x);
    const y = Math.round(aoe.y - camera.y);
    const warning = aoe.warningTime > 0;
    let frame = 0;
    if (warning) {
      frame = aoe.warningTime > HEADMAN_AOE_WARNING_TIME * 0.48 ? 0 : 1;
    } else if (aoe.activeTime < 0.55) {
      frame = 5;
    } else {
      frame = 2 + (Math.floor((time + aoe.pulse) * 5) % 3);
    }

    ctx.save();
    ctx.globalAlpha = warning ? 0.72 + Math.sin(time * 9) * 0.18 : 0.92;
    if (imageReady(image)) {
      const sourceX = Math.floor((frame * image.naturalWidth) / 6);
      const sourceRight = Math.floor(((frame + 1) * image.naturalWidth) / 6);
      const sourceW = sourceRight - sourceX;
      ctx.drawImage(
        image,
        sourceX,
        105,
        sourceW,
        Math.min(555, image.naturalHeight - 105),
        x - 144,
        y - 104,
        288,
        184
      );
    } else {
      drawPixelEllipse(x - HEADMAN_AOE_RADIUS, y - 36, HEADMAN_AOE_RADIUS * 2, 72, warning ? "#4c938b" : "#366b43");
    }
    ctx.restore();
  }
}

function drawHeadmanTelegraphs(time) {
  const boss = zombies.find((enemy) => enemy.kind === "headmanBoss" && enemy.hp > 0);
  if (!boss) return;
  const x = boss.x - camera.x;
  const y = boss.y - camera.y;
  const ritual = boss.state === "summon" && boss.actionTime > 0 && !boss.actionTriggered;
  ctx.save();
  for (const point of boss.summonPoints || []) {
    const sx = point.x - camera.x;
    const sy = point.y - camera.y;
    ctx.globalAlpha = 0.65 + Math.sin(time * 7) * 0.15;
    ctx.fillStyle = "#173c36";
    ctx.strokeStyle = "#99ead1";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(sx, sy, 36, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sx, sy - 11); ctx.lineTo(sx + 18, sy + 7);
    ctx.lineTo(sx - 18, sy + 7); ctx.closePath();
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  if (boss.state === "knife" && !boss.actionTriggered) {
    const sx = x + boss.dirX * 30;
    const sy = y - 52 + boss.dirY * 18;
    const angle = Math.atan2(boss.actionTargetY - 18 - camera.y - sy, boss.actionTargetX - camera.x - sx);
    ctx.strokeStyle = "#e7ba83";
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    for (const offset of headmanKnifeOffsets(boss)) {
      ctx.beginPath(); ctx.moveTo(sx, sy);
      ctx.lineTo(sx + Math.cos(angle + offset) * 260, sy + Math.sin(angle + offset) * 260);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  }
  if (ritual || boss.recoveryTime > 0) {
    const progress = ritual ? (boss.actionTime - 0.34) / (HEADMAN_SUMMON_CAST_TIME - 0.34)
      : boss.recoveryTime / boss.recoveryDuration;
    const labelX = clamp(x, 170, VIEW_W - 170);
    const labelY = Math.max(150, y - 162);
    ctx.fillStyle = "#152626";
    ctx.fillRect(labelX - 64, labelY + 8, 128, 7);
    ctx.fillStyle = ritual ? "#99ead1" : "#ffe38d";
    ctx.fillRect(labelX - 64, labelY + 8, 128 * clamp(progress, 0, 1), 7);
    drawPixelText(t(ritual ? "headmanRitualLabel" : "headmanStunnedLabel"), labelX, labelY, 14,
      ritual ? "#b8ffe4" : "#ffe38d", "center");
  }
  ctx.restore();
}

function drawDaskwoodTownHallHud() {
  drawHearts();
  drawPixelText(t("townHallDaskwood"), 24, 78, 20, "#ffe38d", "left");
  drawPixelText(
    `${t("objective")}: ${currentDaskwoodTownHallObjectiveText()}`,
    24,
    106,
    16,
    "#f8e8bf",
    "left"
  );
  drawBossHud();
  drawSkillBar();

  const interaction = nearestDaskwoodTownHallInteraction();
  if (interaction) {
    const x = 418;
    const y = 632;
    drawGlassPanel(x, y, 444, 48, 0.62);
    drawPixelText("F", x + 34, y + 31, 21, "#ffe38d", "center");
    drawWrappedText(interaction.label, x + 64, y + 15, 350, 18, 16, "#f8e8bf");
  } else {
    drawControlsHintPill(currentGameControlsHint(), "left");
  }

  if (state.levelMessageTime > 0) drawLevelMessage();
}

function currentDaskwoodTownHallObjectiveText() {
  if (state.townHallBossDefeated && !state.headmanNoteRead) return t("townHallObjectiveReadNote");
  if (state.townHallBossDefeated) return t("townHallObjectiveClear");
  if (headmanShieldActive()) return t("townHallObjectiveShield");
  return t("townHallObjectiveDefeat");
}

function drawSpawnHoles() {
  if (!zombieSprites?.spawn?.hole) return;

  for (const hole of spawnHoles) {
    const sprites = hole.kind === "brute" && fatZombieSprites ? fatZombieSprites : zombieSprites;
    if (!sprites?.spawn?.hole) continue;
    const x = Math.round(hole.x - camera.x);
    const y = Math.round(hole.y - camera.y);
    ctx.save();
    ctx.globalAlpha = Math.min(1, hole.time / 0.75);
    drawSpriteFrame(sprites.spawn.hole, x, y + 3, hole.kind === "brute" ? FAT_ZOMBIE_SCALE : ZOMBIE_SCALE);
    ctx.restore();
  }
}

function drawFallenTree(time) {
  if (!levelState.treeSpawned) return;
  for (const blocker of EXIT_BLOCKERS) {
    const west = blocker.id === "west";
    const elapsed = TREE_BURN_SECONDS + TREE_EMBER_PAUSE - levelState.treeBurnLeft;
    const char = west && levelState.treeHp === 0 ? clamp((elapsed - 0.3) / 1.65, 0, 1) : 0;
    const x = Math.round(blocker.x - camera.x);
    const y = Math.round(blocker.y - camera.y);

    if (!arenaImages.fallenTree.naturalWidth && !char) {
      block(x - 110, y - 34, 220, 48, "#5a341c");
      block(x - 100, y - 22, 200, 22, "#8b5a2b");
    }
    for (const image of [arenaImages.fallenTree, arenaImages.fallenTreeBurned]) {
      const opacity = image === arenaImages.fallenTree ? 1 - char : char;
      if (!opacity || !image.complete || !image.naturalWidth) continue;
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.translate(x, y);
      ctx.rotate(blocker.angle);
      ctx.drawImage(
        image,
        Math.round(-image.width * blocker.scale * 0.52),
        Math.round(-image.height * blocker.scale * 0.76),
        Math.round(image.width * blocker.scale),
        Math.round(image.height * blocker.scale)
      );
      ctx.restore();
    }
    if (west && levelState.treeHp < 3 && (levelState.treeHp || levelState.treeBurnLeft > 0)) {
      drawTreeFire(x, y, time, elapsed);
    }
  }
}

// Offsets follow the rising trunk from the cut end towards the broken branches.
const treeFlames = [[55,-32,65], [75,-37,48], [22,-24,89], [-10,-14,66],
  [95,-42,74], [47,-29,110], [-42,-8,54], [-64,-5,76], [4,-18,108], [68,-35,123]];

function drawTreeFire(x, y, time, elapsed) {
  const hp = levelState.treeHp;
  const count = hp === 2 ? 2 : hp === 1 ? 8 : treeFlames.length;
  const fade = hp ? 1 : clamp((TREE_BURN_SECONDS - elapsed) / 1.45, 0, 1);
  const settings = globalThis.gameFeel?.settings;
  const flash = hp || settings?.reduceFlash || settings?.enabled === false ? 0 : Math.max(0, 1 - elapsed / 0.48) ** 2;
  const intensity = hp === 2 ? 0.52 : hp === 1 ? 0.83 : fade + flash;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalCompositeOperation = "lighter";
  const radius = 75 + 76 * intensity;
  const cx = hp === 2 ? 62 : 24;
  const light = ctx.createRadialGradient(cx,-46,0,cx,-46,radius);
  light.addColorStop(0, "rgba(255,130,28,0.68)");
  light.addColorStop(1, "rgba(240,55,0,0)");
  ctx.globalAlpha = Math.min(1, intensity);
  ctx.fillStyle = light;
  ctx.fillRect(cx-radius, -46-radius, radius*2, radius*2);
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = fade;
  for (let i = 0; i < count && fade > 0; i++) {
    const [fx, fy, size] = treeFlames[i];
    const tick = Math.floor(time * (7 + i * 0.4) + i * 3);
    const flame = arenaImages.cryptBrazierFlame[CRYPT_BRAZIER_FLAME_SEQUENCE[tick % CRYPT_BRAZIER_FLAME_SEQUENCE.length]];
    if (!flame.naturalWidth) continue;
    const h = Math.round(size * (1 + flash * 0.65) * fade);
    ctx.drawImage(flame, Math.round(fx * fade - h * 0.43), fy - h, Math.round(h * 0.86), h);
  }
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = flash * 0.9;
  ctx.fillStyle = light;
  ctx.fillRect(cx-radius, -46-radius, radius*2, radius*2);
  if (!settings?.reduceMotion) {
    for (let i = 0; i < count * 3; i++) {
      const age = (time * (0.56 + i%5 * 0.09) + i * 0.618) % 1;
      const [sx, sy] = treeFlames[i % count];
      ctx.globalAlpha = (1-age) * (hp ? 1 : Math.min(1, levelState.treeBurnLeft));
      ctx.fillStyle = i%2 ? "#ff9428" : "#ffdc76";
      ctx.fillRect(Math.round(sx + Math.sin(time*3+i)*10 + age*21), Math.round(sy-age*(95+i%6*13)), 2, 3);
    }
  }
  ctx.restore();
}

function drawFirePartDrops(time) {
  for (const drop of firePartDrops) {
    const image = arenaImages[drop.type];
    const bob = Math.sin((time + drop.pulse) * 4) * 3;
    const x = Math.round(drop.x - camera.x);
    const y = Math.round(drop.y - camera.y + bob);
    ctx.save();
    ctx.globalAlpha = 0.32;
    drawPixelEllipse(x - 18, y + 11, 36, 9, "#07100a");
    ctx.globalAlpha = 1;
    if (image?.complete && image.naturalWidth > 0) {
      ctx.drawImage(
        image,
        Math.round(x - image.width * DROP_SCALE / 2),
        Math.round(y - image.height * DROP_SCALE),
        Math.round(image.width * DROP_SCALE),
        Math.round(image.height * DROP_SCALE)
      );
    } else {
      block(x - 8, y - 24, 16, 18, "#f0c05a");
    }
    ctx.restore();
  }
}

// Seconds until the falling body touches the ground, matched to the last death frame.
const ZOMBIE_LIE_TIMES = { boss: 0.44, skeletonShield: 0.55, skeletonArcher: 0.55, deathKnight: 0.59, arcaneKnight: 0.59, headmanBoss: 0.65 };

function isZombieLying(zombie) {
  if (zombie.kind === "mainNecromancer") return false;
  const down = zombie.stateTime >= (ZOMBIE_LIE_TIMES[zombie.kind] ?? 0.42);
  // Only the barracks knights still show the fall itself in the "fallen" state.
  if (zombie.state === "fallen") return down || (zombie.kind !== "deathKnight" && zombie.kind !== "arcaneKnight");
  return zombie.state === "dying" && down;
}

const lyingShadows = new WeakMap();

// The body's own outline, darkened and slipped under it, touches the ground along its whole length.
function drawLyingShadow(frame, x, y, scale) {
  const image = frame.image;
  let shadow = lyingShadows.get(image);
  if (!shadow) {
    shadow = document.createElement("canvas");
    shadow.width = image.width;
    shadow.height = image.height;
    const paint = shadow.getContext("2d");
    paint.drawImage(image, 0, 0);
    paint.globalCompositeOperation = "source-in";
    paint.fillStyle = "#0a0f08";
    paint.fillRect(0, 0, shadow.width, shadow.height);
    lyingShadows.set(image, shadow);
  }
  const alpha = ctx.globalAlpha;
  for (const [dx, dy, strength] of [[3, 6, 0.24], [1, 3, 0.42]]) {
    ctx.globalAlpha = alpha * strength;
    drawSpriteFrame({ ...frame, image: shadow }, x + dx, y + dy, scale, frame.flip);
  }
  ctx.globalAlpha = alpha;
}

// Bosses and the large guardian keep their own bars at the top of the screen.
const MOB_HEALTH_TOP = {
  normal: -74, pitchfork: -86, brute: -80, skeletonShield: -108, skeletonArcher: -107,
  spirit: -140, daggerWraith: -125, galleryBone: -100,
};

function mobHealthTop(zombie) {
  if (zombie.hp <= 0 || zombie.stateTime < 0) return null;
  if (zombie.kind === "bogArcher") return bogArchers.healthTop(zombie);
  if (zombie.kind === "daggerWraith" && zombie.state === "ambush") return null;
  return isZombieTargetable(zombie) ? MOB_HEALTH_TOP[zombie.kind] ?? null : null;
}

// Drawn after every figure so that a crowd never hides a bar.
function drawMobHealth() {
  if (state.combatCinematic) return;
  for (const zombie of zombies) {
    const top = mobHealthTop(zombie);
    if (top === null) continue;
    const max = zombie.maxHp;
    const x = Math.round(zombie.x - camera.x) - 26;
    const y = Math.round(zombie.y - camera.y) + top;
    ctx.fillStyle = "#130d14";
    ctx.fillRect(x, y, 51, 7);
    if (max > 12) {
      ctx.fillStyle = "#593139";
      ctx.fillRect(x + 1, y + 1, 49, 5);
      ctx.fillStyle = "#ff9677";
      ctx.fillRect(x + 1, y + 1, 49 * clamp(zombie.hp / max, 0, 1), 5);
      continue;
    }
    const pip = 50 / max;
    for (let i = 0; i < (zombie.hpCap ?? max); i += 1) {
      ctx.fillStyle = i < zombie.hp ? "#ff9677" : "#593139";
      ctx.fillRect(x + 1 + i * pip, y + 1, pip - 1, 5);
    }
  }
}

function drawZombie(zombie, time) {
  if (zombie.kind==="bogArcher") return bogArchers.draw(zombie,time);
  if (zombie.kind==="galleryBone") return galleryBones.draw(zombie,time);
  if (zombie.kind==="daggerWraith") return twinBlades.draw(zombie,time);
  if (zombie.kind === "spirit") {
    drawWanderingSpirit(zombie, time);
    return;
  }
  if (zombie.kind === "spiritGuardian") {
    drawSpectralGuardian(zombie, time);
    return;
  }

  const sprites = zombieSpriteSet(zombie);
  if (!sprites || zombie.stateTime < 0) return;

  const x = Math.round(zombie.x - camera.x);
  const y = Math.round(zombie.y - camera.y);
  const frame = currentZombieFrame(zombie, sprites);
  if (!frame) return;

  if (zombie.grave && zombie.state === "spawning") {
    cryptGraves.drawClimb(zombie, frame, x, y);
    return;
  }

  const rising = sprites.spawn?.rise && zombie.state === "spawning";
  if (rising) {
    drawSpriteFrame(sprites.spawn.hole, x, y + 3, zombie.scale);
  } else if (isZombieLying(zombie)) {
    // Drawn with the body below: a standing figure's shadow would leave it hanging in the air.
  } else if (zombie.state !== "spawning" || zombie.stateTime < 0.72) {
    ctx.save();
    ctx.globalAlpha = zombie.state === "dying" ? 0.20 : 0.38;
    drawPixelEllipse(x - zombie.shadowW / 2, y + 2, zombie.shadowW, 14, "#07100a");
    ctx.globalAlpha = zombie.state === "dying" ? 0.12 : 0.24;
    drawPixelEllipse(x - zombie.shadowW * 0.34, y + 5, zombie.shadowW * 0.68, 8, "#000000");
    ctx.restore();
  }

  if (zombie.kind === "boss") {
    if (zombie.state === "walk" && zombie.stepTime != null) {
      drawFootDust(zombie.stepX - camera.x, zombie.stepY - camera.y + 8,
        zombie.pulse - zombie.stepTime, 1.15, zombie.dirX, zombie.dirY, Math.floor(zombie.walkDistance / 24));
    } else if (zombie.state === "dying") {
      drawFootDust(x, y + 8, zombie.stateTime - 0.44, 2, 0, 0, 9);
    }
  }
  if (zombie.kind === "deathKnight") {
    if (zombie.state === "fallen") drawFootDust(x, y+8, zombie.stateTime-.54, 1.6, 0, 0, 8);
    else if (zombie.stepTime != null) {
      drawFootDust(zombie.stepX-camera.x, zombie.stepY-camera.y+8, zombie.pulse-zombie.stepTime,
        zombie.state === "charge" ? 1.2 : .7, zombie.dirX, zombie.dirY, Math.floor(zombie.stepTime * 10));
    }
  }
  drawBruteDust(zombie, x, y);
  const swinging = zombie.kind === "boss" && zombie.state === "bossCleave";
  const swingBehind = swinging && zombie.lungeDirY < -0.3;
  if (swingBehind) drawCommanderSwing(zombie, x, y);

  ctx.save();
  if (zombie.hit > 0) {
    ctx.globalAlpha = 0.74;
    ctx.filter = "brightness(1.55)";
  } else if (zombie.state === "dying" && zombie.stateTime > 2.1) {
    ctx.globalAlpha = clamp(3.1 - zombie.stateTime, 0, 1);
  }
  let drawScale = zombie.scale;
  if (zombie.state === "dying") {
    drawScale = zombie.stateTime < 0.42 && zombie.deathFallScale
      ? zombie.deathFallScale
      : zombie.deathScale || zombie.scale;
  }
  const baseY = y + (rising ? -1 + 10 * clamp((zombie.stateTime - 0.72) / 0.43, 0, 1) : ZOMBIE_DRAW_Y_OFFSET);
  drawScale *= frame.poseScale || 1;
  if (isZombieLying(zombie)) drawLyingShadow(frame, x, baseY, drawScale);
  drawSpriteFrame(frame, x, baseY, drawScale, frame.flip);
  ctx.restore();
  if (frame.eyes) drawShamblerEyes(frame, x, baseY, drawScale, time);
  if (swinging && !swingBehind) drawCommanderSwing(zombie, x, y);
  drawEnragedEnemySilhouette(zombie, frame, x, y + ZOMBIE_DRAW_Y_OFFSET, drawScale, time);
  drawClearingChargeShoveEffect(zombie, x, y);
  drawSkeletonFormationEffects(zombie, x, y, time);
  drawDeadBarracksEnemyEffects(zombie, x, y, time);
}

// Dust lives in ground coordinates. Fixed particle directions keep it stable
// between frames and avoid consuming random numbers from the combat simulation.
function drawFootDust(x, y, age, strength, dx, dy, seed) {
  const p = age / 0.46;
  if (p < 0 || p >= 1) return;
  const spread = (1 - (1 - p) ** 3) * strength;
  const fade = (1 - p) ** 1.45 * Math.min(1, 0.45 + p * 7);
  ctx.save();
  for (let i = 0; i < 13; i++) {
    const angle = i * 2.4 + seed;
    const radius = 4 + (i * 7 % 15);
    const grit = i >= 8;
    const lift = grit ? 4 * p * (1 - p) * (6 + i % 5 * 3) : p * (9 + i % 4 * 4);
    const px = Math.round(x + (Math.cos(angle) * radius - 12 * dx) * spread);
    const py = Math.round(y + (Math.sin(angle) * radius * 0.43 - 10 * dy) * spread - lift * strength);
    const r = grit ? 1 : Math.max(1, Math.round((2 + i % 3 + 4 * p) * strength));
    ctx.globalAlpha = fade * (grit ? 0.9 : 0.48);
    ctx.fillStyle = grit ? "#694628" : "#976b42";
    ctx.fillRect(px - r, py - 1, r * 2, r + 1);
    ctx.fillStyle = grit ? "#ffda8f" : i % 2 ? "#ebc789" : "#d5ab70";
    ctx.fillRect(px - r + 1, py - r, Math.max(1, 2 * r - 2), r);
  }
  ctx.restore();
}

function drawBruteDust(brute, x, y) {
  if (brute.kind !== "brute") return;
  const t = brute.stateTime;
  const dx = brute.chargeDirX, dy = brute.chargeDirY;
  const ground = y + ZOMBIE_DRAW_Y_OFFSET;
  if (brute.state === "bruteChargeWindup") {
    drawFootDust(x - dx * 13, ground - dy * 7, t - 0.16, 0.7, dx, dy, 1);
  } else if (brute.state === "bruteCharge" || brute.state === "bruteChargeRecovery") {
    const stopped = brute.state === "bruteChargeRecovery";
    const run = stopped ? brute.lastChargeDuration : t;
    if (stopped) {
      drawFootDust(x - 10, ground, t, 1.35, -dx, -dy, 2);
      drawFootDust(x + 10, ground, t, 1.35, -dx, -dy, 4);
    }
    // Two footfalls per four-frame charge cycle, at 12 frames per second.
    for (let i = Math.floor(run * 6); i >= 0; i--) {
      const since = run - i / 6;
      const age = since + (stopped ? t : 0);
      if (age >= 0.46) break;
      const behind = since * FAT_ZOMBIE_CHARGE_SPEED + 12;
      const side = i % 2 ? 11 : -11;
      drawFootDust(x - dx * behind - dy * side, ground - dy * behind + dx * side * 0.36,
        age, 1.1, dx, dy, i);
    }
  } else if (brute.state === "walk" || (brute.state === "attack" && !brute.reachTime)) {
    const step = Math.floor(brute.walkDistance / 18);
    const age = brute.footDustAge;
    if (age < 0.46) drawFootDust(x + (step % 2 ? -9 : 9) - brute.dirX * (brute.walkDistance % 18),
      ground - brute.dirY * (brute.walkDistance % 18), age, 0.52, brute.dirX, brute.dirY, step);
  } else if (brute.state === "dying") {
    drawFootDust(x, ground, t - 0.42, 1.45, 0, 0, 3);
  }
}

function drawClearingChargeShoveEffect(zombie, x, y) {
  if (!(zombie.chargeShoveFlash > 0)) return;
  const vx = zombie.chargeShoveVelocityX, vy = zombie.chargeShoveVelocityY;
  const speed = Math.hypot(vx, vy) || 1;
  drawFootDust(x, y + ZOMBIE_DRAW_Y_OFFSET, 0.32 - zombie.chargeShoveFlash, 0.85, vx / speed, vy / speed, 5);
}

function drawSkeletonFormationEffects(enemy, x, y, time) {
  if (enemy.kind !== "skeletonShield" && enemy.kind !== "brute") return;
  if (enemy.state === "dying") return;
  if (enemy.stunTime > 0) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = "#ffe99a";
    ctx.shadowColor = "#fff2a7";
    ctx.shadowBlur = 10;
    for (let index = 0; index < 3; index += 1) {
      const starAngle = time * 4.5 + index * Math.PI * 2 / 3;
      ctx.globalAlpha = 0.62 + Math.sin(time * 8 + index) * 0.12;
      ctx.beginPath();
      ctx.arc(x + Math.cos(starAngle) * 24, y - (enemy.kind === "brute" ? 74 : 112) + Math.sin(starAngle) * 8, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawDeadBarracksEnemyEffects(enemy, x, y, time) {
  if (enemy.kind === "deathKnight" && enemy.state === "revive") {
    const progress = 1 - clamp(enemy.actionTime / 0.82, 0, 1);
    const image = arenaImages.arcaneResurrectionAura;
    if (imageReady(image)) {
      const drawH = 224 + progress * 22;
      const drawW = drawH * image.naturalWidth / image.naturalHeight;
      ctx.save();
      ctx.globalAlpha = 0.46 + progress * 0.42;
      ctx.drawImage(image, x - drawW / 2, y - drawH + 18, drawW, drawH);
      ctx.restore();
    }
  }
}

function drawEnragedEnemySilhouette(enemy, frame, x, y, scale, time) {
  if (
    !["deathKnight", "boss"].includes(enemy.kind)
    || !enemy.enraged
    || enemy.state === "fallen"
    || enemy.state === "dying"
  ) return;
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = 0.24 + Math.sin(time * 9.5) * 0.07;
  ctx.filter = "sepia(1) saturate(9) hue-rotate(300deg) brightness(1.55) contrast(1.18) drop-shadow(0 0 7px #ff3028)";
  drawSpriteFrame(frame, x, y, scale, frame.flip);
  ctx.restore();
}

const spectralSheet = new Image();
spectralSheet.src = "./assets/enemies/spirits-v2.webp?v=clean-1";
// Body axis, crown offset and relative scale for each pose.
const spectralRows = {
  burial: {row:0, pivots:[178,178,179,178,177,180,181,178].map(x=>[x,8,1])},
  drowned: {row:2, pivots:[[170,8,1],[170,8,1],[172,8,1],[170,8,1],
    [171,8,1],[185,0,.97],[253,53,1.14],[171,8,1]]},
  bound: {row:4, pivots:[182,182,182,182,182,181,181,182].map(x=>[x,8,1])},
};

// Position each pose by the breastplate gem, independent of blade height.
const guardianPivots = [
  [[196,114,.95],[198,94,1],[194,90,1],[194,94,1]],
  [[200,108,.97],[196,138,1.15],[128,104,1],[200,108,.97]],
  [[210,158,1.1],[212,174,1.1],[202,150,1.1],[202,128,1.1]],
  [[194,102,.93],[194,102,.98],[186,122,1],[196,116,.87]],
];

function drawGuardianPose(enemy, image) {
  let row = 0;
  let frame = Math.floor(enemy.pulse * 3.6) % 4;
  let y = -102 + (frame === 0 ? 3 : frame === 2 ? -3 : 0);
  if (enemy.state === "dying") {
    row = 3;
    frame = Math.min(3, Math.floor(enemy.stateTime / .31));
    y = -101 - enemy.stateTime * 12;
  } else if (enemy.state === "cast") {
    row = 1;
    frame = enemy.orbReleased ? (enemy.orbCastTime > .12 ? 2 : 3)
      : enemy.orbCastTime > SPIRIT_ORB_CAST_TIME - .18 ? 0 : 1;
    y = -102;
  } else if (enemy.materialized) {
    row = 2;
    const remaining = enemy.materializedTime;
    const age = (TUNNEL_GUARDIAN_MATERIALIZE_TIMES[enemy.roomIndex] || 3.2) - remaining;
    frame = remaining < .3 ? 3 : age < .22 ? 0 : Math.sin(age * 4) > .45 ? 1 : 2;
    y = frame === 1 ? -89 : frame === 3 ? -101 : -95;
  }
  const [cx, cy, scale] = guardianPivots[row][frame];
  const size = 172 / 352 * scale;
  ctx.drawImage(image, frame * 400, row * 368, 400, 368,
    -cx * size, y - cy * size, 400 * size, 368 * size);
}


function spectralPose(enemy) {
  const t = enemy.stateTime;
  if (enemy.stunTime > 0) return 0;
  switch (enemy.state) {
    case "spiritLungeWindup":
    case "spiritDiveTelegraph":
      return enemy.actionTime > t ? 4 : 5;
    case "spiritLunge":
    case "spiritDiveStrike":
      return 6;
    case "spiritLungeRecovery":
    case "spiritDiveRecovery":
      if (t < .28) return 7;
      break;
    case "attack":
      if (enemy.kind === "spirit") return 4 + Math.floor(enemy.pulse * 4) % 4;
      break;
  }
  const speed = enemy.boundEnragedTime > 0 ? 5 : 3.4;
  return [0,1,2,3,2,1][Math.floor(enemy.pulse * speed) % 6];
}

function drawSpectralBody(enemy, fallback, width, height, base) {
  if (!imageReady(spectralSheet)) {
    ctx.drawImage(fallback, -width / 2, -height + base, width, height);
    return;
  }
  const type = enemy.spiritVariant;
  const pose = spectralPose(enemy);
  const { row, pivots } = spectralRows[type];
  // Two distinct silhouettes share the dive cell.
  const sink = enemy.state === "spiritDiveTelegraph" && pose === 5 && enemy.actionTime < .32;
  const [cx, offset, scale] = sink ? [80, 32, 1.12] : pivots[pose];
  const size = height / 352 * scale;
  const lift = enemy.state === "dying" ? enemy.stateTime * 22 : 0;
  const split = type === "drowned" && pose === 6;
  const start = split ? 158 : 0;
  const sw = sink ? 158 : 352 - start;
  const source = [sink ? 704 : (pose % 4) * 352 + start, (row + (pose >= 4 ? 1 : 0)) * 368, sw, 368];
  const target = [(start - cx) * size, base - height - offset * size - lift, sw * size, 368 * size];
  ctx.drawImage(spectralSheet, ...source, ...target);
}

function drawSpiritPreview(time) {
  if (!imageReady(locationImages.lowerCatacomb)) return;
  ctx.drawImage(locationImages.lowerCatacomb, 0, 0, VIEW_W, VIEW_H);
  const t = time % 8;
  ctx.save();
  ctx.translate(640, 360);
  ctx.scale(1.55, 1.55);
  for (const [i, type] of ["burial","drowned","bound","guardian"].entries()) {
    const e = {kind:"spirit", spiritVariant:type, pulse:time + i * .6, x:camera.x - 300 + i*200,
      y:camera.y+80, dir:"down", state:"walk", stateTime:t, roomIndex:i};
    const dive = i === 1;
    const windup = dive ? TUNNEL_SPIRIT_DIVE_WINDUP : TUNNEL_SPIRIT_LUNGE_WINDUP;
    const strike = dive ? .38 : TUNNEL_SPIRIT_LUNGE_TIME;
    const age = t - 2.5;
    if (i === 3) {
      e.kind = "spiritGuardian";
      e.x -= 45;
      e.dirX = 1;
      e.roomIndex = 0;
      if (age >= 0 && age < SPIRIT_ORB_CAST_TIME) {
        e.state = "cast";
        e.orbCastTime = SPIRIT_ORB_CAST_TIME-age;
        e.orbReleased = e.orbCastTime <= .3;
      } else if (t >= 3.6 && t < 6) {
        e.state = "materialized";
        e.materialized = true;
        e.materializedTime = 6 - t;
      }
    } else if (age >= 0 && age < windup + strike + .72) {
      const phase = age < windup ? 0 : age < windup + strike ? 1 : 2;
      e.state = (dive ? ["spiritDiveTelegraph","spiritDiveStrike","spiritDiveRecovery"]
        : ["spiritLungeWindup","spiritLunge","spiritLungeRecovery"])[phase];
      e.stateTime = age - [0,windup,windup+strike][phase];
      e.actionTime = [windup,strike,.72][phase] - e.stateTime;
    } else if (t > 4.6) e.state = "attack";
    if (t > 6) {
      e.state = "dying";
      e.stateTime = t - 6;
    }
    drawZombie(e, time);
  }
  ctx.restore();
}


function drawWanderingSpirit(spirit, time) {
  const image = spirit.spiritVariant === "drowned"
    ? arenaImages.drownedEchoSpirit
    : spirit.spiritVariant === "bound"
      ? arenaImages.boundSoulSpirit
      : arenaImages.wanderingSpirit;
  if (!imageReady(image) || spirit.stateTime < 0) return;

  const x = Math.round(spirit.x - camera.x);
  const y = Math.round(spirit.y - camera.y);
  const bob = Math.sin(time * 3.4 + spirit.pulse * 0.7) * 5;
  const dying = spirit.state === "dying";
  const fade = dying ? clamp(1 - spirit.stateTime / 1.55, 0, 1) : 1;
  const drawH = 132 + (dying ? spirit.stateTime * 12 : 0);
  const drawW = drawH * (image.naturalWidth / image.naturalHeight);
  const flip = spirit.dir === "right" && spirit.facing < 0;
  const glowColor = spirit.spiritVariant === "bound" ? "#a164ff" : spirit.spiritVariant === "drowned" ? "#54e6d1" : "#73eaff";
  const diveFade = spirit.state === "spiritDiveTelegraph"
    ? clamp(spirit.actionTime / TUNNEL_SPIRIT_DIVE_WINDUP, 0.06, 1)
    : 1;
  const enraged = spirit.boundEnragedTime > 0;

  ctx.save();
  ctx.translate(x, y + bob);
  if (flip) ctx.scale(-1, 1);
  ctx.globalAlpha = (spirit.hit > 0 ? 0.96 : 0.78 + Math.sin(time * 5 + spirit.pulse) * 0.08) * fade * diveFade;
  ctx.filter = spirit.hit > 0 ? "brightness(1.75)" : enraged ? "brightness(1.28) saturate(1.35)" : "none";
  ctx.shadowColor = enraged ? "#e05cff" : glowColor;
  ctx.shadowBlur = spirit.hit > 0 || enraged ? 24 : 12;
  drawSpectralBody(spirit, image, drawW, drawH, 12);
  ctx.restore();
  if (spirit.state === "spiritLunge") {
    ctx.save();
    ctx.globalAlpha = 0.34;
    ctx.strokeStyle = glowColor;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x - (spirit.actionDirX || 0) * 18, y - 46 - (spirit.actionDirY || 0) * 18);
    ctx.lineTo(x - (spirit.actionDirX || 0) * 72, y - 46 - (spirit.actionDirY || 0) * 72);
    ctx.stroke();
    ctx.restore();
  }
  drawSpiritControlEffects(spirit, x, y + bob, time, 54);
}

function spectralGuardianProjectileImage(roomIndex) {
  if (roomIndex === 1) return arenaImages.spectralDrownedEcho;
  if (roomIndex === 2) return arenaImages.spectralBoundSoul;
  return arenaImages.spectralBoneLance;
}

function drawSpectralGuardian(guardian, time) {
  const image = arenaImages.spectralGuardian;
  if (!imageReady(image) || guardian.stateTime < 0) return;

  const x = Math.round(guardian.x - camera.x);
  const y = Math.round(guardian.y - camera.y);
  const bob = Math.sin(time * 2.4 + guardian.pulse) * 3;
  const dying = guardian.state === "dying";
  const fade = dying ? clamp(1 - guardian.stateTime / 1.8, 0, 1) : 1;
  const flip = guardian.dir === "right" && guardian.facing < 0;
  const warded = activeOrdinarySpiritCount() > 0 && !dying;
  const veiled = currentTunnelRoomIndex() >= 0 && !warded && !guardian.materialized && !dying;

  if (warded && imageReady(arenaImages.spectralGuardianWard)) {
    const shield = arenaImages.spectralGuardianWard;
    const pulse = 1 + Math.sin(time * 5.4) * 0.025;
    const drawH = 226 * pulse;
    const drawW = drawH * shield.naturalWidth / shield.naturalHeight;
    ctx.save();
    ctx.globalAlpha = 0.76;
    ctx.drawImage(shield, x - drawW / 2, y - 72 + bob - drawH / 2, drawW, drawH);
    ctx.restore();
  }

  if (veiled && imageReady(arenaImages.spectralGuardianWard)) {
    const shield = arenaImages.spectralGuardianWard;
    const pulse = 1 + Math.sin(time * 5.8) * 0.035;
    const drawH = 240 * pulse;
    const drawW = drawH * shield.naturalWidth / shield.naturalHeight;
    ctx.save();
    ctx.globalAlpha = 0.64;
    ctx.filter = "brightness(1.18) saturate(0.70) hue-rotate(-18deg)";
    ctx.drawImage(shield, x - drawW / 2, y - 72 + bob - drawH / 2, drawW, drawH);
    ctx.restore();
  }

  if (guardian.materialized && !dying && imageReady(arenaImages.spectralGuardianBinding)) {
    const ratio = clamp(guardian.materializedTime / (TUNNEL_GUARDIAN_MATERIALIZE_TIMES[guardian.roomIndex] || 3.2), 0, 1);
    const binding = arenaImages.spectralGuardianBinding;
    const pulse = 1 + Math.sin(time * 9) * 0.018;
    const drawH = (218 + ratio * 14) * pulse;
    const drawW = drawH * binding.naturalWidth / binding.naturalHeight;
    ctx.save();
    ctx.globalAlpha = 0.70 + (1 - ratio) * 0.14;
    ctx.drawImage(binding, x - drawW / 2, y - 70 + bob - drawH / 2, drawW, drawH);
    ctx.restore();
  }


  if (guardian.state === "cast" && !dying) {
    const charge = 1 - clamp(guardian.orbCastTime / SPIRIT_ORB_CAST_TIME, 0, 1);
    const castImage = spectralGuardianProjectileImage(guardian.roomIndex);
    const orbX = x + (guardian.dirX || -1) * (42 + charge * 8);
    const orbY = y - 78 + (guardian.dirY || 0) * 16 + bob;
    if (imageReady(castImage)) {
      const drawW = 42 + charge * 28;
      const drawH = drawW * castImage.naturalHeight / castImage.naturalWidth;
      ctx.save();
      ctx.translate(orbX, orbY);
      ctx.rotate(Math.atan2(guardian.dirY || 0, guardian.dirX || -1));
      ctx.globalAlpha = 0.48 + charge * 0.46;
      ctx.drawImage(castImage, -drawW * 0.58, -drawH / 2, drawW, drawH);
      ctx.restore();
    }
  }

  ctx.save();
  ctx.translate(x, y + bob);
  if (flip) ctx.scale(-1, 1);
  ctx.globalAlpha = (guardian.hit > 0 ? 0.98 : guardian.materialized ? 0.98 : 0.90) * fade;
  ctx.filter = guardian.hit > 0 ? "brightness(1.65)" : guardian.materialized ? "brightness(1.22) saturate(0.75)" : "none";
  drawGuardianPose(guardian, image);
  ctx.restore();
  drawSpiritControlEffects(guardian, x, y + bob, time, 72);
}

function drawSpiritControlEffects(spirit, x, y, time, bodyOffset) {
  if (spirit.stunTime > 0) {
    ctx.save();
    ctx.fillStyle = "#fff1a6";
    ctx.shadowColor = "#8ff4ff";
    ctx.shadowBlur = 10;
    for (let index = 0; index < 3; index += 1) {
      const angle = time * 3.8 + index * Math.PI * 2 / 3;
      const sx = x + Math.cos(angle) * 24;
      const sy = y - bodyOffset * 1.75 + Math.sin(angle) * 8;
      ctx.beginPath();
      ctx.arc(sx, sy, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function zombieSpriteSet(zombie) {
  if (zombie.kind === "boss") return bossZombieSprites;
  if (zombie.kind === "headmanBoss") return headmanBossSprites;
  if (zombie.kind === "mainNecromancer") return mainNecromancerSprites;
  if (zombie.kind === "pitchfork") return pitchforkZombieSprites;
  if (zombie.kind === "skeletonShield") return skeletonShieldSprites;
  if (zombie.kind === "skeletonArcher") return skeletonArcherSprites;
  if (zombie.kind === "deathKnight") return deathKnightSprites;
  if (zombie.kind === "arcaneKnight") return arcaneKnightSprites;
  return zombie.kind === "brute" ? fatZombieSprites : zombieSprites;
}

function completeBrutePoses(frames) {
  frames.blockDown = frames.block;
  // The rear-view rows omit the carried sprite. Reuse the same artwork from
  // the fall row and register it at the moving hand once during loading.
  const detail = frames.death[3].image;
  function layer(frame, x, y, angle, scale = 1) {
    const canvas = document.createElement("canvas");
    canvas.width = 448;
    canvas.height = 360;
    const g = canvas.getContext("2d");
    g.imageSmoothingEnabled = false;
    g.drawImage(frame.image, 48, 112);
    g.translate(x + 48, y + 112);
    g.rotate(angle);
    g.scale(scale, scale);
    g.drawImage(detail, 5, 191, 78, 38, -88, -13, 78, 38);
    frame.image = canvas;
    frame.width = canvas.width;
    frame.height = canvas.height;
    frame.anchorX += 48;
    frame.anchorY += 112;
    if (frame.eyes) frame.eyes = frame.eyes.map((p, i) => p + (i % 2 ? 112 : 48));
  }
  const offsets = [
    [frames.walkUp, [[247,147,2.55],[244,122,2.36],[244,149,2.55],[241,126,2.36]]],
    [frames.blockUp, [[264,122,2.81],[262,123,2.9],[264,120,2.81],[263,114,2.9]]],
    [frames.attackUp, [[265,181,2.84],[229,23,1.28],[283,75,2.04],[254,157,2.78]]],
    [frames.spawn.rise, [[73,207,0,1.5],[63,208,0,1.38],[78,209,0,1.1]]],
  ];
  for (const [row, points] of offsets) points.forEach((point, i) => layer(row[i], ...point));
  // Keep the foreground hand and blade in front of the raised knee.
  for (const i of [1, 3]) {
    const frame = frames.walkRight[i];
    const canvas = document.createElement("canvas");
    canvas.width = frame.width;
    canvas.height = frame.height;
    const g = canvas.getContext("2d");
    g.drawImage(frame.image, 0, 0);
    // Remove the old exposed tip before compositing the complete foreground pose.
    g.clearRect(196, 109, 71, 52);
    g.clearRect(207, 100, 60, 10);
    g.translate(i === 1 ? 103 : 102, 161);
    g.rotate(i === 1 ? 0 : -0.025);
    g.scale(1.25, 1.22);
    g.translate(-106, -150);
    g.beginPath();
    g.moveTo(89, 144);
    g.lineTo(115, 134);
    g.lineTo(119, 124);
    g.lineTo(128, 124);
    g.lineTo(131, 129);
    g.lineTo(211, 103);
    g.lineTo(207, 119);
    g.lineTo(189, 135);
    g.lineTo(137, 156);
    g.lineTo(140, 165);
    g.lineTo(119, 166);
    g.lineTo(89, 164);
    g.clip();
    g.drawImage(frames.blockRight[0].image, 0, 0);
    frame.image = canvas;
  }
}

function advanceBrutePose(brute, x, y, dt) {
  const lastStep = Math.floor(brute.walkDistance / 18);
  brute.walkDistance += Math.hypot(brute.x - x, brute.y - y);
  brute.footDustAge = lastStep !== Math.floor(brute.walkDistance / 18) ? 0 : (brute.footDustAge ?? 1) + dt;
  const close = Math.hypot(player.x - brute.x, player.y - brute.y) < 76;
  brute.reachTime = brute.state === "attack" && close ? brute.reachTime + dt : 0;
}

function currentBruteFrame(brute, sprites) {
  const flip = brute.dir === "right" && brute.facing < 0;
  const suffix = brute.dir === "up" ? "Up" : brute.dir === "right" ? "Right" : "Down";
  const walk = sprites["walk" + suffix];
  const guard = sprites["block" + suffix];
  const pose = (row, i) => ({ ...row[i], flip });
  const t = brute.stateTime;
  switch (brute.state) {
    case "fallen": return pose(sprites.death, 3);
    case "dying": return pose(sprites.death, t < 0.1 ? 0 : t < 0.23 ? 1 : t < 0.42 ? 2 : 3);
    case "bruteChargeWindup":
      return t < 0.16 ? pose(walk, 0) : pose(guard, 0);
    case "bruteCharge": return pose(guard, Math.floor(t * 12) % 4);
    case "bruteChargeRecovery":
      return pose(t < 0.32 ? guard : walk, 0);
    case "stunned": return pose(walk, 0);
  }
  if (brute.blockFlash > 0) return pose(guard, 0);
  if (brute.state === "attack" && brute.reachTime > 0) {
    const phase = brute.reachTime % 0.9;
    return pose(sprites["attack" + suffix], phase < 0.14 ? 0 : phase < 0.34 ? 1 : phase < 0.53 ? 2 : 3);
  }
  return pose(walk, Math.floor(brute.walkDistance / 9) % 4);
}

function drawBrutePreview(time) {
  if (!fatZombieSprites || !imageReady(mapImage)) return;
  ctx.drawImage(mapImage, 0, 0, VIEW_W, VIEW_H);
  const t = time % 13;
  const travel = Math.min(3, Math.max(0, t - 1.15)) * 24 +
    clamp(t - 6, 0, 0.55) * FAT_ZOMBIE_CHARGE_SPEED;
  const [stateName, start] = t < 1.15 ? ["spawning", 0] : t < 5.1 ? ["walk", 1.15] :
    t < 6 ? ["bruteChargeWindup", 5.1] : t < 6.55 ? ["bruteCharge", 6] :
    t < 8.3 ? ["bruteChargeRecovery", 6.55] : t < 10.1 ? ["attack", 8.3] : ["dying", 10.1];
  ctx.save();
  ctx.translate(640, 360);
  ctx.scale(1.55, 1.55);
  for (const [dir, facing, x, y, dx, dy] of [
    ["right", 1, -365, 95, 1, 0], ["right", -1, 365, -60, -1, 0],
    ["down", 1, -62, -132, 0, 1], ["up", 1, 62, 181, 0, -1],
  ]) {
    const age = t - start;
    drawZombie({kind: "brute", dir, facing, x: camera.x + x + dx * travel, y: camera.y + y + dy * travel,
      scale: FAT_ZOMBIE_SCALE, shadowW: 72, state: stateName, stateTime: age,
      walkDistance: travel, reachTime: age, blockFlash: t > 4.15 && t < 4.65 ? 0.28 : 0,
      actionTime: (stateName === "bruteChargeWindup" ? FAT_ZOMBIE_CHARGE_WINDUP : FAT_ZOMBIE_CHARGE_RECOVERY) - age,
      lastChargeDuration: 0.55, footDustAge: t < 4.15 ? age % 0.75 : 1,
      dirX: dx, dirY: dy, chargeDirX: dx, chargeDirY: dy}, time);
  }
  ctx.restore();
}

function advanceFarmerPose(zombie, distance, range, dt) {
  zombie.walkDistance += distance;
  // Start the visual swing about one cycle before contact, without changing damage.
  zombie.gestureTime = range < FARMER_SWING_PREVIEW_RANGE ? (zombie.gestureTime + dt) % 0.9 : 0;
}

function drawFarmerPreview(time) {
  if (!pitchforkZombieSprites || !imageReady(locationImages.daskwoodBarn)) return;
  ctx.drawImage(locationImages.daskwoodBarn, 0, 0, VIEW_W, VIEW_H);
  const cycle = time % 16;
  const returning = cycle >= 10;
  const travel = (returning ? 16 - cycle : Math.min(6, cycle)) * PITCHFORK_ZOMBIE_WALK_SPEED;
  const swingStart = 6 - (FARMER_SWING_PREVIEW_RANGE - 36) / PITCHFORK_ZOMBIE_WALK_SPEED;
  const attacking = cycle >= swingStart && !returning;
  const facingX = returning ? -1 : 1;
  const examples = [
    ["right", facingX, 350 + travel, 380], ["right", -facingX, 930 - travel, 380],
    [returning ? "up" : "down", 1, 422, 210 + travel],
    [returning ? "down" : "up", 1, 858, 565 - travel],
  ];
  ctx.save();
  ctx.translate(640, 360);
  ctx.scale(1.65, 1.65);
  ctx.translate(-640, -360);
  examples.forEach(([dir, facing, x, y], i) => {
    const farmer = { kind: "pitchfork", stateTime: time, state: attacking ? "attack" : "walk",
      dir, facing, x: x + camera.x, y: y + camera.y, scale: PITCHFORK_ZOMBIE_SCALE,
      shadowW: 70, walkDistance: (returning ? 408 - travel : travel) + i * 11,
      gestureTime: attacking ? (cycle - swingStart) % 0.9 : 0 };
    drawZombie(farmer, time);
  });
  ctx.restore();
}

function drawShamblerEyes(frame, x, y, scale, time) {
  if (!frame.eyes) return;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = 0.88 + 0.1 * Math.sin(time * 3.4);
  for (let i = 0; i < frame.eyes.length; i += 2) {
    const cx = x + (frame.eyes[i] - frame.anchorX) * scale * (frame.flip ? -1 : 1);
    const cy = y + (frame.eyes[i + 1] - frame.anchorY) * scale;
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 3.6);
    glow.addColorStop(0, "#ffb449");
    glow.addColorStop(0.28, "#ff3900cf");
    glow.addColorStop(1, "#ff100000");
    ctx.fillStyle = glow;
    ctx.fillRect(cx - 4, cy - 4, 8, 8);
  }
  ctx.restore();
}

function drawShamblerPreview(time) {
  if (!zombieSprites || !imageReady(mapImage)) return;
  ctx.drawImage(mapImage, 0, 0, VIEW_W, VIEW_H);
  ctx.save();
  ctx.translate(640, 360);
  ctx.scale(1.65, 1.65);
  const t = time % 8;
  const distance = clamp(t - 1.15, 0, 5) * ZOMBIE_WALK_SPEED;
  for (const [dir, facing, x, y] of [
    ["right", 1, -280 + distance, 0], ["right", -1, 280 - distance, 0],
    ["down", 1, -47, -105 + distance], ["up", 1, 47, 150 - distance],
  ]) {
    const rising = t < 1.15;
    if (!rising && t < 3.55) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, (3.55 - t) / 0.75);
      drawSpriteFrame(zombieSprites.spawn.hole, x - (dir === "right" ? facing * distance : 0),
        y + 3 + (dir === "up" ? distance : dir === "down" ? -distance : 0), ZOMBIE_SCALE);
      ctx.restore();
    }
    drawZombie({kind: "normal", x: x + camera.x, y: y + camera.y, dir, facing,
      state: rising ? "spawning" : t > 6.15 ? "attack" : "walk", stateTime: t,
      reachTime: Math.max(0, t - 6.15), walkDistance: distance, pulse: t, scale: ZOMBIE_SCALE, shadowW: 50}, time);
  }
  ctx.restore();
}

function drawCommanderPreview(time) {
  if (!bossZombieSprites || !imageReady(mapImage)) return;
  ctx.drawImage(mapImage, 0, 0, VIEW_W, VIEW_H);
  const t = time % 17;
  const phases = [
    [0,"walk"], [3,"block"], [3.6,"stunned"], [4.1,"bossCleaveWindup"],
    [4.72,"bossCleave"], [5.14,"bossRecovery"], [5.74,"bossSlamWindup"],
    [6.89,"bossRecovery"], [8.24,"summon"], [9.59,"bossRecovery"],
    [11.04,"bossExhausted"], [12.6,"walk"], [14,"dying"], [17,"end"],
  ];
  const i = phases.findIndex(([start]) => start > t) - 1;
  const [start, name] = phases[i];
  const age = t - start, duration = phases[i+1][0] - start;
  const dist = Math.min(3, t) * 36 + clamp(t - 4.72, 0, 0.42) * 145 + clamp(t - 12.6, 0, 1.4) * 52;
  ctx.save();
  ctx.translate(640, 360);
  ctx.scale(1.3, 1.3);
  for (const [dir, facing, x, y, dx, dy] of [
    ["right",1,-414,-50,1,0], ["right",-1,414,155,-1,0],
    ["down",1,-62,-128,0,1], ["up",1,62,213,0,-1],
  ]) {
    drawZombie({kind:"boss", dir, facing, x:camera.x + x + dx * dist, y:camera.y + y + dy * dist,
      state:name === "block" ? "walk" : name, stateTime:age, actionDuration:duration,
      actionTime:duration - age, recoveringFrom:phases[i-1]?.[1], blockFlash:name === "block" ? 1 : 0,
      stepX:camera.x + x + dx * dist, stepY:camera.y + y + dy * dist,
      stepTime:t - (dist % 24) / 48, dirX:dx, dirY:dy,
      walkDistance:dist, scale:BOSS_ZOMBIE_SCALE, shadowW:100, pulse:t, enraged:t >= 12.6}, time);
  }
  ctx.restore();
}

function commanderFrame(boss, sprites) {
  const suffix = boss.dir === "right" ? "Right" : boss.dir === "up" ? "Up" : "Down";
  const flip = suffix === "Right" && boss.facing < 0;
  const guard = sprites["block" + suffix];
  const attack = sprites["attack" + suffix];
  const pose = (row, i) => ({ ...row[i], flip });
  const age = boss.stateTime;
  const progress = 1 - boss.actionTime / (boss.actionDuration || 1);
  switch (boss.state) {
    case "fallen": return sprites.death[3];
    case "dying": return sprites.death[age < 0.13 ? 0 : age < 0.29 ? 1 : age < 0.44 ? 2 : 3];
    case "summon":
      return sprites.summon[progress < 0.18 ? 0 : progress < 0.43 ? 1 : progress < 0.70 ? 2 : 3];
    case "bossCleaveWindup": return pose(attack, progress < 0.42 ? 0 : 1);
    case "bossCleave": return pose(attack, progress < 0.63 ? 2 : 3);
    case "bossSlamWindup": return pose(attack, progress < 0.28 ? 0 : 1);
    case "bossRecovery":
      if (boss.recoveringFrom === "summon" && age < 0.36) return sprites.summon[age < 0.16 ? 2 : 1];
      if (boss.recoveringFrom === "bossSlamWindup" && age < 0.44) return pose(attack, age < 0.14 ? 2 : 3);
      if (boss.recoveringFrom === "bossCleave" && age < 0.16) return pose(attack, 3);
      return pose(guard, 0);
    case "bossExhausted": return pose(guard, progress < 0.9 ? 3 : 0);
    case "stunned": return pose(guard, 2);
  }
  if (boss.blockFlash > 0) return pose(guard, 1);
  if (boss.hit > 0.08) return pose(guard, 2);
  const walk = sprites["walk" + suffix];
  const index = Math.floor((boss.walkDistance || 0) / 48 * walk.length) % walk.length;
  return { ...walk[index], flip: suffix === "Right" && !flip };
}

function skeletonFrame(enemy, sprites) {
  const side = enemy.dir === "right";
  const direction = side ? "Right" : enemy.dir === "up" ? "Up" : "Down";
  const pose = (group, i) => ({ ...sprites[group][i], flip: side && enemy.facing < 0 });
  const t = enemy.stateTime;
  if (enemy.state === "dying" || enemy.state === "fallen") {
    return pose("death", enemy.state === "fallen" ? 3 : t < .13 ? 0 : t < .34 ? 1 : t < .55 ? 2 : 3);
  }
  if (enemy.kind === "skeletonShield") {
    if (enemy.state === "shieldAttackWindup") {
      return pose("attack" + direction, enemy.actionTriggered ? 2 : t < .17 ? 0 : 1);
    }
    if (enemy.state === "shieldAttackRecovery" && t < .32) return pose("attack" + direction, 3);
    if (enemy.state === "stunned" || enemy.blockFlash > 0) {
      return pose("block" + direction, enemy.state === "stunned" || enemy.blockFlash > .13 ? 2 : 3);
    }
    if (enemy.state === "guard" || enemy.state === "shieldAttackRecovery") {
      return pose("block" + direction, Math.sin(enemy.pulse * 2) > .55 ? 0 : 1);
    }
  } else if (enemy.state === "attack") {
    // The shot resets stateTime. Keep the release visible before lowering the bow.
    const shot = enemy.shotCooldown;
    return pose("attack" + direction, t < .23 && shot > 2 ? 3 : shot > 1 ? 0 : shot > .42 ? 1 : 2);
  }
  const step = Math.floor(enemy.walkDistance / 12) % 4;
  return pose("walk" + direction, enemy.backStep ? (4 - step) % 4 : step);
}

function drawSkeletonPreview(time) {
  if (!skeletonShieldSprites || !skeletonArcherSprites || !imageReady(locationImages.cryptAmbush)) return;
  ctx.drawImage(locationImages.cryptAmbush, 0, 0, VIEW_W, VIEW_H);
  const t = time % 10;
  for (const [dir, facing, x, dx, dy] of [["right",1,130,1,0],["down",1,510,0,1],["up",1,770,0,-1],["right",-1,1150,-1,0]]) {
    for (const shield of [true,false]) {
      const dist = Math.min(t, 2.8) * 55;
      const e = { kind:shield ? "skeletonShield" : "skeletonArcher", dir, facing, pulse:t,
        x:camera.x+x+dx*dist, y:camera.y+(shield ? 280 : 550)+dy*(dist-77),
        state:"walk", stateTime:t, shadowW:82, scale:.61, walkDistance:dist };
      if (t >= 7.5) {
        e.state = "dying";
        e.stateTime = t - 7.5;
      } else if (t >= 2.8 && shield) {
        const age = t - 4.2;
        e.blockFlash = t > 3.4 ? 3.72 - t : 0;
        e.state = age < 0 ? "guard" : age < SKELETON_SHIELD_ATTACK_WINDUP ? "shieldAttackWindup" :
          age < SKELETON_SHIELD_ATTACK_WINDUP + SKELETON_SHIELD_ATTACK_RECOVERY ? "shieldAttackRecovery" : "stunned";
        e.stateTime = age < 0 ? t : age < SKELETON_SHIELD_ATTACK_WINDUP ? age : age - SKELETON_SHIELD_ATTACK_WINDUP;
        e.actionTriggered = age >= SKELETON_SHIELD_ATTACK_WINDUP - .22;
        e.stunTime = e.state === "stunned" ? 1 : 0;
      } else if (t >= 2.8) {
        e.state = "attack";
        e.stateTime = (t - 1.4) % SKELETON_ARCHER_SHOT_COOLDOWN;
        e.shotCooldown = SKELETON_ARCHER_SHOT_COOLDOWN - e.stateTime;
      }
      drawZombie(e,time);
    }
  }
}

function advanceBarracksPose(enemy, x, y) {
  const dx = enemy.x - x, dy = enemy.y - y;
  const distance = Math.hypot(dx, dy);
  const previous = enemy.walkDistance;
  enemy.walkDistance += distance;
  enemy.backStep = !enemy.dodgeTime && dx * enemy.dirX + dy * enemy.dirY < 0;
  if (enemy.kind !== "deathKnight" || !distance) return;
  const stride = enemy.state === "charge" ? 86 : 32;
  if (Math.floor(previous / stride) !== Math.floor(enemy.walkDistance / stride)) {
    enemy.stepTime = enemy.pulse;
    enemy.stepX = enemy.x;
    enemy.stepY = enemy.y;
  }
}

function barracksFrame(enemy, sprites) {
  const side = enemy.dir === "right";
  const direction = side ? "Right" : enemy.dir === "up" ? "Up" : "Down";
  const pose = (group, i, flip = side && enemy.facing < 0) => ({ ...sprites[group][i], flip });
  const t = enemy.stateTime;
  switch (enemy.state) {
    case "fallen":
    case "dying": return pose("fall", t < .15 ? 0 : t < .38 ? 1 : t < .59 ? 2 : 3);
    case "revive": return pose("fall", t < .16 ? 3 : t < .41 ? 2 : t < .68 ? 1 : 0);
    case "resurrect": return pose("ritual", Math.min(3, Math.floor(t / .18)));
    case "chargeWindup":
      return pose("brace", Math.min(3, Math.floor(t / .105)));
    case "charge":
      return side ? pose("rush", Math.floor(t * 12) % 4) : pose("walk" + direction, Math.floor(t * 12) % 4);
    case "chargeRecovery":
      return pose("brace", t < .2 ? 3 : t < .6 ? 2 : t < 1.4 ? 1 : 0);
    case "melee":
    case "castWeb":
    case "castFrost": {
      const group = enemy.state === "castWeb" ? "web" : "attack" + direction;
      const index = enemy.actionTriggered ? (enemy.actionTime < .13 ? 3 : 2) : t < .17 ? 0 : 1;
      return pose(group, index);
    }
  }
  const step = Math.floor(enemy.walkDistance / (enemy.dodgeTime > 0 ? 22 : 16)) % 4;
  return pose("walk" + direction, enemy.backStep ? (4 - step) % 4 : step);
}

function drawBarracksPreview(time) {
  if (!deathKnightSprites || !arcaneKnightSprites || !imageReady(locationImages.deadBarracks)) return;
  ctx.drawImage(locationImages.deadBarracks, 0, 0, VIEW_W, VIEW_H);
  const phases = [
    [2.6,"walk","walk"], [.68,"melee","castFrost"], [.42,"chargeWindup","walk"],
    [.78,"charge","castWeb"], [2,"chargeRecovery","walk"], [1.5,"fallen","walk"],
    [.82,"revive","resurrect"], [1.8,"walk","fallen"], [.68,"melee","fallen"], [1.8,"fallen","fallen"],
  ];
  const cycle = time % phases.reduce((sum, p) => sum + p[0], 0);
  let age = cycle;
  let i = 0;
  while (age >= phases[i][0]) age -= phases[i++][0];
  for (const [dir, facing, x] of [["right",1,135],["down",1,530],["up",1,775],["right",-1,1145]]) {
    for (const knight of [true,false]) {
      const name = phases[i][knight ? 1 : 2];
      const span = name === "castWeb" ? .86 : name === "castFrost" ? .72 : phases[i][0];
      const t = !knight && i > 7 ? 2 : age;
      const approach = Math.min(cycle, 2.6) * 49;
      const dx = dir === "right" ? facing : 0;
      const dy = dir === "down" ? 1 : dir === "up" ? -1 : 0;
      const dist = approach + (knight ? (i === 3 ? age * 125 : i > 3 ? 98 : 0) : 0);
      drawZombie({kind:knight ? "deathKnight" : "arcaneKnight", state:name, dir, facing,
        x:camera.x+x+dist*dx, y:camera.y+(knight ? 265 : 570)+(dist-105)*dy*.65,
        scale:knight ? .54 : .5, shadowW:90, pulse:time, stateTime:t, walkDistance:approach + (name === "walk" && i > 0 ? t * 64 : 0),
        actionTime:span-t, actionTriggered:span-t <= (knight ? .24 : .28), enraged:knight && i>=7}, time);
    }
  }
}

function necromancerFrame(boss, sprites) {
  if (boss.throneTime != null) {
    const t = boss.throneTime;
    if (t < .92) return sprites.rise[t === 0 ? 0 : t < .24 ? 1 : t < .48 ? 2 : 3];
    return sprites.hoverDown[0];
  }
  const side = boss.dir === "right";
  const direction = side ? "Right" : boss.dir === "up" ? "Up" : "Down";
  const pose = (group, index) => ({ ...sprites[group][index], flip: side && boss.facing < 0 });
  const t = boss.stateTime;
  switch (boss.state) {
    case "dying": return pose("death", t < .21 ? 0 : t < .48 ? 1 : t < .80 ? 2 : 3);
    case "stunned": {
      const total = boss.materialized ? NECROMANCER_VEIL_STUN_TIME : NECROMANCER_LIFE_DRAIN_INTERRUPT_STUN;
      const age = total - boss.stunTime;
      return pose("stun", boss.stunTime < .35 ? 3 : age < .17 ? 0 : age < .45 ? 1 : 2);
    }
    case "soulSpear":
      // The veil reuses the spear state for its third action, the radial wave.
      if (boss.attackSequenceIndex === 2) return pose("burst", t < .2 ? 0 : t < .64 ? 1 : t < 1 ? 2 : 3);
      return pose("spear" + direction, t < .22 ? 0 : t < NECROMANCER_SOUL_SPEAR_WARNING - .14 ? 1 : 2);
    case "graveHands":
      return pose("grave", boss.actionTriggered ? (boss.actionTime < .12 ? 3 : 2) : t < .2 ? 0 : 1);
    case "lifeDrain":
      return pose("drain", boss.actionTime < .33 ? 3 : t < .28 ? 0 : 1 + Math.floor(t * 3) % 2);
    case "soulBurst":
      return pose("burst", t < .34 ? 0 : t < 1.12 ? 1 : boss.actionTime > .32 ? 2 : 3);
  }
  if (boss.releaseTime > 0) return pose(boss.releasePose, 3);
  return pose("hover" + direction, Math.floor(boss.pulse * 3.6) % 4);
}

function drawNecromancerPreview(time) {
  if (!mainNecromancerSprites || !imageReady(locationImages.necromancerHall)) return;
  ctx.drawImage(locationImages.necromancerHall, 0, 0, VIEW_W, VIEW_H);
  const phases = [
    ["walk",2.6],["soulSpear",NECROMANCER_SOUL_SPEAR_CAST],["release",.7],
    ["graveHands",NECROMANCER_GRAVE_HANDS_CAST],["walk",.6],["soulBurst",NECROMANCER_SOUL_BURST_CAST],
    ["walk",.7],["lifeDrain",NECROMANCER_LIFE_DRAIN_CAST],["stunned",NECROMANCER_LIFE_DRAIN_INTERRUPT_STUN],
    ["walk",.7],["soulSpear",1.2,2],["dying",2.9],
  ];
  let age = time % phases.reduce((sum,p)=>sum+p[1],0);
  for (const [name,duration,attack] of phases) {
    if (age >= duration) { age -= duration; continue; }
    for (const [x,dir,facing] of [[172,"right",1],[482,"down",1],[798,"up",1],[1108,"right",-1]]) {
      const left = duration - age;
      drawZombie({kind:"mainNecromancer", x:camera.x+x, y:camera.y+480, dir, facing,
        state:name, stateTime:age, actionTime:left, stunTime:name==="stunned"?left:0, pulse:time,
        releaseTime:name==="release" ? .17-age : 0, releasePose:"spear"+dir[0].toUpperCase()+dir.slice(1),
        attackSequenceIndex:attack, actionTriggered:left<=.3, scale:.85, shadowW:110}, time);
    }
    break;
  }
}

function currentZombieFrame(zombie, sprites) {
  if (zombie.kind === "mainNecromancer") return necromancerFrame(zombie, sprites);
  if (zombie.kind === "deathKnight" || zombie.kind === "arcaneKnight") return barracksFrame(zombie, sprites);
  if (zombie.kind === "skeletonShield" || zombie.kind === "skeletonArcher") return skeletonFrame(zombie, sprites);
  if (zombie.kind === "headmanBoss") return currentHeadmanBossFrame(zombie, sprites);

  if (zombie.state === "spawning") {
    if (sprites.spawn?.rise) {
      const t = zombie.stateTime;
      if (t >= 1.06) return sprites.walkDown[0];
      return sprites.spawn.rise[t < 0.22 ? 0 : t < 0.48 ? 1 : t < 0.78 ? 2 : 3];
    }
    return sprites.spawn?.head || sprites.walkDown?.[0];
  }

  if (zombie.kind === "boss") return commanderFrame(zombie, sprites);
  if (zombie.kind === "brute") return currentBruteFrame(zombie, sprites);

  if (zombie.state === "dying") {
    return zombie.stateTime < 0.42 ? sprites.death[0] : sprites.death[1];
  }

  if (zombie.state === "fallen") return sprites.death[1];

  if (zombie.kind === "boss" && zombie.state === "bossExhausted" && sprites.hit?.length) {
    return { ...sprites.hit[0], flip: zombie.dir === "right" && zombie.facing < 0 };
  }


  if (zombie.state === "summon" && sprites.summon) {
    const index = Math.floor(zombie.pulse * 4) % sprites.summon.length;
    return sprites.summon[index];
  }

  if (zombie.blockFlash > 0 && sprites.block) {
    const frames = zombie.dir === "up" && sprites.blockUp
      ? sprites.blockUp
      : zombie.dir === "right" && sprites.blockRight
        ? sprites.blockRight
        : sprites.blockDown || sprites.block;
    const index = Math.floor(zombie.pulse * 5) % frames.length;
    return { ...frames[index], flip: zombie.dir === "right" && zombie.facing < 0 };
  }

  if (zombie.kind === "pitchfork") {
    const flip = zombie.dir === "right" && zombie.facing < 0;
    if (zombie.state === "attack" && zombie.gestureTime > 0) {
      const frames = directionalEnemyAttackFrames(zombie, sprites);
      const t = zombie.gestureTime;
      return { ...frames[t < 0.31 ? 0 : t < 0.51 ? 1 : 2], flip };
    }
    const frames = zombie.dir === "up" ? sprites.walkUp :
      zombie.dir === "right" ? sprites.walkRight : sprites.walkDown;
    const phase = (zombie.walkDistance % 44) / 44;
    const index = phase < 0.29 ? 0 : phase < 0.5 ? 1 : phase < 0.8 ? 2 : 3;
    return { ...frames[index], flip };
  }

  if (zombie.kind === "normal") {
    if (zombie.state === "attack" && zombie.reachTime > 0) {
      const frames = directionalEnemyAttackFrames(zombie, sprites);
      const t = zombie.reachTime % 0.9;
      const index = t < 0.13 ? 0 : t < 0.36 ? 1 : t < 0.54 ? 2 : t < 0.78 ? 3 : 0;
      return { ...frames[index], flip: zombie.dir === "right" && zombie.facing < 0 };
    }
    const frames = zombie.dir === "right" ? sprites.walkRight :
      zombie.dir === "up" ? sprites.walkUp : sprites.walkDown;
    const phase = ((zombie.walkDistance || 0) % 46) / 46;
    return { ...frames[Math.floor(phase * frames.length)], flip: zombie.dir === "right" && zombie.facing < 0 };
  }

  if (zombie.state === "attack") {
    const frames = zombie.dir === "up"
      ? sprites.attackUp
      : zombie.dir === "right"
        ? sprites.attackRight || sprites.attack
        : sprites.attackDown || sprites.attack;
    const index = Math.floor(zombie.pulse * 5) % frames.length;
    return { ...frames[index], flip: zombie.dir === "right" && zombie.facing < 0 };
  }

  let frames = sprites.walkDown;
  let flip = false;
  if (zombie.dir === "up") frames = sprites.walkUp;
  if (zombie.dir === "right") {
    frames = sprites.walkRight;
    flip = zombie.facing < 0;
  }
  const index = Math.floor(zombie.pulse * 6) % frames.length;
  return { ...frames[index], flip };
}

function directionalEnemyAttackFrames(enemy, sprites) {
  if (enemy.dir === "up") return sprites.attackUp;
  if (enemy.dir === "right") return sprites.attackRight || sprites.attack;
  return sprites.attackDown || sprites.attack;
}


function drawHeadmanPreview(time) {
  const hall = locationImages.daskwoodTownHall;
  if (!imageReady(hall) || !headmanBossSprites) return;
  ctx.drawImage(hall, 0, 0, VIEW_W, VIEW_H);
  const phases = [["idle",2],["walk",3],["knife",.92],["idle",.5],["melee",.72],
    ["idle",.5],["aoe",1.05],["summon",HEADMAN_SUMMON_CAST_TIME],["ritualStunned",2],["dying",3.1]];
  let age = time % phases.reduce((n,p) => n+p[1],0);
  for (const [state,duration] of phases) {
    if (age >= duration) { age -= duration; continue; }
    for (const [dir,facing,x,dx,dy] of [["right",1,230,1,0],["down",1,640,0,1],["up",-1,1010,0,-1]]) {
      const dist = state === "walk" ? age * 54 : state === "idle" && duration === 2 ? 0 : 162;
      drawZombie({kind:"headmanBoss", state, dir, facing, stateTime:age, actionTime:duration-age,
        recoveryTime:duration-age, walkDistance:dist, pulse:time, scale:.79, shadowW:126,
        x:camera.x+x+dx*dist, y:camera.y+440+dy*(dist-81)},time);
    }
    break;
  }
}

function currentHeadmanBossFrame(boss, sprites) {
  const t = boss.stateTime;
  const pose = (frames, i, flip = boss.facing < 0) => ({ ...frames[i], flip });
  // Match contact to the remaining action timers in updateHeadmanBoss.
  const strike = (frames, windup, impact) => pose(frames,
    boss.actionTime <= impact / 2 ? 3 : boss.actionTime <= impact ? 2 : t < windup ? 0 : 1);
  switch (boss.state) {
    case "dying": return pose(sprites.fall, t < .1 ? 0 : t < .32 ? 1 : t < .65 ? 2 : 3);
    case "ritualStunned":
      return pose(sprites.hurt, boss.recoveryTime < .25 ? 2 : t < .17 ? 1 : t < .43 ? 2 : 3);
    case "knife": return strike(sprites.knife,.28,.30);
    case "melee": return strike(sprites.sweep,.23,.20);
    case "aoe": return strike(sprites.slam,.32,.28);
    case "summon":
      return pose(sprites.ritual, t < .3 ? 0 : t < .68 ? 1 :
        (boss.actionTime > 0 && boss.actionTime <= .34) ? 3 : 2 + Math.floor(t * 3) % 2);
  }
  if (boss.hit > 0) return pose(sprites.hurt, 0);
  if (boss.standing || boss.state === "idle") return pose(sprites.idle, Math.floor(boss.pulse * 3) % 4);
  const frames = boss.dir === "up" ? sprites.walkUp : boss.dir === "right" ? sprites.walkRight : sprites.walkDown;
  return pose(frames, Math.floor(boss.walkDistance / 11) % 4, boss.dir === "right" && boss.facing < 0);
}

function drawSpriteFrame(frame, x, y, scale, flip = false) {
  ctx.save();
  ctx.translate(x, y);
  if (flip) ctx.scale(-1, 1);
  ctx.drawImage(
    frame.image,
    -frame.anchorX * scale,
    -frame.anchorY * scale,
    frame.image.width * scale,
    frame.image.height * scale
  );
  ctx.restore();
}

function drawPlayer(silhouetteOnly = false) {
  if (!miriel) return;

  const frame = currentPlayerFrame();
  const x = Math.round(player.x - camera.x);
  const y = Math.round(player.y - camera.y);

  if (!silhouetteOnly) {
    ctx.save();
    ctx.globalAlpha = 0.34;
    drawPixelEllipse(x - 26, y - 7, 52, 14, "#07100a");
    ctx.restore();
  }

  if (playerDeath.active && imageReady(arenaImages.mirielDeathSheet)) {
    if (!silhouetteOnly) drawPlayerDeathFrame(x, y);
    return;
  }

  if (!silhouetteOnly) {
    if (player.powerShotCastTime > 0) {
      drawPowerShotChargeAura(x, y);
    }
    if (player.healFlash > 0) {
      drawMagicFlaskHealAura(x, y);
    }
  }

  ctx.save();
  ctx.translate(x, y);
  if (frame.flip) ctx.scale(-1, 1);
  if (isTwinBladesCombat()) ctx.filter="saturate(.76) brightness(.83)";
  ctx.drawImage(
    frame.image,
    -frame.anchorX * PLAYER_SCALE,
    -frame.anchorY * PLAYER_SCALE,
    frame.image.width * PLAYER_SCALE,
    frame.image.height * PLAYER_SCALE
  );
  ctx.restore();
  if (!silhouetteOnly) drawPlayerHitEffect(x, y);
}

function drawPlayerDeathFrame(x, y) {
  const image = arenaImages.mirielDeathSheet;
  const progress = clamp(playerDeath.timer / PLAYER_DEATH_ANIMATION_DURATION, 0, 1);
  const frameIndex = Math.min(4, Math.floor(progress * 5));
  const sourceX = Math.floor(frameIndex * image.naturalWidth / 5);
  const sourceRight = Math.floor((frameIndex + 1) * image.naturalWidth / 5);
  const sourceW = sourceRight - sourceX;
  const drawH = 128;
  const drawW = drawH * sourceW / image.naturalHeight;
  ctx.save();
  ctx.translate(x, y);
  if (player.facing < 0) ctx.scale(-1, 1);
  ctx.drawImage(
    image,
    sourceX,
    0,
    sourceW,
    image.naturalHeight,
    -drawW / 2,
    -drawH * 0.78,
    drawW,
    drawH
  );
  ctx.restore();
}

function drawPlayerHitEffect(x, y) {
  if (player.hurtEffectTime <= 0) return;
  const kind = player.hurtEffectKind || "physical";
  const image = kind === "frost"
    ? arenaImages.mirielHitFrost
    : kind === "spectral"
      ? arenaImages.mirielHitSpectral
      : arenaImages.mirielHitPhysical;
  if (!imageReady(image)) return;

  const progress = 1 - clamp(player.hurtEffectTime / 0.34, 0, 1);
  const baseWidth = kind === "physical" ? 92 : kind === "frost" ? 118 : 108;
  const drawW = baseWidth * (0.78 + progress * 0.42);
  const drawH = drawW * image.naturalHeight / image.naturalWidth;
  ctx.save();
  ctx.globalAlpha = clamp(player.hurtEffectTime / 0.26, 0, 1) * 0.94;
  if (kind !== "physical") ctx.globalCompositeOperation = "lighter";
  ctx.drawImage(image, x - drawW / 2, y - 48 - drawH / 2, drawW, drawH);
  ctx.restore();
}

function currentPlayerFrame() {
  if (player.powerShotCastTime > 0) {
    const progress = clamp(1 - player.powerShotCastTime / POWER_SHOT_CAST_TIME, 0, 1);
    const chargeMax = Math.min(3, miriel.shoot.length - 1);
    const index = Math.min(chargeMax, Math.floor(progress * (chargeMax + 1)));
    const frame = miriel.shoot[Math.max(0, index)];
    return { ...frame, flip: player.shotAimX < -0.15 };
  }

  const shooting = player.shootClock > 0;
  if (shooting) {
    const dur = player.shootDuration || 0.32;
    const progress = clamp(1 - player.shootClock / dur, 0, 1);
    const seq = player.shootFromCharge && miriel.shoot.length >= 6
      ? [3, 4, 4, 5]
      : miriel.shoot.map((_, i) => i);
    const index = seq[Math.min(seq.length - 1, Math.floor(progress * seq.length))];
    const frame = miriel.shoot[Math.max(0, index)];
    return { ...frame, flip: player.shotAimX < -0.15 };
  }

  let group = player.dir;
  let flip = false;
  if (group === "left" && !miriel.left?.length) {
    group = "right";
    flip = true;
  } else if (group === "right") {
    if (player.facing < 0 && miriel.left?.length) {
      group = "left";
      flip = false;
    } else if (player.facing < 0) {
      flip = true;
    }
  } else if (group === "downRight" || group === "upRight") {
    const leftGroup = group === "upRight" ? "upLeft" : "downLeft";
    if (player.facing < 0 && miriel[leftGroup]?.length) {
      group = leftGroup;
      flip = false;
    } else if (miriel[group]?.length) {
      flip = player.facing < 0;
    } else {
      group = group === "upRight" ? "up" : "down";
      flip = false;
    }
  }
  const frames = miriel[group] || miriel.down;
  const moving = state.combatCinematic === "barracksVictory" ? player.moveClock>0 :
    controls.left || controls.right || controls.up || controls.down;
  if (!moving && miriel[group]) return armorRestFrame(miriel, group, flip, player.combatRest || 0);
  const walkFps = frames.length > 6 ? 8 * (frames.length / 6) : 8;
  const index = moving ? Math.floor(player.moveClock * walkFps) % frames.length : 0;
  return { ...frames[index], flip };
}

function drawPowerShotChargeAura(x, y) {
  const image = arenaImages.mirielPowerShotChargeSheet;
  if (!imageReady(image)) return;
  const preview = developerScene === "cryptPlayerFxPower";
  const progress = preview
    ? (performance.now() % 720) / 720
    : clamp(1 - player.powerShotCastTime / POWER_SHOT_CAST_TIME, 0, 1);
  const frameIndex = preview
    ? Math.floor(performance.now() / 180) % 4
    : Math.min(3, Math.floor(progress * 4));
  const column = frameIndex % 2;
  const row = Math.floor(frameIndex / 2);
  const cellW = image.naturalWidth / 2;
  const cellH = image.naturalHeight / 2;
  const drawH = 92 + progress * 8;
  const drawW = drawH * cellW / cellH;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = 0.68 + progress * 0.20;
  ctx.translate(x, y);
  if (player.powerShotAimX < -0.15) ctx.scale(-1, 1);
  ctx.drawImage(
    image,
    column * cellW,
    row * cellH,
    cellW,
    cellH,
    -drawW / 2,
    -drawH + 9,
    drawW,
    drawH
  );
  ctx.restore();
}

function drawMagicFlaskHealAura(x, y) {
  const image = arenaImages.mirielHealAuraSheet;
  if (!imageReady(image)) return;
  const preview = developerScene === "cryptPlayerFxHeal";
  const elapsed = preview
    ? (performance.now() % 720) / 720
    : 1 - clamp(player.healFlash / 0.78, 0, 1);
  const frameIndex = preview
    ? Math.floor(performance.now() / 180) % 4
    : Math.min(3, Math.floor(elapsed * 4));
  const column = frameIndex % 2;
  const row = Math.floor(frameIndex / 2);
  const cellW = image.naturalWidth / 2;
  const cellH = image.naturalHeight / 2;
  const drawH = 92;
  const drawW = drawH * cellW / cellH;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = 0.78 + Math.sin(performance.now() * 0.018) * 0.08;
  ctx.drawImage(
    image,
    column * cellW,
    row * cellH,
    cellW,
    cellH,
    x - drawW / 2,
    y - drawH + 10,
    drawW,
    drawH
  );
  ctx.restore();
}

function drawArrows() {
  for (const arrow of arrows) {
    const x = Math.round(arrow.x - camera.x);
    const y = Math.round(arrow.y - camera.y);
    drawRotatedArrow(x, y, arrow.angle, arrow.type);
  }
}

function drawRotatedArrow(x, y, angle, type = "normal") {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const visualScale = type === "power"
    ? POWER_SHOT_ARROW_VISUAL_SCALE
    : type === "light"
      ? LIGHT_ARROW_VISUAL_SCALE
    : type === "fire" || type === "fireSkill"
      ? FIRE_ARROW_VISUAL_SCALE
      : ARROW_VISUAL_SCALE;
  ctx.scale(visualScale, visualScale);
  if (type === "light") {
    ctx.shadowColor = "#f8f2a6";
    ctx.shadowBlur = 18;
    ctx.fillStyle = "#dffaff";
    ctx.fillRect(-35, -3, 66, 6);
    ctx.fillStyle = "#fff7b5";
    ctx.fillRect(-31, -1, 58, 2);
    ctx.beginPath();
    ctx.moveTo(38, 0);
    ctx.lineTo(20, -9);
    ctx.lineTo(25, 0);
    ctx.lineTo(20, 9);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#73eaff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 46, 13, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(-37, 0);
    ctx.lineTo(-51, -10);
    ctx.lineTo(-45, 0);
    ctx.lineTo(-51, 10);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    return;
  }
  if (type === "power") {
    ctx.shadowColor = "#79e7ff";
    ctx.shadowBlur = 12;
    ctx.fillStyle = "#122c36";
    ctx.fillRect(-38, -4, 72, 8);
    ctx.fillStyle = "#f4d86a";
    ctx.fillRect(-34, -2, 62, 4);
    ctx.fillStyle = "#e9fbff";
    ctx.beginPath();
    ctx.moveTo(39, 0);
    ctx.lineTo(20, -10);
    ctx.lineTo(25, 0);
    ctx.lineTo(20, 10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#79e7ff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(2, 0, 44, 12, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#9ff1ff";
    ctx.beginPath();
    ctx.moveTo(-39, 0);
    ctx.lineTo(-52, -11);
    ctx.lineTo(-45, 0);
    ctx.lineTo(-52, 11);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    return;
  }
  if (type === "fire" || type === "fireSkill") {
    ctx.shadowColor = "#ff9e2c";
    ctx.shadowBlur = type === "fireSkill" ? 14 : 8;
    ctx.fillStyle = "#57200c";
    ctx.fillRect(-32, -3, 62, 6);
    ctx.fillStyle = "#ffcd5c";
    ctx.fillRect(-28, -2, 52, 4);
    ctx.fillStyle = "#fff3a6";
    ctx.beginPath();
    ctx.moveTo(32, 0);
    ctx.lineTo(18, -7);
    ctx.lineTo(21, 0);
    ctx.lineTo(18, 7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ff5b2f";
    ctx.beginPath();
    ctx.moveTo(-33, 0);
    ctx.lineTo(-45, -10);
    ctx.lineTo(-40, 0);
    ctx.lineTo(-45, 10);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    return;
  }
  ctx.fillStyle = "#2b170b";
  ctx.fillRect(-28, -2, 54, 4);
  ctx.fillStyle = "#d5923e";
  ctx.fillRect(-26, -1, 49, 2);
  ctx.fillStyle = "#eef4e8";
  ctx.beginPath();
  ctx.moveTo(28, 0);
  ctx.lineTo(18, -6);
  ctx.lineTo(20, 0);
  ctx.lineTo(18, 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#d6eadc";
  ctx.beginPath();
  ctx.moveTo(-28, 0);
  ctx.lineTo(-40, -8);
  ctx.lineTo(-35, 0);
  ctx.lineTo(-40, 8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function shootAt(targetX, targetY) {
  if (!canShootInCurrentLocation()) return;
  if (state.paused || state.combatCinematic) return;
  if (player.powerShotCastTime > 0) return;
  if (player.shootClock > 0) return;

  player.aimTargetX = targetX;
  player.aimTargetY = targetY;
  const aimY = targetY + ARROW_AIM_Y_OFFSET;
  const dx = targetX - player.x;
  const dy = aimY - player.y;
  const length = Math.hypot(dx, dy) || 1;
  const nx = dx / length;
  const ny = dy / length;

  fireArrowInDirection(nx, ny, "normal");
}

function activatePowerShot() {
  if (!canShootInCurrentLocation()) return;
  if (state.paused || state.screen !== "game" || state.combatCinematic) return;
  if (player.powerShotCastTime > 0 || player.powerShotCooldown > 0 || player.shootClock > 0) return;

  const { nx, ny } = currentAimDirection();
  player.powerShotAimX = nx;
  player.powerShotAimY = ny;
  player.lastAimX = nx;
  player.lastAimY = ny;
  setPlayerShotDirection(nx, ny);
  player.powerShotCastTime = POWER_SHOT_CAST_TIME;
  player.moveClock = 0;
  setPlayerDirection(nx, ny);
}

function activateFireArrowSkill() {
  if (!canShootInCurrentLocation()) return;
  if (state.paused || state.screen !== "game" || state.combatCinematic) return;
  if (player.powerShotCastTime > 0 || player.shootClock > 0) return;

  const { nx, ny } = currentAimDirection();
  if (state.fireArrowSkillUnlocked) {
    if (player.fireArrowSkillCooldown > 0) return;
    fireArrowInDirection(nx, ny, "fireSkill");
    player.fireArrowSkillCooldown = developerScene === "cryptBrazier"
      ? 0.45
      : FIRE_ARROW_SKILL_COOLDOWN;
    return;
  }

  if (player.fireArrows <= 0) return;
  player.fireArrows -= 1;
  fireArrowInDirection(nx, ny, "fire");
  if (player.fireArrows <= 0 && levelState.trapTriggered && levelState.treeHp > 0) {
    player.fireArrows = 0;
    scheduleNextPartDrop();
  }
}

function activateLightArrowSkill() {
  if (!state.lightArrowSkillUnlocked || !canShootInCurrentLocation()) return;
  if (state.paused || state.screen !== "game" || state.combatCinematic) return;
  if (player.hp <= 0) return;
  if (player.powerShotCastTime > 0 || player.shootClock > 0 || player.lightArrowSkillCooldown > 0) return;

  const { nx, ny } = currentAimDirection();
  fireArrowInDirection(nx, ny, "light");
  player.lightArrowSkillCooldown = LIGHT_ARROW_SKILL_COOLDOWN;
}

function activateMagicFlaskHeal() {
  if (!state.flaskHealSkillUnlocked) return;
  if (!canShootInCurrentLocation()) return;
  if (state.paused || state.screen !== "game" || state.combatCinematic) return;
  if (player.magicFlaskCooldown > 0 || player.hp <= 0) return;
  if (player.hp >= PLAYER_MAX_HP) {
    showLevelMessage(t("magicFlaskHealFull"), 1.4);
    return;
  }

  player.hp = Math.min(PLAYER_MAX_HP, player.hp + MAGIC_FLASK_HEAL_AMOUNT);
  player.magicFlaskCooldown = MAGIC_FLASK_HEAL_COOLDOWN;
  player.healFlash = 0.78;
  playRandomSfx(mirielHealVoiceSounds, 0.90);
  showLevelMessage(t("magicFlaskHealed"), 1.6);
}

function currentAimDirection() {
  let nx = player.lastAimX;
  let ny = player.lastAimY;
  if (Number.isFinite(player.aimTargetX) && Number.isFinite(player.aimTargetY)) {
    const dx = player.aimTargetX - player.x;
    const dy = player.aimTargetY + ARROW_AIM_Y_OFFSET - player.y;
    const aimLength = Math.hypot(dx, dy) || 1;
    nx = dx / aimLength;
    ny = dy / aimLength;
  } else {
    const length = Math.hypot(nx, ny) || 1;
    nx /= length;
    ny /= length;
  }
  return { nx, ny };
}

function fireArrowInDirection(nx, ny, arrowType = "normal") {
  player.lastAimX = nx;
  player.lastAimY = ny;
  setPlayerShotDirection(nx, ny);
  if (!combatMovementInputActive()) setPlayerDirection(nx, ny);
  const specialArrow = arrowType === "fire" || arrowType === "power" || arrowType === "fireSkill" || arrowType === "light";
  const shotDur = arrowType === "power" || arrowType === "fireSkill" || arrowType === "light" ? 0.42 : 0.32;
  player.shootClock = shotDur;
  player.shootDuration = shotDur;
  player.shootFromCharge = arrowType === "power";
  playSfx(bowShotSound, specialArrow ? 0.88 : 0.72);
  maybePlayMirielAttackVoice();
  if (specialArrow) {
    if (arrowType === "fire" || arrowType === "fireSkill") playMirielFireVoice();
  }

  const speed = arrowType === "power" || arrowType === "fireSkill" || arrowType === "light" ? POWER_SHOT_ARROW_SPEED : ARROW_SPEED;
  arrows.push({
    x: player.x + nx * 32,
    y: player.y + ARROW_SPAWN_Y_OFFSET + ny * 16,
    vx: nx * speed,
    vy: ny * speed,
    angle: Math.atan2(ny, nx),
    life: arrowLifeForType(arrowType),
    type: arrowType,
    damage: arrowDamageForType(arrowType),
    piercing: arrowType === "fire" || arrowType === "power" || arrowType === "fireSkill" || arrowType === "light",
    maxHits: arrowMaxHitsForType(arrowType),
    canDamageTree: arrowType === "fire",
    hitTargets: new Set(),
  });
}

function setPlayerShotDirection(nx, ny) {
  const length = Math.hypot(nx, ny) || 1;
  player.shotAimX = nx / length;
  player.shotAimY = ny / length;
}

function combatMovementInputActive() {
  return controls.left || controls.right || controls.up || controls.down;
}

function arrowLifeForType(arrowType) {
  if (arrowType === "fire" || arrowType === "fireSkill") return 1.95;
  if (arrowType === "light") return 1.9;
  if (arrowType === "power") return 1.75;
  return 1.55;
}

function arrowDamageForType(arrowType) {
  if (arrowType === "fire") return FIRE_ARROW_DAMAGE;
  if (arrowType === "power") return POWER_SHOT_DAMAGE;
  if (arrowType === "fireSkill") return FIRE_ARROW_SKILL_DAMAGE;
  if (arrowType === "light") return LIGHT_ARROW_SKILL_DAMAGE;
  return 1;
}

function arrowMaxHitsForType(arrowType) {
  if (arrowType === "power") return 2;
  return Infinity;
}

function playRandomZombieDeath() {
  const sound = zombieHitSounds[Math.floor(Math.random() * zombieHitSounds.length)];
  playSfx(sound, 0.78);
}

// Rug corners in world coordinates, measured at the player's feet.
// Bathroom art is drawn at 75% from (209,118), privy at 460x460 from (606,240).
const homeRugs = {
  bedroom: [[675,446,1030,672], [1200,403,1402,626], [350,384,657,583]],
  hall: [[388,384,735,647], [991,490,1116,558], [1314,339,1413,548]],
  kitchen: [[250,365,377,664], [615,459,1086,711], [1180,416,1325,699]],
  bathroom: [[386,474,474,599], [789,502,1053,610]],
  privy: [[765,495,904,565]],
};

function playerFooting() {
  const { x, y } = player;
  if (state.screen === "home") {
    const room = state.homeLocation;
    if (homeRugs[room]?.some(([l,t,r,b]) => x >= l && x <= r && y >= t && y <= b)) return "rug";
    switch (room) {
      case "bedroom": case "hall": case "kitchen": case "daskwoodHouse": return "wood";
      case "street": case "bathroom": case "privy": return "stone";
      default: return "grass";
    }
  }
  if (isDaskwoodTownHallCombat()) return "wood";
  if (isCryptApproachCombat()) return x >= 660 && x <= 852 && y <= 320 ? "stone" : "grass";
  return isCryptCombat() ? "stone" : "grass";
}

const footfalls = { travel: 0, foot: 0, variants: [0, 0], lastTime: -Infinity };
function updatePlayerFootsteps(fromX, fromY, dt) {
  if (player.moveClock === 0) footfalls.travel = 0;
  const distance = Math.hypot(player.x - fromX, player.y - fromY);
  if (distance < 0.05 || state.sfxVolume <= 0 || (state.screen === "home" && state.gardenBenchId)) return;
  footfalls.travel += distance;
  // Two footfalls per cycle, independent of the number of interpolated frames.
  const phase = (player.moveClock * player.walkFps - 0.75) * 2 / player.walkCycle.length;
  if (Math.floor(phase) === Math.floor(phase + dt * player.walkFps * 2 / player.walkCycle.length)) return;
  const now = performance.now();
  if (footfalls.travel < 7 || now - footfalls.lastTime < 180) return;
  footfalls.lastTime = now;
  footfalls.travel = 0;
  const bank = footstepBanks[playerFooting()];
  const foot = footfalls.foot;
  if (Math.random() < 0.75) footfalls.variants[foot] ^= 1;
  const clip = bank.clips[foot + 2 * footfalls.variants[foot]];
  const sound = playSfx(clip, bank.gain * (0.95 + Math.random() * 0.1));
  sound.playbackRate = 0.97 + Math.random() * 0.06;
  footfalls.foot ^= 1;
}

function playSfx(source, multiplier = 1) {
  const sound = guardianClips.has(source) && !activeSfx.has(source) ? source : source.cloneNode();
  if (sound === source && sound.currentTime) sound.currentTime = 0;
  sound.volume = clamp(state.sfxVolume * multiplier, 0, 1);
  activeSfx.set(sound, multiplier);
  const release = () => activeSfx.delete(sound);
  // The orb warning must start on the cast frame, even on the first shot.
  if (sound === source) {
    sound.onended = sound.onerror = release;
  } else {
    sound.addEventListener("ended", release, { once: true });
    sound.addEventListener("error", release, { once: true });
  }
  sound.play().catch(release);
  return sound;
}

function playBossVoice(enemy, event, force = false, gain = 1) {
  if (enemy.kind === "spiritGuardian" && enemy.roomIndex !== 2) return false;
  const bank = bossVoiceBanks[enemy.kind];
  const ids = bank?.[event] || bank?.action;
  if (!ids?.length) return false;
  const priority = force || event === "death" || event === "phase";
  if (!priority && (enemy.bossVoiceCooldown > 0 || (enemy.bossVoice && !enemy.bossVoice.paused && !enemy.bossVoice.ended))) return false;
  if (enemy.bossVoice) {
    enemy.bossVoice.pause();
    activeSfx.delete(enemy.bossVoice);
  }
  const choices = ids.length > 1 ? ids.filter(id => id !== enemy.lastBossVoiceId) : ids;
  const id = choices[Math.floor(Math.random() * choices.length)];
  enemy.lastBossVoiceId = id;
  enemy.bossVoiceCooldown = event === "hurt" ? 1.5 : event === "death" ? 10 : 1.8;
  const volume = event === "hurt" ? 0.46 : event === "death" ? 0.64 : event === "phase" ? 0.66 : 0.56;
  enemy.bossVoice = playSfx(bossVoiceSounds[id], volume * (enemy.kind === "spiritGuardian" ? gain : 1));
  return true;
}

function createImpactBank(material, count, folder = "./assets/audio/arrow-impacts", first = 0) {
  const clips = Array.from({ length: count }, (_, i) =>
    folder === guardianAudioDir ? guardianClip(material + (first + i)) : new Audio(`${folder}/${material}${first + i}.ogg`));
  return { clips, remaining: [], last: null };
}

function playImpact(material, gain) {
  if (state.sfxVolume <= 0) return;
  const bank = impactBanks[material];
  if (!bank.remaining.length) bank.remaining = bank.clips.slice();
  let i = Math.floor(Math.random() * bank.remaining.length);
  if (bank.remaining[i] === bank.last) i = (i + 1) % bank.remaining.length;
  bank.last = bank.remaining.splice(i, 1)[0];
  playSfx(bank.last, gain * (bank.last === metalBlockSound ? 0.75 : 1));
}

function playRandomSfx(sources, multiplier = 1) {
  if (!sources?.length) return;
  const source = sources[Math.floor(Math.random() * sources.length)];
  playSfx(source, multiplier);
}

function maybePlayMirielAttackVoice() {
  if (brazierThoughtTime > 0) return;
  player.attackVoiceShotCount += 1;
  if (player.attackVoiceShotCount < player.nextAttackVoiceShot) return;
  playRandomSfx(mirielAttackVoiceSounds, 0.88);
  player.attackVoiceShotCount = 0;
  player.nextAttackVoiceShot = 7 + Math.floor(Math.random() * 4);
}

function playMirielFireVoice() {
  if (!brazierThoughtTime && Math.random() < 0.5) playSfx(mirielFireVoiceSound, 0.90);
  else playSfx(fireArrowFlightSound, 0.88);
}

function playMirielDamageVoice() {
  if (brazierThoughtTime > 0) return;
  playRandomSfx(mirielDamageVoiceSounds, 0.86);
}

function playCastleEnemyHurt(enemy, gain = 1) {
  if (bossVoiceBanks[enemy.kind]) {
    playBossVoice(enemy, "hurt", false, gain);
    return;
  }
  if (state.combatLocation === COMBAT_LOCATION_CLEARING && (enemy.kind === "normal" || enemy.kind === "brute" || enemy.kind === "boss")) {
    if (enemy.audioHurtCooldown > 0) return;
    const sounds = enemy.kind === "normal" ? pitchforkHurtSounds : headmanHurtSounds;
    const chance = enemy.kind === "normal" ? 0.52 : 0.68;
    const volume = enemy.kind === "normal" ? 0.84 : 0.76;
    if (Math.random() < chance) playRandomSfx(sounds, volume);
    enemy.audioHurtCooldown = 0.60;
    return;
  }
  if (enemy.kind === "headmanBoss") {
    if (enemy.audioHurtCooldown > 0) return;
    if (Math.random() < 0.62) playRandomSfx(headmanHurtSounds, 0.82);
    enemy.audioHurtCooldown = 0.65;
    return;
  }
  if (enemy.kind === "pitchfork") {
    if (enemy.audioHurtCooldown > 0) return;
    if (Math.random() < 0.58) playRandomSfx(pitchforkHurtSounds, 0.88);
    enemy.audioHurtCooldown = 0.55;
    return;
  }
  if (enemy.kind !== "deathKnight" && enemy.kind !== "arcaneKnight") return;
  if (enemy.audioHurtCooldown > 0) return;
  const chance = enemy.kind === "deathKnight" ? 0.48 : 0.30;
  if (Math.random() < chance) playRandomSfx(castleEnemyHurtSounds, enemy.kind === "deathKnight" ? 0.62 : 0.44);
  enemy.audioHurtCooldown = 0.55;
}

function playFlakyTalkSound() {
  playSfx(flakyTalkSound, 0.95);
}

function drawHud() {
  drawHearts();
  drawKillCounter();
  drawFireArrowHud();
  drawObjectiveHud();
  drawBossHud();
  drawSkillBar();
  if (developerScene?.startsWith("clearingTrapBoss")) drawClearingBossDebugHud();
  if (developerScene === "clearingTrapBrute") drawClearingBruteDebugHud();
  const exit = clearingExit();
  if (exit && !state.combatCinematic) {
    drawFloatingActionPrompt({ x: player.x, y: player.y - 12 });
    drawControlsHintPill(`F: ${t("exitHint")}`, "right");
  }
  drawControlsHintPill(currentGameControlsHint(), "left");
  if (state.levelMessageTime > 0) {
    drawLevelMessage();
  }
}

function drawControlsHintPill(text, align = "left") {
  // The clearing boss grants permanent Fire Arrow. Keep contextual exit prompts.
  if (align === "left" && state.fireArrowSkillUnlocked) return;
  if (!text) return;
  const fontSize = 13;
  ctx.save();
  ctx.font = `700 ${fontSize}px "Trebuchet MS", Arial, sans-serif`;
  const textW = Math.ceil(ctx.measureText(text).width);
  ctx.restore();
  const padX = 14;
  const pillW = Math.min(VIEW_W - 48, textW + padX * 2);
  const pillH = 28;
  const y = VIEW_H - 38;
  const x = align === "right" ? VIEW_W - 24 - pillW : 24;
  drawGlassPanel(x, y, pillW, pillH, 0.56);
  drawPixelText(text, x + padX, y + 19, fontSize, "#fff0b8", "left");
}

function drawHudNotice(text, remaining, top, width, x = VIEW_W / 2, color = "#ffe38d", align = "center") {
  if (!text || state.paused) return;
  ctx.save();
  ctx.globalAlpha *= clamp(remaining / .45, 0, 1);
  drawWrappedText(text, x, top, width, 20, 16, color, align);
  ctx.restore();
}

function drawLevelMessage() {
  if (state.combatCinematic) return;
  // Leave room for the objective and the two health bars in the barracks.
  const top = state.combatLocation === COMBAT_LOCATION_CLEARING ? 90 : 118;
  drawHudNotice(state.levelMessage, state.levelMessageTime, top, 580);
}

function drawCombatCinematic() {
  const keys = currentCombatCinematicKeys();
  const textKey = keys[state.combatCinematicIndex];
  if (!textKey) return;

  if (state.combatCinematic === "travelerNote") {
    drawLotanariNote(t(textKey), "cryptTravelerTitle");
    return;
  }
  if (state.combatCinematic === "headmanNote" || state.combatCinematic === "cryptNote") {
    drawLotanariNote(t(textKey));
    return;
  }

  const longDialogueScene = state.combatCinematic === "castleThreshold" || state.combatCinematic === "hallDebt";
  const topBarH = state.combatCinematic === "hallDebt" ? 22 : longDialogueScene ? 72 : 88;
  const bottomBarH = longDialogueScene ? 210 : 178;
  ctx.save();
  ctx.fillStyle = "rgba(0, 0, 0, 0.74)";
  ctx.fillRect(0, 0, VIEW_W, topBarH);
  ctx.fillRect(0, VIEW_H - bottomBarH, VIEW_W, bottomBarH);
  ctx.fillStyle = "rgba(0, 0, 0, 0.20)";
  ctx.fillRect(0, topBarH, VIEW_W, VIEW_H - topBarH - bottomBarH);
  ctx.restore();
  if (thresholdDoorsSwinging()) return;

  drawHomeDialogueText(
    t(textKey),
    92,
    VIEW_H - bottomBarH + 30,
    VIEW_W - 184,
    longDialogueScene ? 27 : 30,
    longDialogueScene ? 19 : 22
  );
  drawPixelText(t("cinematicClickHint"), VIEW_W - 72, VIEW_H - 34, 14, "#9fcf92", "right");
}

function drawLotanariNote(text, titleKey = "lotanariNoteTitle") {
  const w = 980;
  const h = 540;
  const x = Math.round((VIEW_W - w) / 2);
  const y = Math.round((VIEW_H - h) / 2);
  const img = hudImages.noteParchment;

  ctx.save();
  ctx.fillStyle = "rgba(0, 0, 0, 0.72)";
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  if (img && img.complete && img.naturalWidth > 0) {
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 12;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(img, x, y, w, h);
    ctx.restore();
  } else {
    ctx.fillStyle = "#c7a66c";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#ead7a2";
    ctx.fillRect(x + 7, y + 7, w - 14, h - 14);
    ctx.strokeStyle = "#6f4d27";
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 12, y + 12, w - 24, h - 24);
  }
  ctx.restore();

  ctx.save();
  ctx.textBaseline = "alphabetic";
  ctx.font = '700 30px Georgia, "Times New Roman", serif';
  ctx.textAlign = "center";
  ctx.fillStyle = "#3b200d";
  ctx.fillText(t(titleKey), Math.round(VIEW_W / 2), y + 84);
  ctx.strokeStyle = "rgba(111, 77, 39, 0.45)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(VIEW_W / 2 - 170, y + 98);
  ctx.lineTo(VIEW_W / 2 + 170, y + 98);
  ctx.stroke();
  ctx.restore();

  drawWrappedText(text, x + 94, y + 142, w - 188, 32, 22, "#3b200d", "left", "rgba(0, 0, 0, 0)");

  ctx.save();
  ctx.textBaseline = "alphabetic";
  ctx.font = '600 15px "Trebuchet MS", Arial, sans-serif';
  ctx.textAlign = "right";
  ctx.fillStyle = "#6c4828";
  ctx.fillText(t("cinematicClickHint"), x + w - 76, y + h - 50);
  ctx.restore();
}

function drawKillCounter() {
  drawPixelText(`${t("kills")}: ${state.zombiesKilled}`, VIEW_W - 28, 46, 20, "#fff0b8", "right");
}

function drawHearts() {
  const size = 32;
  for (let index = 0; index < PLAYER_MAX_HP; index += 1) {
    const image = index < player.hp ? hudImages.heartFull : hudImages.heartBroken;
    const x = 24 + index * 36;
    const y = 22;
    if (image.complete && image.naturalWidth > 0) {
      ctx.drawImage(image, x, y, size, size);
    } else {
      drawFallbackHeart(x, y, size, index < player.hp);
    }
  }
}

function drawFireArrowHud() {
  if (!levelState.trapTriggered || state.fireArrowSkillUnlocked) return;

  const x = VIEW_W - 302;
  const y = 82;
  drawPixelText(t("fireParts"), x + 18, y + 34, 16, "#ffe38d", "left");
  for (let index = 0; index < FIRE_ARROW_PARTS.length; index += 1) {
    const part = FIRE_ARROW_PARTS[index];
    const mark = player.fireArrowParts[part] ? "✓" : "-";
    drawPixelText(`${t(part) || FIRE_ARROW_PART_LABELS[part]}: ${mark}`, x + 18, y + 66 + index * 24, 14, "#f8e8bf", "left");
  }
  const icon = arenaImages.fireArrowIcon;
  if (icon.complete && icon.naturalWidth > 0) {
    ctx.drawImage(icon, x + 18, y + 132, 36, 22);
  }
  if (levelState.treeSpawned) {
    const treeText = levelState.treeHp > 0 ? `${levelState.treeHp}/3` : "0/3";
    drawPixelText(`${t("treeHp")}: ${treeText}`, x + 62, y + 151, 15, "#f8e8bf", "left");
  }
}

function drawSkillBar(y = VIEW_H - 96) {
  const slotSize = 52;
  const gap = 8;
  const totalW = slotSize * 4 + gap * 3;
  const startX = Math.round((VIEW_W - totalW) / 2);
  for (let index = 0; index < 4; index += 1) {
    const x = startX + index * (slotSize + gap);
    if (index === 0) {
      drawPowerShotSlot(x, y, slotSize);
    } else if (index === 1 && (state.fireArrowSkillUnlocked || player.fireArrows > 0)) {
      drawFireArrowSkillSlot(x, y, slotSize);
    } else if (index === 2 && state.lightArrowSkillUnlocked) {
      drawLightArrowSkillSlot(x, y, slotSize);
    } else if (index === 3 && state.flaskHealSkillUnlocked) {
      drawMagicFlaskSkillSlot(x, y, slotSize);
    } else {
      drawEmptySkillSlot(x, y, slotSize, index + 1);
    }
  }
}

function drawPowerShotSlot(x, y, size) {
  const coolingDown = player.powerShotCooldown > 0;
  const casting = player.powerShotCastTime > 0;
  drawSkillSlotFrame(x, y, size, !coolingDown, casting);
  drawPowerShotIcon(x + 5, y + 5, size - 10, coolingDown);

  if (casting) {
    const progress = 1 - player.powerShotCastTime / POWER_SHOT_CAST_TIME;
    ctx.save();
    ctx.strokeStyle = "#f5d76a";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x + size / 2, y + size / 2, size / 2 - 7, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
    ctx.stroke();
    ctx.restore();
  }

  if (coolingDown) {
    const ratio = clamp(player.powerShotCooldown / POWER_SHOT_COOLDOWN, 0, 1);
    ctx.save();
    ctx.fillStyle = "rgba(3, 5, 6, 0.62)";
    ctx.fillRect(x + 4, y + 4, size - 8, Math.round((size - 8) * ratio));
    ctx.restore();
    drawPixelText(String(Math.ceil(player.powerShotCooldown)), x + size / 2, y + size / 2 + 8, 22, "#f5f0dd", "center");
  }

  drawPixelText("1", x + 8, y + 17, 13, "#fff0b8", "left");
}

function drawFireArrowSkillSlot(x, y, size) {
  const coolingDown = state.fireArrowSkillUnlocked && player.fireArrowSkillCooldown > 0;
  drawSkillSlotFrame(x, y, size, !coolingDown, false);
  drawFireArrowSkillIcon(x + 5, y + 5, size - 10, coolingDown);

  if (coolingDown) {
    const ratio = clamp(player.fireArrowSkillCooldown / FIRE_ARROW_SKILL_COOLDOWN, 0, 1);
    ctx.save();
    ctx.fillStyle = "rgba(3, 5, 6, 0.62)";
    ctx.fillRect(x + 4, y + 4, size - 8, Math.round((size - 8) * ratio));
    ctx.restore();
    drawPixelText(String(Math.ceil(player.fireArrowSkillCooldown)), x + size / 2, y + size / 2 + 8, 22, "#f5f0dd", "center");
  }

  drawPixelText("2", x + 8, y + 17, 13, "#fff0b8", "left");
}

function drawLightArrowSkillSlot(x, y, size) {
  const coolingDown = player.lightArrowSkillCooldown > 0;
  drawSkillSlotFrame(x, y, size, !coolingDown, false);
  drawLightArrowSkillIcon(x + 5, y + 5, size - 10, coolingDown);

  if (coolingDown) {
    const ratio = clamp(player.lightArrowSkillCooldown / LIGHT_ARROW_SKILL_COOLDOWN, 0, 1);
    ctx.save();
    ctx.fillStyle = "rgba(3, 5, 6, 0.62)";
    ctx.fillRect(x + 4, y + 4, size - 8, Math.round((size - 8) * ratio));
    ctx.restore();
    drawPixelText(String(Math.ceil(player.lightArrowSkillCooldown)), x + size / 2, y + size / 2 + 8, 22, "#f5f0dd", "center");
  }

  drawPixelText("3", x + 8, y + 17, 13, "#fff0b8", "left");
}

function drawMagicFlaskSkillSlot(x, y, size) {
  const coolingDown = player.magicFlaskCooldown > 0;
  const ready = !coolingDown && player.hp < PLAYER_MAX_HP;
  drawSkillSlotFrame(x, y, size, ready, false);
  drawMagicFlaskSkillIcon(x + 5, y + 5, size - 10, coolingDown || player.hp >= PLAYER_MAX_HP);

  if (coolingDown) {
    const ratio = clamp(player.magicFlaskCooldown / MAGIC_FLASK_HEAL_COOLDOWN, 0, 1);
    ctx.save();
    ctx.fillStyle = "rgba(3, 5, 6, 0.62)";
    ctx.fillRect(x + 4, y + 4, size - 8, Math.round((size - 8) * ratio));
    ctx.restore();
    drawPixelText(String(Math.ceil(player.magicFlaskCooldown)), x + size / 2, y + size / 2 + 8, 22, "#f5f0dd", "center");
  }

  drawPixelText("4", x + 8, y + 17, 13, "#fff0b8", "left");
}

function drawEmptySkillSlot(x, y, size, number) {
  drawSkillSlotFrame(x, y, size, false, false);
  ctx.save();
  ctx.fillStyle = "rgba(11, 18, 17, 0.78)";
  ctx.fillRect(x + 7, y + 7, size - 14, size - 14);
  ctx.restore();
  drawPixelText(String(number), x + 8, y + 17, 13, "#9f8f63", "left");
}

function drawSkillSlotFrame(x, y, size, ready, casting) {
  const border = casting ? "#f5d76a" : ready ? "#d5a84a" : "#746b5b";
  const inner = ready ? "#12251f" : "#171a19";
  block(x, y, size, size, border);
  block(x + 3, y + 3, size - 6, size - 6, "#07100d");
  block(x + 6, y + 6, size - 12, size - 12, inner);
}

function drawSkillImageIcon(image, x, y, size, muted = false) {
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(image, Math.round(x), Math.round(y), Math.round(size), Math.round(size));
  ctx.imageSmoothingEnabled = false;
  if (muted) {
    ctx.fillStyle = "rgba(5, 7, 8, 0.58)";
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(size), Math.round(size));
  }
  ctx.restore();
}

function imageReady(image) {
  return image.complete && image.naturalWidth > 0;
}

function drawPowerShotIcon(x, y, size, muted = false) {
  if (imageReady(skillImages.powerShot)) {
    drawSkillImageIcon(skillImages.powerShot, x, y, size, muted);
    return;
  }

  ctx.save();
  ctx.translate(x + size / 2, y + size / 2);
  ctx.rotate(-0.35);
  ctx.shadowColor = muted ? "transparent" : "#72e6ff";
  ctx.shadowBlur = muted ? 0 : 12;
  ctx.strokeStyle = muted ? "#6c7370" : "#70e8ff";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.43, size * 0.19, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = muted ? "#6f6754" : "#f1d063";
  ctx.fillRect(-size * 0.34, -2, size * 0.58, 4);
  ctx.fillStyle = muted ? "#a8a8a0" : "#f8fbff";
  ctx.beginPath();
  ctx.moveTo(size * 0.34, 0);
  ctx.lineTo(size * 0.10, -size * 0.16);
  ctx.lineTo(size * 0.16, 0);
  ctx.lineTo(size * 0.10, size * 0.16);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = muted ? "#7a7a73" : "#a8f1ff";
  ctx.beginPath();
  ctx.moveTo(-size * 0.36, 0);
  ctx.lineTo(-size * 0.50, -size * 0.15);
  ctx.lineTo(-size * 0.43, 0);
  ctx.lineTo(-size * 0.50, size * 0.15);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawFireArrowSkillIcon(x, y, size, muted = false) {
  if (imageReady(skillImages.fireArrow)) {
    drawSkillImageIcon(skillImages.fireArrow, x, y, size, muted);
    return;
  }

  ctx.save();
  ctx.translate(x + size / 2, y + size / 2);
  ctx.rotate(-0.35);
  ctx.shadowColor = muted ? "transparent" : "#ff7a2d";
  ctx.shadowBlur = muted ? 0 : 13;
  ctx.strokeStyle = muted ? "#746a60" : "#ffcf5a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-size * 0.46, size * 0.16);
  ctx.quadraticCurveTo(-size * 0.10, -size * 0.30, size * 0.34, -size * 0.10);
  ctx.stroke();
  ctx.fillStyle = muted ? "#6f6754" : "#ffb640";
  ctx.fillRect(-size * 0.34, -2, size * 0.58, 4);
  ctx.fillStyle = muted ? "#aaa198" : "#fff3c2";
  ctx.beginPath();
  ctx.moveTo(size * 0.34, 0);
  ctx.lineTo(size * 0.08, -size * 0.16);
  ctx.lineTo(size * 0.15, 0);
  ctx.lineTo(size * 0.08, size * 0.16);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = muted ? "#8a7264" : "#ff4d2e";
  ctx.beginPath();
  ctx.moveTo(-size * 0.36, 0);
  ctx.lineTo(-size * 0.52, -size * 0.18);
  ctx.lineTo(-size * 0.45, 0);
  ctx.lineTo(-size * 0.52, size * 0.18);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = muted ? "#6f5c4d" : "#ff6a1f";
  ctx.beginPath();
  ctx.moveTo(-size * 0.15, -size * 0.03);
  ctx.quadraticCurveTo(-size * 0.34, -size * 0.34, -size * 0.03, -size * 0.44);
  ctx.quadraticCurveTo(size * 0.08, -size * 0.24, size * 0.02, -size * 0.05);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawLightArrowSkillIcon(x, y, size, muted = false) {
  if (imageReady(skillImages.lightArrow)) {
    drawSkillImageIcon(skillImages.lightArrow, x, y, size, muted);
    return;
  }

  ctx.save();
  ctx.translate(x + size / 2, y + size / 2);
  ctx.rotate(-0.42);
  ctx.shadowColor = muted ? "transparent" : "#fff3a6";
  ctx.shadowBlur = muted ? 0 : 14;
  ctx.strokeStyle = muted ? "#7b7f7d" : "#83edff";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = muted ? "#77736a" : "#fff7b5";
  ctx.fillRect(-size * 0.34, -2, size * 0.60, 4);
  ctx.beginPath();
  ctx.moveTo(size * 0.40, 0);
  ctx.lineTo(size * 0.14, -size * 0.17);
  ctx.lineTo(size * 0.20, 0);
  ctx.lineTo(size * 0.14, size * 0.17);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawMagicFlaskSkillIcon(x, y, size, muted = false) {
  if (imageReady(skillImages.magicFlask)) {
    drawSkillImageIcon(skillImages.magicFlask, x, y, size, muted);
    return;
  }

  ctx.save();
  ctx.translate(x + size / 2, y + size / 2);
  ctx.shadowColor = muted ? "transparent" : "#8cf4ff";
  ctx.shadowBlur = muted ? 0 : 12;
  ctx.fillStyle = muted ? "#596563" : "#d7f9ff";
  ctx.fillRect(-size * 0.16, -size * 0.34, size * 0.32, size * 0.16);
  ctx.fillStyle = muted ? "#7a4f4f" : "#b72c32";
  ctx.beginPath();
  ctx.ellipse(0, size * 0.08, size * 0.28, size * 0.34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = muted ? "#8f9890" : "#e8ffff";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}

function drawObjectiveHud() {
  drawPixelText(`${t("objective")}: ${currentObjectiveText()}`, 24, 78, 16, "#ffe38d", "left");
}

function drawBossHud() {
  const boss = zombies.find((zombie) => (
    (
      zombie.kind === "boss"
      || zombie.kind === "headmanBoss"
      || (zombie.kind === "spiritGuardian" && activeOrdinarySpiritCount() === 0)
    ) && zombie.state !== "dying"
  ));
  if (!boss) return;
  const w = 420;
  const h = 18;
  const x = Math.round((VIEW_W - w) / 2);
  const y = 24;
  const hpRatio = clamp(boss.hp / boss.maxHp, 0, 1);
  block(x - 4, y - 4, w + 8, h + 28, "rgba(5, 10, 8, 0.62)");
  block(x, y + 22, w, h, "#1b100d");
  block(x + 3, y + 25, Math.round((w - 6) * hpRatio), h - 6, "#b8332f");
  block(x + 3, y + 25, Math.round((w - 6) * hpRatio * 0.44), 4, "#ff8a4a");
  const hpLabel = boss.kind === "spiritGuardian" ? t("guardianHp") : t("bossHp");
  drawPixelText(`${hpLabel}: ${Math.max(0, Math.ceil(boss.hp))}/${boss.maxHp}`, VIEW_W / 2, y + 14, 16, "#fff0b8", "center");
}

function drawClearingBossDebugHud() {
  const boss = zombies.find((zombie) => zombie.kind === "boss" && zombie.state !== "dying");
  if (!boss) return;
  const lines = [
    `state: ${boss.state}`,
    `action: ${(boss.actionTime || 0).toFixed(2)}  atk: ${(boss.attackCooldown || 0).toFixed(2)}`,
    `slam: ${(boss.slamCooldown || 0).toFixed(2)}  summons: ${boss.summonStage || 0}/2`,
    `hits: ${boss.debugDamageHits || 0}  rage: ${boss.enraged ? "yes" : "no"}`,
  ];
  const x = VIEW_W - 306;
  const y = VIEW_H - 152;
  block(x, y, 282, 108, "rgba(4, 10, 8, 0.76)");
  for (let index = 0; index < lines.length; index += 1) {
    drawPixelText(lines[index], x + 14, y + 24 + index * 21, 13, "#c9efb5", "left");
  }
}

function drawClearingBruteDebugHud() {
  const brute = zombies.find((zombie) => zombie.kind === "brute" && zombie.state !== "dying");
  if (!brute) return;
  const lines = [
    `state: ${brute.state}  casts: ${brute.chargeCount || 0} shoved:${brute.chargeShoveCount || 0}`,
    `pos: ${brute.x.toFixed(0)}, ${brute.y.toFixed(0)}  player: ${player.x.toFixed(0)}, ${player.y.toFixed(0)} hp:${player.hp}`,
    `dir: ${(brute.chargeDirX || 0).toFixed(2)}, ${(brute.chargeDirY || 0).toFixed(2)}`,
    `end: ${(brute.chargeEndX || 0).toFixed(0)}, ${(brute.chargeEndY || 0).toFixed(0)}  cd: ${(brute.chargeCooldown || 0).toFixed(1)} act:${(brute.actionTime || 0).toFixed(1)}`,
  ];
  const x = VIEW_W - 420;
  const y = VIEW_H - 152;
  block(x, y, 396, 108, "rgba(4, 10, 8, 0.76)");
  for (let index = 0; index < lines.length; index += 1) {
    drawPixelText(lines[index], x + 14, y + 24 + index * 21, 13, "#f7d4a0", "left");
  }
}

function drawDeadBarracksBossHud() {
  if (state.deadBarracksStatus !== "fight") return;
  const knight = deadBarracksEnemy("deathKnight");
  const mage = deadBarracksEnemy("arcaneKnight");
  if (!knight && !mage) return;
  const width = 330;
  const height = 12;
  const x = Math.round((VIEW_W - width) / 2);
  const entries = [
    { enemy: knight, label: t("deathKnight"), color: "#b5302f", shine: "#ff6a4e" },
    { enemy: mage, label: t("arcaneKnight"), color: "#713eb5", shine: "#b885ff" },
  ];
  entries.forEach((entry, index) => {
    if (!entry.enemy) return;
    const y = 18 + index * 38;
    const ratio = clamp(entry.enemy.hp / entry.enemy.maxHp, 0, 1);
    block(x - 4, y - 3, width + 8, height + 24, "rgba(5, 8, 11, 0.66)");
    block(x, y + 18, width, height, "#140f14");
    block(x + 3, y + 21, Math.round((width - 6) * ratio), height - 6, entry.color);
    block(x + 3, y + 21, Math.round((width - 6) * ratio * 0.42), 3, entry.shine);
    const hp = Number.isInteger(entry.enemy.hp) ? entry.enemy.hp : entry.enemy.hp.toFixed(1);
    drawPixelText(`${entry.label}: ${hp}/${entry.enemy.maxHp}`, VIEW_W / 2, y + 11, 14, "#fff0d3", "center");
  });
}

function currentObjectiveText() {
  if (levelState.bossDefeated) return t("objectiveClear");
  if (levelState.trapApproachPending && !levelState.trapTriggered) return t("objectiveCrossClearing");
  if (!clearingTrapIsArmed() && levelState.exitUnlocked) return t("objectiveGoDaskwood");
  if (levelState.bossSpawned) return t("objectiveBoss");
  if (levelState.treeBurnLeft > TREE_EMBER_PAUSE) return t("treeBurning");
  if (levelState.trapTriggered && levelState.treeHp === 0) return t("objectiveHoldClearing");
  if (levelState.trapTriggered) return t("objectiveFire");
  return t("objectiveStart");
}

function drawFallbackHeart(x, y, size, full) {
  const color = full ? "#e83b3b" : "#7b2e3d";
  block(x + 8, y + 4, 8, 8, color);
  block(x + 18, y + 4, 8, 8, color);
  block(x + 4, y + 12, 26, 8, color);
  block(x + 8, y + 20, 18, 6, color);
  block(x + 14, y + 26, 6, 4, color);
  if (!full) block(x + 15, y + 7, 4, size - 10, "#f6d0d0");
}

function drawTitle() {
  drawTitleBackdrop();

  const panelX = 76;
  const panelY = 318;
  const panelW = 340;
  const rowH = 50;

  drawGlassPanel(panelX - 28, panelY - 28, panelW + 56, rowH * menuItems.length + 56, 0.68);

  for (let index = 0; index < menuItems.length; index += 1) {
    const y = panelY + index * rowH;
    const selected = state.menuIndex === index;
    const disabled = menuItems[index] === "continueGame" && !state.saveAvailable;
    drawMenuRow(panelX, y, panelW, rowH - 8, t(menuItems[index]), selected, disabled);
    uiRects.push({ type: "menu", index, x: panelX, y, w: panelW, h: rowH - 8 });
  }

  if (state.musicBlocked) {
    drawPixelText(t("audioBlocked"), VIEW_W - 304, VIEW_H - 38, 16, "#f6df9a", "left");
  }
  drawPixelText(`${t("version")} ${GAME_VERSION}`, VIEW_W - 28, VIEW_H - 30, 16, "#f6df9a", "right");
}

function drawTitleBackdrop() {
  const wallpaper = currentTitleWallpaper();
  if (wallpaper.complete && wallpaper.naturalWidth > 0) {
    ctx.drawImage(wallpaper, 0, 0, VIEW_W, VIEW_H);
  } else if (titleArt.complete && titleArt.naturalWidth > 0) {
    ctx.drawImage(titleArt, 0, 0, VIEW_W, VIEW_H);
  } else {
    ctx.fillStyle = "#173d45";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }

  ctx.fillStyle = "rgba(3, 8, 9, 0.18)";
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const leftFade = ctx.createLinearGradient(0, 0, 620, 0);
  leftFade.addColorStop(0, "rgba(5, 18, 13, 0.56)");
  leftFade.addColorStop(0.55, "rgba(5, 18, 13, 0.36)");
  leftFade.addColorStop(0.82, "rgba(5, 18, 13, 0.12)");
  leftFade.addColorStop(1, "rgba(5, 18, 13, 0)");
  ctx.fillStyle = leftFade;
  ctx.fillRect(0, 0, 620, VIEW_H);
}

function currentTitleWallpaper() {
  const wallpapers = [titleArt, galleryImages[5], galleryImages[10]];
  return wallpapers[state.titleWallpaperIndex % wallpapers.length] || titleArt;
}

function drawOptions() {
  const x = 280;
  const y = 148;
  const w = 720;
  drawGlassPanel(x, y, w, 430, 0.70);
  drawPixelText(t("options"), x + 48, y + 58, 32, "#ffe38d", "left");

  for (const [index, channel] of ["musicVolume", "sfxVolume"].entries()) {
    const sliderY = y + 130 + index * 70;
    const selected = state.audioChannel === channel;
    drawPixelText(`${selected ? "› " : ""}${t(channel)}`, x + 36, sliderY, 17, selected ? "#ffe38d" : "#f7ecd1", "left");
    drawVolumeSlider(x + 260, sliderY - 28, 340, state[channel]);
    drawPixelText(`${Math.round(state[channel] * 100)}%`, x + 662, sliderY, 16, "#f7ecd1", "right");
    uiRects.push({ type: "volume", channel, x: x + 260, y: sliderY - 30, w: 340, h: 42 });
  }

  const langY = y + 298;
  drawPixelText(t("language"), x + 48, langY - 22, 18, "#f7ecd1", "left");
  for (let index = 0; index < languages.length; index += 1) {
    const lang = languages[index];
    const bx = x + 260 + index * 136;
    drawSmallButton(bx, langY - 48, 120, 42, i18n[lang].langName, state.lang === lang);
    uiRects.push({ type: "lang", lang, x: bx, y: langY - 48, w: 120, h: 42 });
  }

  drawSmallButton(x + 48, y + 344, 180, 50, t("back"), true);
  uiRects.push({ type: "back", x: x + 48, y: y + 344, w: 180, h: 50 });
  drawPixelText(t("audioControls"), x + w / 2, y + 418, 12, "#c7d9b0", "center");
}

function drawGallery() {
  const x = 120;
  const y = 28;
  drawGlassPanel(x, y, 1040, 664, 0.68);
  drawPixelText(t("galleryTitle"), x + 48, y + 58, 30, "#ffe38d", "left");

  for (let index = 0; index < galleryImages.length; index += 1) {
    const image = galleryImages[index];
    const column = index % 6;
    const row = Math.floor(index / 6);
    const gx = x + 36 + column * 164;
    const gy = y + 92 + row * 104;
    drawGlassImageFrame(image, gx, gy, 150, 84);
    uiRects.push({ type: "galleryImage", index, x: gx, y: gy, w: 150, h: 84 });
  }

  drawPixelText(t("sprites"), x + 48, y + 318, 16, "#f8e8bf", "left");

  if (miriel) {
    const frames = gallerySpriteFrames();
    let drawX = x + 90;
    let drawY = y + 388;
    for (let index = 0; index < frames.length; index += 1) {
      const frame = frames[index];
      const spriteX = drawX - frame.anchorX * 0.30;
      const spriteY = drawY - frame.anchorY * 0.30;
      const spriteW = frame.image.width * 0.30;
      const spriteH = frame.image.height * 0.30;
      ctx.drawImage(
        frame.image,
        spriteX,
        spriteY,
        spriteW,
        spriteH
      );
      uiRects.push({ type: "gallerySprite", index, x: spriteX, y: spriteY, w: spriteW, h: spriteH });
      drawX += 58;
      if ((index + 1) % 6 === 0) {
        drawX = x + 90;
        drawY += 74;
      }
    }
  }

  drawSmallButton(x + 48, y + 590, 180, 50, t("back"), true);
  uiRects.push({ type: "back", x: x + 48, y: y + 590, w: 180, h: 50 });

  if (state.galleryOpenIndex !== null) {
    drawGalleryModal(state.galleryOpenIndex);
  }
}

function gallerySpriteFrames() {
  if (!miriel) return [];
  return [...miriel.down, ...miriel.right, ...miriel.up, ...miriel.shoot];
}

function drawContainedImage(image, x, y, w, h) {
  if (!image.complete || image.naturalWidth <= 0) return;
  const scale = Math.min(w / image.naturalWidth, h / image.naturalHeight);
  const drawW = Math.round(image.naturalWidth * scale);
  const drawH = Math.round(image.naturalHeight * scale);
  const drawX = Math.round(x + (w - drawW) / 2);
  const drawY = Math.round(y + (h - drawH) / 2);
  ctx.drawImage(image, drawX, drawY, drawW, drawH);
}

function drawGlassImageFrame(image, x, y, w, h) {
  ctx.save();
  roundedRectPath(x - 5, y - 5, w + 10, h + 10, 10);
  ctx.shadowColor = "rgba(0, 0, 0, 0.54)";
  ctx.shadowBlur = 13;
  ctx.shadowOffsetY = 5;
  const frameFill = ctx.createLinearGradient(x, y, x, y + h);
  frameFill.addColorStop(0, "rgba(31, 67, 56, 0.88)");
  frameFill.addColorStop(1, "rgba(4, 18, 18, 0.94)");
  ctx.fillStyle = frameFill;
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "rgba(224, 187, 94, 0.74)";
  ctx.lineWidth = 2;
  ctx.stroke();

  roundedRectPath(x, y, w, h, 6);
  ctx.clip();
  ctx.fillStyle = "rgba(2, 10, 11, 0.88)";
  ctx.fillRect(x, y, w, h);
  drawContainedImage(image, x, y, w, h);
  ctx.restore();

  ctx.save();
  roundedRectPath(x + 0.5, y + 0.5, w - 1, h - 1, 5.5);
  ctx.strokeStyle = "rgba(154, 230, 194, 0.22)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}

function drawGalleryModal(index) {
  const image = index >= 0
    ? galleryImages[index]
    : gallerySpriteFrames()[-index - 1]?.image;
  if (!image) return;
  ctx.fillStyle = "rgba(3, 8, 8, 0.78)";
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  const x = 110;
  const y = 54;
  const w = 1060;
  const h = 600;
  drawGlassPanel(x, y, w, h, 0.84);
  drawContainedImage(image, x + 24, y + 24, w - 48, h - 58);

  const closeX = x + w - 58;
  const closeY = y + 18;
  drawSmallButton(closeX, closeY, 38, 38, "X", true);
  uiRects.push({ type: "galleryClose", x: closeX, y: closeY, w: 38, h: 38 });
}

function drawCredits() {
  const x = 230;
  const y = 118;
  drawGlassPanel(x, y, 820, 570, 0.72);
  drawPixelText(t("creditsTitle"), x + 48, y + 62, 30, "#ffe38d", "left");
  drawPixelText("BLADESONG 2", x + 48, y + 118, 24, "#f9d660", "left");
  drawPixelText("MIRIEL'S QUEST", x + 48, y + 154, 18, "#ffffff", "left");
  drawPixelText(`${t("version")} ${GAME_VERSION}`, x + 48, y + 190, 16, "#bfe8a2", "left");
  drawPixelText(t("madeBy"), x + 48, y + 236, 18, "#f8e8bf", "left");
  drawWrappedText(t("creditIdea"), x + 48, y + 278, 720, 24, 17, "#fff0b8", "left");
  drawWrappedText(t("creditTech"), x + 48, y + 310, 720, 24, 17, "#fff0b8", "left");
  drawWrappedText(t("creditConsult"), x + 48, y + 364, 720, 24, 17, "#fff0b8", "left");
  drawWrappedText(t("creditYana"), x + 48, y + 398, 720, 24, 17, "#fff0b8", "left");
  drawWrappedText(t("creditCombatAudio"), x + 48, y + 432, 720, 24, 17, "#fff0b8", "left");
  drawWrappedText(t("creditBasedOn"), x + 48, y + 466, 720, 24, 17, "#fff0b8", "left");

  drawSmallButton(x + 48, y + 500, 180, 50, t("back"), true);
  uiRects.push({ type: "back", x: x + 48, y: y + 500, w: 180, h: 50 });
}

function drawPauseMenu() {
  ctx.fillStyle = "rgba(3, 8, 8, 0.48)";
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  const x = 454;
  const y = 204;
  const w = 372;
  const rowH = 54;
  drawGlassPanel(x, y, w, 286, 0.74);
  drawPixelText(t("pause"), x + 48, y + 62, 30, "#ffe38d", "left");
  if (state.screen === "game" && isNecromancerHallCombat()) {
    drawGlassPanel(190, 506, 900, 122, .85);
    drawPixelText(t("necromancerHall") + "  ·  " + currentCryptObjectiveText(), VIEW_W / 2, 538, 18, "#ffe38d", "center");
    drawWrappedText(currentGameControlsHint(), VIEW_W / 2, 557, 864, 23, 15, "#fff0b8", "center");
  }

  for (let index = 0; index < pauseItems.length; index += 1) {
    const by = y + 104 + index * rowH;
    const selected = state.pauseIndex === index;
    drawMenuRow(x + 48, by, w - 96, 44, t(pauseItems[index]), selected);
    uiRects.push({ type: "pause", index, x: x + 48, y: by, w: w - 96, h: 44 });
  }
}

function drawPauseOptions() {
  ctx.fillStyle = "rgba(3, 8, 8, 0.54)";
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  drawOptions();
}

function drawMenuRow(x, y, w, h, label, selected, disabled = false) {
  ctx.save();
  roundedRectPath(x, y, w, h, 9);
  ctx.shadowColor = selected
    ? (disabled ? "rgba(142, 135, 106, 0.28)" : "rgba(121, 210, 164, 0.48)")
    : "rgba(0, 0, 0, 0.34)";
  ctx.shadowBlur = selected ? 15 : 7;
  ctx.shadowOffsetY = selected ? 2 : 4;

  const fill = ctx.createLinearGradient(x, y, x, y + h);
  if (disabled) {
    fill.addColorStop(0, selected ? "rgba(60, 67, 55, 0.84)" : "rgba(26, 35, 31, 0.74)");
    fill.addColorStop(1, "rgba(10, 17, 16, 0.86)");
  } else if (selected) {
    fill.addColorStop(0, "rgba(47, 91, 68, 0.94)");
    fill.addColorStop(0.48, "rgba(21, 55, 44, 0.92)");
    fill.addColorStop(1, "rgba(8, 27, 25, 0.96)");
  } else {
    fill.addColorStop(0, "rgba(22, 48, 40, 0.80)");
    fill.addColorStop(1, "rgba(5, 20, 19, 0.88)");
  }
  ctx.fillStyle = fill;
  ctx.fill();

  ctx.shadowColor = "transparent";
  roundedRectPath(x + 0.75, y + 0.75, w - 1.5, h - 1.5, 8.25);
  ctx.strokeStyle = selected
    ? (disabled ? "rgba(156, 147, 111, 0.46)" : "rgba(232, 195, 101, 0.88)")
    : "rgba(130, 207, 169, 0.26)";
  ctx.lineWidth = selected ? 2 : 1.25;
  ctx.stroke();

  roundedRectPath(x + 4, y + 4, w - 8, h - 8, 5.5);
  ctx.strokeStyle = selected && !disabled
    ? "rgba(161, 235, 200, 0.28)"
    : "rgba(161, 235, 200, 0.10)";
  ctx.lineWidth = 1;
  ctx.stroke();

  const shine = ctx.createLinearGradient(x + 12, y, x + w - 12, y);
  shine.addColorStop(0, "rgba(166, 235, 203, 0)");
  shine.addColorStop(0.35, selected && !disabled ? "rgba(183, 247, 216, 0.48)" : "rgba(150, 220, 187, 0.16)");
  shine.addColorStop(1, "rgba(166, 235, 203, 0)");
  ctx.fillStyle = shine;
  ctx.fillRect(Math.round(x + 12), Math.round(y + 5), Math.round(w - 24), selected ? 2 : 1);

  if (selected) {
    ctx.fillStyle = disabled ? "rgba(151, 141, 104, 0.58)" : "rgba(232, 195, 101, 0.94)";
    ctx.fillRect(Math.round(x + 7), Math.round(y + 9), 3, Math.max(4, Math.round(h - 18)));
  }
  ctx.restore();

  const textColor = disabled ? "#777f78" : selected ? "#fff2be" : "#dfdbc1";
  drawPixelText(label, x + w / 2, y + h / 2 + 7, 16, textColor, "center");
  if (selected) {
    drawPixelText(">", x - 22, y + h / 2 + 7, 22, disabled ? "#8e876d" : "#ffe38d", "center");
  }
}

function drawVolumeSlider(x, y, w, volume) {
  const trackX = x + 8;
  const trackY = y + 16;
  const trackW = w - 16;
  const trackH = 14;
  const fillW = Math.round(trackW * volume);

  ctx.save();
  roundedRectPath(trackX, trackY, trackW, trackH, 7);
  ctx.fillStyle = "rgba(2, 12, 13, 0.86)";
  ctx.fill();
  ctx.strokeStyle = "rgba(139, 217, 179, 0.24)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  if (fillW > 0) {
    roundedRectPath(trackX + 2, trackY + 2, Math.max(4, fillW - 4), trackH - 4, 5);
    const fill = ctx.createLinearGradient(trackX, trackY, trackX + trackW, trackY);
    fill.addColorStop(0, "rgba(91, 185, 137, 0.92)");
    fill.addColorStop(0.72, "rgba(147, 214, 157, 0.96)");
    fill.addColorStop(1, "rgba(226, 188, 96, 0.96)");
    ctx.fillStyle = fill;
    ctx.fill();
  }

  const knobX = trackX + fillW;
  const knobY = trackY + trackH / 2;
  ctx.shadowColor = "rgba(220, 181, 88, 0.72)";
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(knobX, knobY, 10, 0, Math.PI * 2);
  ctx.fillStyle = "#f0d790";
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.beginPath();
  ctx.arc(knobX, knobY, 5, 0, Math.PI * 2);
  ctx.fillStyle = "#6fc293";
  ctx.fill();
  ctx.restore();
}

function drawSmallButton(x, y, w, h, label, selected) {
  ctx.save();
  roundedRectPath(x, y, w, h, 8);
  ctx.shadowColor = selected ? "rgba(120, 211, 164, 0.42)" : "rgba(0, 0, 0, 0.34)";
  ctx.shadowBlur = selected ? 13 : 6;
  ctx.shadowOffsetY = 3;
  const fill = ctx.createLinearGradient(x, y, x, y + h);
  fill.addColorStop(0, selected ? "rgba(45, 88, 67, 0.94)" : "rgba(21, 48, 40, 0.82)");
  fill.addColorStop(1, selected ? "rgba(8, 28, 25, 0.96)" : "rgba(4, 18, 18, 0.90)");
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.shadowColor = "transparent";
  roundedRectPath(x + 0.75, y + 0.75, w - 1.5, h - 1.5, 7.25);
  ctx.strokeStyle = selected ? "rgba(230, 192, 99, 0.88)" : "rgba(137, 215, 177, 0.28)";
  ctx.lineWidth = selected ? 2 : 1.25;
  ctx.stroke();
  ctx.fillStyle = selected ? "rgba(169, 238, 204, 0.38)" : "rgba(143, 220, 184, 0.14)";
  ctx.fillRect(Math.round(x + 10), Math.round(y + 5), Math.max(1, Math.round(w - 20)), 1);
  ctx.restore();
  drawPixelText(label, x + w / 2, y + h / 2 + 7, 16, selected ? "#fff2be" : "#e2ddc3", "center");
}

function drawGlassButton(x, y, w, h, label) {
  ctx.save();
  roundedRectPath(x, y, w, h, 8);
  ctx.shadowColor = "rgba(0, 0, 0, 0.50)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  const fill = ctx.createLinearGradient(x, y, x, y + h);
  fill.addColorStop(0, "rgba(26, 57, 48, 0.80)");
  fill.addColorStop(0.48, "rgba(8, 27, 24, 0.76)");
  fill.addColorStop(1, "rgba(3, 13, 13, 0.88)");
  ctx.fillStyle = fill;
  ctx.fill();

  ctx.shadowColor = "transparent";
  roundedRectPath(x + 0.75, y + 0.75, w - 1.5, h - 1.5, 7.25);
  ctx.strokeStyle = "rgba(220, 181, 88, 0.68)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  roundedRectPath(x + 3, y + 3, w - 6, h - 6, 5);
  ctx.strokeStyle = "rgba(143, 221, 183, 0.15)";
  ctx.lineWidth = 1;
  ctx.stroke();

  const shine = ctx.createLinearGradient(x + 10, y, x + w - 10, y);
  shine.addColorStop(0, "rgba(126, 218, 177, 0)");
  shine.addColorStop(0.35, "rgba(161, 232, 201, 0.34)");
  shine.addColorStop(0.75, "rgba(126, 218, 177, 0.08)");
  shine.addColorStop(1, "rgba(126, 218, 177, 0)");
  ctx.fillStyle = shine;
  ctx.fillRect(Math.round(x + 10), Math.round(y + 4), Math.round(w - 20), 1);

  ctx.fillStyle = "rgba(218, 177, 82, 0.82)";
  ctx.fillRect(Math.round(x + 8), Math.round(y + 8), 2, Math.max(4, Math.round(h - 16)));
  ctx.restore();
  drawPixelText(label, x + w / 2, y + h / 2 + 6, 15, "#ffe8ad", "center");
}

function drawGlassPanel(x, y, w, h, alpha = 0.62) {
  ctx.save();
  const largePanel = w >= 380 && h >= 140;
  roundedRectPath(x, y, w, h, 16);
  ctx.shadowColor = "rgba(0, 0, 0, 0.60)";
  ctx.shadowBlur = largePanel ? 22 : 10;
  ctx.shadowOffsetY = largePanel ? 9 : 4;
  const fill = ctx.createLinearGradient(x, y, x, y + h);
  fill.addColorStop(0, `rgba(18, 46, 39, ${Math.min(1, alpha * 0.92)})`);
  fill.addColorStop(0.34, `rgba(5, 24, 22, ${alpha})`);
  fill.addColorStop(1, `rgba(1, 10, 12, ${Math.min(1, alpha + 0.10)})`);
  ctx.fillStyle = fill;
  ctx.fill();

  ctx.shadowColor = "transparent";
  roundedRectPath(x + 1, y + 1, w - 2, h - 2, 15);
  ctx.strokeStyle = "rgba(220, 181, 88, 0.70)";
  ctx.lineWidth = 2;
  ctx.stroke();

  roundedRectPath(x + 5, y + 5, w - 10, h - 10, 11);
  ctx.strokeStyle = "rgba(137, 218, 180, 0.20)";
  ctx.lineWidth = 1;
  ctx.stroke();

  roundedRectPath(x + 6, y + 6, w - 12, h - 12, 10);
  ctx.clip();
  const sheen = ctx.createLinearGradient(x, y, x + w * 0.70, y + h);
  sheen.addColorStop(0, "rgba(190, 243, 218, 0.13)");
  sheen.addColorStop(0.24, "rgba(123, 206, 169, 0.035)");
  sheen.addColorStop(0.48, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(Math.round(x + 6), Math.round(y + 6), Math.round(w - 12), Math.round(h - 12));
  ctx.restore();

  ctx.save();
  const topLight = ctx.createLinearGradient(x + 20, y, x + w - 20, y);
  topLight.addColorStop(0, "rgba(130, 218, 177, 0)");
  topLight.addColorStop(0.22, "rgba(156, 232, 194, 0.50)");
  topLight.addColorStop(0.78, "rgba(220, 181, 88, 0.32)");
  topLight.addColorStop(1, "rgba(220, 181, 88, 0)");
  ctx.fillStyle = topLight;
  ctx.fillRect(Math.round(x + 20), Math.round(y + 11), Math.round(w - 40), 2);

  if (largePanel) {
    ctx.fillStyle = "rgba(226, 188, 96, 0.86)";
    ctx.fillRect(Math.round(x + 15), Math.round(y + 15), 14, 2);
    ctx.fillRect(Math.round(x + 15), Math.round(y + 15), 2, 14);
    ctx.fillRect(Math.round(x + w - 29), Math.round(y + h - 17), 14, 2);
    ctx.fillRect(Math.round(x + w - 17), Math.round(y + h - 29), 2, 14);
  }
  ctx.restore();
}

function drawGlassDivider(x, y, h) {
  ctx.save();
  const divider = ctx.createLinearGradient(x, y, x, y + h);
  divider.addColorStop(0, "rgba(142, 224, 184, 0)");
  divider.addColorStop(0.18, "rgba(142, 224, 184, 0.22)");
  divider.addColorStop(0.50, "rgba(221, 182, 89, 0.42)");
  divider.addColorStop(0.82, "rgba(142, 224, 184, 0.22)");
  divider.addColorStop(1, "rgba(142, 224, 184, 0)");
  ctx.fillStyle = divider;
  ctx.fillRect(Math.round(x), Math.round(y), 1, Math.round(h));
  ctx.fillStyle = "rgba(142, 224, 184, 0.08)";
  ctx.fillRect(Math.round(x + 1), Math.round(y + 10), 1, Math.max(0, Math.round(h - 20)));
  ctx.restore();
}

function roundedRectPath(x, y, w, h, radius) {
  const r = Math.max(0, Math.min(radius, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawPixelPanel(x, y, w, h, fill, border) {
  block(x, y, w, h, border);
  block(x + 8, y + 8, w - 16, h - 16, fill);
  block(x + 16, y + 16, w - 32, 4, "#395f3e");
}

function drawPixelText(text, x, y, size, color, align = "left") {
  ctx.save();
  ctx.font = `700 ${size}px "Trebuchet MS", Arial, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  ctx.lineWidth = Math.max(3, Math.floor(size / 5));
  ctx.strokeStyle = "#070b09";
  ctx.strokeText(text, Math.round(x), Math.round(y));
  ctx.fillStyle = color;
  ctx.fillText(text, Math.round(x), Math.round(y));
  ctx.restore();
}

function drawPixelEllipse(x, y, w, h, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(Math.round(x + w / 2), Math.round(y + h / 2), Math.round(w / 2), Math.round(h / 2), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function block(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

let isRestoringSave = false;

function hasValidSaveGame() {
  return readSaveGame() !== null;
}

function readSaveGame() {
  try {
    const serialized = window.localStorage.getItem(SAVE_STORAGE_KEY);
    if (!serialized) return null;
    const save = JSON.parse(serialized);
    if (!save || save.version !== SAVE_VERSION || !save.progress || !save.player) return null;
    if (!normalizeSaveCheckpoint(save.checkpoint)) return null;
    return save;
  } catch (error) {
    console.warn("Could not read the saved game.", error);
    return null;
  }
}

function normalizeSaveCheckpoint(checkpoint) {
  if (!checkpoint || !checkpoint.spawn) return null;
  const { screen, location, spawn } = checkpoint;
  if (screen === "home" && !homeLocations[location]) return null;
  if (screen === "game" && !SAVE_COMBAT_LOCATIONS.includes(location)) return null;
  if (screen !== "home" && screen !== "game") return null;
  if (!Number.isFinite(spawn.x) || !Number.isFinite(spawn.y)) return null;
  const dir = ["left", "right", "up", "down"].includes(spawn.dir) ? spawn.dir : "down";
  return {
    screen,
    location,
    spawn: { x: spawn.x, y: spawn.y, dir },
  };
}

function currentSaveCheckpoint(override = null) {
  if (override) return normalizeSaveCheckpoint(override);
  const spawn = { x: player.x, y: player.y, dir: player.dir };
  if (state.screen === "home") {
    return normalizeSaveCheckpoint({ screen: "home", location: state.homeLocation, spawn });
  }
  if (state.screen === "game") {
    return normalizeSaveCheckpoint({ screen: "game", location: state.combatLocation, spawn });
  }
  return null;
}

function buildSaveProgress() {
  const progress = {};
  for (const key of SAVE_PROGRESS_KEYS) {
    const value = state[key];
    progress[key] = Array.isArray(value) ? [...value] : value;
  }
  return progress;
}

function buildPlayerSave() {
  return {
    hp: player.hp,
    powerShotCooldown: player.powerShotCooldown,
    fireArrowSkillCooldown: player.fireArrowSkillCooldown,
    lightArrowSkillCooldown: player.lightArrowSkillCooldown,
    magicFlaskCooldown: player.magicFlaskCooldown,
    fireArrows: player.fireArrows,
    fireArrowParts: { ...player.fireArrowParts },
  };
}

function autosaveGame(reason, checkpointOverride = null) {
  if (isRestoringSave || (developerScene && !developerSaveTest)) return false;
  const checkpoint = currentSaveCheckpoint(checkpointOverride);
  if (!checkpoint) return false;

  const save = {
    version: SAVE_VERSION,
    gameVersion: GAME_VERSION,
    savedAt: new Date().toISOString(),
    reason,
    checkpoint,
    progress: buildSaveProgress(),
    player: buildPlayerSave(),
  };

  try {
    window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(save));
    state.saveAvailable = true;
    state.saveNotice = t("autosaveComplete");
    state.saveNoticeTime = 2.4;
    return true;
  } catch (error) {
    console.warn("Could not save the game.", error);
    return false;
  }
}

function savedProgressValueIsCompatible(key, value) {
  const current = state[key];
  if (Array.isArray(current)) {
    return Array.isArray(value)
      && value.length === current.length
      && value.every((item) => typeof item === typeof current[0]);
  }
  return typeof value === typeof current && (typeof value !== "number" || Number.isFinite(value));
}

function applySavedProgress(progress) {
  state.twinBladesCleared = progress.tunnelRoomsCleared?.[0] === true;
  state.barracksArmorDown.fill(false);
  // Earlier saves only recorded the encounter and the flask quest.
  state.barnVisited = progress.barnEncounterStatus === "cleared" ||
    progress.magicFlaskBottleCollected === true || progress.flaskHealSkillUnlocked === true ||
    ["flaskReady", "returnToPeasant", "complete"].includes(progress.magicFlaskQuestStatus);
  // Older saves never acquired this new objective; do not lock an existing run.
  state.cryptBatsSeen = progress.cryptBatsSeen === true;
  state.katarinaFarewellPending = progress.katarinaFarewellPending === true;
  state.torenMeeting = "unknown";
  state.magicFlaskGrannyMet = false;
  for (const key of SAVE_PROGRESS_KEYS) {
    const value = progress[key];
    if (!savedProgressValueIsCompatible(key, value)) continue;
    state[key] = Array.isArray(value) ? [...value] : value;
  }
  state.magicFlaskRiddleStep = clamp(state.magicFlaskRiddleStep, 0, 3);
  state.barnDoorHp = clamp(state.barnDoorHp, 0, DASKWOOD_BARN_DOOR_TARGET.maxHp);
  state.cryptBrazierProgress = clamp(state.cryptBrazierProgress, 0, 3);
}

function applySavedPlayer(savedPlayer, spawn) {
  player.x = spawn.x;
  player.y = spawn.y;
  player.dir = spawn.dir;
  player.facing = spawn.dir === "left" ? -1 : 1;
  if (Number.isFinite(savedPlayer.hp)) player.hp = clamp(savedPlayer.hp, 0, PLAYER_MAX_HP);
  if (Number.isFinite(savedPlayer.powerShotCooldown)) player.powerShotCooldown = Math.max(0, savedPlayer.powerShotCooldown);
  if (Number.isFinite(savedPlayer.fireArrowSkillCooldown)) player.fireArrowSkillCooldown = Math.max(0, savedPlayer.fireArrowSkillCooldown);
  if (Number.isFinite(savedPlayer.lightArrowSkillCooldown)) player.lightArrowSkillCooldown = Math.max(0, savedPlayer.lightArrowSkillCooldown);
  if (Number.isFinite(savedPlayer.magicFlaskCooldown)) player.magicFlaskCooldown = Math.max(0, savedPlayer.magicFlaskCooldown);
  if (Number.isFinite(savedPlayer.fireArrows)) player.fireArrows = Math.max(0, Math.floor(savedPlayer.fireArrows));
  if (savedPlayer.fireArrowParts && typeof savedPlayer.fireArrowParts === "object") {
    for (const part of FIRE_ARROW_PARTS) {
      if (typeof savedPlayer.fireArrowParts[part] === "boolean") {
        player.fireArrowParts[part] = savedPlayer.fireArrowParts[part];
      }
    }
  }
  player.moveClock = 0;
  player.shootClock = 0;
  player.hurtClock = 0;
  player.hurtEffectTime = 0;
  player.powerShotCastTime = 0;
  player.aimTargetX = null;
  player.aimTargetY = null;
  updateCamera();
}

function restoreCombatCheckpoint(checkpoint) {
  const { location, spawn } = checkpoint;
  if (isCryptSaveLocation(location)) {
    startCryptLocation(location, spawn);
  } else if (location === COMBAT_LOCATION_DASKWOOD_VILLAGE) {
    startDaskwoodVillageCombat(spawn, state.villageReturnTarget);
  } else if (location === COMBAT_LOCATION_DASKWOOD_BARN) {
    startDaskwoodBarn(spawn);
  } else if (location === COMBAT_LOCATION_DASKWOOD_TOWN_HALL) {
    startDaskwoodTownHall(spawn);
  } else if (state.magicFlaskQuestStatus === "complete") {
    startClearingAfterMagicFlaskQuest();
  } else {
    startCombatGame();
  }
}

function isCryptSaveLocation(location) {
  return [
    COMBAT_LOCATION_CRYPT_APPROACH,
    COMBAT_LOCATION_CRYPT_HUB,
    COMBAT_LOCATION_CRYPT_BRAZIER,
    COMBAT_LOCATION_CRYPT_AMBUSH,
    COMBAT_LOCATION_CRYPT_ALTAR,
    COMBAT_LOCATION_LOWER_CATACOMB,
    COMBAT_LOCATION_TWIN_BLADES,
    COMBAT_LOCATION_TUNNEL_BONE_GALLERY,
    COMBAT_LOCATION_TUNNEL_FLOODED_ECHO,
    COMBAT_LOCATION_TUNNEL_BOUND_SOULS,
    COMBAT_LOCATION_CASTLE_THRESHOLD,
    COMBAT_LOCATION_DEAD_BARRACKS,
    COMBAT_LOCATION_NECROMANCER_HALL,
  ].includes(location);
}

function continueSavedGame() {
  bath.reset();
  const save = readSaveGame();
  const checkpoint = normalizeSaveCheckpoint(save?.checkpoint);
  if (!save || !checkpoint) {
    state.saveAvailable = false;
    return false;
  }

  isRestoringSave = true;
  try {
    resetPlayerDeathState();
    stopIntroVoice();
    stopDoorKnockLoop();
    stopHomeAmbience();
    pauseTitleMusic();
    pauseHomeMusic();
    pauseLevelMusic();
    pauseDaskwoodMusic();
    resetBarnEncounterState();
    resetCryptChapterState();
    resetLevelState();
    resetGrimgoldHome();
    resetForestZombieHome();
    resetStrangePeasantHome();
    resetZombieGrannyHome();
    applySavedProgress(save.progress);
    state.homeDialogueNode = null;
    state.combatCinematic = null;
    state.combatCinematicIndex = 0;
    state.homeMessage = "";
    state.homeMessageTime = 0;
    state.levelMessage = "";
    state.levelMessageTime = 0;

    if (checkpoint.screen === "home") {
      startHomeMode(checkpoint.location, checkpoint.spawn);
    } else {
      restoreCombatCheckpoint(checkpoint);
    }
    applySavedPlayer(save.player, checkpoint.spawn);
    state.saveAvailable = true;
    state.saveNotice = "";
    state.saveNoticeTime = 0;
    return true;
  } catch (error) {
    console.warn("Could not restore the saved game.", error);
    returnToTitle();
    state.saveAvailable = hasValidSaveGame();
    return false;
  } finally {
    isRestoringSave = false;
  }
}

function startGame() {
  bath.reset();
  startStory();
}

function startStory() {
  resetPlayerDeathState();
  state.screen = "story";
  state.paused = false;
  state.pausePanel = "menu";
  state.sceneFade = 0;
  state.storyTextIndex = 0;
  state.storyTypingDone = false;
  state.storyVoiceEnded = false;
  state.storyVoiceFailed = false;
  state.dialogueNode = "wake";
  state.homeDialogueNode = null;
  state.flakyQuestStatus = "notStarted";
  state.flakyTouchCooldown = 0;
  Object.assign(streetGuardGreeting, { cooldown: 0, visibleTime: 0, armed: true, lineIndex: -1 });
  state.doorQuestStatus = "inactive";
  state.katarinaFarewellPending = false;
  state.homeMirielOutfit = "home";
  state.forestZombieDefeated = false;
  state.fireArrowSkillUnlocked = false;
  state.lightArrowSkillUnlocked = false;
  state.flaskHealSkillUnlocked = false;
  state.magicFlaskQuestStatus = "notStarted";
  state.magicFlaskGrannyMet = false;
  state.magicFlaskGrannyAsked = false;
  state.magicFlaskBottleDropped = false;
  state.magicFlaskBottleCollected = false;
  state.magicFlaskRiddleStep = 0;
  state.torenMeeting = "notMet";
  state.gameCompleted = false;
  state.freeRoam = false;
  state.endingStage = "none";
  state.endingChoiceIndex = 0;
  state.endingDialogueIndex = 0;
  state.endingTimer = 0;
  state.endingFade = 0;
  state.endingCreditsOffset = 0;
  resetBarnEncounterState();
  resetCryptChapterState();
  state.combatLocation = COMBAT_LOCATION_CLEARING;
  state.villageReturnTarget = "daskwood";
  state.combatCinematic = null;
  state.combatCinematicIndex = 0;
  state.homeMessage = "";
  state.homeMessageTime = 0;
  resetGrimgoldHome();
  resetForestZombieHome();
  resetStrangePeasantHome();
  resetZombieGrannyHome();
  controls.left = false;
  controls.right = false;
  controls.up = false;
  controls.down = false;
  pauseTitleMusic();
  stopDoorKnockLoop();
  stopHomeAmbience();
  tryPlayHomeMusic();
  playIntroVoice();
}

function playMorningNode(key) {
  state.dialogueNode = key;
  playMorningVoice(dialogueNodes[key].voice);
}

function playMorningVoice(src) {
  morningVoice.pause();
  if (!src) return;
  morningVoice.src = src;
  morningVoice.volume = state.sfxVolume;
  morningVoice.play().catch(error => {
    // A quick choice can interrupt a pending load. Text remains playable on errors.
    if (error.name !== "AbortError") console.warn("Morning voice unavailable", src, error);
  });
}

function playIntroVoice() {
  morningVoice.pause();
  state.storyVoiceEnded = false;
  state.storyVoiceFailed = false;
  introVoiceSound.pause();
  introVoiceSound.currentTime = 0;
  introVoiceSound.volume = state.sfxVolume;
  const play = introVoiceSound.play();
  if (play && typeof play.catch === "function") {
    play.catch(() => {
      state.storyVoiceEnded = true;
      state.storyVoiceFailed = true;
    });
  }
}

function stopIntroVoice() {
  introVoiceSound.pause();
  introVoiceSound.currentTime = 0;
  state.storyVoiceEnded = true;
}

function isForestHomeLocation(locationId = state.homeLocation) {
  return locationId === "forest1" || locationId === "forest2";
}

function isDaskwoodMusicLocation(locationId = state.homeLocation) {
  return isForestHomeLocation(locationId) || locationId === "daskwood" || locationId === "daskwoodHouse";
}

function startHomeMode(locationId = "bedroom", spawn = null) {
  if (locationId === "forest2") forestWildlife.reset();
  if (locationId === "daskwood") hollowTime = 0;
  streetRiverRenderer?.reset();
  morningVoice.pause();
  streetGuardGreeting.visibleTime = 0;
  streetGuardGreeting.armed = true;
  const location = homeLocations[locationId] || homeLocations.bedroom;
  let point = spawn || location.start;
  if (locationId === "hall") point = nearestHomeWalkablePoint(point, locationId);
  const wasDaskwoodLocation = isDaskwoodMusicLocation(state.homeLocation);
  const isDaskwoodLocation = isDaskwoodMusicLocation(locationId);

  state.screen = "home";
  state.paused = false;
  state.pausePanel = "menu";
  state.homeLocation = locationId;
  if (bath.inside(locationId)) state.homeMessageTime = 0;
  bath.choice = 0;
  if (!bath.inside(locationId)) bath.swimsuit = false;
  state.homeDialogueNode = null;
  state.gardenBenchId = null;
  if (locationId === "daskwoodHouse") {
    hearthAlert = hearthTime = 0;
    resetZombieGrannyHome();
    state.magicFlaskGrannyMet = true;
  }
  if (state.flakyQuestStatus === "notStarted" && !bath.inside(locationId)) {
    showHomeMessage("homeMorningTask", 2.4);
  }
  player.x = point.x;
  player.y = point.y;
  player.dir = point.dir || "down";
  player.facing = point.dir === "left" ? -1 : 1;
  player.moveClock = 0;
  player.idleClock = 0;
  player.homeVelX = 0;
  player.homeVelY = 0;
  player.shootClock = 0;
  player.hurtClock = 0;
  controls.left = false;
  controls.right = false;
  controls.up = false;
  controls.down = false;
  camera.x = clamp(player.x - VIEW_W * 0.50, 0, HOME_MAP_W - VIEW_W);
  camera.y = clamp(player.y - VIEW_H * 0.58, 0, HOME_MAP_H - VIEW_H);
  if (bath.inside(locationId)) updateHomeCamera();
  if (isDaskwoodLocation) {
    // After loading a save in the village the last home room is unrelated, so trust the playing track.
    tryPlayDaskwoodMusic(!wasDaskwoodLocation && daskwoodMusic.paused);
  } else {
    pauseLevelMusic();
    pauseDaskwoodMusic();
    tryPlayHomeMusic();
  }
  maybeStartDoorQuest();
}

function startCombatGame() {
  state.screen = "game";
  state.combatLocation = COMBAT_LOCATION_CLEARING;
  state.paused = false;
  state.pausePanel = "menu";
  resetLevelState();
  player.x = 810;
  player.y = 120;
  player.dir = "down";
  player.facing = 1;
  player.moveClock = 0;
  player.shootClock = 0;
  player.hurtClock = 0;
  player.hurtEffectTime = 0;
  player.hp = PLAYER_MAX_HP;
  player.aimTargetX = null;
  player.aimTargetY = null;
  player.powerShotCooldown = 0;
  player.powerShotCastTime = 0;
  player.powerShotAimX = 1;
  player.powerShotAimY = 0;
  player.fireArrowSkillCooldown = 0;
  player.lightArrowSkillCooldown = 0;
  player.magicFlaskCooldown = 0;
  player.healFlash = 0;
  player.fireArrows = 0;
  clearFireArrowParts();
  arrows.length = 0;
  skeletonArrows.length = 0;
  spiritOrbs.length = 0;
  spiritEchoPools.length = 0;
  headmanKnives.length = 0;
  headmanAoes.length = 0;
  headmanCrystals.length = 0;
  necromancerAnchors.length = 0;
  necromancerSoulSpearLines.length = 0;
  necromancerGraveHands.length = 0;
  necromancerDeathWaves.length = 0;
  necromancerSoulBursts.length = 0;
  necromancerSoulFragments.length = 0;
  necromancerGraveTrapOrbs.length = 0;
  spawnHoles.length = 0;
  firePartDrops.length = 0;
  nextZombieId = 1;
  zombies = createZombies();
  state.zombiesKilled = 0;
  state.startingZombiesKilled = 0;
  state.nextPartDropKill = randomInt(PART_DROP_MIN_KILLS, PART_DROP_MAX_KILLS);
  state.zombieSpawnTimer = 0;
  state.levelMessage = "";
  state.levelMessageTime = 0;
  state.combatCinematic = null;
  state.combatCinematicIndex = 0;
  updateCamera();
  pauseTitleMusic();
  stopHomeAmbience();
  stopDoorKnockLoop();
  tryPlayDaskwoodMusic(daskwoodMusic.paused);
}

function resetLevelState() {
  twinBlades.resetTombs();
  cryptBats.reset();
  stopBrazierThought();
  levelState.trapTriggered = false;
  levelState.trapApproachPending = false;
  levelState.treeSpawned = false;
  levelState.treeBurnLeft = 0;
  levelState.treeHp = 3;
  levelState.phase = 0;
  levelState.waveSpawningActive = false;
  levelState.bossSpawned = false;
  levelState.bossDefeated = false;
  levelState.exitUnlocked = false;
}

function resetBarnEncounterState() {
  state.barnVisited = false;
  state.magicFlaskGrannyMet = false;
  state.magicFlaskGrannyAsked = false;
  state.magicFlaskCapCollected = false;
  state.magicFlaskBottleDropped = false;
  state.magicFlaskBottleCollected = false;
  state.magicFlaskRiddleStep = 0;
  state.barnEncounterStatus = "calm";
  state.barnDoorHp = DASKWOOD_BARN_DOOR_TARGET.maxHp;
  state.barnDoorHitFlash = 0;
  state.barnExtraSpawnTimer = 0;
  state.barnExtraSpawnCount = 0;
  state.barnCinematicBuildTimer = 0;
  state.barnCinematicBuildCount = 0;
  state.townHallBossDefeated = false;
  state.headmanNoteDropped = false;
  state.headmanNoteRead = false;
  state.headmanNoteX = DASKWOOD_TOWN_HALL_BOSS_SPAWN.x;
  state.headmanNoteY = DASKWOOD_TOWN_HALL_BOSS_SPAWN.y;
}

function resetCryptChapterState() {
  cryptGraves.reset(true);
  state.cryptBrazierLit = [false, false, false];
  state.cryptBrazierProgress = 0;
  state.cryptBrazierFailureTime = 0;
  state.cryptBatsSeen = false;
  state.cryptBrazierThoughtHeard = false;
  state.cryptAmbushStatus = "locked";
  state.cryptRustyKeyCollected = false;
  state.cryptClueFound = false;
  state.lowerCatacombCleared = false;
  state.twinBladesCleared = false;
  state.tunnelRoomsCleared = [false, false, false];
  state.castleThresholdStatus = "unvisited";
  state.castleThresholdDoorClosed = false;
  state.deadBarracksStatus = "unvisited";
  state.barracksArmorDown.fill(false);
  state.hallIntroSeen = false;
  resetDeadBarracksRuntime();
  skeletonArrows.length = 0;
  spiritOrbs.length = 0;
}

function resetDeadBarracksRuntime() {
  state.deadBarracksFirstDeathKind = null;
  state.deadBarracksPairTimer = 0;
  frostBolts.length = 0;
  webTraps.length = 0;
  player.frostSlowTime = 0;
  player.webRootTime = 0;
}

function returnToTitle() {
  twinBlades.resetTombs();
  cryptBats.reset();
  stopBrazierThought();
  morningVoice.pause();
  bath.reset();
  resetPlayerDeathState();
  state.screen = "title";
  state.paused = false;
  state.pausePanel = "menu";
  state.sceneFade = 0;
  state.galleryOpenIndex = null;
  state.menuIndex = 0;
  controls.left = false;
  controls.right = false;
  controls.up = false;
  controls.down = false;
  pauseLevelMusic();
  pauseHomeMusic();
  pauseDaskwoodMusic();
  stopIntroVoice();
  stopHomeAmbience();
  stopDoorKnockLoop();
  tryPlayTitleMusic();
}

let voiceHeldByPause = false;

function togglePause() {
  if (state.screen !== "game" && state.screen !== "home") return;
  state.paused = !state.paused;
  if (twinBlades.opening()) twinBlades.pauseTombs(state.paused);
  if (state.paused && state.screen==="game" && currentTunnelRoomIndex()===0) boneGallery.stop();
  if (state.paused) {
    voiceHeldByPause = !morningVoice.paused && !morningVoice.ended;
    morningVoice.pause();
  } else if (voiceHeldByPause) {
    voiceHeldByPause = false;
    morningVoice.play().catch(() => {});
  }
  state.pauseIndex = 0;
  state.pausePanel = "menu";
  controls.left = false;
  controls.right = false;
  controls.up = false;
  controls.down = false;
  applyAudioVolumes();
}

function activatePauseItem() {
  const item = pauseItems[state.pauseIndex];
  if (item === "resume") {
    togglePause();
  } else if (item === "options") {
    state.pausePanel = "options";
  } else if (item === "title") {
    returnToTitle();
  }
}

function activateMenu() {
  const item = menuItems[state.menuIndex];
  if (item === "newGame") startGame();
  else if (item === "continueGame") continueSavedGame();
  else if (item === "changeWallpaper") state.titleWallpaperIndex = (state.titleWallpaperIndex + 1) % 3;
  else state.screen = item;
}

function advanceStory(skipVoice = false) {
  if (!state.storyTypingDone) {
    state.storyTextIndex = currentIntroText().length;
    state.storyTypingDone = true;
    if (!skipVoice) return;
  }
  if (!introVoiceCanAdvance() && !skipVoice) return;

  stopIntroVoice();
  state.screen = "dialogue";
  if (developerScene === "morningVoices") tryPlayHomeMusic();
  playMorningNode("wake");
}

function chooseDialogue(index) {
  const node = dialogueNodes[state.dialogueNode] || dialogueNodes.wake;
  const choice = node.choices[index];
  if (!choice) return;

  if (choice.action === "startHome") {
    morningVoice.pause();
    startHomeMode("bedroom");
    autosaveGame("morning_started");
    return;
  }

  playMorningNode(choice.next || "wake");
}

function chooseHomeDialogue(index) {
  if (!DEVELOPER_MODE_ENABLED && state.homeDialogueNode === "modDoor") return;
  const node = homeDialogueNodes[state.homeDialogueNode];
  if (!node) return;

  const choice = node.choices[index];
  if (!choice) return;

  if (choice.action === "startFlakyQuest") {
    morningVoice.pause();
    state.flakyQuestStatus = "needFish";
    state.homeDialogueNode = null;
    showHomeMessage("homeQuestStartedFlaky", 2.8);
    return;
  }

  if (choice.action === "completeFlakyQuest") {
    state.flakyQuestStatus = "complete";
    state.homeDialogueNode = null;
    morningVoice.pause();
    showHomeMessage("homeQuestCompleteFlaky", 3.2);
    autosaveGame("flaky_quest_complete");
    return;
  }

  if (choice.action === "finishGrimgoldDialogue") {
    morningVoice.pause();
    state.homeDialogueNode = null;
    state.katarinaFarewellPending = true;
    startGrimgoldLeaving();
    return;
  }

  if (choice.action === "finishKatarinaFarewell") {
    morningVoice.pause();
    state.katarinaFarewellPending = false;
    state.homeDialogueNode = null;
    autosaveGame("katarina_farewell_complete");
    return;
  }

  if (choice.action === "modStartCombat") {
    state.homeDialogueNode = null;
    state.homeMirielOutfit = "combat";
    state.doorQuestStatus = "armed";
    state.magicFlaskQuestStatus = "complete";
    state.magicFlaskGrannyAsked = true;
    state.magicFlaskBottleCollected = true;
    state.magicFlaskCapCollected = true;
    state.flaskHealSkillUnlocked = true;
    startCombatGame();
    return;
  }

  if (choice.action === "modStartClearingBoss") {
    state.homeDialogueNode = null;
    state.homeMirielOutfit = "combat";
    state.doorQuestStatus = "armed";
    state.forestZombieDefeated = true;
    state.magicFlaskQuestStatus = "complete";
    state.magicFlaskGrannyAsked = true;
    state.magicFlaskBottleDropped = false;
    state.magicFlaskBottleCollected = true;
    state.magicFlaskCapCollected = true;
    state.flaskHealSkillUnlocked = true;
    state.townHallBossDefeated = true;
    state.headmanNoteDropped = true;
    state.headmanNoteRead = true;
    state.fireArrowSkillUnlocked = false;
    state.lightArrowSkillUnlocked = false;
    player.hp = PLAYER_MAX_HP;
    player.powerShotCooldown = 0;
    player.fireArrowSkillCooldown = 0;
    player.lightArrowSkillCooldown = 0;
    player.magicFlaskCooldown = 0;
    startClearingBossFight(0);
    return;
  }

  if (choice.action === "modStartDaskwood") {
    state.homeDialogueNode = null;
    startDaskwoodAfterBoss();
    return;
  }

  if (choice.action === "modStartDaskwoodVillage") {
    state.homeDialogueNode = null;
    state.magicFlaskGrannyMet = false;
    state.magicFlaskQuestStatus = "started";
    state.magicFlaskGrannyAsked = false;
    state.magicFlaskCapCollected = false;
    state.magicFlaskBottleDropped = false;
    state.magicFlaskBottleCollected = false;
    state.magicFlaskRiddleStep = 0;
    state.flaskHealSkillUnlocked = false;
    state.townHallBossDefeated = false;
    state.headmanNoteDropped = false;
    state.headmanNoteRead = false;
    state.lightArrowSkillUnlocked = false;
    state.barnEncounterStatus = "calm";
    state.barnDoorHp = DASKWOOD_BARN_DOOR_TARGET.maxHp;
    startDaskwoodVillageCombat(DASKWOOD_VILLAGE_SPAWN, "daskwood");
    return;
  }

  if (choice.action === "modStartTownHallBoss") {
    state.homeDialogueNode = null;
    state.homeMirielOutfit = "combat";
    state.doorQuestStatus = "armed";
    state.forestZombieDefeated = true;
    state.magicFlaskQuestStatus = "flaskReady";
    state.magicFlaskGrannyAsked = true;
    state.magicFlaskCapCollected = true;
    state.magicFlaskBottleDropped = false;
    state.magicFlaskBottleCollected = true;
    state.magicFlaskRiddleStep = 3;
    state.flaskHealSkillUnlocked = true;
    state.townHallBossDefeated = false;
    state.headmanNoteDropped = false;
    state.headmanNoteRead = false;
    state.lightArrowSkillUnlocked = false;
    state.barnEncounterStatus = "cleared";
    state.villageReturnTarget = "daskwood";
    player.magicFlaskCooldown = 0;
    startDaskwoodTownHall(DASKWOOD_TOWN_HALL_SPAWN);
    return;
  }

  if (choice.action === "modStartCrypt") {
    state.homeDialogueNode = null;
    state.homeMirielOutfit = "combat";
    state.doorQuestStatus = "armed";
    state.forestZombieDefeated = true;
    state.magicFlaskQuestStatus = "complete";
    state.magicFlaskGrannyAsked = true;
    state.magicFlaskCapCollected = true;
    state.magicFlaskBottleCollected = true;
    state.flaskHealSkillUnlocked = true;
    state.townHallBossDefeated = true;
    state.headmanNoteDropped = false;
    state.headmanNoteRead = true;
    state.fireArrowSkillUnlocked = true;
    state.lightArrowSkillUnlocked = false;
    player.hp = PLAYER_MAX_HP;
    player.powerShotCooldown = 0;
    player.fireArrowSkillCooldown = 0;
    player.lightArrowSkillCooldown = 0;
    player.magicFlaskCooldown = 0;
    resetCryptChapterState();
    startCryptLocation(COMBAT_LOCATION_CRYPT_APPROACH, CRYPT_APPROACH_SPAWN);
    return;
  }

  if (choice.action === "modStartDeadBarracks") {
    state.homeDialogueNode = null;
    state.homeMirielOutfit = "combat";
    state.doorQuestStatus = "armed";
    state.forestZombieDefeated = true;
    state.magicFlaskQuestStatus = "complete";
    state.magicFlaskGrannyAsked = true;
    state.magicFlaskCapCollected = true;
    state.magicFlaskBottleCollected = true;
    state.flaskHealSkillUnlocked = true;
    state.townHallBossDefeated = true;
    state.headmanNoteRead = true;
    state.fireArrowSkillUnlocked = true;
    state.lightArrowSkillUnlocked = true;
    player.hp = PLAYER_MAX_HP;
    player.powerShotCooldown = 0;
    player.fireArrowSkillCooldown = 0;
    player.lightArrowSkillCooldown = 0;
    player.magicFlaskCooldown = 0;
    resetCryptChapterState();
    state.cryptBrazierLit = [true, true, true];
    state.cryptAmbushStatus = "cleared";
    state.cryptRustyKeyCollected = true;
    state.cryptClueFound = true;
    state.lowerCatacombCleared = true;
    state.tunnelRoomsCleared = [true, true, true];
    state.castleThresholdStatus = "complete";
    state.castleThresholdDoorClosed = true;
    startCryptLocation(COMBAT_LOCATION_DEAD_BARRACKS, DEAD_BARRACKS_SPAWN);
    return;
  }

  if (choice.action === "modStartFinalNecromancer") {
    state.homeDialogueNode = null;
    state.homeMirielOutfit = "combat";
    state.doorQuestStatus = "armed";
    state.forestZombieDefeated = true;
    state.magicFlaskQuestStatus = "complete";
    state.magicFlaskGrannyAsked = true;
    state.magicFlaskCapCollected = true;
    state.magicFlaskBottleCollected = true;
    state.flaskHealSkillUnlocked = true;
    state.townHallBossDefeated = true;
    state.headmanNoteRead = true;
    state.fireArrowSkillUnlocked = true;
    state.lightArrowSkillUnlocked = true;
    state.castleThresholdStatus = "complete";
    state.castleThresholdDoorClosed = true;
    player.hp = PLAYER_MAX_HP;
    player.powerShotCooldown = 0;
    player.fireArrowSkillCooldown = 0;
    player.lightArrowSkillCooldown = 0;
    player.magicFlaskCooldown = 0;
    resetCryptChapterState();
    state.castleThresholdStatus = "complete";
    state.castleThresholdDoorClosed = true;
    startCryptLocation(COMBAT_LOCATION_NECROMANCER_HALL, { x: 430, y: 560, dir: "right" });
    return;
  }

  if (choice.action === "modStartFreeRoam") {
    startFreeRoam();
    return;
  }

  if (choice.action === "modContinueNormal") {
    state.homeDialogueNode = null;
    continueNormalDoorRoute();
    return;
  }

  if (choice.action === "startMagicFlaskQuest") {
    morningVoice.pause();
    state.magicFlaskQuestStatus = "started";
    state.magicFlaskGrannyMet = false;
    state.magicFlaskGrannyAsked = false;
    state.magicFlaskCapCollected = false;
    state.magicFlaskBottleDropped = false;
    state.magicFlaskBottleCollected = false;
    state.magicFlaskRiddleStep = 0;
    state.homeDialogueNode = null;
    showHomeMessage("homeQuestStartedMagicFlask", 2.8);
    return;
  }

  if (choice.action === "finishGrannyFirstTalk") {
    morningVoice.pause();
    state.magicFlaskGrannyAsked = true;
    state.homeDialogueNode = null;
    showHomeMessage("magicFlaskBarnUnlocked", 2.6);
    updateMagicFlaskProgress();
    return;
  }

  if (choice.action === "failGrannyRiddles") {
    morningVoice.pause();
    achievements.collect("pocket", state.homeDialogueNode);
    state.magicFlaskRiddleStep = 0;
    state.homeDialogueNode = null;
    return;
  }

  if (choice.action === "finishGrannyRiddles") {
    state.magicFlaskRiddleStep = 3;
    state.homeDialogueNode = "grannyRewardWithCap";
    playMorningVoice(homeDialogueNodes.grannyRewardWithCap.voice);
    return;
  }

  if (choice.action === "dropMagicFlaskBottle") {
    state.magicFlaskBottleDropped = true;
    state.homeDialogueNode = null;
    showHomeMessage("magicFlaskBottleDropped", 2.4);
    updateMagicFlaskProgress();
    return;
  }

  if (choice.action === "unlockMagicFlaskHeal") {
    morningVoice.pause();
    state.magicFlaskGrannyAsked = true;
    state.magicFlaskCapCollected = true;
    state.flaskHealSkillUnlocked = true;
    state.homeDialogueNode = null;
    updateMagicFlaskProgress();
    showHomeMessage("magicFlaskHealUnlocked", 3.4);
    autosaveGame("magic_flask_skill_unlocked");
    return;
  }

  if (choice.action === "completeMagicFlaskQuest") {
    morningVoice.pause();
    state.magicFlaskQuestStatus = "complete";
    state.homeDialogueNode = null;
    showHomeMessage("homeMagicFlaskReturnClearing", 3.0);
    autosaveGame("magic_flask_quest_complete");
    return;
  }

  if (choice.action === "closeHomeDialogue") {
    if (node.voice) morningVoice.pause();
    if (choice.voice) playMorningVoice(choice.voice);
    if (state.homeDialogueNode === "torenPondKindness") {
      achievements.unlock("torenMet");
      autosaveGame("toren_met");
    }
    state.homeDialogueNode = null;
    return;
  }

  state.homeDialogueNode = choice.next || null;
  // Toren himself is silent, so a voiced reply can follow a page without a voice.
  const nextVoice = homeDialogueNodes[choice.next]?.voice;
  if (node.voice || nextVoice) playMorningVoice(nextVoice);
}

function startCryptLocation(locationId, spawn) {
  cryptChestTime = null;
  if (spawn === CRYPT_APPROACH_FROM_HUB_SPAWN) state.cryptBatsSeen = true;
  if (locationId===COMBAT_LOCATION_TUNNEL_BONE_GALLERY) boneGallery.reset();
  galleryBones.reset();
  if (state.combatCinematic === "barracksVictory") {
    morningVoice.pause();
    state.combatCinematic=null;
  }
  barracksArmor.reset();
  barracksDraft.reset();
  cryptGraves.reset();
  altarOpeningAt = -Infinity;
  altarOpeningVoice = null;
  state.screen = "game";
  state.combatLocation = locationId;
  state.paused = false;
  state.pausePanel = "menu";
  state.sceneFade = 0.62;
  resetLevelState();
  levelState.bossDefeated = true;
  levelState.exitUnlocked = true;
  player.x = spawn.x;
  player.y = spawn.y;
  player.dir = spawn.dir || "up";
  player.facing = player.dir === "left" ? -1 : 1;
  player.moveClock = 0;
  player.shootClock = 0;
  player.hurtClock = 0;
  player.hurtEffectTime = 0;
  player.frostSlowTime = 0;
  player.webRootTime = 0;
  player.aimTargetX = null;
  player.aimTargetY = null;
  player.powerShotCastTime = 0;
  arrows.length = 0;
  skeletonArrows.length = 0;
  spiritOrbs.length = 0;
  spiritEchoPools.length = 0;
  frostBolts.length = 0;
  webTraps.length = 0;
  headmanKnives.length = 0;
  headmanAoes.length = 0;
  headmanCrystals.length = 0;
  necromancerAnchors.length = 0;
  necromancerSoulSpearLines.length = 0;
  necromancerGraveHands.length = 0;
  necromancerDeathWaves.length = 0;
  necromancerSoulBursts.length = 0;
  necromancerSoulFragments.length = 0;
  necromancerGraveTrapOrbs.length = 0;
  spawnHoles.length = 0;
  firePartDrops.length = 0;
  zombies = [];
  state.levelMessage = "";
  state.levelMessageTime = 0;

  if (
    locationId === COMBAT_LOCATION_CRYPT_AMBUSH
    && state.cryptAmbushStatus !== "cleared"
    && state.cryptAmbushStatus !== "reward"
  ) {
    state.cryptAmbushStatus = "fight";
    zombies = createCryptAmbushEnemies();
    showLevelMessage(t("cryptAmbushBegins"), 2.2);
  }

  if (locationId === COMBAT_LOCATION_LOWER_CATACOMB && !state.lowerCatacombCleared) {
    zombies = createLowerCatacombSpirits();
  }
  if (isTwinBladesCombat() && !state.twinBladesCleared) {
    zombies=twinBlades.spawn();
    player.lightArrowSkillCooldown=0;
  }

  const tunnelRoomIndex = currentTunnelRoomIndex();
  if (tunnelRoomIndex >= 0 && !state.tunnelRoomsCleared[tunnelRoomIndex]) {
    zombies = createTunnelRoomEnemies(tunnelRoomIndex);
  }

  if (locationId === COMBAT_LOCATION_CASTLE_THRESHOLD && state.castleThresholdStatus === "unvisited") {
    state.castleThresholdStatus = "waiting";
    state.castleThresholdDoorClosed = false;
  }
  state.deadBarracksFirstDeathKind = null;
  state.deadBarracksPairTimer = 0;
  if (locationId === COMBAT_LOCATION_DEAD_BARRACKS && state.deadBarracksStatus !== "cleared") {
    state.deadBarracksStatus = "fight";
    zombies = createDeadBarracksEnemies();
  }
  if (locationId === COMBAT_LOCATION_NECROMANCER_HALL) {
    state.necromancerPhase = 1;
    showLevelMessage(t("necromancerRitual"), 3);
    state.lotanariHp = LOTANARI_MAX_HP;
    state.lotanariFreed = false;
    state.lotanariFreedTime = 0;
    state.lotanariDefeated = false;
    state.lotanariFailTime = 0;
    spawnNecromancerAnchors();
    zombies = [createMainNecromancer(NECROMANCER_LANDING.x, NECROMANCER_LANDING.y)];
    if (!state.hallIntroSeen && (!developerScene || developerScene === "cryptThrone")) {
      startCombatCinematic("hallDebt");
      enterVoicedCinematicStep();
    }
  }
  controls.left = false;
  controls.right = false;
  controls.up = false;
  controls.down = false;
  camera.x = clamp(player.x - VIEW_W * 0.46, 0, HOME_MAP_W - VIEW_W);
  camera.y = state.combatCinematic === "hallDebt" ? 0 : clamp(player.y - VIEW_H * 0.54, 0, HOME_MAP_H - VIEW_H);
  if (isTwinBladesCombat()) twinBlades.frameRoom();
  if (tunnelRoomIndex===1) bogArchers.reset();
  if (tunnelRoomIndex>=1) loadGuardianClips();
  pauseTitleMusic();
  pauseHomeMusic();
  pauseLevelMusic();
  stopHomeAmbience();
  stopDoorKnockLoop();
  tryPlayDaskwoodMusic(daskwoodMusic.paused);
  if (locationId === COMBAT_LOCATION_CASTLE_THRESHOLD) {
    autosaveGame("underground_gate_checkpoint", {
      screen: "game",
      location: COMBAT_LOCATION_CASTLE_THRESHOLD,
      spawn: CASTLE_THRESHOLD_SPAWN,
    });
  } else if (locationId === COMBAT_LOCATION_TWIN_BLADES && !state.twinBladesCleared) {
    autosaveGame("twin_blades_reached", {
      screen: "game",
      location: COMBAT_LOCATION_TWIN_BLADES,
      spawn: twinBlades.entry,
    });
  } else if (tunnelRoomIndex >= 0 && !state.tunnelRoomsCleared[tunnelRoomIndex]) {
    autosaveGame(`tunnel_room_${tunnelRoomIndex + 1}_reached`, {
      screen: "game",
      location: locationId,
      spawn: TUNNEL_LEFT_SPAWN,
    });
  } else if (locationId === COMBAT_LOCATION_DEAD_BARRACKS) {
    autosaveGame("dead_barracks_reached", {
      screen: "game",
      location: COMBAT_LOCATION_DEAD_BARRACKS,
      spawn: DEAD_BARRACKS_SPAWN,
    });
  } else if (locationId === COMBAT_LOCATION_NECROMANCER_HALL) {
    autosaveGame("hall_of_debt_reached", {
      screen: "game",
      location: COMBAT_LOCATION_NECROMANCER_HALL,
      spawn: NECROMANCER_HALL_FROM_BARRACKS_SPAWN,
    });
  }
}

function startCryptDeveloperScene(sceneId) {
  state.homeMirielOutfit = "combat";
  state.doorQuestStatus = "armed";
  state.magicFlaskQuestStatus = "complete";
  state.flaskHealSkillUnlocked = true;
  state.townHallBossDefeated = true;
  state.headmanNoteDropped = false;
  state.headmanNoteRead = true;
  state.fireArrowSkillUnlocked = true;
  state.lightArrowSkillUnlocked = false;
  player.hp = PLAYER_MAX_HP;
  player.powerShotCooldown = 0;
  player.fireArrowSkillCooldown = 0;
  player.lightArrowSkillCooldown = 0;
  player.magicFlaskCooldown = 0;
  resetCryptChapterState();

  if (sceneId === "cryptDeathTest") {
    state.lightArrowSkillUnlocked = true;
    state.castleThresholdStatus = "complete";
    startCryptLocation(COMBAT_LOCATION_DEAD_BARRACKS, DEAD_BARRACKS_SPAWN);
    zombies = [];
    player.hp = 1;
    damagePlayerFromEnemy(1, 0.9, "physical");
  } else if (sceneId === "cryptHitFxPhysical"
    || sceneId === "cryptHitFxSpectral"
    || sceneId === "cryptHitFxFrost"
    || sceneId === "cryptHitFxWeb"
    || sceneId === "cryptPlayerFxHeal"
    || sceneId === "cryptPlayerFxPower") {
    state.lightArrowSkillUnlocked = true;
    startCryptLocation(COMBAT_LOCATION_DEAD_BARRACKS, { x: 836, y: 510, dir: "down" });
    zombies = [];
    player.hp = PLAYER_MAX_HP;
    player.hurtEffectKind = sceneId === "cryptHitFxSpectral"
      ? "spectral"
      : sceneId === "cryptHitFxFrost"
        ? "frost"
        : "physical";
    const previewHitEffect = sceneId === "cryptHitFxPhysical"
      || sceneId === "cryptHitFxSpectral"
      || sceneId === "cryptHitFxFrost";
    player.hurtEffectTime = previewHitEffect ? 999 : 0;
    player.webRootTime = sceneId === "cryptHitFxWeb" ? 999 : 0;
    player.frostSlowTime = sceneId === "cryptHitFxFrost" ? 999 : 0;
    player.healFlash = sceneId === "cryptPlayerFxHeal" ? 999 : 0;
    player.powerShotCastTime = sceneId === "cryptPlayerFxPower" ? 999 : 0;
  } else if (sceneId === "cryptApproach") {
    startCryptLocation(COMBAT_LOCATION_CRYPT_APPROACH, CRYPT_APPROACH_SPAWN);
  } else if (sceneId === "cryptHub") {
    startCryptLocation(COMBAT_LOCATION_CRYPT_HUB, CRYPT_HUB_SPAWN);
  } else if (sceneId === "cryptHubDoor") {
    startCryptLocation(COMBAT_LOCATION_CRYPT_HUB, { x: 836, y: 830, dir: "down" });
  } else if (sceneId === "cryptHubLockedDoor") {
    startCryptLocation(COMBAT_LOCATION_CRYPT_HUB, { x: 1500, y: 474, dir: "right" });
  } else if (sceneId === "cryptGraves") {
    state.lang = "ru";
    startCryptLocation(COMBAT_LOCATION_CRYPT_BRAZIER, { x: 234, y: 711, dir: "left" });
  } else if (sceneId === "cryptBrazier" || sceneId === "cryptBrazierLit" || sceneId === "cryptBrazierTune") {
    if (sceneId === "cryptBrazierLit" || sceneId === "cryptBrazierTune") {
      state.cryptBrazierLit = [true, true, true];
      state.cryptBrazierProgress = CRYPT_BRAZIER_SEQUENCE.length;
      state.cryptAmbushStatus = "ready";
    }
    startCryptLocation(COMBAT_LOCATION_CRYPT_BRAZIER, { x: 836, y: 500, dir: "up" });
  } else if (sceneId === "cryptAmbush") {
    state.cryptBrazierLit = [true, true, true];
    state.cryptAmbushStatus = "ready";
    startCryptLocation(COMBAT_LOCATION_CRYPT_AMBUSH, CRYPT_AMBUSH_SPAWN);
  } else if (sceneId === "cryptReward") {
    state.cryptBrazierLit = [true, true, true];
    state.cryptAmbushStatus = "reward";
    startCryptLocation(COMBAT_LOCATION_CRYPT_AMBUSH, { x: 1320, y: 350, dir: "up" });
  } else if (sceneId === "cryptAltar" || sceneId === "cryptNote") {
    state.cryptBrazierLit = [true, true, true];
    state.cryptAmbushStatus = "cleared";
    state.cryptRustyKeyCollected = true;
    startCryptLocation(
      COMBAT_LOCATION_CRYPT_ALTAR,
      sceneId === "cryptNote" ? { x: 836, y: 390, dir: "up" } : CRYPT_ALTAR_SPAWN
    );
  } else if (sceneId === "cryptTwinBlades" || sceneId === "cryptTwinBladesClear") {
    state.lang="ru";
    state.cryptBrazierLit.fill(true);
    state.cryptAmbushStatus="cleared";
    state.cryptRustyKeyCollected=state.cryptClueFound=state.lowerCatacombCleared=true;
    state.lightArrowSkillUnlocked=true;
    state.twinBladesCleared=sceneId==="cryptTwinBladesClear";
    startCryptLocation(COMBAT_LOCATION_TWIN_BLADES,twinBlades.entry);
    // A direct preview has no earlier menu gesture to enable browser audio.
    if (sceneId==="cryptTwinBlades") twinBlades.waitForPreview();
  } else if (sceneId === "cryptLower" || sceneId === "cryptLowerPassage") {
    state.cryptBrazierLit = [true, true, true];
    state.cryptAmbushStatus = "cleared";
    state.cryptRustyKeyCollected = true;
    state.cryptClueFound = true;
    state.lightArrowSkillUnlocked = true;
    player.lightArrowSkillCooldown = 0;
    if (sceneId === "cryptLowerPassage") state.lowerCatacombCleared = true;
    startCryptLocation(
      COMBAT_LOCATION_LOWER_CATACOMB,
      sceneId === "cryptLowerPassage" ? { x: 836, y: 180, dir: "up" } : LOWER_CATACOMB_SPAWN
    );
  } else if (
    sceneId === "cryptTunnel1" || sceneId === "cryptGalleryLight"
    || sceneId === "cryptTunnel2"
    || sceneId === "cryptTunnel3"
    || sceneId === "cryptTunnelGuard"
    || sceneId === "cryptTunnelDuel"
    || sceneId === "cryptTunnelDuel2"
    || sceneId === "cryptTunnelDuel3"
    || sceneId === "cryptTunnelFx1"
    || sceneId === "cryptTunnelFx2"
    || sceneId === "cryptTunnelFx3"
    || sceneId === "cryptTunnelPassage"
    || sceneId === "cryptTunnelPassage3"
  ) {
    const roomIndex = sceneId === "cryptTunnel2"
      ? 1
      : ["cryptTunnel3","cryptTunnelPassage3","cryptTunnelDuel3","cryptTunnelFx3",
         "cryptTunnelDuel2","cryptTunnelFx2","cryptTunnelGuard","cryptTunnelDuel"].includes(sceneId)
        ? 2
        : 0;
    const locations = [
      COMBAT_LOCATION_TUNNEL_BONE_GALLERY,
      COMBAT_LOCATION_TUNNEL_FLOODED_ECHO,
      COMBAT_LOCATION_TUNNEL_BOUND_SOULS,
    ];
    state.cryptBrazierLit = [true, true, true];
    state.cryptAmbushStatus = "cleared";
    state.cryptRustyKeyCollected = true;
    state.cryptClueFound = true;
    state.lowerCatacombCleared = true;
    state.tunnelRoomsCleared = state.tunnelRoomsCleared.map((_, index) => index < roomIndex);
    state.twinBladesCleared = true;
    state.lightArrowSkillUnlocked = true;
    player.lightArrowSkillCooldown = 0;
    if (sceneId === "cryptTunnelPassage" || sceneId === "cryptGalleryLight") state.tunnelRoomsCleared[0] = true;
    if (sceneId === "cryptTunnelPassage3") state.tunnelRoomsCleared = [true, true, true];
    const spawn = sceneId === "cryptTunnelGuard"
      || sceneId === "cryptTunnelDuel"
      || sceneId === "cryptTunnelDuel2"
      || sceneId === "cryptTunnelDuel3"
      || sceneId === "cryptTunnelFx1"
      || sceneId === "cryptTunnelFx2"
      || sceneId === "cryptTunnelFx3"
      ? { x: 1200, y: 510, dir: "right" }
      : sceneId === "cryptTunnelPassage"
        ? { x: 1600, y: 510, dir: "right" }
        : sceneId === "cryptTunnelPassage3"
          ? { x: 1600, y: 510, dir: "right" }
        : sceneId === "cryptGalleryLight" ? { x: 836, y: 470, dir: "down" } : TUNNEL_LEFT_SPAWN;
    startCryptLocation(locations[roomIndex], spawn);
    if (sceneId === "cryptTunnelDuel" || sceneId === "cryptTunnelDuel2" || sceneId === "cryptTunnelDuel3") {
      const guardian = createSpectralGuardian(
        TUNNEL_GUARDIAN_SPAWN.x,
        TUNNEL_GUARDIAN_SPAWN.y,
        TUNNEL_GUARDIAN_HP[roomIndex],
        roomIndex
      );
      guardian.walkSpeed = 0;
      guardian.attackSpeed = 0;
      guardian.orbCooldown = 99;
      zombies = [guardian];
    } else if (sceneId === "cryptTunnelFx1" || sceneId === "cryptTunnelFx2" || sceneId === "cryptTunnelFx3") {
      const guardian = createSpectralGuardian(
        TUNNEL_GUARDIAN_SPAWN.x,
        TUNNEL_GUARDIAN_SPAWN.y,
        TUNNEL_GUARDIAN_HP[roomIndex],
        roomIndex
      );
      guardian.walkSpeed = 0;
      guardian.attackSpeed = 0;
      guardian.orbCooldown = 0;
      zombies = [guardian];
    }
  } else if (sceneId.startsWith("cryptBarracks")) {
    state.cryptBrazierLit = [true, true, true];
    state.cryptAmbushStatus = "cleared";
    state.cryptRustyKeyCollected = true;
    state.cryptClueFound = true;
    state.lowerCatacombCleared = true;
    state.tunnelRoomsCleared = [true, true, true];
    state.lightArrowSkillUnlocked = true;
    state.castleThresholdStatus = "complete";
    state.castleThresholdDoorClosed = true;
    if (sceneId === "cryptBarracksVictory") {
      state.lang="ru";
      startCryptLocation(COMBAT_LOCATION_DEAD_BARRACKS,{x:386,y:636,dir:"right"});
      for (const enemy of zombies) handleDeadBarracksEnemyDeath(enemy);
      return;
    }
    if (sceneId === "cryptBarracksDraft") {
      state.lang = "ru";
      state.deadBarracksStatus = "cleared";
    }
    const spawn = sceneId === "cryptBarracksDraft"
      ? { x: 805, y: 338, dir: "up" }
      : sceneId === "cryptBarracksGate"
      ? { x: 1470, y: 475, dir: "right" }
      : sceneId === "cryptBarracksReturn"
        ? { x: 135, y: 475, dir: "left" }
        : DEAD_BARRACKS_SPAWN;
    startCryptLocation(COMBAT_LOCATION_DEAD_BARRACKS, spawn);
    const knight = deadBarracksEnemy("deathKnight");
    const mage = deadBarracksEnemy("arcaneKnight");
    if (sceneId === "cryptBarracksTestKnightFirst" && knight && mage) {
      knight.x = 720;
      knight.y = 475;
      knight.hp = 0.5;
      knight.debugHold = true;
      mage.x = 1120;
      mage.y = 350;
      mage.debugHold = true;
    } else if (sceneId === "cryptBarracksTestMageFirst" && knight && mage) {
      mage.x = 720;
      mage.y = 475;
      mage.hp = 1;
      mage.debugHold = true;
      knight.x = 1040;
      knight.y = 520;
      knight.debugHold = true;
    } else if (sceneId === "cryptBarracksTestPair" && knight && mage) {
      knight.x = 680;
      knight.y = 420;
      knight.hp = 0.5;
      knight.debugHold = true;
      mage.x = 760;
      mage.y = 560;
      mage.hp = 1;
      mage.debugHold = true;
    } else if (sceneId === "cryptBarracksTestControl" && knight && mage) {
      knight.hp = 0;
      knight.state = "fallen";
      knight.debugHold = true;
      mage.x = 620;
      mage.y = 475;
      mage.frostCooldown = 1.35;
      mage.webCooldown = 0.15;
    } else if (sceneId === "cryptBarracksTestKnightDamage" && knight && mage) {
      knight.x = 720;
      knight.y = 475;
      knight.debugHold = true;
      mage.hp = 0;
      mage.state = "fallen";
      mage.debugHold = true;
    } else if ((sceneId === "cryptBarracksTestDodge" || sceneId === "cryptBarracksTestDodgeForced") && knight && mage) {
      knight.hp = 0;
      knight.state = "fallen";
      knight.debugHold = true;
      mage.x = 720;
      mage.y = 475;
      mage.frostCooldown = 999;
      mage.webCooldown = 999;
      mage.debugDodgeOnly = true;
      mage.forceLightDodge = sceneId === "cryptBarracksTestDodgeForced";
    } else if (sceneId === "cryptBarracksTestCharge" && knight && mage) {
      mage.hp = 0;
      mage.state = "fallen";
      mage.debugHold = true;
      knight.x = 650;
      knight.y = 475;
      knight.chargeCooldown = 0;
    } else if (sceneId === "cryptBarracksTestRageDamage" && knight && mage) {
      mage.hp = 0;
      mage.state = "fallen";
      mage.debugHold = true;
      knight.x = 330;
      knight.y = 475;
      knight.enraged = true;
      knight.chargeCooldown = 999;
      knight.meleeCooldown = 0;
    } else if (sceneId === "cryptBarracksTestReviveFx" && knight && mage) {
      knight.x = 760;
      knight.y = 475;
      knight.state = "revive";
      knight.actionTime = 0.82;
      knight.debugHold = true;
      mage.x = 1040;
      mage.y = 430;
      mage.state = "resurrect";
      mage.actionTime = 0.82;
      mage.debugHold = true;
    } else if (sceneId === "cryptBarracksTestFrostFx" && knight && mage) {
      knight.hp = 0;
      knight.state = "fallen";
      knight.debugHold = true;
      mage.x = 880;
      mage.y = 475;
      mage.frostCooldown = 0;
      mage.webCooldown = 999;
    } else if (sceneId === "cryptBarracksTestWebFx" && knight && mage) {
      knight.hp = 0;
      knight.state = "fallen";
      knight.debugHold = true;
      mage.x = 880;
      mage.y = 475;
      mage.frostCooldown = 999;
      mage.webCooldown = 0;
    }
  } else if (sceneId === "cryptLotanariTune") {
    state.lightArrowSkillUnlocked = true;
    state.castleThresholdStatus = "complete";
    state.deadBarracksStatus = "cleared";
    state.hallIntroSeen = true;
    startCryptLocation(COMBAT_LOCATION_NECROMANCER_HALL, { x: 825, y: 430, dir: "up" });
    zombies = [];
    necromancerAnchors.length = 0;
    state.lotanariFreed = false;
    state.lotanariHp = LOTANARI_MAX_HP;
  } else if (sceneId === "cryptThrone") {
    state.lightArrowSkillUnlocked = true;
    state.hallIntroSeen = false;
    if (new URLSearchParams(location.search).has("voice")) {
      state.lang = "ru";
      state.castleThresholdStatus = "complete";
      state.deadBarracksStatus = "cleared";
      startCryptLocation(COMBAT_LOCATION_DEAD_BARRACKS, { x: DEAD_BARRACKS_GATE_ZONE.x1 - 48, y: 510, dir: "right" });
    } else {
      startCryptLocation(COMBAT_LOCATION_NECROMANCER_HALL, NECROMANCER_HALL_FROM_BARRACKS_SPAWN);
    }
  } else if (sceneId === "finalNecromancer") {
    state.lightArrowSkillUnlocked = true;
    startCryptLocation(COMBAT_LOCATION_NECROMANCER_HALL, { x: 430, y: 560, dir: "right" });
  } else if (sceneId === "cryptThreshold" || sceneId === "cryptThresholdScene" || sceneId === "cryptThresholdComplete") {
    state.cryptBrazierLit = [true, true, true];
    state.cryptAmbushStatus = "cleared";
    state.cryptRustyKeyCollected = true;
    state.cryptClueFound = true;
    state.lowerCatacombCleared = true;
    state.tunnelRoomsCleared = [true, true, true];
    state.lightArrowSkillUnlocked = true;
    if (sceneId === "cryptThresholdComplete") {
      state.castleThresholdStatus = "complete";
      state.castleThresholdDoorClosed = true;
    }
    // Start outside the trigger so the first movement unlocks browser audio.
    const voicePreview = sceneId === "cryptThresholdScene" && new URLSearchParams(location.search).has("voice");
    const spawn = sceneId === "cryptThresholdScene"
      ? { x: voicePreview ? CASTLE_THRESHOLD_DAGGERS.x - CASTLE_THRESHOLD_DAGGERS.radius - 32 : 640, y: 515, dir: "right" }
      : sceneId === "cryptThresholdComplete"
        ? { x: 1500, y: 515, dir: "right" }
        : CASTLE_THRESHOLD_SPAWN;
    if (voicePreview) state.lang = "ru";
    startCryptLocation(COMBAT_LOCATION_CASTLE_THRESHOLD, spawn);
  } else {
    startCryptLocation(COMBAT_LOCATION_CRYPT_APPROACH, CRYPT_APPROACH_SPAWN);
  }
}

function startTownHallNoteDeveloperScene() {
  state.homeMirielOutfit = "combat";
  state.doorQuestStatus = "armed";
  state.magicFlaskQuestStatus = "returnToPeasant";
  state.flaskHealSkillUnlocked = true;
  state.townHallBossDefeated = true;
  state.headmanNoteDropped = true;
  state.headmanNoteRead = false;
  state.headmanNoteX = 836;
  state.headmanNoteY = 420;
  player.hp = PLAYER_MAX_HP;
  player.powerShotCooldown = 0;
  player.magicFlaskCooldown = 0;
  startDaskwoodTownHall({ x: 836, y: 520, dir: "up" });
}

function startModDoorDeveloperScene() {
  state.homeMirielOutfit = "home";
  state.doorQuestStatus = "inactive";
  state.flakyQuestStatus = "notStarted";
  startHomeMode("hall", {
    x: homeQuestPoints.frontDoor.interactX,
    y: homeQuestPoints.frontDoor.interactY + 52,
    dir: "up",
  });
}

function startEndingDeveloperScene() {
  state.combatLocation = COMBAT_LOCATION_NECROMANCER_HALL;
  state.homeMirielOutfit = "combat";
  state.hallIntroSeen = true;
  state.necromancerPhase = 4;
  state.lotanariFreed = true;
  state.lotanariFreedTime = 0;
  state.lotanariDefeated = false;
  player.x = 760;
  player.y = 560;
  player.dir = "up";
  player.facing = 1;
  player.hp = PLAYER_MAX_HP;
  const corpse = createMainNecromancer(1035, 505);
  corpse.hp = 0;
  corpse.state = "dying";
  corpse.stateTime = 1;
  zombies = [corpse];
  pauseTitleMusic();
  pauseHomeMusic();
  pauseLevelMusic();
  tryPlayDaskwoodMusic(true);
  startEndingSequence(corpse, developerScene === "ending");
}

function startClearingTrapDeveloperScene(sceneId) {
  state.homeMirielOutfit = "combat";
  state.doorQuestStatus = "armed";
  state.magicFlaskQuestStatus = "complete";
  state.flaskHealSkillUnlocked = true;
  state.townHallBossDefeated = true;
  state.fireArrowSkillUnlocked = false;
  player.hp = PLAYER_MAX_HP;
  // clearingTrapShove and clearingTrapHeadOn show the two shield zombie achievements.
  if (["clearingTrapBrute", "clearingTrapShove", "clearingTrapHeadOn"].includes(sceneId)) {
    startClearingAfterMagicFlaskQuest();
    levelState.trapTriggered = true;
    levelState.treeSpawned = true;
    levelState.treeHp = 0;
    levelState.phase = 3;
    levelState.waveSpawningActive = false;
    levelState.bossSpawned = false;
    levelState.bossDefeated = false;
    levelState.exitUnlocked = false;
    state.combatCinematic = null;
    state.combatCinematicIndex = 0;
    state.levelMessage = "";
    state.levelMessageTime = 0;
    player.x = 1250;
    player.y = 470;
    player.dir = "left";
    player.facing = -1;
    player.moveClock = 0;
    player.shootClock = 0;
    player.hurtClock = 99;
    player.aimTargetX = null;
    player.aimTargetY = null;
    const brute = createFatZombie(650, 470, 0);
    brute.state = "walk";
    brute.stateTime = 0;
    brute.chargeCooldown = 0.35;
    const upperZombie = createZombie(890, 444, 0);
    const lowerZombie = createZombie(1030, 496, 0);
    upperZombie.state = "walk";
    upperZombie.stateTime = 0;
    lowerZombie.state = "walk";
    lowerZombie.stateTime = 0;
    zombies = [brute, upperZombie, lowerZombie];
    if (sceneId === "clearingTrapShove") {
      for (const [x, y] of [[820, 500], [960, 440], [1100, 460]]) zombies.push(createZombie(x, y, 0, { state: "walk", stateTime: 0 }));
    } else if (sceneId === "clearingTrapHeadOn") {
      zombies = [brute, createFatZombie(980, 470, 0)];
      Object.assign(zombies[1], { state: "walk", stateTime: 0, chargeCooldown: 9 });
    }
    arrows.length = 0;
    skeletonArrows.length = 0;
    spiritOrbs.length = 0;
    frostBolts.length = 0;
    webTraps.length = 0;
    spawnHoles.length = 0;
    firePartDrops.length = 0;
    updateCamera();
    return;
  }
  if (["clearingTrapBoss", "clearingTrapBossSlam", "clearingTrapBossCleave", "clearingTrapBossWard", "clearingTrapBossRage"].includes(sceneId)) {
    startClearingBossFight(8);
    const boss = zombies.find((zombie) => zombie.kind === "boss");
    if (sceneId === "clearingTrapBossSlam") {
      player.x = 900;
      player.y = 470;
      if (boss) {
        boss.x = 785;
        boss.y = 470;
        boss.attackCooldown = 99;
        boss.slamCooldown = 0;
      }
      updateCamera();
    } else if (sceneId === "clearingTrapBossCleave" && boss) {
      player.x = 900;
      player.y = 470;
      boss.x = 650;
      boss.y = 470;
      boss.attackCooldown = 0;
      boss.slamCooldown = 99;
      boss.debugSingleCleave = true;
      updateCamera();
    } else if (sceneId === "clearingTrapBossWard" && boss) {
      boss.state = "summon";
      boss.stateTime = 0;
      boss.actionDuration = BOSS_SUMMON_CAST_TIME;
      boss.actionTime = BOSS_SUMMON_CAST_TIME * 0.42;
      boss.summonWardActive = true;
      boss.attackCooldown = 99;
    } else if (sceneId === "clearingTrapBossRage" && boss) {
      boss.enraged = true;
      boss.attackCooldown = 99;
      boss.slamCooldown = 99;
    }
    return;
  }
  startClearingAfterMagicFlaskQuest();
  if (sceneId === "clearingTrapVoice") {
    state.lang = "ru";
    player.x = WEST_TRAP_ZONE.x2 + 45;
    player.y = 452;
    player.dir = "left";
    player.facing = -1;
    updateCamera();
  }
  if (sceneId === "clearingTrapLeft") {
    player.x = 240;
    player.y = 452;
    player.dir = "left";
    player.facing = -1;
    updateCamera();
  }
}

function startClearingBossFight(fireArrowCount = 3) {
  startClearingAfterMagicFlaskQuest();
  levelState.trapTriggered = true;
  levelState.treeSpawned = true;
  levelState.treeHp = 0;
  levelState.phase = 3;
  levelState.waveSpawningActive = false;
  levelState.bossSpawned = true;
  levelState.bossDefeated = false;
  levelState.exitUnlocked = false;
  state.combatCinematic = null;
  state.combatCinematicIndex = 0;
  state.levelMessage = "";
  state.levelMessageTime = 0;
  state.zombiesKilled = 0;
  state.startingZombiesKilled = 0;
  player.x = 1120;
  player.y = 470;
  player.dir = "left";
  player.facing = -1;
  player.moveClock = 0;
  player.shootClock = 0;
  player.hurtClock = 0;
  player.aimTargetX = null;
  player.aimTargetY = null;
  player.fireArrows = fireArrowCount;
  zombies = [createBossZombie(650, 470)];
  arrows.length = 0;
  skeletonArrows.length = 0;
  spiritOrbs.length = 0;
  frostBolts.length = 0;
  webTraps.length = 0;
  spawnHoles.length = 0;
  firePartDrops.length = 0;
  updateCamera();
}

function startClearedClearingFromCrypt() {
  state.screen = "game";
  state.combatLocation = COMBAT_LOCATION_CLEARING;
  state.paused = false;
  state.pausePanel = "menu";
  state.sceneFade = 0.62;
  resetLevelState();
  levelState.trapTriggered = true;
  levelState.treeSpawned = true;
  levelState.treeHp = 0;
  levelState.phase = 3;
  levelState.bossSpawned = true;
  levelState.bossDefeated = true;
  levelState.exitUnlocked = true;
  player.x = 230;
  player.y = 452;
  player.dir = "right";
  player.facing = 1;
  player.moveClock = 0;
  player.shootClock = 0;
  player.hurtClock = 0;
  arrows.length = 0;
  skeletonArrows.length = 0;
  spiritOrbs.length = 0;
  zombies = [];
  controls.left = false;
  controls.right = false;
  controls.up = false;
  controls.down = false;
  updateCamera();
  tryPlayDaskwoodMusic(daskwoodMusic.paused);
}

function createCryptAmbushEnemies() {
  const leftShield = createSkeletonShield(1010, 350);
  const rightShield = createSkeletonShield(1010, 580);
  const upperArcher = createSkeletonArcher(1110, 330);
  const lowerArcher = createSkeletonArcher(1110, 600);
  leftShield.formationSlot = -1;
  rightShield.formationSlot = 1;
  leftShield.linkedArcherId = upperArcher.id;
  rightShield.linkedArcherId = lowerArcher.id;
  upperArcher.linkedShieldId = leftShield.id;
  lowerArcher.linkedShieldId = rightShield.id;
  return [leftShield, rightShield, upperArcher, lowerArcher];
}

function stopBrazierThought() {
  if (!brazierThoughtTime) return;
  brazierThoughtTime = 0;
  morningVoice.pause();
  voiceHeldByPause = false;
  cryptMusic.volume = state.musicVolume;
}

function updateBrazierThought(dt) {
  if (brazierThoughtTime > 0) {
    // Keep the subtitle independent of puzzle notices, even with speech muted.
    if (brazierThoughtTime <= dt) stopBrazierThought();
    else brazierThoughtTime -= dt;
    return;
  }
  if (state.cryptBrazierThoughtHeard || state.cryptAmbushStatus !== "locked"
      || state.cryptBrazierLit.some(Boolean) || activeZombieCount() > 0) return;
  const middle = CRYPT_BRAZIERS[1];
  if (Math.abs(player.x - middle.x) > 165 || player.y > middle.y + 295) return;
  state.cryptBrazierThoughtHeard = true;
  brazierThoughtTime = 6.4;
  playMorningVoice(brazierThoughtSrc);
}

function updateCryptEncounter(dt) {
  if (isCryptAmbushCombat() && cryptChestTime !== null) {
    cryptChestTime += dt;
    if (cryptChestTime >= 1.7) {
      cryptChestTime = null;
      showLevelMessage(t("cryptRustyKeyFound"), 2.8);
    }
  }
  if (currentTunnelRoomIndex()===1) bogArchers.tick(dt);
  if (isTwinBladesCombat() && !state.twinBladesCleared) twinBlades.coordinate(dt);
  if (isTwinBladesCombat() && !state.twinBladesCleared && activeZombieCount()===0) {
    state.twinBladesCleared=true;
    playRandomSfx(castleMagicRingSounds,.48);
    showLevelMessage(t("twinBladesOpen"),2.6);
    autosaveGame("twin_blades_cleared");
  }
  if (currentTunnelRoomIndex()===0) {
    boneGallery.update(dt);
    galleryBones.tick(dt);
  }
  if (isCryptBrazierCombat()) {
    updateBrazierThought(dt);
    cryptGraves.update(dt);
  }
  if (state.cryptBrazierFailureTime > 0) {
    state.cryptBrazierFailureTime = Math.max(0, state.cryptBrazierFailureTime - dt);
    if (state.cryptBrazierFailureTime === 0) {
      state.cryptBrazierLit = [false, false, false];
    }
  }

  if (isCryptAmbushCombat() && state.cryptAmbushStatus === "fight" && activeZombieCount() === 0) {
    state.cryptAmbushStatus = "reward";
    skeletonArrows.length = 0;
    spiritOrbs.length = 0;
    showLevelMessage(t("cryptAmbushCleared"), 2.4);
  }

  if (isLowerCatacombCombat() && !state.lowerCatacombCleared && activeZombieCount() === 0) {
    state.lowerCatacombCleared = true;
    showLevelMessage(t("lowerCatacombCleared"), 3.2);
    autosaveGame("lower_catacomb_cleared");
  }

  const tunnelRoomIndex = currentTunnelRoomIndex();
  if (tunnelRoomIndex >= 0 && !state.tunnelRoomsCleared[tunnelRoomIndex] && activeZombieCount() === 0) {
    if (tunnelRoomIndex===0 && galleryBones.falling()) return;
    state.tunnelRoomsCleared[tunnelRoomIndex] = true;
    if (tunnelRoomIndex===1) skeletonArrows.length=0;
    if (tunnelRoomIndex===0) boneGallery.collapseRemaining();
    showLevelMessage(t(["tunnelObjectivePassage","tunnelRoomCleared","tunnelFinalClear"][tunnelRoomIndex]), 3.4);
    autosaveGame(`tunnel_room_${tunnelRoomIndex + 1}_cleared`);
  }

}

// Miriel cannot slip out of a fight; cleared rooms stay open for a walk.
function cryptFightActive() {
  return isCryptCombat() && activeZombieCount() > 0;
}

function tryCryptExitTransition() {
  const exit = currentExitZone();
  if (!exit) return false;
  if (cryptFightActive()) {
    showLevelMessage(t("cryptAmbushExitSealed"), 1.8);
    return false;
  }

  if (exit.location) {
    startCryptLocation(exit.location, exit.spawn);
    return true;
  }

  if (isCryptApproachCombat()) {
    if (exit.id === "approachBack") startClearedClearingFromCrypt();
    else if (exit.id === "approachCrypt") startCryptLocation(COMBAT_LOCATION_CRYPT_HUB, CRYPT_HUB_SPAWN);
    else return false;
    return true;
  }

  if (isCryptHubCombat()) {
    if (exit.id === "hubBottom") {
      startCryptLocation(COMBAT_LOCATION_CRYPT_APPROACH, CRYPT_APPROACH_FROM_HUB_SPAWN);
      return true;
    }
    if (exit.id === "hubLeft") {
      startCryptLocation(COMBAT_LOCATION_CRYPT_BRAZIER, CRYPT_BRAZIER_SPAWN);
      return true;
    }
    if (exit.id === "hubRight") {
      if (state.cryptAmbushStatus === "locked") {
        showLevelMessage(t("cryptRightDoorLocked"), 2.0);
        return false;
      }
      startCryptLocation(COMBAT_LOCATION_CRYPT_AMBUSH, CRYPT_AMBUSH_SPAWN);
      return true;
    }
    if (exit.id === "hubTop") {
      if (!state.cryptRustyKeyCollected) {
        if (state.sfxVolume && (!gateRattle || gateRattle.paused || gateRattle.currentTime >= 0.55)) {
          if (gateRattle) {
            gateRattle.pause();
            activeSfx.delete(gateRattle);
          }
          gateRattle = playSfx(lockedGateSound, 0.68);
        }
        showLevelMessage(t("cryptCenterDoorLocked"), 2.0);
        return false;
      }
      startCryptLocation(COMBAT_LOCATION_CRYPT_ALTAR, CRYPT_ALTAR_SPAWN);
      return true;
    }
  }

  if (isCryptBrazierCombat() && exit.id === "brazierRight") {
    startCryptLocation(COMBAT_LOCATION_CRYPT_HUB, CRYPT_HUB_FROM_LEFT_SPAWN);
    return true;
  }

  if (isCryptAmbushCombat() && exit.id === "ambushLeft") {
    if (state.cryptAmbushStatus !== "cleared") {
      showLevelMessage(t("cryptAmbushExitSealed"), 1.8);
      return false;
    }
    startCryptLocation(COMBAT_LOCATION_CRYPT_HUB, CRYPT_HUB_FROM_RIGHT_SPAWN);
    return true;
  }

  if (isCryptAltarCombat() && exit.id === "altarBottom") {
    startCryptLocation(COMBAT_LOCATION_CRYPT_HUB, CRYPT_HUB_FROM_ALTAR_SPAWN);
    return true;
  }

  if (isLowerCatacombCombat()) {
    if (exit.id === "lowerBack") {
      startCryptLocation(COMBAT_LOCATION_CRYPT_ALTAR, CRYPT_ALTAR_FROM_BELOW_SPAWN);
      return true;
    }
  }

  return false;
}

function startDaskwoodAfterBoss() {
  prepareDaskwoodProgress();
  startHomeMode("daskwood", { x: 200, y: 800, dir: "right" });
  autosaveGame("daskwood_reached");
}

function prepareDaskwoodProgress() {
  state.homeMirielOutfit = "combat";
  state.flakyQuestStatus = "complete";
  state.doorQuestStatus = "armed";
  state.forestZombieDefeated = true;
  resetStrangePeasantHome();
}

function startDaskwoodVillageCombat(spawn = DASKWOOD_VILLAGE_SPAWN, returnTarget = "daskwood") {
  const continueDaskwoodMusic = !daskwoodMusic.paused;
  prepareDaskwoodProgress();
  if (state.magicFlaskQuestStatus === "started") state.magicFlaskQuestStatus = "villageEntered";
  state.screen = "game";
  state.combatLocation = COMBAT_LOCATION_DASKWOOD_VILLAGE;
  state.villageReturnTarget = returnTarget;
  state.paused = false;
  state.pausePanel = "menu";
  resetLevelState();
  levelState.bossDefeated = true;
  levelState.exitUnlocked = true;
  player.x = spawn.x;
  player.y = spawn.y;
  player.dir = spawn.dir || "right";
  player.facing = player.dir === "left" ? -1 : 1;
  player.moveClock = 0;
  player.shootClock = 0;
  player.hurtClock = 0;
  player.aimTargetX = null;
  player.aimTargetY = null;
  player.powerShotCooldown = 0;
  player.powerShotCastTime = 0;
  player.powerShotAimX = 1;
  player.powerShotAimY = 0;
  player.fireArrowSkillCooldown = 0;
  player.healFlash = 0;
  player.fireArrows = 0;
  clearFireArrowParts();
  arrows.length = 0;
  skeletonArrows.length = 0;
  spiritOrbs.length = 0;
  headmanKnives.length = 0;
  headmanAoes.length = 0;
  headmanCrystals.length = 0;
  spawnHoles.length = 0;
  firePartDrops.length = 0;
  zombies = [];
  state.zombiesKilled = 0;
  state.startingZombiesKilled = 0;
  state.zombieSpawnTimer = 0;
  state.levelMessage = "";
  state.levelMessageTime = 0;
  state.combatCinematic = null;
  state.combatCinematicIndex = 0;
  controls.left = false;
  controls.right = false;
  controls.up = false;
  controls.down = false;
  camera.x = clamp(player.x - VIEW_W * 0.46, 0, currentCombatMapWidth() - VIEW_W);
  camera.y = clamp(player.y - VIEW_H * 0.54, 0, currentCombatMapHeight() - VIEW_H);
  pauseTitleMusic();
  stopHomeAmbience();
  stopDoorKnockLoop();
  tryPlayDaskwoodMusic(!continueDaskwoodMusic);
}

function startDaskwoodBarn(spawn = DASKWOOD_BARN_SPAWN) {
  state.barnVisited = true;
  const continueDaskwoodMusic = !daskwoodMusic.paused;
  prepareDaskwoodProgress();
  if (state.magicFlaskQuestStatus === "started") state.magicFlaskQuestStatus = "villageEntered";
  state.screen = "game";
  state.combatLocation = COMBAT_LOCATION_DASKWOOD_BARN;
  state.paused = false;
  state.pausePanel = "menu";
  resetLevelState();
  levelState.bossDefeated = true;
  levelState.exitUnlocked = true;
  player.x = spawn.x;
  player.y = spawn.y;
  player.dir = spawn.dir || "up";
  player.facing = player.dir === "left" ? -1 : 1;
  player.moveClock = 0;
  player.shootClock = 0;
  player.hurtClock = 0;
  player.aimTargetX = null;
  player.aimTargetY = null;
  player.powerShotCooldown = 0;
  player.powerShotCastTime = 0;
  player.powerShotAimX = 1;
  player.powerShotAimY = 0;
  player.fireArrowSkillCooldown = 0;
  player.healFlash = 0;
  player.fireArrows = 0;
  clearFireArrowParts();
  arrows.length = 0;
  skeletonArrows.length = 0;
  spiritOrbs.length = 0;
  headmanKnives.length = 0;
  headmanAoes.length = 0;
  headmanCrystals.length = 0;
  spawnHoles.length = 0;
  firePartDrops.length = 0;
  if (!state.magicFlaskBottleCollected) {
    state.barnEncounterStatus = "calm";
    state.barnDoorHp = DASKWOOD_BARN_DOOR_TARGET.maxHp;
    state.barnExtraSpawnTimer = 0;
    state.barnExtraSpawnCount = 0;
  } else if (state.barnEncounterStatus !== "cleared") {
    state.barnEncounterStatus = "cleared";
  }
  zombies = [];
  state.zombiesKilled = 0;
  state.startingZombiesKilled = 0;
  state.zombieSpawnTimer = 0;
  state.levelMessage = "";
  state.levelMessageTime = 0;
  state.combatCinematic = null;
  state.combatCinematicIndex = 0;
  controls.left = false;
  controls.right = false;
  controls.up = false;
  controls.down = false;
  camera.x = clamp(player.x - VIEW_W * 0.46, 0, currentCombatMapWidth() - VIEW_W);
  camera.y = clamp(player.y - VIEW_H * 0.54, 0, currentCombatMapHeight() - VIEW_H);
  pauseTitleMusic();
  stopHomeAmbience();
  stopDoorKnockLoop();
  tryPlayDaskwoodMusic(!continueDaskwoodMusic);
}

function returnFromDaskwoodVillage() {
  if (state.villageReturnTarget === "clearing") {
    startPostBossClearing();
    return;
  }

  startHomeMode("daskwood", DASKWOOD_OUTSKIRTS_GATE_SPAWN);
}

function startDaskwoodTownHall(spawn = DASKWOOD_TOWN_HALL_SPAWN) {
  const continueDaskwoodMusic = !daskwoodMusic.paused;
  prepareDaskwoodProgress();
  state.screen = "game";
  state.combatLocation = COMBAT_LOCATION_DASKWOOD_TOWN_HALL;
  state.paused = false;
  state.pausePanel = "menu";
  resetLevelState();
  levelState.bossSpawned = !state.townHallBossDefeated;
  levelState.bossDefeated = state.townHallBossDefeated;
  player.x = spawn.x;
  player.y = spawn.y;
  player.dir = spawn.dir || "up";
  player.facing = player.dir === "left" ? -1 : 1;
  player.moveClock = 0;
  player.shootClock = 0;
  player.hurtClock = 0;
  player.aimTargetX = null;
  player.aimTargetY = null;
  player.powerShotCooldown = 0;
  player.powerShotCastTime = 0;
  player.powerShotAimX = 1;
  player.powerShotAimY = 0;
  player.fireArrowSkillCooldown = 0;
  player.magicFlaskCooldown = 0;
  player.healFlash = 0;
  arrows.length = 0;
  skeletonArrows.length = 0;
  spiritOrbs.length = 0;
  headmanKnives.length = 0;
  headmanAoes.length = 0;
  headmanCrystals.length = 0;
  spawnHoles.length = 0;
  firePartDrops.length = 0;
  zombies = state.townHallBossDefeated
    ? []
    : [createHeadmanBoss(DASKWOOD_TOWN_HALL_BOSS_SPAWN.x, DASKWOOD_TOWN_HALL_BOSS_SPAWN.y)];
  state.zombiesKilled = 0;
  state.startingZombiesKilled = 0;
  state.zombieSpawnTimer = 0;
  state.levelMessage = "";
  state.levelMessageTime = 0;
  state.combatCinematic = null;
  state.combatCinematicIndex = 0;
  controls.left = false;
  controls.right = false;
  controls.up = false;
  controls.down = false;
  camera.x = clamp(player.x - VIEW_W * 0.46, 0, currentCombatMapWidth() - VIEW_W);
  camera.y = clamp(player.y - VIEW_H * 0.54, 0, currentCombatMapHeight() - VIEW_H);
  pauseTitleMusic();
  stopHomeAmbience();
  stopDoorKnockLoop();
  tryPlayDaskwoodMusic(!continueDaskwoodMusic);
}

function returnFromDaskwoodBarn() {
  startDaskwoodVillageCombat(DASKWOOD_BARN_VILLAGE_RETURN_SPAWN, state.villageReturnTarget);
}

function startPostBossClearing() {
  startClearingAfterMagicFlaskQuest();
}

function startClearingAfterMagicFlaskQuest() {
  prepareDaskwoodProgress();
  state.screen = "game";
  state.combatLocation = COMBAT_LOCATION_CLEARING;
  state.paused = false;
  state.pausePanel = "menu";
  resetLevelState();
  player.x = DASKWOOD_CLEARING_RETURN_SPAWN.x;
  player.y = DASKWOOD_CLEARING_RETURN_SPAWN.y;
  player.dir = DASKWOOD_CLEARING_RETURN_SPAWN.dir;
  player.facing = -1;
  player.moveClock = 0;
  player.shootClock = 0;
  player.hurtClock = 0;
  player.aimTargetX = null;
  player.aimTargetY = null;
  player.powerShotCooldown = 0;
  player.powerShotCastTime = 0;
  player.powerShotAimX = -1;
  player.powerShotAimY = 0;
  player.fireArrowSkillCooldown = 0;
  player.magicFlaskCooldown = 0;
  player.healFlash = 0;
  player.fireArrows = 0;
  clearFireArrowParts();
  arrows.length = 0;
  skeletonArrows.length = 0;
  spiritOrbs.length = 0;
  headmanKnives.length = 0;
  headmanAoes.length = 0;
  headmanCrystals.length = 0;
  spawnHoles.length = 0;
  firePartDrops.length = 0;
  nextZombieId = 1;
  zombies = [];
  state.zombiesKilled = 0;
  state.startingZombiesKilled = 0;
  state.nextPartDropKill = randomInt(PART_DROP_MIN_KILLS, PART_DROP_MAX_KILLS);
  state.zombieSpawnTimer = 0;
  state.levelMessage = "";
  state.levelMessageTime = 0;
  state.combatCinematic = null;
  state.combatCinematicIndex = 0;
  controls.left = false;
  controls.right = false;
  controls.up = false;
  controls.down = false;
  camera.x = clamp(player.x - VIEW_W * 0.46, 0, MAP_W - VIEW_W);
  camera.y = clamp(player.y - VIEW_H * 0.54, 0, MAP_H - VIEW_H);
  pauseTitleMusic();
  pauseHomeMusic();
  pauseDaskwoodMusic();
  stopHomeAmbience();
  stopDoorKnockLoop();
  tryPlayLevelMusic(true);
  // The ambush closes the west path in front of Miriel, not at the east entrance.
  levelState.trapApproachPending = true;
}

function continueNormalDoorRoute() {
  if (state.doorQuestStatus === "armed") {
    startHomeMode("street", STREET_FROM_HOME_SPAWN);
    playHomeDoor("hall", "street");
    return;
  }

  if (state.doorQuestStatus === "knocking") {
    openFrontDoor();
    return;
  }

  showHomeMessage("homeModDoorNormalHint", 1.6);
}

function takeFlakyFish() {
  if (state.flakyQuestStatus !== "needFish") return;
  state.flakyQuestStatus = "hasFish";
  showHomeMessage("homeFishPicked", 1.8);
}

function touchFlaky() {
  if (state.flakyTouchCooldown > 0) {
    showHomeMessage("homeFlakyTouchCooldown", 1.6);
    return;
  }

  playFlakyTalkSound();
  state.flakyTouchCooldown = FLAKY_TOUCH_COOLDOWN;
  showHomeMessage("homeFlakyTouched", 1.6);
}

function collectMagicFlaskBottle() {
  if (!state.magicFlaskBottleDropped || state.magicFlaskBottleCollected) return;

  state.magicFlaskBottleCollected = true;
  showHomeMessage("magicFlaskBottlePicked", 1.8);
  updateMagicFlaskProgress();
}

function magicFlaskArtifactsComplete() {
  return state.magicFlaskCapCollected && state.magicFlaskBottleCollected;
}

function updateMagicFlaskProgress() {
  if (state.magicFlaskQuestStatus === "returnToPeasant" || state.magicFlaskQuestStatus === "complete") return;
  if (state.magicFlaskQuestStatus === "notStarted") state.magicFlaskQuestStatus = "villageEntered";
  if (magicFlaskArtifactsComplete()) {
    state.magicFlaskQuestStatus = "flaskReady";
    if (state.screen === "home") showHomeMessage("magicFlaskReady", 2.8);
    else showLevelMessage(t("magicFlaskReady"), 2.8);
  }
}

function showHomeMessage(key, seconds = 2.0) {
  state.homeMessage = t(key);
  state.homeMessageTime = seconds;
}

function nearestHomeExit() {
  if (state.screen !== "home") return null;

  const location = homeLocations[state.homeLocation] || homeLocations.bedroom;
  let nearest = null;
  let nearestDistance = HOME_INTERACT_RADIUS;

  for (const exit of location.exits) {
    if (!canUseHomeExit(exit)) continue;
    const distance = Math.hypot(player.x - exit.x, player.y - exit.y);
    if (distance <= nearestDistance) {
      nearest = exit;
      nearestDistance = distance;
    }
  }

  return nearest;
}

function canUseHomeExit(exit) {
  if (exit.id === "frontDoor" && state.katarinaFarewellPending && !state.freeRoam) return false;
  if (exit.requiresFreeRoam && !state.freeRoam) return false;
  if (exit.requiresDoorStatus && state.doorQuestStatus !== exit.requiresDoorStatus) return false;
  if (exit.requiresForestZombieDefeated && !state.forestZombieDefeated) return false;
  if (exit.requiresMagicFlaskStarted && !["started", "villageEntered", "flaskReady", "returnToPeasant", "complete"].includes(state.magicFlaskQuestStatus)) return false;
  if (exit.requiresMagicFlaskComplete && state.magicFlaskQuestStatus !== "complete") return false;
  return true;
}

function nearestHomeInteraction() {
  if (state.screen !== "home") return null;
  if (state.homeLocation === "bathroom") {
    const action = bath.interaction();
    if (action) return action;
  }

  {
    const bench = currentHomeSeat();
    if (bench) {
      return {
        kind: "gardenBenchStand",
        bench,
        x: bench.id === "north" && isLotanariOnBench() ? LOTANARI_BENCH_MIRIEL_SEAT.x + 58 : bench.x,
        y: bench.y,
        label: t("homeStand"),
        shortLabel: t("homeStand"),
        distance: 0,
      };
    }
  }

  const candidates = [];
  const exit = nearestHomeExit();
  if (exit) {
    candidates.push({
      kind: "exit",
      exit,
      x: exit.x,
      y: exit.y,
      label: homeExitLabel(exit),
      distance: Math.hypot(player.x - exit.x, player.y - exit.y),
    });
  }

  if (canTalkToKatarina()) {
    const distance = Math.hypot(player.x - katarinaHome.x, player.y - katarinaHome.y);
    if (distance <= HOME_INTERACT_RADIUS) {
      candidates.push({
        kind: "katarina",
        x: katarinaHome.x,
        y: katarinaHome.y,
        label: t("homeTalkKatarina"),
        shortLabel: t("homeTalkKatarina"),
        distance,
      });
    }
  }

  if (state.homeLocation === "kitchen") {
    const table = homeQuestPoints.diceTable;
    const distance = Math.hypot(player.x - table.interactX, player.y - table.interactY);
    if (distance <= 118) {
      candidates.push({
        kind: "diceTable",
        x: table.x,
        y: table.y,
        label: t("homePlayDice"),
        shortLabel: t("homePlayDice"),
        distance,
      });
    }
  }

  if (state.homeLocation === "kitchen" && state.flakyQuestStatus === "needFish") {
    const fish = homeQuestPoints.fish;
    const distance = Math.hypot(player.x - fish.interactX, player.y - fish.interactY);
    if (distance <= HOME_INTERACT_RADIUS) {
      candidates.push({
        kind: "fish",
        x: fish.x,
        y: fish.y,
        label: t("homeTakeFish"),
        shortLabel: t("homeTakeFish"),
        distance,
      });
    }
  }

  if (state.homeLocation === "garden" && state.flakyQuestStatus === "hasFish") {
    const flaky = homeQuestPoints.flaky;
    const distance = Math.hypot(player.x - flaky.interactX, player.y - flaky.interactY);
    if (distance <= HOME_FLAKY_INTERACT_RADIUS) {
      candidates.push({
        kind: "flaky",
        x: gardenFlakySwimmer.flaky.x,
        y: gardenFlakySwimmer.flaky.y,
        label: t("homeFeedFlaky"),
        shortLabel: t("homeFeedFlaky"),
        distance,
      });
    }
  }

  if (state.homeLocation === "garden" && state.flakyQuestStatus === "complete") {
    const flaky = homeQuestPoints.flaky;
    const distance = Math.hypot(player.x - flaky.interactX, player.y - flaky.interactY);
    if (distance <= HOME_FLAKY_INTERACT_RADIUS) {
      candidates.push({
        kind: "flakyTouch",
        x: gardenFlakySwimmer.flaky.x,
        y: gardenFlakySwimmer.flaky.y,
        label: t("homeTouchFlaky"),
        shortLabel: t("homeTouchFlaky"),
        distance,
      });
    }
  }

  if (HOME_SEATS[state.homeLocation]) {
    for (const bench of HOME_SEATS[state.homeLocation]) {
      // The seated picture shows the home clothes.
      if (bench.homeOutfitOnly && state.homeMirielOutfit === "combat") continue;
      const distance = Math.hypot(player.x - bench.interactX, player.y - bench.interactY);
      if (distance <= (bench.reach || HOME_INTERACT_RADIUS)) {
        candidates.push({
          kind: "gardenBench",
          bench,
          x: bench.id === "north" && isLotanariOnBench() ? LOTANARI_BENCH_MIRIEL_SEAT.x : bench.x,
          y: bench.y,
          label: t("homeSit"),
          shortLabel: t("homeSit"),
          distance,
        });
      }
    }
  }

  if (state.homeLocation === "forest1") {
    const distance = Math.hypot(player.x - TOREN_POND.interactX, player.y - TOREN_POND.interactY);
    if (distance <= TOREN_POND.radius) {
      candidates.push({
        kind: "torenPond",
        x: TOREN_POND.x,
        y: TOREN_POND.y,
        label: t("homeTalkToren"),
        shortLabel: t("homeTalkToren"),
        distance,
      });
    }
  }

  if (state.homeLocation === "hall" && state.doorQuestStatus === "knocking") {
    const door = homeQuestPoints.frontDoor;
    const distance = Math.hypot(player.x - door.interactX, player.y - door.interactY);
    if (distance <= HOME_DOOR_INTERACT_RADIUS) {
      candidates.push({
        kind: "frontDoor",
        x: door.x,
        y: door.y,
        label: t("homeOpenDoor"),
        shortLabel: t("homeOpenDoor"),
        distance,
      });
    }
  }

  if (state.homeLocation === "hall" && state.doorQuestStatus === "talkReady") {
    const distance = Math.hypot(player.x - grimgoldHome.x, player.y - grimgoldHome.y);
    if (distance <= HOME_INTERACT_RADIUS) {
      candidates.push({
        kind: "grimgold",
        x: grimgoldHome.x,
        y: grimgoldHome.y,
        label: t("homeTalkGrimgold"),
        shortLabel: t("homeTalkGrimgold"),
        distance,
      });
    }
  }

  if (canUseModDoorRoute()) {
    const door = homeQuestPoints.frontDoor;
    const distance = Math.hypot(player.x - door.interactX, player.y - door.interactY);
    if (distance <= HOME_DOOR_INTERACT_RADIUS) {
      candidates.push({
        kind: "modDoor",
        x: door.x,
        y: door.y,
        label: t("homeModDoorLabel"),
        shortLabel: t("homeModDoorLabel"),
        distance,
      });
    }
  }

  if (state.homeLocation === "bedroom" && state.doorQuestStatus === "travelPrep") {
    const wardrobe = homeQuestPoints.wardrobe;
    const distance = Math.hypot(player.x - wardrobe.interactX, player.y - wardrobe.interactY);
    if (distance <= HOME_INTERACT_RADIUS) {
      candidates.push({
        kind: "wardrobe",
        x: wardrobe.x,
        y: wardrobe.y,
        label: t("homeTakeArmorBow"),
        shortLabel: t("homeTakeArmorBow"),
        distance,
      });
    }
  }

  if (state.homeLocation === "bedroom" && state.homeMirielOutfit === "home" && state.doorQuestStatus !== "travelPrep") {
    const wardrobe = homeQuestPoints.wardrobe;
    const distance = Math.hypot(player.x - wardrobe.interactX, player.y - wardrobe.interactY);
    if (distance <= HOME_INTERACT_RADIUS) {
      candidates.push({
        kind: "wardrobeInfo",
        x: wardrobe.x,
        y: wardrobe.y,
        label: t("homeInspectWardrobe"),
        shortLabel: t("homeInspectWardrobe"),
        distance,
      });
    }
  }

  if (isForestZombieVisible()) {
    const distance = Math.hypot(player.x - forestZombieHome.x, player.y - forestZombieHome.y);
    if (distance <= HOME_FOREST_ZOMBIE_KICK_RADIUS) {
      candidates.push({
        kind: "forestZombie",
        x: forestZombieHome.x,
        y: forestZombieHome.y,
        label: t("homeKickZombie"),
        shortLabel: t("homeKickZombie"),
        distance,
      });
    }
  }

  if (isStrangePeasantVisible()) {
    const distance = Math.hypot(player.x - strangePeasantHome.x, player.y - strangePeasantHome.y);
    if (distance <= HOME_INTERACT_RADIUS) {
      candidates.push({
        kind: "strangePeasant",
        x: strangePeasantHome.x,
        y: strangePeasantHome.y,
        label: t("homeTalkStrangePeasant"),
        shortLabel: t("homeTalkStrangePeasant"),
        distance,
      });
    }
  }

  if (shouldShowPeasantSkeleton() && state.magicFlaskQuestStatus === "returnToPeasant") {
    const distance = Math.hypot(player.x - DASKWOOD_PEASANT_SKELETON.interactX, player.y - DASKWOOD_PEASANT_SKELETON.interactY);
    if (distance <= DASKWOOD_PEASANT_SKELETON.radius) {
      candidates.push({
        kind: "peasantSkeleton",
        x: DASKWOOD_PEASANT_SKELETON.interactX,
        y: DASKWOOD_PEASANT_SKELETON.interactY,
        label: t(DASKWOOD_PEASANT_SKELETON.labelKey),
        shortLabel: t(DASKWOOD_PEASANT_SKELETON.labelKey),
        distance,
      });
    }
  }

  if (state.homeLocation === "daskwoodHouse" && state.magicFlaskBottleDropped && !state.magicFlaskBottleCollected) {
    const flask = DASKWOOD_HOUSE_MAGIC_FLASK;
    const distance = Math.hypot(player.x - flask.interactX, player.y - flask.interactY);
    if (distance <= flask.radius) {
      candidates.push({
        kind: "magicFlaskBottle",
        x: flask.x,
        y: flask.y,
        label: t(flask.labelKey),
        shortLabel: t(flask.labelKey),
        distance,
      });
    }
  }

  if (isZombieGrannyVisible()) {
    const distance = Math.hypot(player.x - zombieGrannyHome.x, player.y - zombieGrannyHome.y);
    if (distance <= HOME_INTERACT_RADIUS) {
      candidates.push({
        kind: "zombieGranny",
        x: zombieGrannyHome.x,
        y: zombieGrannyHome.y,
        label: t("homeTalkZombieGranny"),
        shortLabel: t("homeTalkZombieGranny"),
        distance,
      });
    }
  }

  candidates.sort((a, b) => a.distance - b.distance);
  return candidates[0] || null;
}

function canTalkToKatarina() {
  return state.homeLocation === "kitchen"
    && (state.flakyQuestStatus === "notStarted" || (state.katarinaFarewellPending && !state.freeRoam));
}

function canUseModDoorRoute() {
  if (!DEVELOPER_MODE_ENABLED) return false;
  if (state.homeLocation !== "hall") return false;
  return !["knocking", "entering", "talkReady", "leaving"].includes(state.doorQuestStatus);
}

function zombieGrannyDialogueNode() {
  if (state.flaskHealSkillUnlocked) return "grannyAfterComplete";
  if (state.magicFlaskBottleCollected) return "grannyIntroWithCap";
  if (state.magicFlaskGrannyAsked) return "grannyBarnReminder";
  return "grannyIntroNoCap";
}

function activateHomeInteraction() {
  if (state.homeDialogueNode) return;

  const interaction = nearestHomeInteraction();
  if (!interaction) {
    showHomeMessage("homeNoAction", 1.4);
    return;
  }

  if (interaction.kind === "bath") {
    bath.activate(interaction.action);
  } else if (interaction.kind === "exit") {
    activateHomeExit(interaction.exit);
  } else if (interaction.kind === "katarina") {
    state.homeDialogueNode = state.katarinaFarewellPending && !state.freeRoam ? "katarinaFarewell1" : "katarinaFlaky";
    if (developerScene === "kitchenVoices" || developerScene === "farewellVoices") katarinaHome.wait = 0.8;
    playMorningVoice(homeDialogueNodes[state.homeDialogueNode].voice);
  } else if (interaction.kind === "diceTable") {
    startDiceMinigame();
  } else if (interaction.kind === "fish") {
    takeFlakyFish();
  } else if (interaction.kind === "flaky") {
    state.homeDialogueNode = "flakyFeed";
    // The clip already includes Flaky's call before Miriel answers.
    playMorningVoice(homeDialogueNodes.flakyFeed.voice);
  } else if (interaction.kind === "flakyTouch") {
    touchFlaky();
  } else if (interaction.kind === "gardenBench") {
    sitOnGardenBench(interaction.bench);
  } else if (interaction.kind === "gardenBenchStand") {
    standFromGardenBench(interaction.bench);
  } else if (interaction.kind === "frontDoor") {
    openFrontDoor();
  } else if (interaction.kind === "modDoor") {
    state.homeDialogueNode = "modDoor";
  } else if (interaction.kind === "grimgold") {
    state.homeDialogueNode = "grimgoldIntro";
    playMorningVoice(homeDialogueNodes.grimgoldIntro.voice);
  } else if (interaction.kind === "wardrobe") {
    takeTravelGear();
  } else if (interaction.kind === "wardrobeInfo") {
    showHomeMessage("homeWardrobeInfo", 2.0);
  } else if (interaction.kind === "forestZombie") {
    defeatForestZombie();
  } else if (interaction.kind === "strangePeasant") {
    state.homeDialogueNode = state.magicFlaskQuestStatus === "notStarted"
      ? "strangePeasantIntro"
      : "strangePeasantReminder";
    if (strangePeasantHome.wait === Infinity) strangePeasantHome.wait = 3;
    if (daskwoodMusic.paused) tryPlayDaskwoodMusic(false);
    playMorningVoice(homeDialogueNodes[state.homeDialogueNode].voice);
  } else if (interaction.kind === "torenPond") {
    state.homeDialogueNode = "torenPondIntro";
    state.torenMeeting = "met";
  } else if (interaction.kind === "peasantSkeleton") {
    state.homeDialogueNode = "peasantSkeletonInspect";
    if (daskwoodMusic.paused) tryPlayDaskwoodMusic(false);
    playMorningVoice(homeDialogueNodes[state.homeDialogueNode].voice);
  } else if (interaction.kind === "zombieGranny") {
    state.homeDialogueNode = zombieGrannyDialogueNode();
    if (daskwoodMusic.paused) tryPlayDaskwoodMusic(false);
    playMorningVoice(homeDialogueNodes[state.homeDialogueNode].voice);
  } else if (interaction.kind === "magicFlaskBottle") {
    collectMagicFlaskBottle();
  }
}

function currentHomeSeat() {
  if (!state.gardenBenchId) return null;
  return HOME_SEATS[state.homeLocation]?.find((seat) => seat.id === state.gardenBenchId) || null;
}

function sitOnGardenBench(bench) {
  if (!bench || !HOME_SEATS[state.homeLocation]?.includes(bench)) return;
  state.gardenBenchId = bench.id;
  const seat = bench.id === "north" && isLotanariOnBench() ? LOTANARI_BENCH_MIRIEL_SEAT : { x: bench.sitX, y: bench.sitY };
  player.x = seat.x;
  player.y = seat.y;
  player.dir = bench.sitDirection;
  player.facing = bench.sitDirection === "left" ? -1 : 1;
  player.moveClock = 0;
  player.idleClock = 0;
  controls.left = controls.right = controls.up = controls.down = false;
  showHomeMessage(bench.satKey || "homeBenchSat", 1.8);
  updateHomeCamera();
}

function standFromGardenBench(bench) {
  if (!bench) return;
  state.gardenBenchId = null;
  const stand = bench.id === "north" && isLotanariOnBench() ? LOTANARI_BENCH_MIRIEL_STAND : { x: bench.interactX, y: bench.interactY };
  player.x = stand.x;
  player.y = stand.y;
  player.dir = bench.standDirection || (bench.id === "east" ? "right" : "up");
  player.facing = bench.id === "east" ? 1 : player.facing;
  player.moveClock = 0;
  player.idleClock = 0;
  showHomeMessage(bench.stoodKey || "homeBenchStood", 1.2);
  updateHomeCamera();
}

function homeDoorBetween(from, to) {
  return homeDoors.find(d => (d.from === from && d.to === to) || (d.to === from && d.from === to));
}

function playHomeDoor(from, to) {
  const door = homeDoorBetween(from, to);
  if (!door || !state.sfxVolume) return;
  if (lastDoorSound && !lastDoorSound.paused) {
    lastDoorSound.pause();
    activeSfx.delete(lastDoorSound);
  }
  lastDoorSound = playSfx(door.clip, 0.40);
}

function activateHomeExit(exit) {
  if (state.homeLocation === "bathroom" && !bath.allowExit(exit)) return;
  if (exit.id === "frontDoor" && state.katarinaFarewellPending && !state.freeRoam) {
    showHomeMessage("homeFarewellReminder", 2.8);
    return;
  }
  if (state.freeRoam && state.homeLocation === "forest1" && exit.target === "forest2") {
    showHomeMessage("freeRoamBoundary", 2.8);
    return;
  }
  if (exit.targetScreen === "combat") startCombatGame();
  else if (exit.targetScreen === "clearing") startClearingAfterMagicFlaskQuest();
  else if (exit.targetScreen === "daskwoodVillage") startDaskwoodVillageCombat(exit.spawn || DASKWOOD_VILLAGE_SPAWN, state.villageReturnTarget || "daskwood");
  else {
    const from = state.homeLocation;
    startHomeMode(exit.target, exit.spawn);
    playHomeDoor(from, state.homeLocation);
  }
}

let archeryView = null;
function canStartArchery() {
  return state.screen === "home" && state.homeLocation === "garden" && !state.paused && !state.homeDialogueNode
    && Math.hypot(player.x - 560, player.y - 340) <= 150;
}
function startArchery() {
  if (!canStartArchery()) return;
  archeryView = window.ArcheryView.create(locationImages.garden, () => playSfx(bowShotSound, 0.52));
  state.screen = "archery";
  controls.left = controls.right = controls.up = controls.down = false;
}
function leaveArchery() {
  archeryView?.cancel();
  state.screen = "home";
  player.moveClock = 0;
  controls.left = controls.right = controls.up = controls.down = false;
}
function drawArcheryEntry() {
  if (!canStartArchery()) return;
  const label = (window.ArcheryView.words[state.lang] || window.ArcheryView.words.en).entry;
  drawGlassButton(940, 550, 312, 46, label);
  uiRects.push({ type: "archeryEntry", x: 940, y: 550, w: 312, h: 46 });
}
let flakyVolleyView = null;
function canStartFlakyVolley() {
  const f = homeQuestPoints.flaky;
  return state.screen === "home" && state.homeLocation === "garden" && !state.paused && !state.homeDialogueNode
    && Math.hypot(player.x - f.interactX, player.y - f.interactY) <= HOME_FLAKY_INTERACT_RADIUS;
}
function startFlakyVolley() {
  if (!canStartFlakyVolley()) return;
  let hitIndex = 0, splashIndex = 0;
  flakyVolleyView = window.FlakyVolleyView.create(contact => {
    if (!state.sfxVolume) return;
    if (contact === "flaky") playSfx(volleyFlakyHit, 0.66);
    else if (contact === "player") playSfx(volleyHits[hitIndex++ % volleyHits.length], 0.84);
    else playSfx(volleySplashes[splashIndex++ % volleySplashes.length], contact === "nearSplash" ? 0.94 : 0.7);
  });
  state.screen = "flakyVolley";
  controls.left = controls.right = controls.up = controls.down = false;
}
function leaveFlakyVolley() {
  flakyVolleyView?.clear();
  state.screen = "home";
  player.moveClock = 0;
  controls.left = controls.right = controls.up = controls.down = false;
}
function drawFlakyVolleyEntry() {
  if (!canStartFlakyVolley()) return;
  const label = (window.FlakyVolleyView.words[state.lang] || window.FlakyVolleyView.words.en).entry;
  drawGlassButton(940, 550, 312, 46, label);
  uiRects.push({ type: "flakyVolleyEntry", x: 940, y: 550, w: 312, h: 46 });
}

function startDiceMinigame() {
  diceGame.returnPoint = {
    x: player.x,
    y: player.y,
    dir: player.dir,
  };
  resetDiceMatch();
  state.screen = "dice";
  state.paused = false;
  controls.left = false;
  controls.right = false;
  controls.up = false;
  controls.down = false;
}

function leaveDiceMinigame() {
  diceGame.reaction = null;
  diceGame.aiDecision = null;
  state.screen = "home";
  state.homeLocation = "kitchen";
  player.x = diceGame.returnPoint.x;
  player.y = diceGame.returnPoint.y;
  player.dir = diceGame.returnPoint.dir || "up";
  player.moveClock = 0;
  player.idleClock = 0;
  state.homeMessage = "";
  state.homeMessageTime = 0;
}

function resetDiceMatch() {
  diceGame.bankedScore = 0;
  diceGame.katarinaScore = 0;
  diceGame.winner = null;
  diceGame.reaction = null;
  diceGame.reactionCooldown = 0;
  startPlayerDiceTurn();
  showKatarinaDiceReaction("opening");
}

function showKatarinaDiceReaction(event, optional = false) {
  if (optional && (diceGame.reaction || diceGame.reactionCooldown > 0)) return 0;
  const index = window.diceDialogue.choose(event, diceGame.reactionHistory[event]);
  diceGame.reactionHistory[event] = index;
  const duration = window.diceDialogue.readingTime(event, index);
  diceGame.reaction = { event, index, remaining: duration };
  diceGame.reactionCooldown = duration + 9;
  return duration;
}

function resetDiceForTurn(turn) {
  diceGame.turn = turn;
  diceGame.rollTime = 0;
  diceGame.turnScore = 0;
  diceGame.timer = 0;
  diceGame.aiChoice = null;
  diceGame.aiDecision = null;
  diceGame.messagePoints = null;
  diceGame.dice.forEach((die, index) => {
    die.value = index + 1;
    die.selected = false;
    die.held = false;
  });
}

function startPlayerDiceTurn() {
  resetDiceForTurn("player");
  diceGame.phase = "playerReady";
  diceGame.messageKey = "diceYourTurn";
}

function queueKatarinaDiceTurn() {
  diceGame.turn = "ai";
  diceGame.phase = "turnTransition";
  diceGame.timer = Math.max(DICE_TURN_TRANSITION_TIME, diceGame.reaction?.remaining || 0);
  diceGame.messageKey = "diceKatarinaTurn";
  diceGame.messagePoints = null;
  diceGame.dice.forEach((die) => {
    die.selected = false;
    die.held = false;
  });
}

function startKatarinaDiceTurn() {
  resetDiceForTurn("ai");
  diceGame.phase = "aiThinking";
  diceGame.timer = Math.max(DICE_AI_THINK_TIME, showKatarinaDiceReaction("turn"));
  diceGame.messageKey = "diceKatarinaTurn";
}

function currentDiceSelection() {
  return diceGame.dice.filter((die) => !die.held && die.selected);
}

function currentDiceSelectionScore() {
  const selected = currentDiceSelection();
  if (selected.length === 0) return 0;
  return window.diceRules.scoreExact(selected.map((die) => die.value));
}

function canCommitDiceSelection() {
  const score = currentDiceSelectionScore();
  return Number.isFinite(score) && score > 0;
}

function beginPlayerDiceRoll(fromSelection = false) {
  if (diceGame.turn !== "player") return;
  if (diceGame.phase !== "playerReady" && diceGame.phase !== "playerChoose") return;

  if (fromSelection) {
    const score = currentDiceSelectionScore();
    if (!Number.isFinite(score) || score <= 0) {
      diceGame.messageKey = "diceInvalidSelection";
      return;
    }

    diceGame.turnScore += score;
    if (diceGame.turnScore >= 500) showKatarinaDiceReaction("playerRisk", true);
    for (const die of diceGame.dice) {
      if (!die.held && die.selected) {
        die.held = true;
        die.selected = false;
      }
    }

    if (diceGame.dice.every((die) => die.held)) {
      diceGame.dice.forEach((die) => { die.held = false; });
      diceGame.messageKey = "diceHotDice";
    } else {
      diceGame.messageKey = "diceRolling";
    }
  } else {
    diceGame.messageKey = "diceRolling";
  }

  diceGame.phase = "playerRolling";
  diceGame.rollTime = 0;
  playRandomSfx(diceThrowSounds, 0.78);
  for (const die of diceGame.dice) {
    if (die.held) continue;
    die.selected = false;
    die.value = 1 + Math.floor(Math.random() * 6);
  }
}

function finishPlayerDiceRoll() {
  const activeValues = diceGame.dice.filter((die) => !die.held).map((die) => die.value);
  if (new Set(activeValues).size === 6) achievements.unlock("diceStraight");
  if (!window.diceRules.hasScoringMove(activeValues)) {
    diceGame.phase = "playerBust";
    diceGame.turnScore = 0;
    diceGame.messageKey = "diceBust";
    diceGame.messagePoints = null;
    diceGame.timer = Math.max(DICE_TURN_TRANSITION_TIME, showKatarinaDiceReaction("playerBust"));
    diceGame.dice.forEach((die) => {
      die.selected = false;
      die.held = false;
    });
    return;
  }

  diceGame.phase = "playerChoose";
  diceGame.messageKey = "diceChooseHint";
  const hasBigCombination = window.diceAi.scoringSelections(activeValues).some((choice) => choice.score >= 500);
  if (hasBigCombination || (diceGame.turnScore >= 500 && activeValues.length <= 3)) {
    showKatarinaDiceReaction("playerGood", true);
  }
}

function bankDicePoints() {
  if (diceGame.phase !== "playerChoose" || diceGame.turn !== "player") return;
  const score = currentDiceSelectionScore();
  if (!Number.isFinite(score) || score <= 0) {
    diceGame.messageKey = "diceInvalidSelection";
    return;
  }
  diceGame.bankedScore += diceGame.turnScore + score;
  diceGame.dice.forEach((die) => {
    if (die.selected) {
      die.selected = false;
      die.held = true;
    }
  });
  if (diceGame.bankedScore >= DICE_TARGET_SCORE) {
    finishDiceMatch("player");
    return;
  }
  queueKatarinaDiceTurn();
}

function toggleDiceSelection(index) {
  if (diceGame.phase !== "playerChoose" || diceGame.turn !== "player") return;
  const die = diceGame.dice[index];
  if (!die || die.held) return;
  die.selected = !die.selected;
  diceGame.messageKey = "diceChooseHint";
}

function updateDiceMinigame(dt) {
  diceGame.reactionCooldown = Math.max(0, diceGame.reactionCooldown - dt);
  if (diceGame.reaction && diceGame.phase !== "matchOver") {
    diceGame.reaction.remaining = Math.max(0, diceGame.reaction.remaining - dt);
    if (diceGame.reaction.remaining === 0) diceGame.reaction = null;
  }
  if (diceGame.phase === "playerRolling" || diceGame.phase === "aiRolling") {
    diceGame.rollTime += dt;
    if (diceGame.rollTime < DICE_ROLL_DURATION) return;
    if (diceGame.phase === "playerRolling") finishPlayerDiceRoll();
    else finishKatarinaDiceRoll();
    return;
  }

  if (!["playerBust", "turnTransition", "aiThinking", "aiReact", "aiReveal", "aiDeciding", "aiBank", "aiBust"].includes(diceGame.phase)) return;
  diceGame.timer = Math.max(0, diceGame.timer - dt);
  if (diceGame.timer > 0) return;

  if (diceGame.phase === "playerBust" || diceGame.phase === "turnTransition") startKatarinaDiceTurn();
  else if (diceGame.phase === "aiThinking") beginKatarinaDiceRoll();
  else if (diceGame.phase === "aiReact") revealKatarinaDiceChoice();
  else if (diceGame.phase === "aiReveal") resolveKatarinaDiceChoice();
  else if (diceGame.phase === "aiDeciding") commitKatarinaDiceDecision();
  else if (diceGame.phase === "aiBank" || diceGame.phase === "aiBust") startPlayerDiceTurn();
}

function beginKatarinaDiceRoll() {
  diceGame.phase = "aiRolling";
  diceGame.rollTime = 0;
  diceGame.messageKey = "diceRolling";
  diceGame.messagePoints = null;
  playRandomSfx(diceThrowSounds, 0.78);
  for (const die of diceGame.dice) {
    if (die.held) continue;
    die.selected = false;
    die.value = 1 + Math.floor(Math.random() * 6);
  }
}

function katarinaDiceRiskBias() {
  const lead = diceGame.katarinaScore - diceGame.bankedScore;
  if (lead <= -900) return 0.76;
  if (lead <= -400) return 0.66;
  if (lead >= 900) return 0.40;
  if (lead >= 400) return 0.48;
  return 0.56;
}

function finishKatarinaDiceRoll() {
  const activeDice = diceGame.dice
    .map((die, index) => ({ die, index }))
    .filter((entry) => !entry.die.held);
  const activeValues = activeDice.map((entry) => entry.die.value);
  if (!window.diceRules.hasScoringMove(activeValues)) {
    const hadPoints = diceGame.turnScore > 0;
    diceGame.phase = "aiBust";
    diceGame.turnScore = 0;
    diceGame.timer = Math.max(DICE_TURN_TRANSITION_TIME, showKatarinaDiceReaction(hadPoints ? "bust" : "firstBust"));
    diceGame.messageKey = "diceKatarinaBust";
    diceGame.messagePoints = null;
    diceGame.dice.forEach((die) => {
      die.selected = false;
      die.held = false;
    });
    return;
  }

  const choice = window.diceAi.chooseSelection(activeValues, { riskBias: katarinaDiceRiskBias() });
  const globalIndices = choice.indices.map((localIndex) => activeDice[localIndex].index);
  diceGame.aiChoice = { ...choice, globalIndices };
  diceGame.dice.forEach((die) => { die.selected = false; });
  diceGame.phase = "aiReact";
  const event = choice.indices.length === activeDice.length ? "hotDice" : choice.score >= 500 ? "goodRoll" : "roll";
  diceGame.timer = showKatarinaDiceReaction(event);
  diceGame.messageKey = "diceKatarinaConsiders";
  diceGame.messagePoints = null;
}

function revealKatarinaDiceChoice() {
  const choice = diceGame.aiChoice;
  choice.globalIndices.forEach((index) => { diceGame.dice[index].selected = true; });
  diceGame.phase = "aiReveal";
  diceGame.timer = DICE_AI_REVEAL_TIME;
  diceGame.messageKey = "diceKatarinaKeeps";
  diceGame.messagePoints = choice.score;
}

function resolveKatarinaDiceChoice() {
  const choice = diceGame.aiChoice;
  if (!choice) {
    startPlayerDiceTurn();
    return;
  }

  diceGame.turnScore += choice.score;
  choice.globalIndices.forEach((index) => {
    diceGame.dice[index].selected = false;
    diceGame.dice[index].held = true;
  });

  let diceToRoll = diceGame.dice.filter((die) => !die.held).length;
  if (diceToRoll === 0) {
    diceGame.dice.forEach((die) => { die.held = false; });
    diceToRoll = 6;
  }

  const bank = window.diceAi.shouldBank({
    turnTotal: diceGame.turnScore,
    aiScore: diceGame.katarinaScore,
    opponentScore: diceGame.bankedScore,
    targetScore: DICE_TARGET_SCORE,
    diceToRoll,
  });

  diceGame.aiDecision = bank ? "bank" : "roll";
  diceGame.phase = "aiDeciding";
  diceGame.timer = showKatarinaDiceReaction(bank ? "bank" : "risk");
  diceGame.messageKey = bank ? "diceKatarinaBanks" : "diceKatarinaRisks";
  diceGame.messagePoints = bank ? diceGame.turnScore : null;
}

function commitKatarinaDiceDecision() {
  if (diceGame.aiDecision === "bank") {
    const bankedTurn = diceGame.turnScore;
    diceGame.katarinaScore += bankedTurn;
    diceGame.messageKey = "diceKatarinaBanks";
    diceGame.messagePoints = bankedTurn;
    if (diceGame.katarinaScore >= DICE_TARGET_SCORE) {
      finishDiceMatch("ai");
      return;
    }
    diceGame.phase = "aiBank";
    diceGame.timer = DICE_TURN_TRANSITION_TIME;
    return;
  }

  diceGame.aiChoice = null;
  diceGame.aiDecision = null;
  beginKatarinaDiceRoll();
}

function finishDiceMatch(winner) {
  diceGame.winner = winner;
  diceGame.phase = "matchOver";
  diceGame.messageKey = winner === "player" ? "diceMirielWins" : "diceKatarinaWins";
  diceGame.messagePoints = null;
  showKatarinaDiceReaction(winner === "player" ? "playerWins" : "aiWins");
  diceGame.dice.forEach((die) => { die.selected = false; });
}

function activateDiceAction(action) {
  if (action === "roll" && diceGame.phase === "playerReady") beginPlayerDiceRoll(false);
  else if (action === "rollAgain" && diceGame.phase === "playerChoose") beginPlayerDiceRoll(true);
  else if (action === "bank") bankDicePoints();
  else if (action === "newMatch" && diceGame.phase === "matchOver") resetDiceMatch();
  else if (action === "exit") leaveDiceMinigame();
}

function handleDiceKey(event) {
  if (event.repeat) return;
  if (event.code === "Escape") {
    leaveDiceMinigame();
    return;
  }

  if (diceGame.phase === "matchOver") {
    if (event.code === "Digit1" || event.code === "Numpad1") activateDiceAction("newMatch");
    else if (event.code === "Digit2" || event.code === "Numpad2") activateDiceAction("exit");
    event.preventDefault();
    return;
  }

  if (/^(Digit|Numpad)[1-6]$/.test(event.code)) {
    toggleDiceSelection(Number(event.code.slice(-1)) - 1);
    return;
  }

  if (event.code === "KeyB") {
    bankDicePoints();
    return;
  }

  if (event.code === "KeyR" || event.code === "Enter" || event.code === "Space") {
    if (diceGame.phase === "playerReady") beginPlayerDiceRoll(false);
    else if (diceGame.phase === "playerChoose") beginPlayerDiceRoll(true);
    event.preventDefault();
  }
}

function drawDiceMinigame(time) {
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  if (diceImages.table.complete && diceImages.table.naturalWidth > 0) {
    drawCoverImage(diceImages.table, 0, 0, VIEW_W, VIEW_H);
  } else {
    ctx.fillStyle = "#29190e";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }

  drawGlassPanel(34, 22, VIEW_W - 68, 126, 0.68);
  drawPixelText(t("diceTitle"), 58, 58, 25, "#ffe38d", "left");
  drawPixelText(t("dicePrototype"), 58, 88, 14, "#c7d9b0", "left");
  drawDiceScoreBlock(660, 50, t("diceMirielScore"), diceGame.bankedScore, diceGame.turn === "player" ? "#ffe38d" : "#d2bd83");
  drawDiceScoreBlock(790, 50, t("diceKatarinaScore"), diceGame.katarinaScore, diceGame.turn === "ai" ? "#9ee48d" : "#9aae8d");
  drawDiceScoreBlock(920, 50, t("diceTurnScore"), diceGame.turnScore, "#bfe8a2");
  const selectedScore = currentDiceSelectionScore();
  drawDiceScoreBlock(1050, 50, t("diceSelectedScore"), Number.isFinite(selectedScore) ? selectedScore : "—", selectedScore === null ? "#ef8b78" : "#9fdcff");
  drawDiceScoreBlock(1170, 50, t("diceTargetScore"), DICE_TARGET_SCORE, "#ffe8ad");

  const centers = [160, 352, 544, 736, 928, 1120];
  for (let index = 0; index < diceGame.dice.length; index += 1) {
    const die = diceGame.dice[index];
    const rolling = (diceGame.phase === "playerRolling" || diceGame.phase === "aiRolling") && !die.held;
    const baseY = die.held ? 164 : 286;
    let image = diceImages.faces[die.value - 1];
    if (rolling) {
      const frameIndex = (Math.floor(diceGame.rollTime * DICE_ROLL_FPS) + die.animationOffset) % diceImages.roll.length;
      image = diceImages.roll[frameIndex];
    }
    drawDiceSprite(image, centers[index], baseY, die.selected, die.held, rolling, time, index, diceGame.turn);
    if (diceGame.phase === "playerChoose" && !die.held) {
      uiRects.push({
        type: "dice",
        index,
        x: centers[index] - 76,
        y: baseY + 34,
        w: 152,
        h: 150,
      });
    }
  }

  let messageKey = diceGame.messageKey;
  if (diceGame.phase === "playerChoose" && currentDiceSelection().length > 0 && selectedScore === null) {
    messageKey = "diceInvalidSelection";
  }
  const message = Number.isFinite(diceGame.messagePoints)
    ? `${t(messageKey)} ${diceGame.messagePoints}`
    : t(messageKey);
  if (diceGame.reaction) {
    const { event, index } = diceGame.reaction;
    drawGlassPanel(150, 500, 980, 84, 0.76);
    drawPixelText(t("diceKatarinaScore"), 174, 522, 14, "#bfe8a2", "left");
    drawWrappedText(window.diceDialogue.text(event, index, state.lang), 174, 536, 932, 21, 17, "#f8e8bf");
  }
  drawGlassPanel(150, 592, 980, 34, 0.62);
  drawPixelText(message, VIEW_W / 2, 615, 15, ["diceBust", "diceKatarinaBust", "diceInvalidSelection"].includes(messageKey) ? "#ef9a82" : "#f8e8bf", "center");

  if (diceGame.phase === "playerReady") {
    drawDiceActionButton("roll", 466, 640, 348, 44, t("diceRoll"), false);
  } else if (diceGame.phase === "playerChoose") {
    const disabled = !canCommitDiceSelection();
    drawDiceActionButton("rollAgain", 250, 640, 370, 44, t("diceRollAgain"), disabled);
    drawDiceActionButton("bank", 650, 640, 250, 44, t("diceBank"), disabled);
  } else if (diceGame.phase === "matchOver") {
    drawPixelText(t("diceReplyPrompt"), 58, 667, 14, "#bfe8a2", "left");
    drawDiceActionButton("newMatch", 320, 640, 280, 44, `1. ${t("diceRematchReply")}`, false);
    drawDiceActionButton("exit", 630, 640, 396, 44, `2. ${t("diceLeaveReply")}`, false);
  }
  if (diceGame.phase !== "matchOver") drawDiceActionButton("exit", 1000, 640, 226, 44, t("diceExit"), false);
  drawPixelText(t(diceGame.phase === "matchOver" ? "diceEndControls" : "diceControls"), VIEW_W / 2, 708, 13, "#e5d6a0", "center");
  ctx.restore();
}

function drawDiceScoreBlock(x, y, label, value, color) {
  drawPixelText(label, x, y, 13, "#b9aa7a", "center");
  drawPixelText(String(value), x, y + 32, 24, color, "center");
}

function drawDiceSprite(image, centerX, y, selected, held, rolling, time, index, turn) {
  const pulse = selected ? 0.72 + Math.sin(time * 5.2 + index * 0.55) * 0.16 : 0;
  const aiSelection = selected && turn === "ai";
  const glowMain = aiSelection ? "126, 235, 143" : "255, 207, 76";
  const glowLight = aiSelection ? "181, 255, 191" : "255, 226, 128";
  const shadowY = y + 164;
  const selectedSize = selected ? DICE_FACE_SIZE * 1.07 : DICE_FACE_SIZE;
  const selectedLift = selected ? 13 : 0;
  const drawX = centerX - selectedSize / 2;
  const drawY = y - selectedLift - (selectedSize - DICE_FACE_SIZE) * 0.45;
  ctx.save();
  ctx.globalAlpha = held ? 0.88 : 1;
  ctx.fillStyle = held ? "rgba(245, 213, 110, 0.22)" : "rgba(0, 0, 0, 0.30)";
  ctx.beginPath();
  ctx.ellipse(centerX, shadowY, rolling ? 38 : 48, rolling ? 10 : 14, 0, 0, Math.PI * 2);
  ctx.fill();
  if (selected) {
    ctx.save();
    ctx.shadowColor = `rgba(${glowMain}, ${pulse})`;
    ctx.shadowBlur = 12 + pulse * 7;
    ctx.strokeStyle = `rgba(${glowLight}, ${0.58 + pulse * 0.28})`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(centerX, shadowY + 1, 57, 16, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  if (image?.complete && image.naturalWidth > 0) {
    if (selected) {
      ctx.save();
      ctx.filter = `drop-shadow(0 0 ${7 + pulse * 5}px rgba(${glowMain}, ${0.70 + pulse * 0.20})) drop-shadow(0 5px 8px rgba(74, 35, 5, 0.72))`;
      ctx.drawImage(image, drawX, drawY, selectedSize, selectedSize);
      ctx.restore();
    }
    ctx.drawImage(image, drawX, drawY, selectedSize, selectedSize);
  }
  if (held) drawPixelText("✓", centerX, y + 198, 18, turn === "ai" ? "#9ee48d" : "#ffe38d", "center");
  ctx.restore();
}

function drawDiceActionButton(action, x, y, w, h, label, disabled) {
  ctx.save();
  ctx.globalAlpha = disabled ? 0.42 : 1;
  drawGlassButton(x, y, w, h, label);
  ctx.restore();
  if (!disabled) uiRects.push({ type: "diceAction", action, x, y, w, h });
}

function nearestCryptInteraction() {
  if (!isCryptCombat()) return null;
  if (isCryptBrazierCombat() && !currentExitZone()) return cryptGraves.interaction();

  if (isCryptAltarCombat() && !state.cryptClueFound) {
    const distance = Math.hypot(player.x - CRYPT_ALTAR_NOTE.x, player.y - CRYPT_ALTAR_NOTE.y);
    if (distance <= CRYPT_ALTAR_NOTE.radius) {
      return {
        kind: "cryptNote",
        x: CRYPT_ALTAR_NOTE.x,
        y: CRYPT_ALTAR_NOTE.y,
        label: t("cryptReadLotanariNote"),
        distance,
      };
    }
  }

  if (isCryptAltarCombat() && state.cryptClueFound) {
    const distance = Math.hypot(player.x - CRYPT_ALTAR_PASSAGE.x, player.y - CRYPT_ALTAR_PASSAGE.y);
    if (distance <= CRYPT_ALTAR_PASSAGE.radius) {
      return {
        kind: "lowerCatacombEntrance",
        x: CRYPT_ALTAR_PASSAGE.x,
        y: CRYPT_ALTAR_PASSAGE.y,
        label: t("cryptDescendBelowAltar"),
        distance,
      };
    }
  }

  if (isCryptAmbushCombat() && state.cryptAmbushStatus === "reward") {
    const distance = Math.hypot(player.x - CRYPT_AMBUSH_CHEST.x, player.y - CRYPT_AMBUSH_CHEST.y);
    if (distance <= CRYPT_AMBUSH_CHEST.radius) {
      return {
        kind: "rustyKey",
        x: CRYPT_AMBUSH_CHEST.x,
        y: CRYPT_AMBUSH_CHEST.y,
        label: t("cryptTakeKey"),
        distance,
      };
    }
  }

  const exit = currentExitZone();
  if (!exit || cryptFightActive()) return null;
  return {
    kind: "cryptExit",
    exit,
    x: (exit.x1 + exit.x2) / 2,
    y: (exit.y1 + exit.y2) / 2,
    label: exit.location
      ? `${t("cryptUsePassage")}: ${cryptLocationName(exit.location)}`
      : t(CRYPT_EXIT_PROMPT_KEYS[exit.id] || "cryptUsePassage"),
    distance: 0,
  };
}

function activateCryptInteraction() {
  const interaction = nearestCryptInteraction();
  if (isCryptAmbushCombat() && cryptChestTime !== null && !interaction && !currentExitZone()) return;
  if (!interaction && currentExitZone()) {
    tryCryptExitTransition();
    return;
  }
  if (!interaction) {
    showLevelMessage(t("homeNoAction"), 1.4);
    return;
  }

  if (interaction.kind === "cryptGrave") {
    cryptGraves.activate(interaction.grave);
    return;
  }
  if (interaction.kind === "cryptExit") {
    tryCryptExitTransition();
    return;
  }

  if (interaction.kind === "cryptNote") {
    startCombatCinematic("cryptNote");
    return;
  }

  if (interaction.kind === "lowerCatacombEntrance") {
    startCryptLocation(COMBAT_LOCATION_LOWER_CATACOMB, LOWER_CATACOMB_SPAWN);
    return;
  }

  state.cryptRustyKeyCollected = true;
  state.cryptAmbushStatus = "cleared";
  cryptChestTime = 0;
  playSfx(cryptChestSound, .72);
}

function nearestDaskwoodVillageInteraction() {
  if (!isDaskwoodVillageCombat()) return null;

  const candidates = [];
  const exitDistance = Math.hypot(player.x - DASKWOOD_VILLAGE_EXIT.x, player.y - DASKWOOD_VILLAGE_EXIT.y);
  if (exitDistance <= DASKWOOD_VILLAGE_INTERACT_RADIUS) {
    candidates.push({
      kind: "exit",
      x: DASKWOOD_VILLAGE_EXIT.x,
      y: DASKWOOD_VILLAGE_EXIT.y,
      label: t(DASKWOOD_VILLAGE_EXIT.labelKey),
      distance: exitDistance,
    });
  }

  for (const entry of DASKWOOD_VILLAGE_ENTRIES) {
    const distance = Math.hypot(player.x - entry.x, player.y - entry.y);
    if (distance <= DASKWOOD_VILLAGE_INTERACT_RADIUS) {
      candidates.push({
        kind: entry.targetScreen && canUseDaskwoodVillageEntry(entry) ? "entry" : "futureEntry",
        entry,
        x: entry.x,
        y: entry.y,
        label: t(entry.labelKey),
        distance,
      });
    }
  }

  candidates.sort((a, b) => a.distance - b.distance);
  return candidates[0] || null;
}

function canUseDaskwoodVillageEntry(entry) {
  if (entry.requiresGrannyLead && !hasDaskwoodBarnLead()) return false;
  if (entry.requiresHealingSkill && !state.flaskHealSkillUnlocked) return false;
  return Boolean(entry.targetScreen);
}

function hasDaskwoodBarnLead() {
  return state.magicFlaskGrannyAsked
    || state.magicFlaskBottleCollected
    || state.flaskHealSkillUnlocked
    || state.magicFlaskQuestStatus === "flaskReady"
    || state.magicFlaskQuestStatus === "returnToPeasant"
    || state.magicFlaskQuestStatus === "complete";
}

function nearestDaskwoodBarnInteraction() {
  if (!isDaskwoodBarnCombat()) return null;

  const candidates = [];
  if (!state.magicFlaskBottleCollected && state.barnEncounterStatus === "calm") {
    const capDistance = Math.hypot(player.x - DASKWOOD_BARN_FLASK_CAP.interactX, player.y - DASKWOOD_BARN_FLASK_CAP.interactY);
    if (capDistance <= DASKWOOD_BARN_FLASK_CAP.radius) {
      candidates.push({
        kind: "magicFlask",
        x: DASKWOOD_BARN_FLASK_CAP.interactX,
        y: DASKWOOD_BARN_FLASK_CAP.interactY,
        label: t(DASKWOOD_BARN_FLASK_CAP.labelKey),
        distance: capDistance,
      });
    }
  }

  if (barnExitAvailable()) {
    const exitDistance = Math.hypot(player.x - DASKWOOD_BARN_EXIT.x, player.y - DASKWOOD_BARN_EXIT.y);
    if (exitDistance <= DASKWOOD_BARN_INTERACT_RADIUS) {
      candidates.push({
        kind: "exit",
        x: DASKWOOD_BARN_EXIT.x,
        y: DASKWOOD_BARN_EXIT.y,
        label: t(DASKWOOD_BARN_EXIT.labelKey),
        distance: exitDistance,
      });
    }
  }

  candidates.sort((a, b) => a.distance - b.distance);
  return candidates[0] || null;
}

function nearestDaskwoodTownHallInteraction() {
  if (!isDaskwoodTownHallCombat() || !state.townHallBossDefeated) return null;
  const candidates = [];
  if (state.headmanNoteDropped && !state.headmanNoteRead) {
    const noteDistance = Math.hypot(player.x - state.headmanNoteX, player.y - state.headmanNoteY);
    if (noteDistance <= DASKWOOD_HEADMAN_NOTE_RADIUS) {
      candidates.push({
        kind: "headmanNote",
        x: state.headmanNoteX,
        y: state.headmanNoteY,
        label: t("townHallReadLotanariNote"),
        distance: noteDistance,
      });
    }
  }

  const exitDistance = Math.hypot(player.x - DASKWOOD_TOWN_HALL_EXIT.x, player.y - DASKWOOD_TOWN_HALL_EXIT.y);
  if (exitDistance <= DASKWOOD_BARN_INTERACT_RADIUS) {
    candidates.push({
      kind: "exit",
      x: DASKWOOD_TOWN_HALL_EXIT.x,
      y: DASKWOOD_TOWN_HALL_EXIT.y,
      label: t(DASKWOOD_TOWN_HALL_EXIT.labelKey),
      distance: exitDistance,
    });
  }

  candidates.sort((a, b) => a.distance - b.distance);
  return candidates[0] || null;
}

function activateDaskwoodVillageInteraction() {
  const interaction = nearestDaskwoodVillageInteraction();
  if (!interaction) {
    showLevelMessage(t("homeNoAction"), 1.4);
    return;
  }

  if (interaction.kind === "exit") {
    returnFromDaskwoodVillage();
    return;
  }

  if (interaction.kind === "entry" && interaction.entry.targetScreen === "daskwoodBarn") {
    startDaskwoodBarn(DASKWOOD_BARN_SPAWN);
    return;
  }

  if (interaction.kind === "entry" && interaction.entry.targetScreen === "daskwoodHouse") {
    startHomeMode("daskwoodHouse", DASKWOOD_HOUSE_SPAWN);
    return;
  }

  if (interaction.kind === "entry" && interaction.entry.targetScreen === "daskwoodTownHall") {
    startDaskwoodTownHall(DASKWOOD_TOWN_HALL_SPAWN);
    return;
  }

  showSealedDoorThought(interaction.entry);
}

function showSealedDoorThought(entry) {
  // Before the old woman explains anything, both doors are the same riddle.
  const key = entry.requiresHealingSkill && hasDaskwoodBarnLead() ? "villageCouncilSealed" : "villageDoorSealed";
  showLevelMessage(t(key), 4);
}

// Miriel feels the magic as she walks up, without having to try the door.
let sealedDoorNearby = null;
function updateSealedDoors() {
  const nearest = nearestDaskwoodVillageInteraction();
  const entry = nearest?.kind === "futureEntry" ? nearest.entry : null;
  if (entry && entry !== sealedDoorNearby) showSealedDoorThought(entry);
  sealedDoorNearby = entry;
}

function activateDaskwoodBarnInteraction() {
  const interaction = nearestDaskwoodBarnInteraction();
  if (!interaction) {
    showLevelMessage(t("homeNoAction"), 1.4);
    return;
  }

  if (interaction.kind === "magicFlask") {
    collectDaskwoodBarnMagicFlask();
    return;
  }

  if (interaction.kind === "exit") {
    returnFromDaskwoodBarn();
  }
}

function activateDaskwoodTownHallInteraction() {
  const interaction = nearestDaskwoodTownHallInteraction();
  if (!interaction) {
    showLevelMessage(t("homeNoAction"), 1.4);
    return;
  }
  if (interaction.kind === "headmanNote") {
    startCombatCinematic("headmanNote");
    return;
  }
  if (!state.headmanNoteRead) {
    showLevelMessage(t("townHallReadNoteFirst"), 2.4);
    return;
  }
  startDaskwoodVillageCombat(DASKWOOD_TOWN_HALL_VILLAGE_RETURN_SPAWN, state.villageReturnTarget);
}

function barnExitAvailable() {
  return state.barnEncounterStatus === "calm" || state.barnEncounterStatus === "cleared";
}

function daskwoodBarnDoorClosed() {
  return state.barnEncounterStatus === "fight" && state.barnDoorHp > 0;
}

function collectDaskwoodBarnMagicFlask() {
  state.magicFlaskGrannyAsked = true;
  state.magicFlaskBottleCollected = true;
  showLevelMessage(t("barnCapCollected"), 1.4);
  updateMagicFlaskProgress();
  startDaskwoodBarnCinematic();
}

function tryPlayTitleMusic() {
  if (!["title", "options", "gallery", "achievements", "credits"].includes(state.screen)) return;
  pauseFinalBossMusic();
  pauseCastleMusic();
  pauseCryptMusic();
  titleMusic.volume = state.musicVolume;
  const play = titleMusic.play();
  if (play && typeof play.catch === "function") {
    play.then(() => {
      state.musicBlocked = false;
    }).catch(() => {
      state.musicBlocked = true;
    });
  }
}

function tryPlayLevelMusic(reset = true) {
  pauseFinalBossMusic();
  pauseCastleMusic();
  pauseCryptMusic();
  pauseDaskwoodMusic();
  levelMusic.volume = state.musicVolume * FOREST_BATTLE_MUSIC_VOLUME;
  if (reset) levelMusic.currentTime = 0;
  const play = levelMusic.play();
  if (play && typeof play.catch === "function") {
    play.catch(() => {
      state.musicBlocked = true;
    });
  }
}

function pauseTitleMusic() {
  titleMusic.pause();
  titleMusic.currentTime = 0;
}

function pauseLevelMusic() {
  levelMusic.pause();
  levelMusic.currentTime = 0;
}

function explorationMusicForLocation() {
  if (state.screen === "home") {
    if (state.homeLocation === "daskwoodHouse") return villageMusic;
    if (state.homeLocation === "daskwood") return outskirtsMusic;
  } else if (state.screen === "game") {
    if (isDaskwoodExplorationCombat()) return villageMusic;
    if (isCryptApproachCombat()) return outskirtsMusic;
  }
  return forestMusic;
}

function tryPlayDaskwoodMusic(reset = true) {
  if (state.screen === "game" && isFinalBossMusicLocation()) {
    tryPlayFinalBossMusic();
    return;
  }

  if (state.screen === "game" && isCastleMusicLocation()) {
    tryPlayCastleMusic();
    return;
  }
  pauseFinalBossMusic();
  pauseCastleMusic();
  if (state.screen === "game" && isCryptMusicLocation()) {
    tryPlayCryptMusic();
    return;
  }
  pauseCryptMusic();
  pauseLevelMusic();
  pauseHomeMusic();
  const next = explorationMusicForLocation();
  if (next !== daskwoodMusic) {
    if (outgoingExplorationMusic && outgoingExplorationMusic !== next) outgoingExplorationMusic.pause();
    outgoingExplorationMusic = daskwoodMusic.paused ? null : daskwoodMusic;
    explorationFade = outgoingExplorationMusic ? (next.paused ? 0 : 1 - explorationFade) : 1;
    daskwoodMusic = next;
  }
  setExplorationVolume(state.musicVolume * (state.paused ? 0.38 : 1));
  if (reset) daskwoodMusic.currentTime = 0;
  const play = daskwoodMusic.play();
  if (play && typeof play.catch === "function") {
    play.catch(() => {
      state.musicBlocked = true;
    });
  }
}

function setExplorationVolume(volume) {
  daskwoodMusic.volume = volume * explorationFade;
  if (outgoingExplorationMusic) outgoingExplorationMusic.volume = volume * (1 - explorationFade);
}

function pauseDaskwoodMusic() {
  outgoingExplorationMusic = null;
  explorationFade = 1;
  for (const track of explorationTracks) {
    track.pause();
    track.currentTime = 0;
  }
}

function isCastleMusicLocation() {
  return isCastleThresholdCombat() || isDeadBarracksCombat();
}

function castleMusicVolume() {
  return state.musicVolume * barracksMusicGain * (state.paused ? 0.38 : 1);
}

function updateBarracksMusic(dt) {
  if (state.screen !== "game" || !isDeadBarracksCombat() || state.deadBarracksStatus !== "cleared") {
    barracksMusicGain = 1;
    return;
  }
  if (!state.paused) {
    barracksMusicGain = moveToward(barracksMusicGain, BARRACKS_CALM_MUSIC, dt * (1 - BARRACKS_CALM_MUSIC) / BARRACKS_CALM_FADE);
  }
  castleMusic.volume = castleMusicVolume();
}

function tryPlayCastleMusic() {
  pauseFinalBossMusic();
  pauseTitleMusic();
  pauseLevelMusic();
  pauseHomeMusic();
  pauseDaskwoodMusic();
  pauseCryptMusic();
  castleMusic.volume = castleMusicVolume();
  // Keep the same playhead throughout the castle, including the final boss.
  castleMusic.play().catch(() => { state.musicBlocked = true; });
}

function pauseCastleMusic() {
  castleMusic.pause();
  castleMusic.currentTime = 0;
}

function isFinalBossMusicLocation() {
  return isNecromancerHallCombat();
}

function tryPlayFinalBossMusic() {
  pauseTitleMusic();
  pauseLevelMusic();
  pauseHomeMusic();
  pauseDaskwoodMusic();
  pauseCryptMusic();
  pauseCastleMusic();
  finalBossMusic.volume = state.musicVolume * (state.paused ? 0.38 : 1);
  // Preserve the playhead while retrying or re-entering the final hall.
  finalBossMusic.play().catch(() => { state.musicBlocked = true; });
}

function pauseFinalBossMusic() {
  finalBossMusic.pause();
  finalBossMusic.currentTime = 0;
}

function isCryptMusicLocation() {
  return isCryptCombat() && !isCryptApproachCombat() && !isCastleThresholdCombat() && !isDeadBarracksCombat() && !isNecromancerHallCombat();
}

function tryPlayCryptMusic() {
  pauseFinalBossMusic();
  pauseTitleMusic();
  pauseLevelMusic();
  pauseHomeMusic();
  pauseDaskwoodMusic();
  cryptMusic.volume = state.musicVolume * (state.paused ? 0.38 : 1);
  // Do not reset the playhead when moving between underground rooms.
  cryptMusic.play().catch(() => { state.musicBlocked = true; });
}

function pauseCryptMusic() {
  cryptMusic.pause();
  cryptMusic.currentTime = 0;
}

function loadLanguage() {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (languages.includes(saved)) state.lang = saved;
  } catch { /* Unavailable storage must not prevent startup. */ }
}

function setLanguage(lang) {
  if (!languages.includes(lang)) return;
  state.lang = lang;
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch { /* The language still changes for this session. */ }
}

function loadAudioSettings() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(AUDIO_SETTINGS_STORAGE_KEY));
    for (const channel of ["musicVolume", "sfxVolume"]) {
      if (Number.isFinite(saved?.[channel])) state[channel] = clamp(saved[channel], 0, 1);
    }
  } catch { /* Unavailable storage or an invalid preference must not prevent startup. */ }
}

function setAudioVolume(channel, value) {
  if (!["musicVolume", "sfxVolume"].includes(channel) || !Number.isFinite(value)) return;
  state.audioChannel = channel;
  state[channel] = clamp(value, 0, 1);
  applyAudioVolumes();
  try {
    window.localStorage.setItem(AUDIO_SETTINGS_STORAGE_KEY, JSON.stringify({
      musicVolume: state.musicVolume, sfxVolume: state.sfxVolume,
    }));
  } catch { /* Audio controls also work without persistent storage. */ }
}

function applyAudioVolumes() {
  creditsMusic.volume = state.musicVolume;
  titleMusic.volume = state.musicVolume;
  levelMusic.volume = state.musicVolume * FOREST_BATTLE_MUSIC_VOLUME * (state.paused ? 0.38 : 1);
  setExplorationVolume(state.musicVolume * (state.paused ? 0.38 : 1));
  cryptMusic.volume = state.musicVolume * (state.paused ? 0.38 : 1);
  castleMusic.volume = castleMusicVolume();
  finalBossMusic.volume = state.musicVolume * (state.paused ? 0.38 : 1);
  introVoiceSound.volume = state.sfxVolume;
  morningVoice.volume = state.sfxVolume;
  doorKnockSound.volume = state.sfxVolume * DOOR_KNOCK_VOLUME;
  for (const [sound, multiplier] of activeSfx) sound.volume = clamp(state.sfxVolume * multiplier, 0, 1);
  flakyPoolSound.volume = clamp(homePoolAmbienceTarget() * (state.paused ? 0.38 : 1), 0, 1);
  fireplaceSound.volume = clamp(homeFireplaceTarget() * (state.paused ? 0.38 : 1), 0, 1);
  streetFountainSound.volume = clamp(homeFountainAmbienceTarget() * (state.paused ? 0.38 : 1), 0, 1);
  streetRiverSound.volume = state.sfxVolume * streetRiverGain() * (state.paused ? .38 : 1);
  woodlandSound.volume = natureVolume(woodlandSound);
  gardenBirdSound.volume = natureVolume(gardenBirdSound);
  for (const track of homeMusicTracks) {
    track.volume = state.musicVolume * (state.paused ? 0.16 : 0.34);
  }
}

function stopStreetBirdCall() {
  if (!streetBirdVoice) return;
  streetBirdVoice.pause();
  activeSfx.delete(streetBirdVoice);
  streetBirdVoice = null;
}

function previewStreetBird(species, manual) {
  nextPreviewBird = (species + 1) % birdCalls.length;
  streetBirds.spawn({
    species, x: camera.x + (manual ? 370 : -36), y: camera.y + 450,
    endX: camera.x + VIEW_W + 24, speed: [194, 158, 223][species],
  });
}

function updateStreetBirdCall() {
  const bird = streetBirds.flights[0];
  if (!bird || bird.called || !imageReady(homeImages.streetBirds)) return;
  const x = bird.x - camera.x, y = bird.y - camera.y;
  if (x < 72 || x > VIEW_W - 72 || y < 48 || y > VIEW_H - 48) return;
  if (state.homeDialogueNode || streetGuardGreeting.visibleTime > 0 || document.hidden) return;
  if (developerScene === "streetBirds" && homeMusicNeedsGesture) return;
  bird.called = true;
  if (!state.sfxVolume) return;
  stopStreetBirdCall();
  const bank = birdCalls[bird.species];
  const index = bank.next || 0;
  bank.next = (index + 1) % bank.clips.length;
  const proximity = 1 - Math.min(1, Math.hypot(bird.x - player.x, bird.y - player.y) / 850);
  streetBirdVoice = playSfx(bank.clips[index], bank.gain * (0.73 + 0.27 * proximity));
  streetBirdVoice.playbackRate = 0.96 + Math.random() * 0.08;
}

function natureVolume(sound) {
  // The standalone listening page already mixes its own adjustable track.
  if (developerScene === "forestListen" || document.hidden) return 0;
  if (developerScene === "natureSounds" && homeMusicNeedsGesture) return 0;
  const volume = state.sfxVolume * (state.paused ? 0.38 : 1);
  if (sound === woodlandSound) {
    return state.screen === "home" && isForestHomeLocation()
      ? volume * 0.45 * (state.homeDialogueNode ? 0.45 : 1) : 0;
  }
  if (state.screen === "home" && state.homeLocation === "garden") {
    return volume * (state.homeDialogueNode ? 0.10 : 0.24);
  }
  if (state.screen === "ending" && ["gardenFadeIn","gardenDialogue","flakyCloseup"].includes(state.endingStage)) {
    return volume * 0.09;
  }
  return 0;
}

function stopNightBird() {
  if (!nightBird.voice) return;
  nightBird.voice.pause();
  activeSfx.delete(nightBird.voice);
  nightBird.voice = null;
}

function updateNightBird(dt) {
  const outdoors = (state.screen === "home" && state.homeLocation === "daskwood")
    || (state.screen === "game" && isDaskwoodVillageCombat());
  if (!outdoors || state.paused || document.hidden || !state.sfxVolume ||
      state.homeDialogueNode || state.combatCinematic || playerDeath.active) {
    if (!outdoors) nightBird.delay = null;
    stopNightBird();
    return;
  }
  if (nightBird.delay === null) nightBird.delay = 6 + Math.random() * 6;
  nightBird.delay -= dt;
  if (nightBird.delay > 0) return;
  hootOwl(0.48);
}

function hootOwl(gain) {
  stopNightBird();
  nightBird.voice = playSfx(owlCalls[nightBird.next], gain);
  nightBird.next = (nightBird.next + 1) % owlCalls.length;
  nightBird.delay = 24 + Math.random() * 22;
}

function showNaturePreview(number) {
  state.lang = "ru";
  state.flakyQuestStatus = "complete";
  state.doorQuestStatus = "armed";
  state.homeMirielOutfit = number === 1 ? "home" : "combat";
  pauseTitleMusic();
  if (number === 1) startHomeMode("garden", {x:820,y:570,dir:"down"});
  else if (number === 2) startHomeMode("forest1", {x:530,y:535,dir:"down"});
  else {
    if (number === 3 || state.homeLocation !== "daskwood") startHomeMode("daskwood");
    nightBird.delay = number === 3 ? 1.5 : 0;
  }
}

function showScorePreview(number) {
  state.lang = "ru";
  prepareDaskwoodProgress();
  state.magicFlaskQuestStatus = "started";
  pauseTitleMusic();
  if (number === 1) startHomeMode("daskwood", { x: 1220, y: 284, dir: "up" });
  else startDaskwoodVillageCombat();
}

function currentCreakRoom() {
  if (state.screen === "home") {
    if (state.homeLocation === "daskwood") return creakRooms.outskirts;
    if (state.homeLocation === "daskwoodHouse") return creakRooms.cottage;
  } else if (state.screen === "game") {
    if (isDaskwoodVillageCombat()) return creakRooms.village;
    if (isDaskwoodBarnCombat()) return creakRooms.barn;
    if (isDaskwoodTownHallCombat() && state.townHallBossDefeated) return creakRooms.council;
  }
  return null;
}

function stopHouseCreak() {
  if (!houseCreak.voice) return;
  houseCreak.voice.pause();
  activeSfx.delete(houseCreak.voice);
  houseCreak.voice = null;
}

function updateHouseCreak(dt) {
  const room = currentCreakRoom();
  if (room !== houseCreak.room) {
    stopHouseCreak();
    houseCreak.room = room;
    houseCreak.delay = 2 + Math.random() * 3;
  }
  if (!room) return;
  if (state.paused || document.hidden || !state.sfxVolume || state.homeDialogueNode ||
      state.combatCinematic || playerDeath.active) {
    stopHouseCreak();
    return;
  }
  houseCreak.delay -= dt;
  if (houseCreak.delay > 0) return;
  stopHouseCreak();
  const choices = room.sounds.filter(name => name !== houseCreak.last);
  const name = choices[Math.floor(Math.random() * choices.length)];
  const gain = name === "beam" ? 0.58 : name === "board" ? 0.8 : 1;
  houseCreak.voice = playSfx(houseCreaks[name], room.gain * gain);
  houseCreak.voice.preservesPitch = false;
  houseCreak.voice.playbackRate = 0.91 + Math.random() * 0.16;
  houseCreak.last = name;
  houseCreak.delay = 13 + Math.random() * 16;
}

function updateHomeAmbience(dt) {
  cryptBats.ambient(dt);
  barracksDraft.update(dt);
  updateBarracksMusic(dt);
  if (isCryptBrazierCombat() && state.screen === "game") {
    const duck = brazierThoughtTime > 0 && !morningVoice.paused && state.sfxVolume > 0;
    const target = state.musicVolume * (duck ? .22 : state.paused ? .38 : 1);
    cryptMusic.volume = moveToward(cryptMusic.volume, target, dt * (duck ? 5 : 1.2));
  }
  updateHouseCreak(dt);
  const villageOutside = state.screen === "game" && isDaskwoodVillageCombat()
    && !document.hidden && !state.paused && !state.combatCinematic && !playerDeath.active;
  updateLoopingAmbience(villageCicadas, villageOutside ? state.sfxVolume * .55 : 0, dt);
  villageCrows.update(dt, villageV2 && state.screen === "game" && isDaskwoodVillageCombat(), villageOutside);
  updateVillageOwl(dt);
  updateNightBird(dt);
  updateLoopingAmbience(woodlandSound, natureVolume(woodlandSound), dt);
  updateLoopingAmbience(gardenBirdSound, natureVolume(gardenBirdSound), dt);
  if (streetBirdVoice && (state.screen !== "home" || state.homeLocation !== "street" || state.paused)) stopStreetBirdCall();
  const pauseMultiplier = state.paused ? 0.38 : 1;
  if (outgoingExplorationMusic) {
    explorationFade = Math.min(1, explorationFade + dt / 1.4);
    const speaking = state.screen === "home" ? homeDialogueNodes[state.homeDialogueNode]?.voice : isVoicedCombatCinematic();
    setExplorationVolume(state.musicVolume * (speaking ? 0.22 : pauseMultiplier));
    if (explorationFade === 1) {
      outgoingExplorationMusic.pause();
      outgoingExplorationMusic = null;
    }
  }
  if (state.screen === "game" && state.combatLocation === COMBAT_LOCATION_CLEARING) {
    const ambush = state.combatCinematic === "trap";
    const target = state.musicVolume * FOREST_BATTLE_MUSIC_VOLUME * (ambush ? 0.22 : pauseMultiplier);
    levelMusic.volume = moveToward(levelMusic.volume, target, (ambush ? 6 : 1.25) * dt);
  }
  const inBarn = state.screen === "game" && isDaskwoodBarnCombat();
  const inThreshold = state.screen === "game" && isCastleThresholdCombat();
  const inHall = state.screen === "game" && isNecromancerHallCombat();
  if (inHall || inThreshold || inBarn || (state.screen === "home" && isDaskwoodMusicLocation())) {
    // Keep music low while the player reads or considers a reply between clips.
    const music = inHall ? finalBossMusic : inThreshold ? castleMusic : daskwoodMusic;
    const inDialogue = state.screen === "home" ? !!homeDialogueNodes[state.homeDialogueNode]?.voice
      : isVoicedCombatCinematic();
    const target = state.musicVolume * (inDialogue ? 0.22 : pauseMultiplier);
    if (!outgoingExplorationMusic) {
      music.volume = moveToward(music.volume, target, (inDialogue ? 6 : 1.25) * dt);
    }
  }
  updateLoopingAmbience(flakyPoolSound, homePoolAmbienceTarget() * pauseMultiplier, dt);
  updateLoopingAmbience(fireplaceSound, homeFireplaceTarget() * pauseMultiplier, dt);
  updateLoopingAmbience(streetFountainSound, homeFountainAmbienceTarget() * pauseMultiplier, dt);
  updateLoopingAmbience(streetRiverSound, state.sfxVolume * streetRiverGain() * pauseMultiplier, dt);
}

function homePoolAmbienceTarget() {
  if (state.screen === "flakyVolley") return state.sfxVolume * 0.24;
  const endingAtPool = state.screen === "ending"
    && ["gardenFadeIn", "gardenDialogue", "flakyCloseup"].includes(state.endingStage);
  if (endingAtPool) return state.sfxVolume * HOME_POOL_AMBIENCE_VOLUME * 0.62;
  if (state.screen !== "home" || state.homeLocation !== "garden") return 0;

  return state.sfxVolume * HOME_POOL_AMBIENCE_VOLUME * ovalWaterFade(
    1197, 228, HOME_POOL_FOCUS, HOME_POOL_AMBIENCE_FULL_RADIUS, HOME_POOL_AMBIENCE_RADIUS);
}

// Equal sums of distances to the two foci follow an oval rim on all sides.
function ovalWaterFade(x, y, focus, inner, outer) {
  const dx = player.x - x, dy = player.y - y;
  const radius = (Math.hypot(dx - focus, dy) + Math.hypot(dx + focus, dy)) / 2;
  const fade = distanceFade(radius, inner, outer);
  return fade * fade * (3 - 2 * fade);
}

function homeFireplaceTarget() {
  const hearth = homeHearths[state.homeLocation];
  if (!hearth || state.screen !== "home") return 0;
  const distance = Math.hypot(player.x - hearth.x, player.y - hearth.y);
  const fade = distanceFade(distance, 155, 675);
  return state.sfxVolume * hearth.volume * fade * fade * (3 - 2 * fade);
}

function streetRiverGain() {
  if (state.screen !== "home" || state.homeLocation !== "street") return 0;
  // Nearest point along the canal, from the dark arch to the far bank.
  const x = player.x - 1340, y = player.y - 920;
  const u = clamp((x * 320 - y * 200) / (320 ** 2 + 200 ** 2), 0, 1);
  const fade = distanceFade(Math.hypot(x - 320 * u, y + 200 * u), 112, 490);
  return .8 * fade * fade * (3 - 2 * fade);
}

function homeFountainAmbienceTarget() {
  if (state.screen !== "home" || state.homeLocation !== "street") return 0;
  // Match the stone rim drawn by the streetFountain overlay.
  const fade = ovalWaterFade(183, 746, STREET_FOUNTAIN_FOCUS, 205, 620);
  // Keep the distant half unchanged and ease down to 80% at the rim.
  const near = Math.max(0, 2 * fade - 1);
  return state.sfxVolume * HOME_FOUNTAIN_AMBIENCE_VOLUME * (fade - 0.2 * near * near);
}

function updateLoopingAmbience(sound, targetVolume, dt) {
  const target = clamp(targetVolume, 0, 1);
  sound.volume = moveToward(sound.volume, target, HOME_AMBIENCE_FADE_SPEED * dt);

  if (target > 0) {
    if (sound.paused) {
      const play = sound.play();
      if (play && typeof play.catch === "function") {
        play.catch(() => {
          state.musicBlocked = true;
        });
      }
    }
  } else if (!sound.paused && sound.volume <= 0) {
    sound.pause();
    sound.currentTime = 0;
  }
}

function stopHomeAmbience() {
  boneGallery.stop();
  barracksDraft.reset();
  villageCrows.stop();
  stopHouseCreak();
  stopNightBird();
  for (const sound of [flakyPoolSound, streetFountainSound, streetRiverSound, fireplaceSound, woodlandSound, gardenBirdSound, villageCicadas]) {
    sound.pause();
    sound.currentTime = 0;
    sound.volume = 0;
  }
}

function startDoorKnockLoop() {
  doorKnockSound.volume = state.sfxVolume * DOOR_KNOCK_VOLUME;
  const play = doorKnockSound.play();
  if (play && typeof play.catch === "function") {
    play.catch(() => {
      state.musicBlocked = true;
    });
  }
}

function stopDoorKnockLoop() {
  doorKnockSound.pause();
  doorKnockSound.currentTime = 0;
}

function resumeBlockedHomeMusic() {
  if (developerScene && daskwoodMusic.paused && ((state.screen === "home" && isDaskwoodMusicLocation())
      || (state.screen === "game" && isDaskwoodExplorationCombat()))) {
    tryPlayDaskwoodMusic(false);
  }
  if (homeMusicNeedsGesture && state.screen === "home" && !isDaskwoodMusicLocation()) {
    tryPlayHomeMusic();
  }
}

function tryPlayHomeMusic() {
  homeMusicNeedsGesture = false;
  pauseTitleMusic();
  pauseFinalBossMusic();
  pauseCastleMusic();
  pauseCryptMusic();
  pauseLevelMusic();
  pauseDaskwoodMusic();
  const track = homeMusicTracks[homeMusicIndex];
  track.volume = state.musicVolume * (state.paused ? 0.16 : 0.34);
  const play = track.play();
  if (play && typeof play.catch === "function") {
    play.then(() => {
      state.musicBlocked = false;
    }).catch(error => {
      // A direct scene link may load before the browser allows audio.
      if (error.name === "NotAllowedError") homeMusicNeedsGesture = true;
      if (error.name !== "AbortError") state.musicBlocked = true;
    });
  }
}

function playNextHomeMusicTrack() {
  homeMusicTracks[homeMusicIndex].pause();
  homeMusicTracks[homeMusicIndex].currentTime = 0;
  homeMusicIndex = (homeMusicIndex + 1) % homeMusicTracks.length;
  tryPlayHomeMusic();
}

function pauseHomeMusic() {
  homeMusicNeedsGesture = false;
  for (const track of homeMusicTracks) {
    track.pause();
    track.currentTime = 0;
  }
}

function createZombies() {
  return [
    createZombie(620, 412, 0.1, { isStartingZombie: true }),
    createZombie(1035, 440, 0.65, { isStartingZombie: true }),
  ];
}

function createDaskwoodBarnFormationZombies(cinematic = false) {
  return DASKWOOD_BARN_FORMATION_SPAWNS.map((point, index) => {
    const zombie = createPitchforkZombie(point.x, point.y, 0);
    zombie.dir = "up";
    zombie.facing = 1;
    if (cinematic) {
      zombie.cinematicFormation = true;
      zombie.cinematicFormationIndex = index;
      zombie.state = "walk";
      zombie.stateTime = 0;
    }
    return zombie;
  });
}

function createZombie(x, y, delay = 0, overrides = {}) {
  return {
    id: nextZombieId++,
    x,
    y,
    spawnX: x,
    spawnY: y,
    kind: "normal",
    walkDistance: 0,
    reachTime: 0,
    hp: ZOMBIE_HP,
    maxHp: ZOMBIE_HP,
    radius: 24,
    hitRadius: ARROW_HIT_RADIUS,
    scale: ZOMBIE_SCALE,
    shadowW: 50,
    walkSpeed: ZOMBIE_WALK_SPEED,
    attackSpeed: ZOMBIE_ATTACK_SPEED,
    canBlock: false,
    blockFlash: 0,
    slowTime: 0,
    stunTime: 0,
    state: "spawning",
    stateTime: -delay,
    pulse: 0,
    hit: 0,
    dir: "down",
    facing: 1,
    dirX: 0,
    dirY: 1,
    ...overrides,
  };
}

function createFatZombie(x, y, delay = 0) {
  return createZombie(x, y, delay, {
    kind: "brute",
    hp: FAT_ZOMBIE_HP,
    maxHp: FAT_ZOMBIE_HP,
    radius: 34,
    hitRadius: 44,
    scale: FAT_ZOMBIE_SCALE,
    shadowW: 72,
    walkSpeed: FAT_ZOMBIE_WALK_SPEED,
    attackSpeed: FAT_ZOMBIE_ATTACK_SPEED,
    canBlock: true,
    chargeCooldown: 2.8 + Math.random() * 2.2,
    chargeDirX: 1,
    chargeDirY: 0,
    chargeStartX: x,
    chargeStartY: y,
    chargeEndX: x,
    chargeEndY: y,
    chargeHitPlayer: false,
    chargeTurned: false,
    chargeCount: 0,
    actionTime: 0,
  });
}

function createPitchforkZombie(x, y, delay = 0) {
  return createZombie(x, y, delay, {
    kind: "pitchfork",
    walkDistance: 0,
    gestureTime: 0,
    hp: PITCHFORK_ZOMBIE_HP,
    maxHp: PITCHFORK_ZOMBIE_HP,
    radius: 28,
    hitRadius: 42,
    scale: PITCHFORK_ZOMBIE_SCALE,
    deathFallScale: PITCHFORK_ZOMBIE_DEATH_FALL_SCALE,
    deathScale: PITCHFORK_ZOMBIE_DEATH_SCALE,
    shadowW: 70,
    walkSpeed: PITCHFORK_ZOMBIE_WALK_SPEED,
    attackSpeed: PITCHFORK_ZOMBIE_ATTACK_SPEED,
    canBlock: false,
    state: "walk",
  });
}

function createSkeletonShield(x, y, delay = 0) {
  return createZombie(x, y, delay, {
    kind: "skeletonShield",
    hp: SKELETON_SHIELD_HP,
    maxHp: SKELETON_SHIELD_HP,
    radius: 30,
    hitRadius: 40,
    scale: SKELETON_SHIELD_SCALE,
    shadowW: 62,
    walkSpeed: SKELETON_SHIELD_SPEED,
    attackSpeed: SKELETON_SHIELD_SPEED + 12,
    canBlock: true,
    state: "walk",
    actionTime: 0,
    actionTriggered: false,
    actionTargetX: x,
    actionTargetY: y,
    attackCooldown: 1.25,
    linkedArcherId: null,
    formationSlot: 0,
    guardDirX: -1,
    guardDirY: 0,
    assaultMode: false,
    openTime: 0,
    pendingTeleport: false,
    teleportFlash: 0,
    materialized: false,
    soulBurstShield: false,
    attackSequenceIndex: -1,
  });
}

function createSkeletonArcher(x, y, delay = 0) {
  return createZombie(x, y, delay, {
    kind: "skeletonArcher",
    hp: SKELETON_ARCHER_HP,
    maxHp: SKELETON_ARCHER_HP,
    radius: 26,
    hitRadius: 36,
    scale: SKELETON_ARCHER_SCALE,
    shadowW: 54,
    walkSpeed: SKELETON_ARCHER_SPEED,
    attackSpeed: 0,
    canBlock: false,
    state: "walk",
    shotCooldown: 1.8 + Math.random() * 0.8,
    linkedShieldId: null,
    coverDisruptedTime: 0,
  });
}

function createDeathKnight(x, y) {
  return createZombie(x, y, 0, {
    kind: "deathKnight",
    hp: DEATH_KNIGHT_HP,
    maxHp: DEATH_KNIGHT_HP,
    radius: 38,
    hitRadius: 50,
    scale: DEATH_KNIGHT_SCALE,
    shadowW: 86,
    walkSpeed: DEATH_KNIGHT_WALK_SPEED,
    attackSpeed: DEATH_KNIGHT_WALK_SPEED,
    canBlock: false,
    state: "walk",
    meleeCooldown: 0.9,
    chargeCooldown: 5.2,
    chargeTime: 0,
    chargeDirX: -1,
    chargeDirY: 0,
    chargeHit: false,
    actionTime: 0,
    actionTriggered: false,
    enraged: false,
  });
}

function createArcaneKnight(x, y) {
  return createZombie(x, y, 0, {
    kind: "arcaneKnight",
    hp: ARCANE_KNIGHT_HP,
    maxHp: ARCANE_KNIGHT_HP,
    radius: 30,
    hitRadius: 42,
    scale: ARCANE_KNIGHT_SCALE,
    shadowW: 66,
    walkSpeed: ARCANE_KNIGHT_SPEED,
    attackSpeed: 0,
    canBlock: false,
    state: "walk",
    frostCooldown: 3.2,
    webCooldown: 4.3,
    dodgeTime: 0,
    dodgeX: 0,
    dodgeY: 1,
    actionTime: 0,
    actionTriggered: false,
    actionTargetX: x,
    actionTargetY: y,
  });
}

function createDeadBarracksEnemies() {
  return [
    createDeathKnight(860, 520),
    createArcaneKnight(1340, 350),
  ];
}

function createWanderingSpirit(x, y, delay = 0, spiritVariant = "burial", roomIndex = -1) {
  return createZombie(x, y, delay, {
    kind: "spirit",
    hp: SPIRIT_HP,
    maxHp: SPIRIT_HP,
    radius: 30,
    hitRadius: SPIRIT_HIT_RADIUS,
    shadowW: 54,
    walkSpeed: roomIndex >= 0 ? TUNNEL_SPIRIT_WALK_SPEED : SPIRIT_WALK_SPEED,
    attackSpeed: roomIndex >= 0 ? TUNNEL_SPIRIT_ATTACK_SPEED : SPIRIT_ATTACK_SPEED,
    canBlock: false,
    state: "walk",
    spiritVariant,
    roomIndex,
    abilityCooldown: 1.2 + Math.random() * 1.4,
    actionTime: 0,
    actionTargetX: x,
    actionTargetY: y,
    actionDirX: 1,
    actionDirY: 0,
    actionHit: false,
    boundEnragedTime: 0,
    linkedPartnerId: null,
  });
}

function createLowerCatacombSpirits() {
  return LOWER_CATACOMB_SPIRIT_SPAWNS.map((point, index) => (
    createWanderingSpirit(point.x, point.y, index * 0.16)
  ));
}

function createSpectralGuardian(x, y, hp = SPIRIT_GUARDIAN_HP, roomIndex = currentTunnelRoomIndex()) {
  return createZombie(x, y, 0, {
    kind: "spiritGuardian",
    hp,
    maxHp: hp,
    radius: 42,
    hitRadius: SPIRIT_GUARDIAN_HIT_RADIUS,
    shadowW: 0,
    walkSpeed: roomIndex >= 0 ? 68 : SPIRIT_GUARDIAN_WALK_SPEED,
    attackSpeed: roomIndex >= 0 ? 82 : SPIRIT_GUARDIAN_WALK_SPEED + 10,
    canBlock: false,
    state: "guard",
    dir: "right",
    facing: -1,
    orbCooldown: 1.4,
    orbCastTime: 0,
    orbReleased: false,
    orbTargetX: x,
    orbTargetY: y,
    roomIndex,
    materialized: false,
    materializedTime: 0,
    radialBurstPending: false,
  });
}

function createTunnelRoomEnemies(roomIndex) {
  if (roomIndex===1) return bogArchers.spawn();
  const variants = ["burial", "drowned", "bound"];
  const roomZeroDelays = [0, 0.24, 3.1, 3.36];
  const spirits = TUNNEL_ROOM_SPIRIT_SPAWNS[roomIndex].map((point, index) => (
    createWanderingSpirit(
      point.x,
      point.y,
      roomIndex === 0 ? roomZeroDelays[index] : index * 0.12,
      variants[roomIndex],
      roomIndex
    )
  ));
  if (roomIndex === 2) {
    for (const spirit of spirits) spirit.hp = spirit.maxHp = TUNNEL_BOUND_SOUL_HP;
    for (let index = 0; index < spirits.length; index += 2) {
      const first = spirits[index];
      const second = spirits[index + 1];
      if (!first || !second) continue;
      first.linkedPartnerId = second.id;
      second.linkedPartnerId = first.id;
    }
  }
  if (roomIndex===0) return spirits;
  spirits.push(createSpectralGuardian(
    TUNNEL_GUARDIAN_SPAWN.x,
    TUNNEL_GUARDIAN_SPAWN.y,
    TUNNEL_GUARDIAN_HP[roomIndex],
    roomIndex
  ));
  return spirits;
}

function activeOrdinarySpiritCount() {
  return zombies.filter((zombie) => zombie.kind === "spirit" && zombie.state !== "dying").length;
}

function activeSpectralGuardian() {
  return zombies.find((zombie) => zombie.kind === "spiritGuardian" && zombie.state !== "dying") || null;
}

function stopGuardianCharge(guardian) {
  if (!guardian.chargeSound) return;
  guardian.chargeSound.pause();
  activeSfx.delete(guardian.chargeSound);
  guardian.chargeSound = null;
}

function materializeSpectralGuardian(guardian, gain = 1) {
  const roomIndex = Math.max(0, currentTunnelRoomIndex());
  guardian.materialized = true;
  guardian.materializedTime = TUNNEL_GUARDIAN_MATERIALIZE_TIMES[roomIndex] || 3.2;
  guardian.state = "materialized";
  guardian.stateTime = 0;
  guardian.orbCastTime = 0;
  guardian.orbReleased = false;
  guardian.blockFlash = 0.46;
  guardian.hit = 0.30;
  spiritOrbs.length = 0;
  showLevelMessage(t("tunnelGuardianMaterialized"), 1.25);
  if (guardian.roomIndex === 2) {
    stopGuardianCharge(guardian);
    playSfx(guardianSounds["veil-tear"], 0.57 * gain);
    playBossVoice(guardian, "phase", false, gain);
  } else playRandomSfx(magicShieldSounds, 0.72);
}

function createBossZombie(x, y) {
  return createZombie(x, y, 0, {
    kind: "boss",
    hp: BOSS_ZOMBIE_HP,
    maxHp: BOSS_ZOMBIE_HP,
    radius: 48,
    hitRadius: 66,
    scale: BOSS_ZOMBIE_SCALE,
    shadowW: 100,
    walkSpeed: BOSS_ZOMBIE_WALK_SPEED,
    attackSpeed: BOSS_CLEAVE_LUNGE_SPEED,
    canBlock: false,
    state: "walk",
    actionTime: 0,
    actionDuration: 0,
    actionTriggered: false,
    attackCooldown: 1.15,
    slamCooldown: 3.8,
    slamImpactTime: 0,
    slamX: x,
    slamY: y,
    lungeDirX: 1,
    lungeDirY: 0,
    guardBrokenTime: 0,
    summonStage: 0,
    pressureTime: BOSS_PRESSURE_TIME,
    summonWardActive: false,
    enraged: false,
  });
}

function createMainNecromancer(x, y) {
  return createZombie(x, y, 0, {
    kind: "mainNecromancer",
    hp: 80,
    maxHp: 80,
    radius: 42,
    hitRadius: 58,
    scale: 0.68,
    shadowW: 88,
    walkSpeed: 18,
    attackSpeed: 18,
    canBlock: true,
    state: "walk",
    // Retries skip the introduction, so the grace period must start with the boss.
    attackCooldown: NECROMANCER_POST_INTRO_GRACE,
  });
}

function createHeadmanBoss(x, y) {
  return createZombie(x, y, 0, {
    kind: "headmanBoss",
    hp: HEADMAN_BOSS_HP,
    maxHp: HEADMAN_BOSS_HP,
    radius: 48,
    hitRadius: 62,
    scale: HEADMAN_BOSS_SCALE,
    shadowW: 94,
    walkSpeed: HEADMAN_BOSS_WALK_SPEED,
    attackSpeed: HEADMAN_BOSS_WALK_SPEED,
    canBlock: false,
    state: "walk",
    actionTime: 0,
    actionTriggered: false,
    actionTargetX: x,
    actionTargetY: y,
    meleeCooldown: 0.8,
    knifeCooldown: 2.6,
    summonCooldown: 6,
    aoeCooldown: 4.5,
    shieldUsed: false,
    enraged: false,
    recoveryTime: 0,
    summonPoints: null,
    shieldMinionTimer: HEADMAN_SHIELD_MINION_INTERVAL,
  });
}

function createZombieAtRandomPoint() {
  const point = randomWalkableSpawnPoint();
  return createZombie(point.x, point.y, 0);
}

function activeZombieCount() {
  return zombies.filter((zombie) => zombie.state !== "dying" && zombie.state !== "fallen").length;
}

function activeNonBossEnemyCount() {
  return zombies.filter((zombie) => (
    zombie.kind !== "boss"
    && zombie.kind !== "headmanBoss"
    && zombie.state !== "dying"
    && zombie.state !== "fallen"
  )).length;
}

function activeFatZombieCount() {
  return zombies.filter((zombie) => zombie.kind === "brute" && zombie.state !== "dying").length;
}

function randomWalkableSpawnPoint() {
  const mapW = currentCombatMapWidth();
  const mapH = currentCombatMapHeight();
  for (let attempt = 0; attempt < 90; attempt += 1) {
    const x = 120 + Math.random() * (mapW - 240);
    const y = 110 + Math.random() * (mapH - 210);
    const farFromPlayer = Math.hypot(player.x - x, player.y - y) > 260;
    if (farFromPlayer && isWalkablePoint(x, y)) return { x, y };
  }

  return { x: 985, y: 418 };
}

function pointerWorld(event) {
  const rect = canvas.getBoundingClientRect();
  const zoom=state.screen==="game" ? (isTwinBladesCombat() ? twinBlades.zoom() : bogArchers.zoom()) : 1;
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W/zoom + camera.x,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H/zoom + camera.y,
  };
}

function hit(point, rect) {
  return point.x >= rect.x && point.x <= rect.x + rect.w && point.y >= rect.y && point.y <= rect.y + rect.h;
}

function isWalkablePoint(x, y) {
  if (state.combatLocation === COMBAT_LOCATION_CLEARING) {
    const mask = homeWalkMasks.clearing;
    if (mask) {
      return pointInHomeWalkMask(
        x * mask.width / MAP_W,
        y * mask.height / MAP_H,
        mask,
      );
    }
  }

  if (isDaskwoodVillageCombat()) {
    const mask = villageV2 || homeWalkMasks.daskwoodVillage;
    return mask ? pointInHomeWalkMask(x, y, mask) : true;
  }

  if (isDaskwoodBarnCombat()) {
    const mask = homeWalkMasks.daskwoodBarn;
    if (daskwoodBarnDoorClosed() && pointInRect(x, y, DASKWOOD_BARN_CLOSED_DOOR_BLOCKER)) return false;
    return mask ? pointInHomeWalkMask(x, y, mask) : true;
  }

  if (isDaskwoodTownHallCombat()) {
    const mask = homeWalkMasks.daskwoodTownHall;
    return mask ? pointInHomeWalkMask(x, y, mask) : true;
  }

  if (isCryptApproachCombat()) {
    const mask = homeWalkMasks.cryptApproach;
    return mask ? pointInHomeWalkMask(x, y, mask) : true;
  }

  if (isCryptHubCombat()) {
    const mask = homeWalkMasks.cryptHub;
    return mask ? pointInHomeWalkMask(x, y, mask) : true;
  }

  if (isCryptBrazierCombat()) {
    const mask = homeWalkMasks.cryptBrazierRoom;
    return mask ? pointInHomeWalkMask(x, y, mask) : true;
  }

  if (isCryptAmbushCombat()) {
    if (pointInRect(x, y, GUARD_ROOM_BEHIND_PILLARS)) return true;
    const mask = homeWalkMasks.cryptAmbushRoom;
    return mask ? pointInHomeWalkMask(x, y, mask) : true;
  }

  if (isCryptAltarCombat()) {
    const mask = homeWalkMasks.cryptAltarRoom;
    return mask ? pointInHomeWalkMask(x, y, mask) : true;
  }

  if (isTwinBladesCombat()) return twinBlades.walkable(x,y);
  if (isLowerCatacombCombat()) {
    const mask = homeWalkMasks.lowerCatacomb;
    return mask ? pointInHomeWalkMask(x, y, mask) : true;
  }

  if (state.combatLocation === COMBAT_LOCATION_TUNNEL_BONE_GALLERY) {
    const mask = homeWalkMasks.tunnelBoneGallery;
    return mask ? pointInHomeWalkMask(x, y, mask) : true;
  }

  if (state.combatLocation === COMBAT_LOCATION_TUNNEL_FLOODED_ECHO) {
    const mask = homeWalkMasks.tunnelFloodedEcho;
    return mask ? pointInHomeWalkMask(x, y, mask) : true;
  }

  if (state.combatLocation === COMBAT_LOCATION_TUNNEL_BOUND_SOULS) {
    const mask = homeWalkMasks.tunnelBoundSouls;
    return mask ? pointInHomeWalkMask(x, y, mask) : true;
  }

  if (isCastleThresholdCombat()) {
    const mask = homeWalkMasks.castleThresholdHall;
    return mask ? pointInHomeWalkMask(x, y, mask) : true;
  }

  if (isDeadBarracksCombat()) {
    const mask = homeWalkMasks.deadBarracks;
    return mask ? pointInHomeWalkMask(x, y, mask) : true;
  }

  if (isNecromancerHallCombat()) {
    const mask = homeWalkMasks.necromancerHall;
    return mask ? pointInHomeWalkMask(x, y, mask) : true;
  }

  if (exitBlockerAt(x, y)) return false;
  return pointInPolygon(x, y, WALKABLE_POLYGON) || Boolean(exitAt(x, y));
}

function currentExitZone() {
  if (isDaskwoodVillageCombat()) return daskwoodVillageExitAt(player.x, player.y);
  if (isDaskwoodBarnCombat()) return daskwoodBarnExitAt(player.x, player.y);
  if (isDaskwoodTownHallCombat()) return pointInRect(player.x, player.y, DASKWOOD_TOWN_HALL_EXIT) ? DASKWOOD_TOWN_HALL_EXIT : null;
  if (isCryptApproachCombat()) {
    if (pointInRect(player.x, player.y, CRYPT_EXITS.approachBack)) return CRYPT_EXITS.approachBack;
    if (pointInRect(player.x, player.y, CRYPT_EXITS.approachCrypt)) return CRYPT_EXITS.approachCrypt;
    return null;
  }
  if (isCryptHubCombat()) {
    if (pointInRect(player.x, player.y, CRYPT_EXITS.hubBottom)) return CRYPT_EXITS.hubBottom;
    if (pointInRect(player.x, player.y, CRYPT_EXITS.hubLeft)) return CRYPT_EXITS.hubLeft;
    if (pointInRect(player.x, player.y, CRYPT_EXITS.hubRight)) return CRYPT_EXITS.hubRight;
    if (pointInRect(player.x, player.y, CRYPT_EXITS.hubTop)) return CRYPT_EXITS.hubTop;
    return null;
  }
  if (isCryptBrazierCombat()) return pointInRect(player.x, player.y, CRYPT_EXITS.brazierRight) ? CRYPT_EXITS.brazierRight : null;
  if (isCryptAmbushCombat()) return pointInRect(player.x, player.y, CRYPT_EXITS.ambushLeft) ? CRYPT_EXITS.ambushLeft : null;
  if (isCryptAltarCombat()) return pointInRect(player.x, player.y, CRYPT_EXITS.altarBottom) ? CRYPT_EXITS.altarBottom : null;
  if (isLowerCatacombCombat()) {
    if (pointInRect(player.x, player.y, CRYPT_EXITS.lowerBack)) return CRYPT_EXITS.lowerBack;
    return tunnelExitAt(player.x, player.y);
  }
  if (isTwinBladesCombat() || isTunnelRoomCombat() || isCastleThresholdCombat() || isDeadBarracksCombat()) {
    return tunnelExitAt(player.x, player.y);
  }
  if (isNecromancerHallCombat()) return null;
  return exitAt(player.x, player.y);
}

function daskwoodVillageExitAt(x, y) {
  return pointInRect(x, y, DASKWOOD_VILLAGE_EXIT) ? DASKWOOD_VILLAGE_EXIT : null;
}

function daskwoodBarnExitAt(x, y) {
  return pointInRect(x, y, DASKWOOD_BARN_EXIT) ? DASKWOOD_BARN_EXIT : null;
}

function exitAt(x, y) {
  return EXIT_ZONES.find((exit) => (
    x >= exit.x1 && x <= exit.x2 && y >= exit.y1 && y <= exit.y2
  ));
}

function pointInRect(x, y, rect) {
  return x >= rect.x1 && x <= rect.x2 && y >= rect.y1 && y <= rect.y2;
}

function exitBlockerAt(x, y) {
  if (!levelState.treeSpawned) return null;
  return EXIT_BLOCKERS.find((blocker) => {
    if (blocker.id === "west") return (levelState.treeHp > 0 || levelState.treeBurnLeft > TREE_EMBER_PAUSE) && pointInRect(x, y, blocker.hitbox);
    return pointInRect(x, y, blocker.hitbox);
  }) || null;
}

function pointInPolygon(x, y, polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const xi = polygon[i].x;
    const yi = polygon[i].y;
    const xj = polygon[j].x;
    const yj = polygon[j].y;
    const intersects = ((yi > y) !== (yj > y))
      && (x < ((xj - xi) * (y - yi)) / (yj - yi || 0.0001) + xi);
    if (intersects) inside = !inside;
  }
  return inside;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function moveToward(value, target, step) {
  if (value < target) return Math.min(target, value + step);
  return Math.max(target, value - step);
}

function distanceFade(distance, innerRadius, outerRadius) {
  if (distance <= innerRadius) return 1;
  if (distance >= outerRadius) return 0;
  return 1 - ((distance - innerRadius) / (outerRadius - innerRadius));
}

window.addEventListener("keydown", (event) => {
  resumeBlockedHomeMusic();
  tryPlayTitleMusic();

  if (handleGardenBenchTuneKey(event)) return;
  if (developerScene === "daskwoodScore" && ["home","game"].includes(state.screen) && !state.paused && !state.homeDialogueNode &&
      !state.combatCinematic && /^(Digit|Numpad)[12]$/.test(event.code)) {
    event.preventDefault();
    if (!event.repeat) showScorePreview(Number(event.code.slice(-1)));
    return;
  }
  if (developerScene === "natureSounds" && state.screen === "home" && !state.paused &&
      !state.homeDialogueNode && /^(Digit|Numpad)[1-4]$/.test(event.code)) {
    event.preventDefault();
    if (!event.repeat) showNaturePreview(Number(event.code.slice(-1)));
    return;
  }
  if (developerScene === "homeDoors" && state.screen === "home" && !state.paused &&
      !state.homeDialogueNode && !bath.seated && /^(Digit|Numpad)[1-4]$/.test(event.code)) {
    event.preventDefault();
    if (event.repeat) return;
    const { from, to } = homeDoors[Number(event.code.slice(-1)) - 1];
    if (state.homeLocation !== from && state.homeLocation !== to) startHomeMode(from);
    const target = state.homeLocation === from ? to : from;
    activateHomeExit(homeLocations[state.homeLocation].exits.find(exit => exit.target === target));
    return;
  }
  if (developerScene === "streetBirds" && state.screen === "home" && state.homeLocation === "street"
      && !state.paused && !state.homeDialogueNode && /^(Digit|Numpad)[123]$/.test(event.code)) {
    if (!event.repeat) {
      previewStreetBird(Number(event.code.slice(-1)) - 1, true);
      updateStreetBirdCall();
    }
    event.preventDefault();
    return;
  }
  if (state.screen === "bathToys") {
    event.preventDefault();
    if (!event.repeat) bathToys.key(event.code);
    return;
  }

  if (state.screen === "archery") {
    event.preventDefault();
    if (event.code === "Escape") leaveArchery(); else archeryView.key(event);
    return;
  }
  if (event.code === "KeyT" && canStartArchery()) { event.preventDefault(); startArchery(); return; }
  if (state.screen === "flakyVolley") {
    event.preventDefault();
    if (event.code === "Escape") leaveFlakyVolley();
    else flakyVolleyView.key(event);
    return;
  }
  if (event.code === "KeyB" && canStartFlakyVolley()) {
    event.preventDefault(); startFlakyVolley(); return;
  }
  if (state.screen === "dice") {
    handleDiceKey(event);
    return;
  }

  if (state.screen === "story") {
    if (event.repeat) return;
    if (event.code === "Enter" || event.code === "Space") advanceStory();
    return;
  }

  if (state.screen === "ending") {
    if (event.repeat) return;
    if (state.endingStage === "postCredits") {
      if (["ArrowUp", "KeyW", "ArrowDown", "KeyS"].includes(event.code)) {
        event.preventDefault();
        state.endingChoiceIndex = state.endingChoiceIndex === 0 ? 1 : 0;
      } else if (event.code === "Enter" || event.code === "Space") {
        event.preventDefault();
        activateEndingChoice();
      } else if (event.code === "Escape") {
        finishEndingSequence();
      }
    } else if (event.code === "Enter" || event.code === "Space") {
      event.preventDefault();
      advanceEndingSequence();
    }
    return;
  }

  if (state.screen === "dialogue") {
    if (event.repeat) return;
    if (event.code === "Digit1" || event.code === "Numpad1") chooseDialogue(0);
    else if (event.code === "Digit2" || event.code === "Numpad2") chooseDialogue(1);
    else if (event.code === "Digit3" || event.code === "Numpad3") chooseDialogue(2);
    else if (event.code === "Enter" || event.code === "Space") chooseDialogue(0);
    return;
  }

  if (state.screen === "home") {
    if (state.homeDialogueNode) {
      if (event.repeat && homeDialogueNodes[state.homeDialogueNode]?.voice) return;
      const digit = /^(?:Digit|Numpad)(\d)$/.exec(event.code)?.[1];
      // 1-9 pick the matching line, 0 picks the tenth.
      if (digit) chooseHomeDialogue((Number(digit) + 9) % 10);
      else if (event.code === "Enter" || event.code === "Space") chooseHomeDialogue(0);
      return;
    }

    if (event.code === "KeyP") {
      togglePause();
      return;
    }

    if (state.paused) {
      if (state.pausePanel === "options") {
        handlePauseOptionsKey(event);
      } else if (event.code === "ArrowUp" || event.code === "KeyW") {
        state.pauseIndex = (state.pauseIndex + pauseItems.length - 1) % pauseItems.length;
      } else if (event.code === "ArrowDown" || event.code === "KeyS") {
        state.pauseIndex = (state.pauseIndex + 1) % pauseItems.length;
      } else if (event.code === "Enter" || event.code === "Space") {
        activatePauseItem();
      } else if (event.code === "Escape") {
        togglePause();
      }
      return;
    }

    if (event.code === "Escape") {
      returnToTitle();
      return;
    }

    if (bath.inside(state.homeLocation) && bath.handleKey(event)) return;
    if (event.code === "KeyF") {
      if (event.repeat && homeDoorBetween(state.homeLocation, nearestHomeInteraction()?.exit?.target)) return;
      activateHomeInteraction();
      return;
    }

    if (currentHomeSeat()
      && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "KeyA", "KeyD", "KeyW", "KeyS"].includes(event.code)) {
      event.preventDefault();
      controls.left = controls.right = controls.up = controls.down = false;
      return;
    }

    if (event.code === "ArrowLeft" || event.code === "KeyA") controls.left = true;
    if (event.code === "ArrowRight" || event.code === "KeyD") controls.right = true;
    if (event.code === "ArrowUp" || event.code === "KeyW") controls.up = true;
    if (event.code === "ArrowDown" || event.code === "KeyS") controls.down = true;
    return;
  }

  if (state.screen !== "game") {
    handleMenuKey(event);
    return;
  }

  if (playerDeath.active) {
    if (playerDeath.menuVisible) {
      if (event.code === "ArrowUp" || event.code === "KeyW") {
        playerDeath.menuIndex = (playerDeath.menuIndex + playerDeathMenuItems.length - 1) % playerDeathMenuItems.length;
      } else if (event.code === "ArrowDown" || event.code === "KeyS") {
        playerDeath.menuIndex = (playerDeath.menuIndex + 1) % playerDeathMenuItems.length;
      } else if (event.code === "Enter" || event.code === "Space") {
        activatePlayerDeathMenuItem();
      } else if (event.code === "Escape") {
        playerDeath.menuIndex = 1;
        activatePlayerDeathMenuItem();
      }
    }
    event.preventDefault();
    return;
  }

  // The pause menu can open over a scene when the window loses focus; it takes the keys then.
  if (state.combatCinematic && !state.paused) {
    if ((cryptBats.active() || state.combatCinematic==="barracksVictory" || twinBlades.opening()) && event.code==="KeyP" && !event.repeat) {
      togglePause();
      return;
    }
    if (event.repeat && (isVoicedCombatCinematic() || twinBlades.opening())) return;
    if (event.code === "Enter" || event.code === "Space") advanceCombatCinematic();
    return;
  }

  if (handleLotanariCageTuneKey(event)) return;
  if (handleCryptBrazierFlameTuneKey(event)) return;

  if (event.code === "KeyP") {
    togglePause();
    return;
  }

  if (state.paused) {
    if (state.pausePanel === "options") {
      handlePauseOptionsKey(event);
    } else if (event.code === "ArrowUp" || event.code === "KeyW") {
      state.pauseIndex = (state.pauseIndex + pauseItems.length - 1) % pauseItems.length;
    } else if (event.code === "ArrowDown" || event.code === "KeyS") {
      state.pauseIndex = (state.pauseIndex + 1) % pauseItems.length;
    } else if (event.code === "Enter" || event.code === "Space") {
      activatePauseItem();
    } else if (event.code === "Escape") {
      togglePause();
    }
    return;
  }

  if (event.code === "Escape") {
    returnToTitle();
    return;
  }

  if (event.code === "KeyF" && isDaskwoodVillageCombat()) {
    activateDaskwoodVillageInteraction();
    return;
  }

  if (event.code === "KeyF" && isDaskwoodBarnCombat()) {
    activateDaskwoodBarnInteraction();
    return;
  }

  if (event.code === "KeyF" && isDaskwoodTownHallCombat()) {
    activateDaskwoodTownHallInteraction();
    return;
  }

  if (event.code === "KeyF" && isCryptCombat()) {
    if (event.repeat && isCryptBrazierCombat()) return;
    if (event.repeat && isCryptHubCombat() && currentExitZone()?.id === "hubTop") return;
    activateCryptInteraction();
    return;
  }

  if (event.code === "KeyF") {
    tryCombatExitTransition();
    return;
  }

  if (event.code === "Digit1") {
    activatePowerShot();
    return;
  }

  if (event.code === "Digit2") {
    activateFireArrowSkill();
    return;
  }

  if (event.code === "Digit3") {
    activateLightArrowSkill();
    return;
  }

  if (event.code === "Digit4") {
    activateMagicFlaskHeal();
    return;
  }

  if (event.code === "ArrowLeft" || event.code === "KeyA") controls.left = true;
  if (event.code === "ArrowRight" || event.code === "KeyD") controls.right = true;
  if (event.code === "ArrowUp" || event.code === "KeyW") controls.up = true;
  if (event.code === "ArrowDown" || event.code === "KeyS") controls.down = true;
});

window.addEventListener("keyup", (event) => {
  if (state.screen === "bathToys") bathToys.release(event.code);
  if (state.screen === "archery" && event.code === "Space") archeryView.release();
  if (state.screen === "flakyVolley") flakyVolleyView.release(event.code);
  if (event.code === "ArrowLeft" || event.code === "KeyA") controls.left = false;
  if (event.code === "ArrowRight" || event.code === "KeyD") controls.right = false;
  if (event.code === "ArrowUp" || event.code === "KeyW") controls.up = false;
  if (event.code === "ArrowDown" || event.code === "KeyS") controls.down = false;
});

function handlePauseOptionsKey(event) {
  const code = event.code;
  if (code === "Escape" || code === "Enter" || code === "Space") {
    state.pausePanel = "menu";
    return;
  }
  handleAudioOptionsKey(code);
  if (code === "KeyL") setLanguage(languages[(languages.indexOf(state.lang) + 1) % languages.length]);
}

function handleAudioOptionsKey(code) {
  if (["ArrowUp", "KeyW", "ArrowDown", "KeyS", "Tab"].includes(code)) {
    state.audioChannel = state.audioChannel === "musicVolume" ? "sfxVolume" : "musicVolume";
  }
  if (code === "ArrowLeft" || code === "KeyA") setAudioVolume(state.audioChannel, state[state.audioChannel] - 0.06);
  if (code === "ArrowRight" || code === "KeyD") setAudioVolume(state.audioChannel, state[state.audioChannel] + 0.06);
}

function beginAudioSliderDrag(slider, point) {
  audioSliderDrag = { channel: slider.channel, x: slider.x + 8, w: slider.w - 16 };
  setAudioVolume(slider.channel, (point.x - audioSliderDrag.x) / audioSliderDrag.w);
}

function handleMenuKey(event) {
  const code = event.code;
  if (state.screen === "title") {
    if (code === "ArrowUp" || code === "KeyW") {
      state.menuIndex = (state.menuIndex + menuItems.length - 1) % menuItems.length;
    } else if (code === "ArrowDown" || code === "KeyS") {
      state.menuIndex = (state.menuIndex + 1) % menuItems.length;
    } else if (code === "Enter" || code === "Space") {
      activateMenu();
    }
    return;
  }

  if (state.screen === "options") {
    if (code === "Escape") returnToTitle();
    handleAudioOptionsKey(code);
    if (code === "KeyL") setLanguage(languages[(languages.indexOf(state.lang) + 1) % languages.length]);
    if (code === "Enter" || code === "Space") returnToTitle();
    return;
  }

  if (state.screen === "gallery" && state.galleryOpenIndex !== null) {
    if (code === "Escape" || code === "KeyX" || code === "Backspace") state.galleryOpenIndex = null;
    return;
  }

  if (state.screen === "achievements") {
    if (code === "ArrowLeft" || code === "KeyA") achievements.turnPage(-1);
    if (code === "ArrowRight" || code === "KeyD") achievements.turnPage(1);
  }

  if (code === "Escape" || code === "Enter" || code === "Space") {
    returnToTitle();
  }
}

canvas.addEventListener("click", resumeBlockedHomeMusic);
canvas.addEventListener("pointerdown", (event) => {
  audioSliderDrag = null;
  gardenBenchTuneSliderDrag = null;
  gardenBenchTunePositionDrag = null;
  resumeBlockedHomeMusic();
  tryPlayTitleMusic();
  const rect = canvas.getBoundingClientRect();
  const uiPoint = {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
  };
  if (state.screen === "bathToys") {
    if (event.button === 0) bathToys.click(uiPoint.x, uiPoint.y);
    return;
  }
  if (developerScene === "gardenBenchTune" && state.screen === "home") {
    const slider = uiRects.find((item) => item.type === "gardenBenchTuneSlider" && hit(uiPoint, item));
    if (slider) {
      gardenBenchTuneSliderDrag = slider.target;
      setGardenBenchTuneSlider(slider.target, uiPoint.x, slider);
      return;
    }
    const benchRow = uiRects.find((item) => item.type === "gardenBenchTuneSelect" && hit(uiPoint, item));
    if (benchRow) {
      gardenBenchTuneSelected = benchRow.index;
      sitOnGardenBench(GARDEN_BENCHES[gardenBenchTuneSelected]);
      return;
    }
    const anchorX = player.x - camera.x;
    const anchorY = player.y - camera.y;
    if (uiPoint.x >= anchorX - 90 && uiPoint.x <= anchorX + 90
      && uiPoint.y >= anchorY - gardenBenchTuneDrawHeight - 16 && uiPoint.y <= anchorY + 18) {
      gardenBenchTunePositionDrag = {
        offsetX: uiPoint.x - anchorX,
        offsetY: uiPoint.y - anchorY,
      };
      return;
    }
  }
  if (state.screen === "archery") {
    if (event.button !== undefined && event.button !== 0) return;
    if (hit(uiPoint, { x: 1080, y: 20, w: 176, h: 44 })) leaveArchery(); else archeryView.down(uiPoint.x, uiPoint.y);
    return;
  }
  if (canStartArchery() && uiRects.some((r) => r.type === "archeryEntry" && hit(uiPoint, r))) { startArchery(); return; }
  if (state.screen === "flakyVolley") {
    if (hit(uiPoint, { x: 1080, y: 20, w: 176, h: 48 })) leaveFlakyVolley();
    else {
      flakyVolleyView.move(uiPoint.x, uiPoint.y);
      flakyVolleyView.click(uiPoint.x, uiPoint.y);
    }
    return;
  }
  if (canStartFlakyVolley() && uiRects.some((r) => r.type === "flakyVolleyEntry" && hit(uiPoint, r))) {
    startFlakyVolley(); return;
  }

  if (playerDeath.active) {
    if (playerDeath.menuVisible) {
      for (const uiRect of uiRects) {
        if (uiRect.type !== "playerDeath" || !hit(uiPoint, uiRect)) continue;
        playerDeath.menuIndex = uiRect.index;
        activatePlayerDeathMenuItem();
        break;
      }
    }
    return;
  }

  if (state.paused) {
    for (const uiRect of uiRects) {
      if (!hit(uiPoint, uiRect)) continue;

      if (state.pausePanel === "options") {
        if (uiRect.type === "back") {
          state.pausePanel = "menu";
        } else if (uiRect.type === "lang") {
          setLanguage(uiRect.lang);
        } else if (uiRect.type === "volume") {
          beginAudioSliderDrag(uiRect, uiPoint);
        }
        return;
      }

      if (uiRect.type === "pause") {
        state.pauseIndex = uiRect.index;
        activatePauseItem();
      }
      return;
    }
    return;
  }

  if (state.screen === "dice") {
    for (const uiRect of uiRects) {
      if (!hit(uiPoint, uiRect)) continue;
      if (uiRect.type === "dice") toggleDiceSelection(uiRect.index);
      else if (uiRect.type === "diceAction") activateDiceAction(uiRect.action);
      return;
    }
    return;
  }

  if (state.screen === "story") {
    advanceStory(true);
    return;
  }

  if (state.screen === "ending") {
    if (state.endingStage === "postCredits") {
      for (const uiRect of uiRects) {
        if (uiRect.type === "endingChoice" && hit(uiPoint, uiRect)) {
          state.endingChoiceIndex = uiRect.index;
          activateEndingChoice(uiRect.index);
          return;
        }
      }
    } else if ((event.button === undefined || event.button === 0)
      && (state.endingStage === "credits" || uiRects.some((item) => item.type === "endingContinue" && hit(uiPoint, item)))) {
      advanceEndingSequence();
    }
    return;
  }

  if (state.screen === "dialogue") {
    for (const uiRect of uiRects) {
      if (uiRect.type === "dialogueChoice" && hit(uiPoint, uiRect)) {
        chooseDialogue(uiRect.index);
        return;
      }
    }
    return;
  }

  if (state.screen === "home") {
  if (state.homeDialogueNode) {
    const node = homeDialogueNodes[state.homeDialogueNode];
    for (const uiRect of uiRects) {
      if (uiRect.type === "homeDialogueChoice" && hit(uiPoint, uiRect)) {
        chooseHomeDialogue(uiRect.index);
        return;
      }
    }
    if (node?.choices?.length === 1) chooseHomeDialogue(0);
  }
    return;
  }

  if (state.screen !== "game") {
    if (state.screen === "gallery" && state.galleryOpenIndex !== null) {
      const closeButton = uiRects.find((item) => item.type === "galleryClose");
      if (closeButton && hit(uiPoint, closeButton)) state.galleryOpenIndex = null;
      return;
    }

    for (const uiRect of uiRects) {
      if (!hit(uiPoint, uiRect)) continue;
      if (uiRect.type === "menu") {
        state.menuIndex = uiRect.index;
        activateMenu();
      } else if (uiRect.type === "galleryImage") {
        state.galleryOpenIndex = uiRect.index;
      } else if (uiRect.type === "gallerySprite") {
        state.galleryOpenIndex = -uiRect.index - 1;
      } else if (uiRect.type === "galleryClose") {
        state.galleryOpenIndex = null;
      } else if (uiRect.type === "achievementPage") {
        achievements.turnPage(uiRect.step);
      } else if (uiRect.type === "back") {
        returnToTitle();
      } else if (uiRect.type === "lang") {
        setLanguage(uiRect.lang);
      } else if (uiRect.type === "volume") {
        beginAudioSliderDrag(uiRect, uiPoint);
      }
      return;
    }
    return;
  }

  if (state.combatCinematic) {
    advanceCombatCinematic();
    return;
  }

  const target = pointerWorld(event);
  shootAt(target.x, target.y);
});

canvas.addEventListener("pointermove", (event) => {
  if (developerScene === "gardenBenchTune" && gardenBenchTunePositionDrag && event.buttons === 1) {
    const bounds = canvas.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * VIEW_W;
    const y = ((event.clientY - bounds.top) / bounds.height) * VIEW_H;
    const bench = GARDEN_BENCHES[gardenBenchTuneSelected];
    bench.sitX = Math.round(x + camera.x - gardenBenchTunePositionDrag.offsetX);
    bench.sitY = Math.round(y + camera.y - gardenBenchTunePositionDrag.offsetY);
    player.x = bench.sitX;
    player.y = bench.sitY;
    return;
  }
  if (developerScene === "gardenBenchTune" && gardenBenchTuneSliderDrag && event.buttons === 1) {
    const bounds = canvas.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * VIEW_W;
    const slider = uiRects.find((item) => item.type === "gardenBenchTuneSlider" && item.target === gardenBenchTuneSliderDrag);
    if (slider) setGardenBenchTuneSlider(slider.target, x, slider);
    return;
  }
  if (state.screen === "bathToys") {
    const r = canvas.getBoundingClientRect();
    bathToys.move((event.clientX-r.left)/r.width*VIEW_W);
    return;
  }
  if (state.screen === "archery") {
    const r = canvas.getBoundingClientRect();
    archeryView.move((event.clientX-r.left)/r.width*VIEW_W,(event.clientY-r.top)/r.height*VIEW_H); return;
  }
  if (state.screen === "flakyVolley") {
    const bounds = canvas.getBoundingClientRect();
    flakyVolleyView.move(
      (event.clientX - bounds.left) / bounds.width * VIEW_W,
      (event.clientY - bounds.top) / bounds.height * VIEW_H,
    );
    return;
  }
  if (playerDeath.active) return;
  if ((state.paused && state.pausePanel === "options") || state.screen === "options") {
    if (audioSliderDrag && event.buttons === 1) {
      const rect = canvas.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * VIEW_W;
      setAudioVolume(audioSliderDrag.channel, (x - audioSliderDrag.x) / audioSliderDrag.w);
    }
    return;
  }
  if (state.paused || state.screen !== "game") return;

  const target = pointerWorld(event);
  player.aimTargetX = target.x;
  player.aimTargetY = target.y;
  const dx = target.x - player.x;
  const dy = target.y - player.y;
  const length = Math.hypot(dx, dy) || 1;
  player.lastAimX = dx / length;
  player.lastAimY = dy / length;
});

window.addEventListener("pointerup", (event) => { audioSliderDrag = null; gardenBenchTuneSliderDrag = null; gardenBenchTunePositionDrag = null; if (state.screen === "archery" && (event.button === undefined || event.button === 0)) archeryView.release(); });
window.addEventListener("pointercancel", () => { audioSliderDrag = null; gardenBenchTuneSliderDrag = null; gardenBenchTunePositionDrag = null; });

window.addEventListener("blur", () => {
  if (state.screen === "bathToys") bathToys.pause();
  if (state.screen === "flakyVolley") { flakyVolleyView.game.state.paused = true; flakyVolleyView.clear(); }
});

window.addEventListener("blur", () => { if (state.screen === "archery") { archeryView.cancel(); archeryView.game.state.paused = true; } });

// Focus loss (Alt+Tab, window switch): keyup never arrives, so release held keys
// and pause combat so enemies do not keep attacking an unattended player.
function releaseControlsOnFocusLoss() {
  controls.left = false;
  controls.right = false;
  controls.up = false;
  controls.down = false;
  if (state.screen === "game" && !state.paused && !playerDeath.active) togglePause();
}
window.addEventListener("blur", releaseControlsOnFocusLoss);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    boneGallery.stop();
    stopHouseCreak();
    villageCicadas.pause();
    barracksDraft.pause();
    villageCrows.stop();
    villageCicadas.volume = 0;
  }
  if (document.hidden) releaseControlsOnFocusLoss();
  if (state.screen !== "ending" || state.endingStage !== "credits") return;
  if (document.hidden) creditsMusic.pause();
  else if (!creditsMusic.ended) playCreditsMusic();
});
window.addEventListener("pointercancel", () => { if (state.screen === "archery") archeryView.cancel(); });
