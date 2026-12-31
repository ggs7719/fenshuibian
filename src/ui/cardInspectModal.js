import { renderCardArtHtml } from './cardArt.js';

const SKILL_GLOSSARY = [
  { key: '順流', desc: '所在水道水位 ≥ 2（暢流／洪流）且未受污染時，觸發或持續獲得此效果。' },
  { key: '逆流', desc: '所在水道水位 ＝ 0（乾涸）時，觸發或持續獲得此效果。' },
  { key: '戰吼', desc: '將此單位／建築召喚進戰場時，立即觸發一次該效果。' },
  { key: '淨化', desc: '解除指定水道的「污染」狀態，恢復正常水位效果並停止扣血。' },
  { key: '蓄水', desc: '此單位死亡時，立即為我方返還指定數量的水量（可於本回合繼續使用）。' },
  { key: '沖刷', desc: '當此單位被移動到相鄰水道時，觸發額外效果。' },
  { key: '遠程', desc: '攻擊不受水道限制，可攻擊任意水道的敵方前排（空渠則打敵方水閘）。' },
  { key: '保留', desc: '回合結束時不會被自動棄掉，會留在手中直到下回合。' },
  { key: '速攻', desc: '召喚進場的當回合即可立即攻擊，無須等到下回合。' },
  { key: '建築卡', desc: '佔據我方 1 個站位格，不能主動攻擊但可被敵人攻擊，並適用該水道的水位效果。' },
  { key: '乾涸', desc: '水道水位為 0 時的狀態，無水流增益；Boss「決堤衝鋒」會依乾涸水道數造成傷害。' },
  { key: '洪流', desc: '水位達到上限 3 級，回合結束時對同水道敵方前排造成 2 點傷害（空渠改打水閘 1 點）。' },
  { key: '不衰減', desc: '此單位在場期間，所在水道於回合結束時不會自動水位 -1。' },
  { key: '污染', desc: '使該水道的水位效果全部失效，且回合結束時我方在該水道的單位各受 1 點傷害。' },
  { key: '截流', desc: '海盜專屬機制：主動降低水道水位以換取水量、抽牌、傷害或搶水令減費。' },
  { key: '隨機', desc: '效果目標或水道將由系統隨機選取。' }
];

const FACTION_NAMES = {
  purifier: '淨水師',
  neutral: '中立（臨汴市井）',
  merchant: '商會',
  pirate: '海盜'
};

const RARITY_NAMES = {
  starter: '起始',
  common: '普通',
  rare: '稀有',
  epic: '史詩'
};

const CARD_LORE = {
  canal_apprentice: {
    short: '臨汴水學堂的年輕學徒，熟習三渠潮汐與引水步法。',
    full: '臨汴水學堂的年輕學徒，自幼隨師父巡視北中南三渠。只要渠水充盈暢流，他便能借水勢揮出更凌厲的招式，是淨水師最可靠的基礎戰力。'
  },
  purifier_acolyte: {
    short: '專司濾沙除濁的淨水侍從，能迅速驅散水道穢氣。',
    full: '身穿青布道袍的淨水侍從，隨身攜帶明礬與竹篩。每當水賊或商會向渠中傾倒濁泥，他總在第一時間踏入渠岸，重還一渠清冽。'
  },
  divert_chant: {
    short: '流傳百年的《分水歌訣》，念誦即可順勢開閘引水。',
    full: '臨汴初代治水師所留下的口訣：「上承天雨，下分三汴。」念誦歌訣並撥動水閘，不僅能迅速抬升指定水道水位，還能重整後續調度。'
  },
  clear_spring: {
    short: '取自汴山深井的清泉甘露，能撫平傷勢與乾渴。',
    full: '藏於山巖石縫的百年甘泉，水質澄澈甘甜。在漫長的護水征途中，一瓢清泉往往能讓瀕危的守渠人重新站起，繼續守住堤防。'
  },
  water_curtain: {
    short: '以急流織就的護身水幕，為同渠同伴擋下利刃。',
    full: '藉分水閘門激起的水霧與水牆，如柔韌的水晶簾幕護住整條水道的守軍，使敵人的刀箭難傷其根本。'
  },
  canal_child: {
    short: '熟知每條暗溝與小閘的臨汴孩童，總能率先引來活水。',
    full: '在臨汴河畔長大的機靈少年，赤足奔走於石堤之間。哪裡缺水，他便能從暗藏的支流撬開小木閘，替整條水道帶來生機。'
  },
  levee_mason: {
    short: '以糯米灰漿築堤的老石匠，守住水位不致流失。',
    full: '一生與青石、木樁為伴的築堤匠人。他所修補的石堤滴水不漏，只要他鎮守於水道之上，渠水便不會在夜裡悄然退去。'
  },
  reservoir_turtle: {
    short: '棲息於深潭的靈龜，甲殼能蓄存大量清泉。',
    full: '傳說中背負古城水脈的巨龜，性情沉穩耐打。即便倒下，其背甲中積蓄的清流也會化作甘泉回饋給治水師。'
  },
  curtain_guard: {
    short: '身披水紋藤甲的護閘衛士，在暢流中幾近不動如山。',
    full: '受過水幕術式鍛鍊的精銳衛兵。當渠水奔騰暢流時，水氣會自動凝結於他的盾牌之上，大幅減輕敵軍的斬擊。'
  },
  counterflow_angler: {
    short: '越是乾涸荒蕪的河床，這位孤僻釣叟的釣鉤越發致命。',
    full: '傳聞曾在枯水期獨守斷流十載的老漁翁。他不喜順境，反而專精在無水乾涸的渠道中伏擊敵軍，一竿揮出有如鐵鞭。'
  },
  flowing_swordsman: {
    short: '踏浪而行的劍客，借暢流之勢出劍如電、先發制人。',
    full: '臨汴江湖中最負盛名的游俠，常沿著水勢最急的河面踏波疾行。只要水道達到暢流，他一落地便能立即揮劍突襲。'
  },
  purifying_rain: {
    short: '天降靈雨洗刷三渠濁氣，令全城水道煥然一新。',
    full: '淨水師高階祈雨秘術。細密而帶著微光的青雨灑落北中南三渠，瞬間沖刷一切淤泥與污染，並替各渠補回生機。'
  },
  torrent_impact: {
    short: '將整條水道的水勢化作重錘，水位越高威力越驚人。',
    full: '借千鈞水壓直擊敵陣前排的霸道法術。若該水道正值洪流翻湧，這記激流衝擊足以將重甲敵將連人帶盾轟碎。'
  },
  heart_of_drought: {
    short: '封印旱災餘燼的古老祭壇，與水脈抗衡並反哺戰力。',
    full: '自大旱年代遺留的玄石核心，在無水之地反而散發詭異共鳴。勇於承擔逆流風險的治水師，會借它的力量在乾渠中逆轉戰局。'
  },
  waterwheel: {
    short: '日夜不息轉動的木製龍骨水車，源源不斷抬升水位。',
    full: '臨汴工匠集大成的水利機關。巨大木輪隨水波緩緩轉動，每回合自動將底層河水汲入所屬水道，奠定長期水勢優勢。'
  },
  flood_priest: {
    short: '執掌分水古禮的祭司，能引動三條大渠的澎湃潮汐。',
    full: '歷代守護分水汴主閘的大祭司。他手中銅杖一揮，不僅能同時為兩條水道注滿活水，還能喚來額外手牌延續攻勢。'
  },
  divert_decree: {
    short: '臨汴府頒發的銅符分水令，一令之下三渠齊漲。',
    full: '代表城主最高水權的青銅兵符與竹簡。一旦出示此令，全城閘門同時開啟，北中南三條水道齊聲上漲。'
  },
  nourish_earth: {
    short: '水足則萬物生，讓整條水道的守軍重煥活力。',
    full: '治水不僅為戰，更為潤澤一方水土。當清流漫過田畝，前線將士的傷勢亦隨之癒合，士氣大振。'
  },
  master_purifier: {
    short: '淨水師宗師，立於渠畔即可震懾一切污濁。',
    full: '沈清的授業恩師之一，畢生鑽研「清濁分離」之法。只要他在場，全城水道再也不受宵小污染，且每次淨化都能強化自身。'
  },
  levee_colossus: {
    short: '以千年護堤巨石與神木雕成的護城機關巨像。',
    full: '臨汴建城之初以整塊青岡岩打造的水閘巨靈。它靜立於前排如同不可逾越的城牆，水位越高其體魄愈發堅固。'
  },
  all_canals_one: {
    short: '分水汴終極奧義，萬流歸宗、全軍共鳴的壯闊奇景。',
    full: '傳說唯有真正理解「分而治之、合而為一」的渠主方能施展。三渠水勢瞬間匯聚，全軍獲得神力加持並重整旗鼓。'
  },
  old_master_shen_yuan: {
    short: '沈清之師「老渠主」，只要他在，水勢便永不枯竭。',
    full: '曾獨力守住臨汴水閘三十年的傳奇人物。雖已年邁，但只要他親自坐鎮戰場，便能穩住三渠根基並讓治水師如臂使指。'
  },
  water_carrier: {
    short: '每日挑水走街串巷的市井壯漢，踏實可靠。',
    full: '在臨汴城中，無論達官貴人或前線守軍，都離不開挑水夫一肩擔起的兩桶清泉，是平民中最堅韌的後盾。'
  },
  blacksmith_apprentice: {
    short: '專為水閘打造鐵鍊與絞盤的年輕鐵匠學徒。',
    full: '日日守在炭爐邊揮錘打鐵的少年，雖非正規軍旅，但一手鐵錘功夫在關鍵時刻也能替守軍敲出破口。'
  },
  traveling_doctor: {
    short: '背負藥箱雲遊四方的郎中，專治水土不服與刀傷。',
    full: '見多了旱澇之苦的仁醫，每逢戰事便主動隨隊出征。只要踏上戰場，他便會立即替疲憊的主帥包紮止血。'
  },
  night_watchman: {
    short: '深夜提燈打更的巡堤人，總能搶先察覺敵情。',
    full: '「天乾物燥，小心水賊！」每當夜幕低垂，他手執銅鑼與紙燈籠沿堤巡視，一有風吹草動便立刻回報並抽牌警示。'
  },
  fisherman: {
    short: '駕著扁舟與魚鷹穿梭急流的熟手漁夫。',
    full: '平時以打魚為生，戰時則將魚叉化作長矛。只要河水暢流起來，他便能趁著波濤替水師撈來更多補給與手牌。'
  },
  escort_guard: {
    short: '押運水票與糧草的江湖鏢師，大刀一橫威風凜凜。',
    full: '受雇護衛商旅與水車的資深武師。雖不精通水法，但憑藉一身紮實的硬功夫與大刀，總能劈開敵方前排。'
  },
  mechanism_artisan: {
    short: '戴著銅鏡的巧手機關匠，擅長修繕與改造各種水閘。',
    full: '對木齒輪與青銅絞盤瞭若指掌的奇才。他能一邊在場上協助築防，一邊替我方建築加固耐久度。'
  },
  tavern_keeper: {
    short: '臨汴河畔最熱鬧酒館的掌櫃，消息靈通且慷慨好客。',
    full: '三教九流都愛來他店裡喝上一碗。他出手闊綽，每次登場都自帶水票與補給，讓戰局運轉更加寬裕。'
  },
  storyteller: {
    short: '醒木一拍說盡三渠興衰的茶館說書人。',
    full: '看似文弱，實則以故事鼓舞人心。他口中「大禹治水」與「臨汴分汴」的傳奇，總能讓將士在手牌中保留關鍵底牌。'
  },
  old_apothecary: {
    short: '守著藥臼研製水毒解藥的老藥師。',
    full: '長年與河畔草藥為伍的醫者。在戰場上每過一回合，他都能熬出溫熱藥湯，穩穩替前排同伴與英雄回復元氣。'
  },
  linbian_militia: {
    short: '為保衛家園自發集結的臨汴百姓義勇軍。',
    full: '當羅三刀逼近城門，臨汴青壯紛紛拿起長槍走上堤防。單打獨鬥或許平凡，但只要同伴越多，他們的氣勢便越強盛！'
  },
  pump_guardian: {
    short: '鎮守高塔水泵的工程守衛，能將死水化為奔流。',
    full: '負責操作城防巨型提水塔的精銳工兵。一旦就位，他所守護的渠道便能立即獲得豐沛水勢支援。'
  }
};

const TYPE_TACTICAL_TIPS = {
  unit: '調度兵法：單位進場當回合處於整備（速攻除外），若所在水道達「暢流（水位 ≥ 2）」可減 1 費並獲得攻擊 +1！',
  building: '築堤兵法：建築進駐站位後可替我方承傷並維持水道增益，適合置於前排保護後排主力或防止水位衰減。',
  spell: '行水兵法：法術可即時改變水位、治療或打擊敵陣；善用「免費分水」配合法術，能在一回合內打出洪流爆發！'
};

const INSPECT_DECOR_HTML = `
  <div class="inspect-bg-decor" aria-hidden="true">
    <svg viewBox="0 0 800 220" preserveAspectRatio="none">
      <path d="M0,190 Q120,120 260,165 T540,145 T800,175 L800,220 L0,220 Z" fill="rgba(44,39,33,0.06)"/>
      <path d="M0,205 Q180,150 360,188 T700,165 L800,195 L800,220 L0,220 Z" fill="rgba(43,110,125,0.08)"/>
    </svg>
  </div>
`;

export function showCardInspectModal(parentEl, cardDef, upgraded = false) {
  if (!cardDef) return;
  const existing = parentEl.querySelector('.inspect-overlay');
  if (existing) existing.remove();

  const cost = upgraded && cardDef.upgrade?.cost !== undefined ? cardDef.upgrade.cost : cardDef.cost;
  const atk = upgraded && cardDef.upgrade?.atk !== undefined ? cardDef.upgrade.atk : cardDef.atk;
  const hp = upgraded && cardDef.upgrade?.hp !== undefined ? cardDef.upgrade.hp : cardDef.hp;
  let effectText = cardDef.text || '';
  if (upgraded && cardDef.upgrade) {
    if (cardDef.upgrade.text) {
      effectText = cardDef.upgrade.text;
    } else {
      const baseVal = cardDef.effects?.[0]?.value;
      if (cardDef.upgrade.value !== undefined && baseVal !== undefined) {
        effectText = effectText.replace(String(baseVal), String(cardDef.upgrade.value));
      }
      const baseNum = cardDef.effects?.[0]?.base;
      if (cardDef.upgrade.base !== undefined && baseNum !== undefined) {
        effectText = effectText.replace(String(baseNum), String(cardDef.upgrade.base));
      }
    }
  }

  // Collect all relevant skill/keyword explanations
  const matchedSkills = SKILL_GLOSSARY.filter(
    (item) =>
      (cardDef.keywords || []).includes(item.key) ||
      (cardDef.text || '').includes(item.key)
  );
  const loreEntry = CARD_LORE[cardDef.id];
  const loreText = loreEntry
    ? matchedSkills.length <= 1
      ? loreEntry.full
      : loreEntry.short
    : cardDef.faction === 'pirate'
      ? '（背景故事待補）'
      : `${FACTION_NAMES[cardDef.faction] || '臨汴'}所屬的重要卡牌，善加調度可左右三渠戰局。`;

  const overlay = document.createElement('div');
  overlay.className = 'overlay inspect-overlay';
  overlay.innerHTML = `
    <div class="modal inspect-modal">
      ${INSPECT_DECOR_HTML}
      <div class="inspect-left">
        <div class="inspect-art-wrap rarity-${cardDef.rarity}">
          ${renderCardArtHtml(cardDef)}
          <span class="inspect-seal-stamp">典藏</span>
        </div>
        <div class="inspect-meta">
          <span>勢力：${FACTION_NAMES[cardDef.faction] || cardDef.faction}</span>
          <span>稀有度：${RARITY_NAMES[cardDef.rarity] || cardDef.rarity}</span>
        </div>
        <div class="inspect-lore-note">
          <strong>水利小箋</strong>
          <p>${TYPE_TACTICAL_TIPS[cardDef.type] || TYPE_TACTICAL_TIPS.spell}</p>
        </div>
      </div>

      <div class="inspect-right">
        <div class="inspect-title-row">
          <h3>${cardDef.name}${upgraded ? '＋' : ''}</h3>
          <span class="inspect-cost">${cost} 水</span>
        </div>
        <div class="inspect-type-stats">
          ${
            cardDef.type === 'unit'
              ? `單位卡｜攻擊 ${atk} ／ 生命 ${hp}`
              : cardDef.type === 'building'
                ? `建築卡｜攻擊 ${atk ?? 0} ／ 生命 ${hp}`
                : '法術卡'
          }
        </div>
        <div class="inspect-effect-box">${effectText}</div>

        <div class="inspect-lore-story">
          <h4>人物／背景典故</h4>
          <p>${loreText}</p>
        </div>

        <div class="inspect-skills">
          <h4>技能與關鍵字詳解</h4>
          ${
            matchedSkills.length === 0
              ? `<div class="inspect-skill-item"><strong>【基礎調度】</strong>此卡牌無複雜關鍵字，出牌即可直接生效；搭配水道「暢流／洪流」能發揮更高價值。</div>`
              : matchedSkills
                  .map(
                    (s) => `
                <div class="inspect-skill-item">
                  <strong>【${s.key}】</strong>${s.desc}
                </div>
              `
                  )
                  .join('')
          }
        </div>

        <div class="inspect-footer-row">
          <span class="inspect-wave-ornament">〰 臨汴水經 〰</span>
          ${
            cardDef.upgrade
              ? `<button class="btn" id="btn-inspect-toggle-upgrade">${upgraded ? '查看基礎版' : '查看強化版（＋）'}</button>`
              : ''
          }
          <button class="btn primary" id="btn-close-inspect">關閉（或點擊空白處）</button>
        </div>
      </div>
    </div>
  `;

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || e.target.id === 'btn-close-inspect') {
      overlay.remove();
    } else if (e.target.id === 'btn-inspect-toggle-upgrade') {
      overlay.remove();
      showCardInspectModal(parentEl, cardDef, !upgraded);
    }
  });

  parentEl.appendChild(overlay);
}

export function showEnemyInspectModal(parentEl, enemyDef) {
  if (!enemyDef) return;
  const existing = parentEl.querySelector('.inspect-overlay');
  if (existing) existing.remove();

  const INTENT_CYCLE_DESC = {
    attack: '攻擊：對同水道我方前排（空渠則打英雄）造成等同攻擊力的傷害。',
    steal_water: '截水：使當前水位最高的水道水位 -1。',
    pollute: '污染：使一條未受污染的水道陷入污染（水位效果失效，回合結束我方單位扣 1 血）。',
    summon_mercenary: '召喚傭兵：於水道空位召喚 1 名商會傭兵（10血/3攻）。',
    summon_rusher: '召喚快手：於水道空位召喚 1 名衝渠快手（5血/3攻）。',
    raise_price: '漲價：使下回合玩家所有手牌費用 +1。',
    switch_lane_attack: '換渠突襲：移動至另一條水道並發動攻擊。',
    attack_and_heal_core: '攻擊並回復：造成傷害同時回復敵方水閘 2 點生命。',
    guard: '守衛：不主動攻擊，所在水道敵方單位受到的傷害 -1。',
    three_blade_split: '三刀分流：對三條水道我方前排各造成 2 傷（空渠打英雄 1 傷；狂暴時各 +1）。',
    sever_river: '截江：將水位最高的水道歸零，羅三刀回復等同被截水位的生命。',
    summon_lackeys: '召嘍囉：於隨機兩條水道各召喚 1 名偷水賊。',
    breach_charge: '決堤衝鋒：對英雄造成「乾涸水道數 × 2」點傷害（狂暴時有傷 +1）。'
  };

  const artId = enemyDef.id === 'luo_sandao' ? '../boss_luosandao' : enemyDef.id;
  const overlay = document.createElement('div');
  overlay.className = 'overlay inspect-overlay';
  overlay.innerHTML = `
    <div class="modal inspect-modal">
      ${INSPECT_DECOR_HTML}
      <div class="inspect-left">
        <div class="inspect-art-wrap rarity-rare" style="border-color:#a8322d;">
          ${renderCardArtHtml({ id: artId, name: enemyDef.name, faction: enemyDef.faction })}
          <span class="inspect-seal-stamp enemy-seal">敵情</span>
        </div>
        <div class="inspect-meta">
          <span>勢力：${FACTION_NAMES[enemyDef.faction] || enemyDef.faction}</span>
          <span>類型：敵方單位</span>
        </div>
        <div class="inspect-lore-note enemy-lore">
          <strong>應對要訣</strong>
          <p>留意敵人頭上的紅色意圖標籤！若敵人所在水道乾涸（水位 0），其攻擊力會額外 +1。</p>
        </div>
      </div>

      <div class="inspect-right">
        <div class="inspect-title-row">
          <h3>${enemyDef.name}</h3>
          <span class="inspect-cost" style="background:#a8322d;">敵方</span>
        </div>
        <div class="inspect-type-stats">基礎攻擊 ${enemyDef.atk} ／ 基礎生命 ${enemyDef.hp}</div>
        <div class="inspect-effect-box">${enemyDef.text}</div>

        <div class="inspect-skills">
          <h4>意圖循環與行動詳解</h4>
          ${(enemyDef.intentCycle || [])
            .map(
              (key, i) => `
            <div class="inspect-skill-item" style="border-left-color:#a8322d;">
              <strong>第 ${i + 1} 動：</strong>${INTENT_CYCLE_DESC[key] || key}
            </div>
          `
            )
            .join('')}
        </div>

        <div class="inspect-footer-row">
          <span class="inspect-wave-ornament">〰 敵陣軍報 〰</span>
          <button class="btn primary" id="btn-close-inspect">關閉（或點擊空白處）</button>
        </div>
      </div>
    </div>
  `;

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || e.target.id === 'btn-close-inspect') {
      overlay.remove();
    } else if (e.target.id === 'btn-inspect-toggle-upgrade') {
      overlay.remove();
      showCardInspectModal(parentEl, cardDef, !upgraded);
    }
  });

  parentEl.appendChild(overlay);
}

export function initCardInspector(stageEl, cardCatalog, enemyCatalog = []) {
  const cardMap = new Map(cardCatalog.map((c) => [c.id, c]));
  const enemyMap = new Map(enemyCatalog.map((e) => [e.id, e]));

  function inspectTarget(target) {
    if (!target) return false;
    const enemyEl = target.closest('[data-enemy-id]');
    if (enemyEl) {
      const enemyDef = enemyMap.get(enemyEl.dataset.enemyId);
      if (enemyDef) {
        showEnemyInspectModal(stageEl, enemyDef);
        return true;
      }
    }
    const cardEl = target.closest('[data-card-id]');
    if (cardEl) {
      const def = cardMap.get(cardEl.dataset.cardId);
      if (def) {
        showCardInspectModal(stageEl, def, cardEl.dataset.cardUpgraded === '1');
        return true;
      }
    }
    return false;
  }

  stageEl.addEventListener('contextmenu', (e) => {
    if (inspectTarget(e.target)) {
      e.preventDefault();
    }
  });

  // Tap inspect button (ⓘ) or tap non-interactive card items (codex / pile modal)
  stageEl.addEventListener('click', (e) => {
    const inspectBtn = e.target.closest('[data-inspect-btn]');
    if (inspectBtn) {
      e.stopPropagation();
      e.preventDefault();
      inspectTarget(inspectBtn);
      return;
    }
    const passiveCard = e.target.closest('.codex-card[data-card-id], .pile-card-item[data-card-id]');
    if (passiveCard) {
      inspectTarget(passiveCard);
    }
  });

  // Long-press on mobile/tablet touch screens to open full-screen details
  let pressTimer = null;
  let longPressTriggered = false;
  stageEl.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      const target = e.target.closest('[data-card-id], [data-enemy-id]');
      if (!target) return;
      longPressTriggered = false;
      pressTimer = setTimeout(() => {
        longPressTriggered = inspectTarget(target);
      }, 420);
    },
    { passive: true }
  );
  const cancelLongPress = () => {
    if (pressTimer) {
      clearTimeout(pressTimer);
      pressTimer = null;
    }
  };
  stageEl.addEventListener('touchmove', cancelLongPress, { passive: true });
  stageEl.addEventListener('touchcancel', cancelLongPress, { passive: true });
  stageEl.addEventListener('touchend', (e) => {
    cancelLongPress();
    if (longPressTriggered) {
      e.preventDefault();
      longPressTriggered = false;
    }
  });
}
