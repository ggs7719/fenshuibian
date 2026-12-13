(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();const pn=["canal_apprentice","canal_apprentice","canal_apprentice","canal_apprentice","purifier_acolyte","purifier_acolyte","divert_chant","divert_chant","clear_spring","water_curtain"],fn=JSON.parse('[{"id":"canal_apprentice","name":"守渠學徒","faction":"purifier","rarity":"starter","cost":1,"type":"unit","atk":2,"hp":2,"keywords":["順流"],"effects":[{"trigger":"flowing","type":"buff_atk","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":3},"art":"assets/cards/canal_apprentice.webp","text":"順流：攻擊 +1"},{"id":"purifier_acolyte","name":"淨水侍從","faction":"purifier","rarity":"starter","cost":2,"type":"unit","atk":2,"hp":3,"keywords":["戰吼","淨化"],"effects":[{"trigger":"battlecry","type":"cleanse","target":"self_lane"}],"unlock_batch":null,"upgrade":{"atk":3,"hp":4},"art":"assets/cards/purifier_acolyte.webp","text":"戰吼：淨化所在水道"},{"id":"divert_chant","name":"引水訣","faction":"purifier","rarity":"starter","cost":1,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"water_level","target":"selected_lane","value":1},{"trigger":"cast","type":"draw","target":"self","value":1}],"unlock_batch":null,"upgrade":{"cost":0},"art":"assets/cards/divert_chant.webp","text":"指定水道水位 +1，抽 1 張牌"},{"id":"clear_spring","name":"清泉術","faction":"purifier","rarity":"starter","cost":2,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"heal","target":"hero_or_friendly_unit","value":3}],"unlock_batch":null,"upgrade":{"cost":1,"value":4},"art":"assets/cards/clear_spring.webp","text":"回復英雄 3 點生命，或一個我方單位 3 點"},{"id":"water_curtain","name":"水幕","faction":"purifier","rarity":"starter","cost":1,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"buff_hp","target":"selected_lane_friendly_units","value":2}],"unlock_batch":null,"upgrade":{"value":3},"art":"assets/cards/water_curtain.webp","text":"指定水道我方單位生命 +2（本場戰鬥）"},{"id":"canal_child","name":"引渠童","faction":"purifier","rarity":"common","cost":1,"type":"unit","atk":1,"hp":2,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"water_level","target":"self_lane","value":1}],"unlock_batch":null,"upgrade":{"atk":2,"hp":3},"art":"assets/cards/canal_child.webp","text":"戰吼：所在水道水位 +1"},{"id":"levee_mason","name":"築堤匠","faction":"purifier","rarity":"common","cost":2,"type":"unit","atk":1,"hp":4,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"water_level","target":"self_lane","value":1},{"trigger":"aura","type":"prevent_decay","target":"self_lane"}],"unlock_batch":null,"upgrade":{"atk":2,"hp":5},"art":"assets/cards/levee_mason.webp","text":"戰吼：所在水道水位 +1；所在水道水位不衰減"},{"id":"reservoir_turtle","name":"蓄水龜","faction":"purifier","rarity":"common","cost":2,"type":"unit","atk":0,"hp":5,"keywords":["蓄水"],"effects":[{"trigger":"deathrattle","type":"gain_water","value":2}],"unlock_batch":null,"upgrade":{"atk":1,"hp":6},"art":"assets/cards/reservoir_turtle.webp","text":"蓄水：死亡時獲得 2 點水量"},{"id":"curtain_guard","name":"水幕衛士","faction":"purifier","rarity":"common","cost":2,"type":"unit","atk":2,"hp":4,"keywords":["順流"],"effects":[{"trigger":"flowing","type":"damage_reduction","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":5},"art":"assets/cards/curtain_guard.webp","text":"順流：受到的傷害 -1"},{"id":"counterflow_angler","name":"逆流漁翁","faction":"purifier","rarity":"common","cost":2,"type":"unit","atk":2,"hp":3,"keywords":["戰吼","逆流"],"effects":[{"trigger":"battlecry","type":"draw_if_dry","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":4},"art":"assets/cards/counterflow_angler.webp","text":"戰吼：若所在水道乾涸，抽 1 張牌"},{"id":"flowing_swordsman","name":"順流劍客","faction":"purifier","rarity":"common","cost":3,"type":"unit","atk":3,"hp":3,"keywords":["順流"],"effects":[{"trigger":"flowing","type":"grant_haste"}],"unlock_batch":null,"upgrade":{"atk":4,"hp":4},"art":"assets/cards/flowing_swordsman.webp","text":"順流：速攻"},{"id":"purifying_rain","name":"淨化之雨","faction":"purifier","rarity":"common","cost":2,"type":"spell","atk":null,"hp":null,"keywords":["淨化"],"effects":[{"trigger":"cast","type":"cleanse_all"},{"trigger":"cast","type":"heal_all_friendly_units","value":1}],"unlock_batch":null,"upgrade":{"cost":1,"value":2},"art":"assets/cards/purifying_rain.webp","text":"淨化所有水道，我方單位各回復 1"},{"id":"torrent_impact","name":"激流衝擊","faction":"purifier","rarity":"common","cost":2,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"damage_by_water_level","target":"enemy_unit","base":2}],"unlock_batch":null,"upgrade":{"base":3},"art":"assets/cards/torrent_impact.webp","text":"對一個敵方單位造成「其所在水道水位 +2」點傷害"},{"id":"heart_of_drought","name":"乾涸之心","faction":"purifier","rarity":"rare","cost":1,"type":"spell","atk":null,"hp":null,"keywords":["逆流"],"effects":[{"trigger":"cast","type":"set_water_level","target":"selected_lane","value":0},{"trigger":"cast","type":"draw","target":"self","value":2}],"unlock_batch":null,"upgrade":{"cost":0},"art":"assets/cards/heart_of_drought.webp","text":"指定水道水位降為 0，抽 2 張牌"},{"id":"waterwheel","name":"水車","faction":"purifier","rarity":"rare","cost":2,"type":"building","atk":0,"hp":4,"keywords":["建築卡"],"effects":[{"trigger":"turn_start","type":"water_level","target":"self_lane","value":1}],"unlock_batch":null,"upgrade":{"hp":6},"art":"assets/cards/waterwheel.webp","text":"建築：每回合開始，所在水道水位 +1"},{"id":"counterflow_boat","name":"逆流孤舟","faction":"purifier","rarity":"rare","cost":3,"type":"unit","atk":4,"hp":3,"keywords":["逆流"],"effects":[{"trigger":"dry","type":"buff_atk","value":2}],"unlock_batch":null,"upgrade":{"atk":5,"hp":4},"art":"assets/cards/counterflow_boat.webp","text":"逆流：攻擊 +2"},{"id":"flood_priest","name":"洪流祭司","faction":"purifier","rarity":"rare","cost":4,"type":"unit","atk":3,"hp":5,"keywords":[],"effects":[{"trigger":"on_flood_reached","type":"damage_lane_front","value":3}],"unlock_batch":null,"upgrade":{"atk":4,"hp":6},"art":"assets/cards/flood_priest.webp","text":"所在水道水位變為 3 時，對敵方前排造成 3 點傷害"},{"id":"divert_decree","name":"分水令","faction":"purifier","rarity":"rare","cost":0,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"free_divert","value":2}],"unlock_batch":"U1","upgrade":{"value":3},"art":"assets/cards/divert_decree.webp","text":"本回合分水不花水量（限 2 次）"},{"id":"nourish_earth","name":"潤澤大地","faction":"purifier","rarity":"rare","cost":3,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"water_level_two_lanes","value":1},{"trigger":"cast","type":"draw","target":"self","value":1}],"unlock_batch":"U1","upgrade":{"cost":2},"art":"assets/cards/nourish_earth.webp","text":"指定兩條水道水位各 +1，抽 1 張牌"},{"id":"master_purifier","name":"清渠大師","faction":"purifier","rarity":"epic","cost":4,"type":"unit","atk":3,"hp":6,"keywords":["淨化"],"effects":[{"trigger":"on_cleanse","type":"draw_and_water","draw":1,"water":1}],"unlock_batch":"U2","upgrade":{"atk":4,"hp":7},"art":"assets/cards/master_purifier.webp","text":"你淨化一條水道時，抽 1 張牌並獲得 1 點水量"},{"id":"levee_colossus","name":"堤防巨像","faction":"purifier","rarity":"rare","cost":4,"type":"unit","atk":2,"hp":8,"keywords":["順流"],"effects":[{"trigger":"aura","type":"prevent_decay","target":"self_lane"},{"trigger":"flowing","type":"buff_atk","value":2}],"unlock_batch":"U2","upgrade":{"atk":3,"hp":9},"art":"assets/cards/levee_colossus.webp","text":"所在水道水位不衰減；順流：攻擊 +2"},{"id":"all_canals_one","name":"萬渠歸一","faction":"purifier","rarity":"epic","cost":5,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"water_level_all","value":1},{"trigger":"cast","type":"temp_atk_all_friendly","value":1}],"unlock_batch":"U3","upgrade":{"cost":4},"art":"assets/cards/all_canals_one.webp","text":"三條水道水位各 +1，我方單位本回合攻擊 +1"},{"id":"old_master_shen_yuan","name":"老渠主・沈淵","faction":"purifier","rarity":"epic","cost":5,"type":"unit","atk":4,"hp":7,"keywords":["戰吼","淨化","順流"],"effects":[{"trigger":"battlecry","type":"cleanse_all"},{"trigger":"flowing","type":"immune_pollution"}],"unlock_batch":"U3","upgrade":{"atk":5,"hp":8},"art":"assets/cards/old_master_shen_yuan.webp","text":"戰吼：淨化所有水道；順流：免疫污染"},{"id":"water_carrier","name":"挑水夫","faction":"neutral","rarity":"common","cost":1,"type":"unit","atk":1,"hp":3,"keywords":["蓄水"],"effects":[{"trigger":"deathrattle","type":"gain_water","value":1}],"unlock_batch":null,"upgrade":{"atk":2,"hp":4},"art":"assets/cards/water_carrier.webp","text":"蓄水：死亡時獲得 1 點水量"},{"id":"blacksmith_apprentice","name":"鐵匠學徒","faction":"neutral","rarity":"common","cost":2,"type":"unit","atk":3,"hp":2,"keywords":[],"effects":[],"unlock_batch":null,"upgrade":{"atk":4,"hp":3},"art":"assets/cards/blacksmith_apprentice.webp","text":"無"},{"id":"traveling_doctor","name":"行腳醫","faction":"neutral","rarity":"common","cost":2,"type":"unit","atk":1,"hp":3,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"heal_hero","value":3}],"unlock_batch":null,"upgrade":{"atk":2,"hp":4},"art":"assets/cards/traveling_doctor.webp","text":"戰吼：英雄回復 3 點生命"},{"id":"night_watchman","name":"守夜人","faction":"neutral","rarity":"common","cost":2,"type":"unit","atk":2,"hp":4,"keywords":["遠程"],"effects":[],"unlock_batch":null,"upgrade":{"atk":3,"hp":5},"art":"assets/cards/night_watchman.webp","text":"遠程"},{"id":"fisherman","name":"漁夫","faction":"neutral","rarity":"common","cost":3,"type":"unit","atk":3,"hp":4,"keywords":["順流"],"effects":[{"trigger":"turn_start_flowing","type":"draw","value":1}],"unlock_batch":null,"upgrade":{"atk":4,"hp":5},"art":"assets/cards/fisherman.webp","text":"順流：每回合開始抽 1 張牌"},{"id":"escort_guard","name":"鏢師","faction":"neutral","rarity":"common","cost":4,"type":"unit","atk":4,"hp":5,"keywords":["速攻"],"effects":[],"unlock_batch":null,"upgrade":{"atk":5,"hp":6},"art":"assets/cards/escort_guard.webp","text":"速攻"},{"id":"mechanism_artisan","name":"機關匠","faction":"neutral","rarity":"rare","cost":3,"type":"unit","atk":2,"hp":4,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"water_level","target":"selected_lane","value":1},{"trigger":"battlecry","type":"draw","target":"self","value":1}],"unlock_batch":"U1","upgrade":{"atk":3,"hp":5},"art":"assets/cards/mechanism_artisan.webp","text":"戰吼：指定水道水位 +1，抽 1 張牌"},{"id":"tavern_keeper","name":"酒館老闆","faction":"neutral","rarity":"rare","cost":3,"type":"unit","atk":2,"hp":5,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"draw","target":"self","value":2},{"trigger":"battlecry","type":"discard_select","value":1}],"unlock_batch":"U1","upgrade":{"atk":3,"hp":6},"art":"assets/cards/tavern_keeper.webp","text":"戰吼：抽 2 張牌，棄 1 張牌"},{"id":"storyteller","name":"說書人","faction":"neutral","rarity":"rare","cost":2,"type":"unit","atk":1,"hp":4,"keywords":[],"effects":[{"trigger":"turn_start","type":"water_level_random","value":1}],"unlock_batch":"U2","upgrade":{"atk":2,"hp":5},"art":"assets/cards/storyteller.webp","text":"每回合開始：隨機一條水道水位 +1"},{"id":"old_apothecary","name":"老藥師","faction":"neutral","rarity":"rare","cost":3,"type":"unit","atk":2,"hp":4,"keywords":["戰吼","淨化"],"effects":[{"trigger":"battlecry","type":"cleanse","target":"self_lane"},{"trigger":"battlecry","type":"heal_hero","value":2}],"unlock_batch":"U2","upgrade":{"atk":3,"hp":5},"art":"assets/cards/old_apothecary.webp","text":"戰吼：淨化一條水道，英雄回復 2 點生命"},{"id":"linbian_militia","name":"臨汴義勇","faction":"neutral","rarity":"epic","cost":5,"type":"unit","atk":5,"hp":6,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"all_wet_buff_and_haste","atk":2}],"unlock_batch":"U3","upgrade":{"atk":6,"hp":7},"art":"assets/cards/linbian_militia.webp","text":"戰吼：若三條水道都有水，攻擊 +2 並速攻"},{"id":"pump_guardian","name":"泵站守護者","faction":"neutral","rarity":"epic","cost":5,"type":"unit","atk":4,"hp":8,"keywords":[],"effects":[{"trigger":"turn_start","type":"water_level_random","value":1}],"unlock_batch":"U3","upgrade":{"atk":5,"hp":9},"art":"assets/cards/pump_guardian.webp","text":"每回合開始：隨機一條水道水位 +1"}]'),j={starterDeck:pn,cards:fn},hn=[{id:"water_thief",name:"偷水賊",faction:"pirate",hp:5,atk:2,keywords:[],intentCycle:["attack","steal_water"],text:"攻擊→截水（水位最高的水道 -1）"},{id:"canal_rusher",name:"衝渠快手",faction:"pirate",hp:5,atk:3,keywords:["速攻"],intentCycle:["attack"],text:"速攻進場，專打同一水道"},{id:"pollution_thrower",name:"污染投手",faction:"pirate",hp:5,atk:1,keywords:[],intentCycle:["pollute","attack"],text:"污染一條水道→攻擊"},{id:"merchant_mercenary",name:"商會傭兵",faction:"merchant",hp:8,atk:3,keywords:[],intentCycle:["attack"],text:"守前排攻擊"},{id:"hoarder_carter",name:"囤水車夫",faction:"merchant",hp:6,atk:1,keywords:[],intentCycle:["attack","attack","summon_mercenary"],text:"每 3 回合召喚 1 名商會傭兵（場上上限 2）"},{id:"leech_swarm",name:"水蛭群",faction:"pollution",hp:6,atk:2,keywords:[],intentCycle:["attack_and_heal_core"],text:"攻擊並回復核心 2 點"},{id:"drought_walker",name:"乾涸行者",faction:"neutral",hp:8,atk:2,keywords:["逆流"],intentCycle:["attack"],text:"所在水道水位 0 時攻擊 +2"},{id:"iron_gate_guard",name:"鐵閘守衛",faction:"merchant",hp:14,atk:1,keywords:[],intentCycle:["guard"],text:"不攻擊，所在水道敵方單位受傷 -1"},{id:"abacus_liu",name:"算盤劉",faction:"merchant",hp:16,atk:2,keywords:[],intentCycle:["attack","summon_mercenary","raise_price"],text:"菁英：每 3 回合漲價（下回合卡費 +1）並召喚傭兵"},{id:"wave_turner",name:"浪裡翻",faction:"pirate",hp:14,atk:3,keywords:["速攻"],intentCycle:["steal_water","switch_lane_attack","steal_water","summon_rusher"],text:"菁英：速攻換水道突襲，截水頻率翻倍"},{id:"luo_sandao",name:"截江客・羅三刀",faction:"pirate",hp:36,atk:2,keywords:[],intentCycle:["three_blade_split","sever_river","summon_lackeys","breach_charge"],text:"Boss：三刀分流／截江／召嘍囉／決堤衝鋒；核心 ≤ 12 血狂暴"}],mn=[{id:"tutorial_thieves",name:"教學遭遇：偷水賊",tier:"tutorial",floors:[1],coreHp:12,units:[{enemyId:"water_thief",lane:"north",slot:"downstream"},{enemyId:"water_thief",lane:"south",slot:"downstream"}]},{id:"pirate_raiders",name:"海盜斥候",tier:"early",floors:[2,3],coreHp:14,units:[{enemyId:"water_thief",lane:"north",slot:"downstream"},{enemyId:"canal_rusher",lane:"mid",slot:"downstream"}]},{id:"pirate_ambush",name:"雙路截流",tier:"early",floors:[2,3],coreHp:15,units:[{enemyId:"canal_rusher",lane:"north",slot:"downstream"},{enemyId:"water_thief",lane:"south",slot:"downstream"}]},{id:"toxic_pirates",name:"濁流盜夥",tier:"mid",floors:[4,5,6],coreHp:16,units:[{enemyId:"pollution_thrower",lane:"mid",slot:"upstream"},{enemyId:"leech_swarm",lane:"mid",slot:"downstream"},{enemyId:"water_thief",lane:"north",slot:"downstream"}]},{id:"merchant_convoy",name:"商會護衛隊",tier:"mid",floors:[4,5,6],coreHp:16,units:[{enemyId:"merchant_mercenary",lane:"mid",slot:"downstream"},{enemyId:"hoarder_carter",lane:"mid",slot:"upstream"},{enemyId:"pollution_thrower",lane:"south",slot:"downstream"}]},{id:"iron_blockade",name:"鐵閘封鎖線",tier:"late",floors:[7,8],coreHp:21,units:[{enemyId:"iron_gate_guard",lane:"mid",slot:"downstream"},{enemyId:"hoarder_carter",lane:"mid",slot:"upstream"},{enemyId:"drought_walker",lane:"north",slot:"downstream"}]},{id:"mixed_assault",name:"三渠混戰",tier:"late",floors:[7,8],coreHp:22,units:[{enemyId:"drought_walker",lane:"north",slot:"downstream"},{enemyId:"merchant_mercenary",lane:"mid",slot:"downstream"},{enemyId:"pollution_thrower",lane:"south",slot:"upstream"},{enemyId:"leech_swarm",lane:"south",slot:"downstream"}]},{id:"elite_abacus_liu",name:"菁英：商會帳房・算盤劉",tier:"elite",floors:[4,5,6,7,8],coreHp:24,units:[{enemyId:"abacus_liu",lane:"mid",slot:"upstream"},{enemyId:"merchant_mercenary",lane:"mid",slot:"downstream"}]},{id:"elite_wave_turner",name:"菁英：海盜二當家・浪裡翻",tier:"elite",floors:[4,5,6,7,8],coreHp:22,units:[{enemyId:"wave_turner",lane:"north",slot:"downstream"},{enemyId:"water_thief",lane:"south",slot:"downstream"}]},{id:"boss_luo_sandao",name:"Boss：截江客・羅三刀",tier:"boss",floors:[10],coreHp:36,units:[{enemyId:"luo_sandao",lane:"mid",slot:"upstream"}]}],Ee={enemies:hn,encounters:mn},yn=[{id:"dry_well",title:"乾井",description:"路旁一口枯井井壁龜裂，井底似乎閃著微光。",options:[{id:"repair_well",label:"花 20 水票修井 → 獲得遺物「淨水珠」",costTickets:20},{id:"explore_well",label:"下井探查 → 50% 獲得隨機稀有卡，50% 損失 4 點生命",costTickets:0}]},{id:"merchant_cart",title:"商會水車",description:"一輛滿載清水的商會水車停在渠邊，護衛正清點帳冊。",options:[{id:"buy_water",label:"買水：花 30 水票 → 下一場戰鬥起始水量 +2",costTickets:30},{id:"rob_water",label:"搶水：與商會護衛隊交戰 → 勝利獲得雙倍水票",costTickets:0}]},{id:"drifting_crate",title:"漂流木箱",description:"一個封緊的木箱順著渠水漂來，箱角刻著臨汴商號的印記。",options:[{id:"open_crate",label:"打開木箱 → 50% 獲得隨機 1 張卡，50% 獲得 25 水票",costTickets:0},{id:"release_crate",label:"放走木箱 → 回復 4 點生命",costTickets:0}]},{id:"old_keeper",title:"老守渠人",description:"白髮蒼蒼的老守渠人坐在閘門邊，正擦拭一把生鏽的鐵鏟。",options:[{id:"listen_story",label:"聽他講古 → 升級牌組中隨機 1 張未升級卡",costTickets:0},{id:"invite_companion",label:"請他同行 → 牌組加入「老渠主・沈淵」，生命上限 -3",costTickets:0}]}],bn={events:yn},vn=[{id:"reservoir",name:"蓄水池",text:"回合結束未用完的水量保留 1 點到下回合"},{id:"divert_compass",name:"分水羅盤",text:"每場戰鬥第一次分水免費"},{id:"purify_pearl",name:"淨水珠",text:"每場戰鬥開始，隨機一條水道水位 +1"},{id:"levee_map",name:"堤防圖",text:"修渠（休息點）額外回復 3 點生命"},{id:"intercept_hook",name:"截流鉤",text:"敵人截水時，你抽 1 張牌"},{id:"ticket_pouch",name:"水票袋",text:"戰鬥獎勵水票 +25%"},{id:"lotus_lamp",name:"蓮花盞",text:"英雄技能費用 -1（最低 1）"},{id:"ration_bag",name:"乾糧袋",text:"每場戰鬥第一回合多抽 1 張牌"},{id:"iron_gate_key",name:"鐵閘鑰匙",text:"菁英與 Boss 戰開始時，中渠水位為 2"},{id:"water_gauge",name:"水位尺",text:"洪流傷害 +1"},{id:"water_charm",name:"避水符",text:"每場戰鬥英雄第一次受到的傷害 -3"},{id:"merchant_iou",name:"商會欠條",text:"商店所有價格 -20%"}],ae={relics:vn};function de(e){let t=e+1831565813|0,n=Math.imul(t^t>>>15,t|1);return n^=n+Math.imul(n^n>>>7,n|61),{value:((n^n>>>14)>>>0)/4294967296,nextState:t}}function Ot(e){const{value:t,nextState:n}=de(e.rngState);return e.rngState=n,t}function ve(e,t){const n=Math.floor(Ot(e)*t.length);return t[n]}function at(e,t){const n=[...t];for(let r=n.length-1;r>0;r--){const a=Math.floor(Ot(e)*(r+1));[n[r],n[a]]=[n[a],n[r]]}return n}const C=["north","mid","south"],P={north:"北渠",mid:"中渠",south:"南渠"},Oe=3,gn=10,Bt=5,At=2;function se(e,t){return(e.relics||[]).includes(t)}function st(e){return se(e,"lotus_lamp")?Math.max(1,At-1):At}function Gt(e){return Math.min(6,2+Math.max(1,e))}function _n(e){return e<=0?"乾涸":e===1?"涓流":e===2?"暢流":"洪流"}function wn(e){for(const t of["downstream","upstream"]){const n=e.playerSlots[t];if(n&&(n.effects||[]).some(r=>r.trigger==="aura"&&r.type==="prevent_decay"))return!0}return!1}function Vt(e){if(e.waterLevel<2)return!1;for(const t of["downstream","upstream"]){const n=e.playerSlots[t];if(n&&(n.effects||[]).some(r=>r.trigger==="flowing"&&r.type==="immune_pollution"))return!0}return!1}function kn(e,t){return e.hp=Math.max(0,e.hp-t),e.hp<=0}function ce(e,t,n,r,a,s,i="combat"){const d=e.lanes[n],c=t==="player"?d.playerSlots:d.enemySlots,l=c[r];if(!l)return!1;let p=a;if(t==="player"){if(!d.polluted&&d.waterLevel>=2)for(const u of l.effects||[])u.trigger==="flowing"&&u.type==="damage_reduction"&&(p=Math.max(0,p-u.value))}else for(const u of["downstream","upstream"]){const h=d.enemySlots[u];if(h&&h.enemyId==="iron_gate_guard"){p=Math.max(0,p-1);break}}const o=kn(l,p);if(s.push({type:"UNIT_DAMAGED",side:t,lane:n,slot:r,unitId:l.instanceId,amount:p,remainingHp:l.hp,source:i}),o&&(c[r]=null,s.push({type:"UNIT_DIED",side:t,lane:n,slot:r,unitId:l.instanceId,name:l.name}),t==="player"))for(const u of l.effects||[])u.trigger==="deathrattle"&&u.type==="gain_water"&&(e.water+=u.value,s.push({type:"WATER_GAINED",amount:u.value,source:"reservoir_keyword"}));return o}function it(e,t,n,r="combat"){e.enemyCore.hp=Math.max(0,e.enemyCore.hp-t),n.push({type:"CORE_DAMAGED",amount:t,remainingHp:e.enemyCore.hp,source:r}),e.enemyCore.hp<=0&&(e.result="victory",n.push({type:"BATTLE_ENDED",result:"victory"}))}function Se(e,t,n,r="combat"){let a=t;se(e,"water_charm")&&!e.usedWaterCharmThisBattle&&a>0&&(a=Math.max(0,a-3),e.usedWaterCharmThisBattle=!0,n.push({type:"RELIC_TRIGGERED",relicId:"water_charm"})),e.hero.hp=Math.max(0,e.hero.hp-a),n.push({type:"HERO_DAMAGED",amount:a,remainingHp:e.hero.hp,source:r}),e.hero.hp<=0&&(e.result="defeat",n.push({type:"BATTLE_ENDED",result:"defeat"}))}function z(e,t,n,r){const a=e.lanes[t],s=a.waterLevel,i=Math.max(0,Math.min(Oe,s+n));if(a.waterLevel=i,i!==s&&(r.push({type:"WATER_LEVEL_CHANGED",lane:t,from:s,to:i}),s<3&&i===3))for(const d of["downstream","upstream"]){const c=a.playerSlots[d];if(c){for(const l of c.effects||[])if(l.trigger==="on_flood_reached"&&l.type==="damage_lane_front"){const p=a.enemySlots.downstream?"downstream":a.enemySlots.upstream?"upstream":null;p&&ce(e,"enemy",t,p,l.value,r,"flood_priest")}}}return i-s}function Pt(e,t,n,r){const a=e.lanes[t].waterLevel;return z(e,t,n-a,r)}function $n(e,t,n){if(e.result)throw new Error("Battle has already ended");if(!C.includes(t))throw new Error(`Invalid lane: ${t}`);const r=e.lanes[t];if(r.waterLevel>=Oe)throw new Error("Lane water level is already at maximum");let a=!1;if(e.freeDivertsLeft>0?(e.freeDivertsLeft-=1,a=!0):se(e,"divert_compass")&&!e.usedCompassThisBattle&&(e.usedCompassThisBattle=!0,a=!0,n.push({type:"RELIC_TRIGGERED",relicId:"divert_compass"})),!a){if(e.water<1)throw new Error("Not enough water to divert");e.water-=1,n.push({type:"WATER_SPENT",amount:1,reason:"divert"})}z(e,t,1,n),n.push({type:"WATER_DIVERTED",lane:t,newLevel:r.waterLevel,free:a})}function Ln(e,t,n){const r=e.lanes[t];if(Vt(r)){n.push({type:"POLLUTION_BLOCKED",lane:t});return}r.polluted||(r.polluted=!0,n.push({type:"LANE_POLLUTED",lane:t}))}function Qe(e,t,n,r){const a=e.lanes[t];a.polluted&&(a.polluted=!1,n.push({type:"LANE_CLEANSED",lane:t}),r&&r())}function En(e,t,n){for(const r of t){if(e.result)return;const a=e.lanes[r];for(const s of["downstream","upstream"]){const i=a.playerSlots[s];if(!i||i.hp>=i.maxHp)continue;const d=Math.min(1,i.maxHp-i.hp);i.hp+=d,n.push({type:"UNIT_HEALED",side:"player",lane:r,slot:s,unitId:i.instanceId,amount:d,remainingHp:i.hp,source:"trickle"})}}}function xn(e,t){const n=se(e,"water_gauge")?1:0,r=[];for(const a of C){if(e.result)return r;const s=e.lanes[a];if(s.polluted&&!Vt(s)){for(const i of["downstream","upstream"])s.playerSlots[i]&&ce(e,"player",a,i,1,t,"pollution");continue}if(s.waterLevel===1)r.push(a);else if(s.waterLevel===3){const i=s.enemySlots.downstream?"downstream":s.enemySlots.upstream?"upstream":null,d=3+n;if(i)t.push({type:"FLOOD_TRIGGERED",lane:a,targetType:"unit",slot:i,amount:d}),ce(e,"enemy",a,i,d,t,"flood");else{const c=2+n;t.push({type:"FLOOD_TRIGGERED",lane:a,targetType:"core",amount:c}),it(e,c,t,"flood")}}}if(e.result)return r;for(const a of C){const s=e.lanes[a];s.waterLevel===3&&!wn(s)&&z(e,a,-2,t)}return r}function me(e,t,n){for(let r=0;r<t;r++){if(e.drawPile.length===0){if(e.discardPile.length===0)break;e.drawPile=at(e,e.discardPile),e.discardPile=[],n.push({type:"DECK_RESHUFFLED",count:e.drawPile.length})}const a=e.drawPile.shift();e.hand.length>=gn?(e.discardPile.push(a),n.push({type:"CARD_BURNED",cardId:a.id,instanceId:a.instanceId})):(e.hand.push(a),n.push({type:"CARD_DRAWN",cardId:a.id,instanceId:a.instanceId}))}}function Ye(e,t){for(const n of C)for(const r of["downstream","upstream"]){const a=e.lanes[n].playerSlots[r];if(a)for(const s of a.effects||[])s.trigger==="on_cleanse"&&s.type==="draw_and_water"&&(me(e,s.draw,t),e.water+=s.water,t.push({type:"WATER_GAINED",amount:s.water,source:"master_purifier"}))}}function De(e,t,n,r){var a,s,i,d,c,l,p;for(const o of t)switch(o.type){case"water_level":{const u=o.target==="self_lane"?n.lane:((a=n.target)==null?void 0:a.effectLane)||((s=n.target)==null?void 0:s.lane);if(!u)throw new Error("water_level effect requires a target lane");z(e,u,o.value,r);break}case"water_level_two_lanes":{const u=(i=n.target)==null?void 0:i.lanes;if(!Array.isArray(u)||u.length!==2||u[0]===u[1])throw new Error("water_level_two_lanes requires 2 distinct lanes");z(e,u[0],o.value,r),z(e,u[1],o.value,r);break}case"water_level_all":{for(const u of C)z(e,u,o.value,r);break}case"water_level_random":{const u=ve(e,C);z(e,u,o.value,r);break}case"set_water_level":{const u=(d=n.target)==null?void 0:d.lane;if(!u)throw new Error("set_water_level requires a target lane");Pt(e,u,o.value,r);break}case"draw":{me(e,o.value,r);break}case"draw_if_dry":{e.lanes[n.lane].waterLevel===0&&me(e,o.value,r);break}case"discard_select":{e.hand.length>0&&(e.pendingDiscard=(e.pendingDiscard||0)+o.value,r.push({type:"DISCARD_REQUIRED",count:e.pendingDiscard}));break}case"cleanse":{const u=o.target==="self_lane"?n.lane:(c=n.target)==null?void 0:c.lane;if(!u)throw new Error("cleanse effect requires a target lane");Qe(e,u,r,()=>Ye(e,r));break}case"cleanse_all":{for(const u of C)Qe(e,u,r,()=>Ye(e,r));break}case"heal":{const u=n.target;if(!u)throw new Error("heal effect requires a target");if(u.type==="hero"){const h=Math.min(o.value,e.hero.maxHp-e.hero.hp);e.hero.hp+=h,r.push({type:"HERO_HEALED",amount:h,remainingHp:e.hero.hp})}else if(u.type==="friendly_unit"){const h=(l=e.lanes[u.lane])==null?void 0:l.playerSlots[u.slot];if(!h)throw new Error("Target friendly unit not found");const f=Math.min(o.value,h.maxHp-h.hp);h.hp+=f,r.push({type:"UNIT_HEALED",side:"player",lane:u.lane,slot:u.slot,unitId:h.instanceId,amount:f,remainingHp:h.hp,source:"spell"})}else throw new Error(`Invalid heal target type: ${u.type}`);break}case"heal_hero":{const u=Math.min(o.value,e.hero.maxHp-e.hero.hp);e.hero.hp+=u,r.push({type:"HERO_HEALED",amount:u,remainingHp:e.hero.hp});break}case"heal_all_friendly_units":{for(const u of C)for(const h of["downstream","upstream"]){const f=e.lanes[u].playerSlots[h];if(!f||f.hp>=f.maxHp)continue;const _=Math.min(o.value,f.maxHp-f.hp);f.hp+=_,r.push({type:"UNIT_HEALED",side:"player",lane:u,slot:h,unitId:f.instanceId,amount:_,remainingHp:f.hp,source:"spell"})}break}case"buff_hp":{const u=(p=n.target)==null?void 0:p.lane;if(!u)throw new Error("buff_hp effect requires a target lane");const h=e.lanes[u];for(const f of["downstream","upstream"]){const _=h.playerSlots[f];_&&(_.maxHp+=o.value,_.hp+=o.value,r.push({type:"UNIT_BUFFED",side:"player",lane:u,slot:f,unitId:_.instanceId,hpDelta:o.value}))}break}case"damage_by_water_level":{const u=n.target;if((u==null?void 0:u.type)!=="enemy_unit")throw new Error("damage_by_water_level requires an enemy_unit target");const h=e.lanes[u.lane].waterLevel+o.base;ce(e,"enemy",u.lane,u.slot,h,r,"spell");break}case"free_divert":{e.freeDivertsLeft=(e.freeDivertsLeft||0)+o.value,r.push({type:"FREE_DIVERT_GRANTED",amount:o.value});break}case"temp_atk_all_friendly":{for(const u of C)for(const h of["downstream","upstream"]){const f=e.lanes[u].playerSlots[h];f&&(f.tempAtkBonus=(f.tempAtkBonus||0)+o.value)}break}case"all_wet_buff_and_haste":{C.every(h=>e.lanes[h].waterLevel>0)&&n.unit&&(n.unit.atk+=o.atk,n.unit.tempHaste=!0);break}default:throw new Error(`Unsupported effect type: ${o.type}`)}}function Mt(e){let t=-1,n=[];for(const r of C){const a=e.lanes[r].waterLevel;a>t?(t=a,n=[r]):a===t&&n.push(r)}return n.length>1?ve(e,n):n[0]}function ge(e,t){const n=t.waterLevel===0?1:0,r=e.enemyId==="drought_walker"&&t.waterLevel===0?2:0;return e.atk+n+r}function Tn(e,t){var r;let n=0;for(const a of C)for(const s of["downstream","upstream"])((r=e.lanes[a].enemySlots[s])==null?void 0:r.enemyId)===t&&n++;return n}function Ft(e){for(const t of C)for(const n of["downstream","upstream"]){const r=e.lanes[t].enemySlots[n];if(!r)continue;const a=r.enemyId==="luo_sandao"&&e.enemyCore.hp<=12,s=a?["three_blade_split","breach_charge"]:r.intentCycle,i=s[r.intentIndex%s.length],d=a?1:0;if(i==="attack"){const c=ge(r,e.lanes[t]);r.intent={type:"attack",targetLane:t,value:c,label:`攻擊 ${c}`}}else if(i==="switch_lane_attack"){const c=C.filter(o=>o!==t),l=ve(e,c),p=ge(r,e.lanes[l]);r.intent={type:"switch_lane_attack",targetLane:l,value:p,label:`換渠突襲 ${p}`}}else if(i==="steal_water"){const c=Mt(e);r.intent={type:"steal_water",targetLane:c,value:1,label:"截水 -1"}}else if(i==="pollute"){const c=C.filter(p=>!e.lanes[p].polluted),l=c.length>0?ve(e,c):ve(e,C);r.intent={type:"pollute",targetLane:l,value:1,label:"污染"}}else if(i==="summon_mercenary")r.intent={type:"summon",enemyId:"merchant_mercenary",targetLane:t,label:"召喚傭兵"};else if(i==="summon_rusher")r.intent={type:"summon",enemyId:"canal_rusher",targetLane:t,label:"召喚快手"};else if(i==="raise_price")r.intent={type:"raise_price",targetLane:t,value:1,label:"漲價 (卡費+1)"};else if(i==="attack_and_heal_core"){const c=ge(r,e.lanes[t]);r.intent={type:"attack_and_heal_core",targetLane:t,value:c,heal:1,label:`攻擊 ${c} / 回核 1`}}else if(i==="guard")r.intent={type:"guard",targetLane:t,label:"守衛 (減傷)"};else if(i==="three_blade_split"){const c=2+d,l=1+d;r.intent={type:"three_blade_split",targetLane:t,unitDmg:c,heroDmg:l,label:`三刀分流 ${c}/${l}`}}else if(i==="sever_river"){const c=Mt(e);r.intent={type:"sever_river",targetLane:c,label:"截江 (歸零回血)"}}else if(i==="summon_lackeys"){const l=at(e,C).slice(0,2);r.intent={type:"summon_lackeys",targetLane:l[0],targetLanes:l,label:"召嘍囉 (×2)"}}else if(i==="breach_charge")r.intent={type:"breach_charge",targetLane:t,bonus:d,label:`決堤衝鋒 (乾渠×2${d?"+1":""})`};else throw new Error(`Unsupported enemy intent: ${i}`)}}function St(e,t){const n=[t,...C.filter(r=>r!==t)];for(const r of n)for(const a of["downstream","upstream"])if(!e.lanes[r].enemySlots[a])return{lane:r,slot:a};return null}function Ct(e,t,n,r,a){e.lanes[n].enemySlots[r]={instanceId:`e_unit_${e.nextInstanceId++}`,enemyId:t.id,name:t.name,faction:t.faction,hp:t.hp,maxHp:t.hp,atk:t.atk,keywords:[...t.keywords||[]],intentCycle:[...t.intentCycle],intentIndex:0,intent:null},a.push({type:"UNIT_SUMMONED",side:"enemy",lane:n,slot:r,name:t.name})}function In(e,t,n=[]){const r=new Map(n.map(s=>[s.id,s])),a=[];for(const s of C)for(const i of["downstream","upstream"]){const d=e.lanes[s].enemySlots[i];d&&d.intent&&a.push({unit:d,lane:s,slot:i})}for(const s of a){if(e.result)return;const{unit:i,lane:d,slot:c}=s;if(i.hp<=0)continue;const l=i.intent;if(t.push({type:"ENEMY_INTENT_EXECUTED",lane:d,slot:c,unitId:i.instanceId,intent:l}),l.type==="switch_lane_attack"){const p=e.lanes[l.targetLane].enemySlots,o=p.downstream?p.upstream?null:"upstream":"downstream";o&&(e.lanes[d].enemySlots[c]=null,p[o]=i,t.push({type:"UNIT_MOVED",side:"enemy",fromLane:d,fromSlot:c,toLane:l.targetLane,toSlot:o,unitId:i.instanceId}));const u=e.lanes[l.targetLane],h=ge(i,u),f=u.playerSlots.downstream?"downstream":u.playerSlots.upstream?"upstream":null;f?ce(e,"player",l.targetLane,f,h,t,"enemy_attack"):Se(e,h,t,"enemy_attack")}else if(l.type==="attack"||l.type==="attack_and_heal_core"){const p=e.lanes[l.targetLane],o=ge(i,p),u=p.playerSlots.downstream?"downstream":p.playerSlots.upstream?"upstream":null;if(u?ce(e,"player",l.targetLane,u,o,t,"enemy_attack"):Se(e,o,t,"enemy_attack"),l.type==="attack_and_heal_core"&&!e.result){const h=Math.min(l.heal,e.enemyCore.maxHp-e.enemyCore.hp);e.enemyCore.hp+=h,t.push({type:"CORE_HEALED",amount:h,remainingHp:e.enemyCore.hp})}}else if(l.type==="steal_water")z(e,l.targetLane,-l.value,t)<0&&se(e,"intercept_hook")&&(t.push({type:"RELIC_TRIGGERED",relicId:"intercept_hook"}),me(e,1,t));else if(l.type==="pollute")Ln(e,l.targetLane,t);else if(l.type==="raise_price")e.nextTurnCostModifier=(e.nextTurnCostModifier||0)+l.value,t.push({type:"PRICE_RAISED",amount:l.value});else if(l.type==="summon")if(l.enemyId==="merchant_mercenary"&&Tn(e,"merchant_mercenary")>=2)t.push({type:"SUMMON_CAPPED",enemyId:l.enemyId});else{const p=St(e,l.targetLane),o=r.get(l.enemyId);p&&o&&Ct(e,o,p.lane,p.slot,t)}else if(l.type==="three_blade_split")for(const p of C){if(e.result)break;const o=e.lanes[p],u=o.playerSlots.downstream?"downstream":o.playerSlots.upstream?"upstream":null;u?ce(e,"player",p,u,l.unitDmg,t,"boss_split"):Se(e,l.heroDmg,t,"boss_split")}else if(l.type==="sever_river"){const p=l.targetLane,o=e.lanes[p].waterLevel;if(Pt(e,p,0,t),o>0){const u=Math.min(o,i.maxHp-i.hp);i.hp+=u,t.push({type:"UNIT_HEALED",side:"enemy",lane:d,slot:c,unitId:i.instanceId,amount:u,remainingHp:i.hp,source:"sever_river"}),se(e,"intercept_hook")&&(t.push({type:"RELIC_TRIGGERED",relicId:"intercept_hook"}),me(e,1,t))}}else if(l.type==="summon_lackeys"){const p=r.get("water_thief");if(p)for(const o of l.targetLanes){const u=St(e,o);u&&Ct(e,p,u.lane,u.slot,t)}}else if(l.type==="breach_charge"){const p=C.filter(u=>e.lanes[u].waterLevel===0).length,o=p===0?0:p*2+(l.bonus||0);o>0&&Se(e,o,t,"breach_charge")}i.intentIndex+=1}}function Fe(){return{waterLevel:0,polluted:!1,playerSlots:{upstream:null,downstream:null},enemySlots:{downstream:null,upstream:null}}}function An({seed:e=12345,deckCardIds:t,encounter:n,cardCatalog:r,enemyCatalog:a,heroHp:s=20,heroMaxHp:i=20,relics:d=[],isEliteOrBoss:c=!1,bonusStartWater:l=0}){const p=new Map(r.map(M=>[M.id,M])),o=new Map(a.map(M=>[M.id,M]));let u=1;const h=t.map(M=>{const R=typeof M=="string"?M:M.id,K=typeof M=="object"&&M.upgraded,q=p.get(R);if(!q)throw new Error(`Unknown card id: ${R}`);const m={...q,keywords:[...q.keywords||[]],effects:structuredClone(q.effects||[]),upgraded:!!K,instanceId:`card_${u++}`};return K&&q.upgrade&&(q.upgrade.atk!==void 0&&(m.atk=q.upgrade.atk),q.upgrade.hp!==void 0&&(m.hp=q.upgrade.hp),q.upgrade.cost!==void 0&&(m.cost=q.upgrade.cost),q.upgrade.value!==void 0&&m.effects[0]&&(m.effects[0].value=q.upgrade.value),q.upgrade.base!==void 0&&m.effects[0]&&(m.effects[0].base=q.upgrade.base)),m}),f={north:Fe(),mid:Fe(),south:Fe()};for(const M of n.units){const R=o.get(M.enemyId);if(!R)throw new Error(`Unknown enemy id: ${M.enemyId}`);f[M.lane].enemySlots[M.slot]={instanceId:`e_unit_${u++}`,enemyId:R.id,name:R.name,faction:R.faction,hp:R.hp,maxHp:R.hp,atk:R.atk,keywords:[...R.keywords||[]],intentCycle:[...R.intentCycle],intentIndex:0,intent:null}}const _=Gt(1)+l,k={rngState:e|0,nextInstanceId:u,turn:1,phase:"player",result:null,pendingDiscard:0,freeDivertsLeft:0,cardCostModifier:0,nextTurnCostModifier:0,usedCompassThisBattle:!1,usedWaterCharmThisBattle:!1,relics:[...d],enemyCatalog:a,hero:{name:"沈清",hp:s,maxHp:i,skillUsedThisTurn:!1},enemyCore:{name:"敵方水閘",hp:n.coreHp,maxHp:n.coreHp},water:_,maxWater:_,lanes:f,drawPile:[],hand:[],discardPile:[]};k.drawPile=at(k,h);const $=[{type:"BATTLE_STARTED",turn:1,water:_}];if(se(k,"purify_pearl")){const M=ve(k,C);z(k,M,1,$),$.push({type:"RELIC_TRIGGERED",relicId:"purify_pearl",lane:M})}c&&se(k,"iron_gate_key")&&(k.lanes.mid.waterLevel<2&&z(k,"mid",2-k.lanes.mid.waterLevel,$),$.push({type:"RELIC_TRIGGERED",relicId:"iron_gate_key"}));const I=se(k,"ration_bag")?1:0;return me(k,Bt+I,$),Ft(k),{state:k,events:$}}function lt(e,t){let n=e.atk+(e.tempAtkBonus||0);if(!t.polluted&&t.waterLevel>=2){n+=1;for(const r of e.effects||[])r.trigger==="flowing"&&r.type==="buff_atk"&&(n+=r.value)}if(t.waterLevel===0)for(const r of e.effects||[])r.trigger==="dry"&&r.type==="buff_atk"&&(n+=r.value);return n}function Mn(e,t){return e?!!(e.tempHaste||(e.keywords||[]).includes("速攻")||t&&!t.polluted&&t.waterLevel>=2&&(e.effects||[]).some(n=>n.trigger==="flowing"&&n.type==="grant_haste")):!1}function xe(e,t){return!(!e||e.type==="building"||e.hasAttacked||t&&lt(e,t)<=0||e.summonedThisTurn&&!Mn(e,t))}function Wt(e,t,n){const r=e.lanes[t],a=r==null?void 0:r.playerSlots[n];if(!xe(a,r))return[];const i=(a.keywords||[]).includes("遠程")?C:[t],d=[];let c=!1;for(const l of i){const p=e.lanes[l].enemySlots;p.downstream?d.push({type:"enemy_unit",lane:l,slot:"downstream",unitId:p.downstream.instanceId}):p.upstream?d.push({type:"enemy_unit",lane:l,slot:"upstream",unitId:p.upstream.instanceId}):c=!0}return c&&d.push({type:"enemy_core"}),d}function Sn(e,t,n,r,a){if(e.result)throw new Error("Battle has already ended");const s=e.lanes[t];if(!s)throw new Error(`Invalid lane: ${t}`);const i=s.playerSlots[n];if(!i)throw new Error("No unit in specified slot");if(!xe(i,s))throw new Error("Unit cannot attack this turn");if(!Wt(e,t,n).some(p=>p.type!==(r==null?void 0:r.type)?!1:p.type==="enemy_core"?!0:p.lane===r.lane&&p.slot===r.slot))throw new Error("Illegal attack target");const l=lt(i,s);i.hasAttacked=!0,a.push({type:"UNIT_ATTACKED",lane:t,slot:n,unitId:i.instanceId,target:r,damage:l}),r.type==="enemy_core"?it(e,l,a,"unit_attack"):ce(e,"enemy",r.lane,r.slot,l,a,"unit_attack")}function he(e,t,n=null){let r=Math.max(0,t.cost+(e.cardCostModifier||0));if(t.type==="unit"&&n&&e.lanes[n]){const a=e.lanes[n];!a.polluted&&a.waterLevel>=2&&(r=Math.max(0,r-1))}return r}function Cn(e,t,n,r){if(e.result)throw new Error("Battle has already ended");if(e.pendingDiscard>0)throw new Error("Must discard a card first");if(t<0||t>=e.hand.length)throw new Error("Invalid hand index");const a=e.hand[t],s=a.type==="unit"?n==null?void 0:n.lane:null,i=he(e,a,null),d=he(e,a,s);if(e.water<d)throw new Error("Not enough water to play card");if(a.type==="unit"||a.type==="building"){const c=n==null?void 0:n.lane,l=n==null?void 0:n.slot;if(!C.includes(c)||l!=="upstream"&&l!=="downstream")throw new Error("Unit/building must target a valid lane and slot");if(e.lanes[c].playerSlots[l])throw new Error("Target slot is already occupied");e.water-=d,e.hand.splice(t,1);const p={instanceId:`p_unit_${e.nextInstanceId++}`,cardId:a.id,type:a.type,name:a.name,atk:a.atk||0,hp:a.hp,maxHp:a.hp,keywords:[...a.keywords||[]],effects:[...a.effects||[]],summonedThisTurn:!0,hasAttacked:!1,tempAtkBonus:0,tempHaste:!1};e.lanes[c].playerSlots[l]=p,r.push({type:"CARD_PLAYED",cardId:a.id,cardName:a.name,instanceId:a.instanceId,cost:d,discounted:d<i,target:n}),r.push({type:"UNIT_SUMMONED",side:"player",lane:c,slot:l,unitId:p.instanceId,name:p.name});const o=(a.effects||[]).filter(u=>u.trigger==="battlecry");o.length>0&&De(e,o,{lane:c,unit:p,target:n},r)}else if(a.type==="spell"){const c=(a.effects||[]).filter(l=>!l.trigger||l.trigger==="cast");Dn(e,c,n),e.water-=d,e.hand.splice(t,1),r.push({type:"CARD_PLAYED",cardId:a.id,cardName:a.name,instanceId:a.instanceId,cost:d,discounted:d<i,target:n}),De(e,c,{target:n},r),e.discardPile.push(a)}else throw new Error(`Unsupported card type: ${a.type}`)}function Rn(e,t,n){if(!e.pendingDiscard||e.pendingDiscard<=0)throw new Error("No discard pending");if(t<0||t>=e.hand.length)throw new Error("Invalid hand index to discard");const[r]=e.hand.splice(t,1);e.discardPile.push(r),e.pendingDiscard-=1,n.push({type:"CARD_DISCARDED",cardId:r.id,instanceId:r.instanceId})}function Dn(e,t,n){for(const r of t)if(r.target==="selected_lane"||r.target==="selected_lane_friendly_units"){if(!C.includes(n==null?void 0:n.lane))throw new Error("Spell requires a valid lane target")}else if(r.type==="water_level_two_lanes"){if(!Array.isArray(n==null?void 0:n.lanes)||n.lanes.length!==2||n.lanes[0]===n.lanes[1]||!n.lanes.every(a=>C.includes(a)))throw new Error("Spell requires 2 distinct valid lanes")}else if(r.target==="enemy_unit"){if((n==null?void 0:n.type)!=="enemy_unit"||!C.includes(n.lane)||!e.lanes[n.lane].enemySlots[n.slot])throw new Error("Spell requires an existing enemy unit target")}else if(r.target==="hero_or_friendly_unit"){if((n==null?void 0:n.type)==="hero"||(n==null?void 0:n.type)==="friendly_unit"&&C.includes(n.lane)&&e.lanes[n.lane].playerSlots[n.slot])continue;throw new Error("Spell requires hero or an existing friendly unit as target")}}function Nn(e,t,n){if(e.result)throw new Error("Battle has already ended");if(e.hero.skillUsedThisTurn)throw new Error("Hero skill already used this turn");const r=st(e);if(e.water<r)throw new Error("Not enough water for hero skill");if(!C.includes(t))throw new Error(`Invalid lane: ${t}`);e.water-=r,e.hero.skillUsedThisTurn=!0,n.push({type:"HERO_SKILL_USED",lane:t,cost:r}),Qe(e,t,n,()=>Ye(e,n));const a=e.lanes[t];for(const s of["downstream","upstream"]){const i=a.playerSlots[s];if(!i||i.hp>=i.maxHp)continue;const d=Math.min(1,i.maxHp-i.hp);i.hp+=d,n.push({type:"UNIT_HEALED",side:"player",lane:t,slot:s,unitId:i.instanceId,amount:d,remainingHp:i.hp,source:"hero_skill"})}}function Hn(e){return structuredClone(e)}function qn(e,t){if(e.result)throw new Error("Battle has already ended");if(e.pendingDiscard>0)throw new Error("Must discard a card before ending turn");t.push({type:"TURN_ENDED",turn:e.turn});const n=[];for(const i of e.hand)(i.keywords||[]).includes("保留")?n.push(i):(e.discardPile.push(i),t.push({type:"CARD_DISCARDED",cardId:i.id,instanceId:i.instanceId}));e.hand=n;const r=se(e,"reservoir")&&e.water>0?1:0,a=xn(e,t);if(e.result||(e.phase="enemy",In(e,t,e.enemyCatalog||[]),e.result))return;a.length>0&&En(e,a,t),e.turn+=1,e.phase="player",e.hero.skillUsedThisTurn=!1,e.freeDivertsLeft=0,e.cardCostModifier=e.nextTurnCostModifier||0,e.nextTurnCostModifier=0;for(const i of C)for(const d of["downstream","upstream"]){const c=e.lanes[i].playerSlots[d];c&&(c.summonedThisTurn=!1,c.hasAttacked=!1,c.tempAtkBonus=0,c.tempHaste=!1)}const s=Gt(e.turn);if(e.water=s+r,e.maxWater=s,t.push({type:"TURN_STARTED",turn:e.turn,water:e.water}),e.turn===8)t.push({type:"HIGH_TIDE_WARNING",turn:8});else if(e.turn>=9){for(const d of C)z(e,d,1,t);const i=e.turn-8;if(t.push({type:"HIGH_TIDE_TRIGGERED",turn:e.turn,coreDamage:i}),it(e,i,t,"high_tide"),e.result)return}for(const i of C){const d=e.lanes[i];for(const c of["downstream","upstream"]){const l=d.playerSlots[c];if(!l)continue;const p=(l.effects||[]).filter(o=>o.trigger==="turn_start");if(p.length>0&&De(e,p,{lane:i,unit:l},t),!d.polluted&&d.waterLevel>=2){const o=(l.effects||[]).filter(u=>u.trigger==="turn_start_flowing");o.length>0&&De(e,o,{lane:i,unit:l},t)}}}me(e,Bt,t),Ft(e)}function Un(e,t){const n=Hn(e),r=[];switch(t.type){case"DIVERT_WATER":$n(n,t.lane,r);break;case"PLAY_CARD":Cn(n,t.handIndex,t.target,r);break;case"DISCARD_CARD":Rn(n,t.handIndex,r);break;case"ATTACK":Sn(n,t.lane,t.slot,t.target,r);break;case"USE_HERO_SKILL":Nn(n,t.lane,r);break;case"END_TURN":qn(n,r);break;default:throw new Error(`Unknown action type: ${t.type}`)}return{state:n,events:r}}function jt(e){let t=e|0;function n(){const l=de(t);return t=l.nextState,l.value}function r(l,p){return l+Math.floor(n()*(p-l+1))}const a=[];for(let l=0;l<10;l++){if(l===9){a.push([{id:"L10_N1",layer:10,col:1,type:"boss",next:[],visited:!1}]);continue}const p=[];for(let o=0;o<3;o++){let u="battle";if(l===0)u="battle";else if(l===8)u="rest";else{const h=n();h<.45?u="battle":h<.72?u="event":u="rest"}p.push({id:`L${l+1}_N${o}`,layer:l+1,col:o,type:u,next:[],visited:!1})}a.push(p)}const s=[2,5,3,6,4];let i=0;for(const l of s){if(i>=2)break;const p=r(0,2);a[l][p].type="shop",i++}const d=[3,6,4,5,7];let c=0;for(const l of d){if(c>=2)break;const p=[0,1,2].filter(u=>a[l][u].type!=="shop"),o=p[r(0,p.length-1)];a[l][o].type="elite",c++}for(let l=0;l<8;l++){const p=[0,0,0];for(let o=0;o<3;o++){const u=new Set([o]);o>0&&n()<.4&&u.add(o-1),o<2&&n()<.4&&u.add(o+1);const h=[...u].sort((f,_)=>f-_);for(const f of h)p[f]++,a[l][o].next.push(a[l+1][f].id)}for(let o=0;o<3;o++)p[o]===0&&a[l][o].next.push(a[l+1][o].id)}for(let l=0;l<3;l++)a[8][l].next.push("L10_N1");return a}const Be="fenshuibian_run_v1",Ne="fenshuibian_settings_v1",Ke="fenshuibian_profiles_v1",ie=1;function oe(e){if(e)return e;try{return typeof localStorage<"u"?localStorage:null}catch{return null}}function Ge(e){const t={version:ie,activeId:"default",profiles:[{id:"default",label:"旅人一號",createdAt:0}]},n=oe(e);if(!n)return t;try{const r=n.getItem(Ke);if(!r)return n.setItem(Ke,JSON.stringify(t)),t;const a=JSON.parse(r);return(a==null?void 0:a.version)!==ie||!Array.isArray(a.profiles)||!a.profiles.length?t:a}catch{return t}}function Zt(e,t){const n=oe(t);if(n)try{n.setItem(Ke,JSON.stringify({version:ie,...e}))}catch{}}function ue(e){return Ge(e).activeId||"default"}function Je(e,t){const n=Ge(t),r=n.profiles.length+1,a=(e||"").trim().slice(0,16)||`旅人${r}號`,s=`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`;return n.profiles.push({id:s,label:a,createdAt:Date.now()}),n.activeId=s,Zt(n,t),n}function On(e,t){const n=Ge(t);if(!n.profiles.some(r=>r.id===e))throw new Error("找不到該旅人檔案");return n.activeId=e,Zt(n,t),n}function J(e,t){return!t||t==="default"?e:`${e}_${t}`}function ye(e,t){const n=oe(t);if(!n)return;const r=J(Be,ue(n)),a={version:ie,savedAt:Date.now(),...e};n.setItem(r,JSON.stringify(a))}function Bn(e){const t=oe(e);if(!t)return null;try{const n=J(Be,ue(t)),r=t.getItem(n);if(!r)return null;const a=JSON.parse(r);return(a==null?void 0:a.version)!==ie||!(a!=null&&a.runState)?null:a}catch{return null}}function ot(e){const t=oe(e);if(!t)return;const n=J(Be,ue(t));t.removeItem(n)}function ne(e){const t={version:ie,muted:!1,fastEnemyTurn:!1,tutorialCompleted:!1},n=oe(e);if(!n)return t;try{const r=J(Ne,ue(n)),a=n.getItem(r);if(!a)return t;const s=JSON.parse(a);return(s==null?void 0:s.version)!==ie?t:{...t,...s}}catch{return t}}function He(e,t){const n=oe(t);if(!n)return;const r=J(Ne,ue(n));n.setItem(r,JSON.stringify({version:ie,...e}))}const Qt=((j==null?void 0:j.cards)||[]).map(e=>e.id),Yt=((ae==null?void 0:ae.relics)||[]).map(e=>e.id),Kt=["U1","U2","U3"];function Gn(e){var _,k,$,I;const t=oe(e);if(!t)return"";const n=ue(t);let r={version:1,batches:[],collectedCards:[],collectedRelics:[],stats:{runs:0,wins:0,bestLayer:0,endlessBestLayer:0}};try{const M=t.getItem(J("fenshuibian_unlocks_v1",n));M&&(r={...r,...JSON.parse(M)})}catch{}const a=new Set(r.collectedCards||[]);let s=0n;Qt.forEach((M,R)=>{a.has(M)&&(s|=1n<<BigInt(R))});const i=new Set(r.collectedRelics||[]);let d=0;Yt.forEach((M,R)=>{i.has(M)&&(d|=1<<R)});const c=new Set(r.batches||[]);let l=0;Kt.forEach((M,R)=>{c.has(M)&&(l|=1<<R)});const p=ne(t);p.muted&&(l|=8),p.fastEnemyTurn&&(l|=16),p.tutorialCompleted&&(l|=32);const o=Math.max(0,Number((_=r.stats)==null?void 0:_.runs)||0).toString(36).toUpperCase(),u=Math.max(0,Number((k=r.stats)==null?void 0:k.wins)||0).toString(36).toUpperCase(),h=Math.max(0,Number(($=r.stats)==null?void 0:$.bestLayer)||0).toString(36).toUpperCase(),f=Math.max(0,Number((I=r.stats)==null?void 0:I.endlessBestLayer)||0).toString(36).toUpperCase();return`FSB-${s.toString(36).toUpperCase()}-${l.toString(36).toUpperCase()}-${o}.${u}.${h}.${d.toString(36).toUpperCase()}.${f}`}function Vn(e,t){const n=oe(t);if(!n)throw new Error("無法存取本機儲存空間");const r=String(e||"").trim();if(!r)throw new Error("請輸入進度碼");if(r.toUpperCase().startsWith("FSB-")){const c=r.toUpperCase().split("-");if(c.length!==4)throw new Error("精簡進度碼格式錯誤");const l=BigInt(Pn(c[1])),p=parseInt(c[2],36),o=c[3].split(".");if(Number.isNaN(p)||o.length!==3&&o.length!==5)throw new Error("精簡進度碼格式錯誤");const u=Qt.filter((M,R)=>(l&1n<<BigInt(R))!==0n),h=o.length>=4&&parseInt(o[3],36)||0,f=Yt.filter((M,R)=>(h&1<<R)!==0),_=Kt.filter((M,R)=>(p&1<<R)!==0),k={runs:parseInt(o[0],36)||0,wins:parseInt(o[1],36)||0,bestLayer:parseInt(o[2],36)||0,endlessBestLayer:o.length>=5&&parseInt(o[4],36)||0},$=Je("匯入旅人",n),I=$.activeId;return n.setItem(J("fenshuibian_unlocks_v1",I),JSON.stringify({version:1,batches:_,collectedCards:u,collectedRelics:f,stats:k})),n.setItem(J(Ne,I),JSON.stringify({version:ie,muted:!!(p&8),fastEnemyTurn:!!(p&16),tutorialCompleted:!!(p&32)})),$}const a=decodeURIComponent(escape(atob(r))),s=JSON.parse(a);if((s==null?void 0:s.version)!==ie)throw new Error("進度碼版本不相容");const i=Je(`${s.label||"匯入旅人"}`,n),d=i.activeId;return s.run&&n.setItem(J(Be,d),s.run),s.unlocks&&n.setItem(J("fenshuibian_unlocks_v1",d),s.unlocks),s.settings&&n.setItem(J(Ne,d),s.settings),i}function Pn(e){let t=0n;for(const n of e.toLowerCase()){const r=parseInt(n,36);if(Number.isNaN(r))throw new Error("精簡進度碼包含無效字元");t=t*36n+BigInt(r)}return t}const Jt="fenshuibian_unlocks_v1",Te={U1:"首次擊敗菁英",U2:"首次抵達 Boss（進入第 10 層）",U3:"首次通關"};function X(e=typeof localStorage<"u"?localStorage:null){const t={version:1,batches:[],collectedCards:[],collectedRelics:[],stats:{runs:0,wins:0,bestLayer:0,endlessBestLayer:0}};if(!e)return t;try{const n=J(Jt,ue(e)),r=e.getItem(n);if(!r)return t;const a=JSON.parse(r);return Array.isArray(a==null?void 0:a.batches)?{...t,...a,collectedCards:Array.isArray(a.collectedCards)?a.collectedCards:[],collectedRelics:Array.isArray(a.collectedRelics)?a.collectedRelics:[],stats:{...t.stats,...a.stats||{}}}:t}catch{return t}}function Ve(e,t=typeof localStorage<"u"?localStorage:null){if(!t)return;const n=J(Jt,ue(t));t.setItem(n,JSON.stringify(e))}function Fn(e,t=typeof localStorage<"u"?localStorage:null){const n=X(t),r=new Set(n.collectedCards||[]);let a=!1;for(const s of e)s&&!r.has(s)&&(r.add(s),a=!0);return a&&(n.collectedCards=[...r],Ve(n,t)),n}function Wn(e,t=typeof localStorage<"u"?localStorage:null){const n=X(t),r=new Set(n.collectedRelics||[]);let a=!1;for(const s of e||[])s&&!r.has(s)&&(r.add(s),a=!0);return a&&(n.collectedRelics=[...r],Ve(n,t)),n}function ct(e,t,n=typeof localStorage<"u"?localStorage:null,r=!1){const a=X(n);return a.stats.runs=(a.stats.runs||0)+1,t&&(a.stats.wins=(a.stats.wins||0)+1),a.stats.bestLayer=Math.max(a.stats.bestLayer||0,e||0),r&&(a.stats.endlessBestLayer=Math.max(a.stats.endlessBestLayer||0,e||0)),Ve(a,n),a}function ze(e,t,n=typeof localStorage<"u"?localStorage:null){const r=X(n);if(r.batches.includes(e))return{unlockedNow:[],progress:r};r.batches.push(e);const a=t.filter(i=>i.unlock_batch===e),s=new Set(r.collectedCards||[]);for(const i of a)s.add(i.id);return r.collectedCards=[...s],Ve(r,n),{unlockedNow:a,progress:r}}function _e(e,t){return e.unlock_batch?((t==null?void 0:t.batches)||[]).includes(e.unlock_batch):!0}function jn(e,t,n=[]){if(!n||n.length===0)return[...t];let r=e^1367130551|0;const a=()=>{const c=de(r);return r=c.nextState,c.value},s=["canal_apprentice","canal_apprentice","purifier_acolyte","divert_chant","divert_chant","clear_spring","water_curtain"],i=[...n],d=[];for(let c=0;c<3;c++){const l=i.filter(u=>!d.includes(u)),p=l.length>0?l:i,o=p[Math.floor(a()*p.length)];d.push(o)}return[...s,...d]}function zt({seed:e,starterDeck:t,collectedCards:n=[]}){const r=jt(e),a=jn(e,t,n);return{mode:"standard",endlessCycle:1,totalLayer:0,seed:e|0,rngState:e^2654435769|0,faction:"purifier",heroHp:20,heroMaxHp:20,tickets:0,deck:a.map(s=>({id:s,upgraded:!1})),reserve:[],relics:[],nextBattleBonusWater:0,startedAt:Date.now(),map:r,currentLayer:0,currentNodeId:null}}function Zn({seed:e,starterDeck:t,collectedCards:n=[],startingRelicIds:r=[]}){const a=zt({seed:e,starterDeck:t,collectedCards:n});return a.mode="endless",a.endlessCycle=1,a.totalLayer=0,a.relics=[...new Set(r||[])],a}function Qn(e){return e.endlessCycle=(e.endlessCycle||1)+1,e.map=jt(e.seed+e.endlessCycle*7919|0),e.currentLayer=0,e.currentNodeId=null,Xt(e,5)}function Yn(e){const t=Math.round(e.heroMaxHp*.3),n=e.relics.includes("levee_map")?3:0,r=t+n,a=Math.min(r,e.heroMaxHp-e.heroHp);return e.heroHp+=a,a}function Kn(e,t){const n=e.deck[t];if(!n)throw new Error("Invalid card index");if(n.upgraded)throw new Error("Card is already upgraded");n.upgraded=!0}const Le=10;function Jn(e,t){if(Array.isArray(e.reserve)||(e.reserve=[]),e.deck.length<=Le)throw new Error(`出戰牌組至少需保留 ${Le} 張牌`);if(t<0||t>=e.deck.length)throw new Error("Invalid deck index");const[n]=e.deck.splice(t,1);e.reserve.push(n)}function zn(e,t){if(Array.isArray(e.reserve)||(e.reserve=[]),t<0||t>=e.reserve.length)throw new Error("Invalid reserve index");const[n]=e.reserve.splice(t,1);e.deck.push(n)}function Xt(e,t=2){const n=e.heroHp,r=Math.min(e.heroMaxHp,n+t);return e.heroHp=r,{healed:r-n,overflowTickets:0}}function Xn(e,t,n,r){let a=n.rngState;const s=()=>{const c=de(a);return a=c.nextState,c.value};let i;t?i=r.encounters.filter(c=>c.tier==="elite"):i=r.encounters.filter(c=>c.tier!=="elite"&&(c.floors||[]).includes(e)),i.length||(i=r.encounters.filter(c=>c.tier==="early"));const d=i[Math.floor(s()*i.length)];return n.rngState=a,d}function er(e,t,n,r,a){let s=e.rngState;const i=()=>{const f=de(s);return s=f.nextState,f.value};let d=t?30:15+Math.floor(i()*6);e.relics.includes("ticket_pouch")&&(d=Math.round(d*1.25));const c=new Set(e.deck.map(f=>n.find(_=>_.id===f.id)).filter(f=>f&&f.rarity==="epic").map(f=>f.id)),l=n.filter(f=>f.rarity!=="starter"&&_e(f,a)&&!(f.rarity==="epic"&&c.has(f.id))),p={common:l.filter(f=>f.rarity==="common"),rare:l.filter(f=>f.rarity==="rare"),epic:l.filter(f=>f.rarity==="epic")},o=[],u=new Set;for(let f=0;f<3;f++){const _=i()*100;let k=_<65?"common":_<92?"rare":"epic",$=p[k].filter(I=>!u.has(I.id));if($.length||($=l.filter(I=>!u.has(I.id))),$.length>0){const I=$[Math.floor(i()*$.length)];u.add(I.id),o.push(I)}}let h=[];return t&&(h=[...r.filter(k=>!e.relics.includes(k.id))].sort(()=>i()-.5).slice(0,3)),e.rngState=s,{tickets:d,cardChoices:o,relicChoices:h}}const tr={common:30,rare:50,epic:80},nr=120,rr=50;function We(e,t){return(t.relics||[]).includes("merchant_iou")?Math.round(e*.8):e}function ar(e,t,n,r){let a=e.rngState;const s=()=>{const f=de(a);return a=f.nextState,f.value},i=new Set(e.deck.map(f=>t.find(_=>_.id===f.id)).filter(f=>f&&f.rarity==="epic").map(f=>f.id)),d=t.filter(f=>f.rarity!=="starter"&&_e(f,r)&&!(f.rarity==="epic"&&i.has(f.id))),c=[],l=new Set,p=f=>{for(const _ of f){const k=d.filter($=>$.rarity===_&&!l.has($.id));if(k.length>0){const $=k[Math.floor(s()*k.length)];return l.add($.id),$}}return null};for(const f of[["common","rare","epic"],["rare","common","epic"],["epic","rare","common"]]){const _=p(f);_&&c.push(_)}const o=c.map(f=>({card:f,price:We(tr[f.rarity]||30,e),sold:!1})),u=n.filter(f=>!e.relics.includes(f.id)),h=u.length>0?{relic:u[Math.floor(s()*u.length)],price:We(nr,e),sold:!1}:null;return e.rngState=a,{cards:o,relicItem:h,removePrice:We(rr,e),removeUsed:!1}}function sr(e,t,n){const r=t.cards[n];if(!r||r.sold)throw new Error("Card not available");if(e.tickets<r.price)throw new Error("水票不足");e.tickets-=r.price,r.sold=!0,e.deck.push({id:r.card.id,upgraded:!1})}function ir(e,t){const n=t.relicItem;if(!n||n.sold)throw new Error("Relic not available");if(e.tickets<n.price)throw new Error("水票不足");e.tickets-=n.price,n.sold=!0,e.relics.push(n.relic.id)}function lr(e,t,n){if(t.removeUsed)throw new Error("Remove already used in this shop");if(e.deck.length<=1)throw new Error("Cannot remove last card");if(n<0||n>=e.deck.length)throw new Error("Invalid card index");if(e.tickets<t.removePrice)throw new Error("水票不足");e.tickets-=t.removePrice,t.removeUsed=!0,e.deck.splice(n,1)}function or(e,t){let n=e.rngState;const r=de(n);e.rngState=r.nextState;const a=Math.floor(r.value*t.length);return t[a]}function cr(e,t,n,{cardCatalog:r,unlockProgress:a}){let s=e.rngState;const i=()=>{const p=de(s);return s=p.nextState,p.value};let d="",c=null,l=!1;if(t==="dry_well"){if(n==="repair_well"){if(e.tickets<20)throw new Error("水票不足");e.tickets-=20,e.relics.includes("purify_pearl")?(e.tickets+=25,d="枯井湧出清泉（已持有淨水珠），轉售獲得 25 水票！"):(e.relics.push("purify_pearl"),d="修好枯井，獲得遺物「淨水珠」！")}else if(n==="explore_well")if(i()<.5){const p=r.filter(u=>u.rarity==="rare"&&_e(u,a)),o=p[Math.floor(i()*p.length)];e.deck.push({id:o.id,upgraded:!1}),d=`井底尋獲稀有卡「${o.name}」！`}else e.heroHp=Math.max(0,e.heroHp-4),l=e.heroHp<=0,d="井壁坍塌！損失 4 點生命。"}else if(t==="merchant_cart")if(n==="buy_water"){if(e.tickets<30)throw new Error("水票不足");e.tickets-=30,e.nextBattleBonusWater=(e.nextBattleBonusWater||0)+2,d="購得商會清水，下一場戰鬥起始水量 +2！"}else n==="rob_water"&&(c={encounterId:"merchant_convoy",doubleTickets:!0},d="商會護衛隊迎戰！");else if(t==="drifting_crate"){if(n==="open_crate")if(i()<.5){const p=r.filter(u=>u.rarity!=="starter"&&_e(u,a)),o=p[Math.floor(i()*p.length)];e.deck.push({id:o.id,upgraded:!1}),d=`打開木箱，獲得卡牌「${o.name}」！`}else e.tickets+=25,d="打開木箱，獲得 25 水票！";else if(n==="release_crate"){const p=Math.min(4,e.heroMaxHp-e.heroHp);e.heroHp+=p,d=`放走木箱，心境平靜，回復 ${p} 點生命。`}}else if(t==="old_keeper")if(n==="listen_story"){const p=e.deck.map((o,u)=>o.upgraded?-1:u).filter(o=>o>=0);if(p.length===0)d="你的牌組已全部升級完成。";else{const o=p[Math.floor(i()*p.length)];e.deck[o].upgraded=!0;const u=r.find(h=>h.id===e.deck[o].id);d=`聽老守渠人講古，升級了「${(u==null?void 0:u.name)||e.deck[o].id}＋」！`}}else n==="invite_companion"&&(e.deck.push({id:"old_master_shen_yuan",upgraded:!1}),e.heroMaxHp=Math.max(1,e.heroMaxHp-3),e.heroHp=Math.min(e.heroHp,e.heroMaxHp),d="老渠主同行！牌組加入「老渠主・沈淵」，生命上限 -3。");else throw new Error(`Unknown event: ${t}`);return e.rngState=s,{message:d,startBattle:c,heroDied:l}}const dr=[293.66,329.63,392,440,493.88,587.33,659.25],ur=[0,2,3,5,4,3,2,1,0,2,4,3,2,1,0,-1],pr=[0,2,4,5,4,2,3,1,0,4,5,6,5,4,2,1];class fr{constructor(){this.ctx=null,this.muted=!1,this.initialized=!1,this.bgmTimer=null,this.bgmStep=0,this.bgmMode="ambient"}setBgmMode(t){const n=t==="battle"?"battle":"ambient";this.bgmMode!==n&&(this.bgmMode=n,this.bgmStep=0,!this.muted&&this.initialized&&(this.stopBgm(),this.startBgm()))}setMuted(t){this.muted=!!t,this.muted?this.stopBgm():this.initialized&&this.startBgm()}initOnFirstGesture(){if(this.initialized)return;this.initialized=!0;const t=()=>{const n=this._getOrCreateCtx();n&&n.state==="suspended"?n.resume().then(()=>{this.muted||this.startBgm()}).catch(()=>{}):this.muted||this.startBgm()};window.addEventListener("pointerdown",t,{once:!0}),window.addEventListener("touchstart",t,{once:!0,passive:!0}),window.addEventListener("touchend",t,{once:!0,passive:!0}),window.addEventListener("click",t,{once:!0}),window.addEventListener("keydown",t,{once:!0})}_getOrCreateCtx(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx}_withCtx(t){if(this.muted)return;const n=this._getOrCreateCtx();n&&(n.state==="suspended"?n.resume().then(()=>t(n)).catch(()=>{}):t(n))}startBgm(){if(this.muted||this.bgmTimer||typeof window>"u")return;const t=this.bgmMode==="battle",n=t?360:850,r=()=>{if(this.muted)return;const a=t?pr:ur,s=this.bgmStep,i=a[s%a.length];this.bgmStep+=1,i>=0&&this._withCtx(d=>{const c=d.currentTime,l=dr[i],p=d.createOscillator(),o=d.createBiquadFilter(),u=d.createGain();if(p.type=t?"sawtooth":"triangle",p.frequency.setValueAtTime(l,c),o.type="lowpass",o.frequency.setValueAtTime(t?1500:1800,c),u.gain.setValueAtTime(.001,c),u.gain.linearRampToValueAtTime(t?.14:.22,c+.03),u.gain.exponentialRampToValueAtTime(.001,c+(t?.42:1.3)),p.connect(o).connect(u).connect(d.destination),p.start(c),p.stop(c+(t?.45:1.35)),t){if(s%2===0){const h=d.createOscillator(),f=d.createGain();h.type="sine",h.frequency.setValueAtTime(s%4===0?115:85,c),h.frequency.exponentialRampToValueAtTime(42,c+.16),f.gain.setValueAtTime(s%4===0?.24:.14,c),f.gain.exponentialRampToValueAtTime(.001,c+.18),h.connect(f).connect(d.destination),h.start(c),h.stop(c+.19)}}else if(s%2===1){const h=d.createOscillator(),f=d.createGain();h.type="sine",h.frequency.setValueAtTime(l*.5,c),f.gain.setValueAtTime(.001,c),f.gain.linearRampToValueAtTime(.09,c+.08),f.gain.exponentialRampToValueAtTime(.001,c+1.45),h.connect(f).connect(d.destination),h.start(c),h.stop(c+1.5)}})};r(),this.bgmTimer=window.setInterval(r,n)}stopBgm(){this.bgmTimer&&typeof window<"u"&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null)}playWater(){this._withCtx(t=>{const n=t.currentTime,r=t.createOscillator(),a=t.createGain();r.type="sine",r.frequency.setValueAtTime(320,n),r.frequency.exponentialRampToValueAtTime(760,n+.14),a.gain.setValueAtTime(.28,n),a.gain.exponentialRampToValueAtTime(.001,n+.24),r.connect(a).connect(t.destination),r.start(n),r.stop(n+.25);const s=Math.floor(t.sampleRate*.16),i=t.createBuffer(1,s,t.sampleRate),d=i.getChannelData(0);for(let o=0;o<s;o++)d[o]=(Math.random()*2-1)*(1-o/s);const c=t.createBufferSource();c.buffer=i;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(900,n),l.frequency.exponentialRampToValueAtTime(450,n+.16);const p=t.createGain();p.gain.setValueAtTime(.2,n),p.gain.exponentialRampToValueAtTime(.001,n+.16),c.connect(l).connect(p).connect(t.destination),c.start(n)})}playPaper(){this._withCtx(t=>{const n=t.currentTime,r=Math.floor(t.sampleRate*.1),a=t.createBuffer(1,r,t.sampleRate),s=a.getChannelData(0);for(let l=0;l<r;l++)s[l]=(Math.random()*2-1)*(1-l/r);const i=t.createBufferSource();i.buffer=a;const d=t.createBiquadFilter();d.type="bandpass",d.frequency.value=1600;const c=t.createGain();c.gain.setValueAtTime(.26,n),c.gain.exponentialRampToValueAtTime(.001,n+.1),i.connect(d).connect(c).connect(t.destination),i.start(n)})}playSummon(){this._withCtx(t=>{const n=t.currentTime,r=t.createOscillator(),a=t.createGain();r.type="sine",r.frequency.setValueAtTime(140,n),r.frequency.exponentialRampToValueAtTime(60,n+.16),a.gain.setValueAtTime(.32,n),a.gain.exponentialRampToValueAtTime(.001,n+.2),r.connect(a).connect(t.destination),r.start(n),r.stop(n+.21);const s=t.createOscillator(),i=t.createGain();s.type="sine",s.frequency.setValueAtTime(587.33,n+.04),i.gain.setValueAtTime(.16,n+.04),i.gain.exponentialRampToValueAtTime(.001,n+.26),s.connect(i).connect(t.destination),s.start(n+.04),s.stop(n+.28)})}playAttack(){this._withCtx(t=>{const n=t.currentTime,r=t.createOscillator(),a=t.createGain();r.type="sawtooth",r.frequency.setValueAtTime(420,n),r.frequency.exponentialRampToValueAtTime(130,n+.12),a.gain.setValueAtTime(.22,n),a.gain.exponentialRampToValueAtTime(.001,n+.14),r.connect(a).connect(t.destination),r.start(n),r.stop(n+.15)})}playDamage(){this._withCtx(t=>{const n=t.currentTime,r=t.createOscillator(),a=t.createGain();r.type="triangle",r.frequency.setValueAtTime(175,n),r.frequency.exponentialRampToValueAtTime(45,n+.18),a.gain.setValueAtTime(.36,n),a.gain.exponentialRampToValueAtTime(.001,n+.2),r.connect(a).connect(t.destination),r.start(n),r.stop(n+.21)})}playDeath(){this._withCtx(t=>{const n=t.currentTime,r=t.createOscillator(),a=t.createGain();r.type="sine",r.frequency.setValueAtTime(240,n),r.frequency.exponentialRampToValueAtTime(55,n+.34),a.gain.setValueAtTime(.3,n),a.gain.exponentialRampToValueAtTime(.001,n+.36),r.connect(a).connect(t.destination),r.start(n),r.stop(n+.38)})}playCleanse(){this._withCtx(t=>{const n=t.currentTime;[523.25,659.25,783.99].forEach((r,a)=>{const s=t.createOscillator(),i=t.createGain();s.type="sine",s.frequency.setValueAtTime(r,n+a*.05),i.gain.setValueAtTime(.2,n+a*.05),i.gain.exponentialRampToValueAtTime(.001,n+a*.05+.3),s.connect(i).connect(t.destination),s.start(n+a*.05),s.stop(n+a*.05+.32)})})}playUnlock(){this._withCtx(t=>{const n=t.currentTime;[392,493.88,587.33,783.99].forEach((r,a)=>{const s=t.createOscillator(),i=t.createGain();s.type="sine",s.frequency.setValueAtTime(r,n+a*.09),i.gain.setValueAtTime(.24,n+a*.09),i.gain.exponentialRampToValueAtTime(.001,n+a*.09+.45),s.connect(i).connect(t.destination),s.start(n+a*.09),s.stop(n+a*.09+.48)})})}}const O=new fr,Ce={north:"北渠",mid:"中渠",south:"南渠"},hr=new Set(["attack","switch_lane_attack","attack_and_heal_core","three_blade_split","breach_charge"]);function Xe(e,t,n=!1){var r,a;if(!(!t||t.length===0)){for(const s of t)if(s.type==="WATER_DIVERTED"){O.playWater();const i=e.querySelector(`.lane-row[data-lane="${s.lane}"]`);i&&(i.classList.add("anim-water-surge"),setTimeout(()=>i.classList.remove("anim-water-surge"),n?280:540))}else if(s.type==="WATER_LEVEL_CHANGED"){const i=(s.to??0)-(s.from??0),d=e.querySelector(`.lane-row[data-lane="${s.lane}"]`);if(d&&i!==0){const c=i>0?"anim-water-surge":"anim-water-drain";i>0&&O.playWater(),d.classList.add(c),setTimeout(()=>d.classList.remove(c),n?280:540);const l=d.querySelector(".lane-controls");l&&pe(l,i>0?`💧 水位 +${i} (${s.to}/3)`:`💨 水位 ${i} (${s.to}/3)`,i>0?"water-up":"water-down")}}else if(s.type==="CARD_PLAYED")O.playPaper();else if(s.type==="UNIT_SUMMONED")O.playSummon();else if(s.type==="UNIT_DIED"){O.playDeath();const i=s.side==="player"?`[data-player-slot="${s.lane}:${s.slot}"]`:`[data-enemy-slot="${s.lane}:${s.slot}"]`,d=e.querySelector(i);d&&(d.classList.add("anim-unit-died"),pe(d,`💀 ${s.name||"單位"} 陣亡`,"death"),setTimeout(()=>d.classList.remove("anim-unit-died"),n?450:850)),mr(e,`💀 ${Ce[s.lane]||""} ${s.side==="player"?"我方":"敵方"}「${s.name||"單位"}」陣亡！`,s.side==="player"?"player":"enemy")}else if(s.type==="ENEMY_INTENT_EXECUTED"){if(hr.has((r=s.intent)==null?void 0:r.type)){O.playAttack();const i=e.querySelector(`[data-enemy-unit="${s.lane}:${s.slot}"]`);i&&(i.classList.add("anim-lunge-left"),setTimeout(()=>i.classList.remove("anim-lunge-left"),n?240:440));const d=((a=s.intent)==null?void 0:a.targetLane)||s.lane,c=e.querySelector(`.lane-row[data-lane="${d}"]`);c&&(c.classList.add("anim-enemy-strike"),setTimeout(()=>c.classList.remove("anim-enemy-strike"),n?240:440))}}else if(s.type==="LANE_CLEANSED"){O.playCleanse();const i=e.querySelector(`.lane-row[data-lane="${s.lane}"]`);i&&(i.classList.add("anim-cleanse-aura"),setTimeout(()=>i.classList.remove("anim-cleanse-aura"),n?280:520))}else if(s.type==="FLOOD_TRIGGERED"){O.playWater();const i=e.querySelector(`.lane-row[data-lane="${s.lane}"]`);i&&(i.classList.add("anim-flood-wave"),setTimeout(()=>i.classList.remove("anim-flood-wave"),n?280:550))}else if(s.type==="UNIT_ATTACKED"){O.playAttack();const i=e.querySelector(`[data-player-unit="${s.lane}:${s.slot}"]`);i&&(i.classList.add("anim-lunge-right"),setTimeout(()=>i.classList.remove("anim-lunge-right"),n?220:400))}else if(s.type==="UNIT_DAMAGED"){O.playDamage();const i=s.side==="player"?`[data-player-unit="${s.lane}:${s.slot}"]`:`[data-enemy-unit="${s.lane}:${s.slot}"]`,d=e.querySelector(i);d&&(d.classList.add("anim-hit-shake"),je(d),pe(d,`-${s.amount}`,"dmg"),setTimeout(()=>d.classList.remove("anim-hit-shake"),n?240:420))}else if(s.type==="UNIT_HEALED"){const i=e.querySelector(`[data-player-unit="${s.lane}:${s.slot}"]`);i&&pe(i,`+${s.amount}`,"heal")}else if(s.type==="UNIT_BUFFED"){const i=e.querySelector(`[data-player-unit="${s.lane}:${s.slot}"]`);i&&pe(i,`+${s.hpDelta} 血`,"heal")}else if(s.type==="CORE_DAMAGED"){O.playDamage();const i=e.querySelector("[data-core-target]"),d=(i==null?void 0:i.querySelector(".portrait-frame, .core-art-wrap"))||i;i&&(i.classList.add("anim-hit-shake"),setTimeout(()=>i.classList.remove("anim-hit-shake"),n?240:420)),d&&(je(d),pe(d,`-${s.amount}`,"dmg"))}else if(s.type==="HERO_DAMAGED"){O.playDamage();const i=e.querySelector("[data-hero-target]"),d=(i==null?void 0:i.querySelector(".portrait-frame"))||i;i&&(i.classList.add("anim-hit-shake"),setTimeout(()=>i.classList.remove("anim-hit-shake"),n?240:420)),d&&(je(d),pe(d,`-${s.amount}`,"dmg"))}}}function je(e){const t=document.createElement("div");t.className="impact-slash",e.appendChild(t),setTimeout(()=>t.remove(),420)}function pe(e,t,n){const r=document.createElement("div");r.className=`float-num ${n}`,r.textContent=t,e.appendChild(r),setTimeout(()=>r.remove(),n==="death"?1100:580)}function mr(e,t,n){const r=e.querySelector(".battle-root")||e,a=r.querySelector(".death-toast-banner");a&&a.remove();const s=document.createElement("div");s.className=`death-toast-banner death-${n}`,s.textContent=t,r.appendChild(s),setTimeout(()=>s.remove(),1800)}function yr(e){var i,d;const t=e.find(c=>c.type==="FLOOD_TRIGGERED");if(t)return`🌊 ${Ce[t.lane]||""}洪流結算 → 對${t.targetType==="core"?"敵方水閘":"敵方前排"}造成 ${t.amount} 傷`;const n=e.find(c=>c.type==="HIGH_TIDE_TRIGGERED");if(n)return`🌊 漲潮結算：全水道 +1 水，敵方水閘 -${n.coreDamage} 血`;const r=e.find(c=>c.type==="ENEMY_INTENT_EXECUTED");if(r){const c=Ce[((i=r.intent)==null?void 0:i.targetLane)||r.lane]||"",l=e.find(o=>o.type==="UNIT_DAMAGED"||o.type==="HERO_DAMAGED"),p=l?`（造成 ${l.amount} 傷）`:"";return`⚔ ${c}敵方行動：${((d=r.intent)==null?void 0:d.label)||"行動"}${p}`}const a=e.find(c=>c.type==="UNIT_DAMAGED"&&c.source==="pollution");if(a)return`☠️ ${Ce[a.lane]||""}污染結算：我方單位受 ${a.amount} 傷`;const s=e.find(c=>c.type==="HERO_HEALED");return s?`💧 涓流滋養：沈清回復 +${s.amount} 血`:""}function br(e){const t=[];let n=[];const r=()=>{n.length>0&&(t.push(n),n=[])};for(const a of e)a.type==="ENEMY_INTENT_EXECUTED"||a.type==="FLOOD_TRIGGERED"||a.type==="HIGH_TIDE_TRIGGERED"||a.type==="UNIT_DAMAGED"&&a.source==="pollution"||a.type==="HERO_HEALED"?(r(),n.push(a)):a.type==="TURN_STARTED"||a.type==="BATTLE_ENDED"?(r(),t.push([a])):n.push(a);return r(),t}function vr(e,t,n=!1,r,a){const s=br(t||[]);if(s.length<=1){Xe(e,t,n),a&&a();return}const i=n?220:520;let d=0;function c(){if(d>=s.length){a&&a();return}const l=s[d++],p=yr(l);r&&r(l,p),Xe(e,l,n);const o=p?i:Math.round(i*.45);setTimeout(c,o)}c()}function gr(e){const t=e.parentElement;if(t&&!t.querySelector(".viewport-backdrop")){const n=document.createElement("div");n.className="viewport-backdrop",n.innerHTML=`
      <div class="vp-mist vp-mist-1"></div>
      <div class="vp-mist vp-mist-2"></div>
    `,t.insertBefore(n,e)}}function Ie(){return`
    <div class="stage-ambient" aria-hidden="true">
      <svg class="ambient-mountains" viewBox="0 0 1280 220" preserveAspectRatio="none">
        <path d="M0,220 L0,140 Q140,60 290,130 T610,115 T940,145 T1280,95 L1280,220 Z" fill="rgba(44,39,33,0.06)"/>
        <path d="M0,220 L0,170 Q210,110 420,165 T860,150 T1280,160 L1280,220 Z" fill="rgba(43,110,125,0.07)"/>
      </svg>
      <div class="ambient-cloud cloud-a"></div>
      <div class="ambient-cloud cloud-b"></div>
      <span class="water-mote m1"></span>
      <span class="water-mote m2"></span>
      <span class="water-mote m3"></span>
      <span class="water-mote m4"></span>
      <span class="water-mote m5"></span>
      <span class="water-mote m6"></span>
    </div>
  `}const _r={canal_child:`
    <path d="M0,48 Q30,38 60,44 T120,42 L120,60 L0,60 Z" fill="#2b6e7d" opacity="0.45"/>
    <circle cx="48" cy="24" r="7" fill="#231f1b"/>
    <path d="M40,46 L46,30 L54,30 L58,46 Z" fill="#2b6e7d"/>
    <line x1="56" y1="22" x2="82" y2="52" stroke="#5a452c" stroke-width="3" stroke-linecap="round"/>
    <path d="M72,38 Q88,30 105,36" stroke="#2b6e7d" stroke-width="2" fill="none"/>
  `,purifying_rain:`
    <path d="M10,14 Q35,4 60,12 Q85,5 110,15" stroke="#231f1b" stroke-width="3" fill="none" opacity="0.6"/>
    <line x1="25" y1="18" x2="20" y2="36" stroke="#2b6e7d" stroke-width="2"/>
    <line x1="48" y1="16" x2="43" y2="38" stroke="#2b6e7d" stroke-width="2"/>
    <line x1="72" y1="18" x2="67" y2="38" stroke="#2b6e7d" stroke-width="2"/>
    <line x1="95" y1="16" x2="90" y2="36" stroke="#2b6e7d" stroke-width="2"/>
    <ellipse cx="60" cy="48" rx="22" ry="6" fill="#2b6e7d" opacity="0.5"/>
    <path d="M52,46 Q60,34 68,46 Z" fill="#f8f3e8" stroke="#2b6e7d" stroke-width="1.5"/>
  `,torrent_impact:`
    <path d="M0,44 Q25,18 55,34 T115,24 L120,60 L0,60 Z" fill="#1c657a" opacity="0.75"/>
    <path d="M15,38 Q45,14 75,28" stroke="#f8f3e8" stroke-width="2.5" fill="none"/>
    <circle cx="88" cy="22" r="5" fill="#2b6e7d" opacity="0.6"/>
    <circle cx="98" cy="14" r="3" fill="#2b6e7d" opacity="0.5"/>
  `,heart_of_drought:`
    <path d="M0,38 L35,34 L65,42 L120,36 L120,60 L0,60 Z" fill="#8b7355" opacity="0.45"/>
    <path d="M22,40 L34,52 L28,58 M62,42 L54,55 M88,38 L96,54" stroke="#3a2e21" stroke-width="2" fill="none"/>
    <circle cx="60" cy="22" r="10" fill="none" stroke="#a8322d" stroke-width="2.5"/>
    <path d="M55,22 L65,22 M60,17 L60,27" stroke="#a8322d" stroke-width="2"/>
  `,waterwheel:`
    <path d="M0,48 Q60,42 120,48 L120,60 L0,60 Z" fill="#2b6e7d" opacity="0.55"/>
    <circle cx="60" cy="30" r="18" fill="none" stroke="#4a3723" stroke-width="3.5"/>
    <circle cx="60" cy="30" r="4" fill="#4a3723"/>
    <line x1="60" y1="12" x2="60" y2="48" stroke="#4a3723" stroke-width="2"/>
    <line x1="42" y1="30" x2="78" y2="30" stroke="#4a3723" stroke-width="2"/>
    <line x1="47" y1="17" x2="73" y2="43" stroke="#4a3723" stroke-width="2"/>
    <line x1="73" y1="17" x2="47" y2="43" stroke="#4a3723" stroke-width="2"/>
  `,counterflow_boat:`
    <path d="M0,46 L120,46 L120,60 L0,60 Z" fill="#9c8a72" opacity="0.35"/>
    <path d="M26,42 Q60,52 94,42 L84,48 L36,48 Z" fill="#231f1b"/>
    <line x1="60" y1="42" x2="60" y2="14" stroke="#231f1b" stroke-width="2.5"/>
    <path d="M60,15 Q78,24 62,36 Z" fill="#f8f3e8" stroke="#231f1b" stroke-width="1.5"/>
  `,flood_priest:`
    <path d="M0,40 Q30,24 60,36 T120,28 L120,60 L0,60 Z" fill="#1c657a" opacity="0.65"/>
    <circle cx="58" cy="18" r="6" fill="#231f1b"/>
    <path d="M46,44 L54,24 L64,24 L72,44 Z" fill="#2b6e7d"/>
    <circle cx="80" cy="20" r="5" fill="#c6922c" opacity="0.85"/>
  `,divert_decree:`
    <rect x="34" y="10" width="52" height="40" rx="3" fill="#f8f3e8" stroke="#c6922c" stroke-width="2.5"/>
    <path d="M44,24 Q60,16 76,24 M44,34 Q60,26 76,34" stroke="#2b6e7d" stroke-width="2.5" fill="none"/>
    <rect x="70" y="34" width="10" height="10" fill="#a8322d"/>
  `,nourish_earth:`
    <path d="M0,46 Q60,36 120,46 L120,60 L0,60 Z" fill="#4f6b47" opacity="0.45"/>
    <path d="M24,18 Q40,34 52,46" stroke="#2b6e7d" stroke-width="3" fill="none"/>
    <path d="M96,18 Q80,34 68,46" stroke="#2b6e7d" stroke-width="3" fill="none"/>
    <circle cx="60" cy="44" r="6" fill="#2b6e7d"/>
  `,master_purifier:`
    <circle cx="60" cy="18" r="7" fill="#231f1b"/>
    <path d="M44,52 L54,26 L66,26 L76,52 Z" fill="#2b6e7d"/>
    <circle cx="60" cy="30" r="22" fill="none" stroke="#c6922c" stroke-width="2" stroke-dasharray="4 3"/>
    <path d="M20,48 Q60,40 100,48" stroke="#2b6e7d" stroke-width="2.5" fill="none"/>
  `,levee_colossus:`
    <rect x="38" y="12" width="44" height="42" rx="4" fill="#4a453d"/>
    <rect x="46" y="20" width="10" height="6" fill="#2b6e7d"/>
    <rect x="64" y="20" width="10" height="6" fill="#2b6e7d"/>
    <path d="M10,50 Q60,44 110,50" stroke="#2b6e7d" stroke-width="3" fill="none"/>
  `,all_canals_one:`
    <path d="M0,18 Q60,12 120,18" stroke="#2b6e7d" stroke-width="4" fill="none"/>
    <path d="M0,32 Q60,26 120,32" stroke="#1c657a" stroke-width="5" fill="none"/>
    <path d="M0,46 Q60,40 120,46" stroke="#2b6e7d" stroke-width="4" fill="none"/>
    <circle cx="60" cy="30" r="12" fill="#c6922c" opacity="0.75"/>
  `,old_master_shen_yuan:`
    <circle cx="60" cy="18" r="7" fill="#231f1b"/>
    <path d="M55,24 Q60,34 65,24" stroke="#f8f3e8" stroke-width="3" fill="none"/>
    <path d="M42,54 L52,25 L68,25 L78,54 Z" fill="#1b4d58"/>
    <line x1="84" y1="12" x2="84" y2="54" stroke="#c6922c" stroke-width="3"/>
    <circle cx="84" cy="12" r="4" fill="#c6922c"/>
  `,water_carrier:`
    <circle cx="58" cy="18" r="6" fill="#231f1b"/>
    <path d="M50,48 L55,25 L63,25 L68,48 Z" fill="#5a5245"/>
    <line x1="30" y1="26" x2="88" y2="26" stroke="#4a3723" stroke-width="2.5"/>
    <rect x="28" y="30" width="12" height="14" fill="#2b6e7d"/>
    <rect x="78" y="30" width="12" height="14" fill="#2b6e7d"/>
  `,blacksmith_apprentice:`
    <circle cx="52" cy="18" r="6" fill="#231f1b"/>
    <path d="M44,48 L48,25 L58,25 L62,48 Z" fill="#3a352f"/>
    <rect x="66" y="36" width="22" height="12" fill="#231f1b"/>
    <line x1="58" y1="24" x2="76" y2="34" stroke="#a8322d" stroke-width="3"/>
  `,traveling_doctor:`
    <circle cx="56" cy="18" r="6" fill="#231f1b"/>
    <path d="M46,50 L52,25 L62,25 L68,50 Z" fill="#4f6b47"/>
    <circle cx="76" cy="34" r="7" fill="#c6922c" opacity="0.8"/>
  `,night_watchman:`
    <circle cx="50" cy="18" r="6" fill="#231f1b"/>
    <path d="M42,50 L47,25 L55,25 L60,50 Z" fill="#2c2721"/>
    <line x1="62" y1="16" x2="86" y2="38" stroke="#4a3723" stroke-width="2.5"/>
    <circle cx="24" cy="16" r="6" fill="#c6922c" opacity="0.6"/>
  `,fisherman:`
    <path d="M44,20 L60,10 L76,20 Z" fill="#7a6342"/>
    <path d="M50,46 L55,22 L65,22 L70,46 Z" fill="#3a4a4e"/>
    <path d="M0,48 Q60,40 120,48 L120,60 L0,60 Z" fill="#2b6e7d" opacity="0.55"/>
  `,escort_guard:`
    <circle cx="56" cy="18" r="6" fill="#231f1b"/>
    <path d="M44,50 L50,24 L62,24 L68,50 Z" fill="#5a3b2e"/>
    <line x1="68" y1="14" x2="88" y2="44" stroke="#231f1b" stroke-width="3"/>
  `,mechanism_artisan:`
    <circle cx="52" cy="18" r="6" fill="#231f1b"/>
    <path d="M44,50 L48,25 L58,25 L62,50 Z" fill="#6b563c"/>
    <circle cx="80" cy="32" r="11" fill="none" stroke="#c6922c" stroke-width="3" stroke-dasharray="5 3"/>
  `,tavern_keeper:`
    <circle cx="56" cy="18" r="6" fill="#231f1b"/>
    <path d="M44,50 L50,25 L64,25 L70,50 Z" fill="#7a422d"/>
    <ellipse cx="82" cy="38" rx="9" ry="11" fill="#8c6d46"/>
  `,storyteller:`
    <circle cx="58" cy="18" r="6" fill="#231f1b"/>
    <path d="M48,50 L53,25 L64,25 L69,50 Z" fill="#4a453d"/>
    <path d="M72,26 Q86,18 90,30 Q80,36 72,26 Z" fill="#f8f3e8" stroke="#231f1b" stroke-width="1.5"/>
  `,old_apothecary:`
    <circle cx="56" cy="18" r="6" fill="#231f1b"/>
    <path d="M46,50 L52,25 L62,25 L68,50 Z" fill="#425a3a"/>
    <rect x="74" y="34" width="14" height="10" rx="2" fill="#8b7355"/>
  `,linbian_militia:`
    <circle cx="42" cy="20" r="5" fill="#231f1b"/>
    <circle cx="62" cy="18" r="6" fill="#231f1b"/>
    <circle cx="82" cy="20" r="5" fill="#231f1b"/>
    <path d="M34,50 L42,26 L50,50 M52,50 L62,24 L72,50 M74,50 L82,26 L90,50" fill="#2b6e7d"/>
  `,pump_guardian:`
    <rect x="42" y="14" width="36" height="38" rx="4" fill="#3a352f"/>
    <circle cx="60" cy="30" r="9" fill="#2b6e7d"/>
    <path d="M16,46 Q60,36 104,46" stroke="#2b6e7d" stroke-width="3" fill="none"/>
  `,water_thief:`
    <circle cx="56" cy="18" r="6" fill="#a8322d"/>
    <path d="M46,50 L52,25 L62,25 L68,50 Z" fill="#231f1b"/>
    <rect x="72" y="34" width="12" height="13" fill="#2b6e7d"/>
  `,canal_rusher:`
    <circle cx="64" cy="18" r="6" fill="#a8322d"/>
    <path d="M44,50 L58,24 L70,24 L76,50 Z" fill="#3a2321"/>
    <line x1="20" y1="28" x2="46" y2="28" stroke="#a8322d" stroke-width="2.5"/>
    <line x1="26" y1="36" x2="48" y2="36" stroke="#a8322d" stroke-width="2"/>
  `,pollution_thrower:`
    <circle cx="54" cy="18" r="6" fill="#4f6b47"/>
    <path d="M44,50 L50,25 L60,25 L66,50 Z" fill="#2f3b2c"/>
    <circle cx="80" cy="22" r="8" fill="#4f6b47" opacity="0.8"/>
  `,merchant_mercenary:`
    <circle cx="58" cy="18" r="6" fill="#231f1b"/>
    <path d="M44,50 L50,24 L66,24 L72,50 Z" fill="#8c6d2f"/>
    <line x1="76" y1="12" x2="76" y2="52" stroke="#231f1b" stroke-width="3"/>
  `,hoarder_carter:`
    <circle cx="46" cy="20" r="6" fill="#231f1b"/>
    <rect x="56" y="26" width="32" height="16" fill="#7a6342"/>
    <circle cx="64" cy="46" r="7" fill="none" stroke="#231f1b" stroke-width="3"/>
    <circle cx="82" cy="46" r="7" fill="none" stroke="#231f1b" stroke-width="3"/>
  `,leech_swarm:`
    <path d="M24,38 Q42,24 58,38 T94,36" stroke="#425a3a" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M32,48 Q50,36 68,48 T98,46" stroke="#231f1b" stroke-width="4" fill="none" stroke-linecap="round"/>
  `,drought_walker:`
    <circle cx="60" cy="16" r="6" fill="#6b563c"/>
    <path d="M48,50 L54,24 L66,24 L72,50 Z" fill="#5a452c"/>
    <path d="M18,52 L34,46 L50,54 M76,52 L92,46 L104,54" stroke="#8b7355" stroke-width="2" fill="none"/>
  `,iron_gate_guard:`
    <rect x="34" y="12" width="52" height="42" fill="#3a352f" stroke="#1e1b18" stroke-width="2"/>
    <line x1="48" y1="12" x2="48" y2="54" stroke="#666" stroke-width="2"/>
    <line x1="60" y1="12" x2="60" y2="54" stroke="#666" stroke-width="2"/>
    <line x1="72" y1="12" x2="72" y2="54" stroke="#666" stroke-width="2"/>
  `,abacus_liu:`
    <circle cx="50" cy="18" r="6" fill="#231f1b"/>
    <path d="M40,50 L46,25 L56,25 L62,50 Z" fill="#c6922c"/>
    <rect x="66" y="22" width="28" height="22" fill="#4a3723" stroke="#c6922c" stroke-width="2"/>
    <line x1="68" y1="29" x2="92" y2="29" stroke="#f8f3e8" stroke-width="1.5"/>
    <line x1="68" y1="37" x2="92" y2="37" stroke="#f8f3e8" stroke-width="1.5"/>
  `,wave_turner:`
    <path d="M0,44 Q35,24 65,38 T120,30 L120,60 L0,60 Z" fill="#2b6e7d" opacity="0.6"/>
    <circle cx="62" cy="16" r="6" fill="#a8322d"/>
    <path d="M50,40 L58,22 L68,22 L74,40 Z" fill="#231f1b"/>
    <path d="M74,18 L92,28" stroke="#a8322d" stroke-width="3"/>
  `,enemy_sluice_gate:`
    <rect x="20" y="6" width="14" height="44" fill="#3a352f" stroke="#1e1b18" stroke-width="2"/>
    <rect x="86" y="6" width="14" height="44" fill="#3a352f" stroke="#1e1b18" stroke-width="2"/>
    <rect x="34" y="14" width="52" height="28" fill="#5a452c" stroke="#231f1b" stroke-width="2"/>
    <line x1="46" y1="14" x2="46" y2="42" stroke="#231f1b" stroke-width="2"/>
    <line x1="60" y1="14" x2="60" y2="42" stroke="#231f1b" stroke-width="2"/>
    <line x1="74" y1="14" x2="74" y2="42" stroke="#231f1b" stroke-width="2"/>
    <line x1="34" y1="10" x2="86" y2="10" stroke="#a8322d" stroke-width="3"/>
    <path d="M0,46 Q30,38 60,46 T120,44 L120,56 L0,56 Z" fill="#2b6e7d" opacity="0.65"/>
  `,rest_canal:`
    <path d="M0,46 Q60,38 120,46 L120,56 L0,56 Z" fill="#2b6e7d" opacity="0.5"/>
    <path d="M22,44 L36,22 L50,44 Z" fill="#6b563c" stroke="#231f1b" stroke-width="1.5"/>
    <circle cx="82" cy="36" r="10" fill="none" stroke="#c6922c" stroke-width="2.5"/>
    <path d="M78,42 Q82,30 86,42 Z" fill="#a8322d" opacity="0.85"/>
    <line x1="66" y1="18" x2="66" y2="46" stroke="#4a3723" stroke-width="2"/>
    <circle cx="66" cy="16" r="4" fill="#2b6e7d"/>
  `,dry_well:`
    <path d="M0,46 L120,46 L120,56 L0,56 Z" fill="#8b7355" opacity="0.4"/>
    <ellipse cx="60" cy="38" rx="22" ry="8" fill="#231f1b"/>
    <rect x="38" y="34" width="44" height="14" fill="#6b563c" stroke="#231f1b" stroke-width="1.5"/>
    <line x1="42" y1="14" x2="42" y2="38" stroke="#4a3723" stroke-width="2"/>
    <line x1="78" y1="14" x2="78" y2="38" stroke="#4a3723" stroke-width="2"/>
    <path d="M36,16 L60,6 L84,16 Z" fill="#3a352f"/>
    <circle cx="60" cy="34" r="3" fill="#2b6e7d"/>
  `,merchant_cart:`
    <path d="M0,48 Q60,42 120,48 L120,56 L0,56 Z" fill="#2b6e7d" opacity="0.35"/>
    <rect x="30" y="18" width="52" height="22" rx="3" fill="#8c6d2f" stroke="#231f1b" stroke-width="2"/>
    <circle cx="42" cy="44" r="7" fill="none" stroke="#231f1b" stroke-width="3"/>
    <circle cx="72" cy="44" r="7" fill="none" stroke="#231f1b" stroke-width="3"/>
    <rect x="44" y="10" width="24" height="8" fill="#c6922c"/>
    <line x1="82" y1="30" x2="104" y2="26" stroke="#4a3723" stroke-width="2.5"/>
  `,drifting_crate:`
    <path d="M0,36 Q30,28 60,36 T120,34 L120,56 L0,56 Z" fill="#2b6e7d" opacity="0.55"/>
    <rect x="44" y="24" width="32" height="20" fill="#7a6342" stroke="#231f1b" stroke-width="2" transform="rotate(-6 60 34)"/>
    <line x1="44" y1="32" x2="76" y2="30" stroke="#c6922c" stroke-width="2"/>
  `,old_keeper:`
    <circle cx="60" cy="18" r="6" fill="#231f1b"/>
    <path d="M55,24 Q60,32 65,24" stroke="#f8f3e8" stroke-width="3" fill="none"/>
    <path d="M46,48 L53,25 L67,25 L74,48 Z" fill="#3a4a4e"/>
    <line x1="78" y1="14" x2="82" y2="50" stroke="#5a452c" stroke-width="2.5"/>
    <rect x="76" y="44" width="10" height="7" fill="#4a453d"/>
  `};function qe(e,t="汴"){return`
    <svg class="ink-svg-art" viewBox="0 0 120 56" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="120" height="56" fill="#efe7d6"/>
      <path d="M0,26 Q28,12 58,22 T120,18 L120,56 L0,56 Z" fill="#d8cebc" opacity="0.55"/>
      ${_r[e]||`<circle cx="60" cy="28" r="14" fill="#2b6e7d" opacity="0.35"/><text x="60" y="35" text-anchor="middle" font-size="20" fill="#a8322d" font-family="Ma Shan Zheng, serif">${t[0]}</text>`}
    </svg>
  `}const wr={canal_child:"center 6%",blacksmith_apprentice:"center 6%",escort_guard:"center 5%",counterflow_angler:"center 6%",canal_rusher:"center 5%",night_watchman:"center 5%",old_master_shen_yuan:"center 5%"},kr=new Set(["canal_apprentice","purifier_acolyte","divert_chant","clear_spring","water_curtain","flowing_swordsman","counterflow_angler","levee_mason","curtain_guard","reservoir_turtle","canal_child","heart_of_drought","counterflow_boat","traveling_doctor","purifying_rain","torrent_impact","waterwheel","flood_priest","divert_decree","nourish_earth","master_purifier","levee_colossus","all_canals_one","old_master_shen_yuan","water_carrier","blacksmith_apprentice","night_watchman","fisherman","escort_guard","mechanism_artisan","tavern_keeper","storyteller","old_apothecary","linbian_militia","pump_guardian","merchant_mercenary","canal_rusher","pollution_thrower","hoarder_carter","leech_swarm","water_thief","drought_walker","iron_gate_guard","abacus_liu","wave_turner","../boss_luosandao"]);function Pe(e){return e==="epic"?'<span class="rarity-gem gem-epic" title="稀有度：史詩">✦</span>':e==="rare"?'<span class="rarity-gem gem-rare" title="稀有度：稀有">◆</span>':'<span class="rarity-gem gem-common" title="稀有度：普通">●</span>'}function re(e){const t=e.id;if(!kr.has(t))return`
      <div class="card-art-box faction-${e.faction||"neutral"}">
        ${qe(t,e.name)}
      </div>
    `;const n=t.startsWith("../")?`./assets/${t.slice(3)}.webp`:`./assets/cards/${t}.webp`,r=wr[t]||"",a=qe(t,e.name).replace(/"/g,"&quot;");return`
    <div class="card-art-box faction-${e.faction||"neutral"}">
      <img
        class="card-art-img"
        src="${n}"
        alt="${e.name}"
        ${r?`style="object-position:${r};"`:""}
        loading="lazy"
        data-fallback-svg="${a}"
        onerror="this.outerHTML=this.dataset.fallbackSvg;"
      />
    </div>
  `}let et=!1;function Ae(){return!!(document.fullscreenElement||document.webkitFullscreenElement||et)}function Rt(e){const t=document.getElementById("fs-toast");t&&t.remove();const n=document.createElement("div");n.id="fs-toast",n.className="fs-toast",n.textContent=e,document.body.appendChild(n),setTimeout(()=>n.remove(),3600)}function Re(){const t=Ae()?"退出全螢幕":"全螢幕",n=document.getElementById("btn-home-fullscreen"),r=document.getElementById("btn-battle-fullscreen");n&&(n.textContent=t),r&&(r.textContent=t)}async function en(){const e=document.documentElement,t=!!(e.requestFullscreen||e.webkitRequestFullscreen);if(Ae()){if(document.fullscreenElement||document.webkitFullscreenElement)try{document.exitFullscreen?await document.exitFullscreen():document.webkitExitFullscreen&&document.webkitExitFullscreen()}catch{}et=!1,document.body.classList.remove("pseudo-fullscreen"),window.dispatchEvent(new Event("resize")),Re();return}if(t)try{e.requestFullscreen?await e.requestFullscreen({navigationUI:"hide"}):e.webkitRequestFullscreen&&e.webkitRequestFullscreen(),Re();return}catch{}et=!0,document.body.classList.add("pseudo-fullscreen"),window.scrollTo(0,1),window.dispatchEvent(new Event("resize")),Re(),/iP(hone|ad|od)/i.test(navigator.userAgent)&&!window.navigator.standalone?Rt("iPhone Safari 無法直接隱藏網址列；點瀏覽器「分享 ⬆」→「加入主畫面」即可真正全螢幕遊玩！"):t||Rt("已切換為滿版模式（按「退出全螢幕」可還原）")}async function Ze(){if(Ae())return;const e=document.documentElement;try{e.requestFullscreen?await e.requestFullscreen({navigationUI:"hide"}):e.webkitRequestFullscreen&&e.webkitRequestFullscreen()}catch{}}function $r(e){let r=0,a=0,s=null;function i(l=!1){const p=window.visualViewport,o=p&&Math.abs((p.scale||1)-1)<.02,u=Math.round((o?p.width:window.innerWidth)||1280),h=Math.round((o?p.height:window.innerHeight)||720);if(!l&&Math.abs(u-r)<4&&Math.abs(h-a)<4)return;r=u,a=h;const _=window.matchMedia("(pointer: coarse)").matches&&u>h&&h<=640,k=720,$=_?Math.max(1280,Math.min(1680,Math.round(720*(u/h)))):1280;e.classList.remove("stage-portrait"),e.classList.toggle("stage-mobile-landscape",_),e.style.width=`${$}px`,e.style.height=`${k}px`;const I=Math.max(.2,Math.min(u/$,h/k));e.style.transform=`scale(${I})`,Re()}function d(l=!1){s&&cancelAnimationFrame(s),s=requestAnimationFrame(()=>{s=null,i(l)})}function c(){i(!0),setTimeout(()=>i(!0),150),setTimeout(()=>i(!0),380)}window.addEventListener("resize",()=>d(!1)),window.addEventListener("orientationchange",c),document.addEventListener("fullscreenchange",()=>i(!0)),document.addEventListener("webkitfullscreenchange",()=>i(!0)),window.visualViewport&&window.visualViewport.addEventListener("resize",()=>d(!1)),i(!0)}const Dt=[{title:"教學 1/4：看敵人意圖與乾涸懲罰",text:"敵人頭上的紅色標籤會提前顯示下回合行動（例如攻擊哪條水道或截水）。注意：敵人所在水道若水位為 0（乾涸），其攻擊力會 +1！"},{title:"教學 2/4：分水系統與水位效果",text:"點「分水 (-1水)」可讓水位 +1（上限 3）：1 涓流（敵攻後我方回 1 血，不衰減）、2 暢流（我方攻 +1 且進場單位卡費 -1，不衰減）、3 洪流（打敵前排 3 傷／空渠打水閘 2 傷，結算後降回 1）。"},{title:"教學 3/4：出牌、暢流減費與放大檢視",text:"水量共用於出牌與分水：先將水道升至 2（暢流），再打進該水道的單位卡可減 1 費！點手牌後再點亮起的目標即可施放（無須選目標的法術會直接發動）；手機／平板長按卡片（或點卡片上的 ⓘ、電腦按右鍵）可全螢幕放大查看完整說明！"},{title:"教學 4/4：單位攻擊與漲潮破局",text:"單位召喚當回合會「整備中」（速攻除外），下回合亮綠框後點選即可攻擊同水道敵人或水閘。拖至第 9 回合會觸發「漲潮」，每回合全水道 +1 水並對敵方水閘造成遞增傷害！"}];function tn(e,t=()=>{}){const n=e.querySelector(".tutorial-bubble");n&&n.remove();let r=0;const a=document.createElement("div");a.className="tutorial-bubble";function s(){a.remove(),t()}function i(){const d=Dt[r],c=r===0,l=r===Dt.length-1;a.innerHTML=`
      <div class="tut-bubble-head">
        <div class="tut-title">${d.title}</div>
        <button type="button" class="btn btn-sm" id="btn-tut-close" aria-label="關閉">✕</button>
      </div>
      <div class="tut-text">${d.text}</div>
      <div class="tut-actions">
        <button type="button" class="btn btn-sm" id="btn-tut-skip">略過</button>
        <button type="button" class="btn btn-sm" id="btn-tut-prev" ${c?"disabled":""}>上一步</button>
        <button type="button" class="btn btn-sm primary" id="btn-tut-next">${l?"完成":"下一步"}</button>
      </div>
    `,a.querySelector("#btn-tut-close").addEventListener("click",s),a.querySelector("#btn-tut-skip").addEventListener("click",s),a.querySelector("#btn-tut-prev").addEventListener("click",()=>{r>0&&(r-=1,i())}),a.querySelector("#btn-tut-next").addEventListener("click",()=>{l?s():(r+=1,i())})}i(),e.appendChild(a)}const Nt={順流:"所在水道水位 ≥ 2 時發動額外效果。",逆流:"所在水道水位 ＝ 0 時發動額外效果。",蓄水:"死亡時返還指定水量。",淨化:"解除水道污染狀態。",遠程:"可攻擊任意水道的敵方前排或核心。",保留:"回合結束時不會被棄掉。",速攻:"召喚當回合即可進行攻擊。",建築卡:"佔據我方站位格，不能攻擊但可被敵人攻擊，適用水位效果。",戰吼:"召喚進場時立即觸發效果。"},Lr="0 乾涸：敵攻 +1（逆流發動）｜1 涓流：敵攻後我方回復 1（不衰減）｜2 暢流：我方攻 +1、單位卡費 -1（不衰減）｜3 洪流：打敵前排 3（空渠核心 2），結算後降回 1";function Er(e,t){if(!e)return"";const n=t&&t.waterLevel===0?"（含敵方乾涸 +1）":"";switch(e.type){case"attack":return`攻擊 ${P[e.targetLane]} 我方前排（空渠則打英雄）造成 ${e.value} 點傷害${n}`;case"steal_water":return`截水：使 ${P[e.targetLane]} 水位 -${e.value}`;case"pollute":return`污染：使 ${P[e.targetLane]} 水位效果失效並於回合結束扣我方單位 1 血`;case"summon":return`召喚新敵方單位進 ${P[e.targetLane]}（滿格則改召其他水道）`;case"raise_price":return"漲價：下回合玩家所有手牌費用 +1";case"switch_lane_attack":return`換渠突襲：移動至 ${P[e.targetLane]} 並造成 ${e.value} 點傷害${n}`;case"attack_and_heal_core":return`攻擊造成 ${e.value} 點傷害${n}並回復敵方核心 ${e.heal} 點生命`;case"guard":return"守衛：所在水道敵方單位受到傷害 -1";case"three_blade_split":return`三刀分流：對三條水道我方前排各造成 ${e.unitDmg} 點傷害（空渠打英雄 ${e.heroDmg} 點）`;case"sever_river":return`截江：將 ${P[e.targetLane]} 水位歸零，羅三刀回復等同被截水位的生命`;case"summon_lackeys":return`召嘍囉：於 ${(e.targetLanes||[]).map(r=>P[r]).join("、")} 各召喚 1 名偷水賊`;case"breach_charge":return`決堤衝鋒：對英雄造成「乾涸水道數 × 2${e.bonus?" + 1":""}」點傷害（三渠有水則無傷）`;default:return e.label||""}}const $e={combat:"戰鬥攻擊",unit_attack:"單位攻擊",enemy_attack:"敵方攻擊",flood:"洪流結算",flood_priest:"洪流祭司",high_tide:"漲潮破局",pollution:"污染扣血",trickle:"涓流回血",hero_skill:"英雄技能淨渠",spell:"法術效果",boss_split:"三刀分流",breach_charge:"決堤衝鋒",sever_river:"截江回血",reservoir_keyword:"蓄水返還",master_purifier:"清渠大師"};function xr(e){if(e.result)return!1;if(e.pendingDiscard>0||(e.water>=1||e.freeDivertsLeft>0)&&C.some(a=>e.lanes[a].waterLevel<Oe)||!e.hero.skillUsedThisTurn&&e.water>=st(e))return!0;for(const a of C){const s=e.lanes[a];for(const i of["downstream","upstream"])if(xe(s.playerSlots[i],s))return!0}const n=C.some(a=>!e.lanes[a].playerSlots.downstream||!e.lanes[a].playerSlots.upstream),r=C.some(a=>e.lanes[a].enemySlots.downstream||e.lanes[a].enemySlots.upstream);for(const a of e.hand){if(a.type==="unit"){if(C.some(i=>(!e.lanes[i].playerSlots.downstream||!e.lanes[i].playerSlots.upstream)&&he(e,a,i)<=e.water))return!0;continue}if(!(he(e,a)>e.water)&&!(a.type==="building"&&!n)&&!(a.type==="spell"&&a.effects.some(s=>s.target==="enemy_unit")&&!r))return!0}return!1}function Ht(e,t){const n=[];for(const r of t)switch(r.type){case"CARD_PLAYED":n.push(`[第${e}回] 出牌「${r.cardName||""}」（花費 ${r.cost} 水${r.discounted?"，暢流減費 -1":""}）`);break;case"HIGH_TIDE_WARNING":n.push(`[第${r.turn}回] ⚠ 汛期將至：下回合起每回合全水道 +1 水且敵方水閘受漲潮傷害！`);break;case"HIGH_TIDE_TRIGGERED":n.push(`[第${r.turn}回] 🌊 漲潮結算：全水道水位 +1，敵方水閘受到 ${r.coreDamage} 點漲潮傷害`);break;case"UNIT_SUMMONED":n.push(`[第${e}回] ${r.side==="player"?"我方":"敵方"}召喚「${r.name}」進駐 ${P[r.lane]}`);break;case"WATER_DIVERTED":n.push(`[第${e}回] ${P[r.lane]} 分水${r.free?"（免費）":"（-1水）"} → 水位 ${r.newLevel}`);break;case"WATER_LEVEL_CHANGED":n.push(`[第${e}回] ${P[r.lane]} 水位變化：${r.from} → ${r.to}`);break;case"HERO_SKILL_USED":n.push(`[第${e}回] 沈清施放「淨渠」於 ${P[r.lane]}（花費 ${r.cost} 水）`);break;case"UNIT_ATTACKED":n.push(`[第${e}回] ${P[r.lane]} 我方單位攻擊 → 預估傷害 ${r.damage}`);break;case"FLOOD_TRIGGERED":n.push(`[第${e}回] ${P[r.lane]} 洪流結算 → 對${r.targetType==="core"?"敵方水閘":"敵方前排"}造成 ${r.amount} 傷`);break;case"UNIT_DAMAGED":n.push(`[第${e}回] ${P[r.lane]} ${r.side==="player"?"我方":"敵方"}單位受傷 -${r.amount}（${$e[r.source]||r.source}），剩 ${r.remainingHp} 血`);break;case"UNIT_HEALED":n.push(`[第${e}回] ${P[r.lane]} ${r.side==="player"?"我方":"敵方"}單位回復 +${r.amount}（${$e[r.source]||r.source}），現 ${r.remainingHp} 血`);break;case"UNIT_BUFFED":n.push(`[第${e}回] ${P[r.lane]} 我方單位生命上限與當前生命 +${r.hpDelta}`);break;case"CORE_DAMAGED":n.push(`[第${e}回] 敵方水閘受傷 -${r.amount}（${$e[r.source]||r.source}），剩 ${r.remainingHp} 血`);break;case"HERO_DAMAGED":n.push(`[第${e}回] 沈清受傷 -${r.amount}（${$e[r.source]||r.source}），剩 ${r.remainingHp} 血`);break;case"HERO_HEALED":n.push(`[第${e}回] 沈清回復 +${r.amount} 血，現 ${r.remainingHp} 血`);break;case"LANE_POLLUTED":n.push(`[第${e}回] ${P[r.lane]} 遭到污染（水位效果失效，回合末扣我方 1 血）`);break;case"LANE_CLEANSED":n.push(`[第${e}回] ${P[r.lane]} 已淨化，恢復正常水流`);break;case"WATER_GAINED":n.push(`[第${e}回] 獲得 +${r.amount} 點水量（${$e[r.source]||r.source}）`);break;case"UNIT_DIED":n.push(`[第${e}回] 💀 ${P[r.lane]} ${r.side==="player"?"我方":"敵方"}「${r.name||"單位"}」陣亡`);break;case"PRICE_RAISED":n.push(`[第${e}回] 算盤劉漲價：下回合所有手牌費用 +${r.amount}`);break;case"TURN_STARTED":n.push(`--- 第 ${r.turn} 回合開始（水量 ${r.water}） ---`);break}return n}function Tr(e,t,n,r){let a=t,s=null,i=null,d=!1;const c=[`--- 第 ${a.turn} 回合開始（水量 ${a.water}） ---`];let l="請出牌、分水或點擊已就緒的單位進行攻擊。",p=!1,o=JSON.parse(JSON.stringify(a)),u=c.length,h=!1;O.setBgmMode("battle"),r&&r(a);function f(m,L,D){var T,U,y,E,x,A,B,v,S,F,N;for(const b of L)if(b.type==="WATER_LEVEL_CHANGED"&&m.lanes[b.lane])m.lanes[b.lane].waterLevel=b.to;else if(b.type==="LANE_POLLUTED"&&m.lanes[b.lane])m.lanes[b.lane].polluted=!0;else if(b.type==="LANE_CLEANSED"&&m.lanes[b.lane])m.lanes[b.lane].polluted=!1;else if(b.type==="HERO_DAMAGED"||b.type==="HERO_HEALED")m.hero.hp=b.remainingHp;else if(b.type==="CORE_DAMAGED"||b.type==="CORE_HEALED")m.enemyCore.hp=b.remainingHp;else if(b.type==="UNIT_DAMAGED"||b.type==="UNIT_HEALED"){const g=b.side==="player"?(T=m.lanes[b.lane])==null?void 0:T.playerSlots:(U=m.lanes[b.lane])==null?void 0:U.enemySlots;g!=null&&g[b.slot]&&(g[b.slot].hp=b.remainingHp)}else if(b.type==="UNIT_DIED"){const g=b.side==="player"?(y=m.lanes[b.lane])==null?void 0:y.playerSlots:(E=m.lanes[b.lane])==null?void 0:E.enemySlots;g&&(g[b.slot]=null)}else if(b.type==="UNIT_MOVED"){const g=b.side==="player"?(x=m.lanes[b.fromLane])==null?void 0:x.playerSlots:(A=m.lanes[b.fromLane])==null?void 0:A.enemySlots,G=b.side==="player"?(B=m.lanes[b.toLane])==null?void 0:B.playerSlots:(v=m.lanes[b.toLane])==null?void 0:v.enemySlots;g&&G&&g[b.fromSlot]&&(G[b.toSlot]=g[b.fromSlot],g[b.fromSlot]=null)}else if(b.type==="UNIT_SUMMONED"&&b.side==="enemy"){const g=(F=(S=D.lanes[b.lane])==null?void 0:S.enemySlots)==null?void 0:F[b.slot];(N=m.lanes[b.lane])!=null&&N.enemySlots&&(m.lanes[b.lane].enemySlots[b.slot]=g?JSON.parse(JSON.stringify(g)):{enemyId:b.enemyId,name:b.name,hp:4,maxHp:4,atk:2})}else b.type==="WATER_GAINED"?m.water+=b.amount:b.type==="PRICE_RAISED"?m.nextTurnCostModifier=(m.nextTurnCostModifier||0)+b.amount:b.type==="TURN_STARTED"?(m.turn=b.turn,m.water=b.water):b.type==="BATTLE_ENDED"&&(m.result=b.result)}function _(m){if(!p)try{const L=a.turn,D=a,T=Un(a,m),U=T.state;s=null;const y=ne();if(m.type==="END_TURN"){p=!0;const x=JSON.parse(JSON.stringify(D));a=x,l="回合結束，依序結算效果與敵方行動…",I(),vr(e,T.events,y.fastEnemyTurn,(A,B)=>{f(x,A,U);const v=Ht(L,A);v.length>0&&c.push(...v),B&&(l=B),I()},()=>{a=U,o=JSON.parse(JSON.stringify(U)),u=c.length,h=!1,p=!1,l=k(T.events)||l,r&&r(a),I()});return}a=U,h=!0;const E=Ht(L,T.events);E.length>0&&c.push(...E),l=k(T.events)||l,a.pendingDiscard>0&&(l=`請點選 ${a.pendingDiscard} 張手牌棄掉。`),r&&r(a),I(),Xe(e,T.events,y.fastEnemyTurn)}catch(L){l=`無法執行：${L.message}`,I()}}function k(m){if(!m.length)return"";const L=m.find(A=>A.type==="BATTLE_ENDED");if(L)return L.result==="victory"?"擊破敵方水閘，勝利！":"英雄生命歸零，戰敗！";const D=m.find(A=>A.type==="TURN_STARTED");if(D)return`第 ${D.turn} 回合開始，獲得 ${D.water} 點水量`;const T=m.find(A=>A.type==="WATER_DIVERTED");if(T)return`${P[T.lane]} 分水完成，水位 ${T.newLevel}`;const U=m.find(A=>A.type==="HERO_SKILL_USED");if(U)return`施放「淨渠」淨化 ${P[U.lane]}`;const y=m.find(A=>A.type==="UNIT_ATTACKED");if(y)return`單位攻擊造成 ${y.damage} 點傷害`;const E=m.find(A=>A.type==="UNIT_SUMMONED");return E?`召喚「${E.name}」至 ${P[E.lane]}`:m.find(A=>A.type==="CARD_PLAYED")?"已施放法術牌。":""}function $(m){if(m.type==="unit"||m.type==="building")return"empty_player_slot";const L=m.effects[0];return L?L.target==="selected_lane"||L.target==="selected_lane_friendly_units"?"lane":L.type==="water_level_two_lanes"?"two_lanes":L.target==="enemy_unit"?"enemy_unit":L.target==="hero_or_friendly_unit"?"hero_or_friendly_unit":"none":"none"}function I(){const m=(s==null?void 0:s.mode)==="card"?a.hand[s.handIndex]:null,L=m?$(m):null,D=(s==null?void 0:s.mode)==="attack"?Wt(a,s.lane,s.slot):[],T=L==="hero_or_friendly_unit",U=D.some(v=>v.type==="enemy_core"),y=st(a),E=a.freeDivertsLeft>0,x=ne(),A=!a.result&&!xr(a),B=!a.hero.skillUsedThisTurn&&a.water>=y&&!a.result&&a.pendingDiscard===0;e.innerHTML=`
      <div class="battle-root">
        ${Ie()}
        <header class="top-bar">
          <div class="title">《分水汴》</div>
          <div class="turn-info">第 ${a.turn} 回合</div>
          ${a.turn===8?'<div class="tide-warning-tag">⚠ 汛期將至</div>':a.turn>=9?`<div class="tide-active-tag">🌊 漲潮中 (水閘-${a.turn-8})</div>`:""}
          <div class="status-msg">${l}</div>
          ${a.cardCostModifier>0?`<div class="price-raise-tag">漲價：本回卡費 +${a.cardCostModifier}</div>`:""}
          ${E?`<div class="free-divert-tag">免費分水剩 ${a.freeDivertsLeft} 次</div>`:""}
          <button class="btn" id="btn-reset-turn" title="還原本回合所有出牌、分水與攻擊" ${!h||p||a.result?"disabled":""}>重置本回</button>
          <button class="btn ${d?"primary":""}" id="btn-toggle-log">戰況紀錄 (${c.length}) ${d?"▴":"▾"}</button>
          <button class="btn" id="btn-open-tutorial" title="開啟教學說明">教學</button>
          <button class="btn" id="btn-battle-fullscreen" title="切換全螢幕">${Ae()?"退出全螢幕":"全螢幕"}</button>
          <button class="btn" id="btn-toggle-speed" title="切換敵方回合動畫速度">${x.fastEnemyTurn?"敵回：加速":"敵回：正常"}</button>
          <button class="btn" id="btn-toggle-mute" title="切換音效靜音">${x.muted?"靜音中":"音效開"}</button>
          <button class="btn" data-view-pile="all">牌組 (${a.drawPile.length+a.hand.length+a.discardPile.length})</button>
          <button class="btn danger" id="btn-retreat" title="放棄本輪並前往結算" ${a.result?"disabled":""}>撤退</button>
        </header>

        ${d?`
          <div class="battle-log-drawer">
            <div class="log-drawer-header">
              <strong>戰況計算過程紀錄</strong>
              <button class="btn" id="btn-close-log">收合</button>
            </div>
            <div class="log-drawer-body">
              ${c.slice().reverse().map(v=>`<div class="log-line">${v}</div>`).join("")}
            </div>
          </div>
        `:""}

        <div class="arena">
          <aside class="side-panel hero-panel ${T?"targetable":""}" data-hero-target>
            <div class="panel-label">我方水庫（英雄）</div>
            <div class="portrait-frame">
              <img class="hero-portrait" src="./assets/hero_shenqing.webp" alt="${a.hero.name}" />
            </div>
            <div class="entity-name">${a.hero.name}</div>
            <div class="hp-bar">生命：${a.hero.hp} / ${a.hero.maxHp}</div>
            <div class="water-pool">水量：<span>${a.water}</span> / ${a.maxWater}</div>
            <button
              class="btn hero-skill-btn ${B?"hero-skill-ready":""} ${(s==null?void 0:s.mode)==="hero_skill"?"selected":""}"
              data-hero-skill
              ${B?"":"disabled"}
            >
              淨渠 (${y}水)${a.hero.skillUsedThisTurn?" [已用]":""}
            </button>
            <div class="hint-small">淨化一條水道並回復該渠我方單位 1 血</div>
            <div class="water-legend-mini">
              <div><strong>0 乾涸</strong>：敵攻 +1</div>
              <div><strong>1 涓流</strong>：敵攻後回1</div>
              <div><strong>2 暢流</strong>：攻+1 費-1</div>
              <div><strong>3 洪流</strong>：打3(核2)→1</div>
            </div>
          </aside>

          <main class="lanes-container">
            ${C.map(v=>{var b;const S=a.lanes[v],F=L==="lane"||L==="two_lanes"||(s==null?void 0:s.mode)==="hero_skill",N=(s==null?void 0:s.mode)==="card"&&((b=s.pickedLanes)==null?void 0:b.includes(v));return`
                <div class="lane-row water-lv-${S.waterLevel} ${S.polluted?"polluted":""} ${F?"lane-targetable":""} ${N?"selected":""}" data-lane="${v}">
                  <div class="lane-controls">
                    <div class="lane-name">${P[v]}</div>
                    <div class="water-meter" title="${Lr}">
                      ${[1,2,3].map(g=>`<span class="pip ${S.waterLevel>=g?"filled":""}"></span>`).join("")}
                      <span class="water-num">${S.waterLevel}/3 (${_n(S.waterLevel)})</span>
                    </div>
                    ${S.polluted?'<div class="polluted-tag">污染</div>':""}
                    <button
                      class="btn divert-btn"
                      data-divert="${v}"
                      ${a.water<1&&!E||S.waterLevel>=Oe||a.result||a.pendingDiscard>0?"disabled":""}
                    >
                      ${E?"分水 (免費)":"分水 (-1水)"}
                    </button>
                  </div>

                  <div class="slots-group player-slots">
                    ${["upstream","downstream"].map(g=>M(v,g,S,L,m)).join("")}
                  </div>

                  <div class="lane-divider">→</div>

                  <div class="slots-group enemy-slots">
                    ${["downstream","upstream"].map(g=>R(v,g,S,D,L)).join("")}
                  </div>
                </div>
              `}).join("")}
          </main>

          <aside class="side-panel core-panel ${U?"targetable":""}" data-core-target>
            <div class="panel-label">敵方目標</div>
            ${Object.values(a.lanes).some(v=>{var S,F;return((S=v.enemySlots.downstream)==null?void 0:S.enemyId)==="luo_sandao"||((F=v.enemySlots.upstream)==null?void 0:F.enemyId)==="luo_sandao"})?'<div class="portrait-frame"><img class="hero-portrait boss-portrait" src="./assets/boss_luosandao.webp" alt="羅三刀" /></div>':`<div class="core-art-wrap">${re({id:"enemy_sluice_gate",name:"敵方水閘",faction:"pirate"})}</div>`}
            <div class="entity-name">${a.enemyCore.name}</div>
            <div class="hp-bar enemy-hp">生命：${a.enemyCore.hp} / ${a.enemyCore.maxHp}</div>
            <div class="hint-small">擊破水閘即獲勝；空渠時可直接攻擊水閘。</div>
            ${Object.values(a.lanes).some(v=>{var S,F;return((S=v.enemySlots.downstream)==null?void 0:S.enemyId)==="luo_sandao"||((F=v.enemySlots.upstream)==null?void 0:F.enemyId)==="luo_sandao"})?'<div class="boss-rage-hint">水閘 ≤12 血時羅三刀狂暴（攻+1）</div>':""}
          </aside>
        </div>

        <footer class="bottom-bar">
          <button class="pile-box pile-btn" data-view-pile="draw" title="點擊查看抽牌堆">抽牌堆<br/><strong>${a.drawPile.length}</strong></button>
          <div class="hand-center-wrap">
            <div class="hand-inspect-hint">💡 長按卡片可以放大查看完整說明（電腦可按右鍵或點 ⓘ）</div>
            <div class="hand-row">
            ${a.hand.map((v,S)=>{const F=(s==null?void 0:s.mode)==="card"&&s.handIndex===S,N=a.pendingDiscard>0,b=he(a,v,null),g=v.type==="unit"?Math.min(...C.filter(Q=>!a.lanes[Q].playerSlots.downstream||!a.lanes[Q].playerSlots.upstream).map(Q=>he(a,v,Q)),b):b,G=N||a.water>=g&&!a.result,V=v.type==="unit"&&g<b,Z=(v.keywords||[]).map(Q=>Nt[Q]?`${Q}：${Nt[Q]}`:Q).join("｜");return`
                  <button
                    class="card rarity-${v.rarity} type-${v.type} ${F?"selected":""} ${N?"targetable":""} ${G?"":"unaffordable"}"
                    data-card-index="${S}"
                    data-card-id="${v.id}"
                    data-card-upgraded="${v.upgraded?"1":"0"}"
                    title="${Z?`${Z}｜`:""}點擊或右鍵查看詳細說明"
                    data-affordable="${G?"1":"0"}"
                  >
                    <div class="card-top">
                      <span class="card-cost ${b>v.cost?"cost-increased":V?"cost-discounted":""}">
                        ${V?`${g}~${b}水`:`${b}水`}
                      </span>
                      <span class="card-type-badge badge-${v.type}">${v.type==="unit"?"單位":v.type==="building"?"建築":"法術"}</span>
                      <span class="inspect-mini-btn" data-inspect-btn title="查看完整說明">ⓘ</span>
                    </div>
                    ${re(v)}
                    <div class="card-name">${v.name}${v.upgraded?"＋":""}</div>
                    <div class="card-text">${v.text}</div>
                    <div class="card-stats stats-${v.type}">
                      ${v.type==="unit"?`攻 ${v.atk} ／ 血 ${v.hp}`:v.type==="building"?`⛩ 耐久 ${v.hp}`:"✦ 即時法術"}
                    </div>
                  </button>
                `}).join("")}
            </div>
          </div>
          <button class="pile-box pile-btn" data-view-pile="discard" title="點擊查看棄牌堆">棄牌堆<br/><strong>${a.discardPile.length}</strong></button>
          <button class="btn end-turn-btn ${A?"end-turn-highlight":""}" data-end-turn ${a.result||a.pendingDiscard>0?"disabled":""}>
            結束回合${A?"<br/><small>無可執行動作</small>":""}
          </button>
        </footer>

        ${K()}

        ${a.result?`
          <div class="overlay">
            <div class="modal">
              <h2>${a.result==="victory"?"戰鬥勝利！":"戰鬥失敗"}</h2>
              <p>${a.result==="victory"?"成功擊破敵方水閘。":"沈清生命歸零。"}</p>
              <button class="btn primary" data-battle-continue>${a.result==="victory"?"領取獎勵":"返回主畫面"}</button>
            </div>
          </div>
        `:""}
      </div>
    `,q()}function M(m,L,D,T,U){const y=D.playerSlots[L],E=L==="upstream"?"上游":"下游(前)";if(!y){const S=U?he(a,U,m):null,F=S===null||a.water>=S,N=T==="empty_player_slot"&&F,b=(U==null?void 0:U.type)==="unit"&&!D.polluted&&D.waterLevel>=2;return`
        <div class="slot empty ${N?"targetable":""}" data-player-slot="${m}:${L}">
          <span class="slot-label">${E}</span>
          <span class="slot-empty-text">${N?b?`暢流 ${S}水 (-1)`:`${S}水 召喚`:"空位"}</span>
        </div>
      `}const x=xe(y,D)&&!a.result&&a.pendingDiscard===0,A=(s==null?void 0:s.mode)==="attack"&&s.lane===m&&s.slot===L,B=T==="hero_or_friendly_unit",v=lt(y,D);return`
      <div
        class="slot unit player-unit ${x?"ready":""} ${A?"selected":""} ${B?"targetable":""}"
        data-player-unit="${m}:${L}"
        data-card-id="${y.cardId}"
        title="右鍵或點 ⓘ 查看單位詳細說明"
      >
        <span class="inspect-mini-btn slot-inspect-btn" data-inspect-btn title="查看完整說明">ⓘ</span>
        ${re({id:y.cardId,name:y.name,faction:"purifier"})}
        <div class="unit-name">${y.name}</div>
        <div class="unit-stats">${y.type==="building"?"建築":`攻 ${v}`} / 血 ${y.hp}/${y.maxHp}</div>
        <div class="unit-state">${y.type==="building"?"建築物":x?"可攻擊":y.hasAttacked?"已攻擊":v<=0&&!y.summonedThisTurn?"無攻擊力":"整備中"}</div>
      </div>
    `}function R(m,L,D,T,U){const y=D.enemySlots[L],E=L==="downstream"?"前排":"後排";if(!y)return`
        <div class="slot empty enemy-empty" data-enemy-slot="${m}:${L}">
          <span class="slot-label">${E}</span>
          <span class="slot-empty-text">空位</span>
        </div>
      `;const x=T.some(b=>b.type==="enemy_unit"&&b.lane===m&&b.slot===L),A=U==="enemy_unit",B=y.intent?a.lanes[y.intent.targetLane]:null;let v=y.intent;if(y.intent&&(y.intent.type==="attack"||y.intent.type==="switch_lane_attack"||y.intent.type==="attack_and_heal_core")){const b=ge(y,B);v={...y.intent,value:b,label:y.intent.type==="attack"?`攻擊 ${b}`:y.intent.type==="switch_lane_attack"?`換渠突襲 ${b}`:`攻擊 ${b} / 回核 ${y.intent.heal}`}}const S=v?`${v.label}${v.type==="steal_water"||v.type==="pollute"?` (${P[v.targetLane]})`:""}`:"",F=y.enemyId==="luo_sandao"?"../boss_luosandao":y.enemyId,N=Er(v,B);return`
      <div
        class="slot unit enemy-unit ${x||A?"targetable":""}"
        data-enemy-unit="${m}:${L}"
        data-enemy-id="${y.enemyId}"
        title="${N}｜右鍵或點 ⓘ 查看敵人詳情"
      >
        <div class="intent-badge" title="${N}">${S}</div>
        <span class="inspect-mini-btn slot-inspect-btn" data-inspect-btn title="查看敵人詳情">ⓘ</span>
        ${re({id:F,name:y.name,faction:y.faction||"pirate"})}
        <div class="unit-name">${y.name}</div>
        <div class="unit-stats">攻 ${y.atk} / 血 ${y.hp}/${y.maxHp}</div>
      </div>
    `}function K(){if(!i)return"";const m=i==="draw"?"抽牌堆":i==="discard"?"棄牌堆":"本場牌組",L=i==="draw"?a.drawPile:i==="discard"?a.discardPile:[...a.drawPile,...a.hand,...a.discardPile];return`
      <div class="overlay">
        <div class="modal modal-wide">
          <h3>${m}（共 ${L.length} 張）</h3>
          <div class="deck-pick-grid">
            ${L.length===0?"<p>目前沒有卡牌</p>":L.map(D=>`
                  <div class="pile-card-item" data-card-id="${D.id}" data-card-upgraded="${D.upgraded?"1":"0"}" title="右鍵查看詳細說明">
                    <strong>${D.name}${D.upgraded?"＋":""}</strong> (${D.cost}水)
                    <div class="pile-card-text">${D.text}</div>
                  </div>
                `).join("")}
          </div>
          <button class="btn primary" id="btn-close-pile">關閉</button>
        </div>
      </div>
    `}function q(){var L,D,T,U,y,E,x,A,B,v,S,F,N,b;e.querySelectorAll("[data-divert]").forEach(g=>{g.addEventListener("click",G=>{G.stopPropagation(),_({type:"DIVERT_WATER",lane:g.dataset.divert})})}),(L=e.querySelector("[data-hero-skill]"))==null||L.addEventListener("click",()=>{s=(s==null?void 0:s.mode)==="hero_skill"?null:{mode:"hero_skill"},l=s?"請點選要施放「淨渠」的水道。":"已取消選擇。",I()});function m(g){if((s==null?void 0:s.mode)==="hero_skill")return _({type:"USE_HERO_SKILL",lane:g}),!0;if((s==null?void 0:s.mode)==="card"){const G=a.hand[s.handIndex],V=$(G);if(V==="lane")return _({type:"PLAY_CARD",handIndex:s.handIndex,target:{lane:g}}),!0;if(V==="two_lanes"){const Z=s.pickedLanes||[];return Z.includes(g)||(Z.length===0?(s.pickedLanes=[g],l=`已選第 1 條水道（${P[g]}），請選第 2 條水道。`,I()):_({type:"PLAY_CARD",handIndex:s.handIndex,target:{lanes:[Z[0],g]}})),!0}}return!1}e.querySelectorAll("[data-lane]").forEach(g=>{g.addEventListener("click",()=>{m(g.dataset.lane)})}),e.querySelectorAll("[data-card-index]").forEach(g=>{g.addEventListener("click",()=>{if(g.dataset.affordable==="0"){l="水量不足，無法出牌！",I();return}const G=Number(g.dataset.cardIndex);if(a.pendingDiscard>0){_({type:"DISCARD_CARD",handIndex:G});return}const V=a.hand[G];if($(V)==="none"){_({type:"PLAY_CARD",handIndex:G,target:{}});return}(s==null?void 0:s.mode)==="card"&&s.handIndex===G?(s=null,l="已取消選牌。"):(s={mode:"card",handIndex:G,pickedLanes:[]},l=`已選擇「${V.name}」，請點選高亮目標。`),I()})}),e.querySelectorAll("[data-player-slot]").forEach(g=>{g.addEventListener("click",G=>{const[V,Z]=g.dataset.playerSlot.split(":");if(m(V)){G.stopPropagation();return}if(G.stopPropagation(),(s==null?void 0:s.mode)!=="card")return;const Q=a.hand[s.handIndex];$(Q)==="empty_player_slot"&&_({type:"PLAY_CARD",handIndex:s.handIndex,target:{lane:V,slot:Z}})})}),e.querySelectorAll("[data-player-unit]").forEach(g=>{g.addEventListener("click",G=>{G.stopPropagation();const[V,Z]=g.dataset.playerUnit.split(":");if(m(V))return;if((s==null?void 0:s.mode)==="card"){const Me=a.hand[s.handIndex];if($(Me)==="hero_or_friendly_unit"){_({type:"PLAY_CARD",handIndex:s.handIndex,target:{type:"friendly_unit",lane:V,slot:Z}});return}}const Q=a.lanes[V].playerSlots[Z];xe(Q,a.lanes[V])&&!a.result&&a.pendingDiscard===0&&((s==null?void 0:s.mode)==="attack"&&s.lane===V&&s.slot===Z?(s=null,l="已取消攻擊選擇。"):(s={mode:"attack",lane:V,slot:Z},l=`已選擇「${Q.name}」，請點選高亮敵方目標。`),I())})}),(D=e.querySelector("[data-hero-target]"))==null||D.addEventListener("click",()=>{if((s==null?void 0:s.mode)!=="card")return;const g=a.hand[s.handIndex];$(g)==="hero_or_friendly_unit"&&_({type:"PLAY_CARD",handIndex:s.handIndex,target:{type:"hero"}})}),e.querySelectorAll("[data-enemy-unit]").forEach(g=>{g.addEventListener("click",G=>{G.stopPropagation();const[V,Z]=g.dataset.enemyUnit.split(":");if(!m(V)){if((s==null?void 0:s.mode)==="card"){const Q=a.hand[s.handIndex];if($(Q)==="enemy_unit"){_({type:"PLAY_CARD",handIndex:s.handIndex,target:{type:"enemy_unit",lane:V,slot:Z}});return}}(s==null?void 0:s.mode)==="attack"&&_({type:"ATTACK",lane:s.lane,slot:s.slot,target:{type:"enemy_unit",lane:V,slot:Z}})}})}),(T=e.querySelector("[data-core-target]"))==null||T.addEventListener("click",()=>{(s==null?void 0:s.mode)==="attack"&&_({type:"ATTACK",lane:s.lane,slot:s.slot,target:{type:"enemy_core"}})}),(U=e.querySelector("[data-end-turn]"))==null||U.addEventListener("click",()=>{_({type:"END_TURN"})}),(y=e.querySelector("#btn-retreat"))==null||y.addEventListener("click",()=>{a.result||n("defeat",a)}),(E=e.querySelector("#btn-reset-turn"))==null||E.addEventListener("click",()=>{p||a.result||!h||(a=JSON.parse(JSON.stringify(o)),s=null,c.length=u,c.push(`[第${a.turn}回] ↺ 已還原至本回合初始狀態`),h=!1,l="已還原至本回合初始狀態，請重新出牌或調度。",r&&r(a),O.playPaper(),I())}),(x=e.querySelector("#btn-toggle-log"))==null||x.addEventListener("click",()=>{d=!d,I()}),(A=e.querySelector("#btn-open-tutorial"))==null||A.addEventListener("click",()=>{tn(e,()=>{})}),(B=e.querySelector("#btn-battle-fullscreen"))==null||B.addEventListener("click",async()=>{await en(),I()}),(v=e.querySelector("#btn-close-log"))==null||v.addEventListener("click",()=>{d=!1,I()}),(S=e.querySelector("#btn-toggle-speed"))==null||S.addEventListener("click",()=>{const g=ne();He({...g,fastEnemyTurn:!g.fastEnemyTurn}),I()}),(F=e.querySelector("#btn-toggle-mute"))==null||F.addEventListener("click",()=>{const g=ne(),G=!g.muted;He({...g,muted:G}),O.setMuted(G),G||O.playWater(),I()}),e.querySelectorAll("[data-view-pile]").forEach(g=>{g.addEventListener("click",()=>{i=g.dataset.viewPile,I()})}),(N=e.querySelector("#btn-close-pile"))==null||N.addEventListener("click",()=>{i=null,I()}),(b=e.querySelector("[data-battle-continue]"))==null||b.addEventListener("click",()=>{n(a.result,a)})}I()}const Ir={reservoir:"🏺",divert_compass:"🧭",purify_pearl:"🔮",levee_map:"🗺",intercept_hook:"🪝",ticket_pouch:"👝",lotus_lamp:"🪷",ration_bag:"🎒",iron_gate_key:"🗝",water_gauge:"📏",water_charm:"🧿",merchant_iou:"📜"};function ke(e){return Ir[e]||"💠"}const Ar={common:"普通",rare:"稀有",epic:"史詩"};function qt(e,t,n,r,a,s="cards"){let i=s;const d=t.filter(f=>f.rarity!=="starter"),c=d.filter(f=>_e(f,r)).length,l=new Set((r==null?void 0:r.collectedCards)||[]),p=d.filter(f=>l.has(f.id)).length,o=new Set((r==null?void 0:r.collectedRelics)||[]),u=n.filter(f=>o.has(f.id)).length;function h(){e.innerHTML=`
      <div class="screen-root codex-root">
        <header class="screen-header">
          <div class="codex-header-left">
            <h2>${i==="cards"?`卡牌圖鑑（已解鎖 ${c} / ${d.length} ｜ 已收錄 ${p} / ${d.length}）`:`遺物圖鑑（已收集 ${u} / ${n.length}）`}</h2>
            <div class="codex-tabs">
              <button class="btn ${i==="cards"?"primary":""}" id="tab-codex-cards">卡牌圖鑑</button>
              <button class="btn ${i==="relics"?"primary":""}" id="tab-codex-relics">遺物圖鑑</button>
            </div>
          </div>
          <button class="btn" id="btn-codex-back">返回主畫面</button>
        </header>

        ${i==="cards"?`
          <div class="codex-grid">
            ${d.map(f=>_e(f,r)?`
                  <div class="codex-card rarity-${f.rarity} type-${f.type}" data-card-id="${f.id}" title="點擊或右鍵查看詳細說明">
                    ${Pe(f.rarity)}
                    <div class="card-top">
                      <span class="card-cost">${f.cost}水</span>
                      <span class="card-type-badge badge-${f.type}">${f.type==="unit"?"單位":f.type==="building"?"建築":"法術"}</span>
                      <span class="card-rarity rarity-tag-${f.rarity}">${Ar[f.rarity]}</span>
                    </div>
                    ${re(f)}
                    <div class="card-name">${f.name}${l.has(f.id)?" ★":""}</div>
                    <div class="card-text">${f.text}</div>
                    <div class="card-stats stats-${f.type}">
                      ${f.type==="unit"?`攻 ${f.atk} ／ 血 ${f.hp}`:f.type==="building"?`⛩ 耐久 ${f.hp}`:"✦ 即時法術"}
                    </div>
                  </div>
                `:`
                    <div class="codex-card locked-card">
                      <div class="codex-silhouette">？</div>
                      <div class="codex-lock-cond">未解鎖<br/>條件：${Te[f.unlock_batch]||""}</div>
                    </div>
                  `).join("")}
          </div>
        `:`
          <div class="relic-codex-grid">
            ${n.map(f=>o.has(f.id)?`
                  <div class="relic-codex-card collected">
                    <div class="relic-codex-badge">已收錄</div>
                    <div class="relic-codex-icon">${ke(f.id)}</div>
                    <div class="relic-codex-name">${f.name}</div>
                    <div class="relic-codex-text">${f.text}</div>
                  </div>
                `:`
                    <div class="relic-codex-card locked-card">
                      <div class="relic-codex-icon">？</div>
                      <div class="relic-codex-name">未收錄遺物</div>
                      <div class="relic-codex-text muted">取得途徑：擊敗菁英敵人、商店購買或事件「乾井」取得</div>
                    </div>
                  `).join("")}
          </div>
        `}
      </div>
    `,e.querySelector("#tab-codex-cards").addEventListener("click",()=>{i="cards",h()}),e.querySelector("#tab-codex-relics").addEventListener("click",()=>{i="relics",h()}),e.querySelector("#btn-codex-back").addEventListener("click",a)}h()}function Mr(e,t,n,{cardCatalog:r,unlockProgress:a,onDone:s,onStartBattle:i,onHeroDied:d}){let c=null,l=!1;function p(){var o;e.innerHTML=`
      <div class="screen-root placeholder-root">
        ${Ie()}
        <div class="reward-scroll event-scroll">
          <div class="rest-header-badge">臨汴奇遇</div>
          <h2>${n.title}</h2>
          <div class="scene-banner">${qe(n.id,n.title)}</div>
          <p class="event-desc">${n.description}</p>
          <div class="event-status">目前生命：<strong>${t.heroHp}/${t.heroMaxHp}</strong> ｜ 水票：<strong>${t.tickets}</strong></div>

          ${c===null?`
            <div class="event-options">
              ${n.options.map(u=>{const h=u.costTickets>0&&t.tickets<u.costTickets;return`
                    <button class="btn event-opt-btn" data-opt-id="${u.id}" ${h?"disabled":""}>
                      ${u.label}${h?"（水票不足）":""}
                    </button>
                  `}).join("")}
            </div>
          `:`
            <div class="event-result">${c}</div>
            <button class="btn primary" id="btn-event-continue">${l?"前往結算":"繼續前進"}</button>
          `}
        </div>
      </div>
    `,e.querySelectorAll("[data-opt-id]").forEach(u=>{u.addEventListener("click",()=>{O.playPaper();const h=cr(t,n.id,u.dataset.optId,{cardCatalog:r,unlockProgress:a});if(h.startBattle){i(h.startBattle);return}c=h.message,l=h.heroDied,p()})}),(o=e.querySelector("#btn-event-continue"))==null||o.addEventListener("click",()=>{l?d():s()})}p()}function Sr(e,{savedSnapshot:t,profilesData:n,unlockProgress:r,relicCatalog:a=[],muted:s,onToggleMute:i,onSwitchProfile:d,onCreateProfile:c,onExportCode:l,onImportCode:p,onResumeRun:o,onAbandonSavedRun:u,onStartRun:h,onStartEndless:f,onOpenCodex:_,onOpenRelicCodex:k,onTestUnlock:$}){var b;const I="1.0.6",M="2026/12/14 01:02:45",R=((b=n==null?void 0:n.profiles)==null?void 0:b.find(g=>g.id===n.activeId))||{label:"旅人一號"},K=((r==null?void 0:r.collectedCards)||[]).length,q=(r==null?void 0:r.collectedRelics)||[],m=new Set(q),L=(r==null?void 0:r.stats)||{wins:0,bestLayer:0,endlessBestLayer:0},D=(L.wins||0)>0||((r==null?void 0:r.batches)||[]).includes("U3");let T=null,U="",y="",E="",x=new Set(q);const A="https://ggs7719.github.io/fenshuibian/",B="我正在玩水墨水利策略卡牌遊戲《分水汴》！快來一起引水抗旱、調度三渠！",v=encodeURIComponent(A),S=encodeURIComponent(B),F=encodeURIComponent(`${B}
${A}`);function N(){var V,Z,Q,Me,dt,ut,pt,ft,ht,mt,yt,bt,vt,gt,_t,wt,kt,$t,Lt,Et,xt,Tt;e.innerHTML=`
      <div class="screen-root home-root">
        <div class="home-dynamic-bg" aria-hidden="true">
          <div class="home-sun-glow"></div>
          <div class="home-river-wave wave-1"></div>
          <div class="home-river-wave wave-2"></div>
          <div class="home-river-wave wave-3"></div>
          <div class="home-ripple r1"></div>
          <div class="home-ripple r2"></div>
          <span class="home-petal p1"></span>
          <span class="home-petal p2"></span>
          <span class="home-petal p3"></span>
          <span class="home-petal p4"></span>
          <span class="home-petal p5"></span>
          <span class="home-petal p6"></span>
        </div>
        ${Ie()}
        <div class="home-top-utils">
          <div class="home-left-utils">
            <span class="home-version">v${I}｜${M}</span>
            <span class="profile-chip">旅人：<strong>${R.label}</strong>（最高第 ${L.bestLayer} 層・已收錄 ${K}/30 卡・${q.length}/${a.length||12} 遺物）</span>
          </div>
          <div class="home-right-utils">
            <button class="btn" id="btn-open-settings">設定</button>
            <button class="btn" id="btn-share-game">分享</button>
          </div>
        </div>

        <div class="home-header">
          <h1 class="game-title">分水汴</h1>
          <p class="game-subtitle">臨汴水都・水墨卡牌 Roguelike（本機匿名存檔，不蒐集個資）</p>
        </div>

        <div class="faction-row">
          <div class="faction-card active">
            <img class="faction-portrait" src="./assets/hero_shenqing.webp" alt="淨水師・沈清" />
            <h3>淨水師・沈清</h3>
            <p>維持水位、淨化污染、中後期發力。起始生命 20。</p>
            ${K>0?`<span class="tag-collected-hint">新局起始牌組將隨機抽入 ${Math.min(3,K)} 張已收錄卡</span>`:'<span class="tag-ready">可遊玩</span>'}
          </div>

          <div class="faction-card locked faction-merchant">
            <div class="faction-emblem locked-silhouette merchant-emblem">商</div>
            <h3>商會</h3>
            <p>囤水致富、返利交易</p>
            <span class="tag-locked">正式版開放</span>
          </div>

          <div class="faction-card locked faction-pirate">
            <div class="faction-emblem locked-silhouette pirate-emblem">盜</div>
            <h3>海盜</h3>
            <p>截流搶水、速攻突襲</p>
            <span class="tag-locked">正式版開放</span>
          </div>
        </div>

        <div class="home-actions">
          ${t?`
            <div class="resume-bar">
              <span>偵測到進行中的一輪（${t.runState.mode==="endless"?`無盡第 ${t.runState.totalLayer||0} 層`:`第 ${t.runState.currentLayer} 層`}・生命 ${t.runState.heroHp}/${t.runState.heroMaxHp}）</span>
              <button class="btn primary" id="btn-resume-run">續玩</button>
              <button class="btn danger" id="btn-abandon-saved">放棄本輪</button>
            </div>
          `:""}
          <div class="home-buttons">
            <button class="btn primary" id="btn-start-run">開始新局</button>
            ${D?'<button class="btn accent-endless" id="btn-start-endless">無盡模式</button>':""}
            <button class="btn btn-codex-cards" id="btn-open-codex">圖鑑</button>
            <a
              class="btn feedback-link-btn"
              id="btn-feedback"
              href="https://docs.google.com/forms/d/e/1FAIpQLSedq2Cp8nI4wCMNOsW0p8GCqR5vXiDSqhmccmct38XEcQdkEg/viewform"
              target="_blank"
              rel="noopener noreferrer"
            >意見回饋</a>
          </div>
        </div>

        ${T==="settings"?`
          <div class="overlay">
            <div class="modal modal-wide profile-modal">
              <h3>遊戲設定與旅人管理</h3>
              <div class="settings-grid">
                <button class="btn" id="btn-home-mute">${s?"音效：關（點此開啟）":"音效：開（點此靜音）"}</button>
                <button class="btn" id="btn-home-fullscreen">${Ae()?"退出全螢幕":"切換全螢幕"}</button>
                <button class="btn" id="btn-open-profiles">切換／新增旅人（${R.label}）</button>
                <button class="btn" id="btn-open-backup">匿名進度碼備份／還原</button>
                <button class="btn" id="btn-test-unlock">預覽解鎖翻卡特效</button>
              </div>
              <label class="seed-label">
                自訂種子碼（留空隨機）：
                <input type="text" id="seed-input" value="${E}" placeholder="例如 20261217" />
              </label>
              <button class="btn primary" id="btn-close-home-modal">完成設定</button>
            </div>
          </div>
        `:T==="profiles"?`
          <div class="overlay">
            <div class="modal modal-wide profile-modal">
              <h3>切換或新增旅人檔案（純本機儲存・免個資）</h3>
              <div class="profile-list">
                ${((n==null?void 0:n.profiles)||[]).map(H=>`
                  <button class="btn ${H.id===n.activeId?"primary":""}" data-switch-pid="${H.id}">
                    ${H.label}${H.id===n.activeId?"（使用中）":""}
                  </button>
                `).join("")}
              </div>
              <div class="profile-create-row">
                <input type="text" id="new-profile-name" placeholder="匿名代號（留空自動編號）" maxlength="16" />
                <button class="btn primary" id="btn-create-profile">新增旅人</button>
              </div>
              <button class="btn" id="btn-close-home-modal">關閉</button>
            </div>
          </div>
        `:T==="backup"?`
          <div class="overlay">
            <div class="modal modal-wide profile-modal">
              <h3>匿名進度碼備份／還原（跨裝置延續進度與圖鑑）</h3>
              <p class="muted">複製或記下下方精簡進度碼即可跨裝置還原旅人圖鑑與通關進度（不含任何個人資料）：</p>
              <div class="profile-create-row">
                <input type="text" id="progress-code-box" value="${l()}" readonly style="font-family:monospace;font-size:16px;font-weight:bold;letter-spacing:1px;text-align:center;" />
                <button class="btn" id="btn-copy-progress-code">複製進度碼</button>
              </div>
              <div class="profile-create-row">
                <input type="text" id="import-code-input" placeholder="貼上其他裝置的進度碼匯入..." />
                <button class="btn primary" id="btn-import-code">匯入進度</button>
              </div>
              ${U?`<div class="event-result">${U}</div>`:""}
              <button class="btn" id="btn-close-home-modal">關閉</button>
            </div>
          </div>
        `:T==="share"?`
          <div class="overlay">
            <div class="modal modal-wide share-modal">
              <h3>分享《分水汴》給好友</h3>
              <p class="muted">${B}</p>
              <div class="share-platform-grid">
                <a
                  class="btn share-btn share-line"
                  id="btn-share-line"
                  href="https://social-plugins.line.me/lineit/share?url=${v}&text=${S}"
                  target="_blank"
                  rel="noopener noreferrer"
                >LINE 分享</a>
                <a
                  class="btn share-btn share-fb"
                  id="btn-share-fb"
                  href="https://www.facebook.com/sharer/sharer.php?u=${v}&quote=${S}"
                  target="_blank"
                  rel="noopener noreferrer"
                >Facebook 分享</a>
                <button class="btn share-btn share-ig" id="btn-share-ig">Instagram 分享</button>
                <a
                  class="btn share-btn share-threads"
                  id="btn-share-threads"
                  href="https://www.threads.net/intent/post?text=${F}"
                  target="_blank"
                  rel="noopener noreferrer"
                >Threads 分享</a>
              </div>
              <div class="share-copy-row">
                <input type="text" id="share-url-input" value="${A}" readonly />
                <button class="btn primary" id="btn-copy-share-link">複製連結</button>
                ${typeof navigator<"u"&&typeof navigator.share=="function"?'<button class="btn" id="btn-native-share">系統分享</button>':""}
              </div>
              ${y?`<div class="event-result">${y}</div>`:""}
              <button class="btn" id="btn-close-home-modal">關閉</button>
            </div>
          </div>
        `:T==="endless"?`
          <div class="overlay">
            <div class="modal modal-wide endless-prep-modal">
              <h3>🌊 無盡模式出征整備</h3>
              <p class="muted">
                無盡模式每 10 層擊敗羅三刀後將進入下一輪且敵人逐步增強，並記錄您走到的最高層數（目前紀錄：<strong>第 ${L.endlessBestLayer||0} 層</strong>）。<br/>
                已收錄卡牌（<strong>${K} 張</strong>）可於開局抽入及戰鬥／商店取得！
              </p>
              <div class="endless-relic-section">
                <div class="endless-relic-header">
                  <strong>選擇攜帶的已收集遺物（已選 ${x.size} / ${q.length} 件）：</strong>
                  <div class="endless-relic-quick">
                    <button class="btn btn-sm" id="btn-endless-all-relics" ${q.length===0?"disabled":""}>全選</button>
                    <button class="btn btn-sm" id="btn-endless-clear-relics" ${q.length===0?"disabled":""}>全不選</button>
                  </div>
                </div>
                ${q.length===0?'<div class="muted" style="padding:12px;">尚未收集任何遺物（可先在標準模式擊敗菁英、商店或「乾井」事件取得遺物），仍可直接挑戰無盡模式！</div>':`
                  <div class="endless-relic-grid">
                    ${a.filter(H=>m.has(H.id)).map(H=>`
                      <button type="button" class="endless-relic-chip ${x.has(H.id)?"selected":""}" data-endless-relic="${H.id}">
                        <strong>${ke(H.id)} ${H.name}</strong>
                        <span>${H.text}</span>
                      </button>
                    `).join("")}
                  </div>
                `}
              </div>
              <div class="endless-prep-actions">
                <button class="btn" id="btn-close-home-modal">取消</button>
                <button class="btn primary" id="btn-confirm-endless">啟程無盡水都</button>
              </div>
            </div>
          </div>
        `:""}
      </div>
    `,(V=e.querySelector("#btn-open-settings"))==null||V.addEventListener("click",()=>{T="settings",N()}),(Z=e.querySelector("#seed-input"))==null||Z.addEventListener("input",H=>{E=H.target.value}),(Q=e.querySelector("#btn-home-mute"))==null||Q.addEventListener("click",i),(Me=e.querySelector("#btn-home-fullscreen"))==null||Me.addEventListener("click",async()=>{await en(),N()}),(dt=e.querySelector("#btn-open-profiles"))==null||dt.addEventListener("click",()=>{T="profiles",N()}),(ut=e.querySelector("#btn-open-backup"))==null||ut.addEventListener("click",()=>{T="backup",U="",N()}),(pt=e.querySelector("#btn-share-game"))==null||pt.addEventListener("click",()=>{T="share",y="",N()});const g=async(H,Y)=>{var ee;try{(ee=navigator.clipboard)!=null&&ee.writeText&&await navigator.clipboard.writeText(H),y=Y}catch{y="請手動複製上方連結進行分享。"}N()};(ft=e.querySelector("#btn-share-ig"))==null||ft.addEventListener("click",async()=>{await g(`${B}
${A}`,"已複製分享文案與連結！開啟 Instagram 後可於貼文或限時動態貼上。"),window.open("https://www.instagram.com/","_blank","noopener,noreferrer")}),(ht=e.querySelector("#btn-copy-share-link"))==null||ht.addEventListener("click",()=>{g(`${B}
${A}`,"已複製遊戲分享文案與連結！")}),(mt=e.querySelector("#btn-native-share"))==null||mt.addEventListener("click",async()=>{try{await navigator.share({title:"分水汴",text:B,url:A})}catch{}}),(yt=e.querySelector("#btn-close-home-modal"))==null||yt.addEventListener("click",()=>{T=null,N()}),e.querySelectorAll("[data-switch-pid]").forEach(H=>{H.addEventListener("click",()=>{T=null,d(H.dataset.switchPid)})}),(bt=e.querySelector("#btn-create-profile"))==null||bt.addEventListener("click",()=>{var Y;const H=((Y=e.querySelector("#new-profile-name"))==null?void 0:Y.value)||"";T=null,c(H)}),(vt=e.querySelector("#btn-copy-progress-code"))==null||vt.addEventListener("click",async()=>{var Y,ee;const H=((Y=e.querySelector("#progress-code-box"))==null?void 0:Y.value)||"";try{(ee=navigator.clipboard)!=null&&ee.writeText&&await navigator.clipboard.writeText(H),U=`已複製進度碼：${H}`}catch{U=`請手動複製：${H}`}N()}),(gt=e.querySelector("#btn-import-code"))==null||gt.addEventListener("click",()=>{var Y;const H=((Y=e.querySelector("#import-code-input"))==null?void 0:Y.value)||"";try{p(H),T=null}catch(ee){U=`匯入失敗：${ee.message}`,N()}}),(_t=e.querySelector("#btn-resume-run"))==null||_t.addEventListener("click",()=>{window.matchMedia("(pointer: coarse)").matches&&Ze(),o()}),(wt=e.querySelector("#btn-abandon-saved"))==null||wt.addEventListener("click",u);function G(){var ee;const H=(((ee=e.querySelector("#seed-input"))==null?void 0:ee.value)??E).trim();let Y=Date.now()&2147483647;if(H){const It=Number(H);Y=Number.isFinite(It)?It|0:[...H].reduce((dn,un)=>dn*31+un.charCodeAt(0)|0,0)}return Y}e.querySelector("#btn-start-run").addEventListener("click",()=>{window.matchMedia("(pointer: coarse)").matches&&Ze(),h(G())}),(kt=e.querySelector("#btn-start-endless"))==null||kt.addEventListener("click",()=>{T="endless",N()}),e.querySelectorAll("[data-endless-relic]").forEach(H=>{H.addEventListener("click",()=>{const Y=H.dataset.endlessRelic;x.has(Y)?x.delete(Y):x.add(Y),N()})}),($t=e.querySelector("#btn-endless-all-relics"))==null||$t.addEventListener("click",()=>{x=new Set(q),N()}),(Lt=e.querySelector("#btn-endless-clear-relics"))==null||Lt.addEventListener("click",()=>{x.clear(),N()}),(Et=e.querySelector("#btn-confirm-endless"))==null||Et.addEventListener("click",()=>{window.matchMedia("(pointer: coarse)").matches&&Ze(),T=null,f(G(),[...x])}),e.querySelector("#btn-open-codex").addEventListener("click",_),(xt=e.querySelector("#btn-open-relic-codex"))==null||xt.addEventListener("click",k),(Tt=e.querySelector("#btn-test-unlock"))==null||Tt.addEventListener("click",$)}N()}function be(e){const t={battle:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M5 23 L21 7 M17 5 L23 5 L23 11 M7 5 L23 21 M5 11 L5 5 L11 5" stroke="#2c2721" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',elite:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M7 10 Q14 4 21 10 L23 20 Q14 25 5 20 Z" fill="rgba(168,50,45,0.18)" stroke="#8e1e1a" stroke-width="2.2"/><path d="M9 6 L6 3 M19 6 L22 3 M10 14 L12 15 M18 14 L16 15 M11 19 Q14 17 17 19" stroke="#8e1e1a" stroke-width="2" stroke-linecap="round"/></svg>',event:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><rect x="7" y="5" width="14" height="18" rx="2" fill="#f7eedc" stroke="#5a452c" stroke-width="2"/><path d="M5 7 H23 M5 21 H23 M10 11 H18 M10 15 H16" stroke="#5a452c" stroke-width="1.8" stroke-linecap="round"/></svg>',shop:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3 V6 M9 9 Q14 6 19 9 L20 18 Q14 21 8 18 Z M14 21 V25" fill="rgba(217,155,38,0.28)" stroke="#a36b09" stroke-width="2" stroke-linecap="round"/><path d="M14 9 V18" stroke="#a36b09" stroke-width="1.5"/></svg>',rest:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 4 Q21 13 21 17 A7 7 0 0 1 7 17 Q7 13 14 4 Z" fill="rgba(43,110,125,0.28)" stroke="#1b4d58" stroke-width="2"/><path d="M6 24 Q14 21 22 24" stroke="#2b6e7d" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',boss:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M5 10 L9 5 L14 9 L19 5 L23 10 L21 21 Q14 25 7 21 Z" fill="rgba(168,50,45,0.28)" stroke="#801b17" stroke-width="2.2" stroke-linejoin="round"/><path d="M10 14 L14 18 L18 14" stroke="#801b17" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'};return t[e]||t.battle}const fe={battle:{label:"戰鬥",icon:be("battle")},elite:{label:"菁英",icon:be("elite")},event:{label:"事件",icon:be("event")},shop:{label:"商店",icon:be("shop")},rest:{label:"修渠",icon:be("rest")},boss:{label:"羅三刀",icon:be("boss")}};function Cr(e,t,n,r,a,s){const i=new Map(n.map(y=>[y.id,y])),d=t.currentNodeId&&t.map.flat().find(y=>y.id===t.currentNodeId),c=new Set;t.currentLayer===0?t.map[0].forEach(y=>c.add(y.id)):d&&d.next.forEach(y=>c.add(y));const l=e.classList.contains("stage-mobile-landscape"),o=(parseInt(e.style.width,10)||1280)-100,u=500,h=l?116:90,f=l?84:66,_=l?132:104,k=l?96:78,$=(l?78:70)+h/2,I=_/2+16,M=(o-$-I)/9,R=58,K=(u-R-6)/3,q=[0,1,2].map(y=>Math.round(R+K*(y+.5))),m=(y,E)=>({x:Math.round($+y*M),y:q[E]}),L=["北渠","中渠","南渠"],D={};t.map.flat().forEach(y=>{c.has(y.id)&&(D[y.col]=y.id)});const T=[],U=[];for(let y=0;y<9;y++)for(const E of t.map[y]){const x=m(y,E.col);for(const A of E.next){const B=t.map[y+1].find(g=>g.id===A);if(!B)continue;const v=m(y+1,B.col),S=E.visited&&B.visited,F=E.visited&&c.has(B.id),N=(x.x+v.x)/2,b=`M${x.x},${x.y} C${N},${x.y} ${N},${v.y} ${v.x},${v.y}`;F&&!S&&U.push(`<path d="${b}" class="map-edge-hit" data-edge-target="${B.id}" fill="none" />`),S?T.push(`<path d="${b}" class="map-edge-lit" fill="none" />`):F?T.push(`<path d="${b}" class="map-edge-next" fill="none" />`):T.push(`<path d="${b}" class="map-edge-idle" fill="none" />`)}}e.innerHTML=`
    <div class="screen-root map-root">
      ${Ie()}
      <header class="screen-header map-header">
        <div class="run-stats">
          <span class="stat-pill"><strong>沈清</strong> 生命 ${t.heroHp}/${t.heroMaxHp}</span>
          <span class="stat-pill">水票：<strong>${t.tickets}</strong></span>
          <span class="stat-pill">牌組：<strong>${t.deck.length}</strong> 張</span>
          <span class="stat-pill">${t.mode==="endless"?`無盡第 <strong>${t.totalLayer||0}</strong> 層（第 ${t.endlessCycle||1} 輪）`:`層數：<strong>${t.currentLayer}/10</strong>`}</span>
          <span class="stat-pill muted">種子：${t.seed}</span>
        </div>
        <div class="map-header-btns">
          <button class="btn" id="btn-map-edit-deck">編輯牌組</button>
          <button class="btn danger" id="btn-abandon-run">放棄本輪</button>
        </div>
      </header>

      <div class="relic-strip">
        遺物：${t.relics.length===0?'<span class="muted">尚未獲得遺物</span>':t.relics.map(y=>{var E,x;return`<span class="relic-pill" title="${((E=i.get(y))==null?void 0:E.text)||""}">${ke(y)} ${((x=i.get(y))==null?void 0:x.name)||y}</span>`}).join("")}
      </div>

      <div class="map-board ${l?"map-board-mobile":""}" style="width:${o}px;height:${u}px;--node-w:${h}px;--node-h:${f}px;--boss-w:${_}px;--boss-h:${k}px;">
        <div class="map-scroll-title">臨汴三渠輿圖</div>
        ${q.map((y,E)=>`
          <div class="map-row-band" style="top:${Math.round(y-K/2)}px;height:${Math.round(K)}px;"></div>
          <button class="map-canal-label" style="top:${y-22}px;" data-canal-col="${E}" ${D[E]?"":"disabled"} title="${D[E]?"點擊前往"+L[E]+"可達節點":L[E]}">${L[E]}</button>`).join("")}
        <svg class="map-lines" width="${o}" height="${u}">
          <!-- Decorative winding ink waterways -->
          ${q.map(y=>`<path d="M${$-40},${y} Q${Math.round(o*.27)},${y-28} ${Math.round(o*.5)},${y+4} T${o-30},${y}" class="bg-river-path" fill="none"/>`).join("")}
          ${T.join("")}
          ${U.join("")}
        </svg>
        ${t.map.map((y,E)=>y.map(x=>{const A=m(E,x.col),B=c.has(x.id),v=fe[x.type]||{label:x.type,icon:"●"},S=x.type==="boss";return`
                  <button
                    class="map-node type-${x.type} ${x.visited?"visited":""} ${B?"reachable":""}"
                    style="left:${A.x-(S?_:h)/2}px;top:${A.y-(S?k:f)/2}px;"
                    data-node-id="${x.id}"
                    ${B?"":"disabled"}
                  >
                    <div class="node-icon">${v.icon}</div>
                    <div class="node-text">
                      <span class="node-layer">L${t.mode==="endless"?((t.endlessCycle||1)-1)*10+x.layer:x.layer}</span>
                      <span class="node-label">${v.label}</span>
                    </div>
                  </button>
                `}).join("")).join("")}
      </div>

      <div class="map-legend-bar">
        <span>${fe.battle.icon} 普通戰鬥</span>
        <span>${fe.elite.icon} 菁英（掉遺物）</span>
        <span>${fe.shop.icon} 商店</span>
        <span>${fe.event.icon} 隨機事件</span>
        <span>${fe.rest.icon} 修渠（回血／升級）</span>
        <span>${fe.boss.icon} 第10層 Boss・羅三刀</span>
      </div>
    </div>
  `,e.querySelectorAll("[data-node-id]").forEach(y=>{y.addEventListener("click",()=>{r(y.dataset.nodeId)})}),e.querySelectorAll("[data-edge-target]").forEach(y=>{y.addEventListener("click",()=>r(y.dataset.edgeTarget))}),e.querySelectorAll("[data-canal-col]").forEach(y=>{y.addEventListener("click",()=>{const E=D[y.dataset.canalCol];E&&r(E)})}),e.querySelector("#btn-map-edit-deck").addEventListener("click",a),e.querySelector("#btn-abandon-run").addEventListener("click",s)}function Rr(e,t,n,r){let a="choose",s="";const i=Math.round(t.heroMaxHp*.3),d=t.relics.includes("levee_map"),c=i+(d?3:0);function l(){var p,o,u,h;e.innerHTML=`
      <div class="screen-root placeholder-root">
        ${Ie()}
        <div class="reward-scroll rest-scroll">
          <div class="rest-header-badge">渠畔營地</div>
          <h2>修渠整頓</h2>
          <div class="scene-banner">${qe("rest_canal","修渠")}</div>
          <p>沈清目前生命：<strong>${t.heroHp} / ${t.heroMaxHp}</strong></p>

          ${a==="choose"?`
            <div class="event-options">
              <button class="btn event-opt-btn" id="btn-rest-heal">
                💧 修渠回復：回復 ${c} 點生命${d?"（含堤防圖 +3）":""}
              </button>
              <button class="btn event-opt-btn" id="btn-rest-upgrade">
                🔨 整修器械：升級牌組中 1 張卡牌
              </button>
            </div>
          `:a==="upgrade"?`
            <h3>選擇要升級的卡牌（已升級顯示「＋」，不可重複升級）</h3>
            <div class="deck-pick-grid">
              ${t.deck.map((f,_)=>{const k=n.find($=>$.id===f.id);return`
                    <button
                      class="btn deck-pick-btn ${f.upgraded?"upgraded-done":""}"
                      data-upgrade-idx="${_}"
                      ${f.upgraded?"disabled":""}
                    >
                      ${(k==null?void 0:k.name)||f.id}${f.upgraded?"＋ (已升級)":""}
                    </button>
                  `}).join("")}
            </div>
            <button class="btn" id="btn-upgrade-back">返回選項</button>
          `:`
            <div class="event-result">${s}</div>
            <button class="btn primary" id="btn-rest-done">返回地圖</button>
          `}
        </div>
      </div>
    `,(p=e.querySelector("#btn-rest-heal"))==null||p.addEventListener("click",()=>{O.playCleanse(),s=`修渠完成，回復了 ${Yn(t)} 點生命。`,a="done",l()}),(o=e.querySelector("#btn-rest-upgrade"))==null||o.addEventListener("click",()=>{O.playPaper(),a="upgrade",l()}),e.querySelectorAll("[data-upgrade-idx]").forEach(f=>{f.addEventListener("click",()=>{O.playWater();const _=Number(f.dataset.upgradeIdx);Kn(t,_);const k=n.find($=>$.id===t.deck[_].id);s=`已升級「${(k==null?void 0:k.name)||t.deck[_].id}＋」！`,a="done",l()})}),(u=e.querySelector("#btn-upgrade-back"))==null||u.addEventListener("click",()=>{a="choose",l()}),(h=e.querySelector("#btn-rest-done"))==null||h.addEventListener("click",r)}l()}function nn(e,t,n,r){Array.isArray(t.reserve)||(t.reserve=[]);const a=new Map(n.map(c=>[c.id,c]));let s=`點擊出戰牌組的卡牌可移至備用牌庫（出戰至少需 ${Le} 張）；點擊備用牌庫的卡牌可加入出戰。`;const i=document.createElement("div");i.className="overlay";function d(){const c=t.deck.length>Le;i.innerHTML=`
      <div class="modal modal-wide deck-editor-modal">
        <div class="de-header">
          <h3>編輯牌組</h3>
          <span class="de-msg">${s}</span>
        </div>

        <div class="de-section">
          <h4>出戰牌組（${t.deck.length} 張，至少 ${Le} 張）</h4>
          <div class="de-grid">
            ${t.deck.map((l,p)=>{const o=a.get(l.id);return`
                  <button
                    class="btn de-card-btn"
                    data-to-reserve="${p}"
                    data-card-id="${l.id}"
                    data-card-upgraded="${l.upgraded?"1":"0"}"
                    ${c?"":"disabled"}
                    title="右鍵查看詳細說明"
                  >
                    <span class="de-cost">${(o==null?void 0:o.cost)??"?"}水</span>
                    <span class="de-name">${(o==null?void 0:o.name)||l.id}${l.upgraded?"＋":""}</span>
                    <span class="de-action">${c?"→ 備用":"已達下限"}</span>
                  </button>
                `}).join("")}
          </div>
        </div>

        <div class="de-section">
          <h4>備用牌庫（${t.reserve.length} 張）</h4>
          <div class="de-grid">
            ${t.reserve.length===0?'<div class="muted">目前沒有備用卡牌</div>':t.reserve.map((l,p)=>{const o=a.get(l.id);return`
                        <button
                          class="btn de-card-btn reserve-item"
                          data-to-deck="${p}"
                          data-card-id="${l.id}"
                          data-card-upgraded="${l.upgraded?"1":"0"}"
                          title="右鍵查看詳細說明"
                        >
                          <span class="de-cost">${(o==null?void 0:o.cost)??"?"}水</span>
                          <span class="de-name">${(o==null?void 0:o.name)||l.id}${l.upgraded?"＋":""}</span>
                          <span class="de-action">→ 出戰</span>
                        </button>
                      `}).join("")}
          </div>
        </div>

        <button class="btn primary" id="btn-de-done">完成編輯</button>
      </div>
    `,i.querySelectorAll("[data-to-reserve]").forEach(l=>{l.addEventListener("click",()=>{try{Jn(t,Number(l.dataset.toReserve)),s="已移至備用牌庫。"}catch(p){s=p.message}d()})}),i.querySelectorAll("[data-to-deck]").forEach(l=>{l.addEventListener("click",()=>{try{zn(t,Number(l.dataset.toDeck)),s="已加入出戰牌組。"}catch(p){s=p.message}d()})}),i.querySelector("#btn-de-done").addEventListener("click",()=>{i.remove(),r&&r()})}d(),e.appendChild(i)}function Dr(e,t,n,{runState:r,cardCatalog:a,recovery:s,onEditDeckSaved:i,onComplete:d}){let c=null,l=!1,p=!1,o=null,u=!n||t.relicChoices.length===0,h=0;function f(){var I,M,R,K,q;const _=s?`戰後休整：${s.healed>0?`回復 +${s.healed} 生命`:"生命已滿"}`:"",k=c?t.cardChoices.find(m=>m.id===c):null,$=o?t.relicChoices.find(m=>m.id===o):null;e.innerHTML=`
      <div class="screen-root reward-root">
        <div class="reward-scroll">
          <h2>${n?"菁英戰勝利獎勵":"戰鬥勝利獎勵"}</h2>
          <div class="reward-tickets">
            獲得水票：<strong>+${t.tickets+h}</strong>
            ${_?`<div class="reward-recovery">${_}</div>`:""}
          </div>

          <div class="reward-section">
            <h3>${p?l?"已確認：跳過選卡（+5 水票）":`已加入牌組：「${(k==null?void 0:k.name)||""}」`:"點選一張卡牌預選，再按確認加入牌組"}</h3>
            <div class="reward-cards">
              ${t.cardChoices.map(m=>`
                <button class="card rarity-${m.rarity} type-${m.type} ${c===m.id?"selected":""}" data-pick-card="${m.id}" data-card-id="${m.id}" title="右鍵查看詳細說明" ${p?"disabled":""}>
                  ${Pe(m.rarity)}
                  <div class="card-top">
                    <span class="card-cost">${m.cost}水</span>
                    <span class="card-type-badge badge-${m.type}">${m.type==="unit"?"單位":m.type==="building"?"建築":"法術"}</span>
                  </div>
                  ${re(m)}
                  <div class="card-name">${m.name}</div>
                  <div class="card-text">${m.text}</div>
                  <div class="card-stats stats-${m.type}">
                    ${m.type==="unit"?`攻 ${m.atk} ／ 血 ${m.hp}`:m.type==="building"?`⛩ 耐久 ${m.hp}`:"✦ 即時法術"}
                  </div>
                </button>
              `).join("")}
            </div>

            ${p?"":`
              <div class="reward-confirm-row">
                <button class="btn ${l?"selected":""}" id="btn-skip-card">跳過選卡（+5 水票）</button>
                <button class="btn primary" id="btn-confirm-card" ${c||l?"":"disabled"}>
                  ${l?"確認跳過選卡":k?`確認加入「${k.name}」`:"請先點選卡牌或跳過"}
                </button>
              </div>
            `}
          </div>

          ${n&&t.relicChoices.length>0?`
            <div class="reward-section">
              <h3>${u?`已獲得遺物：「${($==null?void 0:$.name)||""}」`:"點選一件遺物預選，再按確認領取"}</h3>
              <div class="reward-relics">
                ${t.relicChoices.map(m=>`
                  <button class="relic-choice ${o===m.id?"selected":""}" data-pick-relic="${m.id}" ${u?"disabled":""}>
                    <div class="relic-choice-icon">${ke(m.id)}</div>
                    <strong>${m.name}</strong>
                    <p>${m.text}</p>
                  </button>
                `).join("")}
              </div>
              ${u?"":`
                <button class="btn primary" id="btn-confirm-relic" ${o?"":"disabled"}>
                  ${$?`確認領取「${$.name}」`:"請先點選遺物"}
                </button>
              `}
            </div>
          `:""}

          <div class="reward-footer-btns">
            <button class="btn" id="btn-reward-edit-deck">編輯牌組 (${r.deck.length}張)</button>
            ${p&&u?'<button class="btn primary" id="btn-reward-done">繼續前進</button>':""}
          </div>
        </div>
      </div>
    `,e.querySelectorAll("[data-pick-card]").forEach(m=>{m.addEventListener("click",()=>{p||(c=m.dataset.pickCard,l=!1,f())})}),(I=e.querySelector("#btn-skip-card"))==null||I.addEventListener("click",()=>{p||(c=null,l=!0,f())}),(M=e.querySelector("#btn-confirm-card"))==null||M.addEventListener("click",()=>{if(!(p||!c&&!l)){if(p=!0,l?h=5:c&&r.deck.push({id:c,upgraded:!1}),i&&i(),p&&u){d({ticketsGained:t.tickets+h});return}f()}}),e.querySelectorAll("[data-pick-relic]").forEach(m=>{m.addEventListener("click",()=>{u||(o=m.dataset.pickRelic,f())})}),(R=e.querySelector("#btn-confirm-relic"))==null||R.addEventListener("click",()=>{if(!(u||!o)){if(u=!0,r.relics.push(o),i&&i(),p&&u){d({ticketsGained:t.tickets+h});return}f()}}),(K=e.querySelector("#btn-reward-edit-deck"))==null||K.addEventListener("click",()=>{nn(e,r,a,()=>{i&&i(),f()})}),(q=e.querySelector("#btn-reward-done"))==null||q.addEventListener("click",()=>{d({ticketsGained:t.tickets+h})})}f()}function Nr(e,t,n,r,a){let s=!1,i=t.relics.includes("merchant_iou")?"持有「商會欠條」，全場價格八折！":"歡迎光臨臨汴水市，每間店庫存固定，售完不補。";function d(){var c,l,p;e.innerHTML=`
      <div class="screen-root shop-root">
        <header class="screen-header">
          <div>
            <h2>臨汴商店</h2>
            <span class="shop-msg">${i}</span>
          </div>
          <div class="run-stats">
            <span>水票：<strong>${t.tickets}</strong></span>
            <span>牌組：<strong>${t.deck.length}</strong> 張</span>
            <button class="btn" id="btn-shop-leave">離開商店</button>
          </div>
        </header>

        <div class="shop-shelves">
          <section class="shop-section">
            <h3>卡牌</h3>
            <div class="shop-cards-row">
              ${n.cards.map((o,u)=>{const h=o.card,f=!o.sold&&t.tickets>=o.price;return`
                    <div class="shop-item">
                      <div class="card rarity-${h.rarity} type-${h.type} ${o.sold?"sold-card":""}" data-card-id="${h.id}" title="右鍵查看詳細說明">
                        ${Pe(h.rarity)}
                        <div class="card-top">
                          <span class="card-cost">${h.cost}水</span>
                          <span class="card-type-badge badge-${h.type}">${h.type==="unit"?"單位":h.type==="building"?"建築":"法術"}</span>
                        </div>
                        ${re(h)}
                        <div class="card-name">${h.name}</div>
                        <div class="card-text">${h.text}</div>
                        <div class="card-stats stats-${h.type}">
                          ${h.type==="unit"?`攻 ${h.atk} ／ 血 ${h.hp}`:h.type==="building"?`⛩ 耐久 ${h.hp}`:"✦ 即時法術"}
                        </div>
                      </div>
                      <button class="btn ${f?"primary":""}" data-buy-card="${u}" ${f?"":"disabled"}>
                        ${o.sold?"已售完":`購買 (${o.price} 水票)`}
                      </button>
                    </div>
                  `}).join("")}
            </div>
          </section>

          <section class="shop-section">
            <h3>遺物與服務</h3>
            <div class="shop-services-row">
              ${n.relicItem?`
                <div class="shop-service-box">
                  <h4>${ke(n.relicItem.relic.id)} ${n.relicItem.relic.name}</h4>
                  <p>${n.relicItem.relic.text}</p>
                  <button
                    class="btn ${!n.relicItem.sold&&t.tickets>=n.relicItem.price?"primary":""}"
                    id="btn-buy-relic"
                    ${n.relicItem.sold||t.tickets<n.relicItem.price?"disabled":""}
                  >
                    ${n.relicItem.sold?"已售完":`購買 (${n.relicItem.price} 水票)`}
                  </button>
                </div>
              `:'<div class="shop-service-box"><p>已無可售遺物</p></div>'}

              <div class="shop-service-box">
                <h4>移除卡牌</h4>
                <p>從牌組永久移除 1 張牌（每店限一次）</p>
                <button
                  class="btn ${!n.removeUsed&&t.deck.length>1&&t.tickets>=n.removePrice?"primary":""}"
                  id="btn-open-remove"
                  ${n.removeUsed||t.deck.length<=1||t.tickets<n.removePrice?"disabled":""}
                >
                  ${n.removeUsed?"已使用":`刪卡 (${n.removePrice} 水票)`}
                </button>
              </div>
            </div>
          </section>
        </div>

        ${s?`
          <div class="overlay">
            <div class="modal modal-wide">
              <h3>選擇要移除的卡牌</h3>
              <div class="deck-pick-grid">
                ${t.deck.map((o,u)=>{const h=r.find(f=>f.id===o.id);return`
                      <button class="btn deck-pick-btn" data-remove-idx="${u}">
                        ${(h==null?void 0:h.name)||o.id}${o.upgraded?"＋":""} (${(h==null?void 0:h.cost)??"?"}水)
                      </button>
                    `}).join("")}
              </div>
              <button class="btn" id="btn-cancel-remove">取消</button>
            </div>
          </div>
        `:""}
      </div>
    `,e.querySelector("#btn-shop-leave").addEventListener("click",a),e.querySelectorAll("[data-buy-card]").forEach(o=>{o.addEventListener("click",()=>{try{const u=Number(o.dataset.buyCard),h=n.cards[u].card.name;sr(t,n,u),i=`購得「${h}」！`}catch(u){i=u.message}d()})}),(c=e.querySelector("#btn-buy-relic"))==null||c.addEventListener("click",()=>{try{const o=n.relicItem.relic.name;ir(t,n),i=`購得遺物「${o}」！`}catch(o){i=o.message}d()}),(l=e.querySelector("#btn-open-remove"))==null||l.addEventListener("click",()=>{s=!0,d()}),e.querySelectorAll("[data-remove-idx]").forEach(o=>{o.addEventListener("click",()=>{try{lr(t,n,Number(o.dataset.removeIdx)),s=!1,i="已從牌組移除該卡牌。"}catch(u){i=u.message}d()})}),(p=e.querySelector("#btn-cancel-remove"))==null||p.addEventListener("click",()=>{s=!1,d()})}d()}function Hr(e,{result:t,runState:n,cardCatalog:r,relicCatalog:a,onBackHome:s}){const i=Math.max(1,Math.floor((Date.now()-(n.startedAt||Date.now()))/1e3)),d=String(Math.floor(i/60)).padStart(2,"0"),c=String(i%60).padStart(2,"0"),l=new Map(r.map(h=>[h.id,h])),p=new Map(a.map(h=>[h.id,h])),o=n.mode==="endless",u=o&&n.totalLayer||n.currentLayer;e.innerHTML=`
    <div class="screen-root summary-root">
      <div class="summary-panel">
        <div class="summary-badge ${t}">${o?`無盡模式・止步第 ${u} 層`:t==="victory"?"通關勝利！":"本輪戰敗"}</div>
        <div class="summary-meta">
          <span>到達層數：<strong>${o?`第 ${u} 層（第 ${n.endlessCycle||1} 輪）`:`${n.currentLayer} / 10`}</strong></span>
          <span>本輪用時：<strong>${d}:${c}</strong></span>
          <span>剩餘水票：<strong>${n.tickets}</strong></span>
          <span>種子碼：<strong>${n.seed}</strong></span>
        </div>

        <div class="summary-section">
          <h3>持有遺物（${n.relics.length} 件）</h3>
          <div class="summary-relics">
            ${n.relics.length===0?'<span class="muted">無</span>':n.relics.map(h=>{const f=p.get(h);return`<span class="relic-pill" title="${(f==null?void 0:f.text)||""}">${ke(h)} ${(f==null?void 0:f.name)||h}</span>`}).join("")}
          </div>
        </div>

        <div class="summary-section">
          <h3>最終牌組（${n.deck.length} 張）</h3>
          <div class="summary-deck-grid">
            ${n.deck.map(h=>{const f=l.get(h.id);return`<div class="summary-card-chip">${(f==null?void 0:f.name)||h.id}${h.upgraded?"＋":""} (${(f==null?void 0:f.cost)??"?"}水)</div>`}).join("")}
          </div>
        </div>

        <button class="btn primary" id="btn-summary-home">返回主畫面</button>
      </div>
    </div>
  `,e.querySelector("#btn-summary-home").addEventListener("click",s)}const qr=[{key:"順流",desc:"所在水道水位 ≥ 2（暢流／洪流）且未受污染時，觸發或持續獲得此效果。"},{key:"逆流",desc:"所在水道水位 ＝ 0（乾涸）時，觸發或持續獲得此效果。"},{key:"戰吼",desc:"將此單位／建築召喚進戰場時，立即觸發一次該效果。"},{key:"淨化",desc:"解除指定水道的「污染」狀態，恢復正常水位效果並停止扣血。"},{key:"蓄水",desc:"此單位死亡時，立即為我方返還指定數量的水量（可於本回合繼續使用）。"},{key:"沖刷",desc:"當此單位被移動到相鄰水道時，觸發額外效果。"},{key:"遠程",desc:"攻擊不受水道限制，可攻擊任意水道的敵方前排（空渠則打敵方水閘）。"},{key:"保留",desc:"回合結束時不會被自動棄掉，會留在手中直到下回合。"},{key:"速攻",desc:"召喚進場的當回合即可立即攻擊，無須等到下回合。"},{key:"建築卡",desc:"佔據我方 1 個站位格，不能主動攻擊但可被敵人攻擊，並適用該水道的水位效果。"},{key:"乾涸",desc:"水道水位為 0 時的狀態，無水流增益；Boss「決堤衝鋒」會依乾涸水道數造成傷害。"},{key:"洪流",desc:"水位達到上限 3 級，回合結束時對同水道敵方前排造成 2 點傷害（空渠改打水閘 1 點）。"},{key:"不衰減",desc:"此單位在場期間，所在水道於回合結束時不會自動水位 -1。"},{key:"污染",desc:"使該水道的水位效果全部失效，且回合結束時我方在該水道的單位各受 1 點傷害。"}],tt={purifier:"淨水師",neutral:"中立（臨汴市井）",merchant:"商會",pirate:"海盜"},Ur={starter:"起始",common:"普通",rare:"稀有",epic:"史詩"},Or={canal_apprentice:{short:"臨汴水學堂的年輕學徒，熟習三渠潮汐與引水步法。",full:"臨汴水學堂的年輕學徒，自幼隨師父巡視北中南三渠。只要渠水充盈暢流，他便能借水勢揮出更凌厲的招式，是淨水師最可靠的基礎戰力。"},purifier_acolyte:{short:"專司濾沙除濁的淨水侍從，能迅速驅散水道穢氣。",full:"身穿青布道袍的淨水侍從，隨身攜帶明礬與竹篩。每當水賊或商會向渠中傾倒濁泥，他總在第一時間踏入渠岸，重還一渠清冽。"},divert_chant:{short:"流傳百年的《分水歌訣》，念誦即可順勢開閘引水。",full:"臨汴初代治水師所留下的口訣：「上承天雨，下分三汴。」念誦歌訣並撥動水閘，不僅能迅速抬升指定水道水位，還能重整後續調度。"},clear_spring:{short:"取自汴山深井的清泉甘露，能撫平傷勢與乾渴。",full:"藏於山巖石縫的百年甘泉，水質澄澈甘甜。在漫長的護水征途中，一瓢清泉往往能讓瀕危的守渠人重新站起，繼續守住堤防。"},water_curtain:{short:"以急流織就的護身水幕，為同渠同伴擋下利刃。",full:"藉分水閘門激起的水霧與水牆，如柔韌的水晶簾幕護住整條水道的守軍，使敵人的刀箭難傷其根本。"},canal_child:{short:"熟知每條暗溝與小閘的臨汴孩童，總能率先引來活水。",full:"在臨汴河畔長大的機靈少年，赤足奔走於石堤之間。哪裡缺水，他便能從暗藏的支流撬開小木閘，替整條水道帶來生機。"},levee_mason:{short:"以糯米灰漿築堤的老石匠，守住水位不致流失。",full:"一生與青石、木樁為伴的築堤匠人。他所修補的石堤滴水不漏，只要他鎮守於水道之上，渠水便不會在夜裡悄然退去。"},reservoir_turtle:{short:"棲息於深潭的靈龜，甲殼能蓄存大量清泉。",full:"傳說中背負古城水脈的巨龜，性情沉穩耐打。即便倒下，其背甲中積蓄的清流也會化作甘泉回饋給治水師。"},curtain_guard:{short:"身披水紋藤甲的護閘衛士，在暢流中幾近不動如山。",full:"受過水幕術式鍛鍊的精銳衛兵。當渠水奔騰暢流時，水氣會自動凝結於他的盾牌之上，大幅減輕敵軍的斬擊。"},counterflow_angler:{short:"越是乾涸荒蕪的河床，這位孤僻釣叟的釣鉤越發致命。",full:"傳聞曾在枯水期獨守斷流十載的老漁翁。他不喜順境，反而專精在無水乾涸的渠道中伏擊敵軍，一竿揮出有如鐵鞭。"},flowing_swordsman:{short:"踏浪而行的劍客，借暢流之勢出劍如電、先發制人。",full:"臨汴江湖中最負盛名的游俠，常沿著水勢最急的河面踏波疾行。只要水道達到暢流，他一落地便能立即揮劍突襲。"},purifying_rain:{short:"天降靈雨洗刷三渠濁氣，令全城水道煥然一新。",full:"淨水師高階祈雨秘術。細密而帶著微光的青雨灑落北中南三渠，瞬間沖刷一切淤泥與污染，並替各渠補回生機。"},torrent_impact:{short:"將整條水道的水勢化作重錘，水位越高威力越驚人。",full:"借千鈞水壓直擊敵陣前排的霸道法術。若該水道正值洪流翻湧，這記激流衝擊足以將重甲敵將連人帶盾轟碎。"},heart_of_drought:{short:"封印旱災餘燼的古老祭壇，與水脈抗衡並反哺戰力。",full:"自大旱年代遺留的玄石核心，在無水之地反而散發詭異共鳴。勇於承擔逆流風險的治水師，會借它的力量在乾渠中逆轉戰局。"},waterwheel:{short:"日夜不息轉動的木製龍骨水車，源源不斷抬升水位。",full:"臨汴工匠集大成的水利機關。巨大木輪隨水波緩緩轉動，每回合自動將底層河水汲入所屬水道，奠定長期水勢優勢。"},flood_priest:{short:"執掌分水古禮的祭司，能引動三條大渠的澎湃潮汐。",full:"歷代守護分水汴主閘的大祭司。他手中銅杖一揮，不僅能同時為兩條水道注滿活水，還能喚來額外手牌延續攻勢。"},divert_decree:{short:"臨汴府頒發的銅符分水令，一令之下三渠齊漲。",full:"代表城主最高水權的青銅兵符與竹簡。一旦出示此令，全城閘門同時開啟，北中南三條水道齊聲上漲。"},nourish_earth:{short:"水足則萬物生，讓整條水道的守軍重煥活力。",full:"治水不僅為戰，更為潤澤一方水土。當清流漫過田畝，前線將士的傷勢亦隨之癒合，士氣大振。"},master_purifier:{short:"淨水師宗師，立於渠畔即可震懾一切污濁。",full:"沈清的授業恩師之一，畢生鑽研「清濁分離」之法。只要他在場，全城水道再也不受宵小污染，且每次淨化都能強化自身。"},levee_colossus:{short:"以千年護堤巨石與神木雕成的護城機關巨像。",full:"臨汴建城之初以整塊青岡岩打造的水閘巨靈。它靜立於前排如同不可逾越的城牆，水位越高其體魄愈發堅固。"},all_canals_one:{short:"分水汴終極奧義，萬流歸宗、全軍共鳴的壯闊奇景。",full:"傳說唯有真正理解「分而治之、合而為一」的渠主方能施展。三渠水勢瞬間匯聚，全軍獲得神力加持並重整旗鼓。"},old_master_shen_yuan:{short:"沈清之師「老渠主」，只要他在，水勢便永不枯竭。",full:"曾獨力守住臨汴水閘三十年的傳奇人物。雖已年邁，但只要他親自坐鎮戰場，便能穩住三渠根基並讓治水師如臂使指。"},water_carrier:{short:"每日挑水走街串巷的市井壯漢，踏實可靠。",full:"在臨汴城中，無論達官貴人或前線守軍，都離不開挑水夫一肩擔起的兩桶清泉，是平民中最堅韌的後盾。"},blacksmith_apprentice:{short:"專為水閘打造鐵鍊與絞盤的年輕鐵匠學徒。",full:"日日守在炭爐邊揮錘打鐵的少年，雖非正規軍旅，但一手鐵錘功夫在關鍵時刻也能替守軍敲出破口。"},traveling_doctor:{short:"背負藥箱雲遊四方的郎中，專治水土不服與刀傷。",full:"見多了旱澇之苦的仁醫，每逢戰事便主動隨隊出征。只要踏上戰場，他便會立即替疲憊的主帥包紮止血。"},night_watchman:{short:"深夜提燈打更的巡堤人，總能搶先察覺敵情。",full:"「天乾物燥，小心水賊！」每當夜幕低垂，他手執銅鑼與紙燈籠沿堤巡視，一有風吹草動便立刻回報並抽牌警示。"},fisherman:{short:"駕著扁舟與魚鷹穿梭急流的熟手漁夫。",full:"平時以打魚為生，戰時則將魚叉化作長矛。只要河水暢流起來，他便能趁著波濤替水師撈來更多補給與手牌。"},escort_guard:{short:"押運水票與糧草的江湖鏢師，大刀一橫威風凜凜。",full:"受雇護衛商旅與水車的資深武師。雖不精通水法，但憑藉一身紮實的硬功夫與大刀，總能劈開敵方前排。"},mechanism_artisan:{short:"戴著銅鏡的巧手機關匠，擅長修繕與改造各種水閘。",full:"對木齒輪與青銅絞盤瞭若指掌的奇才。他能一邊在場上協助築防，一邊替我方建築加固耐久度。"},tavern_keeper:{short:"臨汴河畔最熱鬧酒館的掌櫃，消息靈通且慷慨好客。",full:"三教九流都愛來他店裡喝上一碗。他出手闊綽，每次登場都自帶水票與補給，讓戰局運轉更加寬裕。"},storyteller:{short:"醒木一拍說盡三渠興衰的茶館說書人。",full:"看似文弱，實則以故事鼓舞人心。他口中「大禹治水」與「臨汴分汴」的傳奇，總能讓將士在手牌中保留關鍵底牌。"},old_apothecary:{short:"守著藥臼研製水毒解藥的老藥師。",full:"長年與河畔草藥為伍的醫者。在戰場上每過一回合，他都能熬出溫熱藥湯，穩穩替前排同伴與英雄回復元氣。"},linbian_militia:{short:"為保衛家園自發集結的臨汴百姓義勇軍。",full:"當羅三刀逼近城門，臨汴青壯紛紛拿起長槍走上堤防。單打獨鬥或許平凡，但只要同伴越多，他們的氣勢便越強盛！"},pump_guardian:{short:"鎮守高塔水泵的工程守衛，能將死水化為奔流。",full:"負責操作城防巨型提水塔的精銳工兵。一旦就位，他所守護的渠道便能立即獲得豐沛水勢支援。"}},Ut={unit:"調度兵法：單位進場當回合處於整備（速攻除外），若所在水道達「暢流（水位 ≥ 2）」可減 1 費並獲得攻擊 +1！",building:"築堤兵法：建築進駐站位後可替我方承傷並維持水道增益，適合置於前排保護後排主力或防止水位衰減。",spell:"行水兵法：法術可即時改變水位、治療或打擊敵陣；善用「免費分水」配合法術，能在一回合內打出洪流爆發！"},rn=`
  <div class="inspect-bg-decor" aria-hidden="true">
    <svg viewBox="0 0 800 220" preserveAspectRatio="none">
      <path d="M0,190 Q120,120 260,165 T540,145 T800,175 L800,220 L0,220 Z" fill="rgba(44,39,33,0.06)"/>
      <path d="M0,205 Q180,150 360,188 T700,165 L800,195 L800,220 L0,220 Z" fill="rgba(43,110,125,0.08)"/>
    </svg>
  </div>
`;function Br(e,t,n=!1){var o,u,h;if(!t)return;const r=e.querySelector(".inspect-overlay");r&&r.remove();const a=n&&((o=t.upgrade)==null?void 0:o.cost)!==void 0?t.upgrade.cost:t.cost,s=n&&((u=t.upgrade)==null?void 0:u.atk)!==void 0?t.upgrade.atk:t.atk,i=n&&((h=t.upgrade)==null?void 0:h.hp)!==void 0?t.upgrade.hp:t.hp,d=qr.filter(f=>(t.keywords||[]).includes(f.key)||(t.text||"").includes(f.key)),c=Or[t.id],l=c?d.length<=1?c.full:c.short:`${tt[t.faction]||"臨汴"}所屬的重要卡牌，善加調度可左右三渠戰局。`,p=document.createElement("div");p.className="overlay inspect-overlay",p.innerHTML=`
    <div class="modal inspect-modal">
      ${rn}
      <div class="inspect-left">
        <div class="inspect-art-wrap rarity-${t.rarity}">
          ${re(t)}
          <span class="inspect-seal-stamp">典藏</span>
        </div>
        <div class="inspect-meta">
          <span>勢力：${tt[t.faction]||t.faction}</span>
          <span>稀有度：${Ur[t.rarity]||t.rarity}</span>
        </div>
        <div class="inspect-lore-note">
          <strong>水利小箋</strong>
          <p>${Ut[t.type]||Ut.spell}</p>
        </div>
      </div>

      <div class="inspect-right">
        <div class="inspect-title-row">
          <h3>${t.name}${n?"＋":""}</h3>
          <span class="inspect-cost">${a} 水</span>
        </div>
        <div class="inspect-type-stats">
          ${t.type==="unit"?`單位卡｜攻擊 ${s} ／ 生命 ${i}`:t.type==="building"?`建築卡｜攻擊 ${s??0} ／ 生命 ${i}`:"法術卡"}
        </div>
        <div class="inspect-effect-box">${t.text}</div>

        <div class="inspect-lore-story">
          <h4>人物／背景典故</h4>
          <p>${l}</p>
        </div>

        <div class="inspect-skills">
          <h4>技能與關鍵字詳解</h4>
          ${d.length===0?'<div class="inspect-skill-item"><strong>【基礎調度】</strong>此卡牌無複雜關鍵字，出牌即可直接生效；搭配水道「暢流／洪流」能發揮更高價值。</div>':d.map(f=>`
                <div class="inspect-skill-item">
                  <strong>【${f.key}】</strong>${f.desc}
                </div>
              `).join("")}
        </div>

        <div class="inspect-footer-row">
          <span class="inspect-wave-ornament">〰 臨汴水經 〰</span>
          <button class="btn primary" id="btn-close-inspect">關閉（或點擊空白處）</button>
        </div>
      </div>
    </div>
  `,p.addEventListener("click",f=>{(f.target===p||f.target.id==="btn-close-inspect")&&p.remove()}),e.appendChild(p)}function Gr(e,t){if(!t)return;const n=e.querySelector(".inspect-overlay");n&&n.remove();const r={attack:"攻擊：對同水道我方前排（空渠則打英雄）造成等同攻擊力的傷害。",steal_water:"截水：使當前水位最高的水道水位 -1。",pollute:"污染：使一條未受污染的水道陷入污染（水位效果失效，回合結束我方單位扣 1 血）。",summon_mercenary:"召喚傭兵：於水道空位召喚 1 名商會傭兵（10血/3攻）。",summon_rusher:"召喚快手：於水道空位召喚 1 名衝渠快手（5血/3攻）。",raise_price:"漲價：使下回合玩家所有手牌費用 +1。",switch_lane_attack:"換渠突襲：移動至另一條水道並發動攻擊。",attack_and_heal_core:"攻擊並回復：造成傷害同時回復敵方水閘 2 點生命。",guard:"守衛：不主動攻擊，所在水道敵方單位受到的傷害 -1。",three_blade_split:"三刀分流：對三條水道我方前排各造成 2 傷（空渠打英雄 1 傷；狂暴時各 +1）。",sever_river:"截江：將水位最高的水道歸零，羅三刀回復等同被截水位的生命。",summon_lackeys:"召嘍囉：於隨機兩條水道各召喚 1 名偷水賊。",breach_charge:"決堤衝鋒：對英雄造成「乾涸水道數 × 2」點傷害（狂暴時有傷 +1）。"},a=t.id==="luo_sandao"?"../boss_luosandao":t.id,s=document.createElement("div");s.className="overlay inspect-overlay",s.innerHTML=`
    <div class="modal inspect-modal">
      ${rn}
      <div class="inspect-left">
        <div class="inspect-art-wrap rarity-rare" style="border-color:#a8322d;">
          ${re({id:a,name:t.name,faction:t.faction})}
          <span class="inspect-seal-stamp enemy-seal">敵情</span>
        </div>
        <div class="inspect-meta">
          <span>勢力：${tt[t.faction]||t.faction}</span>
          <span>類型：敵方單位</span>
        </div>
        <div class="inspect-lore-note enemy-lore">
          <strong>應對要訣</strong>
          <p>留意敵人頭上的紅色意圖標籤！若敵人所在水道乾涸（水位 0），其攻擊力會額外 +1。</p>
        </div>
      </div>

      <div class="inspect-right">
        <div class="inspect-title-row">
          <h3>${t.name}</h3>
          <span class="inspect-cost" style="background:#a8322d;">敵方</span>
        </div>
        <div class="inspect-type-stats">基礎攻擊 ${t.atk} ／ 基礎生命 ${t.hp}</div>
        <div class="inspect-effect-box">${t.text}</div>

        <div class="inspect-skills">
          <h4>意圖循環與行動詳解</h4>
          ${(t.intentCycle||[]).map((i,d)=>`
            <div class="inspect-skill-item" style="border-left-color:#a8322d;">
              <strong>第 ${d+1} 動：</strong>${r[i]||i}
            </div>
          `).join("")}
        </div>

        <div class="inspect-footer-row">
          <span class="inspect-wave-ornament">〰 敵陣軍報 〰</span>
          <button class="btn primary" id="btn-close-inspect">關閉（或點擊空白處）</button>
        </div>
      </div>
    </div>
  `,s.addEventListener("click",i=>{(i.target===s||i.target.id==="btn-close-inspect")&&s.remove()}),e.appendChild(s)}function Vr(e,t,n=[]){const r=new Map(t.map(l=>[l.id,l])),a=new Map(n.map(l=>[l.id,l]));function s(l){if(!l)return!1;const p=l.closest("[data-enemy-id]");if(p){const u=a.get(p.dataset.enemyId);if(u)return Gr(e,u),!0}const o=l.closest("[data-card-id]");if(o){const u=r.get(o.dataset.cardId);if(u)return Br(e,u,o.dataset.cardUpgraded==="1"),!0}return!1}e.addEventListener("contextmenu",l=>{s(l.target)&&l.preventDefault()}),e.addEventListener("click",l=>{const p=l.target.closest("[data-inspect-btn]");if(p){l.stopPropagation(),l.preventDefault(),s(p);return}const o=l.target.closest(".codex-card[data-card-id], .pile-card-item[data-card-id]");o&&s(o)});let i=null,d=!1;e.addEventListener("touchstart",l=>{if(l.touches.length!==1)return;const p=l.target.closest("[data-card-id], [data-enemy-id]");p&&(d=!1,i=setTimeout(()=>{d=s(p)},420))},{passive:!0});const c=()=>{i&&(clearTimeout(i),i=null)};e.addEventListener("touchmove",c,{passive:!0}),e.addEventListener("touchcancel",c,{passive:!0}),e.addEventListener("touchend",l=>{c(),d&&(l.preventDefault(),d=!1)})}function Ue(e,t,n,r){if(!t||t.length===0){r();return}O.playUnlock();const a=document.createElement("div");a.className="unlock-overlay",a.innerHTML=`
    <div class="unlock-scroll">
      <div class="unlock-header">
        <div class="unlock-badge">新卡解鎖</div>
        <div class="unlock-reason">達成條件：${n}</div>
      </div>
      <div class="unlock-cards-row">
        ${t.map((s,i)=>`
          <div class="unlock-card-slot" style="animation-delay: ${i*.22}s">
            <div class="unlock-card-inner">
              <div class="unlock-card-back">分水汴</div>
              <div class="unlock-card-front rarity-${s.rarity} type-${s.type}">
                ${Pe(s.rarity)}
                <div class="uc-cost">${s.cost}水</div>
                ${re(s)}
                <div class="uc-name">${s.name}</div>
                <div class="uc-type">${s.type==="unit"?`單位 ${s.atk}/${s.hp}`:s.type==="building"?`建築 0/${s.hp}`:"法術"}</div>
                <div class="uc-text">${s.text}</div>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
      <button class="btn primary unlock-confirm-btn">確認</button>
    </div>
  `,a.querySelector(".unlock-confirm-btn").addEventListener("click",()=>{a.remove(),r()}),e.appendChild(a)}const W=document.getElementById("stage");$r(W);gr(W);Vr(W,j.cards,Ee.enemies);W.style.backgroundImage="linear-gradient(rgba(246, 240, 228, 0.68), rgba(235, 226, 206, 0.78)), url('./assets/bg_linbian.webp')";W.style.backgroundSize="cover";W.style.backgroundPosition="center";const Pr=ne();O.setMuted(Pr.muted);O.initOnFirstGesture();let w=null;function we(e){if(!e)return;const t=new Set(j.starterDeck),n=[...e.deck||[],...e.reserve||[]].map(r=>r.id).filter(r=>!t.has(r));n.length>0&&Fn(n),Array.isArray(e.relics)&&e.relics.length>0&&Wn(e.relics)}function te(){w=null,O.setBgmMode("ambient");const e=Ge(),t=X(),n=Bn(),r=ne();O.setMuted(r.muted),Sr(W,{savedSnapshot:n,profilesData:e,unlockProgress:t,relicCatalog:ae.relics,muted:r.muted,onToggleMute:()=>{const a=ne(),s=!a.muted;He({...a,muted:s}),O.setMuted(s),s||O.playWater(),te()},onSwitchProfile:a=>{On(a),te()},onCreateProfile:a=>{Je(a),te()},onExportCode:()=>Gn(),onImportCode:a=>{Vn(a),te()},onResumeRun:()=>{O.playPaper(),n&&Fr(n)},onAbandonSavedRun:()=>{var a;if(((a=n==null?void 0:n.runState)==null?void 0:a.mode)==="endless"){const s=n.runState.totalLayer||n.runState.currentLayer||0;s>0&&ct(s,!1,void 0,!0)}ot(),te()},onStartRun:a=>{O.playPaper();const s=X();w=zt({seed:a,starterDeck:j.starterDeck,collectedCards:s.collectedCards}),le()},onStartEndless:(a,s)=>{O.playPaper();const i=X();w=Zn({seed:a,starterDeck:j.starterDeck,collectedCards:i.collectedCards,startingRelicIds:s}),le()},onOpenCodex:()=>{const a=X();qt(W,j.cards,ae.relics,a,te,"cards")},onOpenRelicCodex:()=>{const a=X();qt(W,j.cards,ae.relics,a,te,"relics")},onTestUnlock:()=>{const a=j.cards.filter(s=>s.unlock_batch==="U1");Ue(W,a,`${Te.U1}（預覽）`,()=>{})}})}function Fr(e){w=e.runState,e.screen==="battle"&&e.battleContext?sn(e.battleContext):e.screen==="reward"&&e.rewardContext?an(e.rewardContext.rewards,e.rewardContext.isElite,e.rewardContext.recovery):e.screen==="shop"&&e.shopInventory?ln(e.shopInventory):e.screen==="event"&&e.eventDef?on(e.eventDef,e.eventLayerCol):e.screen==="rest"?cn():le()}function le(){O.setBgmMode("ambient"),ye({screen:"map",runState:w}),Cr(W,w,ae.relics,Wr,()=>{nn(W,w,j.cards,le)},()=>{if((w==null?void 0:w.mode)==="endless"){const e=w.totalLayer||w.currentLayer||0;e>0&&ct(e,!1,void 0,!0),we(w)}ot(),te()})}function nt(e){O.setBgmMode("ambient");const t=w.mode==="endless",n=t&&w.totalLayer||w.currentLayer;ct(n,e==="victory",void 0,t),we(w),ot(),Hr(W,{result:e,runState:w,cardCatalog:j.cards,relicCatalog:ae.relics,onBackHome:te})}function an(e,t,n=null){O.setBgmMode("ambient"),ye({screen:"reward",runState:w,rewardContext:{rewards:e,isElite:t,recovery:n}}),Dr(W,e,t,{runState:w,cardCatalog:j.cards,recovery:n,onEditDeckSaved:()=>{we(w),ye({screen:"reward",runState:w,rewardContext:{rewards:e,isElite:t,recovery:n}})},onComplete:({ticketsGained:r})=>{we(w),w.tickets+=r,le()}})}function sn(e){const{state:t,layer:n,col:r,isElite:a,isBoss:s,doubleTickets:i}=e;Tr(W,t,(c,l)=>{if(c==="defeat"){nt("defeat");return}if(w.heroHp=l.hero.hp,s){const u=()=>{if(w.mode==="endless"){const f=w.endlessCycle||1,_=Qn(w),k=document.createElement("div");k.className="overlay",k.innerHTML=`
              <div class="modal">
                <h2>🌊 第 ${f} 輪破關！</h2>
                <p>成功擊敗羅三刀（累計第 ${w.totalLayer} 層），回復 ${_.healed} 點生命！<br/>水勢再漲，準備邁入無盡第 ${w.endlessCycle} 輪（敵人水閘與戰力微幅強化）。</p>
                <button class="btn primary" id="btn-next-endless-cycle">繼續前進</button>
              </div>
            `,k.querySelector("#btn-next-endless-cycle").addEventListener("click",()=>{k.remove(),le()}),W.appendChild(k)}else nt("victory")},{unlockedNow:h}=ze("U3",j.cards);h.length>0?Ue(W,h,Te.U3,u):u();return}const p=Xt(w,2),o=()=>{const u=X(),h=er(w,a,j.cards,ae.relics,u);i&&(h.tickets*=2),an(h,a,p)};if(a){const{unlockedNow:u}=ze("U1",j.cards);if(u.length>0){Ue(W,u,Te.U1,o);return}}o()},c=>{ye({screen:"battle",runState:w,battleContext:{state:c,layer:n,col:r,isElite:a,isBoss:s,doubleTickets:i}})});const d=ne();n===1&&!d.tutorialCompleted&&!t.result&&tn(W,()=>{He({...ne(),tutorialCompleted:!0})})}function rt({layer:e,col:t,encounter:n,isElite:r=!1,isBoss:a=!1,doubleTickets:s=!1}){const i=w.nextBattleBonusWater||0;w.nextBattleBonusWater=0;let d=n;if(w.mode==="endless"&&(w.endlessCycle||1)>1){const l=w.endlessCycle-1;d={...n,coreHp:n.coreHp+l*3}}const{state:c}=An({seed:w.seed+(w.totalLayer||e)*100+t|0,deckCardIds:w.deck,encounter:d,cardCatalog:j.cards,enemyCatalog:Ee.enemies,heroHp:w.heroHp,heroMaxHp:w.heroMaxHp,relics:w.relics,isEliteOrBoss:r||a,bonusStartWater:i});sn({state:c,layer:e,col:t,isElite:r,isBoss:a,doubleTickets:s})}function ln(e){ye({screen:"shop",runState:w,shopInventory:e}),Nr(W,w,e,j.cards,()=>{we(w),le()})}function on(e,t){ye({screen:"event",runState:w,eventDef:e,eventLayerCol:t});const n=X();Mr(W,w,e,{cardCatalog:j.cards,unlockProgress:n,onDone:()=>{we(w),le()},onHeroDied:()=>nt("defeat"),onStartBattle:({encounterId:r,doubleTickets:a})=>{const s=Ee.encounters.find(i=>i.id===r);rt({layer:t.layer,col:t.col,encounter:s,isElite:!1,doubleTickets:a})}})}function cn(){ye({screen:"rest",runState:w}),Rr(W,w,j.cards,le)}function Wr(e){const t=w.map.flat().find(n=>n.id===e);if(t){if(t.visited=!0,w.currentLayer=t.layer,w.totalLayer=(w.totalLayer||0)+1,w.currentNodeId=t.id,t.type==="battle"||t.type==="elite"){const n=t.type==="elite",r=Xn(t.layer,n,w,Ee);rt({layer:t.layer,col:t.col,encounter:r,isElite:n})}else if(t.type==="shop"){const n=X(),r=ar(w,j.cards,ae.relics,n);ln(r)}else if(t.type==="event"){const n=or(w,bn.events);on(n,{layer:t.layer,col:t.col})}else if(t.type==="rest")cn();else if(t.type==="boss"){const n=Ee.encounters.find(s=>s.id==="boss_luo_sandao"),r=()=>{rt({layer:t.layer,col:t.col,encounter:n,isBoss:!0})},{unlockedNow:a}=ze("U2",j.cards);a.length>0?Ue(W,a,Te.U2,r):r()}}}te();
