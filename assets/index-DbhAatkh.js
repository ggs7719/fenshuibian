(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const gn=["canal_apprentice","canal_apprentice","canal_apprentice","canal_apprentice","purifier_acolyte","purifier_acolyte","divert_chant","divert_chant","clear_spring","water_curtain"],_n=JSON.parse('[{"id":"canal_apprentice","name":"守渠學徒","faction":"purifier","rarity":"starter","cost":1,"type":"unit","atk":2,"hp":2,"keywords":["順流"],"effects":[{"trigger":"flowing","type":"buff_atk","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":3},"art":"assets/cards/canal_apprentice.webp","text":"順流：攻擊 +1"},{"id":"purifier_acolyte","name":"淨水侍從","faction":"purifier","rarity":"starter","cost":2,"type":"unit","atk":2,"hp":3,"keywords":["戰吼","淨化"],"effects":[{"trigger":"battlecry","type":"cleanse","target":"self_lane"}],"unlock_batch":null,"upgrade":{"atk":3,"hp":4},"art":"assets/cards/purifier_acolyte.webp","text":"戰吼：淨化所在水道"},{"id":"divert_chant","name":"引水訣","faction":"purifier","rarity":"starter","cost":1,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"water_level","target":"selected_lane","value":1},{"trigger":"cast","type":"draw","target":"self","value":1}],"unlock_batch":null,"upgrade":{"cost":0},"art":"assets/cards/divert_chant.webp","text":"指定水道水位 +1，抽 1 張牌"},{"id":"clear_spring","name":"清泉術","faction":"purifier","rarity":"starter","cost":2,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"heal","target":"hero_or_friendly_unit","value":3}],"unlock_batch":null,"upgrade":{"cost":1,"value":4},"art":"assets/cards/clear_spring.webp","text":"回復英雄 3 點生命，或一個我方單位 3 點"},{"id":"water_curtain","name":"水幕","faction":"purifier","rarity":"starter","cost":1,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"buff_hp","target":"selected_lane_friendly_units","value":2}],"unlock_batch":null,"upgrade":{"value":3},"art":"assets/cards/water_curtain.webp","text":"指定水道我方單位生命 +2（本場戰鬥）"},{"id":"canal_child","name":"引渠童","faction":"purifier","rarity":"common","cost":1,"type":"unit","atk":1,"hp":2,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"water_level","target":"self_lane","value":1}],"unlock_batch":null,"upgrade":{"atk":2,"hp":3},"art":"assets/cards/canal_child.webp","text":"戰吼：所在水道水位 +1"},{"id":"levee_mason","name":"築堤匠","faction":"purifier","rarity":"common","cost":2,"type":"unit","atk":1,"hp":4,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"water_level","target":"self_lane","value":1},{"trigger":"aura","type":"prevent_decay","target":"self_lane"}],"unlock_batch":null,"upgrade":{"atk":2,"hp":5},"art":"assets/cards/levee_mason.webp","text":"戰吼：所在水道水位 +1；所在水道水位不衰減"},{"id":"reservoir_turtle","name":"蓄水龜","faction":"purifier","rarity":"common","cost":2,"type":"unit","atk":0,"hp":5,"keywords":["蓄水"],"effects":[{"trigger":"deathrattle","type":"gain_water","value":2}],"unlock_batch":null,"upgrade":{"atk":1,"hp":6},"art":"assets/cards/reservoir_turtle.webp","text":"蓄水：死亡時獲得 2 點水量"},{"id":"curtain_guard","name":"水幕衛士","faction":"purifier","rarity":"common","cost":2,"type":"unit","atk":2,"hp":4,"keywords":["順流"],"effects":[{"trigger":"flowing","type":"damage_reduction","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":5},"art":"assets/cards/curtain_guard.webp","text":"順流：受到的傷害 -1"},{"id":"counterflow_angler","name":"逆流漁翁","faction":"purifier","rarity":"common","cost":2,"type":"unit","atk":2,"hp":3,"keywords":["戰吼","逆流"],"effects":[{"trigger":"battlecry","type":"draw_if_dry","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":4},"art":"assets/cards/counterflow_angler.webp","text":"戰吼：若所在水道乾涸，抽 1 張牌"},{"id":"flowing_swordsman","name":"順流劍客","faction":"purifier","rarity":"common","cost":3,"type":"unit","atk":3,"hp":3,"keywords":["順流"],"effects":[{"trigger":"flowing","type":"grant_haste"}],"unlock_batch":null,"upgrade":{"atk":4,"hp":4},"art":"assets/cards/flowing_swordsman.webp","text":"順流：速攻"},{"id":"purifying_rain","name":"淨化之雨","faction":"purifier","rarity":"common","cost":2,"type":"spell","atk":null,"hp":null,"keywords":["淨化"],"effects":[{"trigger":"cast","type":"cleanse_all"},{"trigger":"cast","type":"heal_all_friendly_units","value":1}],"unlock_batch":null,"upgrade":{"cost":1,"value":2},"art":"assets/cards/purifying_rain.webp","text":"淨化所有水道，我方單位各回復 1"},{"id":"torrent_impact","name":"激流衝擊","faction":"purifier","rarity":"common","cost":2,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"damage_by_water_level","target":"enemy_unit","base":2}],"unlock_batch":null,"upgrade":{"base":3},"art":"assets/cards/torrent_impact.webp","text":"對一個敵方單位造成「其所在水道水位 +2」點傷害"},{"id":"heart_of_drought","name":"乾涸之心","faction":"purifier","rarity":"rare","cost":1,"type":"spell","atk":null,"hp":null,"keywords":["逆流"],"effects":[{"trigger":"cast","type":"set_water_level","target":"selected_lane","value":0},{"trigger":"cast","type":"draw","target":"self","value":2}],"unlock_batch":null,"upgrade":{"cost":0},"art":"assets/cards/heart_of_drought.webp","text":"指定水道水位降為 0，抽 2 張牌"},{"id":"waterwheel","name":"水車","faction":"purifier","rarity":"rare","cost":2,"type":"building","atk":0,"hp":4,"keywords":["建築卡"],"effects":[{"trigger":"turn_start","type":"water_level","target":"self_lane","value":1}],"unlock_batch":null,"upgrade":{"hp":6},"art":"assets/cards/waterwheel.webp","text":"建築：每回合開始，所在水道水位 +1"},{"id":"counterflow_boat","name":"逆流孤舟","faction":"purifier","rarity":"rare","cost":3,"type":"unit","atk":4,"hp":3,"keywords":["逆流"],"effects":[{"trigger":"dry","type":"buff_atk","value":2}],"unlock_batch":null,"upgrade":{"atk":5,"hp":4},"art":"assets/cards/counterflow_boat.webp","text":"逆流：攻擊 +2"},{"id":"flood_priest","name":"洪流祭司","faction":"purifier","rarity":"rare","cost":4,"type":"unit","atk":3,"hp":5,"keywords":[],"effects":[{"trigger":"on_flood_reached","type":"damage_lane_front","value":3}],"unlock_batch":null,"upgrade":{"atk":4,"hp":6},"art":"assets/cards/flood_priest.webp","text":"所在水道水位變為 3 時，對敵方前排造成 3 點傷害"},{"id":"divert_decree","name":"分水令","faction":"purifier","rarity":"rare","cost":0,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"free_divert","value":2}],"unlock_batch":"U1","upgrade":{"value":3},"art":"assets/cards/divert_decree.webp","text":"本回合分水不花水量（限 2 次）"},{"id":"nourish_earth","name":"潤澤大地","faction":"purifier","rarity":"rare","cost":3,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"water_level_two_lanes","value":1},{"trigger":"cast","type":"draw","target":"self","value":1}],"unlock_batch":"U1","upgrade":{"cost":2},"art":"assets/cards/nourish_earth.webp","text":"指定兩條水道水位各 +1，抽 1 張牌"},{"id":"master_purifier","name":"清渠大師","faction":"purifier","rarity":"epic","cost":4,"type":"unit","atk":3,"hp":6,"keywords":["淨化"],"effects":[{"trigger":"on_cleanse","type":"draw_and_water","draw":1,"water":1}],"unlock_batch":"U2","upgrade":{"atk":4,"hp":7},"art":"assets/cards/master_purifier.webp","text":"你淨化一條水道時，抽 1 張牌並獲得 1 點水量"},{"id":"levee_colossus","name":"堤防巨像","faction":"purifier","rarity":"rare","cost":4,"type":"unit","atk":2,"hp":8,"keywords":["順流"],"effects":[{"trigger":"aura","type":"prevent_decay","target":"self_lane"},{"trigger":"flowing","type":"buff_atk","value":2}],"unlock_batch":"U2","upgrade":{"atk":3,"hp":9},"art":"assets/cards/levee_colossus.webp","text":"所在水道水位不衰減；順流：攻擊 +2"},{"id":"all_canals_one","name":"萬渠歸一","faction":"purifier","rarity":"epic","cost":5,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"water_level_all","value":1},{"trigger":"cast","type":"temp_atk_all_friendly","value":1}],"unlock_batch":"U3","upgrade":{"cost":4},"art":"assets/cards/all_canals_one.webp","text":"三條水道水位各 +1，我方單位本回合攻擊 +1"},{"id":"old_master_shen_yuan","name":"老渠主・沈淵","faction":"purifier","rarity":"epic","cost":5,"type":"unit","atk":4,"hp":7,"keywords":["戰吼","淨化","順流"],"effects":[{"trigger":"battlecry","type":"cleanse_all"},{"trigger":"flowing","type":"immune_pollution"}],"unlock_batch":"U3","upgrade":{"atk":5,"hp":8},"art":"assets/cards/old_master_shen_yuan.webp","text":"戰吼：淨化所有水道；順流：免疫污染"},{"id":"water_carrier","name":"挑水夫","faction":"neutral","rarity":"common","cost":1,"type":"unit","atk":1,"hp":3,"keywords":["蓄水"],"effects":[{"trigger":"deathrattle","type":"gain_water","value":1}],"unlock_batch":null,"upgrade":{"atk":2,"hp":4},"art":"assets/cards/water_carrier.webp","text":"蓄水：死亡時獲得 1 點水量"},{"id":"blacksmith_apprentice","name":"鐵匠學徒","faction":"neutral","rarity":"common","cost":2,"type":"unit","atk":3,"hp":2,"keywords":[],"effects":[],"unlock_batch":null,"upgrade":{"atk":4,"hp":3},"art":"assets/cards/blacksmith_apprentice.webp","text":"無"},{"id":"traveling_doctor","name":"行腳醫","faction":"neutral","rarity":"common","cost":2,"type":"unit","atk":1,"hp":3,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"heal_hero","value":3}],"unlock_batch":null,"upgrade":{"atk":2,"hp":4},"art":"assets/cards/traveling_doctor.webp","text":"戰吼：英雄回復 3 點生命"},{"id":"night_watchman","name":"守夜人","faction":"neutral","rarity":"common","cost":2,"type":"unit","atk":2,"hp":4,"keywords":["遠程"],"effects":[],"unlock_batch":null,"upgrade":{"atk":3,"hp":5},"art":"assets/cards/night_watchman.webp","text":"遠程"},{"id":"fisherman","name":"漁夫","faction":"neutral","rarity":"common","cost":3,"type":"unit","atk":3,"hp":4,"keywords":["順流"],"effects":[{"trigger":"turn_start_flowing","type":"draw","value":1}],"unlock_batch":null,"upgrade":{"atk":4,"hp":5},"art":"assets/cards/fisherman.webp","text":"順流：每回合開始抽 1 張牌"},{"id":"escort_guard","name":"鏢師","faction":"neutral","rarity":"common","cost":4,"type":"unit","atk":4,"hp":5,"keywords":["速攻"],"effects":[],"unlock_batch":null,"upgrade":{"atk":5,"hp":6},"art":"assets/cards/escort_guard.webp","text":"速攻"},{"id":"mechanism_artisan","name":"機關匠","faction":"neutral","rarity":"rare","cost":3,"type":"unit","atk":2,"hp":4,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"water_level","target":"selected_lane","value":1},{"trigger":"battlecry","type":"draw","target":"self","value":1}],"unlock_batch":"U1","upgrade":{"atk":3,"hp":5},"art":"assets/cards/mechanism_artisan.webp","text":"戰吼：指定水道水位 +1，抽 1 張牌"},{"id":"tavern_keeper","name":"酒館老闆","faction":"neutral","rarity":"rare","cost":3,"type":"unit","atk":2,"hp":5,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"draw","target":"self","value":2},{"trigger":"battlecry","type":"discard_select","value":1}],"unlock_batch":"U1","upgrade":{"atk":3,"hp":6},"art":"assets/cards/tavern_keeper.webp","text":"戰吼：抽 2 張牌，棄 1 張牌"},{"id":"storyteller","name":"說書人","faction":"neutral","rarity":"rare","cost":2,"type":"unit","atk":1,"hp":4,"keywords":[],"effects":[{"trigger":"turn_start","type":"water_level_random","value":1}],"unlock_batch":"U2","upgrade":{"atk":2,"hp":5},"art":"assets/cards/storyteller.webp","text":"每回合開始：隨機一條水道水位 +1"},{"id":"old_apothecary","name":"老藥師","faction":"neutral","rarity":"rare","cost":3,"type":"unit","atk":2,"hp":4,"keywords":["戰吼","淨化"],"effects":[{"trigger":"battlecry","type":"cleanse","target":"self_lane"},{"trigger":"battlecry","type":"heal_hero","value":2}],"unlock_batch":"U2","upgrade":{"atk":3,"hp":5},"art":"assets/cards/old_apothecary.webp","text":"戰吼：淨化一條水道，英雄回復 2 點生命"},{"id":"linbian_militia","name":"臨汴義勇","faction":"neutral","rarity":"epic","cost":5,"type":"unit","atk":5,"hp":6,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"all_wet_buff_and_haste","atk":2}],"unlock_batch":"U3","upgrade":{"atk":6,"hp":7},"art":"assets/cards/linbian_militia.webp","text":"戰吼：若三條水道都有水，攻擊 +2 並速攻"},{"id":"pump_guardian","name":"泵站守護者","faction":"neutral","rarity":"epic","cost":5,"type":"unit","atk":4,"hp":8,"keywords":[],"effects":[{"trigger":"turn_start","type":"water_level_random","value":1}],"unlock_batch":"U3","upgrade":{"atk":5,"hp":9},"art":"assets/cards/pump_guardian.webp","text":"每回合開始：隨機一條水道水位 +1"}]'),Z={starterDeck:gn,cards:_n},wn=[{id:"water_thief",name:"偷水賊",faction:"pirate",hp:5,atk:2,keywords:[],intentCycle:["attack","steal_water"],text:"攻擊→截水（水位最高的水道 -1）"},{id:"canal_rusher",name:"衝渠快手",faction:"pirate",hp:5,atk:3,keywords:["速攻"],intentCycle:["attack"],text:"速攻進場，專打同一水道"},{id:"pollution_thrower",name:"污染投手",faction:"pirate",hp:5,atk:1,keywords:[],intentCycle:["pollute","attack"],text:"污染一條水道→攻擊"},{id:"merchant_mercenary",name:"商會傭兵",faction:"merchant",hp:8,atk:3,keywords:[],intentCycle:["attack"],text:"守前排攻擊"},{id:"hoarder_carter",name:"囤水車夫",faction:"merchant",hp:6,atk:1,keywords:[],intentCycle:["attack","attack","summon_mercenary"],text:"每 3 回合召喚 1 名商會傭兵（場上上限 2）"},{id:"leech_swarm",name:"水蛭群",faction:"pollution",hp:6,atk:2,keywords:[],intentCycle:["attack_and_heal_core"],text:"攻擊並回復核心 2 點"},{id:"drought_walker",name:"乾涸行者",faction:"neutral",hp:8,atk:2,keywords:["逆流"],intentCycle:["attack"],text:"所在水道水位 0 時攻擊 +2"},{id:"iron_gate_guard",name:"鐵閘守衛",faction:"merchant",hp:14,atk:1,keywords:[],intentCycle:["guard"],text:"不攻擊，所在水道敵方單位受傷 -1"},{id:"abacus_liu",name:"算盤劉",faction:"merchant",hp:16,atk:2,keywords:[],intentCycle:["attack","summon_mercenary","raise_price"],text:"菁英：每 3 回合漲價（下回合卡費 +1）並召喚傭兵"},{id:"wave_turner",name:"浪裡翻",faction:"pirate",hp:14,atk:3,keywords:["速攻"],intentCycle:["steal_water","switch_lane_attack","steal_water","summon_rusher"],text:"菁英：速攻換水道突襲，截水頻率翻倍"},{id:"luo_sandao",name:"截江客・羅三刀",faction:"pirate",hp:36,atk:2,keywords:[],intentCycle:["three_blade_split","sever_river","summon_lackeys","breach_charge"],text:"Boss：三刀分流／截江／召嘍囉／決堤衝鋒；核心 ≤ 12 血狂暴"}],kn=[{id:"tutorial_thieves",name:"教學遭遇：偷水賊",tier:"tutorial",floors:[1],coreHp:12,units:[{enemyId:"water_thief",lane:"north",slot:"downstream"},{enemyId:"water_thief",lane:"south",slot:"downstream"}]},{id:"pirate_raiders",name:"海盜斥候",tier:"early",floors:[2,3],coreHp:14,units:[{enemyId:"water_thief",lane:"north",slot:"downstream"},{enemyId:"canal_rusher",lane:"mid",slot:"downstream"}]},{id:"pirate_ambush",name:"雙路截流",tier:"early",floors:[2,3],coreHp:15,units:[{enemyId:"canal_rusher",lane:"north",slot:"downstream"},{enemyId:"water_thief",lane:"south",slot:"downstream"}]},{id:"toxic_pirates",name:"濁流盜夥",tier:"mid",floors:[4,5,6],coreHp:16,units:[{enemyId:"pollution_thrower",lane:"mid",slot:"upstream"},{enemyId:"leech_swarm",lane:"mid",slot:"downstream"},{enemyId:"water_thief",lane:"north",slot:"downstream"}]},{id:"merchant_convoy",name:"商會護衛隊",tier:"mid",floors:[4,5,6],coreHp:16,units:[{enemyId:"merchant_mercenary",lane:"mid",slot:"downstream"},{enemyId:"hoarder_carter",lane:"mid",slot:"upstream"},{enemyId:"pollution_thrower",lane:"south",slot:"downstream"}]},{id:"iron_blockade",name:"鐵閘封鎖線",tier:"late",floors:[7,8],coreHp:21,units:[{enemyId:"iron_gate_guard",lane:"mid",slot:"downstream"},{enemyId:"hoarder_carter",lane:"mid",slot:"upstream"},{enemyId:"drought_walker",lane:"north",slot:"downstream"}]},{id:"mixed_assault",name:"三渠混戰",tier:"late",floors:[7,8],coreHp:22,units:[{enemyId:"drought_walker",lane:"north",slot:"downstream"},{enemyId:"merchant_mercenary",lane:"mid",slot:"downstream"},{enemyId:"pollution_thrower",lane:"south",slot:"upstream"},{enemyId:"leech_swarm",lane:"south",slot:"downstream"}]},{id:"elite_abacus_liu",name:"菁英：商會帳房・算盤劉",tier:"elite",floors:[4,5,6,7,8],coreHp:24,units:[{enemyId:"abacus_liu",lane:"mid",slot:"upstream"},{enemyId:"merchant_mercenary",lane:"mid",slot:"downstream"}]},{id:"elite_wave_turner",name:"菁英：海盜二當家・浪裡翻",tier:"elite",floors:[4,5,6,7,8],coreHp:22,units:[{enemyId:"wave_turner",lane:"north",slot:"downstream"},{enemyId:"water_thief",lane:"south",slot:"downstream"}]},{id:"boss_luo_sandao",name:"Boss：截江客・羅三刀",tier:"boss",floors:[10],coreHp:36,units:[{enemyId:"luo_sandao",lane:"mid",slot:"upstream"}]}],Se={enemies:wn,encounters:kn},$n=[{id:"dry_well",title:"乾井",description:"路旁一口枯井井壁龜裂，井底似乎閃著微光。",options:[{id:"repair_well",label:"花 20 水票修井 → 獲得遺物「淨水珠」",costTickets:20},{id:"explore_well",label:"下井探查 → 50% 獲得隨機稀有卡，50% 損失 4 點生命",costTickets:0}]},{id:"merchant_cart",title:"商會水車",description:"一輛滿載清水的商會水車停在渠邊，護衛正清點帳冊。",options:[{id:"buy_water",label:"買水：花 30 水票 → 下一場戰鬥起始水量 +2",costTickets:30},{id:"rob_water",label:"搶水：與商會護衛隊交戰 → 勝利獲得雙倍水票",costTickets:0}]},{id:"drifting_crate",title:"漂流木箱",description:"一個封緊的木箱順著渠水漂來，箱角刻著臨汴商號的印記。",options:[{id:"open_crate",label:"打開木箱 → 50% 獲得隨機 1 張卡，50% 獲得 25 水票",costTickets:0},{id:"release_crate",label:"放走木箱 → 回復 4 點生命",costTickets:0}]},{id:"old_keeper",title:"老守渠人",description:"白髮蒼蒼的老守渠人坐在閘門邊，正擦拭一把生鏽的鐵鏟。",options:[{id:"listen_story",label:"聽他講古 → 升級牌組中隨機 1 張未升級卡",costTickets:0},{id:"invite_companion",label:"請他同行 → 牌組加入「老渠主・沈淵」，生命上限 -3",costTickets:0}]}],Ln={events:$n},En=[{id:"reservoir",name:"蓄水池",text:"回合結束未用完的水量保留 1 點到下回合"},{id:"divert_compass",name:"分水羅盤",text:"每場戰鬥第一次分水免費"},{id:"purify_pearl",name:"淨水珠",text:"每場戰鬥開始，隨機一條水道水位 +1"},{id:"levee_map",name:"堤防圖",text:"修渠（休息點）額外回復 3 點生命"},{id:"intercept_hook",name:"截流鉤",text:"敵人截水時，你抽 1 張牌"},{id:"ticket_pouch",name:"水票袋",text:"戰鬥獎勵水票 +25%"},{id:"lotus_lamp",name:"蓮花盞",text:"英雄技能費用 -1（最低 1）"},{id:"ration_bag",name:"乾糧袋",text:"每場戰鬥第一回合多抽 1 張牌"},{id:"iron_gate_key",name:"鐵閘鑰匙",text:"菁英與 Boss 戰開始時，中渠水位為 2"},{id:"water_gauge",name:"水位尺",text:"洪流傷害 +1"},{id:"water_charm",name:"避水符",text:"每場戰鬥英雄第一次受到的傷害 -3"},{id:"merchant_iou",name:"商會欠條",text:"商店所有價格 -20%"}],ce={relics:En};function he(e){let t=e+1831565813|0,n=Math.imul(t^t>>>15,t|1);return n^=n+Math.imul(n^n>>>7,n|61),{value:((n^n>>>14)>>>0)/4294967296,nextState:t}}function Ft(e){const{value:t,nextState:n}=he(e.rngState);return e.rngState=n,t}function we(e,t){const n=Math.floor(Ft(e)*t.length);return t[n]}function lt(e,t){const n=[...t];for(let a=n.length-1;a>0;a--){const r=Math.floor(Ft(e)*(a+1));[n[a],n[r]]=[n[r],n[a]]}return n}const D=["north","mid","south"],W={north:"北渠",mid:"中渠",south:"南渠"},Ve=3,xn=10,Wt=5,Dt=2;function de(e,t){return(e.relics||[]).includes(t)}function ot(e){return de(e,"lotus_lamp")?Math.max(1,Dt-1):Dt}function jt(e){return Math.min(6,2+Math.max(1,e))}function Tn(e){return e<=0?"乾涸":e===1?"涓流":e===2?"暢流":"洪流"}function In(e){for(const t of["downstream","upstream"]){const n=e.playerSlots[t];if(n&&(n.effects||[]).some(a=>a.trigger==="aura"&&a.type==="prevent_decay"))return!0}return!1}function ct(e){if(e.waterLevel<2)return!1;for(const t of["downstream","upstream"]){const n=e.playerSlots[t];if(n&&(n.effects||[]).some(a=>a.trigger==="flowing"&&a.type==="immune_pollution"))return!0}return!1}function An(e,t){return e.hp=Math.max(0,e.hp-t),e.hp<=0}function fe(e,t,n,a,r,s,i="combat"){const o=e.lanes[n],c=t==="player"?o.playerSlots:o.enemySlots,l=c[a];if(!l)return!1;let p=r;if(t==="player"){if(!o.polluted&&o.waterLevel>=2)for(const u of l.effects||[])u.trigger==="flowing"&&u.type==="damage_reduction"&&(p=Math.max(0,p-u.value))}else for(const u of["downstream","upstream"]){const f=o.enemySlots[u];if(f&&f.enemyId==="iron_gate_guard"){p=Math.max(0,p-1);break}}const d=An(l,p);if(s.push({type:"UNIT_DAMAGED",side:t,lane:n,slot:a,unitId:l.instanceId,amount:p,remainingHp:l.hp,source:i}),d&&(c[a]=null,s.push({type:"UNIT_DIED",side:t,lane:n,slot:a,unitId:l.instanceId,name:l.name}),t==="player"))for(const u of l.effects||[])u.trigger==="deathrattle"&&u.type==="gain_water"&&(e.water+=u.value,s.push({type:"WATER_GAINED",amount:u.value,source:"reservoir_keyword"}));return d}function dt(e,t,n,a="combat"){e.enemyCore.hp=Math.max(0,e.enemyCore.hp-t),n.push({type:"CORE_DAMAGED",amount:t,remainingHp:e.enemyCore.hp,source:a}),e.enemyCore.hp<=0&&(e.result="victory",n.push({type:"BATTLE_ENDED",result:"victory"}))}function Ne(e,t,n,a="combat"){let r=t;de(e,"water_charm")&&!e.usedWaterCharmThisBattle&&r>0&&(r=Math.max(0,r-3),e.usedWaterCharmThisBattle=!0,n.push({type:"RELIC_TRIGGERED",relicId:"water_charm"})),e.hero.hp=Math.max(0,e.hero.hp-r),n.push({type:"HERO_DAMAGED",amount:r,remainingHp:e.hero.hp,source:a}),e.hero.hp<=0&&(e.result="defeat",n.push({type:"BATTLE_ENDED",result:"defeat"}))}function ee(e,t,n,a){const r=e.lanes[t],s=r.waterLevel,i=Math.max(0,Math.min(Ve,s+n));if(r.waterLevel=i,i!==s&&(a.push({type:"WATER_LEVEL_CHANGED",lane:t,from:s,to:i}),s<3&&i===3))for(const o of["downstream","upstream"]){const c=r.playerSlots[o];if(c){for(const l of c.effects||[])if(l.trigger==="on_flood_reached"&&l.type==="damage_lane_front"){const p=r.enemySlots.downstream?"downstream":r.enemySlots.upstream?"upstream":null;p&&fe(e,"enemy",t,p,l.value,a,"flood_priest")}}}return i-s}function Zt(e,t,n,a){const r=e.lanes[t].waterLevel;return ee(e,t,n-r,a)}function Sn(e,t,n){if(e.result)throw new Error("Battle has already ended");if(!D.includes(t))throw new Error(`Invalid lane: ${t}`);const a=e.lanes[t];if(a.waterLevel>=Ve)throw new Error("Lane water level is already at maximum");let r=!1;if(e.freeDivertsLeft>0?(e.freeDivertsLeft-=1,r=!0):de(e,"divert_compass")&&!e.usedCompassThisBattle&&(e.usedCompassThisBattle=!0,r=!0,n.push({type:"RELIC_TRIGGERED",relicId:"divert_compass"})),!r){if(e.water<1)throw new Error("Not enough water to divert");e.water-=1,n.push({type:"WATER_SPENT",amount:1,reason:"divert"})}ee(e,t,1,n),n.push({type:"WATER_DIVERTED",lane:t,newLevel:a.waterLevel,free:r})}function Mn(e,t,n){const a=e.lanes[t];if(ct(a)){n.push({type:"POLLUTION_BLOCKED",lane:t});return}a.polluted||(a.polluted=!0,n.push({type:"LANE_POLLUTED",lane:t}))}function Je(e,t,n,a){const r=e.lanes[t];r.polluted&&(r.polluted=!1,n.push({type:"LANE_CLEANSED",lane:t}),a&&a())}function Cn(e,t,n){for(const a of t){if(e.result)return;const r=e.lanes[a];for(const s of["downstream","upstream"]){const i=r.playerSlots[s];if(!i||i.hp>=i.maxHp)continue;const o=Math.min(1,i.maxHp-i.hp);i.hp+=o,n.push({type:"UNIT_HEALED",side:"player",lane:a,slot:s,unitId:i.instanceId,amount:o,remainingHp:i.hp,source:"trickle"})}}}function Rn(e,t){for(const n of D){if(e.result)return;const a=e.lanes[n];if(a.polluted&&!ct(a))for(const r of["downstream","upstream"])a.playerSlots[r]&&fe(e,"player",n,r,1,t,"pollution")}}function Dn(e,t){const n=de(e,"water_gauge")?1:0,a=[];for(const r of D){if(e.result)return a;const s=e.lanes[r];if(!(s.polluted&&!ct(s))){if(s.waterLevel===1)a.push(r);else if(s.waterLevel===3){const i=s.enemySlots.downstream?"downstream":s.enemySlots.upstream?"upstream":null,o=3+n;if(i)t.push({type:"FLOOD_TRIGGERED",lane:r,targetType:"unit",slot:i,amount:o}),fe(e,"enemy",r,i,o,t,"flood");else{const c=2+n;t.push({type:"FLOOD_TRIGGERED",lane:r,targetType:"core",amount:c}),dt(e,c,t,"flood")}}}}if(e.result)return a;for(const r of D){const s=e.lanes[r];s.waterLevel===3&&!In(s)&&ee(e,r,-2,t)}return a}function ve(e,t,n){for(let a=0;a<t;a++){if(e.drawPile.length===0){if(e.discardPile.length===0)break;e.drawPile=lt(e,e.discardPile),e.discardPile=[],n.push({type:"DECK_RESHUFFLED",count:e.drawPile.length})}const r=e.drawPile.shift();e.hand.length>=xn?(e.discardPile.push(r),n.push({type:"CARD_BURNED",cardId:r.id,instanceId:r.instanceId})):(e.hand.push(r),n.push({type:"CARD_DRAWN",cardId:r.id,instanceId:r.instanceId}))}}function ze(e,t){for(const n of D)for(const a of["downstream","upstream"]){const r=e.lanes[n].playerSlots[a];if(r)for(const s of r.effects||[])s.trigger==="on_cleanse"&&s.type==="draw_and_water"&&(ve(e,s.draw,t),e.water+=s.water,t.push({type:"WATER_GAINED",amount:s.water,source:"master_purifier"}))}}function Ue(e,t,n,a){var r,s,i,o,c,l,p;for(const d of t)switch(d.type){case"water_level":{const u=d.target==="self_lane"?n.lane:((r=n.target)==null?void 0:r.effectLane)||((s=n.target)==null?void 0:s.lane);if(!u)throw new Error("water_level effect requires a target lane");ee(e,u,d.value,a);break}case"water_level_two_lanes":{const u=(i=n.target)==null?void 0:i.lanes;if(!Array.isArray(u)||u.length!==2||u[0]===u[1])throw new Error("water_level_two_lanes requires 2 distinct lanes");ee(e,u[0],d.value,a),ee(e,u[1],d.value,a);break}case"water_level_all":{for(const u of D)ee(e,u,d.value,a);break}case"water_level_random":{const u=we(e,D);ee(e,u,d.value,a);break}case"set_water_level":{const u=(o=n.target)==null?void 0:o.lane;if(!u)throw new Error("set_water_level requires a target lane");Zt(e,u,d.value,a);break}case"draw":{ve(e,d.value,a);break}case"draw_if_dry":{e.lanes[n.lane].waterLevel===0&&ve(e,d.value,a);break}case"discard_select":{e.hand.length>0&&(e.pendingDiscard=(e.pendingDiscard||0)+d.value,a.push({type:"DISCARD_REQUIRED",count:e.pendingDiscard}));break}case"cleanse":{const u=d.target==="self_lane"?n.lane:(c=n.target)==null?void 0:c.lane;if(!u)throw new Error("cleanse effect requires a target lane");Je(e,u,a,()=>ze(e,a));break}case"cleanse_all":{for(const u of D)Je(e,u,a,()=>ze(e,a));break}case"heal":{const u=n.target;if(!u)throw new Error("heal effect requires a target");if(u.type==="hero"){const f=Math.min(d.value,e.hero.maxHp-e.hero.hp);e.hero.hp+=f,a.push({type:"HERO_HEALED",amount:f,remainingHp:e.hero.hp})}else if(u.type==="friendly_unit"){const f=(l=e.lanes[u.lane])==null?void 0:l.playerSlots[u.slot];if(!f)throw new Error("Target friendly unit not found");const h=Math.min(d.value,f.maxHp-f.hp);f.hp+=h,a.push({type:"UNIT_HEALED",side:"player",lane:u.lane,slot:u.slot,unitId:f.instanceId,amount:h,remainingHp:f.hp,source:"spell"})}else throw new Error(`Invalid heal target type: ${u.type}`);break}case"heal_hero":{const u=Math.min(d.value,e.hero.maxHp-e.hero.hp);e.hero.hp+=u,a.push({type:"HERO_HEALED",amount:u,remainingHp:e.hero.hp});break}case"heal_all_friendly_units":{for(const u of D)for(const f of["downstream","upstream"]){const h=e.lanes[u].playerSlots[f];if(!h||h.hp>=h.maxHp)continue;const L=Math.min(d.value,h.maxHp-h.hp);h.hp+=L,a.push({type:"UNIT_HEALED",side:"player",lane:u,slot:f,unitId:h.instanceId,amount:L,remainingHp:h.hp,source:"spell"})}break}case"buff_hp":{const u=(p=n.target)==null?void 0:p.lane;if(!u)throw new Error("buff_hp effect requires a target lane");const f=e.lanes[u];for(const h of["downstream","upstream"]){const L=f.playerSlots[h];L&&(L.maxHp+=d.value,L.hp+=d.value,a.push({type:"UNIT_BUFFED",side:"player",lane:u,slot:h,unitId:L.instanceId,hpDelta:d.value}))}break}case"damage_by_water_level":{const u=n.target;if((u==null?void 0:u.type)!=="enemy_unit")throw new Error("damage_by_water_level requires an enemy_unit target");const f=e.lanes[u.lane].waterLevel+d.base;fe(e,"enemy",u.lane,u.slot,f,a,"spell");break}case"free_divert":{e.freeDivertsLeft=(e.freeDivertsLeft||0)+d.value,a.push({type:"FREE_DIVERT_GRANTED",amount:d.value});break}case"temp_atk_all_friendly":{for(const u of D)for(const f of["downstream","upstream"]){const h=e.lanes[u].playerSlots[f];h&&(h.tempAtkBonus=(h.tempAtkBonus||0)+d.value)}break}case"all_wet_buff_and_haste":{D.every(f=>e.lanes[f].waterLevel>0)&&n.unit&&(n.unit.atk+=d.atk,n.unit.tempHaste=!0);break}default:throw new Error(`Unsupported effect type: ${d.type}`)}}function Nt(e){let t=-1,n=[];for(const a of D){const r=e.lanes[a].waterLevel;r>t?(t=r,n=[a]):r===t&&n.push(a)}return n.length>1?we(e,n):n[0]}function ke(e,t){const n=t.waterLevel===0?1:0,a=e.enemyId==="drought_walker"&&t.waterLevel===0?2:0;return e.atk+n+a}function Nn(e,t){var a;let n=0;for(const r of D)for(const s of["downstream","upstream"])((a=e.lanes[r].enemySlots[s])==null?void 0:a.enemyId)===t&&n++;return n}function Qt(e){for(const t of D)for(const n of["downstream","upstream"]){const a=e.lanes[t].enemySlots[n];if(!a)continue;const r=a.enemyId==="luo_sandao"&&e.enemyCore.hp<=12,s=r?["three_blade_split","breach_charge"]:a.intentCycle,i=s[a.intentIndex%s.length],o=r?1:0;if(i==="attack"){const c=ke(a,e.lanes[t]);a.intent={type:"attack",targetLane:t,value:c,label:`攻擊 ${c}`}}else if(i==="switch_lane_attack"){const c=D.filter(d=>d!==t),l=we(e,c),p=ke(a,e.lanes[l]);a.intent={type:"switch_lane_attack",targetLane:l,value:p,label:`換渠突襲 ${p}`}}else if(i==="steal_water"){const c=Nt(e);a.intent={type:"steal_water",targetLane:c,value:1,label:"截水 -1"}}else if(i==="pollute"){const c=D.filter(p=>!e.lanes[p].polluted),l=c.length>0?we(e,c):we(e,D);a.intent={type:"pollute",targetLane:l,value:1,label:"污染"}}else if(i==="summon_mercenary")a.intent={type:"summon",enemyId:"merchant_mercenary",targetLane:t,label:"召喚傭兵"};else if(i==="summon_rusher")a.intent={type:"summon",enemyId:"canal_rusher",targetLane:t,label:"召喚快手"};else if(i==="raise_price")a.intent={type:"raise_price",targetLane:t,value:1,label:"漲價 (卡費+1)"};else if(i==="attack_and_heal_core"){const c=ke(a,e.lanes[t]);a.intent={type:"attack_and_heal_core",targetLane:t,value:c,heal:1,label:`攻擊 ${c} / 回核 1`}}else if(i==="guard")a.intent={type:"guard",targetLane:t,label:"守衛 (減傷)"};else if(i==="three_blade_split"){const c=2+o,l=1+o;a.intent={type:"three_blade_split",targetLane:t,unitDmg:c,heroDmg:l,label:`三刀分流 ${c}/${l}`}}else if(i==="sever_river"){const c=Nt(e);a.intent={type:"sever_river",targetLane:c,label:"截江 (歸零回血)"}}else if(i==="summon_lackeys"){const l=lt(e,D).slice(0,2);a.intent={type:"summon_lackeys",targetLane:l[0],targetLanes:l,label:"召嘍囉 (×2)"}}else if(i==="breach_charge")a.intent={type:"breach_charge",targetLane:t,bonus:o,label:`決堤衝鋒 (乾渠×2${o?"+1":""})`};else throw new Error(`Unsupported enemy intent: ${i}`)}}function Ht(e,t){const n=[t,...D.filter(a=>a!==t)];for(const a of n)for(const r of["downstream","upstream"])if(!e.lanes[a].enemySlots[r])return{lane:a,slot:r};return null}function qt(e,t,n,a,r){e.lanes[n].enemySlots[a]={instanceId:`e_unit_${e.nextInstanceId++}`,enemyId:t.id,name:t.name,faction:t.faction,hp:t.hp,maxHp:t.hp,atk:t.atk,keywords:[...t.keywords||[]],intentCycle:[...t.intentCycle],intentIndex:0,intent:null},r.push({type:"UNIT_SUMMONED",side:"enemy",lane:n,slot:a,name:t.name})}function Hn(e,t,n=[]){const a=new Map(n.map(s=>[s.id,s])),r=[];for(const s of D)for(const i of["downstream","upstream"]){const o=e.lanes[s].enemySlots[i];o&&o.intent&&r.push({unit:o,lane:s,slot:i})}for(const s of r){if(e.result)return;const{unit:i,lane:o,slot:c}=s;if(i.hp<=0)continue;const l=i.intent;if(t.push({type:"ENEMY_INTENT_EXECUTED",lane:o,slot:c,unitId:i.instanceId,intent:l}),l.type==="switch_lane_attack"){const p=e.lanes[l.targetLane].enemySlots,d=p.downstream?p.upstream?null:"upstream":"downstream";d&&(e.lanes[o].enemySlots[c]=null,p[d]=i,t.push({type:"UNIT_MOVED",side:"enemy",fromLane:o,fromSlot:c,toLane:l.targetLane,toSlot:d,unitId:i.instanceId}));const u=e.lanes[l.targetLane],f=ke(i,u),h=u.playerSlots.downstream?"downstream":u.playerSlots.upstream?"upstream":null;h?fe(e,"player",l.targetLane,h,f,t,"enemy_attack"):Ne(e,f,t,"enemy_attack")}else if(l.type==="attack"||l.type==="attack_and_heal_core"){const p=e.lanes[l.targetLane],d=ke(i,p),u=p.playerSlots.downstream?"downstream":p.playerSlots.upstream?"upstream":null;if(u?fe(e,"player",l.targetLane,u,d,t,"enemy_attack"):Ne(e,d,t,"enemy_attack"),l.type==="attack_and_heal_core"&&!e.result){const f=Math.min(l.heal,e.enemyCore.maxHp-e.enemyCore.hp);e.enemyCore.hp+=f,t.push({type:"CORE_HEALED",amount:f,remainingHp:e.enemyCore.hp})}}else if(l.type==="steal_water")ee(e,l.targetLane,-l.value,t)<0&&de(e,"intercept_hook")&&(t.push({type:"RELIC_TRIGGERED",relicId:"intercept_hook"}),ve(e,1,t));else if(l.type==="pollute")Mn(e,l.targetLane,t);else if(l.type==="raise_price")e.nextTurnCostModifier=(e.nextTurnCostModifier||0)+l.value,t.push({type:"PRICE_RAISED",amount:l.value});else if(l.type==="summon")if(l.enemyId==="merchant_mercenary"&&Nn(e,"merchant_mercenary")>=2)t.push({type:"SUMMON_CAPPED",enemyId:l.enemyId});else{const p=Ht(e,l.targetLane),d=a.get(l.enemyId);p&&d&&qt(e,d,p.lane,p.slot,t)}else if(l.type==="three_blade_split")for(const p of D){if(e.result)break;const d=e.lanes[p],u=d.playerSlots.downstream?"downstream":d.playerSlots.upstream?"upstream":null;u?fe(e,"player",p,u,l.unitDmg,t,"boss_split"):Ne(e,l.heroDmg,t,"boss_split")}else if(l.type==="sever_river"){const p=l.targetLane,d=e.lanes[p].waterLevel;if(Zt(e,p,0,t),d>0){const u=Math.min(d,i.maxHp-i.hp);i.hp+=u,t.push({type:"UNIT_HEALED",side:"enemy",lane:o,slot:c,unitId:i.instanceId,amount:u,remainingHp:i.hp,source:"sever_river"}),de(e,"intercept_hook")&&(t.push({type:"RELIC_TRIGGERED",relicId:"intercept_hook"}),ve(e,1,t))}}else if(l.type==="summon_lackeys"){const p=a.get("water_thief");if(p)for(const d of l.targetLanes){const u=Ht(e,d);u&&qt(e,p,u.lane,u.slot,t)}}else if(l.type==="breach_charge"){const p=D.filter(u=>e.lanes[u].waterLevel===0).length,d=p===0?0:p*2+(l.bonus||0);d>0&&Ne(e,d,t,"breach_charge")}i.intentIndex+=1}}function Qe(){return{waterLevel:0,polluted:!1,playerSlots:{upstream:null,downstream:null},enemySlots:{downstream:null,upstream:null}}}function qn({seed:e=12345,deckCardIds:t,encounter:n,cardCatalog:a,enemyCatalog:r,heroHp:s=20,heroMaxHp:i=20,relics:o=[],isEliteOrBoss:c=!1,bonusStartWater:l=0}){const p=new Map(a.map(g=>[g.id,g])),d=new Map(r.map(g=>[g.id,g]));let u=1;const f=t.map(g=>{const M=typeof g=="string"?g:g.id,Q=typeof g=="object"&&g.upgraded,N=p.get(M);if(!N)throw new Error(`Unknown card id: ${M}`);const x={...N,keywords:[...N.keywords||[]],effects:structuredClone(N.effects||[]),upgraded:!!Q,instanceId:`card_${u++}`};return Q&&N.upgrade&&(N.upgrade.atk!==void 0&&(x.atk=N.upgrade.atk),N.upgrade.hp!==void 0&&(x.hp=N.upgrade.hp),N.upgrade.cost!==void 0&&(x.cost=N.upgrade.cost),N.upgrade.value!==void 0&&x.effects[0]&&(x.effects[0].value=N.upgrade.value),N.upgrade.base!==void 0&&x.effects[0]&&(x.effects[0].base=N.upgrade.base)),x}),h={north:Qe(),mid:Qe(),south:Qe()};for(const g of n.units){const M=d.get(g.enemyId);if(!M)throw new Error(`Unknown enemy id: ${g.enemyId}`);h[g.lane].enemySlots[g.slot]={instanceId:`e_unit_${u++}`,enemyId:M.id,name:M.name,faction:M.faction,hp:M.hp,maxHp:M.hp,atk:M.atk,keywords:[...M.keywords||[]],intentCycle:[...M.intentCycle],intentIndex:0,intent:null}}const L=jt(1)+l,m={rngState:e|0,nextInstanceId:u,turn:1,phase:"player",result:null,pendingDiscard:0,freeDivertsLeft:0,cardCostModifier:0,nextTurnCostModifier:0,usedCompassThisBattle:!1,usedWaterCharmThisBattle:!1,relics:[...o],enemyCatalog:r,hero:{name:"沈清",hp:s,maxHp:i,skillUsedThisTurn:!1},enemyCore:{name:"敵方水閘",hp:n.coreHp,maxHp:n.coreHp},water:L,maxWater:L,lanes:h,drawPile:[],hand:[],discardPile:[]};m.drawPile=lt(m,f);const y=[{type:"BATTLE_STARTED",turn:1,water:L}];if(de(m,"purify_pearl")){const g=we(m,D);ee(m,g,1,y),y.push({type:"RELIC_TRIGGERED",relicId:"purify_pearl",lane:g})}c&&de(m,"iron_gate_key")&&(m.lanes.mid.waterLevel<2&&ee(m,"mid",2-m.lanes.mid.waterLevel,y),y.push({type:"RELIC_TRIGGERED",relicId:"iron_gate_key"}));const R=de(m,"ration_bag")?1:0;return ve(m,Wt+R,y),Qt(m),{state:m,events:y}}function ut(e,t){let n=e.atk+(e.tempAtkBonus||0);if(!t.polluted&&t.waterLevel>=2){n+=1;for(const a of e.effects||[])a.trigger==="flowing"&&a.type==="buff_atk"&&(n+=a.value)}if(t.waterLevel===0)for(const a of e.effects||[])a.trigger==="dry"&&a.type==="buff_atk"&&(n+=a.value);return n}function Un(e,t){return e?!!(e.tempHaste||(e.keywords||[]).includes("速攻")||t&&!t.polluted&&t.waterLevel>=2&&(e.effects||[]).some(n=>n.trigger==="flowing"&&n.type==="grant_haste")):!1}function Me(e,t){return!(!e||e.type==="building"||e.hasAttacked||t&&ut(e,t)<=0||e.summonedThisTurn&&!Un(e,t))}function Yt(e,t,n){const a=e.lanes[t],r=a==null?void 0:a.playerSlots[n];if(!Me(r,a))return[];const i=(r.keywords||[]).includes("遠程")?D:[t],o=[];let c=!1;for(const l of i){const p=e.lanes[l].enemySlots;p.downstream?o.push({type:"enemy_unit",lane:l,slot:"downstream",unitId:p.downstream.instanceId}):p.upstream?o.push({type:"enemy_unit",lane:l,slot:"upstream",unitId:p.upstream.instanceId}):c=!0}return c&&o.push({type:"enemy_core"}),o}function On(e,t,n,a,r){if(e.result)throw new Error("Battle has already ended");const s=e.lanes[t];if(!s)throw new Error(`Invalid lane: ${t}`);const i=s.playerSlots[n];if(!i)throw new Error("No unit in specified slot");if(!Me(i,s))throw new Error("Unit cannot attack this turn");if(!Yt(e,t,n).some(p=>p.type!==(a==null?void 0:a.type)?!1:p.type==="enemy_core"?!0:p.lane===a.lane&&p.slot===a.slot))throw new Error("Illegal attack target");const l=ut(i,s);i.hasAttacked=!0,r.push({type:"UNIT_ATTACKED",lane:t,slot:n,unitId:i.instanceId,target:a,damage:l}),a.type==="enemy_core"?dt(e,l,r,"unit_attack"):fe(e,"enemy",a.lane,a.slot,l,r,"unit_attack")}function be(e,t,n=null){let a=Math.max(0,t.cost+(e.cardCostModifier||0));if(t.type==="unit"&&n&&e.lanes[n]){const r=e.lanes[n];!r.polluted&&r.waterLevel>=2&&(a=Math.max(0,a-1))}return a}function Bn(e,t,n,a){if(e.result)throw new Error("Battle has already ended");if(e.pendingDiscard>0)throw new Error("Must discard a card first");if(t<0||t>=e.hand.length)throw new Error("Invalid hand index");const r=e.hand[t],s=r.type==="unit"?n==null?void 0:n.lane:null,i=be(e,r,null),o=be(e,r,s);if(e.water<o)throw new Error("Not enough water to play card");if(r.type==="unit"||r.type==="building"){const c=n==null?void 0:n.lane,l=n==null?void 0:n.slot;if(!D.includes(c)||l!=="upstream"&&l!=="downstream")throw new Error("Unit/building must target a valid lane and slot");if(e.lanes[c].playerSlots[l])throw new Error("Target slot is already occupied");e.water-=o,e.hand.splice(t,1);const p={instanceId:`p_unit_${e.nextInstanceId++}`,cardId:r.id,type:r.type,name:r.name,atk:r.atk||0,hp:r.hp,maxHp:r.hp,keywords:[...r.keywords||[]],effects:[...r.effects||[]],summonedThisTurn:!0,hasAttacked:!1,tempAtkBonus:0,tempHaste:!1};e.lanes[c].playerSlots[l]=p,a.push({type:"CARD_PLAYED",cardId:r.id,cardName:r.name,instanceId:r.instanceId,cost:o,discounted:o<i,target:n}),a.push({type:"UNIT_SUMMONED",side:"player",lane:c,slot:l,unitId:p.instanceId,name:p.name});const d=(r.effects||[]).filter(u=>u.trigger==="battlecry");d.length>0&&Ue(e,d,{lane:c,unit:p,target:n},a)}else if(r.type==="spell"){const c=(r.effects||[]).filter(l=>!l.trigger||l.trigger==="cast");Pn(e,c,n),e.water-=o,e.hand.splice(t,1),a.push({type:"CARD_PLAYED",cardId:r.id,cardName:r.name,instanceId:r.instanceId,cost:o,discounted:o<i,target:n}),Ue(e,c,{target:n},a),e.discardPile.push(r)}else throw new Error(`Unsupported card type: ${r.type}`)}function Gn(e,t,n){if(!e.pendingDiscard||e.pendingDiscard<=0)throw new Error("No discard pending");if(t<0||t>=e.hand.length)throw new Error("Invalid hand index to discard");const[a]=e.hand.splice(t,1);e.discardPile.push(a),e.pendingDiscard-=1,n.push({type:"CARD_DISCARDED",cardId:a.id,instanceId:a.instanceId})}function Pn(e,t,n){for(const a of t)if(a.target==="selected_lane"||a.target==="selected_lane_friendly_units"){if(!D.includes(n==null?void 0:n.lane))throw new Error("Spell requires a valid lane target")}else if(a.type==="water_level_two_lanes"){if(!Array.isArray(n==null?void 0:n.lanes)||n.lanes.length!==2||n.lanes[0]===n.lanes[1]||!n.lanes.every(r=>D.includes(r)))throw new Error("Spell requires 2 distinct valid lanes")}else if(a.target==="enemy_unit"){if((n==null?void 0:n.type)!=="enemy_unit"||!D.includes(n.lane)||!e.lanes[n.lane].enemySlots[n.slot])throw new Error("Spell requires an existing enemy unit target")}else if(a.target==="hero_or_friendly_unit"){if((n==null?void 0:n.type)==="hero"||(n==null?void 0:n.type)==="friendly_unit"&&D.includes(n.lane)&&e.lanes[n.lane].playerSlots[n.slot])continue;throw new Error("Spell requires hero or an existing friendly unit as target")}}function Vn(e,t,n){if(e.result)throw new Error("Battle has already ended");if(e.hero.skillUsedThisTurn)throw new Error("Hero skill already used this turn");const a=ot(e);if(e.water<a)throw new Error("Not enough water for hero skill");if(!D.includes(t))throw new Error(`Invalid lane: ${t}`);e.water-=a,e.hero.skillUsedThisTurn=!0,n.push({type:"HERO_SKILL_USED",lane:t,cost:a}),Je(e,t,n,()=>ze(e,n));const r=e.lanes[t];for(const s of["downstream","upstream"]){const i=r.playerSlots[s];if(!i||i.hp>=i.maxHp)continue;const o=Math.min(1,i.maxHp-i.hp);i.hp+=o,n.push({type:"UNIT_HEALED",side:"player",lane:t,slot:s,unitId:i.instanceId,amount:o,remainingHp:i.hp,source:"hero_skill"})}}function Fn(e){return structuredClone(e)}function Wn(e,t){if(e.result)throw new Error("Battle has already ended");if(e.pendingDiscard>0)throw new Error("Must discard a card before ending turn");t.push({type:"TURN_ENDED",turn:e.turn});const n=[];for(const i of e.hand)(i.keywords||[]).includes("保留")?n.push(i):(e.discardPile.push(i),t.push({type:"CARD_DISCARDED",cardId:i.id,instanceId:i.instanceId}));e.hand=n;const a=de(e,"reservoir")&&e.water>0?1:0,r=Dn(e,t);if(e.result||(e.phase="enemy",Hn(e,t,e.enemyCatalog||[]),e.result)||(r.length>0&&Cn(e,r,t),Rn(e,t),e.result))return;e.turn+=1,e.phase="player",e.hero.skillUsedThisTurn=!1,e.freeDivertsLeft=0,e.cardCostModifier=e.nextTurnCostModifier||0,e.nextTurnCostModifier=0;for(const i of D)for(const o of["downstream","upstream"]){const c=e.lanes[i].playerSlots[o];c&&(c.summonedThisTurn=!1,c.hasAttacked=!1,c.tempAtkBonus=0,c.tempHaste=!1)}const s=jt(e.turn);if(e.water=s+a,e.maxWater=s,t.push({type:"TURN_STARTED",turn:e.turn,water:e.water}),e.turn===8)t.push({type:"HIGH_TIDE_WARNING",turn:8});else if(e.turn>=9){for(const o of D)ee(e,o,1,t);const i=e.turn-8;if(t.push({type:"HIGH_TIDE_TRIGGERED",turn:e.turn,coreDamage:i}),dt(e,i,t,"high_tide"),e.result)return}for(const i of D){const o=e.lanes[i];for(const c of["downstream","upstream"]){const l=o.playerSlots[c];if(!l)continue;const p=(l.effects||[]).filter(d=>d.trigger==="turn_start");if(p.length>0&&Ue(e,p,{lane:i,unit:l},t),!o.polluted&&o.waterLevel>=2){const d=(l.effects||[]).filter(u=>u.trigger==="turn_start_flowing");d.length>0&&Ue(e,d,{lane:i,unit:l},t)}}}ve(e,Wt,t),Qt(e)}function jn(e,t){const n=Fn(e),a=[];switch(t.type){case"DIVERT_WATER":Sn(n,t.lane,a);break;case"PLAY_CARD":Bn(n,t.handIndex,t.target,a);break;case"DISCARD_CARD":Gn(n,t.handIndex,a);break;case"ATTACK":On(n,t.lane,t.slot,t.target,a);break;case"USE_HERO_SKILL":Vn(n,t.lane,a);break;case"END_TURN":Wn(n,a);break;default:throw new Error(`Unknown action type: ${t.type}`)}return{state:n,events:a}}function Kt(e){let t=e|0;function n(){const l=he(t);return t=l.nextState,l.value}function a(l,p){return l+Math.floor(n()*(p-l+1))}const r=[];for(let l=0;l<10;l++){if(l===9){r.push([{id:"L10_N1",layer:10,col:1,type:"boss",next:[],visited:!1}]);continue}const p=[];for(let d=0;d<3;d++){let u="battle";if(l===0)u="battle";else if(l===8)u="rest";else{const f=n();f<.45?u="battle":f<.72?u="event":u="rest"}p.push({id:`L${l+1}_N${d}`,layer:l+1,col:d,type:u,next:[],visited:!1})}r.push(p)}const s=[2,5,3,6,4];let i=0;for(const l of s){if(i>=2)break;const p=a(0,2);r[l][p].type="shop",i++}const o=[3,6,4,5,7];let c=0;for(const l of o){if(c>=2)break;const p=[0,1,2].filter(u=>r[l][u].type!=="shop"),d=p[a(0,p.length-1)];r[l][d].type="elite",c++}for(let l=0;l<8;l++){const p=[0,0,0];for(let d=0;d<3;d++){const u=new Set([d]);d>0&&n()<.4&&u.add(d-1),d<2&&n()<.4&&u.add(d+1);const f=[...u].sort((h,L)=>h-L);for(const h of f)p[h]++,r[l][d].next.push(r[l+1][h].id)}for(let d=0;d<3;d++)p[d]===0&&r[l][d].next.push(r[l+1][d].id)}for(let l=0;l<3;l++)r[8][l].next.push("L10_N1");return r}const Fe="fenshuibian_run_v1",Jt="fenshuibian_endless_v1",Oe="fenshuibian_settings_v1",Xe="fenshuibian_profiles_v1",ne=1;function ae(e){if(e)return e;try{return typeof localStorage<"u"?localStorage:null}catch{return null}}function We(e){const t={version:ne,activeId:"default",profiles:[{id:"default",label:"旅人一號",createdAt:0}]},n=ae(e);if(!n)return t;try{const a=n.getItem(Xe);if(!a)return n.setItem(Xe,JSON.stringify(t)),t;const r=JSON.parse(a);return(r==null?void 0:r.version)!==ne||!Array.isArray(r.profiles)||!r.profiles.length?t:r}catch{return t}}function zt(e,t){const n=ae(t);if(n)try{n.setItem(Xe,JSON.stringify({version:ne,...e}))}catch{}}function pe(e){return We(e).activeId||"default"}function et(e,t){const n=We(t),a=n.profiles.length+1,r=(e||"").trim().slice(0,16)||`旅人${a}號`,s=`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`;return n.profiles.push({id:s,label:r,createdAt:Date.now()}),n.activeId=s,zt(n,t),n}function Zn(e,t){const n=We(t);if(!n.profiles.some(a=>a.id===e))throw new Error("找不到該旅人檔案");return n.activeId=e,zt(n,t),n}function J(e,t){return!t||t==="default"?e:`${e}_${t}`}function ge(e,t){const n=ae(t);if(n)try{const a=J(Fe,pe(n)),r={version:ne,savedAt:Date.now(),...e};n.setItem(a,JSON.stringify(r))}catch{}}function Qn(e){const t=ae(e);if(!t)return null;try{const n=J(Fe,pe(t)),a=t.getItem(n);if(!a)return null;const r=JSON.parse(a);return(r==null?void 0:r.version)!==ne||!(r!=null&&r.runState)?null:r}catch{return null}}function pt(e){const t=ae(e);if(!t)return;const n=J(Fe,pe(t));t.removeItem(n)}function Xt(e){const t=ae(e);if(!t)return null;try{const n=J(Jt,pe(t)),a=t.getItem(n);if(!a)return null;const r=JSON.parse(a);return(r==null?void 0:r.version)!==ne||!(r!=null&&r.runState)?null:r.runState}catch{return null}}function Yn(e){const t=ae(e);if(!t)return;const n=J(Jt,pe(t));t.removeItem(n)}function le(e){const t={version:ne,muted:!1,fastEnemyTurn:!1,tutorialCompleted:!1},n=ae(e);if(!n)return t;try{const a=J(Oe,pe(n)),r=n.getItem(a);if(!r)return t;const s=JSON.parse(r);return(s==null?void 0:s.version)!==ne?t:{...t,...s}}catch{return t}}function Be(e,t){const n=ae(t);if(!n)return;const a=J(Oe,pe(n));n.setItem(a,JSON.stringify({version:ne,...e}))}const en=((Z==null?void 0:Z.cards)||[]).map(e=>e.id),tn=((ce==null?void 0:ce.relics)||[]).map(e=>e.id),nn=["U1","U2","U3"];function Kn(e){var L,m,y,R;const t=ae(e);if(!t)return"";const n=pe(t);let a={version:1,batches:[],collectedCards:[],collectedRelics:[],stats:{runs:0,wins:0,bestLayer:0,endlessBestLayer:0}};try{const g=t.getItem(J("fenshuibian_unlocks_v1",n));g&&(a={...a,...JSON.parse(g)})}catch{}const r=new Set(a.collectedCards||[]);let s=0n;en.forEach((g,M)=>{r.has(g)&&(s|=1n<<BigInt(M))});const i=new Set(a.collectedRelics||[]);let o=0;tn.forEach((g,M)=>{i.has(g)&&(o|=1<<M)});const c=new Set(a.batches||[]);let l=0;nn.forEach((g,M)=>{c.has(g)&&(l|=1<<M)});const p=le(t);p.muted&&(l|=8),p.fastEnemyTurn&&(l|=16),p.tutorialCompleted&&(l|=32);const d=Math.max(0,Number((L=a.stats)==null?void 0:L.runs)||0).toString(36).toUpperCase(),u=Math.max(0,Number((m=a.stats)==null?void 0:m.wins)||0).toString(36).toUpperCase(),f=Math.max(0,Number((y=a.stats)==null?void 0:y.bestLayer)||0).toString(36).toUpperCase(),h=Math.max(0,Number((R=a.stats)==null?void 0:R.endlessBestLayer)||0).toString(36).toUpperCase();return`FSB-${s.toString(36).toUpperCase()}-${l.toString(36).toUpperCase()}-${d}.${u}.${f}.${o.toString(36).toUpperCase()}.${h}`}function Jn(e,t){const n=ae(t);if(!n)throw new Error("無法存取本機儲存空間");const a=String(e||"").trim();if(!a)throw new Error("請輸入進度碼");if(a.toUpperCase().startsWith("FSB-")){const c=a.toUpperCase().split("-");if(c.length!==4)throw new Error("精簡進度碼格式錯誤");const l=BigInt(zn(c[1])),p=parseInt(c[2],36),d=c[3].split(".");if(Number.isNaN(p)||d.length!==3&&d.length!==5)throw new Error("精簡進度碼格式錯誤");const u=en.filter((g,M)=>(l&1n<<BigInt(M))!==0n),f=d.length>=4&&parseInt(d[3],36)||0,h=tn.filter((g,M)=>(f&1<<M)!==0),L=nn.filter((g,M)=>(p&1<<M)!==0),m={runs:parseInt(d[0],36)||0,wins:parseInt(d[1],36)||0,bestLayer:parseInt(d[2],36)||0,endlessBestLayer:d.length>=5&&parseInt(d[4],36)||0},y=et("匯入旅人",n),R=y.activeId;return n.setItem(J("fenshuibian_unlocks_v1",R),JSON.stringify({version:1,batches:L,collectedCards:u,collectedRelics:h,stats:m})),n.setItem(J(Oe,R),JSON.stringify({version:ne,muted:!!(p&8),fastEnemyTurn:!!(p&16),tutorialCompleted:!!(p&32)})),y}const r=decodeURIComponent(escape(atob(a))),s=JSON.parse(r);if((s==null?void 0:s.version)!==ne)throw new Error("進度碼版本不相容");const i=et(`${s.label||"匯入旅人"}`,n),o=i.activeId;return s.run&&n.setItem(J(Fe,o),s.run),s.unlocks&&n.setItem(J("fenshuibian_unlocks_v1",o),s.unlocks),s.settings&&n.setItem(J(Oe,o),s.settings),i}function zn(e){let t=0n;for(const n of e.toLowerCase()){const a=parseInt(n,36);if(Number.isNaN(a))throw new Error("精簡進度碼包含無效字元");t=t*36n+BigInt(a)}return t}const an="fenshuibian_unlocks_v1",Ce={U1:"首次擊敗菁英",U2:"首次抵達 Boss（進入第 10 層）",U3:"首次通關"};function te(e=typeof localStorage<"u"?localStorage:null){const t={version:1,batches:[],collectedCards:[],collectedRelics:[],stats:{runs:0,wins:0,bestLayer:0,endlessBestLayer:0}};if(!e)return t;try{const n=J(an,pe(e)),a=e.getItem(n);if(!a)return t;const r=JSON.parse(a);return Array.isArray(r==null?void 0:r.batches)?{...t,...r,collectedCards:Array.isArray(r.collectedCards)?r.collectedCards:[],collectedRelics:Array.isArray(r.collectedRelics)?r.collectedRelics:[],stats:{...t.stats,...r.stats||{}}}:t}catch{return t}}function je(e,t=typeof localStorage<"u"?localStorage:null){if(!t)return;const n=J(an,pe(t));t.setItem(n,JSON.stringify(e))}function Xn(e,t=typeof localStorage<"u"?localStorage:null){const n=te(t),a=new Set(n.collectedCards||[]);let r=!1;for(const s of e)s&&!a.has(s)&&(a.add(s),r=!0);return r&&(n.collectedCards=[...a],je(n,t)),n}function ea(e,t=typeof localStorage<"u"?localStorage:null){const n=te(t),a=new Set(n.collectedRelics||[]);let r=!1;for(const s of e||[])s&&!a.has(s)&&(a.add(s),r=!0);return r&&(n.collectedRelics=[...a],je(n,t)),n}function ft(e,t,n=typeof localStorage<"u"?localStorage:null,a=!1){const r=te(n);return r.stats.runs=(r.stats.runs||0)+1,t&&(r.stats.wins=(r.stats.wins||0)+1),r.stats.bestLayer=Math.max(r.stats.bestLayer||0,e||0),a&&(r.stats.endlessBestLayer=Math.max(r.stats.endlessBestLayer||0,e||0)),je(r,n),r}function tt(e,t,n=typeof localStorage<"u"?localStorage:null){const a=te(n);if(a.batches.includes(e))return{unlockedNow:[],progress:a};a.batches.push(e);const r=t.filter(i=>i.unlock_batch===e),s=new Set(a.collectedCards||[]);for(const i of r)s.add(i.id);return a.collectedCards=[...s],je(a,n),{unlockedNow:r,progress:a}}function $e(e,t){return e.unlock_batch?((t==null?void 0:t.batches)||[]).includes(e.unlock_batch):!0}function ta(e,t,n=[]){if(!n||n.length===0)return[...t];let a=e^1367130551|0;const r=()=>{const c=he(a);return a=c.nextState,c.value},s=["canal_apprentice","canal_apprentice","purifier_acolyte","divert_chant","divert_chant","clear_spring","water_curtain"],i=[...n],o=[];for(let c=0;c<3;c++){const l=i.filter(u=>!o.includes(u)),p=l.length>0?l:i,d=p[Math.floor(r()*p.length)];o.push(d)}return[...s,...o]}function rn({seed:e,starterDeck:t,collectedCards:n=[]}){const a=Kt(e),r=ta(e,t,n);return{mode:"standard",endlessCycle:1,totalLayer:0,seed:e|0,rngState:e^2654435769|0,faction:"purifier",heroHp:20,heroMaxHp:20,tickets:0,deck:r.map(s=>({id:s,upgraded:!1})),reserve:[],relics:[],nextBattleBonusWater:0,startedAt:Date.now(),map:a,currentLayer:0,currentNodeId:null}}function na({seed:e,starterDeck:t,collectedCards:n=[],startingRelicIds:a=[]}){const r=rn({seed:e,starterDeck:t,collectedCards:n});return r.mode="endless",r.endlessCycle=1,r.totalLayer=0,r.relics=[...new Set(a||[])],r}function sn(e){return e.endlessCycle=(e.endlessCycle||1)+1,e.map=Kt(e.seed+e.endlessCycle*7919|0),e.currentLayer=0,e.currentNodeId=null,ln(e,5)}function aa(e){const t=Math.round(e.heroMaxHp*.3),n=e.relics.includes("levee_map")?3:0,a=t+n,r=Math.min(a,e.heroMaxHp-e.heroHp);return e.heroHp+=r,r}function ra(e,t){const n=e.deck[t];if(!n)throw new Error("Invalid card index");if(n.upgraded)throw new Error("Card is already upgraded");n.upgraded=!0}const Ae=10;function sa(e,t){if(Array.isArray(e.reserve)||(e.reserve=[]),e.deck.length<=Ae)throw new Error(`出戰牌組至少需保留 ${Ae} 張牌`);if(t<0||t>=e.deck.length)throw new Error("Invalid deck index");const[n]=e.deck.splice(t,1);e.reserve.push(n)}function ia(e,t){if(Array.isArray(e.reserve)||(e.reserve=[]),t<0||t>=e.reserve.length)throw new Error("Invalid reserve index");const[n]=e.reserve.splice(t,1);e.deck.push(n)}function ln(e,t=2){const n=e.heroHp,a=Math.min(e.heroMaxHp,n+t);return e.heroHp=a,{healed:a-n,overflowTickets:0}}function la(e,t,n,a){let r=n.rngState;const s=()=>{const c=he(r);return r=c.nextState,c.value};let i;t?i=a.encounters.filter(c=>c.tier==="elite"):i=a.encounters.filter(c=>c.tier!=="elite"&&(c.floors||[]).includes(e)),i.length||(i=a.encounters.filter(c=>c.tier==="early"));const o=i[Math.floor(s()*i.length)];return n.rngState=r,o}function oa(e,t,n,a,r){let s=e.rngState;const i=()=>{const h=he(s);return s=h.nextState,h.value};let o=t?30:15+Math.floor(i()*6);e.relics.includes("ticket_pouch")&&(o=Math.round(o*1.25));const c=new Set(e.deck.map(h=>n.find(L=>L.id===h.id)).filter(h=>h&&h.rarity==="epic").map(h=>h.id)),l=n.filter(h=>h.rarity!=="starter"&&$e(h,r)&&!(h.rarity==="epic"&&c.has(h.id))),p={common:l.filter(h=>h.rarity==="common"),rare:l.filter(h=>h.rarity==="rare"),epic:l.filter(h=>h.rarity==="epic")},d=[],u=new Set;for(let h=0;h<3;h++){const L=i()*100;let m=L<65?"common":L<92?"rare":"epic",y=p[m].filter(R=>!u.has(R.id));if(y.length||(y=l.filter(R=>!u.has(R.id))),y.length>0){const R=y[Math.floor(i()*y.length)];u.add(R.id),d.push(R)}}let f=[];return t&&(f=[...a.filter(m=>!e.relics.includes(m.id))].sort(()=>i()-.5).slice(0,3)),e.rngState=s,{tickets:o,cardChoices:d,relicChoices:f}}const ca={common:30,rare:50,epic:80},da=120,ua=50;function Ye(e,t){return(t.relics||[]).includes("merchant_iou")?Math.round(e*.8):e}function pa(e,t,n,a){let r=e.rngState;const s=()=>{const h=he(r);return r=h.nextState,h.value},i=new Set(e.deck.map(h=>t.find(L=>L.id===h.id)).filter(h=>h&&h.rarity==="epic").map(h=>h.id)),o=t.filter(h=>h.rarity!=="starter"&&$e(h,a)&&!(h.rarity==="epic"&&i.has(h.id))),c=[],l=new Set,p=h=>{for(const L of h){const m=o.filter(y=>y.rarity===L&&!l.has(y.id));if(m.length>0){const y=m[Math.floor(s()*m.length)];return l.add(y.id),y}}return null};for(const h of[["common","rare","epic"],["rare","common","epic"],["epic","rare","common"]]){const L=p(h);L&&c.push(L)}const d=c.map(h=>({card:h,price:Ye(ca[h.rarity]||30,e),sold:!1})),u=n.filter(h=>!e.relics.includes(h.id)),f=u.length>0?{relic:u[Math.floor(s()*u.length)],price:Ye(da,e),sold:!1}:null;return e.rngState=r,{cards:d,relicItem:f,removePrice:Ye(ua,e),removeUsed:!1}}function fa(e,t,n){const a=t.cards[n];if(!a||a.sold)throw new Error("Card not available");if(e.tickets<a.price)throw new Error("水票不足");e.tickets-=a.price,a.sold=!0,e.deck.push({id:a.card.id,upgraded:!1})}function ha(e,t){const n=t.relicItem;if(!n||n.sold)throw new Error("Relic not available");if(e.tickets<n.price)throw new Error("水票不足");e.tickets-=n.price,n.sold=!0,e.relics.push(n.relic.id)}function ma(e,t,n){if(t.removeUsed)throw new Error("Remove already used in this shop");if(e.deck.length<=1)throw new Error("Cannot remove last card");if(n<0||n>=e.deck.length)throw new Error("Invalid card index");if(e.tickets<t.removePrice)throw new Error("水票不足");e.tickets-=t.removePrice,t.removeUsed=!0,e.deck.splice(n,1)}function ya(e,t){let n=e.rngState;const a=he(n);e.rngState=a.nextState;const r=Math.floor(a.value*t.length);return t[r]}function ba(e,t,n,{cardCatalog:a,unlockProgress:r}){let s=e.rngState;const i=()=>{const p=he(s);return s=p.nextState,p.value};let o="",c=null,l=!1;if(t==="dry_well"){if(n==="repair_well"){if(e.tickets<20)throw new Error("水票不足");e.tickets-=20,e.relics.includes("purify_pearl")?(e.tickets+=25,o="枯井湧出清泉（已持有淨水珠），轉售獲得 25 水票！"):(e.relics.push("purify_pearl"),o="修好枯井，獲得遺物「淨水珠」！")}else if(n==="explore_well")if(i()<.5){const p=a.filter(u=>u.rarity==="rare"&&$e(u,r)),d=p[Math.floor(i()*p.length)];e.deck.push({id:d.id,upgraded:!1}),o=`井底尋獲稀有卡「${d.name}」！`}else e.heroHp=Math.max(0,e.heroHp-4),l=e.heroHp<=0,o="井壁坍塌！損失 4 點生命。"}else if(t==="merchant_cart")if(n==="buy_water"){if(e.tickets<30)throw new Error("水票不足");e.tickets-=30,e.nextBattleBonusWater=(e.nextBattleBonusWater||0)+2,o="購得商會清水，下一場戰鬥起始水量 +2！"}else n==="rob_water"&&(c={encounterId:"merchant_convoy",doubleTickets:!0},o="商會護衛隊迎戰！");else if(t==="drifting_crate"){if(n==="open_crate")if(i()<.5){const p=a.filter(u=>u.rarity!=="starter"&&$e(u,r)),d=p[Math.floor(i()*p.length)];e.deck.push({id:d.id,upgraded:!1}),o=`打開木箱，獲得卡牌「${d.name}」！`}else e.tickets+=25,o="打開木箱，獲得 25 水票！";else if(n==="release_crate"){const p=Math.min(4,e.heroMaxHp-e.heroHp);e.heroHp+=p,o=`放走木箱，心境平靜，回復 ${p} 點生命。`}}else if(t==="old_keeper")if(n==="listen_story"){const p=e.deck.map((d,u)=>d.upgraded?-1:u).filter(d=>d>=0);if(p.length===0)o="你的牌組已全部升級完成。";else{const d=p[Math.floor(i()*p.length)];e.deck[d].upgraded=!0;const u=a.find(f=>f.id===e.deck[d].id);o=`聽老守渠人講古，升級了「${(u==null?void 0:u.name)||e.deck[d].id}＋」！`}}else n==="invite_companion"&&(e.deck.push({id:"old_master_shen_yuan",upgraded:!1}),e.heroMaxHp=Math.max(1,e.heroMaxHp-3),e.heroHp=Math.min(e.heroHp,e.heroMaxHp),o="老渠主同行！牌組加入「老渠主・沈淵」，生命上限 -3。");else throw new Error(`Unknown event: ${t}`);return e.rngState=s,{message:o,startBattle:c,heroDied:l}}const va=[293.66,329.63,392,440,493.88,587.33,659.25],ga=[0,2,3,5,4,3,2,1,0,2,4,3,2,1,0,-1],_a=[0,2,4,5,4,2,3,1,0,4,5,6,5,4,2,1];class wa{constructor(){this.ctx=null,this.muted=!1,this.initialized=!1,this.bgmTimer=null,this.bgmStep=0,this.bgmMode="ambient"}setBgmMode(t){const n=t==="battle"?"battle":"ambient";this.bgmMode!==n&&(this.bgmMode=n,this.bgmStep=0,!this.muted&&this.initialized&&(this.stopBgm(),this.startBgm()))}setMuted(t){this.muted=!!t,this.muted?this.stopBgm():this.initialized&&this.startBgm()}initOnFirstGesture(){if(this.initialized)return;this.initialized=!0;const t=()=>{const n=this._getOrCreateCtx();n&&n.state==="suspended"?n.resume().then(()=>{this.muted||this.startBgm()}).catch(()=>{}):this.muted||this.startBgm()};window.addEventListener("pointerdown",t,{once:!0}),window.addEventListener("touchstart",t,{once:!0,passive:!0}),window.addEventListener("touchend",t,{once:!0,passive:!0}),window.addEventListener("click",t,{once:!0}),window.addEventListener("keydown",t,{once:!0})}_getOrCreateCtx(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx}_withCtx(t){if(this.muted)return;const n=this._getOrCreateCtx();n&&(n.state==="suspended"?n.resume().then(()=>t(n)).catch(()=>{}):t(n))}startBgm(){if(this.muted||this.bgmTimer||typeof window>"u")return;const t=this.bgmMode==="battle",n=t?360:850,a=()=>{if(this.muted)return;const r=t?_a:ga,s=this.bgmStep,i=r[s%r.length];this.bgmStep+=1,i>=0&&this._withCtx(o=>{const c=o.currentTime,l=va[i],p=o.createOscillator(),d=o.createBiquadFilter(),u=o.createGain();if(p.type=t?"sawtooth":"triangle",p.frequency.setValueAtTime(l,c),d.type="lowpass",d.frequency.setValueAtTime(t?1500:1800,c),u.gain.setValueAtTime(.001,c),u.gain.linearRampToValueAtTime(t?.14:.22,c+.03),u.gain.exponentialRampToValueAtTime(.001,c+(t?.42:1.3)),p.connect(d).connect(u).connect(o.destination),p.start(c),p.stop(c+(t?.45:1.35)),t){if(s%2===0){const f=o.createOscillator(),h=o.createGain();f.type="sine",f.frequency.setValueAtTime(s%4===0?115:85,c),f.frequency.exponentialRampToValueAtTime(42,c+.16),h.gain.setValueAtTime(s%4===0?.24:.14,c),h.gain.exponentialRampToValueAtTime(.001,c+.18),f.connect(h).connect(o.destination),f.start(c),f.stop(c+.19)}}else if(s%2===1){const f=o.createOscillator(),h=o.createGain();f.type="sine",f.frequency.setValueAtTime(l*.5,c),h.gain.setValueAtTime(.001,c),h.gain.linearRampToValueAtTime(.09,c+.08),h.gain.exponentialRampToValueAtTime(.001,c+1.45),f.connect(h).connect(o.destination),f.start(c),f.stop(c+1.5)}})};a(),this.bgmTimer=window.setInterval(a,n)}stopBgm(){this.bgmTimer&&typeof window<"u"&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null)}playWater(){this._withCtx(t=>{const n=t.currentTime,a=t.createOscillator(),r=t.createGain();a.type="sine",a.frequency.setValueAtTime(320,n),a.frequency.exponentialRampToValueAtTime(760,n+.14),r.gain.setValueAtTime(.28,n),r.gain.exponentialRampToValueAtTime(.001,n+.24),a.connect(r).connect(t.destination),a.start(n),a.stop(n+.25);const s=Math.floor(t.sampleRate*.16),i=t.createBuffer(1,s,t.sampleRate),o=i.getChannelData(0);for(let d=0;d<s;d++)o[d]=(Math.random()*2-1)*(1-d/s);const c=t.createBufferSource();c.buffer=i;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(900,n),l.frequency.exponentialRampToValueAtTime(450,n+.16);const p=t.createGain();p.gain.setValueAtTime(.2,n),p.gain.exponentialRampToValueAtTime(.001,n+.16),c.connect(l).connect(p).connect(t.destination),c.start(n)})}playPaper(){this._withCtx(t=>{const n=t.currentTime,a=Math.floor(t.sampleRate*.1),r=t.createBuffer(1,a,t.sampleRate),s=r.getChannelData(0);for(let l=0;l<a;l++)s[l]=(Math.random()*2-1)*(1-l/a);const i=t.createBufferSource();i.buffer=r;const o=t.createBiquadFilter();o.type="bandpass",o.frequency.value=1600;const c=t.createGain();c.gain.setValueAtTime(.26,n),c.gain.exponentialRampToValueAtTime(.001,n+.1),i.connect(o).connect(c).connect(t.destination),i.start(n)})}playSummon(){this._withCtx(t=>{const n=t.currentTime,a=t.createOscillator(),r=t.createGain();a.type="sine",a.frequency.setValueAtTime(140,n),a.frequency.exponentialRampToValueAtTime(60,n+.16),r.gain.setValueAtTime(.32,n),r.gain.exponentialRampToValueAtTime(.001,n+.2),a.connect(r).connect(t.destination),a.start(n),a.stop(n+.21);const s=t.createOscillator(),i=t.createGain();s.type="sine",s.frequency.setValueAtTime(587.33,n+.04),i.gain.setValueAtTime(.16,n+.04),i.gain.exponentialRampToValueAtTime(.001,n+.26),s.connect(i).connect(t.destination),s.start(n+.04),s.stop(n+.28)})}playAttack(){this._withCtx(t=>{const n=t.currentTime,a=t.createOscillator(),r=t.createGain();a.type="sawtooth",a.frequency.setValueAtTime(420,n),a.frequency.exponentialRampToValueAtTime(130,n+.12),r.gain.setValueAtTime(.22,n),r.gain.exponentialRampToValueAtTime(.001,n+.14),a.connect(r).connect(t.destination),a.start(n),a.stop(n+.15)})}playDamage(){this._withCtx(t=>{const n=t.currentTime,a=t.createOscillator(),r=t.createGain();a.type="triangle",a.frequency.setValueAtTime(175,n),a.frequency.exponentialRampToValueAtTime(45,n+.18),r.gain.setValueAtTime(.36,n),r.gain.exponentialRampToValueAtTime(.001,n+.2),a.connect(r).connect(t.destination),a.start(n),a.stop(n+.21)})}playDeath(){this._withCtx(t=>{const n=t.currentTime,a=t.createOscillator(),r=t.createGain();a.type="sine",a.frequency.setValueAtTime(240,n),a.frequency.exponentialRampToValueAtTime(55,n+.34),r.gain.setValueAtTime(.3,n),r.gain.exponentialRampToValueAtTime(.001,n+.36),a.connect(r).connect(t.destination),a.start(n),a.stop(n+.38)})}playCleanse(){this._withCtx(t=>{const n=t.currentTime;[523.25,659.25,783.99].forEach((a,r)=>{const s=t.createOscillator(),i=t.createGain();s.type="sine",s.frequency.setValueAtTime(a,n+r*.05),i.gain.setValueAtTime(.2,n+r*.05),i.gain.exponentialRampToValueAtTime(.001,n+r*.05+.3),s.connect(i).connect(t.destination),s.start(n+r*.05),s.stop(n+r*.05+.32)})})}playUnlock(){this._withCtx(t=>{const n=t.currentTime;[392,493.88,587.33,783.99].forEach((a,r)=>{const s=t.createOscillator(),i=t.createGain();s.type="sine",s.frequency.setValueAtTime(a,n+r*.09),i.gain.setValueAtTime(.24,n+r*.09),i.gain.exponentialRampToValueAtTime(.001,n+r*.09+.45),s.connect(i).connect(t.destination),s.start(n+r*.09),s.stop(n+r*.09+.48)})})}}const O=new wa,Ie={north:"北渠",mid:"中渠",south:"南渠"},ka=new Set(["attack","switch_lane_attack","attack_and_heal_core","three_blade_split","breach_charge"]);function nt(e,t,n=!1){var a,r,s;if(!(!t||t.length===0)){for(const i of t)if(i.type==="WATER_DIVERTED"){O.playWater();const o=e.querySelector(`.lane-row[data-lane="${i.lane}"]`);o&&(o.classList.add("anim-water-surge"),setTimeout(()=>o.classList.remove("anim-water-surge"),n?280:540))}else if(i.type==="WATER_LEVEL_CHANGED"){const o=(i.to??0)-(i.from??0),c=e.querySelector(`.lane-row[data-lane="${i.lane}"]`);if(c&&o!==0){const l=o>0?"anim-water-surge":"anim-water-drain";o>0&&O.playWater(),c.classList.add(l),setTimeout(()=>c.classList.remove(l),n?280:540);const p=c.querySelector(".lane-controls");p&&se(p,o>0?`💧 水位 +${o} (${i.to}/3)`:`💨 水位 ${o} (${i.to}/3)`,o>0?"water-up":"water-down")}}else if(i.type==="CARD_PLAYED"){if(O.playPaper(),(a=i.target)!=null&&a.lane){const o=e.querySelector(`.lane-row[data-lane="${i.target.lane}"]`);o&&(o.classList.add("anim-spell-cast"),setTimeout(()=>o.classList.remove("anim-spell-cast"),n?240:420))}}else if(i.type==="UNIT_SUMMONED"){O.playSummon();const o=i.side==="enemy"?`[data-enemy-unit="${i.lane}:${i.slot}"]`:`[data-player-unit="${i.lane}:${i.slot}"]`,c=e.querySelector(o);c&&(c.classList.add("anim-card-deploy"),setTimeout(()=>c.classList.remove("anim-card-deploy"),n?280:480))}else if(i.type==="UNIT_DIED"){O.playDeath();const o=i.side==="player"?`[data-player-slot="${i.lane}:${i.slot}"]`:`[data-enemy-slot="${i.lane}:${i.slot}"]`,c=e.querySelector(o);c&&(c.classList.add("anim-unit-died"),se(c,`💀 ${i.name||"單位"} 陣亡`,"death"),setTimeout(()=>c.classList.remove("anim-unit-died"),n?450:850)),La(e,`💀 ${Ie[i.lane]||""} ${i.side==="player"?"我方":"敵方"}「${i.name||"單位"}」陣亡！`,i.side==="player"?"player":"enemy")}else if(i.type==="ENEMY_INTENT_EXECUTED"){if(ka.has((r=i.intent)==null?void 0:r.type)){O.playAttack();const o=e.querySelector(`[data-enemy-unit="${i.lane}:${i.slot}"]`);o&&(o.classList.add("anim-lunge-left"),setTimeout(()=>o.classList.remove("anim-lunge-left"),n?240:440));const c=((s=i.intent)==null?void 0:s.targetLane)||i.lane,l=e.querySelector(`.lane-row[data-lane="${c}"]`);l&&(l.classList.add("anim-enemy-strike"),setTimeout(()=>l.classList.remove("anim-enemy-strike"),n?240:440))}}else if(i.type==="LANE_CLEANSED"){O.playCleanse();const o=e.querySelector(`.lane-row[data-lane="${i.lane}"]`);o&&(o.classList.add("anim-cleanse-aura"),setTimeout(()=>o.classList.remove("anim-cleanse-aura"),n?280:520))}else if(i.type==="LANE_POLLUTED"){O.playDamage();const o=e.querySelector(`.lane-row[data-lane="${i.lane}"]`);if(o){o.classList.add("anim-lane-polluted"),setTimeout(()=>o.classList.remove("anim-lane-polluted"),n?320:600);const c=o.querySelector(".lane-controls");c&&se(c,"☠️ 水道受污染！","pollute")}}else if(i.type==="POLLUTION_BLOCKED"){const o=e.querySelector(`.lane-row[data-lane="${i.lane}"] .lane-controls`);o&&se(o,"🛡 免疫污染","heal")}else if(i.type==="FLOOD_TRIGGERED"){O.playWater();const o=e.querySelector(`.lane-row[data-lane="${i.lane}"]`);o&&(o.classList.add("anim-flood-wave"),setTimeout(()=>o.classList.remove("anim-flood-wave"),n?280:550))}else if(i.type==="UNIT_ATTACKED"){O.playAttack();const o=e.querySelector(`[data-player-unit="${i.lane}:${i.slot}"]`);o&&(o.classList.add("anim-lunge-right"),setTimeout(()=>o.classList.remove("anim-lunge-right"),n?220:400))}else if(i.type==="UNIT_DAMAGED"){O.playDamage();const o=i.side==="player"?`[data-player-unit="${i.lane}:${i.slot}"]`:`[data-enemy-unit="${i.lane}:${i.slot}"]`,c=e.querySelector(o);c&&(i.source==="pollution"?(c.classList.add("anim-pollution-tick"),$a(c),se(c,`☠️ -${i.amount}`,"pollute-dmg"),setTimeout(()=>c.classList.remove("anim-pollution-tick"),n?300:540)):(c.classList.add("anim-hit-shake"),Ke(c),se(c,`-${i.amount}`,"dmg"),setTimeout(()=>c.classList.remove("anim-hit-shake"),n?240:420)))}else if(i.type==="UNIT_HEALED"){const o=e.querySelector(`[data-player-unit="${i.lane}:${i.slot}"]`);o&&se(o,`+${i.amount}`,"heal")}else if(i.type==="UNIT_BUFFED"){const o=e.querySelector(`[data-player-unit="${i.lane}:${i.slot}"]`);o&&se(o,`+${i.hpDelta} 血`,"heal")}else if(i.type==="CORE_DAMAGED"){O.playDamage();const o=e.querySelector("[data-core-target]"),c=(o==null?void 0:o.querySelector(".portrait-frame, .core-art-wrap"))||o;o&&(o.classList.add("anim-hit-shake"),setTimeout(()=>o.classList.remove("anim-hit-shake"),n?240:420)),c&&(Ke(c),se(c,`-${i.amount}`,"dmg"))}else if(i.type==="HERO_DAMAGED"){O.playDamage();const o=e.querySelector("[data-hero-target]"),c=(o==null?void 0:o.querySelector(".portrait-frame"))||o;o&&(o.classList.add("anim-hit-shake"),setTimeout(()=>o.classList.remove("anim-hit-shake"),n?240:420)),c&&(Ke(c),se(c,`-${i.amount}`,"dmg"))}}}function Ke(e){const t=document.createElement("div");t.className="impact-slash",e.appendChild(t),setTimeout(()=>t.remove(),420)}function $a(e){const t=document.createElement("div");t.className="pollution-burst",e.appendChild(t),setTimeout(()=>t.remove(),540)}function se(e,t,n){const a=document.createElement("div");a.className=`float-num ${n}`,a.textContent=t,e.appendChild(a),setTimeout(()=>a.remove(),n==="death"?1100:580)}function La(e,t,n){const a=e.querySelector(".battle-root")||e,r=a.querySelector(".death-toast-banner");r&&r.remove();const s=document.createElement("div");s.className=`death-toast-banner death-${n}`,s.textContent=t,a.appendChild(s),setTimeout(()=>s.remove(),1800)}function Ea(e){var o,c;const t=e.find(l=>l.type==="FLOOD_TRIGGERED");if(t)return`🌊 ${Ie[t.lane]||""}洪流結算 → 對${t.targetType==="core"?"敵方水閘":"敵方前排"}造成 ${t.amount} 傷`;const n=e.find(l=>l.type==="HIGH_TIDE_TRIGGERED");if(n)return`🌊 漲潮結算：全水道 +1 水，敵方水閘 -${n.coreDamage} 血`;const a=e.find(l=>l.type==="ENEMY_INTENT_EXECUTED");if(a){const l=Ie[((o=a.intent)==null?void 0:o.targetLane)||a.lane]||"",p=e.find(u=>u.type==="UNIT_DAMAGED"||u.type==="HERO_DAMAGED"),d=p?`（造成 ${p.amount} 傷）`:"";return`⚔ ${l}敵方行動：${((c=a.intent)==null?void 0:c.label)||"行動"}${d}`}const r=e.find(l=>l.type==="LANE_POLLUTED");if(r)return`☠️ ${Ie[r.lane]||""}遭到污染！`;const s=e.find(l=>l.type==="UNIT_DAMAGED"&&l.source==="pollution");if(s)return`☠️ ${Ie[s.lane]||""}污染結算：我方單位受 ${s.amount} 傷`;const i=e.find(l=>l.type==="HERO_HEALED");return i?`💧 涓流滋養：沈清回復 +${i.amount} 血`:""}function xa(e){const t=[];let n=[];const a=()=>{n.length>0&&(t.push(n),n=[])};for(const r of e)r.type==="ENEMY_INTENT_EXECUTED"||r.type==="FLOOD_TRIGGERED"||r.type==="HIGH_TIDE_TRIGGERED"||r.type==="LANE_POLLUTED"||r.type==="UNIT_DAMAGED"&&r.source==="pollution"||r.type==="HERO_HEALED"?(a(),n.push(r)):r.type==="TURN_STARTED"||r.type==="BATTLE_ENDED"?(a(),t.push([r])):n.push(r);return a(),t}function Ta(e,t,n=!1,a,r){const s=xa(t||[]);if(s.length<=1){nt(e,t,n),r&&r();return}const i=n?220:520;let o=0;function c(){if(o>=s.length){r&&r();return}const l=s[o++],p=Ea(l);a&&a(l,p),nt(e,l,n);const d=p?i:Math.round(i*.45);setTimeout(c,d)}c()}function Ia(e){const t=e.parentElement;if(t&&!t.querySelector(".viewport-backdrop")){const n=document.createElement("div");n.className="viewport-backdrop",n.innerHTML=`
      <div class="vp-mist vp-mist-1"></div>
      <div class="vp-mist vp-mist-2"></div>
    `,t.insertBefore(n,e)}}function Re(){return`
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
  `}const Aa={canal_child:`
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
  `};function Ge(e,t="汴"){return`
    <svg class="ink-svg-art" viewBox="0 0 120 56" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="120" height="56" fill="#efe7d6"/>
      <path d="M0,26 Q28,12 58,22 T120,18 L120,56 L0,56 Z" fill="#d8cebc" opacity="0.55"/>
      ${Aa[e]||`<circle cx="60" cy="28" r="14" fill="#2b6e7d" opacity="0.35"/><text x="60" y="35" text-anchor="middle" font-size="20" fill="#a8322d" font-family="Ma Shan Zheng, serif">${t[0]}</text>`}
    </svg>
  `}const Sa={canal_child:"center 6%",blacksmith_apprentice:"center 38%",escort_guard:"center 36%",counterflow_angler:"center 36%",canal_rusher:"center 5%",night_watchman:"center 36%",old_master_shen_yuan:"center 35%",hoarder_carter:"center 42%",water_curtain:"center 45%",water_carrier:"center 40%"},Ma=new Set(["canal_apprentice","purifier_acolyte","divert_chant","clear_spring","water_curtain","flowing_swordsman","counterflow_angler","levee_mason","curtain_guard","reservoir_turtle","canal_child","heart_of_drought","counterflow_boat","traveling_doctor","purifying_rain","torrent_impact","waterwheel","flood_priest","divert_decree","nourish_earth","master_purifier","levee_colossus","all_canals_one","old_master_shen_yuan","water_carrier","blacksmith_apprentice","night_watchman","fisherman","escort_guard","mechanism_artisan","tavern_keeper","storyteller","old_apothecary","linbian_militia","pump_guardian","merchant_mercenary","canal_rusher","pollution_thrower","hoarder_carter","leech_swarm","water_thief","drought_walker","iron_gate_guard","abacus_liu","wave_turner","enemy_sluice_gate","../boss_luosandao"]);function Ze(e){return e==="epic"?'<span class="rarity-gem gem-epic" title="稀有度：史詩">✦</span>':e==="rare"?'<span class="rarity-gem gem-rare" title="稀有度：稀有">◆</span>':'<span class="rarity-gem gem-common" title="稀有度：普通">●</span>'}function oe(e){const t=e.id;if(!Ma.has(t))return`
      <div class="card-art-box faction-${e.faction||"neutral"}">
        ${Ge(t,e.name)}
      </div>
    `;const n=t.startsWith("../")?`./assets/${t.slice(3)}.webp`:`./assets/cards/${t}.webp`,a=Sa[t]||"",r=Ge(t,e.name).replace(/"/g,"&quot;");return`
    <div class="card-art-box faction-${e.faction||"neutral"}">
      <img
        class="card-art-img"
        src="${n}"
        alt="${e.name}"
        ${a?`style="object-position:${a};"`:""}
        loading="lazy"
        data-fallback-svg="${r}"
        onerror="this.outerHTML=this.dataset.fallbackSvg;"
      />
    </div>
  `}let at=!1;function De(){return!!(document.fullscreenElement||document.webkitFullscreenElement||at)}function Ut(e){const t=document.getElementById("fs-toast");t&&t.remove();const n=document.createElement("div");n.id="fs-toast",n.className="fs-toast",n.textContent=e,document.body.appendChild(n),setTimeout(()=>n.remove(),3600)}function qe(){const t=De()?"退出全螢幕":"全螢幕",n=document.getElementById("btn-home-fullscreen"),a=document.getElementById("btn-battle-fullscreen");n&&(n.textContent=t),a&&(a.textContent=t)}async function on(){const e=document.documentElement,t=!!(e.requestFullscreen||e.webkitRequestFullscreen);if(De()){if(document.fullscreenElement||document.webkitFullscreenElement)try{document.exitFullscreen?await document.exitFullscreen():document.webkitExitFullscreen&&document.webkitExitFullscreen()}catch{}at=!1,document.body.classList.remove("pseudo-fullscreen"),window.dispatchEvent(new Event("resize")),qe();return}if(t)try{e.requestFullscreen?await e.requestFullscreen({navigationUI:"hide"}):e.webkitRequestFullscreen&&e.webkitRequestFullscreen(),qe();return}catch{}at=!0,document.body.classList.add("pseudo-fullscreen"),window.scrollTo(0,1),window.dispatchEvent(new Event("resize")),qe(),/iP(hone|ad|od)/i.test(navigator.userAgent)&&!window.navigator.standalone?Ut("iPhone Safari 無法直接隱藏網址列；點瀏覽器「分享 ⬆」→「加入主畫面」即可真正全螢幕遊玩！"):t||Ut("已切換為滿版模式（按「退出全螢幕」可還原）")}async function He(){if(De())return;const e=document.documentElement;try{e.requestFullscreen?await e.requestFullscreen({navigationUI:"hide"}):e.webkitRequestFullscreen&&e.webkitRequestFullscreen()}catch{}}function Ca(e){let a=0,r=0,s=null;function i(l=!1){const p=window.visualViewport,d=p&&Math.abs((p.scale||1)-1)<.02,u=Math.round((d?p.width:window.innerWidth)||1280),f=Math.round((d?p.height:window.innerHeight)||720);if(!l&&Math.abs(u-a)<4&&Math.abs(f-r)<4)return;a=u,r=f;const L=window.matchMedia("(pointer: coarse)").matches&&u>f&&f<=640,m=720,y=L?Math.max(1280,Math.min(1680,Math.round(720*(u/f)))):1280;e.classList.remove("stage-portrait"),e.classList.toggle("stage-mobile-landscape",L),e.style.width=`${y}px`,e.style.height=`${m}px`;const R=Math.max(.2,Math.min(u/y,f/m));e.style.transform=`scale(${R})`,qe()}function o(l=!1){s&&cancelAnimationFrame(s),s=requestAnimationFrame(()=>{s=null,i(l)})}function c(){i(!0),setTimeout(()=>i(!0),150),setTimeout(()=>i(!0),380)}window.addEventListener("resize",()=>o(!1)),window.addEventListener("orientationchange",c),document.addEventListener("fullscreenchange",()=>i(!0)),document.addEventListener("webkitfullscreenchange",()=>i(!0)),window.visualViewport&&window.visualViewport.addEventListener("resize",()=>o(!1)),i(!0)}const Ot=[{title:"教學 1/4：看敵人意圖與乾涸懲罰",text:"敵人頭上的紅色標籤會提前顯示下回合行動（例如攻擊哪條水道或截水）。注意：敵人所在水道若水位為 0（乾涸），其攻擊力會 +1！"},{title:"教學 2/4：分水系統與水位效果",text:"點「分水 (-1水)」可讓水位 +1（上限 3）：1 涓流（敵攻後我方回 1 血，不衰減）、2 暢流（我方攻 +1 且進場單位卡費 -1，不衰減）、3 洪流（打敵前排 3 傷／空渠打水閘 2 傷，結算後降回 1）。"},{title:"教學 3/4：出牌、暢流減費與放大檢視",text:"水量共用於出牌與分水：先將水道升至 2（暢流），再打進該水道的單位卡可減 1 費！點手牌後再點亮起的目標即可施放（無須選目標的法術會直接發動）；手機／平板長按卡片（或點卡片上的 ⓘ、電腦按右鍵）可全螢幕放大查看完整說明！"},{title:"教學 4/4：單位攻擊與漲潮破局",text:"單位召喚當回合會「整備中」（速攻除外），下回合亮綠框後點選即可攻擊同水道敵人或水閘。拖至第 9 回合會觸發「漲潮」，每回合全水道 +1 水並對敵方水閘造成遞增傷害！"}];function cn(e,t=()=>{}){const n=e.querySelector(".tutorial-bubble");n&&n.remove();let a=0;const r=document.createElement("div");r.className="tutorial-bubble";function s(){r.remove(),t()}function i(){const o=Ot[a],c=a===0,l=a===Ot.length-1;r.innerHTML=`
      <div class="tut-bubble-head">
        <div class="tut-title">${o.title}</div>
        <button type="button" class="btn btn-sm" id="btn-tut-close" aria-label="關閉">✕</button>
      </div>
      <div class="tut-text">${o.text}</div>
      <div class="tut-actions">
        <button type="button" class="btn btn-sm" id="btn-tut-skip">略過</button>
        <button type="button" class="btn btn-sm" id="btn-tut-prev" ${c?"disabled":""}>上一步</button>
        <button type="button" class="btn btn-sm primary" id="btn-tut-next">${l?"完成":"下一步"}</button>
      </div>
    `,r.querySelector("#btn-tut-close").addEventListener("click",s),r.querySelector("#btn-tut-skip").addEventListener("click",s),r.querySelector("#btn-tut-prev").addEventListener("click",()=>{a>0&&(a-=1,i())}),r.querySelector("#btn-tut-next").addEventListener("click",()=>{l?s():(a+=1,i())})}i(),e.appendChild(r)}const Bt={順流:"所在水道水位 ≥ 2 時發動額外效果。",逆流:"所在水道水位 ＝ 0 時發動額外效果。",蓄水:"死亡時返還指定水量。",淨化:"解除水道污染狀態。",遠程:"可攻擊任意水道的敵方前排或核心。",保留:"回合結束時不會被棄掉。",速攻:"召喚當回合即可進行攻擊。",建築卡:"佔據我方站位格，不能攻擊但可被敵人攻擊，適用水位效果。",戰吼:"召喚進場時立即觸發效果。"},Ra="0 乾涸：敵攻 +1（逆流發動）｜1 涓流：敵攻後我方回復 1（不衰減）｜2 暢流：我方攻 +1、單位卡費 -1（不衰減）｜3 洪流：打敵前排 3（空渠核心 2），結算後降回 1";function Da(e,t){if(!e)return"";const n=t&&t.waterLevel===0?"（含敵方乾涸 +1）":"";switch(e.type){case"attack":return`攻擊 ${W[e.targetLane]} 我方前排（空渠則打英雄）造成 ${e.value} 點傷害${n}`;case"steal_water":return`截水：使 ${W[e.targetLane]} 水位 -${e.value}`;case"pollute":return`污染：使 ${W[e.targetLane]} 水位效果失效並於回合結束扣我方單位 1 血`;case"summon":return`召喚新敵方單位進 ${W[e.targetLane]}（滿格則改召其他水道）`;case"raise_price":return"漲價：下回合玩家所有手牌費用 +1";case"switch_lane_attack":return`換渠突襲：移動至 ${W[e.targetLane]} 並造成 ${e.value} 點傷害${n}`;case"attack_and_heal_core":return`攻擊造成 ${e.value} 點傷害${n}並回復敵方核心 ${e.heal} 點生命`;case"guard":return"守衛：所在水道敵方單位受到傷害 -1";case"three_blade_split":return`三刀分流：對三條水道我方前排各造成 ${e.unitDmg} 點傷害（空渠打英雄 ${e.heroDmg} 點）`;case"sever_river":return`截江：將 ${W[e.targetLane]} 水位歸零，羅三刀回復等同被截水位的生命`;case"summon_lackeys":return`召嘍囉：於 ${(e.targetLanes||[]).map(a=>W[a]).join("、")} 各召喚 1 名偷水賊`;case"breach_charge":return`決堤衝鋒：對英雄造成「乾涸水道數 × 2${e.bonus?" + 1":""}」點傷害（三渠有水則無傷）`;default:return e.label||""}}const Te={combat:"戰鬥攻擊",unit_attack:"單位攻擊",enemy_attack:"敵方攻擊",flood:"洪流結算",flood_priest:"洪流祭司",high_tide:"漲潮破局",pollution:"污染扣血",trickle:"涓流回血",hero_skill:"英雄技能淨渠",spell:"法術效果",boss_split:"三刀分流",breach_charge:"決堤衝鋒",sever_river:"截江回血",reservoir_keyword:"蓄水返還",master_purifier:"清渠大師"};function Na(e){if(e.result)return!1;if(e.pendingDiscard>0||(e.water>=1||e.freeDivertsLeft>0)&&D.some(r=>e.lanes[r].waterLevel<Ve)||!e.hero.skillUsedThisTurn&&e.water>=ot(e))return!0;for(const r of D){const s=e.lanes[r];for(const i of["downstream","upstream"])if(Me(s.playerSlots[i],s))return!0}const n=D.some(r=>!e.lanes[r].playerSlots.downstream||!e.lanes[r].playerSlots.upstream),a=D.some(r=>e.lanes[r].enemySlots.downstream||e.lanes[r].enemySlots.upstream);for(const r of e.hand){if(r.type==="unit"){if(D.some(i=>(!e.lanes[i].playerSlots.downstream||!e.lanes[i].playerSlots.upstream)&&be(e,r,i)<=e.water))return!0;continue}if(!(be(e,r)>e.water)&&!(r.type==="building"&&!n)&&!(r.type==="spell"&&r.effects.some(s=>s.target==="enemy_unit")&&!a))return!0}return!1}function Gt(e,t){const n=[];for(const a of t)switch(a.type){case"CARD_PLAYED":n.push(`[第${e}回] 出牌「${a.cardName||""}」（花費 ${a.cost} 水${a.discounted?"，暢流減費 -1":""}）`);break;case"HIGH_TIDE_WARNING":n.push(`[第${a.turn}回] ⚠ 汛期將至：下回合起每回合全水道 +1 水且敵方水閘受漲潮傷害！`);break;case"HIGH_TIDE_TRIGGERED":n.push(`[第${a.turn}回] 🌊 漲潮結算：全水道水位 +1，敵方水閘受到 ${a.coreDamage} 點漲潮傷害`);break;case"UNIT_SUMMONED":n.push(`[第${e}回] ${a.side==="player"?"我方":"敵方"}召喚「${a.name}」進駐 ${W[a.lane]}`);break;case"WATER_DIVERTED":n.push(`[第${e}回] ${W[a.lane]} 分水${a.free?"（免費）":"（-1水）"} → 水位 ${a.newLevel}`);break;case"WATER_LEVEL_CHANGED":n.push(`[第${e}回] ${W[a.lane]} 水位變化：${a.from} → ${a.to}`);break;case"HERO_SKILL_USED":n.push(`[第${e}回] 沈清施放「淨渠」於 ${W[a.lane]}（花費 ${a.cost} 水）`);break;case"UNIT_ATTACKED":n.push(`[第${e}回] ${W[a.lane]} 我方單位攻擊 → 預估傷害 ${a.damage}`);break;case"FLOOD_TRIGGERED":n.push(`[第${e}回] ${W[a.lane]} 洪流結算 → 對${a.targetType==="core"?"敵方水閘":"敵方前排"}造成 ${a.amount} 傷`);break;case"UNIT_DAMAGED":n.push(`[第${e}回] ${W[a.lane]} ${a.side==="player"?"我方":"敵方"}單位受傷 -${a.amount}（${Te[a.source]||a.source}），剩 ${a.remainingHp} 血`);break;case"UNIT_HEALED":n.push(`[第${e}回] ${W[a.lane]} ${a.side==="player"?"我方":"敵方"}單位回復 +${a.amount}（${Te[a.source]||a.source}），現 ${a.remainingHp} 血`);break;case"UNIT_BUFFED":n.push(`[第${e}回] ${W[a.lane]} 我方單位生命上限與當前生命 +${a.hpDelta}`);break;case"CORE_DAMAGED":n.push(`[第${e}回] 敵方水閘受傷 -${a.amount}（${Te[a.source]||a.source}），剩 ${a.remainingHp} 血`);break;case"HERO_DAMAGED":n.push(`[第${e}回] 沈清受傷 -${a.amount}（${Te[a.source]||a.source}），剩 ${a.remainingHp} 血`);break;case"HERO_HEALED":n.push(`[第${e}回] 沈清回復 +${a.amount} 血，現 ${a.remainingHp} 血`);break;case"LANE_POLLUTED":n.push(`[第${e}回] ${W[a.lane]} 遭到污染（水位效果失效，回合末扣我方 1 血）`);break;case"LANE_CLEANSED":n.push(`[第${e}回] ${W[a.lane]} 已淨化，恢復正常水流`);break;case"WATER_GAINED":n.push(`[第${e}回] 獲得 +${a.amount} 點水量（${Te[a.source]||a.source}）`);break;case"UNIT_DIED":n.push(`[第${e}回] 💀 ${W[a.lane]} ${a.side==="player"?"我方":"敵方"}「${a.name||"單位"}」陣亡`);break;case"PRICE_RAISED":n.push(`[第${e}回] 算盤劉漲價：下回合所有手牌費用 +${a.amount}`);break;case"TURN_STARTED":n.push(`--- 第 ${a.turn} 回合開始（水量 ${a.water}） ---`);break}return n}function Ha(e,t,n,a){let r=t,s=null,i=null,o=!1;const c=[`--- 第 ${r.turn} 回合開始（水量 ${r.water}） ---`];let l="請出牌、分水或點擊已就緒的單位進行攻擊。",p=!1,d=JSON.parse(JSON.stringify(r)),u=c.length,f=!1,h=new Set;O.setBgmMode("battle"),a&&a(r);function L(v,T,H){var A,w,_,C,B,S,G,I,E,F,q;for(const b of T)if(b.type==="WATER_LEVEL_CHANGED"&&v.lanes[b.lane])v.lanes[b.lane].waterLevel=b.to;else if(b.type==="LANE_POLLUTED"&&v.lanes[b.lane])v.lanes[b.lane].polluted=!0;else if(b.type==="LANE_CLEANSED"&&v.lanes[b.lane])v.lanes[b.lane].polluted=!1;else if(b.type==="LANE_POLLUTED"&&v.lanes[b.lane])v.lanes[b.lane].polluted=!0;else if(b.type==="HERO_DAMAGED"||b.type==="HERO_HEALED")v.hero.hp=b.remainingHp;else if(b.type==="CORE_DAMAGED"||b.type==="CORE_HEALED")v.enemyCore.hp=b.remainingHp;else if(b.type==="UNIT_DAMAGED"||b.type==="UNIT_HEALED"){const $=b.side==="player"?(A=v.lanes[b.lane])==null?void 0:A.playerSlots:(w=v.lanes[b.lane])==null?void 0:w.enemySlots;$!=null&&$[b.slot]&&($[b.slot].hp=b.remainingHp)}else if(b.type==="UNIT_DIED"){const $=b.side==="player"?(_=v.lanes[b.lane])==null?void 0:_.playerSlots:(C=v.lanes[b.lane])==null?void 0:C.enemySlots;$&&($[b.slot]=null)}else if(b.type==="UNIT_MOVED"){const $=b.side==="player"?(B=v.lanes[b.fromLane])==null?void 0:B.playerSlots:(S=v.lanes[b.fromLane])==null?void 0:S.enemySlots,P=b.side==="player"?(G=v.lanes[b.toLane])==null?void 0:G.playerSlots:(I=v.lanes[b.toLane])==null?void 0:I.enemySlots;$&&P&&$[b.fromSlot]&&(P[b.toSlot]=$[b.fromSlot],$[b.fromSlot]=null)}else if(b.type==="UNIT_SUMMONED"&&b.side==="enemy"){const $=(F=(E=H.lanes[b.lane])==null?void 0:E.enemySlots)==null?void 0:F[b.slot];(q=v.lanes[b.lane])!=null&&q.enemySlots&&(v.lanes[b.lane].enemySlots[b.slot]=$?JSON.parse(JSON.stringify($)):{enemyId:b.enemyId,name:b.name,hp:4,maxHp:4,atk:2})}else b.type==="WATER_GAINED"?v.water+=b.amount:b.type==="PRICE_RAISED"?v.nextTurnCostModifier=(v.nextTurnCostModifier||0)+b.amount:b.type==="TURN_STARTED"?(v.turn=b.turn,v.water=b.water):b.type==="BATTLE_ENDED"&&(v.result=b.result)}function m(v){if(!p)try{const T=r.turn,H=r,A=jn(r,v),w=A.state;s=null;const _=le();if(v.type==="END_TURN"){p=!0;const B=JSON.parse(JSON.stringify(H));r=B,l="回合結束，依序結算效果與敵方行動…",g(),Ta(e,A.events,_.fastEnemyTurn,(S,G)=>{L(B,S,w);const I=Gt(T,S);I.length>0&&c.push(...I),G&&(l=G),g()},()=>{r=w,d=JSON.parse(JSON.stringify(w)),u=c.length,f=!1,p=!1,l=y(A.events)||l,a&&a(r),g()});return}r=w,f=!0;const C=Gt(T,A.events);C.length>0&&c.push(...C),l=y(A.events)||l,r.pendingDiscard>0&&(l=`請點選 ${r.pendingDiscard} 張手牌棄掉。`),a&&a(r),g(),nt(e,A.events,_.fastEnemyTurn)}catch(T){l=`無法執行：${T.message}`,g()}}function y(v){if(!v.length)return"";const T=v.find(S=>S.type==="BATTLE_ENDED");if(T)return T.result==="victory"?"擊破敵方水閘，勝利！":"英雄生命歸零，戰敗！";const H=v.find(S=>S.type==="TURN_STARTED");if(H)return`第 ${H.turn} 回合開始，獲得 ${H.water} 點水量`;const A=v.find(S=>S.type==="WATER_DIVERTED");if(A)return`${W[A.lane]} 分水完成，水位 ${A.newLevel}`;const w=v.find(S=>S.type==="HERO_SKILL_USED");if(w)return`施放「淨渠」淨化 ${W[w.lane]}`;const _=v.find(S=>S.type==="UNIT_ATTACKED");if(_)return`單位攻擊造成 ${_.damage} 點傷害`;const C=v.find(S=>S.type==="UNIT_SUMMONED");return C?`召喚「${C.name}」至 ${W[C.lane]}`:v.find(S=>S.type==="CARD_PLAYED")?"已施放法術牌。":""}function R(v){if(v.type==="unit"||v.type==="building")return"empty_player_slot";const T=v.effects[0];return T?T.target==="selected_lane"||T.target==="selected_lane_friendly_units"?"lane":T.type==="water_level_two_lanes"?"two_lanes":T.target==="enemy_unit"?"enemy_unit":T.target==="hero_or_friendly_unit"?"hero_or_friendly_unit":"none":"none"}function g(){const v=(s==null?void 0:s.mode)==="card"?r.hand[s.handIndex]:null,T=v?R(v):null,H=(s==null?void 0:s.mode)==="attack"?Yt(r,s.lane,s.slot):[],A=T==="hero_or_friendly_unit",w=H.some(I=>I.type==="enemy_core"),_=ot(r),C=r.freeDivertsLeft>0,B=le(),S=!r.result&&!Na(r),G=!r.hero.skillUsedThisTurn&&r.water>=_&&!r.result&&r.pendingDiscard===0;e.innerHTML=`
      <div class="battle-root">
        ${Re()}
        <header class="top-bar">
          <div class="title">《分水汴》</div>
          <div class="turn-info">第 ${r.turn} 回合</div>
          ${r.turn===8?'<div class="tide-warning-tag">⚠ 汛期將至</div>':r.turn>=9?`<div class="tide-active-tag">🌊 漲潮中 (水閘-${r.turn-8})</div>`:""}
          <div class="status-msg">${l}</div>
          ${r.cardCostModifier>0?`<div class="price-raise-tag">漲價：本回卡費 +${r.cardCostModifier}</div>`:""}
          ${C?`<div class="free-divert-tag">免費分水剩 ${r.freeDivertsLeft} 次</div>`:""}
          <button class="btn" id="btn-reset-turn" title="還原本回合所有出牌、分水與攻擊" ${!f||p||r.result?"disabled":""}>重置本回</button>
          <button class="btn ${o?"primary":""}" id="btn-toggle-log">戰況紀錄 (${c.length}) ${o?"▴":"▾"}</button>
          <button class="btn" id="btn-open-tutorial" title="開啟教學說明">教學</button>
          <button class="btn" id="btn-battle-fullscreen" title="切換全螢幕">${De()?"退出全螢幕":"全螢幕"}</button>
          <button class="btn" id="btn-toggle-speed" title="切換敵方回合動畫速度">${B.fastEnemyTurn?"敵回：加速":"敵回：正常"}</button>
          <button class="btn" id="btn-toggle-mute" title="切換音效靜音">${B.muted?"靜音中":"音效開"}</button>
          <button class="btn" data-view-pile="all">牌組 (${r.drawPile.length+r.hand.length+r.discardPile.length})</button>
          <button class="btn danger" id="btn-retreat" title="放棄本輪並前往結算" ${r.result?"disabled":""}>撤退</button>
        </header>

        ${o?`
          <div class="battle-log-drawer">
            <div class="log-drawer-header">
              <strong>戰況計算過程紀錄</strong>
              <button class="btn" id="btn-close-log">收合</button>
            </div>
            <div class="log-drawer-body">
              ${c.slice().reverse().map(I=>`<div class="log-line">${I}</div>`).join("")}
            </div>
          </div>
        `:""}

        <div class="arena">
          <aside class="side-panel hero-panel ${A?"targetable":""}" data-hero-target>
            <div class="panel-label">我方水庫（英雄）</div>
            <div class="portrait-frame">
              <img class="hero-portrait" src="./assets/hero_shenqing.webp" alt="${r.hero.name}" />
            </div>
            <div class="entity-name">${r.hero.name}</div>
            <div class="hp-bar">生命：${r.hero.hp} / ${r.hero.maxHp}</div>
            <div class="water-pool">水量：<span>${r.water}</span> / ${r.maxWater}</div>
            <button
              class="btn hero-skill-btn ${G?"hero-skill-ready":""} ${(s==null?void 0:s.mode)==="hero_skill"?"selected":""}"
              data-hero-skill
              ${G?"":"disabled"}
            >
              淨渠 (${_}水)${r.hero.skillUsedThisTurn?" [已用]":""}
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
            ${D.map(I=>{var b;const E=r.lanes[I],F=T==="lane"||T==="two_lanes"||(s==null?void 0:s.mode)==="hero_skill",q=(s==null?void 0:s.mode)==="card"&&((b=s.pickedLanes)==null?void 0:b.includes(I));return`
                <div class="lane-row water-lv-${E.waterLevel} ${E.polluted?"polluted":""} ${F?"lane-targetable":""} ${q?"selected":""}" data-lane="${I}">
                  <div class="lane-controls">
                    <div class="lane-name">${W[I]}</div>
                    <div class="water-meter" title="${Ra}">
                      ${[1,2,3].map($=>`<span class="pip ${E.waterLevel>=$?"filled":""}"></span>`).join("")}
                      <span class="water-num">${E.waterLevel}/3 (${Tn(E.waterLevel)})</span>
                    </div>
                    ${E.polluted?'<div class="polluted-tag">污染</div>':""}
                    <button
                      class="btn divert-btn"
                      data-divert="${I}"
                      ${r.water<1&&!C||E.waterLevel>=Ve||r.result||r.pendingDiscard>0?"disabled":""}
                    >
                      ${C?"分水 (免費)":"分水 (-1水)"}
                    </button>
                  </div>

                  <div class="slots-group player-slots">
                    ${["upstream","downstream"].map($=>M(I,$,E,T,v)).join("")}
                  </div>

                  <div class="lane-divider">→</div>

                  <div class="slots-group enemy-slots">
                    ${["downstream","upstream"].map($=>Q(I,$,E,H,T)).join("")}
                  </div>
                </div>
              `}).join("")}
          </main>

          <aside class="side-panel core-panel ${w?"targetable":""}" data-core-target>
            <div class="panel-label">敵方目標</div>
            ${Object.values(r.lanes).some(I=>{var E,F;return((E=I.enemySlots.downstream)==null?void 0:E.enemyId)==="luo_sandao"||((F=I.enemySlots.upstream)==null?void 0:F.enemyId)==="luo_sandao"})?'<div class="portrait-frame"><img class="hero-portrait boss-portrait" src="./assets/boss_luosandao.webp" alt="羅三刀" /></div>':`<div class="core-art-wrap">${oe({id:"enemy_sluice_gate",name:"敵方水閘",faction:"pirate"})}</div>`}
            <div class="entity-name">${r.enemyCore.name}</div>
            <div class="hp-bar enemy-hp">生命：${r.enemyCore.hp} / ${r.enemyCore.maxHp}</div>
            <div class="hint-small">擊破水閘即獲勝；空渠時可直接攻擊水閘。</div>
            ${Object.values(r.lanes).some(I=>{var E,F;return((E=I.enemySlots.downstream)==null?void 0:E.enemyId)==="luo_sandao"||((F=I.enemySlots.upstream)==null?void 0:F.enemyId)==="luo_sandao"})?'<div class="boss-rage-hint">水閘 ≤12 血時羅三刀狂暴（攻+1）</div>':""}
          </aside>
        </div>

        <footer class="bottom-bar">
          <button class="pile-box pile-btn" data-view-pile="draw" title="點擊查看抽牌堆">抽牌堆<br/><strong>${r.drawPile.length}</strong></button>
          <div class="hand-center-wrap">
            <div class="hand-inspect-hint">💡 長按卡片可以放大查看完整說明（電腦可按右鍵或點 ⓘ）</div>
            <div class="hand-row">
            ${(()=>{let I=0;return r.hand.map((E,F)=>{const q=(s==null?void 0:s.mode)==="card"&&s.handIndex===F,b=r.pendingDiscard>0,$=!p&&!h.has(E.instanceId),P=$?Math.min(I++,6)*55:0,V=be(r,E,null),Y=E.type==="unit"?Math.min(...D.filter(X=>!r.lanes[X].playerSlots.downstream||!r.lanes[X].playerSlots.upstream).map(X=>be(r,E,X)),V):V,z=b||r.water>=Y&&!r.result,me=E.type==="unit"&&Y<V,xe=(E.keywords||[]).map(X=>Bt[X]?`${X}：${Bt[X]}`:X).join("｜");return`
                  <button
                    class="card rarity-${E.rarity} type-${E.type} ${q?"selected":""} ${b?"targetable":""} ${z?"":"unaffordable"} ${$?"anim-card-drawn":""}"
                    data-card-index="${F}"
                    data-card-id="${E.id}"
                    data-card-upgraded="${E.upgraded?"1":"0"}"
                    title="${xe?`${xe}｜`:""}點擊或右鍵查看詳細說明"
                    data-affordable="${z?"1":"0"}"
                    ${$?`style="animation-delay:${P}ms;"`:""}
                  >
                    <div class="card-top">
                      <span class="card-cost ${V>E.cost?"cost-increased":me?"cost-discounted":""}">
                        ${me?`${Y}~${V}水`:`${V}水`}
                      </span>
                      <span class="card-type-badge badge-${E.type}">${E.type==="unit"?"單位":E.type==="building"?"建築":"法術"}</span>
                      <span class="inspect-mini-btn" data-inspect-btn title="查看完整說明">ⓘ</span>
                    </div>
                    ${oe(E)}
                    <div class="card-name">${E.name}${E.upgraded?"＋":""}</div>
                    <div class="card-text">${E.text}</div>
                    <div class="card-stats stats-${E.type}">
                      ${E.type==="unit"?`攻 ${E.atk} ／ 血 ${E.hp}`:E.type==="building"?`⛩ 耐久 ${E.hp}`:"✦ 即時法術"}
                    </div>
                  </button>
                `}).join("")})()}
            </div>
          </div>
          <button class="pile-box pile-btn" data-view-pile="discard" title="點擊查看棄牌堆">棄牌堆<br/><strong>${r.discardPile.length}</strong></button>
          <button class="btn end-turn-btn ${S?"end-turn-highlight":""}" data-end-turn ${r.result||r.pendingDiscard>0?"disabled":""}>
            結束回合${S?"<br/><small>無可執行動作</small>":""}
          </button>
        </footer>

        ${N()}

        ${r.result?`
          <div class="overlay">
            <div class="modal">
              <h2>${r.result==="victory"?"戰鬥勝利！":"戰鬥失敗"}</h2>
              <p>${r.result==="victory"?"成功擊破敵方水閘。":"沈清生命歸零。"}</p>
              <button class="btn primary" data-battle-continue>${r.result==="victory"?"領取獎勵":"返回主畫面"}</button>
            </div>
          </div>
        `:""}
      </div>
    `,p||(h=new Set(r.hand.map(I=>I.instanceId))),x()}function M(v,T,H,A,w){const _=H.playerSlots[T],C=T==="upstream"?"上游":"下游(前)";if(!_){const E=w?be(r,w,v):null,F=E===null||r.water>=E,q=A==="empty_player_slot"&&F,b=(w==null?void 0:w.type)==="unit"&&!H.polluted&&H.waterLevel>=2;return`
        <div class="slot empty ${q?"targetable":""}" data-player-slot="${v}:${T}">
          <span class="slot-label">${C}</span>
          <span class="slot-empty-text">${q?b?`暢流 ${E}水 (-1)`:`${E}水 召喚`:"空位"}</span>
        </div>
      `}const B=Me(_,H)&&!r.result&&r.pendingDiscard===0,S=(s==null?void 0:s.mode)==="attack"&&s.lane===v&&s.slot===T,G=A==="hero_or_friendly_unit",I=ut(_,H);return`
      <div
        class="slot unit player-unit ${B?"ready":""} ${S?"selected":""} ${G?"targetable":""}"
        data-player-unit="${v}:${T}"
        data-card-id="${_.cardId}"
        title="右鍵或點 ⓘ 查看單位詳細說明"
      >
        <span class="inspect-mini-btn slot-inspect-btn" data-inspect-btn title="查看完整說明">ⓘ</span>
        ${oe({id:_.cardId,name:_.name,faction:"purifier"})}
        <div class="unit-name">${_.name}</div>
        <div class="unit-stats">${_.type==="building"?"建築":`攻 ${I}`} / 血 ${_.hp}/${_.maxHp}</div>
        <div class="unit-state">${_.type==="building"?"建築物":B?"可攻擊":_.hasAttacked?"已攻擊":I<=0&&!_.summonedThisTurn?"無攻擊力":"整備中"}</div>
      </div>
    `}function Q(v,T,H,A,w){const _=H.enemySlots[T],C=T==="downstream"?"前排":"後排";if(!_)return`
        <div class="slot empty enemy-empty" data-enemy-slot="${v}:${T}">
          <span class="slot-label">${C}</span>
          <span class="slot-empty-text">空位</span>
        </div>
      `;const B=A.some(b=>b.type==="enemy_unit"&&b.lane===v&&b.slot===T),S=w==="enemy_unit",G=_.intent?r.lanes[_.intent.targetLane]:null;let I=_.intent;if(_.intent&&(_.intent.type==="attack"||_.intent.type==="switch_lane_attack"||_.intent.type==="attack_and_heal_core")){const b=ke(_,G);I={..._.intent,value:b,label:_.intent.type==="attack"?`攻擊 ${b}`:_.intent.type==="switch_lane_attack"?`換渠突襲 ${b}`:`攻擊 ${b} / 回核 ${_.intent.heal}`}}const E=I?`${I.label}${I.type==="steal_water"||I.type==="pollute"?` (${W[I.targetLane]})`:""}`:"",F=_.enemyId==="luo_sandao"?"../boss_luosandao":_.enemyId,q=Da(I,G);return`
      <div
        class="slot unit enemy-unit ${B||S?"targetable":""}"
        data-enemy-unit="${v}:${T}"
        data-enemy-id="${_.enemyId}"
        title="${q}｜右鍵或點 ⓘ 查看敵人詳情"
      >
        <div class="intent-badge" title="${q}">${E}</div>
        <span class="inspect-mini-btn slot-inspect-btn" data-inspect-btn title="查看敵人詳情">ⓘ</span>
        ${oe({id:F,name:_.name,faction:_.faction||"pirate"})}
        <div class="unit-name">${_.name}</div>
        <div class="unit-stats">攻 ${_.atk} / 血 ${_.hp}/${_.maxHp}</div>
      </div>
    `}function N(){if(!i)return"";const v=i==="draw"?"抽牌堆":i==="discard"?"棄牌堆":"本場牌組",T=i==="draw"?r.drawPile:i==="discard"?r.discardPile:[...r.drawPile,...r.hand,...r.discardPile];return`
      <div class="overlay">
        <div class="modal modal-wide">
          <h3>${v}（共 ${T.length} 張）</h3>
          <div class="deck-pick-grid">
            ${T.length===0?"<p>目前沒有卡牌</p>":T.map(H=>`
                  <div class="pile-card-item" data-card-id="${H.id}" data-card-upgraded="${H.upgraded?"1":"0"}" title="右鍵查看詳細說明">
                    <strong>${H.name}${H.upgraded?"＋":""}</strong> (${H.cost}水)
                    <div class="pile-card-text">${H.text}</div>
                  </div>
                `).join("")}
          </div>
          <button class="btn primary" id="btn-close-pile">關閉</button>
        </div>
      </div>
    `}function x(){var T,H,A,w,_,C,B,S,G,I,E,F,q,b;e.querySelectorAll("[data-divert]").forEach($=>{$.addEventListener("click",P=>{P.stopPropagation(),m({type:"DIVERT_WATER",lane:$.dataset.divert})})}),(T=e.querySelector("[data-hero-skill]"))==null||T.addEventListener("click",()=>{s=(s==null?void 0:s.mode)==="hero_skill"?null:{mode:"hero_skill"},l=s?"請點選要施放「淨渠」的水道。":"已取消選擇。",g()});function v($){if((s==null?void 0:s.mode)==="hero_skill")return m({type:"USE_HERO_SKILL",lane:$}),!0;if((s==null?void 0:s.mode)==="card"){const P=r.hand[s.handIndex],V=R(P);if(V==="lane")return m({type:"PLAY_CARD",handIndex:s.handIndex,target:{lane:$}}),!0;if(V==="two_lanes"){const Y=s.pickedLanes||[];return Y.includes($)||(Y.length===0?(s.pickedLanes=[$],l=`已選第 1 條水道（${W[$]}），請選第 2 條水道。`,g()):m({type:"PLAY_CARD",handIndex:s.handIndex,target:{lanes:[Y[0],$]}})),!0}}return!1}e.querySelectorAll("[data-lane]").forEach($=>{$.addEventListener("click",()=>{v($.dataset.lane)})}),e.querySelectorAll("[data-card-index]").forEach($=>{$.addEventListener("click",()=>{if($.dataset.affordable==="0"){l="水量不足，無法出牌！",g();return}const P=Number($.dataset.cardIndex);if(r.pendingDiscard>0){m({type:"DISCARD_CARD",handIndex:P});return}const V=r.hand[P];if(R(V)==="none"){m({type:"PLAY_CARD",handIndex:P,target:{}});return}(s==null?void 0:s.mode)==="card"&&s.handIndex===P?(s=null,l="已取消選牌。"):(s={mode:"card",handIndex:P,pickedLanes:[]},l=`已選擇「${V.name}」，請點選高亮目標。`),g()})}),e.querySelectorAll("[data-player-slot]").forEach($=>{$.addEventListener("click",P=>{const[V,Y]=$.dataset.playerSlot.split(":");if(v(V)){P.stopPropagation();return}if(P.stopPropagation(),(s==null?void 0:s.mode)!=="card")return;const z=r.hand[s.handIndex];R(z)==="empty_player_slot"&&m({type:"PLAY_CARD",handIndex:s.handIndex,target:{lane:V,slot:Y}})})}),e.querySelectorAll("[data-player-unit]").forEach($=>{$.addEventListener("click",P=>{P.stopPropagation();const[V,Y]=$.dataset.playerUnit.split(":");if(v(V))return;if((s==null?void 0:s.mode)==="card"){const me=r.hand[s.handIndex];if(R(me)==="hero_or_friendly_unit"){m({type:"PLAY_CARD",handIndex:s.handIndex,target:{type:"friendly_unit",lane:V,slot:Y}});return}}const z=r.lanes[V].playerSlots[Y];Me(z,r.lanes[V])&&!r.result&&r.pendingDiscard===0&&((s==null?void 0:s.mode)==="attack"&&s.lane===V&&s.slot===Y?(s=null,l="已取消攻擊選擇。"):(s={mode:"attack",lane:V,slot:Y},l=`已選擇「${z.name}」，請點選高亮敵方目標。`),g())})}),(H=e.querySelector("[data-hero-target]"))==null||H.addEventListener("click",()=>{if((s==null?void 0:s.mode)!=="card")return;const $=r.hand[s.handIndex];R($)==="hero_or_friendly_unit"&&m({type:"PLAY_CARD",handIndex:s.handIndex,target:{type:"hero"}})}),e.querySelectorAll("[data-enemy-unit]").forEach($=>{$.addEventListener("click",P=>{P.stopPropagation();const[V,Y]=$.dataset.enemyUnit.split(":");if(!v(V)){if((s==null?void 0:s.mode)==="card"){const z=r.hand[s.handIndex];if(R(z)==="enemy_unit"){m({type:"PLAY_CARD",handIndex:s.handIndex,target:{type:"enemy_unit",lane:V,slot:Y}});return}}(s==null?void 0:s.mode)==="attack"&&m({type:"ATTACK",lane:s.lane,slot:s.slot,target:{type:"enemy_unit",lane:V,slot:Y}})}})}),(A=e.querySelector("[data-core-target]"))==null||A.addEventListener("click",()=>{(s==null?void 0:s.mode)==="attack"&&m({type:"ATTACK",lane:s.lane,slot:s.slot,target:{type:"enemy_core"}})}),(w=e.querySelector("[data-end-turn]"))==null||w.addEventListener("click",()=>{m({type:"END_TURN"})}),(_=e.querySelector("#btn-retreat"))==null||_.addEventListener("click",()=>{r.result||n("defeat",r)}),(C=e.querySelector("#btn-reset-turn"))==null||C.addEventListener("click",()=>{p||r.result||!f||(r=JSON.parse(JSON.stringify(d)),s=null,c.length=u,c.push(`[第${r.turn}回] ↺ 已還原至本回合初始狀態`),f=!1,l="已還原至本回合初始狀態，請重新出牌或調度。",a&&a(r),O.playPaper(),g())}),(B=e.querySelector("#btn-toggle-log"))==null||B.addEventListener("click",()=>{o=!o,g()}),(S=e.querySelector("#btn-open-tutorial"))==null||S.addEventListener("click",()=>{cn(e,()=>{})}),(G=e.querySelector("#btn-battle-fullscreen"))==null||G.addEventListener("click",async()=>{await on(),g()}),(I=e.querySelector("#btn-close-log"))==null||I.addEventListener("click",()=>{o=!1,g()}),(E=e.querySelector("#btn-toggle-speed"))==null||E.addEventListener("click",()=>{const $=le();Be({...$,fastEnemyTurn:!$.fastEnemyTurn}),g()}),(F=e.querySelector("#btn-toggle-mute"))==null||F.addEventListener("click",()=>{const $=le(),P=!$.muted;Be({...$,muted:P}),O.setMuted(P),P||O.playWater(),g()}),e.querySelectorAll("[data-view-pile]").forEach($=>{$.addEventListener("click",()=>{i=$.dataset.viewPile,g()})}),(q=e.querySelector("#btn-close-pile"))==null||q.addEventListener("click",()=>{i=null,g()}),(b=e.querySelector("[data-battle-continue]"))==null||b.addEventListener("click",()=>{n(r.result,r)})}g()}const qa={reservoir:"🏺",divert_compass:"🧭",purify_pearl:"🔮",levee_map:"🗺",intercept_hook:"🪝",ticket_pouch:"👝",lotus_lamp:"🪷",ration_bag:"🎒",iron_gate_key:"🗝",water_gauge:"📏",water_charm:"🧿",merchant_iou:"📜"};function Ee(e){return qa[e]||"💠"}const Ua={common:"普通",rare:"稀有",epic:"史詩"};function Pt(e,t,n,a,r,s="cards"){let i=s,o=!1;const c=t.filter(m=>m.rarity!=="starter"),l=c.filter(m=>$e(m,a)).length,p=new Set((a==null?void 0:a.collectedCards)||[]),d=c.filter(m=>p.has(m.id)).length,u=new Set((a==null?void 0:a.collectedRelics)||[]),f=n.filter(m=>u.has(m.id)).length;function h(m,y){var Q,N,x,v;if(!y||!m.upgrade)return m.text;if(m.upgrade.text)return m.upgrade.text;let R=m.text||"";const g=(N=(Q=m.effects)==null?void 0:Q[0])==null?void 0:N.value;m.upgrade.value!==void 0&&g!==void 0&&(R=R.replace(String(g),String(m.upgrade.value)));const M=(v=(x=m.effects)==null?void 0:x[0])==null?void 0:v.base;return m.upgrade.base!==void 0&&M!==void 0&&(R=R.replace(String(M),String(m.upgrade.base))),R}function L(){var m;e.innerHTML=`
      <div class="screen-root codex-root">
        <header class="screen-header">
          <div class="codex-header-left">
            <h2>${i==="cards"?`卡牌圖鑑（已解鎖 ${l} / ${c.length} ｜ 已收錄 ${d} / ${c.length}）`:`遺物圖鑑（已收集 ${f} / ${n.length}）`}</h2>
            <div class="codex-tabs">
              <button class="btn ${i==="cards"?"primary":""}" id="tab-codex-cards">卡牌圖鑑</button>
              <button class="btn ${i==="relics"?"primary":""}" id="tab-codex-relics">遺物圖鑑</button>
              ${i==="cards"?`<button class="btn ${o?"accent-upgrade-toggle":""}" id="btn-toggle-codex-upgraded">${o?"✦ 強化後（＋）":"☆ 切換強化預覽"}</button>`:""}
            </div>
          </div>
          <button class="btn" id="btn-codex-back">返回主畫面</button>
        </header>

        ${i==="cards"?`
          <div class="codex-grid">
            ${c.map(y=>{var v,T,H,A;if(!$e(y,a))return`
                    <div class="codex-card locked-card">
                      <div class="codex-silhouette">？</div>
                      <div class="codex-lock-cond">未解鎖<br/>條件：${Ce[y.unlock_batch]||""}</div>
                    </div>
                  `;const g=o&&!!y.upgrade,M=g&&((v=y.upgrade)==null?void 0:v.cost)!==void 0?y.upgrade.cost:y.cost,Q=g&&((T=y.upgrade)==null?void 0:T.atk)!==void 0?y.upgrade.atk:y.atk,N=g&&((H=y.upgrade)==null?void 0:H.hp)!==void 0?y.upgrade.hp:y.hp,x=h(y,g);return`
                  <div class="codex-card rarity-${y.rarity} type-${y.type} ${g?"codex-upgraded":""}" data-card-id="${y.id}" data-card-upgraded="${g?"1":"0"}" title="點擊或右鍵查看詳細說明">
                    ${Ze(y.rarity)}
                    <div class="card-top">
                      <span class="card-cost ${g&&((A=y.upgrade)==null?void 0:A.cost)!==void 0?"cost-discounted":""}">${M}水</span>
                      <span class="card-type-badge badge-${y.type}">${y.type==="unit"?"單位":y.type==="building"?"建築":"法術"}</span>
                      <span class="card-rarity rarity-tag-${y.rarity}">${Ua[y.rarity]}</span>
                    </div>
                    ${oe(y)}
                    <div class="card-name">${y.name}${g?"＋":""}${p.has(y.id)?" ★":""}</div>
                    <div class="card-text">${x}</div>
                    <div class="card-stats stats-${y.type}">
                      ${y.type==="unit"?`攻 ${Q} ／ 血 ${N}`:y.type==="building"?`⛩ 耐久 ${N}`:"✦ 即時法術"}
                    </div>
                  </div>
                `}).join("")}
          </div>
        `:`
          <div class="relic-codex-grid">
            ${n.map(y=>u.has(y.id)?`
                  <div class="relic-codex-card collected">
                    <div class="relic-codex-badge">已收錄</div>
                    <div class="relic-codex-icon">${Ee(y.id)}</div>
                    <div class="relic-codex-name">${y.name}</div>
                    <div class="relic-codex-text">${y.text}</div>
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
    `,e.querySelector("#tab-codex-cards").addEventListener("click",()=>{i="cards",L()}),e.querySelector("#tab-codex-relics").addEventListener("click",()=>{i="relics",L()}),(m=e.querySelector("#btn-toggle-codex-upgraded"))==null||m.addEventListener("click",()=>{o=!o,L()}),e.querySelector("#btn-codex-back").addEventListener("click",r)}L()}function Oa(e,t,n,{cardCatalog:a,unlockProgress:r,onDone:s,onStartBattle:i,onHeroDied:o}){let c=null,l=!1;function p(){var d;e.innerHTML=`
      <div class="screen-root placeholder-root">
        ${Re()}
        <div class="reward-scroll event-scroll">
          <div class="rest-header-badge">臨汴奇遇</div>
          <h2>${n.title}</h2>
          <div class="scene-banner">${Ge(n.id,n.title)}</div>
          <p class="event-desc">${n.description}</p>
          <div class="event-status">目前生命：<strong>${t.heroHp}/${t.heroMaxHp}</strong> ｜ 水票：<strong>${t.tickets}</strong></div>

          ${c===null?`
            <div class="event-options">
              ${n.options.map(u=>{const f=u.costTickets>0&&t.tickets<u.costTickets;return`
                    <button class="btn event-opt-btn" data-opt-id="${u.id}" ${f?"disabled":""}>
                      ${u.label}${f?"（水票不足）":""}
                    </button>
                  `}).join("")}
            </div>
          `:`
            <div class="event-result">${c}</div>
            <button class="btn primary" id="btn-event-continue">${l?"前往結算":"繼續前進"}</button>
          `}
        </div>
      </div>
    `,e.querySelectorAll("[data-opt-id]").forEach(u=>{u.addEventListener("click",()=>{O.playPaper();const f=ba(t,n.id,u.dataset.optId,{cardCatalog:a,unlockProgress:r});if(f.startBattle){i(f.startBattle);return}c=f.message,l=f.heroDied,p()})}),(d=e.querySelector("#btn-event-continue"))==null||d.addEventListener("click",()=>{l?o():s()})}p()}function Ba(e,{savedSnapshot:t,profilesData:n,unlockProgress:a,relicCatalog:r=[],muted:s,onToggleMute:i,onSwitchProfile:o,onCreateProfile:c,onExportCode:l,onImportCode:p,onResumeRun:d,onAbandonSavedRun:u,onStartRun:f,onStartEndless:h,onOpenCodex:L,onOpenRelicCodex:m,onTestUnlock:y}){var b,$;const R="1.0.8",g="2026/12/14 07:52:39",M=((b=n==null?void 0:n.profiles)==null?void 0:b.find(P=>P.id===n.activeId))||{label:"旅人一號"},Q=((a==null?void 0:a.collectedCards)||[]).length,N=(a==null?void 0:a.collectedRelics)||[],x=new Set(N),v=Xt(),T=(a==null?void 0:a.stats)||{wins:0,bestLayer:0,endlessBestLayer:0},H=(T.wins||0)>0||((a==null?void 0:a.batches)||[]).includes("U3");let A=null,w="",_="",C="",B=new Set(($=v==null?void 0:v.relics)!=null&&$.length?v.relics:N);const S="https://ggs7719.github.io/fenshuibian/",G="我正在玩水墨水利策略卡牌遊戲《分水汴》！快來一起引水抗旱、調度三渠！",I=encodeURIComponent(S),E=encodeURIComponent(G),F=encodeURIComponent(`${G}
${S}`);function q(){var Y,z,me,xe,X,mt,yt,bt,vt,gt,_t,wt,kt,$t,Lt,Et,xt,Tt,It,At,St,Mt,Ct;e.innerHTML=`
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
        ${Re()}
        <div class="home-top-utils">
          <div class="home-left-utils">
            <span class="home-version">v${R}｜${g}</span>
            <span class="profile-chip">旅人：<strong>${M.label}</strong>（最高第 ${T.bestLayer} 層・已收錄 ${Q}/30 卡・${N.length}/${r.length||12} 遺物）</span>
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
            ${Q>0?`<span class="tag-collected-hint">新局起始牌組將隨機抽入 ${Math.min(3,Q)} 張已收錄卡</span>`:'<span class="tag-ready">可遊玩</span>'}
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
            ${H?'<button class="btn accent-endless" id="btn-start-endless">無盡模式</button>':""}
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

        ${A==="settings"?`
          <div class="overlay">
            <div class="modal modal-wide profile-modal">
              <h3>遊戲設定與旅人管理</h3>
              <div class="settings-grid">
                <button class="btn" id="btn-home-mute">${s?"音效：關（點此開啟）":"音效：開（點此靜音）"}</button>
                <button class="btn" id="btn-home-fullscreen">${De()?"退出全螢幕":"切換全螢幕"}</button>
                <button class="btn" id="btn-open-profiles">切換／新增旅人（${M.label}）</button>
                <button class="btn" id="btn-open-backup">匿名進度碼備份／還原</button>
                <button class="btn" id="btn-test-unlock">預覽解鎖翻卡特效</button>
              </div>
              <label class="seed-label">
                自訂種子碼（留空隨機）：
                <input type="text" id="seed-input" value="${C}" placeholder="例如 20261217" />
              </label>
              <button class="btn primary" id="btn-close-home-modal">完成設定</button>
            </div>
          </div>
        `:A==="profiles"?`
          <div class="overlay">
            <div class="modal modal-wide profile-modal">
              <h3>切換或新增旅人檔案（純本機儲存・免個資）</h3>
              <div class="profile-list">
                ${((n==null?void 0:n.profiles)||[]).map(U=>`
                  <button class="btn ${U.id===n.activeId?"primary":""}" data-switch-pid="${U.id}">
                    ${U.label}${U.id===n.activeId?"（使用中）":""}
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
        `:A==="backup"?`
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
              ${w?`<div class="event-result">${w}</div>`:""}
              <button class="btn" id="btn-close-home-modal">關閉</button>
            </div>
          </div>
        `:A==="share"?`
          <div class="overlay">
            <div class="modal modal-wide share-modal">
              <h3>分享《分水汴》給好友</h3>
              <p class="muted">${G}</p>
              <div class="share-platform-grid">
                <a
                  class="btn share-btn share-line"
                  id="btn-share-line"
                  href="https://social-plugins.line.me/lineit/share?url=${I}&text=${E}"
                  target="_blank"
                  rel="noopener noreferrer"
                >LINE 分享</a>
                <a
                  class="btn share-btn share-fb"
                  id="btn-share-fb"
                  href="https://www.facebook.com/sharer/sharer.php?u=${I}&quote=${E}"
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
                <input type="text" id="share-url-input" value="${S}" readonly />
                <button class="btn primary" id="btn-copy-share-link">複製連結</button>
                ${typeof navigator<"u"&&typeof navigator.share=="function"?'<button class="btn" id="btn-native-share">系統分享</button>':""}
              </div>
              ${_?`<div class="event-result">${_}</div>`:""}
              <button class="btn" id="btn-close-home-modal">關閉</button>
            </div>
          </div>
        `:A==="endless"?`
          <div class="overlay">
            <div class="modal modal-wide endless-prep-modal">
              <h3>🌊 無盡模式出征整備</h3>
              <p class="muted">
                無盡模式進度與牌組會永久保留，每次啟程皆延續上次遊玩的層數（目前紀錄：<strong>第 ${T.endlessBestLayer||0} 層</strong>）。<br/>
                ${v?`<strong>上次進度：第 ${v.totalLayer||0} 層（第 ${v.endlessCycle||1} 輪）｜牌組 ${(v.deck||[]).length+(v.reserve||[]).length} 張</strong>`:`已收錄卡牌（<strong>${Q} 張</strong>）可於開局抽入及戰鬥／商店取得！`}
              </p>
              <div class="endless-relic-section">
                <div class="endless-relic-header">
                  <strong>選擇攜帶的已收集遺物（已選 ${B.size} / ${N.length} 件）：</strong>
                  <div class="endless-relic-quick">
                    <button class="btn btn-sm" id="btn-endless-all-relics" ${N.length===0?"disabled":""}>全選</button>
                    <button class="btn btn-sm" id="btn-endless-clear-relics" ${N.length===0?"disabled":""}>全不選</button>
                  </div>
                </div>
                ${N.length===0?'<div class="muted" style="padding:12px;">尚未收集任何遺物（可先在標準模式擊敗菁英、商店或「乾井」事件取得遺物），仍可直接挑戰無盡模式！</div>':`
                  <div class="endless-relic-grid">
                    ${r.filter(U=>x.has(U.id)).map(U=>`
                      <button type="button" class="endless-relic-chip ${B.has(U.id)?"selected":""}" data-endless-relic="${U.id}">
                        <strong>${Ee(U.id)} ${U.name}</strong>
                        <span>${U.text}</span>
                      </button>
                    `).join("")}
                  </div>
                `}
              </div>
              <div class="endless-prep-actions">
                <button class="btn" id="btn-close-home-modal">取消</button>
                ${v?'<button class="btn danger" id="btn-reset-endless">重新由第 1 層開始</button>':""}
                <button class="btn primary" id="btn-confirm-endless">${v?`延續無盡（第 ${v.totalLayer||0} 層）`:"啟程無盡水都"}</button>
              </div>
            </div>
          </div>
        `:""}
      </div>
    `,(Y=e.querySelector("#btn-open-settings"))==null||Y.addEventListener("click",()=>{A="settings",q()}),(z=e.querySelector("#seed-input"))==null||z.addEventListener("input",U=>{C=U.target.value}),(me=e.querySelector("#btn-home-mute"))==null||me.addEventListener("click",i),(xe=e.querySelector("#btn-home-fullscreen"))==null||xe.addEventListener("click",async()=>{await on(),q()}),(X=e.querySelector("#btn-open-profiles"))==null||X.addEventListener("click",()=>{A="profiles",q()}),(mt=e.querySelector("#btn-open-backup"))==null||mt.addEventListener("click",()=>{A="backup",w="",q()}),(yt=e.querySelector("#btn-share-game"))==null||yt.addEventListener("click",()=>{A="share",_="",q()});const P=async(U,K)=>{var re;try{(re=navigator.clipboard)!=null&&re.writeText&&await navigator.clipboard.writeText(U),_=K}catch{_="請手動複製上方連結進行分享。"}q()};(bt=e.querySelector("#btn-share-ig"))==null||bt.addEventListener("click",async()=>{await P(`${G}
${S}`,"已複製分享文案與連結！開啟 Instagram 後可於貼文或限時動態貼上。"),window.open("https://www.instagram.com/","_blank","noopener,noreferrer")}),(vt=e.querySelector("#btn-copy-share-link"))==null||vt.addEventListener("click",()=>{P(`${G}
${S}`,"已複製遊戲分享文案與連結！")}),(gt=e.querySelector("#btn-native-share"))==null||gt.addEventListener("click",async()=>{try{await navigator.share({title:"分水汴",text:G,url:S})}catch{}}),(_t=e.querySelector("#btn-close-home-modal"))==null||_t.addEventListener("click",()=>{A=null,q()}),e.querySelectorAll("[data-switch-pid]").forEach(U=>{U.addEventListener("click",()=>{A=null,o(U.dataset.switchPid)})}),(wt=e.querySelector("#btn-create-profile"))==null||wt.addEventListener("click",()=>{var K;const U=((K=e.querySelector("#new-profile-name"))==null?void 0:K.value)||"";A=null,c(U)}),(kt=e.querySelector("#btn-copy-progress-code"))==null||kt.addEventListener("click",async()=>{var K,re;const U=((K=e.querySelector("#progress-code-box"))==null?void 0:K.value)||"";try{(re=navigator.clipboard)!=null&&re.writeText&&await navigator.clipboard.writeText(U),w=`已複製進度碼：${U}`}catch{w=`請手動複製：${U}`}q()}),($t=e.querySelector("#btn-import-code"))==null||$t.addEventListener("click",()=>{var K;const U=((K=e.querySelector("#import-code-input"))==null?void 0:K.value)||"";try{p(U),A=null}catch(re){w=`匯入失敗：${re.message}`,q()}}),(Lt=e.querySelector("#btn-resume-run"))==null||Lt.addEventListener("click",()=>{window.matchMedia("(pointer: coarse)").matches&&He(),d()}),(Et=e.querySelector("#btn-abandon-saved"))==null||Et.addEventListener("click",u);function V(){var re;const U=(((re=e.querySelector("#seed-input"))==null?void 0:re.value)??C).trim();let K=Date.now()&2147483647;if(U){const Rt=Number(U);K=Number.isFinite(Rt)?Rt|0:[...U].reduce((bn,vn)=>bn*31+vn.charCodeAt(0)|0,0)}return K}e.querySelector("#btn-start-run").addEventListener("click",()=>{window.matchMedia("(pointer: coarse)").matches&&He(),f(V())}),(xt=e.querySelector("#btn-start-endless"))==null||xt.addEventListener("click",()=>{A="endless",q()}),e.querySelectorAll("[data-endless-relic]").forEach(U=>{U.addEventListener("click",()=>{const K=U.dataset.endlessRelic;B.has(K)?B.delete(K):B.add(K),q()})}),(Tt=e.querySelector("#btn-endless-all-relics"))==null||Tt.addEventListener("click",()=>{B=new Set(N),q()}),(It=e.querySelector("#btn-endless-clear-relics"))==null||It.addEventListener("click",()=>{B.clear(),q()}),(At=e.querySelector("#btn-confirm-endless"))==null||At.addEventListener("click",()=>{window.matchMedia("(pointer: coarse)").matches&&He(),A=null,h(V(),[...B],{reset:!1})}),(St=e.querySelector("#btn-reset-endless"))==null||St.addEventListener("click",()=>{window.matchMedia("(pointer: coarse)").matches&&He(),A=null,h(V(),[...B],{reset:!0})}),e.querySelector("#btn-open-codex").addEventListener("click",L),(Mt=e.querySelector("#btn-open-relic-codex"))==null||Mt.addEventListener("click",m),(Ct=e.querySelector("#btn-test-unlock"))==null||Ct.addEventListener("click",y)}q()}function _e(e){const t={battle:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M5 23 L21 7 M17 5 L23 5 L23 11 M7 5 L23 21 M5 11 L5 5 L11 5" stroke="#2c2721" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',elite:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M7 10 Q14 4 21 10 L23 20 Q14 25 5 20 Z" fill="rgba(168,50,45,0.18)" stroke="#8e1e1a" stroke-width="2.2"/><path d="M9 6 L6 3 M19 6 L22 3 M10 14 L12 15 M18 14 L16 15 M11 19 Q14 17 17 19" stroke="#8e1e1a" stroke-width="2" stroke-linecap="round"/></svg>',event:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><rect x="7" y="5" width="14" height="18" rx="2" fill="#f7eedc" stroke="#5a452c" stroke-width="2"/><path d="M5 7 H23 M5 21 H23 M10 11 H18 M10 15 H16" stroke="#5a452c" stroke-width="1.8" stroke-linecap="round"/></svg>',shop:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3 V6 M9 9 Q14 6 19 9 L20 18 Q14 21 8 18 Z M14 21 V25" fill="rgba(217,155,38,0.28)" stroke="#a36b09" stroke-width="2" stroke-linecap="round"/><path d="M14 9 V18" stroke="#a36b09" stroke-width="1.5"/></svg>',rest:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 4 Q21 13 21 17 A7 7 0 0 1 7 17 Q7 13 14 4 Z" fill="rgba(43,110,125,0.28)" stroke="#1b4d58" stroke-width="2"/><path d="M6 24 Q14 21 22 24" stroke="#2b6e7d" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',boss:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M5 10 L9 5 L14 9 L19 5 L23 10 L21 21 Q14 25 7 21 Z" fill="rgba(168,50,45,0.28)" stroke="#801b17" stroke-width="2.2" stroke-linejoin="round"/><path d="M10 14 L14 18 L18 14" stroke="#801b17" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'};return t[e]||t.battle}const ye={battle:{label:"戰鬥",icon:_e("battle")},elite:{label:"菁英",icon:_e("elite")},event:{label:"事件",icon:_e("event")},shop:{label:"商店",icon:_e("shop")},rest:{label:"修渠",icon:_e("rest")},boss:{label:"羅三刀",icon:_e("boss")}};function Ga(e,t,n,a,r,s){const i=new Map(n.map(w=>[w.id,w])),o=t.currentNodeId&&t.map.flat().find(w=>w.id===t.currentNodeId),c=new Set;t.currentLayer===0?t.map[0].forEach(w=>c.add(w.id)):o&&o.next.forEach(w=>c.add(w));const l=e.classList.contains("stage-mobile-landscape"),d=(parseInt(e.style.width,10)||1280)-100,u=500,f=l?116:90,h=l?84:66,L=l?132:104,m=l?96:78,y=(l?78:70)+f/2,R=L/2+16,g=(d-y-R)/9,M=58,Q=(u-M-6)/3,N=[0,1,2].map(w=>Math.round(M+Q*(w+.5))),x=(w,_)=>({x:Math.round(y+w*g),y:N[_]}),v=["北渠","中渠","南渠"],T={};t.map.flat().forEach(w=>{c.has(w.id)&&(T[w.col]=w.id)});const H=[],A=[];for(let w=0;w<9;w++)for(const _ of t.map[w]){const C=x(w,_.col);for(const B of _.next){const S=t.map[w+1].find(b=>b.id===B);if(!S)continue;const G=x(w+1,S.col),I=_.visited&&S.visited,E=_.visited&&c.has(S.id),F=(C.x+G.x)/2,q=`M${C.x},${C.y} C${F},${C.y} ${F},${G.y} ${G.x},${G.y}`;E&&!I&&A.push(`<path d="${q}" class="map-edge-hit" data-edge-target="${S.id}" fill="none" />`),I?H.push(`<path d="${q}" class="map-edge-lit" fill="none" />`):E?H.push(`<path d="${q}" class="map-edge-next" fill="none" />`):H.push(`<path d="${q}" class="map-edge-idle" fill="none" />`)}}e.innerHTML=`
    <div class="screen-root map-root">
      ${Re()}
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
        遺物：${t.relics.length===0?'<span class="muted">尚未獲得遺物</span>':t.relics.map(w=>{var _,C;return`<span class="relic-pill" title="${((_=i.get(w))==null?void 0:_.text)||""}">${Ee(w)} ${((C=i.get(w))==null?void 0:C.name)||w}</span>`}).join("")}
      </div>

      <div class="map-board ${l?"map-board-mobile":""}" style="width:${d}px;height:${u}px;--node-w:${f}px;--node-h:${h}px;--boss-w:${L}px;--boss-h:${m}px;">
        <div class="map-scroll-title">臨汴三渠輿圖</div>
        ${N.map((w,_)=>`
          <div class="map-row-band" style="top:${Math.round(w-Q/2)}px;height:${Math.round(Q)}px;"></div>
          <button class="map-canal-label" style="top:${w-22}px;" data-canal-col="${_}" ${T[_]?"":"disabled"} title="${T[_]?"點擊前往"+v[_]+"可達節點":v[_]}">${v[_]}</button>`).join("")}
        <svg class="map-lines" width="${d}" height="${u}">
          <!-- Decorative winding ink waterways -->
          ${N.map(w=>`<path d="M${y-40},${w} Q${Math.round(d*.27)},${w-28} ${Math.round(d*.5)},${w+4} T${d-30},${w}" class="bg-river-path" fill="none"/>`).join("")}
          ${H.join("")}
          ${A.join("")}
        </svg>
        ${t.map.map((w,_)=>w.map(C=>{const B=x(_,C.col),S=c.has(C.id),G=ye[C.type]||{label:C.type,icon:"●"},I=C.type==="boss";return`
                  <button
                    class="map-node type-${C.type} ${C.visited?"visited":""} ${S?"reachable":""}"
                    style="left:${B.x-(I?L:f)/2}px;top:${B.y-(I?m:h)/2}px;"
                    data-node-id="${C.id}"
                    ${S?"":"disabled"}
                  >
                    <div class="node-icon">${G.icon}</div>
                    <div class="node-text">
                      <span class="node-layer">L${t.mode==="endless"?((t.endlessCycle||1)-1)*10+C.layer:C.layer}</span>
                      <span class="node-label">${G.label}</span>
                    </div>
                  </button>
                `}).join("")).join("")}
      </div>

      <div class="map-legend-bar">
        <span>${ye.battle.icon} 普通戰鬥</span>
        <span>${ye.elite.icon} 菁英（掉遺物）</span>
        <span>${ye.shop.icon} 商店</span>
        <span>${ye.event.icon} 隨機事件</span>
        <span>${ye.rest.icon} 修渠（回血／升級）</span>
        <span>${ye.boss.icon} 第10層 Boss・羅三刀</span>
      </div>
    </div>
  `,e.querySelectorAll("[data-node-id]").forEach(w=>{w.addEventListener("click",()=>{a(w.dataset.nodeId)})}),e.querySelectorAll("[data-edge-target]").forEach(w=>{w.addEventListener("click",()=>a(w.dataset.edgeTarget))}),e.querySelectorAll("[data-canal-col]").forEach(w=>{w.addEventListener("click",()=>{const _=T[w.dataset.canalCol];_&&a(_)})}),e.querySelector("#btn-map-edit-deck").addEventListener("click",r),e.querySelector("#btn-abandon-run").addEventListener("click",s)}function Pa(e,t,n,a){let r="choose",s="";const i=Math.round(t.heroMaxHp*.3),o=t.relics.includes("levee_map"),c=i+(o?3:0);function l(){var p,d,u,f;e.innerHTML=`
      <div class="screen-root placeholder-root">
        ${Re()}
        <div class="reward-scroll rest-scroll">
          <div class="rest-header-badge">渠畔營地</div>
          <h2>修渠整頓</h2>
          <div class="scene-banner">${Ge("rest_canal","修渠")}</div>
          <p>沈清目前生命：<strong>${t.heroHp} / ${t.heroMaxHp}</strong></p>

          ${r==="choose"?`
            <div class="event-options">
              <button class="btn event-opt-btn" id="btn-rest-heal">
                💧 修渠回復：回復 ${c} 點生命${o?"（含堤防圖 +3）":""}
              </button>
              <button class="btn event-opt-btn" id="btn-rest-upgrade">
                🔨 整修器械：升級牌組中 1 張卡牌
              </button>
            </div>
          `:r==="upgrade"?`
            <h3>選擇要升級的卡牌（已升級顯示「＋」，不可重複升級）</h3>
            <div class="deck-pick-grid">
              ${t.deck.map((h,L)=>{const m=n.find(y=>y.id===h.id);return`
                    <button
                      class="btn deck-pick-btn ${h.upgraded?"upgraded-done":""}"
                      data-upgrade-idx="${L}"
                      ${h.upgraded?"disabled":""}
                    >
                      ${(m==null?void 0:m.name)||h.id}${h.upgraded?"＋ (已升級)":""}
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
    `,(p=e.querySelector("#btn-rest-heal"))==null||p.addEventListener("click",()=>{O.playCleanse(),s=`修渠完成，回復了 ${aa(t)} 點生命。`,r="done",l()}),(d=e.querySelector("#btn-rest-upgrade"))==null||d.addEventListener("click",()=>{O.playPaper(),r="upgrade",l()}),e.querySelectorAll("[data-upgrade-idx]").forEach(h=>{h.addEventListener("click",()=>{O.playWater();const L=Number(h.dataset.upgradeIdx);ra(t,L);const m=n.find(y=>y.id===t.deck[L].id);s=`已升級「${(m==null?void 0:m.name)||t.deck[L].id}＋」！`,r="done",l()})}),(u=e.querySelector("#btn-upgrade-back"))==null||u.addEventListener("click",()=>{r="choose",l()}),(f=e.querySelector("#btn-rest-done"))==null||f.addEventListener("click",a)}l()}function dn(e,t,n,a){Array.isArray(t.reserve)||(t.reserve=[]);const r=new Map(n.map(c=>[c.id,c]));let s=`點擊出戰牌組的卡牌可移至備用牌庫（出戰至少需 ${Ae} 張）；點擊備用牌庫的卡牌可加入出戰。`;const i=document.createElement("div");i.className="overlay";function o(){const c=t.deck.length>Ae;i.innerHTML=`
      <div class="modal modal-wide deck-editor-modal">
        <div class="de-header">
          <h3>編輯牌組</h3>
          <span class="de-msg">${s}</span>
        </div>

        <div class="de-section">
          <h4>出戰牌組（${t.deck.length} 張，至少 ${Ae} 張）</h4>
          <div class="de-grid">
            ${t.deck.map((l,p)=>{const d=r.get(l.id);return`
                  <button
                    class="btn de-card-btn"
                    data-to-reserve="${p}"
                    data-card-id="${l.id}"
                    data-card-upgraded="${l.upgraded?"1":"0"}"
                    ${c?"":"disabled"}
                    title="右鍵查看詳細說明"
                  >
                    <span class="de-cost">${(d==null?void 0:d.cost)??"?"}水</span>
                    <span class="de-name">${(d==null?void 0:d.name)||l.id}${l.upgraded?"＋":""}</span>
                    <span class="de-action">${c?"→ 備用":"已達下限"}</span>
                  </button>
                `}).join("")}
          </div>
        </div>

        <div class="de-section">
          <h4>備用牌庫（${t.reserve.length} 張）</h4>
          <div class="de-grid">
            ${t.reserve.length===0?'<div class="muted">目前沒有備用卡牌</div>':t.reserve.map((l,p)=>{const d=r.get(l.id);return`
                        <button
                          class="btn de-card-btn reserve-item"
                          data-to-deck="${p}"
                          data-card-id="${l.id}"
                          data-card-upgraded="${l.upgraded?"1":"0"}"
                          title="右鍵查看詳細說明"
                        >
                          <span class="de-cost">${(d==null?void 0:d.cost)??"?"}水</span>
                          <span class="de-name">${(d==null?void 0:d.name)||l.id}${l.upgraded?"＋":""}</span>
                          <span class="de-action">→ 出戰</span>
                        </button>
                      `}).join("")}
          </div>
        </div>

        <button class="btn primary" id="btn-de-done">完成編輯</button>
      </div>
    `,i.querySelectorAll("[data-to-reserve]").forEach(l=>{l.addEventListener("click",()=>{try{sa(t,Number(l.dataset.toReserve)),s="已移至備用牌庫。"}catch(p){s=p.message}o()})}),i.querySelectorAll("[data-to-deck]").forEach(l=>{l.addEventListener("click",()=>{try{ia(t,Number(l.dataset.toDeck)),s="已加入出戰牌組。"}catch(p){s=p.message}o()})}),i.querySelector("#btn-de-done").addEventListener("click",()=>{i.remove(),a&&a()})}o(),e.appendChild(i)}function Va(e,t,n,{runState:a,cardCatalog:r,recovery:s,onEditDeckSaved:i,onComplete:o}){let c=null,l=!1,p=!1,d=null,u=!n||t.relicChoices.length===0,f=0;function h(){var R,g,M,Q,N;const L=s?`戰後休整：${s.healed>0?`回復 +${s.healed} 生命`:"生命已滿"}`:"",m=c?t.cardChoices.find(x=>x.id===c):null,y=d?t.relicChoices.find(x=>x.id===d):null;e.innerHTML=`
      <div class="screen-root reward-root">
        <div class="reward-scroll">
          <h2>${n?"菁英戰勝利獎勵":"戰鬥勝利獎勵"}</h2>
          <div class="reward-tickets">
            獲得水票：<strong>+${t.tickets+f}</strong>
            ${L?`<div class="reward-recovery">${L}</div>`:""}
          </div>

          <div class="reward-section">
            <h3>${p?l?"已確認：跳過選卡（+5 水票）":`已加入牌組：「${(m==null?void 0:m.name)||""}」`:"點選一張卡牌預選，再按確認加入牌組"}</h3>
            <div class="reward-cards">
              ${t.cardChoices.map(x=>`
                <button class="card rarity-${x.rarity} type-${x.type} ${c===x.id?"selected":""}" data-pick-card="${x.id}" data-card-id="${x.id}" title="右鍵查看詳細說明" ${p?"disabled":""}>
                  ${Ze(x.rarity)}
                  <div class="card-top">
                    <span class="card-cost">${x.cost}水</span>
                    <span class="card-type-badge badge-${x.type}">${x.type==="unit"?"單位":x.type==="building"?"建築":"法術"}</span>
                  </div>
                  ${oe(x)}
                  <div class="card-name">${x.name}</div>
                  <div class="card-text">${x.text}</div>
                  <div class="card-stats stats-${x.type}">
                    ${x.type==="unit"?`攻 ${x.atk} ／ 血 ${x.hp}`:x.type==="building"?`⛩ 耐久 ${x.hp}`:"✦ 即時法術"}
                  </div>
                </button>
              `).join("")}
            </div>

            ${p?"":`
              <div class="reward-confirm-row">
                <button class="btn ${l?"selected":""}" id="btn-skip-card">跳過選卡（+5 水票）</button>
                <button class="btn primary" id="btn-confirm-card" ${c||l?"":"disabled"}>
                  ${l?"確認跳過選卡":m?`確認加入「${m.name}」`:"請先點選卡牌或跳過"}
                </button>
              </div>
            `}
          </div>

          ${n&&t.relicChoices.length>0?`
            <div class="reward-section">
              <h3>${u?`已獲得遺物：「${(y==null?void 0:y.name)||""}」`:"點選一件遺物預選，再按確認領取"}</h3>
              <div class="reward-relics">
                ${t.relicChoices.map(x=>`
                  <button class="relic-choice ${d===x.id?"selected":""}" data-pick-relic="${x.id}" ${u?"disabled":""}>
                    <div class="relic-choice-icon">${Ee(x.id)}</div>
                    <strong>${x.name}</strong>
                    <p>${x.text}</p>
                  </button>
                `).join("")}
              </div>
              ${u?"":`
                <button class="btn primary" id="btn-confirm-relic" ${d?"":"disabled"}>
                  ${y?`確認領取「${y.name}」`:"請先點選遺物"}
                </button>
              `}
            </div>
          `:""}

          <div class="reward-footer-btns">
            <button class="btn" id="btn-reward-edit-deck">編輯牌組 (${a.deck.length}張)</button>
            ${p&&u?'<button class="btn primary" id="btn-reward-done">繼續前進</button>':""}
          </div>
        </div>
      </div>
    `,e.querySelectorAll("[data-pick-card]").forEach(x=>{x.addEventListener("click",()=>{p||(c=x.dataset.pickCard,l=!1,h())})}),(R=e.querySelector("#btn-skip-card"))==null||R.addEventListener("click",()=>{p||(c=null,l=!0,h())}),(g=e.querySelector("#btn-confirm-card"))==null||g.addEventListener("click",()=>{if(!(p||!c&&!l)){if(p=!0,l?f=5:c&&a.deck.push({id:c,upgraded:!1}),i&&i(),p&&u){o({ticketsGained:t.tickets+f});return}h()}}),e.querySelectorAll("[data-pick-relic]").forEach(x=>{x.addEventListener("click",()=>{u||(d=x.dataset.pickRelic,h())})}),(M=e.querySelector("#btn-confirm-relic"))==null||M.addEventListener("click",()=>{if(!(u||!d)){if(u=!0,a.relics.push(d),i&&i(),p&&u){o({ticketsGained:t.tickets+f});return}h()}}),(Q=e.querySelector("#btn-reward-edit-deck"))==null||Q.addEventListener("click",()=>{dn(e,a,r,()=>{i&&i(),h()})}),(N=e.querySelector("#btn-reward-done"))==null||N.addEventListener("click",()=>{o({ticketsGained:t.tickets+f})})}h()}function Fa(e,t,n,a,r){let s=!1,i=t.relics.includes("merchant_iou")?"持有「商會欠條」，全場價格八折！":"歡迎光臨臨汴水市，每間店庫存固定，售完不補。";function o(){var c,l,p;e.innerHTML=`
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
              ${n.cards.map((d,u)=>{const f=d.card,h=!d.sold&&t.tickets>=d.price;return`
                    <div class="shop-item">
                      <div class="card rarity-${f.rarity} type-${f.type} ${d.sold?"sold-card":""}" data-card-id="${f.id}" title="右鍵查看詳細說明">
                        ${Ze(f.rarity)}
                        <div class="card-top">
                          <span class="card-cost">${f.cost}水</span>
                          <span class="card-type-badge badge-${f.type}">${f.type==="unit"?"單位":f.type==="building"?"建築":"法術"}</span>
                        </div>
                        ${oe(f)}
                        <div class="card-name">${f.name}</div>
                        <div class="card-text">${f.text}</div>
                        <div class="card-stats stats-${f.type}">
                          ${f.type==="unit"?`攻 ${f.atk} ／ 血 ${f.hp}`:f.type==="building"?`⛩ 耐久 ${f.hp}`:"✦ 即時法術"}
                        </div>
                      </div>
                      <button class="btn ${h?"primary":""}" data-buy-card="${u}" ${h?"":"disabled"}>
                        ${d.sold?"已售完":`購買 (${d.price} 水票)`}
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
                  <h4>${Ee(n.relicItem.relic.id)} ${n.relicItem.relic.name}</h4>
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
                ${t.deck.map((d,u)=>{const f=a.find(h=>h.id===d.id);return`
                      <button class="btn deck-pick-btn" data-remove-idx="${u}">
                        ${(f==null?void 0:f.name)||d.id}${d.upgraded?"＋":""} (${(f==null?void 0:f.cost)??"?"}水)
                      </button>
                    `}).join("")}
              </div>
              <button class="btn" id="btn-cancel-remove">取消</button>
            </div>
          </div>
        `:""}
      </div>
    `,e.querySelector("#btn-shop-leave").addEventListener("click",r),e.querySelectorAll("[data-buy-card]").forEach(d=>{d.addEventListener("click",()=>{try{const u=Number(d.dataset.buyCard),f=n.cards[u].card.name;fa(t,n,u),i=`購得「${f}」！`}catch(u){i=u.message}o()})}),(c=e.querySelector("#btn-buy-relic"))==null||c.addEventListener("click",()=>{try{const d=n.relicItem.relic.name;ha(t,n),i=`購得遺物「${d}」！`}catch(d){i=d.message}o()}),(l=e.querySelector("#btn-open-remove"))==null||l.addEventListener("click",()=>{s=!0,o()}),e.querySelectorAll("[data-remove-idx]").forEach(d=>{d.addEventListener("click",()=>{try{ma(t,n,Number(d.dataset.removeIdx)),s=!1,i="已從牌組移除該卡牌。"}catch(u){i=u.message}o()})}),(p=e.querySelector("#btn-cancel-remove"))==null||p.addEventListener("click",()=>{s=!1,o()})}o()}function Wa(e,{result:t,runState:n,cardCatalog:a,relicCatalog:r,onBackHome:s}){const i=Math.max(1,Math.floor((Date.now()-(n.startedAt||Date.now()))/1e3)),o=String(Math.floor(i/60)).padStart(2,"0"),c=String(i%60).padStart(2,"0"),l=new Map(a.map(f=>[f.id,f])),p=new Map(r.map(f=>[f.id,f])),d=n.mode==="endless",u=d&&n.totalLayer||n.currentLayer;e.innerHTML=`
    <div class="screen-root summary-root">
      <div class="summary-panel">
        <div class="summary-badge ${t}">${d?`無盡模式・止步第 ${u} 層`:t==="victory"?"通關勝利！":"本輪戰敗"}</div>
        <div class="summary-meta">
          <span>到達層數：<strong>${d?`第 ${u} 層（第 ${n.endlessCycle||1} 輪）`:`${n.currentLayer} / 10`}</strong></span>
          <span>本輪用時：<strong>${o}:${c}</strong></span>
          <span>剩餘水票：<strong>${n.tickets}</strong></span>
          <span>種子碼：<strong>${n.seed}</strong></span>
        </div>

        <div class="summary-section">
          <h3>持有遺物（${n.relics.length} 件）</h3>
          <div class="summary-relics">
            ${n.relics.length===0?'<span class="muted">無</span>':n.relics.map(f=>{const h=p.get(f);return`<span class="relic-pill" title="${(h==null?void 0:h.text)||""}">${Ee(f)} ${(h==null?void 0:h.name)||f}</span>`}).join("")}
          </div>
        </div>

        <div class="summary-section">
          <h3>最終牌組（${n.deck.length} 張）</h3>
          <div class="summary-deck-grid">
            ${n.deck.map(f=>{const h=l.get(f.id);return`<div class="summary-card-chip">${(h==null?void 0:h.name)||f.id}${f.upgraded?"＋":""} (${(h==null?void 0:h.cost)??"?"}水)</div>`}).join("")}
          </div>
        </div>

        <button class="btn primary" id="btn-summary-home">返回主畫面</button>
      </div>
    </div>
  `,e.querySelector("#btn-summary-home").addEventListener("click",s)}const ja=[{key:"順流",desc:"所在水道水位 ≥ 2（暢流／洪流）且未受污染時，觸發或持續獲得此效果。"},{key:"逆流",desc:"所在水道水位 ＝ 0（乾涸）時，觸發或持續獲得此效果。"},{key:"戰吼",desc:"將此單位／建築召喚進戰場時，立即觸發一次該效果。"},{key:"淨化",desc:"解除指定水道的「污染」狀態，恢復正常水位效果並停止扣血。"},{key:"蓄水",desc:"此單位死亡時，立即為我方返還指定數量的水量（可於本回合繼續使用）。"},{key:"沖刷",desc:"當此單位被移動到相鄰水道時，觸發額外效果。"},{key:"遠程",desc:"攻擊不受水道限制，可攻擊任意水道的敵方前排（空渠則打敵方水閘）。"},{key:"保留",desc:"回合結束時不會被自動棄掉，會留在手中直到下回合。"},{key:"速攻",desc:"召喚進場的當回合即可立即攻擊，無須等到下回合。"},{key:"建築卡",desc:"佔據我方 1 個站位格，不能主動攻擊但可被敵人攻擊，並適用該水道的水位效果。"},{key:"乾涸",desc:"水道水位為 0 時的狀態，無水流增益；Boss「決堤衝鋒」會依乾涸水道數造成傷害。"},{key:"洪流",desc:"水位達到上限 3 級，回合結束時對同水道敵方前排造成 2 點傷害（空渠改打水閘 1 點）。"},{key:"不衰減",desc:"此單位在場期間，所在水道於回合結束時不會自動水位 -1。"},{key:"污染",desc:"使該水道的水位效果全部失效，且回合結束時我方在該水道的單位各受 1 點傷害。"}],rt={purifier:"淨水師",neutral:"中立（臨汴市井）",merchant:"商會",pirate:"海盜"},Za={starter:"起始",common:"普通",rare:"稀有",epic:"史詩"},Qa={canal_apprentice:{short:"臨汴水學堂的年輕學徒，熟習三渠潮汐與引水步法。",full:"臨汴水學堂的年輕學徒，自幼隨師父巡視北中南三渠。只要渠水充盈暢流，他便能借水勢揮出更凌厲的招式，是淨水師最可靠的基礎戰力。"},purifier_acolyte:{short:"專司濾沙除濁的淨水侍從，能迅速驅散水道穢氣。",full:"身穿青布道袍的淨水侍從，隨身攜帶明礬與竹篩。每當水賊或商會向渠中傾倒濁泥，他總在第一時間踏入渠岸，重還一渠清冽。"},divert_chant:{short:"流傳百年的《分水歌訣》，念誦即可順勢開閘引水。",full:"臨汴初代治水師所留下的口訣：「上承天雨，下分三汴。」念誦歌訣並撥動水閘，不僅能迅速抬升指定水道水位，還能重整後續調度。"},clear_spring:{short:"取自汴山深井的清泉甘露，能撫平傷勢與乾渴。",full:"藏於山巖石縫的百年甘泉，水質澄澈甘甜。在漫長的護水征途中，一瓢清泉往往能讓瀕危的守渠人重新站起，繼續守住堤防。"},water_curtain:{short:"以急流織就的護身水幕，為同渠同伴擋下利刃。",full:"藉分水閘門激起的水霧與水牆，如柔韌的水晶簾幕護住整條水道的守軍，使敵人的刀箭難傷其根本。"},canal_child:{short:"熟知每條暗溝與小閘的臨汴孩童，總能率先引來活水。",full:"在臨汴河畔長大的機靈少年，赤足奔走於石堤之間。哪裡缺水，他便能從暗藏的支流撬開小木閘，替整條水道帶來生機。"},levee_mason:{short:"以糯米灰漿築堤的老石匠，守住水位不致流失。",full:"一生與青石、木樁為伴的築堤匠人。他所修補的石堤滴水不漏，只要他鎮守於水道之上，渠水便不會在夜裡悄然退去。"},reservoir_turtle:{short:"棲息於深潭的靈龜，甲殼能蓄存大量清泉。",full:"傳說中背負古城水脈的巨龜，性情沉穩耐打。即便倒下，其背甲中積蓄的清流也會化作甘泉回饋給治水師。"},curtain_guard:{short:"身披水紋藤甲的護閘衛士，在暢流中幾近不動如山。",full:"受過水幕術式鍛鍊的精銳衛兵。當渠水奔騰暢流時，水氣會自動凝結於他的盾牌之上，大幅減輕敵軍的斬擊。"},counterflow_angler:{short:"越是乾涸荒蕪的河床，這位孤僻釣叟的釣鉤越發致命。",full:"傳聞曾在枯水期獨守斷流十載的老漁翁。他不喜順境，反而專精在無水乾涸的渠道中伏擊敵軍，一竿揮出有如鐵鞭。"},flowing_swordsman:{short:"踏浪而行的劍客，借暢流之勢出劍如電、先發制人。",full:"臨汴江湖中最負盛名的游俠，常沿著水勢最急的河面踏波疾行。只要水道達到暢流，他一落地便能立即揮劍突襲。"},purifying_rain:{short:"天降靈雨洗刷三渠濁氣，令全城水道煥然一新。",full:"淨水師高階祈雨秘術。細密而帶著微光的青雨灑落北中南三渠，瞬間沖刷一切淤泥與污染，並替各渠補回生機。"},torrent_impact:{short:"將整條水道的水勢化作重錘，水位越高威力越驚人。",full:"借千鈞水壓直擊敵陣前排的霸道法術。若該水道正值洪流翻湧，這記激流衝擊足以將重甲敵將連人帶盾轟碎。"},heart_of_drought:{short:"封印旱災餘燼的古老祭壇，與水脈抗衡並反哺戰力。",full:"自大旱年代遺留的玄石核心，在無水之地反而散發詭異共鳴。勇於承擔逆流風險的治水師，會借它的力量在乾渠中逆轉戰局。"},waterwheel:{short:"日夜不息轉動的木製龍骨水車，源源不斷抬升水位。",full:"臨汴工匠集大成的水利機關。巨大木輪隨水波緩緩轉動，每回合自動將底層河水汲入所屬水道，奠定長期水勢優勢。"},flood_priest:{short:"執掌分水古禮的祭司，能引動三條大渠的澎湃潮汐。",full:"歷代守護分水汴主閘的大祭司。他手中銅杖一揮，不僅能同時為兩條水道注滿活水，還能喚來額外手牌延續攻勢。"},divert_decree:{short:"臨汴府頒發的銅符分水令，一令之下三渠齊漲。",full:"代表城主最高水權的青銅兵符與竹簡。一旦出示此令，全城閘門同時開啟，北中南三條水道齊聲上漲。"},nourish_earth:{short:"水足則萬物生，讓整條水道的守軍重煥活力。",full:"治水不僅為戰，更為潤澤一方水土。當清流漫過田畝，前線將士的傷勢亦隨之癒合，士氣大振。"},master_purifier:{short:"淨水師宗師，立於渠畔即可震懾一切污濁。",full:"沈清的授業恩師之一，畢生鑽研「清濁分離」之法。只要他在場，全城水道再也不受宵小污染，且每次淨化都能強化自身。"},levee_colossus:{short:"以千年護堤巨石與神木雕成的護城機關巨像。",full:"臨汴建城之初以整塊青岡岩打造的水閘巨靈。它靜立於前排如同不可逾越的城牆，水位越高其體魄愈發堅固。"},all_canals_one:{short:"分水汴終極奧義，萬流歸宗、全軍共鳴的壯闊奇景。",full:"傳說唯有真正理解「分而治之、合而為一」的渠主方能施展。三渠水勢瞬間匯聚，全軍獲得神力加持並重整旗鼓。"},old_master_shen_yuan:{short:"沈清之師「老渠主」，只要他在，水勢便永不枯竭。",full:"曾獨力守住臨汴水閘三十年的傳奇人物。雖已年邁，但只要他親自坐鎮戰場，便能穩住三渠根基並讓治水師如臂使指。"},water_carrier:{short:"每日挑水走街串巷的市井壯漢，踏實可靠。",full:"在臨汴城中，無論達官貴人或前線守軍，都離不開挑水夫一肩擔起的兩桶清泉，是平民中最堅韌的後盾。"},blacksmith_apprentice:{short:"專為水閘打造鐵鍊與絞盤的年輕鐵匠學徒。",full:"日日守在炭爐邊揮錘打鐵的少年，雖非正規軍旅，但一手鐵錘功夫在關鍵時刻也能替守軍敲出破口。"},traveling_doctor:{short:"背負藥箱雲遊四方的郎中，專治水土不服與刀傷。",full:"見多了旱澇之苦的仁醫，每逢戰事便主動隨隊出征。只要踏上戰場，他便會立即替疲憊的主帥包紮止血。"},night_watchman:{short:"深夜提燈打更的巡堤人，總能搶先察覺敵情。",full:"「天乾物燥，小心水賊！」每當夜幕低垂，他手執銅鑼與紙燈籠沿堤巡視，一有風吹草動便立刻回報並抽牌警示。"},fisherman:{short:"駕著扁舟與魚鷹穿梭急流的熟手漁夫。",full:"平時以打魚為生，戰時則將魚叉化作長矛。只要河水暢流起來，他便能趁著波濤替水師撈來更多補給與手牌。"},escort_guard:{short:"押運水票與糧草的江湖鏢師，大刀一橫威風凜凜。",full:"受雇護衛商旅與水車的資深武師。雖不精通水法，但憑藉一身紮實的硬功夫與大刀，總能劈開敵方前排。"},mechanism_artisan:{short:"戴著銅鏡的巧手機關匠，擅長修繕與改造各種水閘。",full:"對木齒輪與青銅絞盤瞭若指掌的奇才。他能一邊在場上協助築防，一邊替我方建築加固耐久度。"},tavern_keeper:{short:"臨汴河畔最熱鬧酒館的掌櫃，消息靈通且慷慨好客。",full:"三教九流都愛來他店裡喝上一碗。他出手闊綽，每次登場都自帶水票與補給，讓戰局運轉更加寬裕。"},storyteller:{short:"醒木一拍說盡三渠興衰的茶館說書人。",full:"看似文弱，實則以故事鼓舞人心。他口中「大禹治水」與「臨汴分汴」的傳奇，總能讓將士在手牌中保留關鍵底牌。"},old_apothecary:{short:"守著藥臼研製水毒解藥的老藥師。",full:"長年與河畔草藥為伍的醫者。在戰場上每過一回合，他都能熬出溫熱藥湯，穩穩替前排同伴與英雄回復元氣。"},linbian_militia:{short:"為保衛家園自發集結的臨汴百姓義勇軍。",full:"當羅三刀逼近城門，臨汴青壯紛紛拿起長槍走上堤防。單打獨鬥或許平凡，但只要同伴越多，他們的氣勢便越強盛！"},pump_guardian:{short:"鎮守高塔水泵的工程守衛，能將死水化為奔流。",full:"負責操作城防巨型提水塔的精銳工兵。一旦就位，他所守護的渠道便能立即獲得豐沛水勢支援。"}},Vt={unit:"調度兵法：單位進場當回合處於整備（速攻除外），若所在水道達「暢流（水位 ≥ 2）」可減 1 費並獲得攻擊 +1！",building:"築堤兵法：建築進駐站位後可替我方承傷並維持水道增益，適合置於前排保護後排主力或防止水位衰減。",spell:"行水兵法：法術可即時改變水位、治療或打擊敵陣；善用「免費分水」配合法術，能在一回合內打出洪流爆發！"},un=`
  <div class="inspect-bg-decor" aria-hidden="true">
    <svg viewBox="0 0 800 220" preserveAspectRatio="none">
      <path d="M0,190 Q120,120 260,165 T540,145 T800,175 L800,220 L0,220 Z" fill="rgba(44,39,33,0.06)"/>
      <path d="M0,205 Q180,150 360,188 T700,165 L800,195 L800,220 L0,220 Z" fill="rgba(43,110,125,0.08)"/>
    </svg>
  </div>
`;function ht(e,t,n=!1){var u,f,h,L,m,y,R;if(!t)return;const a=e.querySelector(".inspect-overlay");a&&a.remove();const r=n&&((u=t.upgrade)==null?void 0:u.cost)!==void 0?t.upgrade.cost:t.cost,s=n&&((f=t.upgrade)==null?void 0:f.atk)!==void 0?t.upgrade.atk:t.atk,i=n&&((h=t.upgrade)==null?void 0:h.hp)!==void 0?t.upgrade.hp:t.hp;let o=t.text||"";if(n&&t.upgrade)if(t.upgrade.text)o=t.upgrade.text;else{const g=(m=(L=t.effects)==null?void 0:L[0])==null?void 0:m.value;t.upgrade.value!==void 0&&g!==void 0&&(o=o.replace(String(g),String(t.upgrade.value)));const M=(R=(y=t.effects)==null?void 0:y[0])==null?void 0:R.base;t.upgrade.base!==void 0&&M!==void 0&&(o=o.replace(String(M),String(t.upgrade.base)))}const c=ja.filter(g=>(t.keywords||[]).includes(g.key)||(t.text||"").includes(g.key)),l=Qa[t.id],p=l?c.length<=1?l.full:l.short:`${rt[t.faction]||"臨汴"}所屬的重要卡牌，善加調度可左右三渠戰局。`,d=document.createElement("div");d.className="overlay inspect-overlay",d.innerHTML=`
    <div class="modal inspect-modal">
      ${un}
      <div class="inspect-left">
        <div class="inspect-art-wrap rarity-${t.rarity}">
          ${oe(t)}
          <span class="inspect-seal-stamp">典藏</span>
        </div>
        <div class="inspect-meta">
          <span>勢力：${rt[t.faction]||t.faction}</span>
          <span>稀有度：${Za[t.rarity]||t.rarity}</span>
        </div>
        <div class="inspect-lore-note">
          <strong>水利小箋</strong>
          <p>${Vt[t.type]||Vt.spell}</p>
        </div>
      </div>

      <div class="inspect-right">
        <div class="inspect-title-row">
          <h3>${t.name}${n?"＋":""}</h3>
          <span class="inspect-cost">${r} 水</span>
        </div>
        <div class="inspect-type-stats">
          ${t.type==="unit"?`單位卡｜攻擊 ${s} ／ 生命 ${i}`:t.type==="building"?`建築卡｜攻擊 ${s??0} ／ 生命 ${i}`:"法術卡"}
        </div>
        <div class="inspect-effect-box">${o}</div>

        <div class="inspect-lore-story">
          <h4>人物／背景典故</h4>
          <p>${p}</p>
        </div>

        <div class="inspect-skills">
          <h4>技能與關鍵字詳解</h4>
          ${c.length===0?'<div class="inspect-skill-item"><strong>【基礎調度】</strong>此卡牌無複雜關鍵字，出牌即可直接生效；搭配水道「暢流／洪流」能發揮更高價值。</div>':c.map(g=>`
                <div class="inspect-skill-item">
                  <strong>【${g.key}】</strong>${g.desc}
                </div>
              `).join("")}
        </div>

        <div class="inspect-footer-row">
          <span class="inspect-wave-ornament">〰 臨汴水經 〰</span>
          ${t.upgrade?`<button class="btn" id="btn-inspect-toggle-upgrade">${n?"查看基礎版":"查看強化版（＋）"}</button>`:""}
          <button class="btn primary" id="btn-close-inspect">關閉（或點擊空白處）</button>
        </div>
      </div>
    </div>
  `,d.addEventListener("click",g=>{g.target===d||g.target.id==="btn-close-inspect"?d.remove():g.target.id==="btn-inspect-toggle-upgrade"&&(d.remove(),ht(e,t,!n))}),e.appendChild(d)}function Ya(e,t){if(!t)return;const n=e.querySelector(".inspect-overlay");n&&n.remove();const a={attack:"攻擊：對同水道我方前排（空渠則打英雄）造成等同攻擊力的傷害。",steal_water:"截水：使當前水位最高的水道水位 -1。",pollute:"污染：使一條未受污染的水道陷入污染（水位效果失效，回合結束我方單位扣 1 血）。",summon_mercenary:"召喚傭兵：於水道空位召喚 1 名商會傭兵（10血/3攻）。",summon_rusher:"召喚快手：於水道空位召喚 1 名衝渠快手（5血/3攻）。",raise_price:"漲價：使下回合玩家所有手牌費用 +1。",switch_lane_attack:"換渠突襲：移動至另一條水道並發動攻擊。",attack_and_heal_core:"攻擊並回復：造成傷害同時回復敵方水閘 2 點生命。",guard:"守衛：不主動攻擊，所在水道敵方單位受到的傷害 -1。",three_blade_split:"三刀分流：對三條水道我方前排各造成 2 傷（空渠打英雄 1 傷；狂暴時各 +1）。",sever_river:"截江：將水位最高的水道歸零，羅三刀回復等同被截水位的生命。",summon_lackeys:"召嘍囉：於隨機兩條水道各召喚 1 名偷水賊。",breach_charge:"決堤衝鋒：對英雄造成「乾涸水道數 × 2」點傷害（狂暴時有傷 +1）。"},r=t.id==="luo_sandao"?"../boss_luosandao":t.id,s=document.createElement("div");s.className="overlay inspect-overlay",s.innerHTML=`
    <div class="modal inspect-modal">
      ${un}
      <div class="inspect-left">
        <div class="inspect-art-wrap rarity-rare" style="border-color:#a8322d;">
          ${oe({id:r,name:t.name,faction:t.faction})}
          <span class="inspect-seal-stamp enemy-seal">敵情</span>
        </div>
        <div class="inspect-meta">
          <span>勢力：${rt[t.faction]||t.faction}</span>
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
          ${(t.intentCycle||[]).map((i,o)=>`
            <div class="inspect-skill-item" style="border-left-color:#a8322d;">
              <strong>第 ${o+1} 動：</strong>${a[i]||i}
            </div>
          `).join("")}
        </div>

        <div class="inspect-footer-row">
          <span class="inspect-wave-ornament">〰 敵陣軍報 〰</span>
          <button class="btn primary" id="btn-close-inspect">關閉（或點擊空白處）</button>
        </div>
      </div>
    </div>
  `,s.addEventListener("click",i=>{i.target===s||i.target.id==="btn-close-inspect"?s.remove():i.target.id==="btn-inspect-toggle-upgrade"&&(s.remove(),ht(e,cardDef,!upgraded))}),e.appendChild(s)}function Ka(e,t,n=[]){const a=new Map(t.map(l=>[l.id,l])),r=new Map(n.map(l=>[l.id,l]));function s(l){if(!l)return!1;const p=l.closest("[data-enemy-id]");if(p){const u=r.get(p.dataset.enemyId);if(u)return Ya(e,u),!0}const d=l.closest("[data-card-id]");if(d){const u=a.get(d.dataset.cardId);if(u)return ht(e,u,d.dataset.cardUpgraded==="1"),!0}return!1}e.addEventListener("contextmenu",l=>{s(l.target)&&l.preventDefault()}),e.addEventListener("click",l=>{const p=l.target.closest("[data-inspect-btn]");if(p){l.stopPropagation(),l.preventDefault(),s(p);return}const d=l.target.closest(".codex-card[data-card-id], .pile-card-item[data-card-id]");d&&s(d)});let i=null,o=!1;e.addEventListener("touchstart",l=>{if(l.touches.length!==1)return;const p=l.target.closest("[data-card-id], [data-enemy-id]");p&&(o=!1,i=setTimeout(()=>{o=s(p)},420))},{passive:!0});const c=()=>{i&&(clearTimeout(i),i=null)};e.addEventListener("touchmove",c,{passive:!0}),e.addEventListener("touchcancel",c,{passive:!0}),e.addEventListener("touchend",l=>{c(),o&&(l.preventDefault(),o=!1)})}function Pe(e,t,n,a){if(!t||t.length===0){a();return}O.playUnlock();const r=document.createElement("div");r.className="unlock-overlay",r.innerHTML=`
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
                ${Ze(s.rarity)}
                <div class="uc-cost">${s.cost}水</div>
                ${oe(s)}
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
  `,r.querySelector(".unlock-confirm-btn").addEventListener("click",()=>{r.remove(),a()}),e.appendChild(r)}const j=document.getElementById("stage");Ca(j);Ia(j);Ka(j,Z.cards,Se.enemies);j.style.backgroundImage="linear-gradient(rgba(246, 240, 228, 0.68), rgba(235, 226, 206, 0.78)), url('./assets/bg_linbian.webp')";j.style.backgroundSize="cover";j.style.backgroundPosition="center";const Ja=le();O.setMuted(Ja.muted);O.initOnFirstGesture();let k=null;function Le(e){if(!e)return;const t=new Set(Z.starterDeck),n=[...e.deck||[],...e.reserve||[]].map(a=>a.id).filter(a=>!t.has(a));n.length>0&&Xn(n),Array.isArray(e.relics)&&e.relics.length>0&&ea(e.relics)}function ie(){k=null,O.setBgmMode("ambient");const e=We(),t=te(),n=Qn(),a=le();O.setMuted(a.muted),Ba(j,{savedSnapshot:n,profilesData:e,unlockProgress:t,relicCatalog:ce.relics,muted:a.muted,onToggleMute:()=>{const r=le(),s=!r.muted;Be({...r,muted:s}),O.setMuted(s),s||O.playWater(),ie()},onSwitchProfile:r=>{Zn(r),ie()},onCreateProfile:r=>{et(r),ie()},onExportCode:()=>Kn(),onImportCode:r=>{Jn(r),ie()},onResumeRun:()=>{O.playPaper(),n&&za(n)},onAbandonSavedRun:()=>{var r;if(((r=n==null?void 0:n.runState)==null?void 0:r.mode)==="endless"){const s=n.runState.totalLayer||n.runState.currentLayer||0;s>0&&ft(s,!1,void 0,!0);const i={...n.runState,heroHp:Math.max(1,n.runState.heroHp||n.runState.heroMaxHp)};saveEndlessState(i)}pt(),ie()},onStartRun:r=>{O.playPaper();const s=te();k=rn({seed:r,starterDeck:Z.starterDeck,collectedCards:s.collectedCards}),ue()},onStartEndless:(r,s,i={})=>{if(O.playPaper(),i.reset)Yn();else try{const c=Xt();if(c&&Array.isArray(c.map)&&c.map.length>0){k={...c,mode:"endless",heroHp:Math.max(1,c.heroHp||c.heroMaxHp||20),relics:[...new Set(s||c.relics||[])]};const l=k.currentNodeId&&k.map.flat().find(d=>d.id===k.currentNodeId);k.currentLayer===0||l&&Array.isArray(l.next)&&l.next.length>0||sn(k),saveEndlessState(k),ue();return}}catch{}const o=te();k=na({seed:r,starterDeck:Z.starterDeck,collectedCards:o.collectedCards,startingRelicIds:s}),saveEndlessState(k),ue()},onOpenCodex:()=>{const r=te();Pt(j,Z.cards,ce.relics,r,ie,"cards")},onOpenRelicCodex:()=>{const r=te();Pt(j,Z.cards,ce.relics,r,ie,"relics")},onTestUnlock:()=>{const r=Z.cards.filter(s=>s.unlock_batch==="U1");Pe(j,r,`${Ce.U1}（預覽）`,()=>{})}})}function za(e){k=e.runState,e.screen==="battle"&&e.battleContext?fn(e.battleContext):e.screen==="reward"&&e.rewardContext?pn(e.rewardContext.rewards,e.rewardContext.isElite,e.rewardContext.recovery):e.screen==="shop"&&e.shopInventory?hn(e.shopInventory):e.screen==="event"&&e.eventDef?mn(e.eventDef,e.eventLayerCol):e.screen==="rest"?yn():ue()}function ue(){O.setBgmMode("ambient"),(k==null?void 0:k.mode)==="endless"&&saveEndlessState(k),ge({screen:"map",runState:k}),Ga(j,k,ce.relics,Xa,()=>{dn(j,k,Z.cards,ue)},()=>{if((k==null?void 0:k.mode)==="endless"){const e=k.totalLayer||k.currentLayer||0;e>0&&ft(e,!1,void 0,!0),Le(k),saveEndlessState({...k,heroHp:Math.max(1,k.heroHp||k.heroMaxHp||20)})}pt(),ie()})}function st(e){O.setBgmMode("ambient");const t=k.mode==="endless",n=t&&k.totalLayer||k.currentLayer;ft(n,e==="victory",void 0,t),Le(k),t&&saveEndlessState({...k,heroHp:k.heroMaxHp||20}),pt(),Wa(j,{result:e,runState:k,cardCatalog:Z.cards,relicCatalog:ce.relics,onBackHome:ie})}function pn(e,t,n=null){O.setBgmMode("ambient"),ge({screen:"reward",runState:k,rewardContext:{rewards:e,isElite:t,recovery:n}}),Va(j,e,t,{runState:k,cardCatalog:Z.cards,recovery:n,onEditDeckSaved:()=>{Le(k),ge({screen:"reward",runState:k,rewardContext:{rewards:e,isElite:t,recovery:n}})},onComplete:({ticketsGained:a})=>{Le(k),k.tickets+=a,ue()}})}function fn(e){const{state:t,layer:n,col:a,isElite:r,isBoss:s,doubleTickets:i}=e;Ha(j,t,(c,l)=>{if(c==="defeat"){st("defeat");return}if(k.heroHp=l.hero.hp,s){const u=()=>{if(k.mode==="endless"){const h=k.endlessCycle||1,L=sn(k),m=document.createElement("div");m.className="overlay",m.innerHTML=`
              <div class="modal">
                <h2>🌊 第 ${h} 輪破關！</h2>
                <p>成功擊敗羅三刀（累計第 ${k.totalLayer} 層），回復 ${L.healed} 點生命！<br/>水勢再漲，準備邁入無盡第 ${k.endlessCycle} 輪（敵人水閘與戰力微幅強化）。</p>
                <button class="btn primary" id="btn-next-endless-cycle">繼續前進</button>
              </div>
            `,m.querySelector("#btn-next-endless-cycle").addEventListener("click",()=>{m.remove(),ue()}),j.appendChild(m)}else st("victory")},{unlockedNow:f}=tt("U3",Z.cards);f.length>0?Pe(j,f,Ce.U3,u):u();return}const p=ln(k,2),d=()=>{const u=te(),f=oa(k,r,Z.cards,ce.relics,u);i&&(f.tickets*=2),pn(f,r,p)};if(r){const{unlockedNow:u}=tt("U1",Z.cards);if(u.length>0){Pe(j,u,Ce.U1,d);return}}d()},c=>{ge({screen:"battle",runState:k,battleContext:{state:c,layer:n,col:a,isElite:r,isBoss:s,doubleTickets:i}})});const o=le();n===1&&!o.tutorialCompleted&&!t.result&&cn(j,()=>{Be({...le(),tutorialCompleted:!0})})}function it({layer:e,col:t,encounter:n,isElite:a=!1,isBoss:r=!1,doubleTickets:s=!1}){const i=k.nextBattleBonusWater||0;k.nextBattleBonusWater=0;let o=n;if(k.mode==="endless"&&(k.endlessCycle||1)>1){const l=k.endlessCycle-1;o={...n,coreHp:n.coreHp+l*3}}const{state:c}=qn({seed:k.seed+(k.totalLayer||e)*100+t|0,deckCardIds:k.deck,encounter:o,cardCatalog:Z.cards,enemyCatalog:Se.enemies,heroHp:k.heroHp,heroMaxHp:k.heroMaxHp,relics:k.relics,isEliteOrBoss:a||r,bonusStartWater:i});fn({state:c,layer:e,col:t,isElite:a,isBoss:r,doubleTickets:s})}function hn(e){ge({screen:"shop",runState:k,shopInventory:e}),Fa(j,k,e,Z.cards,()=>{Le(k),ue()})}function mn(e,t){ge({screen:"event",runState:k,eventDef:e,eventLayerCol:t});const n=te();Oa(j,k,e,{cardCatalog:Z.cards,unlockProgress:n,onDone:()=>{Le(k),ue()},onHeroDied:()=>st("defeat"),onStartBattle:({encounterId:a,doubleTickets:r})=>{const s=Se.encounters.find(i=>i.id===a);it({layer:t.layer,col:t.col,encounter:s,isElite:!1,doubleTickets:r})}})}function yn(){ge({screen:"rest",runState:k}),Pa(j,k,Z.cards,ue)}function Xa(e){const t=k.map.flat().find(n=>n.id===e);if(t){if(t.visited=!0,k.currentLayer=t.layer,k.totalLayer=(k.totalLayer||0)+1,k.currentNodeId=t.id,t.type==="battle"||t.type==="elite"){const n=t.type==="elite",a=la(t.layer,n,k,Se);it({layer:t.layer,col:t.col,encounter:a,isElite:n})}else if(t.type==="shop"){const n=te(),a=pa(k,Z.cards,ce.relics,n);hn(a)}else if(t.type==="event"){const n=ya(k,Ln.events);mn(n,{layer:t.layer,col:t.col})}else if(t.type==="rest")yn();else if(t.type==="boss"){const n=Se.encounters.find(s=>s.id==="boss_luo_sandao"),a=()=>{it({layer:t.layer,col:t.col,encounter:n,isBoss:!0})},{unlockedNow:r}=tt("U2",Z.cards);r.length>0?Pe(j,r,Ce.U2,a):a()}}}ie();
