// サーバー情報 - 各ナレッジファイルを統合（2026-12-18 全面更新・2026-12-19 WIKI自動更新に対応）
//
// knowledge/ の中身は3種類あります。
//  ・手書き（毎回AIに送る）: basic / connection / economy / rules / faq
//  ・自動生成（AI回答Bot が生活鯖WIKI を1時間ごとに読んで作る）: wiki-*.js・minigames.js
//    → WIKI を直して push すれば、1時間以内に AI の知識も変わる（手作業は不要）
//    → minigames.js の前半（共通の遊び方）は ai-answer/minigames-common.md を直す
//  ・MattariMMO の詳しいデータ: mattarimmo-*.js（旧MMOサーバー時代の資料を E・/mmoshop・/mmoranking に直したもの）

const { BASIC_INFO } = require('./knowledge/basic');
const { CONNECTION_GUIDE } = require('./knowledge/connection');
const { ECONOMY_INFO } = require('./knowledge/economy');
const { MINIGAMES_INFO } = require('./knowledge/minigames');
const { RULES_INFO } = require('./knowledge/rules');
const { FAQ_INFO } = require('./knowledge/faq');

// WIKI から自動生成
const { SERVER_GUIDE } = require('./knowledge/wiki-server-guide');
const { SERVER_FAQ } = require('./knowledge/wiki-server-faq');
const { WIKI_GUIDE } = require('./knowledge/wiki-guide');
const { SURVIVAL_FEATURES } = require('./knowledge/wiki-survival');
const { MINIGAMES_CASINO } = require('./knowledge/wiki-casino');
const { MINIGAMES_TEAM } = require('./knowledge/wiki-minigames-team');
const { MINIGAMES_SOLOPVP } = require('./knowledge/wiki-minigames-pvp');
const { MINIGAMES_CHASE } = require('./knowledge/wiki-minigames-chase');
const { MINIGAMES_WEREWOLF } = require('./knowledge/wiki-minigames-werewolf');
const { MINIGAMES_COOP } = require('./knowledge/wiki-minigames-coop');
const { MINIGAMES_RACE } = require('./knowledge/wiki-minigames-race');
const { MINIGAMES_TABLE } = require('./knowledge/wiki-minigames-table');
const { MINIGAMES_PUZZLE } = require('./knowledge/wiki-minigames-puzzle');
const { OTHER_PLUGINS } = require('./knowledge/wiki-other');
const { MATTARIMMO_WIKI } = require('./knowledge/wiki-mmo');

// MattariMMO の詳しいデータ
const { MATTARIMMO_BASICS } = require('./knowledge/mattarimmo-basics');
const { MATTARIMMO_JOBS } = require('./knowledge/mattarimmo-jobs');
const { MATTARIMMO_SKILLS } = require('./knowledge/mattarimmo-skills');
const { MATTARIMMO_EQUIPMENT } = require('./knowledge/mattarimmo-equipment');
const { MATTARIMMO_ENEMIES } = require('./knowledge/mattarimmo-enemies');
const { MATTARIMMO_BOSS_EQUIPMENT } = require('./knowledge/mattarimmo-boss-equipment');
const { MATTARIMMO_GATHERING } = require('./knowledge/mattarimmo-gathering');
const { MATTARIMMO_MATERIALS } = require('./knowledge/mattarimmo-materials');
const { MATTARIMMO_QUESTS } = require('./knowledge/mattarimmo-quests');
const { MATTARIMMO_SOCIAL } = require('./knowledge/mattarimmo-social');
const { MATTARIMMO_COMMANDS } = require('./knowledge/mattarimmo-commands');
const { MATTARIMMO_FAQ } = require('./knowledge/mattarimmo-faq');
const { MATTARIMMO_DUNGEONS } = require('./knowledge/mattarimmo-dungeons');
const { MATTARIMMO_ACHIEVEMENTS } = require('./knowledge/mattarimmo-achievements');
const { MATTARIMMO_RECIPES } = require('./knowledge/mattarimmo-recipes');
const { MATTARIMMO_ARENA } = require('./knowledge/mattarimmo-arena');
const { MATTARIMMO_ATELIER } = require('./knowledge/mattarimmo-atelier');
const { MATTARIMMO_ELEMENTS_ENHANCE } = require('./knowledge/mattarimmo-elements-enhance');
const { MATTARIMMO_COMBAT } = require('./knowledge/mattarimmo-combat');
const { MATTARIMMO_SHOPS_DAILY } = require('./knowledge/mattarimmo-shops-daily');
const { MATTARIMMO_MISC } = require('./knowledge/mattarimmo-misc');
const { MATTARIMMO_JOB_SKILLS } = require('./knowledge/mattarimmo-job-skills');
const { MATTARIMMO_SKILLS_DETAIL } = require('./knowledge/mattarimmo-skills-detail');
const { MATTARIMMO_ITEMS_DETAIL } = require('./knowledge/mattarimmo-items-detail');
const { MATTARIMMO_FISH_COOK } = require('./knowledge/mattarimmo-fish-cook');

const SERVER_INFO = `
# MattariMinecraft 全体（2サーバー）・ミニゲームサーバー（生活鯖）の情報

※ このブロックは MattariMinecraft 全体（接続・Discord・ルール）と、ミニゲームサーバー（Java 25566／統合版 19133。お金はエメラルドE）とサバイバルサーバー（Java 25568／統合版 19135）の情報です。MattariMMO（ミニゲームサーバーの中のRPG）は別ブロック「MattariMMO情報」にあります。

${SERVER_GUIDE}

${BASIC_INFO}

${CONNECTION_GUIDE}

${ECONOMY_INFO}

${MINIGAMES_INFO}

${RULES_INFO}

${FAQ_INFO}

${SERVER_FAQ}

${WIKI_GUIDE}

${SURVIVAL_FEATURES}

${MINIGAMES_CASINO}

${MINIGAMES_TEAM}

${MINIGAMES_SOLOPVP}

${MINIGAMES_CHASE}

${MINIGAMES_WEREWOLF}

${MINIGAMES_COOP}

${MINIGAMES_RACE}

${MINIGAMES_TABLE}

${MINIGAMES_PUZZLE}

${OTHER_PLUGINS}
`;

const SOM5_INFO = `
# Sword of Magic 5 (SoM5)

- SoM5 は現在、長期メンテナンス中のため遊べません（サーバーは停止しています）
- 再開の告知はDiscordのアナウンスチャンネルで行います
  https://discord.com/channels/1244259009448382566/1381544111751827538
- SoM5 の遊び方・職業・ボスなどの詳しい質問には「現在メンテナンス中のため、再開時に改めてご案内します」と答えてください
`;

const MATTARIMMO_INFO = `
# MattariMMO の情報（ミニゲームサーバーの中のRPG）

※ MattariMMO はミニゲームサーバー（Java 25566／統合版 19133）の中にあります。メニューブックの「MattariMMO に移動」で行けます。以前のMMO専用サーバー（ポート25567）は終了しました。お金はエメラルド（E）で、ミニゲーム・カジノと共通です。
※ 「MattariMMO WIKI」の区画が最新の説明です。細かい数値の区画（mattarimmo）と食い違うときは WIKI の区画を優先してください。

${MATTARIMMO_WIKI}

${MATTARIMMO_BASICS}

${MATTARIMMO_JOBS}

${MATTARIMMO_SKILLS}

${MATTARIMMO_EQUIPMENT}

${MATTARIMMO_ENEMIES}

${MATTARIMMO_BOSS_EQUIPMENT}

${MATTARIMMO_GATHERING}

${MATTARIMMO_MATERIALS}

${MATTARIMMO_QUESTS}

${MATTARIMMO_SOCIAL}

${MATTARIMMO_COMMANDS}

${MATTARIMMO_FAQ}

${MATTARIMMO_DUNGEONS}

${MATTARIMMO_ACHIEVEMENTS}

${MATTARIMMO_RECIPES}

${MATTARIMMO_ARENA}

${MATTARIMMO_ATELIER}

${MATTARIMMO_ELEMENTS_ENHANCE}

${MATTARIMMO_COMBAT}

${MATTARIMMO_SHOPS_DAILY}

${MATTARIMMO_MISC}

${MATTARIMMO_JOB_SKILLS}

${MATTARIMMO_SKILLS_DETAIL}

${MATTARIMMO_ITEMS_DETAIL}

${MATTARIMMO_FISH_COOK}
`;

module.exports = {
  SERVER_INFO,
  SOM5_INFO,
  MATTARIMMO_INFO
};
