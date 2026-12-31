(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();const In=["canal_apprentice","canal_apprentice","canal_apprentice","canal_apprentice","purifier_acolyte","purifier_acolyte","divert_chant","divert_chant","clear_spring","water_curtain"],An=["pirate_lackey","pirate_lackey","pirate_lackey","pirate_lackey","water_interceptor","water_interceptor","snatch_water_chant","snatch_water_chant","cut_cable_blade","murky_wave"],Sn=JSON.parse('[{"id":"canal_apprentice","name":"守渠學徒","faction":"purifier","rarity":"starter","cost":1,"type":"unit","atk":2,"hp":2,"keywords":["順流"],"effects":[{"trigger":"flowing","type":"buff_atk","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":3},"art":"assets/cards/canal_apprentice.webp","text":"順流：攻擊 +1"},{"id":"purifier_acolyte","name":"淨水侍從","faction":"purifier","rarity":"starter","cost":2,"type":"unit","atk":2,"hp":3,"keywords":["戰吼","淨化"],"effects":[{"trigger":"battlecry","type":"cleanse","target":"self_lane"}],"unlock_batch":null,"upgrade":{"atk":3,"hp":4},"art":"assets/cards/purifier_acolyte.webp","text":"戰吼：淨化所在水道"},{"id":"divert_chant","name":"引水訣","faction":"purifier","rarity":"starter","cost":1,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"water_level","target":"selected_lane","value":1},{"trigger":"cast","type":"draw","target":"self","value":1}],"unlock_batch":null,"upgrade":{"cost":0},"art":"assets/cards/divert_chant.webp","text":"指定水道水位 +1，抽 1 張牌"},{"id":"clear_spring","name":"清泉術","faction":"purifier","rarity":"starter","cost":2,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"heal","target":"hero_or_friendly_unit","value":3}],"unlock_batch":null,"upgrade":{"cost":1,"value":4},"art":"assets/cards/clear_spring.webp","text":"回復英雄 3 點生命，或一個我方單位 3 點"},{"id":"water_curtain","name":"水幕","faction":"purifier","rarity":"starter","cost":1,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"buff_hp","target":"selected_lane_friendly_units","value":2}],"unlock_batch":null,"upgrade":{"value":3},"art":"assets/cards/water_curtain.webp","text":"指定水道我方單位生命 +2（本場戰鬥）"},{"id":"canal_child","name":"引渠童","faction":"purifier","rarity":"common","cost":1,"type":"unit","atk":1,"hp":2,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"water_level","target":"self_lane","value":1}],"unlock_batch":null,"upgrade":{"atk":2,"hp":3},"art":"assets/cards/canal_child.webp","text":"戰吼：所在水道水位 +1"},{"id":"levee_mason","name":"築堤匠","faction":"purifier","rarity":"common","cost":2,"type":"unit","atk":1,"hp":4,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"water_level","target":"self_lane","value":1},{"trigger":"aura","type":"prevent_decay","target":"self_lane"}],"unlock_batch":null,"upgrade":{"atk":2,"hp":5},"art":"assets/cards/levee_mason.webp","text":"戰吼：所在水道水位 +1；所在水道水位不衰減"},{"id":"reservoir_turtle","name":"蓄水龜","faction":"purifier","rarity":"common","cost":2,"type":"unit","atk":0,"hp":5,"keywords":["蓄水"],"effects":[{"trigger":"deathrattle","type":"gain_water","value":2}],"unlock_batch":null,"upgrade":{"atk":1,"hp":6},"art":"assets/cards/reservoir_turtle.webp","text":"蓄水：死亡時獲得 2 點水量"},{"id":"curtain_guard","name":"水幕衛士","faction":"purifier","rarity":"common","cost":2,"type":"unit","atk":2,"hp":4,"keywords":["順流"],"effects":[{"trigger":"flowing","type":"damage_reduction","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":5},"art":"assets/cards/curtain_guard.webp","text":"順流：受到的傷害 -1"},{"id":"counterflow_angler","name":"逆流漁翁","faction":"purifier","rarity":"common","cost":2,"type":"unit","atk":2,"hp":3,"keywords":["戰吼","逆流"],"effects":[{"trigger":"battlecry","type":"draw_if_dry","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":4},"art":"assets/cards/counterflow_angler.webp","text":"戰吼：若所在水道乾涸，抽 1 張牌"},{"id":"flowing_swordsman","name":"順流劍客","faction":"purifier","rarity":"common","cost":3,"type":"unit","atk":3,"hp":3,"keywords":["順流"],"effects":[{"trigger":"flowing","type":"grant_haste"}],"unlock_batch":null,"upgrade":{"atk":4,"hp":4},"art":"assets/cards/flowing_swordsman.webp","text":"順流：速攻"},{"id":"purifying_rain","name":"淨化之雨","faction":"purifier","rarity":"common","cost":2,"type":"spell","atk":null,"hp":null,"keywords":["淨化"],"effects":[{"trigger":"cast","type":"cleanse_all"},{"trigger":"cast","type":"heal_all_friendly_units","value":1}],"unlock_batch":null,"upgrade":{"cost":1,"value":2},"art":"assets/cards/purifying_rain.webp","text":"淨化所有水道，我方單位各回復 1"},{"id":"torrent_impact","name":"激流衝擊","faction":"purifier","rarity":"common","cost":2,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"damage_by_water_level","target":"enemy_unit","base":2}],"unlock_batch":null,"upgrade":{"base":3},"art":"assets/cards/torrent_impact.webp","text":"對一個敵方單位造成「其所在水道水位 +2」點傷害"},{"id":"heart_of_drought","name":"乾涸之心","faction":"purifier","rarity":"rare","cost":1,"type":"spell","atk":null,"hp":null,"keywords":["逆流"],"effects":[{"trigger":"cast","type":"set_water_level","target":"selected_lane","value":0},{"trigger":"cast","type":"draw","target":"self","value":2}],"unlock_batch":null,"upgrade":{"cost":0},"art":"assets/cards/heart_of_drought.webp","text":"指定水道水位降為 0，抽 2 張牌"},{"id":"waterwheel","name":"水車","faction":"purifier","rarity":"rare","cost":2,"type":"building","atk":0,"hp":4,"keywords":["建築卡"],"effects":[{"trigger":"turn_start","type":"water_level","target":"self_lane","value":1}],"unlock_batch":null,"upgrade":{"hp":6},"art":"assets/cards/waterwheel.webp","text":"建築：每回合開始，所在水道水位 +1"},{"id":"counterflow_boat","name":"逆流孤舟","faction":"purifier","rarity":"rare","cost":3,"type":"unit","atk":4,"hp":3,"keywords":["逆流"],"effects":[{"trigger":"dry","type":"buff_atk","value":2}],"unlock_batch":null,"upgrade":{"atk":5,"hp":4},"art":"assets/cards/counterflow_boat.webp","text":"逆流：攻擊 +2"},{"id":"flood_priest","name":"洪流祭司","faction":"purifier","rarity":"rare","cost":4,"type":"unit","atk":3,"hp":5,"keywords":[],"effects":[{"trigger":"on_flood_reached","type":"damage_lane_front","value":3}],"unlock_batch":null,"upgrade":{"atk":4,"hp":6},"art":"assets/cards/flood_priest.webp","text":"所在水道水位變為 3 時，對敵方前排造成 3 點傷害"},{"id":"divert_decree","name":"分水令","faction":"purifier","rarity":"rare","cost":0,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"free_divert","value":2}],"unlock_batch":"U1","upgrade":{"value":3},"art":"assets/cards/divert_decree.webp","text":"本回合分水不花水量（限 2 次）"},{"id":"nourish_earth","name":"潤澤大地","faction":"purifier","rarity":"rare","cost":3,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"water_level_two_lanes","value":1},{"trigger":"cast","type":"draw","target":"self","value":1}],"unlock_batch":"U1","upgrade":{"cost":2},"art":"assets/cards/nourish_earth.webp","text":"指定兩條水道水位各 +1，抽 1 張牌"},{"id":"master_purifier","name":"清渠大師","faction":"purifier","rarity":"epic","cost":4,"type":"unit","atk":3,"hp":6,"keywords":["淨化"],"effects":[{"trigger":"on_cleanse","type":"draw_and_water","draw":1,"water":1}],"unlock_batch":"U2","upgrade":{"atk":4,"hp":7},"art":"assets/cards/master_purifier.webp","text":"你淨化一條水道時，抽 1 張牌並獲得 1 點水量"},{"id":"levee_colossus","name":"堤防巨像","faction":"purifier","rarity":"rare","cost":4,"type":"unit","atk":2,"hp":8,"keywords":["順流"],"effects":[{"trigger":"aura","type":"prevent_decay","target":"self_lane"},{"trigger":"flowing","type":"buff_atk","value":2}],"unlock_batch":"U2","upgrade":{"atk":3,"hp":9},"art":"assets/cards/levee_colossus.webp","text":"所在水道水位不衰減；順流：攻擊 +2"},{"id":"all_canals_one","name":"萬渠歸一","faction":"purifier","rarity":"epic","cost":5,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"water_level_all","value":1},{"trigger":"cast","type":"temp_atk_all_friendly","value":1}],"unlock_batch":"U3","upgrade":{"cost":4},"art":"assets/cards/all_canals_one.webp","text":"三條水道水位各 +1，我方單位本回合攻擊 +1"},{"id":"old_master_shen_yuan","name":"老渠主・沈淵","faction":"purifier","rarity":"epic","cost":5,"type":"unit","atk":4,"hp":7,"keywords":["戰吼","淨化","順流"],"effects":[{"trigger":"battlecry","type":"cleanse_all"},{"trigger":"flowing","type":"immune_pollution"}],"unlock_batch":"U3","upgrade":{"atk":5,"hp":8},"art":"assets/cards/old_master_shen_yuan.webp","text":"戰吼：淨化所有水道；順流：免疫污染"},{"id":"water_carrier","name":"挑水夫","faction":"neutral","rarity":"common","cost":1,"type":"unit","atk":1,"hp":3,"keywords":["蓄水"],"effects":[{"trigger":"deathrattle","type":"gain_water","value":1}],"unlock_batch":null,"upgrade":{"atk":2,"hp":4},"art":"assets/cards/water_carrier.webp","text":"蓄水：死亡時獲得 1 點水量"},{"id":"blacksmith_apprentice","name":"鐵匠學徒","faction":"neutral","rarity":"common","cost":2,"type":"unit","atk":3,"hp":2,"keywords":[],"effects":[],"unlock_batch":null,"upgrade":{"atk":4,"hp":3},"art":"assets/cards/blacksmith_apprentice.webp","text":"無"},{"id":"traveling_doctor","name":"行腳醫","faction":"neutral","rarity":"common","cost":2,"type":"unit","atk":1,"hp":3,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"heal_hero","value":3}],"unlock_batch":null,"upgrade":{"atk":2,"hp":4},"art":"assets/cards/traveling_doctor.webp","text":"戰吼：英雄回復 3 點生命"},{"id":"night_watchman","name":"守夜人","faction":"neutral","rarity":"common","cost":2,"type":"unit","atk":2,"hp":4,"keywords":["遠程"],"effects":[],"unlock_batch":null,"upgrade":{"atk":3,"hp":5},"art":"assets/cards/night_watchman.webp","text":"遠程"},{"id":"fisherman","name":"漁夫","faction":"neutral","rarity":"common","cost":3,"type":"unit","atk":3,"hp":4,"keywords":["順流"],"effects":[{"trigger":"turn_start_flowing","type":"draw","value":1}],"unlock_batch":null,"upgrade":{"atk":4,"hp":5},"art":"assets/cards/fisherman.webp","text":"順流：每回合開始抽 1 張牌"},{"id":"escort_guard","name":"鏢師","faction":"neutral","rarity":"common","cost":4,"type":"unit","atk":4,"hp":5,"keywords":["速攻"],"effects":[],"unlock_batch":null,"upgrade":{"atk":5,"hp":6},"art":"assets/cards/escort_guard.webp","text":"速攻"},{"id":"mechanism_artisan","name":"機關匠","faction":"neutral","rarity":"rare","cost":3,"type":"unit","atk":2,"hp":4,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"water_level","target":"selected_lane","value":1},{"trigger":"battlecry","type":"draw","target":"self","value":1}],"unlock_batch":"U1","upgrade":{"atk":3,"hp":5},"art":"assets/cards/mechanism_artisan.webp","text":"戰吼：指定水道水位 +1，抽 1 張牌"},{"id":"tavern_keeper","name":"酒館老闆","faction":"neutral","rarity":"rare","cost":3,"type":"unit","atk":2,"hp":5,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"draw","target":"self","value":2},{"trigger":"battlecry","type":"discard_select","value":1}],"unlock_batch":"U1","upgrade":{"atk":3,"hp":6},"art":"assets/cards/tavern_keeper.webp","text":"戰吼：抽 2 張牌，棄 1 張牌"},{"id":"storyteller","name":"說書人","faction":"neutral","rarity":"rare","cost":2,"type":"unit","atk":1,"hp":4,"keywords":[],"effects":[{"trigger":"turn_start","type":"water_level_random","value":1}],"unlock_batch":"U2","upgrade":{"atk":2,"hp":5},"art":"assets/cards/storyteller.webp","text":"每回合開始：隨機一條水道水位 +1"},{"id":"old_apothecary","name":"老藥師","faction":"neutral","rarity":"rare","cost":3,"type":"unit","atk":2,"hp":4,"keywords":["戰吼","淨化"],"effects":[{"trigger":"battlecry","type":"cleanse","target":"self_lane"},{"trigger":"battlecry","type":"heal_hero","value":2}],"unlock_batch":"U2","upgrade":{"atk":3,"hp":5},"art":"assets/cards/old_apothecary.webp","text":"戰吼：淨化一條水道，英雄回復 2 點生命"},{"id":"linbian_militia","name":"臨汴義勇","faction":"neutral","rarity":"epic","cost":5,"type":"unit","atk":5,"hp":6,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"all_wet_buff_and_haste","atk":2}],"unlock_batch":"U3","upgrade":{"atk":6,"hp":7},"art":"assets/cards/linbian_militia.webp","text":"戰吼：若三條水道都有水，攻擊 +2 並速攻"},{"id":"pump_guardian","name":"泵站守護者","faction":"neutral","rarity":"epic","cost":5,"type":"unit","atk":4,"hp":8,"keywords":[],"effects":[{"trigger":"turn_start","type":"water_level_random","value":1}],"unlock_batch":"U3","upgrade":{"atk":5,"hp":9},"art":"assets/cards/pump_guardian.webp","text":"每回合開始：隨機一條水道水位 +1"},{"id":"pirate_lackey","name":"水賊嘍囉","faction":"pirate","rarity":"starter","cost":1,"type":"unit","atk":2,"hp":1,"keywords":["速攻"],"effects":[],"unlock_batch":null,"upgrade":{"atk":3,"hp":2},"art":"assets/cards/pirate-shuizeilouluo.webp","text":"速攻"},{"id":"water_interceptor","name":"截流手","faction":"pirate","rarity":"starter","cost":2,"type":"unit","atk":2,"hp":3,"keywords":["戰吼","截流"],"effects":[{"trigger":"battlecry","type":"drain_and_gain_water","target":"self_lane","value":-1,"gain":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":4},"art":"assets/cards/pirate-jieliushou.webp","text":"戰吼：所在水道水位 -1；若因此降低水位，獲得 1 點水量"},{"id":"snatch_water_chant","name":"搶水訣","faction":"pirate","rarity":"starter","cost":1,"type":"spell","atk":null,"hp":null,"keywords":["截流"],"effects":[{"trigger":"cast","type":"water_level","target":"selected_lane","value":-1},{"trigger":"cast","type":"draw","value":1}],"unlock_batch":null,"upgrade":{"cost":0},"art":"assets/cards/pirate-qiangshuijue.webp","text":"指定水道水位 -1，抽 1 張牌"},{"id":"cut_cable_blade","name":"砍纜刀","faction":"pirate","rarity":"starter","cost":2,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"damage_enemy_unit","target":"enemy_unit","value":3}],"unlock_batch":null,"upgrade":{"value":4},"art":"assets/cards/pirate-kanlandao.webp","text":"對一個敵方單位造成 3 點傷害"},{"id":"murky_wave","name":"濁浪","faction":"pirate","rarity":"starter","cost":1,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"temp_atk_lane_friendly","target":"selected_lane","value":1}],"unlock_batch":null,"upgrade":{"value":2},"art":"assets/cards/pirate-zhuolang.webp","text":"指定水道我方單位本回合攻擊 +1"},{"id":"boarder","name":"跳幫手","faction":"pirate","rarity":"common","cost":1,"type":"unit","atk":2,"hp":2,"keywords":["逆流"],"effects":[{"trigger":"dry","type":"buff_atk","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":3},"art":"assets/cards/pirate-tiaobangshou.webp","text":"逆流：攻擊 +1"},{"id":"oarsman","name":"搖櫓手","faction":"pirate","rarity":"common","cost":1,"type":"unit","atk":1,"hp":2,"keywords":["戰吼","截流","隨機"],"effects":[{"trigger":"battlecry","type":"water_level_random","value":-1}],"unlock_batch":null,"upgrade":{"atk":2,"hp":3},"art":"assets/cards/pirate-yaolushou.webp","text":"戰吼：隨機一條水道水位 -1"},{"id":"powder_keg","name":"火藥桶","faction":"pirate","rarity":"common","cost":2,"type":"unit","atk":0,"hp":3,"keywords":[],"effects":[{"trigger":"deathrattle","type":"damage_front_enemy","value":2}],"unlock_batch":null,"upgrade":{"value":3},"art":"assets/cards/pirate-huoyaotong.webp","text":"死亡時：對所在水道敵方前排造成 2 點傷害"},{"id":"blade_bannerman","name":"刀旗手","faction":"pirate","rarity":"common","cost":2,"type":"unit","atk":2,"hp":3,"keywords":[],"effects":[{"trigger":"aura","type":"buff_other_haste_atk","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":4},"art":"assets/cards/pirate-daoqishou.webp","text":"你其他速攻單位攻擊 +1"},{"id":"water_ghost","name":"水鬼","faction":"pirate","rarity":"common","cost":2,"type":"unit","atk":3,"hp":2,"keywords":["逆流"],"effects":[{"trigger":"dry","type":"grant_haste"}],"unlock_batch":null,"upgrade":{"atk":4,"hp":3},"art":"assets/cards/pirate-shuigui.webp","text":"逆流：速攻"},{"id":"turbid_flow_art","name":"濁流術","faction":"pirate","rarity":"common","cost":2,"type":"spell","atk":null,"hp":null,"keywords":["截流"],"effects":[{"trigger":"cast","type":"water_level","target":"selected_lane","value":-1},{"trigger":"cast","type":"damage_lane_enemies","target":"selected_lane","value":1}],"unlock_batch":null,"upgrade":{"cost":1},"art":"assets/cards/pirate-zhuoliushu.webp","text":"指定水道水位 -1，該水道敵方單位各受 1 點傷害"},{"id":"grappling_rope","name":"劫船索","faction":"pirate","rarity":"common","cost":2,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"move_enemy_adjacent","target":"enemy_unit"}],"unlock_batch":null,"upgrade":{"cost":1},"art":"assets/cards/pirate-jiechuansuo.webp","text":"將一個敵方單位移到相鄰水道（上下游位置不變）"},{"id":"sunken_wreck","name":"沉船殘骸","faction":"pirate","rarity":"common","cost":2,"type":"building","atk":0,"hp":4,"keywords":["建築卡","截流"],"effects":[{"trigger":"turn_start","type":"drain_and_gain_water","target":"self_lane","value":-1,"gain":1}],"unlock_batch":null,"upgrade":{"hp":6},"art":"assets/cards/pirate-chenchuancanhai.webp","text":"每回合開始：所在水道水位 -1；若因此降低水位，獲得 1 點水量"},{"id":"intercept_first_mate","name":"截流大副","faction":"pirate","rarity":"rare","cost":3,"type":"unit","atk":3,"hp":4,"keywords":["戰吼","截流"],"effects":[{"trigger":"battlecry","type":"drain_to_zero_gain_water","target":"self_lane"}],"unlock_batch":null,"upgrade":{"atk":4,"hp":5},"art":"assets/cards/pirate-jieliudafu.webp","text":"戰吼：指定水道水位降為 0，每降低 1 點獲得 1 點水量"},{"id":"twin_blade_assassin","name":"雙刀客","faction":"pirate","rarity":"rare","cost":3,"type":"unit","atk":4,"hp":3,"keywords":["速攻"],"effects":[{"trigger":"on_kill","type":"refresh_attack"}],"unlock_batch":null,"upgrade":{"atk":5,"hp":4},"art":"assets/cards/pirate-shuangdaoke.webp","text":"速攻；攻擊擊殺單位時，可再攻擊一次"},{"id":"raging_turbid_waves","name":"濁浪滔天","faction":"pirate","rarity":"rare","cost":3,"type":"spell","atk":null,"hp":null,"keywords":["截流"],"effects":[{"trigger":"cast","type":"water_level_all","value":-1},{"trigger":"cast","type":"damage_all_enemies","value":1}],"unlock_batch":null,"upgrade":{"cost":2},"art":"assets/cards/pirate-zhuolangtaotian.webp","text":"所有水道水位 -1，敵方單位各受 1 點傷害"},{"id":"snatch_water_decree","name":"搶水令","faction":"pirate","rarity":"rare","cost":0,"type":"spell","atk":null,"hp":null,"keywords":["截流"],"effects":[{"trigger":"cast","type":"free_intercept","value":1},{"trigger":"cast","type":"draw","value":1}],"unlock_batch":"U1","upgrade":{"value":2},"art":"assets/cards/pirate-qiangshuiling.webp","text":"本回合第一次截流（水位 -1）免費，抽 1 張牌"},{"id":"night_raid_ship","name":"夜襲船","faction":"pirate","rarity":"rare","cost":3,"type":"unit","atk":3,"hp":3,"keywords":["戰吼","隨機"],"effects":[{"trigger":"battlecry","type":"damage_core","value":2}],"unlock_batch":"U1","upgrade":{"atk":4,"hp":4},"art":"assets/cards/pirate-yexichuan.webp","text":"戰吼：隨機一條水道，對敵方核心造成 2 點傷害"},{"id":"cable_breaker","name":"斷纜師","faction":"pirate","rarity":"rare","cost":4,"type":"unit","atk":3,"hp":5,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"destroy_enemy_building","target":"self_lane"}],"unlock_batch":"U2","upgrade":{"atk":4,"hp":6},"art":"assets/cards/pirate-duanlanshi.webp","text":"戰吼：摧毀一個敵方建築"},{"id":"ride_the_crest","name":"借洪峰","faction":"pirate","rarity":"rare","cost":4,"type":"unit","atk":4,"hp":4,"keywords":[],"effects":[{"trigger":"flooding","type":"buff_atk","value":3},{"trigger":"flooding","type":"grant_haste"}],"unlock_batch":"U2","upgrade":{"atk":5,"hp":5},"art":"assets/cards/pirate-jiehongfeng.webp","text":"所在水道洪流（水位 3）時，攻擊 +3 並速攻"},{"id":"breach_dike","name":"決堤","faction":"pirate","rarity":"epic","cost":4,"type":"spell","atk":null,"hp":null,"keywords":["截流"],"effects":[{"trigger":"cast","type":"drain_to_zero_damage_lane","target":"selected_lane","base":2}],"unlock_batch":"U2","upgrade":{"base":3},"art":"assets/cards/pirate-juedi.webp","text":"指定水道水位降為 0，對該水道敵方單位造成「降低水位 +2」點傷害"},{"id":"sever_river_decree","name":"截江令","faction":"pirate","rarity":"epic","cost":5,"type":"spell","atk":null,"hp":null,"keywords":["截流"],"effects":[{"trigger":"cast","type":"water_level_all","value":-1},{"trigger":"cast","type":"temp_atk_all_friendly","value":1}],"unlock_batch":"U3","upgrade":{"cost":4},"art":"assets/cards/pirate-jiejiangling.webp","text":"三條水道水位各 -1，我方單位本回合攻擊 +1"},{"id":"old_pirate_guijianchou","name":"老水賊・鬼見愁","faction":"pirate","rarity":"epic","cost":5,"type":"unit","atk":5,"hp":6,"keywords":["戰吼","截流"],"effects":[{"trigger":"battlecry","type":"all_lanes_drain_draw_on_dry","value":1}],"unlock_batch":"U3","upgrade":{"atk":6,"hp":7},"art":"assets/cards/pirate-guijianchou.webp","text":"戰吼：所有水道水位 -1，每有一條因此乾涸，抽 1 張牌"}]'),j={starterDeck:In,pirateStarterDeck:An,cards:Sn},Mn=[{id:"water_thief",name:"偷水賊",faction:"pirate",hp:5,atk:2,keywords:[],intentCycle:["attack","steal_water"],text:"攻擊→截水（水位最高的水道 -1）"},{id:"canal_rusher",name:"衝渠快手",faction:"pirate",hp:5,atk:3,keywords:["速攻"],intentCycle:["attack"],text:"速攻進場，專打同一水道"},{id:"pollution_thrower",name:"污染投手",faction:"pirate",hp:5,atk:1,keywords:[],intentCycle:["pollute","attack"],text:"污染一條水道→攻擊"},{id:"merchant_mercenary",name:"商會傭兵",faction:"merchant",hp:8,atk:3,keywords:[],intentCycle:["attack"],text:"守前排攻擊"},{id:"hoarder_carter",name:"囤水車夫",faction:"merchant",hp:6,atk:1,keywords:[],intentCycle:["attack","attack","summon_mercenary"],text:"每 3 回合召喚 1 名商會傭兵（場上上限 2）"},{id:"leech_swarm",name:"水蛭群",faction:"pollution",hp:6,atk:2,keywords:[],intentCycle:["attack_and_heal_core"],text:"攻擊並回復核心 2 點"},{id:"drought_walker",name:"乾涸行者",faction:"neutral",hp:8,atk:2,keywords:["逆流"],intentCycle:["attack"],text:"所在水道水位 0 時攻擊 +2"},{id:"iron_gate_guard",name:"鐵閘守衛",faction:"merchant",hp:14,atk:1,keywords:[],intentCycle:["guard"],text:"不攻擊，所在水道敵方單位受傷 -1"},{id:"abacus_liu",name:"算盤劉",faction:"merchant",hp:16,atk:2,keywords:[],intentCycle:["attack","summon_mercenary","raise_price"],text:"菁英：每 3 回合漲價（下回合卡費 +1）並召喚傭兵"},{id:"wave_turner",name:"浪裡翻",faction:"pirate",hp:14,atk:3,keywords:["速攻"],intentCycle:["steal_water","switch_lane_attack","steal_water","summon_rusher"],text:"菁英：速攻換水道突襲，截水頻率翻倍"},{id:"luo_sandao",name:"截江客・羅三刀",faction:"pirate",hp:36,atk:2,keywords:[],intentCycle:["three_blade_split","sever_river","summon_lackeys","breach_charge"],text:"Boss：三刀分流／截江／召嘍囉／決堤衝鋒；核心 ≤ 12 血狂暴"}],Cn=[{id:"tutorial_thieves",name:"教學遭遇：偷水賊",tier:"tutorial",floors:[1],coreHp:12,units:[{enemyId:"water_thief",lane:"north",slot:"downstream"},{enemyId:"water_thief",lane:"south",slot:"downstream"}]},{id:"pirate_raiders",name:"海盜斥候",tier:"early",floors:[2,3],coreHp:14,units:[{enemyId:"water_thief",lane:"north",slot:"downstream"},{enemyId:"canal_rusher",lane:"mid",slot:"downstream"}]},{id:"pirate_ambush",name:"雙路截流",tier:"early",floors:[2,3],coreHp:15,units:[{enemyId:"canal_rusher",lane:"north",slot:"downstream"},{enemyId:"water_thief",lane:"south",slot:"downstream"}]},{id:"toxic_pirates",name:"濁流盜夥",tier:"mid",floors:[4,5,6],coreHp:16,units:[{enemyId:"pollution_thrower",lane:"mid",slot:"upstream"},{enemyId:"leech_swarm",lane:"mid",slot:"downstream"},{enemyId:"water_thief",lane:"north",slot:"downstream"}]},{id:"merchant_convoy",name:"商會護衛隊",tier:"mid",floors:[4,5,6],coreHp:16,units:[{enemyId:"merchant_mercenary",lane:"mid",slot:"downstream"},{enemyId:"hoarder_carter",lane:"mid",slot:"upstream"},{enemyId:"pollution_thrower",lane:"south",slot:"downstream"}]},{id:"iron_blockade",name:"鐵閘封鎖線",tier:"late",floors:[7,8],coreHp:21,units:[{enemyId:"iron_gate_guard",lane:"mid",slot:"downstream"},{enemyId:"hoarder_carter",lane:"mid",slot:"upstream"},{enemyId:"drought_walker",lane:"north",slot:"downstream"}]},{id:"mixed_assault",name:"三渠混戰",tier:"late",floors:[7,8],coreHp:22,units:[{enemyId:"drought_walker",lane:"north",slot:"downstream"},{enemyId:"merchant_mercenary",lane:"mid",slot:"downstream"},{enemyId:"pollution_thrower",lane:"south",slot:"upstream"},{enemyId:"leech_swarm",lane:"south",slot:"downstream"}]},{id:"elite_abacus_liu",name:"菁英：商會帳房・算盤劉",tier:"elite",floors:[4,5,6,7,8],coreHp:24,units:[{enemyId:"abacus_liu",lane:"mid",slot:"upstream"},{enemyId:"merchant_mercenary",lane:"mid",slot:"downstream"}]},{id:"elite_wave_turner",name:"菁英：海盜二當家・浪裡翻",tier:"elite",floors:[4,5,6,7,8],coreHp:22,units:[{enemyId:"wave_turner",lane:"north",slot:"downstream"},{enemyId:"water_thief",lane:"south",slot:"downstream"}]},{id:"boss_luo_sandao",name:"Boss：截江客・羅三刀",tier:"boss",floors:[10],coreHp:36,units:[{enemyId:"luo_sandao",lane:"mid",slot:"upstream"}]}],Ce={enemies:Mn,encounters:Cn},Rn=[{id:"dry_well",title:"乾井",description:"路旁一口枯井井壁龜裂，井底似乎閃著微光。",options:[{id:"repair_well",label:"花 20 水票修井 → 獲得遺物「淨水珠」",costTickets:20},{id:"explore_well",label:"下井探查 → 50% 獲得隨機稀有卡，50% 損失 4 點生命",costTickets:0},{id:"leave_well",label:"繞道離開（無事發生）",costTickets:0}]},{id:"merchant_cart",title:"商會水車",description:"一輛滿載清水的商會水車停在渠邊，護衛正清點帳冊。",options:[{id:"buy_water",label:"買水：花 30 水票 → 下一場戰鬥起始水量 +2",costTickets:30},{id:"rob_water",label:"搶水：與商會護衛隊交戰 → 勝利獲得雙倍水票",costTickets:0}]},{id:"drifting_crate",title:"漂流木箱",description:"一個封緊的木箱順著渠水漂來，箱角刻著臨汴商號的印記。",options:[{id:"open_crate",label:"打開木箱 → 50% 獲得隨機 1 張卡，50% 獲得 25 水票",costTickets:0},{id:"release_crate",label:"放走木箱 → 回復 4 點生命",costTickets:0}]},{id:"old_keeper",title:"老守渠人",description:"白髮蒼蒼的老守渠人坐在閘門邊，正擦拭一把生鏽的鐵鏟。",options:[{id:"listen_story",label:"聽他講古 → 升級牌組中隨機 1 張未升級卡",costTickets:0},{id:"invite_companion",label:"請他同行 → 牌組加入「老渠主・沈淵」，生命上限 -3",costTickets:0}]}],Dn={events:Rn},Nn=[{id:"reservoir",name:"蓄水池",text:"回合結束未用完的水量保留 1 點到下回合"},{id:"divert_compass",name:"分水羅盤",text:"每場戰鬥第一次分水免費"},{id:"purify_pearl",name:"淨水珠",text:"每場戰鬥開始，隨機一條水道水位 +1"},{id:"levee_map",name:"堤防圖",text:"修渠（休息點）額外回復 3 點生命"},{id:"intercept_hook",name:"截流鉤",text:"敵人截水時，你抽 1 張牌"},{id:"ticket_pouch",name:"水票袋",text:"戰鬥獎勵水票 +25%"},{id:"lotus_lamp",name:"蓮花盞",text:"英雄技能費用 -1（最低 1）"},{id:"ration_bag",name:"乾糧袋",text:"每場戰鬥第一回合多抽 1 張牌"},{id:"iron_gate_key",name:"鐵閘鑰匙",text:"菁英與 Boss 戰開始時，中渠水位為 2"},{id:"water_gauge",name:"水位尺",text:"洪流傷害 +1"},{id:"water_charm",name:"避水符",text:"每場戰鬥英雄第一次受到的傷害 -3"},{id:"merchant_iou",name:"商會欠條",text:"商店所有價格 -20%"}],pe={relics:Nn};function we(e){let t=e+1831565813|0,n=Math.imul(t^t>>>15,t|1);return n^=n+Math.imul(n^n>>>7,n|61),{value:((n^n>>>14)>>>0)/4294967296,nextState:t}}function tn(e){const{value:t,nextState:n}=we(e.rngState);return e.rngState=n,t}function $e(e,t){const n=Math.floor(tn(e)*t.length);return t[n]}function ut(e,t){const n=[...t];for(let r=n.length-1;r>0;r--){const a=Math.floor(tn(e)*(r+1));[n[r],n[a]]=[n[a],n[r]]}return n}const C=["north","mid","south"],F={north:"北渠",mid:"中渠",south:"南渠"},We=3,Hn=10,nn=5,jt=2;function fe(e,t){return(e.relics||[]).includes(t)}function pt(e){var t;return((t=e.hero)==null?void 0:t.faction)==="pirate"&&(e.freeInterceptLeft||0)>0?0:fe(e,"lotus_lamp")?Math.max(1,jt-1):jt}function an(e){return Math.min(6,2+Math.max(1,e))}function qn(e){return e<=0?"乾涸":e===1?"涓流":e===2?"暢流":"洪流"}function Un(e){for(const t of["downstream","upstream"]){const n=e.playerSlots[t];if(n&&(n.effects||[]).some(r=>r.trigger==="aura"&&r.type==="prevent_decay"))return!0}return!1}function ft(e){if(e.waterLevel<2)return!1;for(const t of["downstream","upstream"]){const n=e.playerSlots[t];if(n&&(n.effects||[]).some(r=>r.trigger==="flowing"&&r.type==="immune_pollution"))return!0}return!1}function On(e,t){return e.hp=Math.max(0,e.hp-t),e.hp<=0}function ne(e,t,n,r,a,s,i="combat"){const o=e.lanes[n],c=t==="player"?o.playerSlots:o.enemySlots,l=c[r];if(!l)return!1;let u=a;if(t==="player"){if(!o.polluted&&o.waterLevel>=2)for(const f of l.effects||[])f.trigger==="flowing"&&f.type==="damage_reduction"&&(u=Math.max(0,u-f.value))}else for(const f of["downstream","upstream"]){const m=o.enemySlots[f];if(m&&m.enemyId==="iron_gate_guard"){u=Math.max(0,u-1);break}}const d=On(l,u);if(s.push({type:"UNIT_DAMAGED",side:t,lane:n,slot:r,unitId:l.instanceId,amount:u,remainingHp:l.hp,source:i}),d&&(c[r]=null,s.push({type:"UNIT_DIED",side:t,lane:n,slot:r,unitId:l.instanceId,name:l.name}),t==="player")){for(const f of l.effects||[])if(f.trigger==="deathrattle"&&f.type==="gain_water")e.water+=f.value,s.push({type:"WATER_GAINED",amount:f.value,source:"reservoir_keyword"});else if(f.trigger==="deathrattle"&&f.type==="damage_front_enemy"){const m=o.enemySlots.downstream?"downstream":o.enemySlots.upstream?"upstream":null;m&&ne(e,"enemy",n,m,f.value,s,"deathrattle")}}return d}function He(e,t,n,r="combat"){if(e.enemyCore.hp=Math.max(0,e.enemyCore.hp-t),n.push({type:"CORE_DAMAGED",amount:t,remainingHp:e.enemyCore.hp,source:r}),e.enemyCore.hp<=0)e.result="victory",n.push({type:"BATTLE_ENDED",result:"victory"});else if(e.enemyCore.hp<=12)for(const a of C)for(const s of["downstream","upstream"]){const i=e.lanes[a].enemySlots[s];i&&i.enemyId==="luo_sandao"&&i.intent&&(i.intent.type==="three_blade_split"&&i.intent.unitDmg<3?(i.intent.unitDmg=3,i.intent.heroDmg=2,i.intent.label="三刀分流 3/2 (狂暴)"):i.intent.type==="breach_charge"&&!i.intent.bonus&&(i.intent.bonus=1))}}function Oe(e,t,n,r="combat"){let a=t;fe(e,"water_charm")&&!e.usedWaterCharmThisBattle&&a>0&&(a=Math.max(0,a-3),e.usedWaterCharmThisBattle=!0,n.push({type:"RELIC_TRIGGERED",relicId:"water_charm"})),e.hero.hp=Math.max(0,e.hero.hp-a),n.push({type:"HERO_DAMAGED",amount:a,remainingHp:e.hero.hp,source:r}),e.hero.hp<=0&&(e.result="defeat",n.push({type:"BATTLE_ENDED",result:"defeat"}))}function ee(e,t,n,r){const a=e.lanes[t],s=a.waterLevel,i=Math.max(0,Math.min(We,s+n));if(a.waterLevel=i,i!==s&&(r.push({type:"WATER_LEVEL_CHANGED",lane:t,from:s,to:i}),s<3&&i===3))for(const o of["downstream","upstream"]){const c=a.playerSlots[o];if(c){for(const l of c.effects||[])if(l.trigger==="on_flood_reached"&&l.type==="damage_lane_front"){const u=a.enemySlots.downstream?"downstream":a.enemySlots.upstream?"upstream":null;u&&ne(e,"enemy",t,u,l.value,r,"flood_priest")}}}return i-s}function Be(e,t,n,r){const a=e.lanes[t].waterLevel;return ee(e,t,n-a,r)}function Bn(e,t,n){if(e.result)throw new Error("Battle has already ended");if(!C.includes(t))throw new Error(`Invalid lane: ${t}`);const r=e.lanes[t];if(r.waterLevel>=We)throw new Error("Lane water level is already at maximum");let a=!1;if(e.freeDivertsLeft>0?(e.freeDivertsLeft-=1,a=!0):fe(e,"divert_compass")&&!e.usedCompassThisBattle&&(e.usedCompassThisBattle=!0,a=!0,n.push({type:"RELIC_TRIGGERED",relicId:"divert_compass"})),!a){if(e.water<1)throw new Error("Not enough water to divert");e.water-=1,n.push({type:"WATER_SPENT",amount:1,reason:"divert"})}ee(e,t,1,n),n.push({type:"WATER_DIVERTED",lane:t,newLevel:r.waterLevel,free:a})}function Gn(e,t,n){const r=e.lanes[t];if(ft(r)){n.push({type:"POLLUTION_BLOCKED",lane:t});return}r.polluted||(r.polluted=!0,n.push({type:"LANE_POLLUTED",lane:t}))}function et(e,t,n,r){const a=e.lanes[t];a.polluted&&(a.polluted=!1,n.push({type:"LANE_CLEANSED",lane:t}),r&&r())}function Pn(e,t,n){for(const r of t){if(e.result)return;const a=e.lanes[r];for(const s of["downstream","upstream"]){const i=a.playerSlots[s];if(!i||i.hp>=i.maxHp)continue;const o=Math.min(1,i.maxHp-i.hp);i.hp+=o,n.push({type:"UNIT_HEALED",side:"player",lane:r,slot:s,unitId:i.instanceId,amount:o,remainingHp:i.hp,source:"trickle"})}}}function Vn(e,t){for(const n of C){if(e.result)return;const r=e.lanes[n];if(r.polluted&&!ft(r))for(const a of["downstream","upstream"])r.playerSlots[a]&&ne(e,"player",n,a,1,t,"pollution")}}function jn(e,t){const n=fe(e,"water_gauge")?1:0,r=[];for(const a of C){if(e.result)return r;const s=e.lanes[a];if(!(s.polluted&&!ft(s))){if(s.waterLevel===1)r.push(a);else if(s.waterLevel===3){const i=s.enemySlots.downstream?"downstream":s.enemySlots.upstream?"upstream":null,o=3+n;if(i)t.push({type:"FLOOD_TRIGGERED",lane:a,targetType:"unit",slot:i,amount:o}),ne(e,"enemy",a,i,o,t,"flood");else{const c=2+n;t.push({type:"FLOOD_TRIGGERED",lane:a,targetType:"core",amount:c}),He(e,c,t,"flood")}}}}if(e.result)return r;for(const a of C){const s=e.lanes[a];s.waterLevel===3&&!Un(s)&&ee(e,a,-2,t)}return r}function ye(e,t,n){for(let r=0;r<t;r++){if(e.drawPile.length===0){if(e.discardPile.length===0)break;e.drawPile=ut(e,e.discardPile),e.discardPile=[],n.push({type:"DECK_RESHUFFLED",count:e.drawPile.length})}const a=e.drawPile.shift();e.hand.length>=Hn?(e.discardPile.push(a),n.push({type:"CARD_BURNED",cardId:a.id,instanceId:a.instanceId})):(e.hand.push(a),n.push({type:"CARD_DRAWN",cardId:a.id,instanceId:a.instanceId}))}}function tt(e,t){for(const n of C)for(const r of["downstream","upstream"]){const a=e.lanes[n].playerSlots[r];if(a)for(const s of a.effects||[])s.trigger==="on_cleanse"&&s.type==="draw_and_water"&&(ye(e,s.draw,t),e.water+=s.water,t.push({type:"WATER_GAINED",amount:s.water,source:"master_purifier"}))}}function Pe(e,t,n,r){var a,s,i,o,c,l,u,d,f,m,w,v;for(const y of t)switch(y.type){case"water_level":{const p=y.target==="self_lane"?n.lane:((a=n.target)==null?void 0:a.effectLane)||((s=n.target)==null?void 0:s.lane);if(!p)throw new Error("water_level effect requires a target lane");ee(e,p,y.value,r);break}case"water_level_two_lanes":{const p=(i=n.target)==null?void 0:i.lanes;if(!Array.isArray(p)||p.length!==2||p[0]===p[1])throw new Error("water_level_two_lanes requires 2 distinct lanes");ee(e,p[0],y.value,r),ee(e,p[1],y.value,r);break}case"water_level_all":{for(const p of C)ee(e,p,y.value,r);break}case"water_level_random":{const p=$e(e,C);ee(e,p,y.value,r);break}case"set_water_level":{const p=(o=n.target)==null?void 0:o.lane;if(!p)throw new Error("set_water_level requires a target lane");Be(e,p,y.value,r);break}case"draw":{ye(e,y.value,r);break}case"draw_if_dry":{e.lanes[n.lane].waterLevel===0&&ye(e,y.value,r);break}case"discard_select":{e.hand.length>0&&(e.pendingDiscard=(e.pendingDiscard||0)+y.value,r.push({type:"DISCARD_REQUIRED",count:e.pendingDiscard}));break}case"cleanse":{const p=y.target==="self_lane"?n.lane:(c=n.target)==null?void 0:c.lane;if(!p)throw new Error("cleanse effect requires a target lane");et(e,p,r,()=>tt(e,r));break}case"cleanse_all":{for(const p of C)et(e,p,r,()=>tt(e,r));break}case"heal":{const p=n.target;if(!p)throw new Error("heal effect requires a target");if(p.type==="hero"){const _=Math.min(y.value,e.hero.maxHp-e.hero.hp);e.hero.hp+=_,r.push({type:"HERO_HEALED",amount:_,remainingHp:e.hero.hp})}else if(p.type==="friendly_unit"){const _=(l=e.lanes[p.lane])==null?void 0:l.playerSlots[p.slot];if(!_)throw new Error("Target friendly unit not found");const h=Math.min(y.value,_.maxHp-_.hp);_.hp+=h,r.push({type:"UNIT_HEALED",side:"player",lane:p.lane,slot:p.slot,unitId:_.instanceId,amount:h,remainingHp:_.hp,source:"spell"})}else throw new Error(`Invalid heal target type: ${p.type}`);break}case"heal_hero":{const p=Math.min(y.value,e.hero.maxHp-e.hero.hp);e.hero.hp+=p,r.push({type:"HERO_HEALED",amount:p,remainingHp:e.hero.hp});break}case"heal_all_friendly_units":{for(const p of C)for(const _ of["downstream","upstream"]){const h=e.lanes[p].playerSlots[_];if(!h||h.hp>=h.maxHp)continue;const A=Math.min(y.value,h.maxHp-h.hp);h.hp+=A,r.push({type:"UNIT_HEALED",side:"player",lane:p,slot:_,unitId:h.instanceId,amount:A,remainingHp:h.hp,source:"spell"})}break}case"buff_hp":{const p=(u=n.target)==null?void 0:u.lane;if(!p)throw new Error("buff_hp effect requires a target lane");const _=e.lanes[p];for(const h of["downstream","upstream"]){const A=_.playerSlots[h];A&&(A.maxHp+=y.value,A.hp+=y.value,r.push({type:"UNIT_BUFFED",side:"player",lane:p,slot:h,unitId:A.instanceId,hpDelta:y.value}))}break}case"damage_by_water_level":{const p=n.target;if((p==null?void 0:p.type)!=="enemy_unit")throw new Error("damage_by_water_level requires an enemy_unit target");const _=e.lanes[p.lane].waterLevel+y.base;ne(e,"enemy",p.lane,p.slot,_,r,"spell");break}case"free_divert":{e.freeDivertsLeft=(e.freeDivertsLeft||0)+y.value,r.push({type:"FREE_DIVERT_GRANTED",amount:y.value});break}case"temp_atk_all_friendly":{for(const p of C)for(const _ of["downstream","upstream"]){const h=e.lanes[p].playerSlots[_];h&&(h.tempAtkBonus=(h.tempAtkBonus||0)+y.value)}break}case"all_wet_buff_and_haste":{C.every(_=>e.lanes[_].waterLevel>0)&&n.unit&&(n.unit.atk+=y.atk,n.unit.tempHaste=!0);break}case"gain_water":{e.water+=y.value,r.push({type:"WATER_GAINED",amount:y.value,source:"card"});break}case"drain_and_gain_water":{const p=y.target==="self_lane"?n.lane:(d=n.target)==null?void 0:d.lane;if(!p)throw new Error("drain_and_gain_water requires a target lane");if(e.lanes[p].waterLevel>0){ee(e,p,y.value??-1,r);const h=y.gain??1;e.water+=h,r.push({type:"WATER_GAINED",amount:h,source:"card"})}break}case"damage_enemy_unit":{const p=n.target;if((p==null?void 0:p.type)!=="enemy_unit")throw new Error("damage_enemy_unit requires an enemy_unit target");ne(e,"enemy",p.lane,p.slot,y.value,r,"spell");break}case"temp_atk_lane_friendly":{const p=((f=n.target)==null?void 0:f.lane)||n.lane;if(!p)throw new Error("temp_atk_lane_friendly requires a target lane");for(const _ of["downstream","upstream"]){const h=e.lanes[p].playerSlots[_];h&&(h.tempAtkBonus=(h.tempAtkBonus||0)+y.value)}break}case"damage_lane_enemies":{const p=((m=n.target)==null?void 0:m.lane)||n.lane;if(!p)throw new Error("damage_lane_enemies requires a target lane");for(const _ of["downstream","upstream"])e.lanes[p].enemySlots[_]&&ne(e,"enemy",p,_,y.value,r,"spell");break}case"damage_all_enemies":{for(const p of C)for(const _ of["downstream","upstream"])e.lanes[p].enemySlots[_]&&ne(e,"enemy",p,_,y.value,r,"spell");break}case"damage_core":{He(e,y.value,r,"card");break}case"move_enemy_adjacent":{const p=n.target;if((p==null?void 0:p.type)!=="enemy_unit")throw new Error("move_enemy_adjacent requires an enemy_unit target");const _=C.indexOf(p.lane),h=[C[_-1],C[_+1]].filter(W=>W&&!e.lanes[W].enemySlots[p.slot]);if(h.length===0)throw new Error("相鄰水道相同位置皆已被佔據");const A=p.toLane&&h.includes(p.toLane)?p.toLane:h[0],R=e.lanes[p.lane].enemySlots[p.slot];if(e.lanes[p.lane].enemySlots[p.slot]=null,e.lanes[A].enemySlots[p.slot]=R,R.intent&&((R.intent.type==="attack"||R.intent.type==="attack_and_heal_core"||R.intent.type==="guard"||R.intent.type==="summon"||R.intent.type==="raise_price")&&(R.intent.targetLane=A),R.intent.type==="attack"||R.intent.type==="attack_and_heal_core")){const W=e.lanes[A].waterLevel===0?1:0,E=Math.max(0,(R.atk||0)+W);R.intent.value=E,R.intent.label=R.intent.type==="attack"?`攻擊 ${E}`:`攻擊 ${E}／回核 ${R.intent.heal||2}`}r.push({type:"UNIT_MOVED",side:"enemy",fromLane:p.lane,fromSlot:p.slot,toLane:A,toSlot:p.slot,unitId:R.instanceId});break}case"drain_to_zero_gain_water":{const p=((w=n.target)==null?void 0:w.lane)||n.lane;if(!p)throw new Error("drain_to_zero_gain_water requires a target lane");const _=e.lanes[p].waterLevel;_>0&&(Be(e,p,0,r),e.water+=_,r.push({type:"WATER_GAINED",amount:_,source:"card"}));break}case"drain_to_zero_damage_lane":{const p=((v=n.target)==null?void 0:v.lane)||n.lane;if(!p)throw new Error("drain_to_zero_damage_lane requires a target lane");const _=e.lanes[p].waterLevel;_>0&&Be(e,p,0,r);const h=_+(y.base||0);for(const A of["downstream","upstream"])e.lanes[p].enemySlots[A]&&ne(e,"enemy",p,A,h,r,"spell");break}case"free_intercept":{e.freeInterceptLeft=(e.freeInterceptLeft||0)+y.value,r.push({type:"FREE_INTERCEPT_GRANTED",amount:y.value});break}case"destroy_enemy_building":{for(const p of C)for(const _ of["downstream","upstream"]){const h=e.lanes[p].enemySlots[_];if(h&&h.type==="building"){ne(e,"enemy",p,_,h.hp+99,r,"battlecry");return}}break}case"all_lanes_drain_draw_on_dry":{let p=0;for(const _ of C){const h=e.lanes[_].waterLevel;ee(e,_,-1,r),h>0&&e.lanes[_].waterLevel===0&&(p+=1)}p>0&&ye(e,p*y.value,r);break}default:throw new Error(`Unsupported effect type: ${y.type}`)}}function Ft(e){let t=-1,n=[];for(const r of C){const a=e.lanes[r].waterLevel;a>t?(t=a,n=[r]):a===t&&n.push(r)}return n.length>1?$e(e,n):n[0]}function Le(e,t){const n=t.waterLevel===0?1:0,r=e.enemyId==="drought_walker"&&t.waterLevel===0?2:0;return e.atk+n+r}function Fn(e,t){var r;let n=0;for(const a of C)for(const s of["downstream","upstream"])((r=e.lanes[a].enemySlots[s])==null?void 0:r.enemyId)===t&&n++;return n}function rn(e){for(const t of C)for(const n of["downstream","upstream"]){const r=e.lanes[t].enemySlots[n];if(!r)continue;const a=r.enemyId==="luo_sandao"&&e.enemyCore.hp<=12,s=a?["three_blade_split","breach_charge"]:r.intentCycle,i=s[r.intentIndex%s.length],o=a?1:0;if(i==="attack"){const c=Le(r,e.lanes[t]);r.intent={type:"attack",targetLane:t,value:c,label:`攻擊 ${c}`}}else if(i==="switch_lane_attack"){const c=C.filter(d=>d!==t),l=$e(e,c),u=Le(r,e.lanes[l]);r.intent={type:"switch_lane_attack",targetLane:l,value:u,label:`換渠突襲 ${u}`}}else if(i==="steal_water"){const c=Ft(e);r.intent={type:"steal_water",targetLane:c,value:1,label:"截水 -1"}}else if(i==="pollute"){const c=C.filter(u=>!e.lanes[u].polluted),l=c.length>0?$e(e,c):$e(e,C);r.intent={type:"pollute",targetLane:l,value:1,label:"污染"}}else if(i==="summon_mercenary")r.intent={type:"summon",enemyId:"merchant_mercenary",targetLane:t,label:"召喚傭兵"};else if(i==="summon_rusher")r.intent={type:"summon",enemyId:"canal_rusher",targetLane:t,label:"召喚快手"};else if(i==="raise_price")r.intent={type:"raise_price",targetLane:t,value:1,label:"漲價 (卡費+1)"};else if(i==="attack_and_heal_core"){const c=Le(r,e.lanes[t]);r.intent={type:"attack_and_heal_core",targetLane:t,value:c,heal:1,label:`攻擊 ${c} / 回核 1`}}else if(i==="guard")r.intent={type:"guard",targetLane:t,label:"守衛 (減傷)"};else if(i==="three_blade_split"){const c=2+o,l=1+o;r.intent={type:"three_blade_split",targetLane:t,unitDmg:c,heroDmg:l,label:`三刀分流 ${c}/${l}`}}else if(i==="sever_river"){const c=Ft(e);r.intent={type:"sever_river",targetLane:c,label:"截江 (歸零回血)"}}else if(i==="summon_lackeys"){const l=ut(e,C).slice(0,2);r.intent={type:"summon_lackeys",targetLane:l[0],targetLanes:l,label:"召嘍囉 (×2)"}}else if(i==="breach_charge")r.intent={type:"breach_charge",targetLane:t,bonus:o,label:`決堤衝鋒 (乾渠×2${o?"+1":""})`};else throw new Error(`Unsupported enemy intent: ${i}`)}}function Wt(e,t){const n=[t,...C.filter(r=>r!==t)];for(const r of n)for(const a of["downstream","upstream"])if(!e.lanes[r].enemySlots[a])return{lane:r,slot:a};return null}function Zt(e,t,n,r,a){e.lanes[n].enemySlots[r]={instanceId:`e_unit_${e.nextInstanceId++}`,enemyId:t.id,name:t.name,faction:t.faction,hp:t.hp,maxHp:t.hp,atk:t.atk,keywords:[...t.keywords||[]],intentCycle:[...t.intentCycle],intentIndex:0,intent:null},a.push({type:"UNIT_SUMMONED",side:"enemy",lane:n,slot:r,name:t.name})}function Wn(e,t,n=[]){const r=new Map(n.map(s=>[s.id,s])),a=[];for(const s of C)for(const i of["downstream","upstream"]){const o=e.lanes[s].enemySlots[i];o&&o.intent&&a.push({unit:o,lane:s,slot:i})}for(const s of a){if(e.result)return;const{unit:i,lane:o,slot:c}=s;if(i.hp<=0)continue;const l=i.intent;if(t.push({type:"ENEMY_INTENT_EXECUTED",lane:o,slot:c,unitId:i.instanceId,intent:l}),l.type==="switch_lane_attack"){const u=e.lanes[l.targetLane].enemySlots,d=u.downstream?u.upstream?null:"upstream":"downstream";d&&(e.lanes[o].enemySlots[c]=null,u[d]=i,t.push({type:"UNIT_MOVED",side:"enemy",fromLane:o,fromSlot:c,toLane:l.targetLane,toSlot:d,unitId:i.instanceId}));const f=e.lanes[l.targetLane],m=Le(i,f),w=f.playerSlots.downstream?"downstream":f.playerSlots.upstream?"upstream":null;w?ne(e,"player",l.targetLane,w,m,t,"enemy_attack"):Oe(e,m,t,"enemy_attack")}else if(l.type==="attack"||l.type==="attack_and_heal_core"){const u=e.lanes[l.targetLane],d=Le(i,u),f=u.playerSlots.downstream?"downstream":u.playerSlots.upstream?"upstream":null;if(f?ne(e,"player",l.targetLane,f,d,t,"enemy_attack"):Oe(e,d,t,"enemy_attack"),l.type==="attack_and_heal_core"&&!e.result){const m=Math.min(l.heal,e.enemyCore.maxHp-e.enemyCore.hp);e.enemyCore.hp+=m,t.push({type:"CORE_HEALED",amount:m,remainingHp:e.enemyCore.hp})}}else if(l.type==="steal_water")ee(e,l.targetLane,-l.value,t)<0&&fe(e,"intercept_hook")&&(t.push({type:"RELIC_TRIGGERED",relicId:"intercept_hook"}),ye(e,1,t));else if(l.type==="pollute")Gn(e,l.targetLane,t);else if(l.type==="raise_price")e.nextTurnCostModifier=(e.nextTurnCostModifier||0)+l.value,t.push({type:"PRICE_RAISED",amount:l.value});else if(l.type==="summon")if(l.enemyId==="merchant_mercenary"&&Fn(e,"merchant_mercenary")>=2)t.push({type:"SUMMON_CAPPED",enemyId:l.enemyId});else{const u=Wt(e,l.targetLane),d=r.get(l.enemyId);u&&d&&Zt(e,d,u.lane,u.slot,t)}else if(l.type==="three_blade_split")for(const u of C){if(e.result)break;const d=e.lanes[u],f=d.playerSlots.downstream?"downstream":d.playerSlots.upstream?"upstream":null;f?ne(e,"player",u,f,l.unitDmg,t,"boss_split"):Oe(e,l.heroDmg,t,"boss_split")}else if(l.type==="sever_river"){const u=l.targetLane,d=e.lanes[u].waterLevel;if(Be(e,u,0,t),d>0){const f=Math.min(d,i.maxHp-i.hp);i.hp+=f,t.push({type:"UNIT_HEALED",side:"enemy",lane:o,slot:c,unitId:i.instanceId,amount:f,remainingHp:i.hp,source:"sever_river"}),fe(e,"intercept_hook")&&(t.push({type:"RELIC_TRIGGERED",relicId:"intercept_hook"}),ye(e,1,t))}}else if(l.type==="summon_lackeys"){const u=r.get("water_thief");if(u)for(const d of l.targetLanes){const f=Wt(e,d);f&&Zt(e,u,f.lane,f.slot,t)}}else if(l.type==="breach_charge"){const u=C.filter(f=>e.lanes[f].waterLevel===0).length,d=u===0?0:u*2+(l.bonus||0);d>0&&Oe(e,d,t,"breach_charge")}i.intentIndex+=1}}function ze(){return{waterLevel:0,polluted:!1,playerSlots:{upstream:null,downstream:null},enemySlots:{downstream:null,upstream:null}}}function Zn({seed:e=12345,deckCardIds:t,encounter:n,cardCatalog:r,enemyCatalog:a,faction:s="purifier",heroHp:i,heroMaxHp:o,relics:c=[],isEliteOrBoss:l=!1,bonusStartWater:u=0}){const f=o??(s==="pirate"?22:20),m=i??f,w=new Map(r.map(E=>[E.id,E])),v=new Map(a.map(E=>[E.id,E]));let y=1;const p=t.map(E=>{const b=typeof E=="string"?E:E.id,M=typeof E=="object"&&E.upgraded,T=w.get(b);if(!T)throw new Error(`Unknown card id: ${b}`);const H={...T,keywords:[...T.keywords||[]],effects:structuredClone(T.effects||[]),upgraded:!!M,instanceId:`card_${y++}`};return M&&T.upgrade&&(T.upgrade.atk!==void 0&&(H.atk=T.upgrade.atk),T.upgrade.hp!==void 0&&(H.hp=T.upgrade.hp),T.upgrade.cost!==void 0&&(H.cost=T.upgrade.cost),T.upgrade.value!==void 0&&H.effects[0]&&(H.effects[0].value=T.upgrade.value),T.upgrade.base!==void 0&&H.effects[0]&&(H.effects[0].base=T.upgrade.base)),H}),_={north:ze(),mid:ze(),south:ze()};for(const E of n.units){const b=v.get(E.enemyId);if(!b)throw new Error(`Unknown enemy id: ${E.enemyId}`);_[E.lane].enemySlots[E.slot]={instanceId:`e_unit_${y++}`,enemyId:b.id,name:b.name,faction:b.faction,hp:b.hp,maxHp:b.hp,atk:b.atk,keywords:[...b.keywords||[]],intentCycle:[...b.intentCycle],intentIndex:0,intent:null}}const h=an(1)+u,A={rngState:e|0,nextInstanceId:y,turn:1,phase:"player",result:null,pendingDiscard:0,freeDivertsLeft:0,freeInterceptLeft:0,cardCostModifier:0,nextTurnCostModifier:0,usedCompassThisBattle:!1,usedWaterCharmThisBattle:!1,relics:[...c],enemyCatalog:a,hero:{faction:s,name:s==="pirate"?"水上漂・江小魚":"沈清",skillName:s==="pirate"?"截流":"淨渠",hp:m,maxHp:f,skillUsedThisTurn:!1},enemyCore:{name:"敵方水閘",hp:n.coreHp,maxHp:n.coreHp},water:h,maxWater:h,lanes:_,drawPile:[],hand:[],discardPile:[]};A.drawPile=ut(A,p);const R=[{type:"BATTLE_STARTED",turn:1,water:h}];if(fe(A,"purify_pearl")){const E=$e(A,C);ee(A,E,1,R),R.push({type:"RELIC_TRIGGERED",relicId:"purify_pearl",lane:E})}l&&fe(A,"iron_gate_key")&&(A.lanes.mid.waterLevel<2&&ee(A,"mid",2-A.lanes.mid.waterLevel,R),R.push({type:"RELIC_TRIGGERED",relicId:"iron_gate_key"}));const W=fe(A,"ration_bag")?1:0;return ye(A,nn+W,R),rn(A),{state:A,events:R}}function ht(e,t,n=null){var a;let r=e.atk+(e.tempAtkBonus||0);if(!t.polluted&&t.waterLevel>=2){r+=1;for(const s of e.effects||[])s.trigger==="flowing"&&s.type==="buff_atk"&&(r+=s.value),t.waterLevel===3&&s.trigger==="flooding"&&s.type==="buff_atk"&&(r+=s.value)}if(t.waterLevel===0)for(const s of e.effects||[])s.trigger==="dry"&&s.type==="buff_atk"&&(r+=s.value);if(n&&(e.keywords||[]).includes("速攻"))for(const s of C)for(const i of["downstream","upstream"]){const o=(a=n.lanes[s])==null?void 0:a.playerSlots[i];if(!(!o||o.instanceId===e.instanceId))for(const c of o.effects||[])c.trigger==="aura"&&c.type==="buff_other_haste_atk"&&(r+=c.value)}return r}function Qn(e,t){return e?!!(e.tempHaste||(e.keywords||[]).includes("速攻")||t&&!t.polluted&&t.waterLevel>=2&&((e.effects||[]).some(n=>n.trigger==="flowing"&&n.type==="grant_haste")||t.waterLevel===3&&(e.effects||[]).some(n=>n.trigger==="flooding"&&n.type==="grant_haste"))||t&&t.waterLevel===0&&(e.effects||[]).some(n=>n.trigger==="dry"&&n.type==="grant_haste")):!1}function Re(e,t){return!(!e||e.type==="building"||e.hasAttacked||t&&ht(e,t)<=0||e.summonedThisTurn&&!Qn(e,t))}function sn(e,t,n){const r=e.lanes[t],a=r==null?void 0:r.playerSlots[n];if(!Re(a,r))return[];const i=(a.keywords||[]).includes("遠程")?C:[t],o=[];let c=!1;for(const l of i){const u=e.lanes[l].enemySlots;u.downstream?o.push({type:"enemy_unit",lane:l,slot:"downstream",unitId:u.downstream.instanceId}):u.upstream?o.push({type:"enemy_unit",lane:l,slot:"upstream",unitId:u.upstream.instanceId}):c=!0}return c&&o.push({type:"enemy_core"}),o}function Yn(e,t,n,r,a){if(e.result)throw new Error("Battle has already ended");const s=e.lanes[t];if(!s)throw new Error(`Invalid lane: ${t}`);const i=s.playerSlots[n];if(!i)throw new Error("No unit in specified slot");if(!Re(i,s))throw new Error("Unit cannot attack this turn");if(!sn(e,t,n).some(u=>u.type!==(r==null?void 0:r.type)?!1:u.type==="enemy_core"?!0:u.lane===r.lane&&u.slot===r.slot))throw(r==null?void 0:r.type)==="enemy_core"&&(s.enemySlots.downstream||s.enemySlots.upstream)?new Error("所在水道尚有敵方單位阻擋，須先擊破同水道敵人（或由空渠攻擊水閘）。"):new Error("只能攻擊同水道的敵方前排單位（空渠且無單位阻擋時才可攻擊水閘）。");const l=ht(i,s,e);i.hasAttacked=!0,a.push({type:"UNIT_ATTACKED",lane:t,slot:n,unitId:i.instanceId,target:r,damage:l}),r.type==="enemy_core"?He(e,l,a,"unit_attack"):ne(e,"enemy",r.lane,r.slot,l,a,"unit_attack")&&!e.result&&!i.extraAttackUsed&&(i.effects||[]).some(d=>d.trigger==="on_kill"&&d.type==="refresh_attack")&&(i.hasAttacked=!1,i.extraAttackUsed=!0,a.push({type:"EXTRA_ATTACK_GRANTED",lane:t,slot:n,unitId:i.instanceId}))}function ge(e,t,n=null){let r=Math.max(0,t.cost+(e.cardCostModifier||0));if(t.type==="unit"&&n&&e.lanes[n]){const a=e.lanes[n];!a.polluted&&a.waterLevel>=2&&(r=Math.max(0,r-1))}return r}function Kn(e,t,n,r){if(e.result)throw new Error("Battle has already ended");if(e.pendingDiscard>0)throw new Error("Must discard a card first");if(t<0||t>=e.hand.length)throw new Error("Invalid hand index");const a=e.hand[t],s=a.type==="unit"?n==null?void 0:n.lane:null,i=ge(e,a,null),o=ge(e,a,s);if(e.water<o)throw new Error("Not enough water to play card");if(a.type==="unit"||a.type==="building"){const c=n==null?void 0:n.lane,l=n==null?void 0:n.slot;if(!C.includes(c)||l!=="upstream"&&l!=="downstream")throw new Error("Unit/building must target a valid lane and slot");if(e.lanes[c].playerSlots[l])throw new Error("Target slot is already occupied");e.water-=o,e.hand.splice(t,1);const u={instanceId:`p_unit_${e.nextInstanceId++}`,cardId:a.id,faction:a.faction||"neutral",type:a.type,name:a.name,atk:a.atk||0,hp:a.hp,maxHp:a.hp,keywords:[...a.keywords||[]],effects:[...a.effects||[]],summonedThisTurn:!0,hasAttacked:!1,tempAtkBonus:0,tempHaste:!1};e.lanes[c].playerSlots[l]=u,r.push({type:"CARD_PLAYED",cardId:a.id,cardName:a.name,instanceId:a.instanceId,cost:o,discounted:o<i,target:n}),r.push({type:"UNIT_SUMMONED",side:"player",lane:c,slot:l,unitId:u.instanceId,name:u.name});const d=(a.effects||[]).filter(f=>f.trigger==="battlecry");d.length>0&&Pe(e,d,{lane:c,unit:u,target:n},r)}else if(a.type==="spell"){const c=(a.effects||[]).filter(l=>!l.trigger||l.trigger==="cast");Jn(e,c,n),e.water-=o,e.hand.splice(t,1),r.push({type:"CARD_PLAYED",cardId:a.id,cardName:a.name,instanceId:a.instanceId,cost:o,discounted:o<i,target:n}),Pe(e,c,{target:n},r),e.discardPile.push(a)}else throw new Error(`Unsupported card type: ${a.type}`)}function zn(e,t,n){if(!e.pendingDiscard||e.pendingDiscard<=0)throw new Error("No discard pending");if(t<0||t>=e.hand.length)throw new Error("Invalid hand index to discard");const[r]=e.hand.splice(t,1);e.discardPile.push(r),e.pendingDiscard-=1,n.push({type:"CARD_DISCARDED",cardId:r.id,instanceId:r.instanceId})}function Jn(e,t,n){for(const r of t)if(r.target==="selected_lane"||r.target==="selected_lane_friendly_units"){if(!C.includes(n==null?void 0:n.lane))throw new Error("Spell requires a valid lane target")}else if(r.type==="water_level_two_lanes"){if(!Array.isArray(n==null?void 0:n.lanes)||n.lanes.length!==2||n.lanes[0]===n.lanes[1]||!n.lanes.every(a=>C.includes(a)))throw new Error("Spell requires 2 distinct valid lanes")}else if(r.target==="enemy_unit"){if((n==null?void 0:n.type)!=="enemy_unit"||!C.includes(n.lane)||!e.lanes[n.lane].enemySlots[n.slot])throw new Error("Spell requires an existing enemy unit target");if(r.type==="move_enemy_adjacent"){const a=C.indexOf(n.lane);if(![C[a-1],C[a+1]].filter(Boolean).some(o=>!e.lanes[o].enemySlots[n.slot]))throw new Error("相鄰水道相同位置皆已被佔據")}}else if(r.target==="hero_or_friendly_unit"){if((n==null?void 0:n.type)==="hero"||(n==null?void 0:n.type)==="friendly_unit"&&C.includes(n.lane)&&e.lanes[n.lane].playerSlots[n.slot])continue;throw new Error("Spell requires hero or an existing friendly unit as target")}}function Xn(e,t,n){var s;if(e.result)throw new Error("Battle has already ended");if(e.hero.skillUsedThisTurn)throw new Error("Hero skill already used this turn");const r=pt(e);if(e.water<r)throw new Error("Not enough water for hero skill");if(!C.includes(t))throw new Error(`Invalid lane: ${t}`);if(((s=e.hero)==null?void 0:s.faction)==="pirate"){(e.freeInterceptLeft||0)>0&&r===0?e.freeInterceptLeft-=1:e.water-=r,e.hero.skillUsedThisTurn=!0,n.push({type:"HERO_SKILL_USED",lane:t,cost:r});const i=e.lanes[t].waterLevel;ee(e,t,-1,n),i>0&&e.lanes[t].waterLevel===0&&He(e,1,n,"hero_skill");return}e.water-=r,e.hero.skillUsedThisTurn=!0,n.push({type:"HERO_SKILL_USED",lane:t,cost:r}),et(e,t,n,()=>tt(e,n));const a=e.lanes[t];for(const i of["downstream","upstream"]){const o=a.playerSlots[i];if(!o||o.hp>=o.maxHp)continue;const c=Math.min(1,o.maxHp-o.hp);o.hp+=c,n.push({type:"UNIT_HEALED",side:"player",lane:t,slot:i,unitId:o.instanceId,amount:c,remainingHp:o.hp,source:"hero_skill"})}}function ea(e){return structuredClone(e)}function ta(e,t){if(e.result)throw new Error("Battle has already ended");if(e.pendingDiscard>0)throw new Error("Must discard a card before ending turn");t.push({type:"TURN_ENDED",turn:e.turn});const n=[];for(const i of e.hand)(i.keywords||[]).includes("保留")?n.push(i):(e.discardPile.push(i),t.push({type:"CARD_DISCARDED",cardId:i.id,instanceId:i.instanceId}));e.hand=n;const r=fe(e,"reservoir")&&e.water>0?1:0,a=jn(e,t);if(e.result||(e.phase="enemy",Wn(e,t,e.enemyCatalog||[]),e.result)||(a.length>0&&Pn(e,a,t),Vn(e,t),e.result))return;e.turn+=1,e.phase="player",e.hero.skillUsedThisTurn=!1,e.freeDivertsLeft=0,e.freeInterceptLeft=0,e.cardCostModifier=e.nextTurnCostModifier||0,e.nextTurnCostModifier=0;for(const i of C)for(const o of["downstream","upstream"]){const c=e.lanes[i].playerSlots[o];c&&(c.summonedThisTurn=!1,c.hasAttacked=!1,c.extraAttackUsed=!1,c.tempAtkBonus=0,c.tempHaste=!1)}const s=an(e.turn);if(e.water=s+r,e.maxWater=s,t.push({type:"TURN_STARTED",turn:e.turn,water:e.water}),e.turn===8)t.push({type:"HIGH_TIDE_WARNING",turn:8});else if(e.turn>=9){for(const o of C)ee(e,o,1,t);const i=e.turn-8;if(t.push({type:"HIGH_TIDE_TRIGGERED",turn:e.turn,coreDamage:i}),He(e,i,t,"high_tide"),e.result)return}for(const i of C){const o=e.lanes[i];for(const c of["downstream","upstream"]){const l=o.playerSlots[c];if(!l)continue;const u=(l.effects||[]).filter(d=>d.trigger==="turn_start");if(u.length>0&&Pe(e,u,{lane:i,unit:l},t),!o.polluted&&o.waterLevel>=2){const d=(l.effects||[]).filter(f=>f.trigger==="turn_start_flowing");d.length>0&&Pe(e,d,{lane:i,unit:l},t)}}}ye(e,nn,t),rn(e)}function na(e,t){const n=ea(e),r=[];switch(t.type){case"DIVERT_WATER":Bn(n,t.lane,r);break;case"PLAY_CARD":Kn(n,t.handIndex,t.target,r);break;case"DISCARD_CARD":zn(n,t.handIndex,r);break;case"ATTACK":Yn(n,t.lane,t.slot,t.target,r);break;case"USE_HERO_SKILL":Xn(n,t.lane,r);break;case"END_TURN":ta(n,r);break;default:throw new Error(`Unknown action type: ${t.type}`)}return{state:n,events:r}}function ln(e){let t=e|0;function n(){const l=we(t);return t=l.nextState,l.value}function r(l,u){return l+Math.floor(n()*(u-l+1))}const a=[];for(let l=0;l<10;l++){if(l===9){a.push([{id:"L10_N1",layer:10,col:1,type:"boss",next:[],visited:!1}]);continue}const u=[];for(let d=0;d<3;d++){let f="battle";if(l===0)f="battle";else if(l===8)f="rest";else{const m=n();m<.45?f="battle":m<.72?f="event":f="rest"}u.push({id:`L${l+1}_N${d}`,layer:l+1,col:d,type:f,next:[],visited:!1})}a.push(u)}const s=[2,5,3,6,4];let i=0;for(const l of s){if(i>=2)break;const u=r(0,2);a[l][u].type="shop",i++}const o=[3,6,4,5,7];let c=0;for(const l of o){if(c>=2)break;const u=[0,1,2].filter(f=>a[l][f].type!=="shop"),d=u[r(0,u.length-1)];a[l][d].type="elite",c++}for(let l=0;l<8;l++){const u=[0,0,0];for(let d=0;d<3;d++){const f=new Set([d]);d>0&&n()<.4&&f.add(d-1),d<2&&n()<.4&&f.add(d+1);const m=[...f].sort((w,v)=>w-v);for(const w of m)u[w]++,a[l][d].next.push(a[l+1][w].id)}for(let d=0;d<3;d++){const f=a[l+1][d];if(u[d]===0&&(a[l][d].next.push(f.id),u[d]++),(f.type==="elite"||f.type==="shop")&&u[d]<2){const m=[d-1,d+1].filter(w=>w>=0&&w<=2);for(const w of m)if(!a[l][w].next.includes(f.id)){a[l][w].next.push(f.id),a[l][w].next.sort(),u[d]++;break}}}}for(let l=0;l<3;l++)a[8][l].next.push("L10_N1");return a}const Ze="fenshuibian_run_v1",mt="fenshuibian_endless_v1",Ve="fenshuibian_settings_v1",nt="fenshuibian_profiles_v1",se=1;function ie(e){if(e)return e;try{return typeof localStorage<"u"?localStorage:null}catch{return null}}function Qe(e){const t={version:se,activeId:"default",profiles:[{id:"default",label:"旅人一號",createdAt:0}]},n=ie(e);if(!n)return t;try{const r=n.getItem(nt);if(!r)return n.setItem(nt,JSON.stringify(t)),t;const a=JSON.parse(r);return(a==null?void 0:a.version)!==se||!Array.isArray(a.profiles)||!a.profiles.length?t:a}catch{return t}}function on(e,t){const n=ie(t);if(n)try{n.setItem(nt,JSON.stringify({version:se,...e}))}catch{}}function le(e){return Qe(e).activeId||"default"}function at(e,t){const n=Qe(t),r=n.profiles.length+1,a=(e||"").trim().slice(0,16)||`旅人${r}號`,s=`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`;return n.profiles.push({id:s,label:a,createdAt:Date.now()}),n.activeId=s,on(n,t),n}function aa(e,t){const n=Qe(t);if(!n.profiles.some(r=>r.id===e))throw new Error("找不到該旅人檔案");return n.activeId=e,on(n,t),n}function J(e,t){return!t||t==="default"?e:`${e}_${t}`}function _e(e,t){const n=ie(t);if(n)try{const r=J(Ze,le(n)),a={version:se,savedAt:Date.now(),...e};n.setItem(r,JSON.stringify(a))}catch{}}function ra(e){const t=ie(e);if(!t)return null;try{const n=J(Ze,le(t)),r=t.getItem(n);if(!r)return null;const a=JSON.parse(r);return(a==null?void 0:a.version)!==se||!(a!=null&&a.runState)?null:a}catch{return null}}function yt(e){const t=ie(e);if(!t)return;const n=J(Ze,le(t));t.removeItem(n)}function xe(e,t){const n=ie(t);if(!(!n||!e))try{const r=J(mt,le(n));n.setItem(r,JSON.stringify({version:se,savedAt:Date.now(),runState:e}))}catch{}}function cn(e){const t=ie(e);if(!t)return null;try{const n=J(mt,le(t)),r=t.getItem(n);if(!r)return null;const a=JSON.parse(r);return(a==null?void 0:a.version)!==se||!(a!=null&&a.runState)?null:a.runState}catch{return null}}function sa(e){const t=ie(e);if(!t)return;const n=J(mt,le(t));t.removeItem(n)}function re(e){const t={version:se,muted:!1,fastEnemyTurn:!1,tutorialCompleted:!1,selectedFaction:"purifier"},n=ie(e);if(!n)return t;try{const r=J(Ve,le(n)),a=n.getItem(r);if(!a)return t;const s=JSON.parse(a);return(s==null?void 0:s.version)!==se?t:{...t,...s}}catch{return t}}function De(e,t){const n=ie(t);if(!n)return;const r=J(Ve,le(n));n.setItem(r,JSON.stringify({version:se,...e}))}const dn=((j==null?void 0:j.cards)||[]).map(e=>e.id),un=((pe==null?void 0:pe.relics)||[]).map(e=>e.id),pn=["U1","U2","U3"];function ia(e){var v,y,p,_;const t=ie(e);if(!t)return"";const n=le(t);let r={version:1,batches:[],collectedCards:[],collectedRelics:[],stats:{runs:0,wins:0,bestLayer:0,endlessBestLayer:0}};try{const h=t.getItem(J("fenshuibian_unlocks_v1",n));h&&(r={...r,...JSON.parse(h)})}catch{}const a=new Set(r.collectedCards||[]);let s=0n;dn.forEach((h,A)=>{a.has(h)&&(s|=1n<<BigInt(A))});const i=new Set(r.collectedRelics||[]);let o=0;un.forEach((h,A)=>{i.has(h)&&(o|=1<<A)});const c=new Set(r.batches||[]);let l=0;pn.forEach((h,A)=>{c.has(h)&&(l|=1<<A)});const u=re(t);u.muted&&(l|=8),u.fastEnemyTurn&&(l|=16),u.tutorialCompleted&&(l|=32);const d=Math.max(0,Number((v=r.stats)==null?void 0:v.runs)||0).toString(36).toUpperCase(),f=Math.max(0,Number((y=r.stats)==null?void 0:y.wins)||0).toString(36).toUpperCase(),m=Math.max(0,Number((p=r.stats)==null?void 0:p.bestLayer)||0).toString(36).toUpperCase(),w=Math.max(0,Number((_=r.stats)==null?void 0:_.endlessBestLayer)||0).toString(36).toUpperCase();return`FSB-${s.toString(36).toUpperCase()}-${l.toString(36).toUpperCase()}-${d}.${f}.${m}.${o.toString(36).toUpperCase()}.${w}`}function la(e,t){const n=ie(t);if(!n)throw new Error("無法存取本機儲存空間");const r=String(e||"").trim();if(!r)throw new Error("請輸入進度碼");if(r.toUpperCase().startsWith("FSB-")){const c=r.toUpperCase().split("-");if(c.length!==4)throw new Error("精簡進度碼格式錯誤");const l=BigInt(oa(c[1])),u=parseInt(c[2],36),d=c[3].split(".");if(Number.isNaN(u)||d.length!==3&&d.length!==5)throw new Error("精簡進度碼格式錯誤");const f=dn.filter((h,A)=>(l&1n<<BigInt(A))!==0n),m=d.length>=4&&parseInt(d[3],36)||0,w=un.filter((h,A)=>(m&1<<A)!==0),v=pn.filter((h,A)=>(u&1<<A)!==0),y={runs:parseInt(d[0],36)||0,wins:parseInt(d[1],36)||0,bestLayer:parseInt(d[2],36)||0,endlessBestLayer:d.length>=5&&parseInt(d[4],36)||0},p=at("匯入旅人",n),_=p.activeId;return n.setItem(J("fenshuibian_unlocks_v1",_),JSON.stringify({version:1,batches:v,collectedCards:f,collectedRelics:w,stats:y})),n.setItem(J(Ve,_),JSON.stringify({version:se,muted:!!(u&8),fastEnemyTurn:!!(u&16),tutorialCompleted:!!(u&32)})),p}const a=decodeURIComponent(escape(atob(r))),s=JSON.parse(a);if((s==null?void 0:s.version)!==se)throw new Error("進度碼版本不相容");const i=at(`${s.label||"匯入旅人"}`,n),o=i.activeId;return s.run&&n.setItem(J(Ze,o),s.run),s.unlocks&&n.setItem(J("fenshuibian_unlocks_v1",o),s.unlocks),s.settings&&n.setItem(J(Ve,o),s.settings),i}function oa(e){let t=0n;for(const n of e.toLowerCase()){const r=parseInt(n,36);if(Number.isNaN(r))throw new Error("精簡進度碼包含無效字元");t=t*36n+BigInt(r)}return t}const fn="fenshuibian_unlocks_v1",Ne={U1:"首次擊敗菁英",U2:"首次抵達 Boss（進入第 10 層）",U3:"首次通關"};function ae(e=typeof localStorage<"u"?localStorage:null){const t={version:1,batches:[],collectedCards:[],collectedRelics:[],stats:{runs:0,wins:0,bestLayer:0,endlessBestLayer:0}};if(!e)return t;try{const n=J(fn,le(e)),r=e.getItem(n);if(!r)return t;const a=JSON.parse(r);return Array.isArray(a==null?void 0:a.batches)?{...t,...a,collectedCards:Array.isArray(a.collectedCards)?a.collectedCards:[],collectedRelics:Array.isArray(a.collectedRelics)?a.collectedRelics:[],stats:{...t.stats,...a.stats||{}}}:t}catch{return t}}function Ye(e,t=typeof localStorage<"u"?localStorage:null){if(!t)return;const n=J(fn,le(t));t.setItem(n,JSON.stringify(e))}function ca(e,t=typeof localStorage<"u"?localStorage:null){const n=ae(t),r=new Set(n.collectedCards||[]);let a=!1;for(const s of e)s&&!r.has(s)&&(r.add(s),a=!0);return a&&(n.collectedCards=[...r],Ye(n,t)),n}function da(e,t=typeof localStorage<"u"?localStorage:null){const n=ae(t),r=new Set(n.collectedRelics||[]);let a=!1;for(const s of e||[])s&&!r.has(s)&&(r.add(s),a=!0);return a&&(n.collectedRelics=[...r],Ye(n,t)),n}function bt(e,t,n=typeof localStorage<"u"?localStorage:null,r=!1){const a=ae(n);return a.stats.runs=(a.stats.runs||0)+1,t&&(a.stats.wins=(a.stats.wins||0)+1),a.stats.bestLayer=Math.max(a.stats.bestLayer||0,e||0),r&&(a.stats.endlessBestLayer=Math.max(a.stats.endlessBestLayer||0,e||0)),Ye(a,n),a}function rt(e,t,n=typeof localStorage<"u"?localStorage:null){const r=ae(n);if(r.batches.includes(e))return{unlockedNow:[],progress:r};r.batches.push(e);const a=t.filter(i=>i.unlock_batch===e),s=new Set(r.collectedCards||[]);for(const i of a)s.add(i.id);return r.collectedCards=[...s],Ye(r,n),{unlockedNow:a,progress:r}}function ve(e,t){return e.unlock_batch?((t==null?void 0:t.batches)||[]).includes(e.unlock_batch):!0}function ua(e,t,n=[],r=null,a="purifier"){return[...t]}function hn({seed:e,starterDeck:t,collectedCards:n=[],faction:r="purifier",cardCatalog:a=null}){const s=ln(e),i=ua(e,t,n,a,r),o=r==="pirate"?22:20;return{mode:"standard",endlessCycle:1,totalLayer:0,seed:e|0,rngState:e^2654435769|0,faction:r,heroHp:o,heroMaxHp:o,tickets:0,deck:i.map(c=>({id:c,upgraded:!1})),reserve:[],relics:[],nextBattleBonusWater:0,startedAt:Date.now(),map:s,currentLayer:0,currentNodeId:null}}function pa({seed:e,starterDeck:t,collectedCards:n=[],startingRelicIds:r=[],faction:a="purifier",cardCatalog:s=null}){const i=hn({seed:e,starterDeck:t,collectedCards:n,faction:a,cardCatalog:s});return i.mode="endless",i.endlessCycle=1,i.totalLayer=0,i.relics=[...new Set(r||[])],i}function mn(e){return e.endlessCycle=(e.endlessCycle||1)+1,e.map=ln(e.seed+e.endlessCycle*7919|0),e.currentLayer=0,e.currentNodeId=null,yn(e,5)}function fa(e){const t=Math.round(e.heroMaxHp*.3),n=e.relics.includes("levee_map")?3:0,r=t+n,a=Math.min(r,e.heroMaxHp-e.heroHp);return e.heroHp+=a,a}function ha(e,t){const n=e.deck[t];if(!n)throw new Error("Invalid card index");if(n.upgraded)throw new Error("Card is already upgraded");n.upgraded=!0}const Me=10;function ma(e,t){if(Array.isArray(e.reserve)||(e.reserve=[]),e.deck.length<=Me)throw new Error(`出戰牌組至少需保留 ${Me} 張牌`);if(t<0||t>=e.deck.length)throw new Error("Invalid deck index");const[n]=e.deck.splice(t,1);e.reserve.push(n)}function ya(e,t){if(Array.isArray(e.reserve)||(e.reserve=[]),t<0||t>=e.reserve.length)throw new Error("Invalid reserve index");const[n]=e.reserve.splice(t,1);e.deck.push(n)}function yn(e,t=2){const n=e.heroHp,r=Math.min(e.heroMaxHp,n+t);return e.heroHp=r,{healed:r-n,overflowTickets:0}}function ba(e,t,n,r){let a=n.rngState;const s=()=>{const c=we(a);return a=c.nextState,c.value};let i;t?i=r.encounters.filter(c=>c.tier==="elite"):i=r.encounters.filter(c=>c.tier!=="elite"&&(c.floors||[]).includes(e)),i.length||(i=r.encounters.filter(c=>c.tier==="early"));const o=i[Math.floor(s()*i.length)];return n.rngState=a,o}function ga(e,t,n,r,a){let s=e.rngState;const i=()=>{const v=we(s);return s=v.nextState,v.value};let o=t?30:15+Math.floor(i()*6);e.relics.includes("ticket_pouch")&&(o=Math.round(o*1.25));const c=new Set(e.deck.map(v=>n.find(y=>y.id===v.id)).filter(v=>v&&v.rarity==="epic").map(v=>v.id)),l=e.faction||"purifier",u=n.filter(v=>v.rarity!=="starter"&&(v.faction===l||v.faction==="neutral")&&ve(v,a)&&!(v.rarity==="epic"&&c.has(v.id))),d={common:u.filter(v=>v.rarity==="common"),rare:u.filter(v=>v.rarity==="rare"),epic:u.filter(v=>v.rarity==="epic")},f=[],m=new Set;for(let v=0;v<3;v++){const y=i()*100;let p=y<65?"common":y<92?"rare":"epic",_=d[p].filter(h=>!m.has(h.id));if(_.length||(_=u.filter(h=>!m.has(h.id))),_.length>0){const h=_[Math.floor(i()*_.length)];m.add(h.id),f.push(h)}}let w=[];return t&&(w=[...r.filter(p=>!e.relics.includes(p.id))].sort(()=>i()-.5).slice(0,3)),e.rngState=s,{tickets:o,cardChoices:f,relicChoices:w}}const _a={common:30,rare:50,epic:80},va=120,wa=50;function Je(e,t){return(t.relics||[]).includes("merchant_iou")?Math.round(e*.8):e}function ka(e,t,n,r){let a=e.rngState;const s=()=>{const v=we(a);return a=v.nextState,v.value},i=new Set(e.deck.map(v=>t.find(y=>y.id===v.id)).filter(v=>v&&v.rarity==="epic").map(v=>v.id)),o=e.faction||"purifier",c=t.filter(v=>v.rarity!=="starter"&&(v.faction===o||v.faction==="neutral")&&ve(v,r)&&!(v.rarity==="epic"&&i.has(v.id))),l=[],u=new Set,d=v=>{for(const y of v){const p=c.filter(_=>_.rarity===y&&!u.has(_.id));if(p.length>0){const _=p[Math.floor(s()*p.length)];return u.add(_.id),_}}return null};for(const v of[["common","rare","epic"],["rare","common","epic"],["epic","rare","common"]]){const y=d(v);y&&l.push(y)}const f=l.map(v=>({card:v,price:Je(_a[v.rarity]||30,e),sold:!1})),m=n.filter(v=>!e.relics.includes(v.id)),w=m.length>0?{relic:m[Math.floor(s()*m.length)],price:Je(va,e),sold:!1}:null;return e.rngState=a,{cards:f,relicItem:w,removePrice:Je(wa,e),removeUsed:!1}}function $a(e,t,n){const r=t.cards[n];if(!r||r.sold)throw new Error("Card not available");if(e.tickets<r.price)throw new Error("水票不足");e.tickets-=r.price,r.sold=!0,e.deck.push({id:r.card.id,upgraded:!1})}function La(e,t){const n=t.relicItem;if(!n||n.sold)throw new Error("Relic not available");if(e.tickets<n.price)throw new Error("水票不足");e.tickets-=n.price,n.sold=!0,e.relics.push(n.relic.id)}function xa(e,t,n){if(t.removeUsed)throw new Error("Remove already used in this shop");if(e.deck.length<=1)throw new Error("Cannot remove last card");if(n<0||n>=e.deck.length)throw new Error("Invalid card index");if(e.tickets<t.removePrice)throw new Error("水票不足");e.tickets-=t.removePrice,t.removeUsed=!0,e.deck.splice(n,1)}function Ea(e,t){let n=e.rngState;const r=we(n);e.rngState=r.nextState;const a=Math.floor(r.value*t.length);return t[a]}function Ta(e,t,n,{cardCatalog:r,unlockProgress:a}){let s=e.rngState;const i=()=>{const u=we(s);return s=u.nextState,u.value};let o="",c=null,l=!1;if(t==="dry_well")if(n==="repair_well"){if(e.tickets<20)throw new Error("水票不足");e.tickets-=20,e.relics.includes("purify_pearl")?(e.tickets+=25,o="枯井湧出清泉（已持有淨水珠），轉售獲得 25 水票！"):(e.relics.push("purify_pearl"),o="修好枯井，獲得遺物「淨水珠」！")}else if(n==="explore_well")if(i()<.5){const u=r.filter(f=>f.rarity==="rare"&&ve(f,a)),d=u[Math.floor(i()*u.length)];e.deck.push({id:d.id,upgraded:!1}),o=`井底尋獲稀有卡「${d.name}」！`}else e.heroHp=Math.max(0,e.heroHp-4),l=e.heroHp<=0,o="井壁坍塌！損失 4 點生命。";else n==="leave_well"&&(o="你繞過枯井繼續前進。");else if(t==="merchant_cart")if(n==="buy_water"){if(e.tickets<30)throw new Error("水票不足");e.tickets-=30,e.nextBattleBonusWater=(e.nextBattleBonusWater||0)+2,o="購得商會清水，下一場戰鬥起始水量 +2！"}else n==="rob_water"&&(c={encounterId:"merchant_convoy",doubleTickets:!0},o="商會護衛隊迎戰！");else if(t==="drifting_crate"){if(n==="open_crate")if(i()<.5){const u=r.filter(f=>f.rarity!=="starter"&&ve(f,a)),d=u[Math.floor(i()*u.length)];e.deck.push({id:d.id,upgraded:!1}),o=`打開木箱，獲得卡牌「${d.name}」！`}else e.tickets+=25,o="打開木箱，獲得 25 水票！";else if(n==="release_crate"){const u=Math.min(4,e.heroMaxHp-e.heroHp);e.heroHp+=u,o=`放走木箱，心境平靜，回復 ${u} 點生命。`}}else if(t==="old_keeper")if(n==="listen_story"){const u=e.deck.map((d,f)=>d.upgraded?-1:f).filter(d=>d>=0);if(u.length===0)o="你的牌組已全部升級完成。";else{const d=u[Math.floor(i()*u.length)];e.deck[d].upgraded=!0;const f=r.find(m=>m.id===e.deck[d].id);o=`聽老守渠人講古，升級了「${(f==null?void 0:f.name)||e.deck[d].id}＋」！`}}else n==="invite_companion"&&(e.deck.push({id:"old_master_shen_yuan",upgraded:!1}),e.heroMaxHp=Math.max(1,e.heroMaxHp-3),e.heroHp=Math.min(e.heroHp,e.heroMaxHp),o="老渠主同行！牌組加入「老渠主・沈淵」，生命上限 -3。");else throw new Error(`Unknown event: ${t}`);return e.rngState=s,{message:o,startBattle:c,heroDied:l}}const Ia=[293.66,329.63,392,440,493.88,587.33,659.25],Aa=[0,2,3,5,4,3,2,1,0,2,4,3,2,1,0,-1],Sa=[0,2,4,5,4,2,3,1,0,4,5,6,5,4,2,1];class Ma{constructor(){this.ctx=null,this.muted=!1,this.initialized=!1,this.bgmTimer=null,this.bgmStep=0,this.bgmMode="ambient"}setBgmMode(t){const n=t==="battle"?"battle":"ambient";this.bgmMode!==n&&(this.bgmMode=n,this.bgmStep=0,!this.muted&&this.initialized&&(this.stopBgm(),this.startBgm()))}setMuted(t){this.muted=!!t,this.muted?this.stopBgm():this.initialized&&this.startBgm()}initOnFirstGesture(){if(this.initialized)return;this.initialized=!0;const t=()=>{const n=this._getOrCreateCtx();n&&n.state==="suspended"?n.resume().then(()=>{this.muted||this.startBgm()}).catch(()=>{}):this.muted||this.startBgm()};window.addEventListener("pointerdown",t,{once:!0}),window.addEventListener("touchstart",t,{once:!0,passive:!0}),window.addEventListener("touchend",t,{once:!0,passive:!0}),window.addEventListener("click",t,{once:!0}),window.addEventListener("keydown",t,{once:!0})}_getOrCreateCtx(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx}_withCtx(t){if(this.muted)return;const n=this._getOrCreateCtx();n&&(n.state==="suspended"?n.resume().then(()=>t(n)).catch(()=>{}):t(n))}startBgm(){if(this.muted||this.bgmTimer||typeof window>"u")return;const t=this.bgmMode==="battle",n=t?360:850,r=()=>{if(this.muted)return;const a=t?Sa:Aa,s=this.bgmStep,i=a[s%a.length];this.bgmStep+=1,i>=0&&this._withCtx(o=>{const c=o.currentTime,l=Ia[i],u=o.createOscillator(),d=o.createBiquadFilter(),f=o.createGain();if(u.type=t?"sawtooth":"triangle",u.frequency.setValueAtTime(l,c),d.type="lowpass",d.frequency.setValueAtTime(t?1500:1800,c),f.gain.setValueAtTime(.001,c),f.gain.linearRampToValueAtTime(t?.14:.22,c+.03),f.gain.exponentialRampToValueAtTime(.001,c+(t?.42:1.3)),u.connect(d).connect(f).connect(o.destination),u.start(c),u.stop(c+(t?.45:1.35)),t){if(s%2===0){const m=o.createOscillator(),w=o.createGain();m.type="sine",m.frequency.setValueAtTime(s%4===0?115:85,c),m.frequency.exponentialRampToValueAtTime(42,c+.16),w.gain.setValueAtTime(s%4===0?.24:.14,c),w.gain.exponentialRampToValueAtTime(.001,c+.18),m.connect(w).connect(o.destination),m.start(c),m.stop(c+.19)}}else if(s%2===1){const m=o.createOscillator(),w=o.createGain();m.type="sine",m.frequency.setValueAtTime(l*.5,c),w.gain.setValueAtTime(.001,c),w.gain.linearRampToValueAtTime(.09,c+.08),w.gain.exponentialRampToValueAtTime(.001,c+1.45),m.connect(w).connect(o.destination),m.start(c),m.stop(c+1.5)}})};r(),this.bgmTimer=window.setInterval(r,n)}stopBgm(){this.bgmTimer&&typeof window<"u"&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null)}playWater(){this._withCtx(t=>{const n=t.currentTime,r=t.createOscillator(),a=t.createGain();r.type="sine",r.frequency.setValueAtTime(320,n),r.frequency.exponentialRampToValueAtTime(760,n+.14),a.gain.setValueAtTime(.28,n),a.gain.exponentialRampToValueAtTime(.001,n+.24),r.connect(a).connect(t.destination),r.start(n),r.stop(n+.25);const s=Math.floor(t.sampleRate*.16),i=t.createBuffer(1,s,t.sampleRate),o=i.getChannelData(0);for(let d=0;d<s;d++)o[d]=(Math.random()*2-1)*(1-d/s);const c=t.createBufferSource();c.buffer=i;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(900,n),l.frequency.exponentialRampToValueAtTime(450,n+.16);const u=t.createGain();u.gain.setValueAtTime(.2,n),u.gain.exponentialRampToValueAtTime(.001,n+.16),c.connect(l).connect(u).connect(t.destination),c.start(n)})}playPaper(){this._withCtx(t=>{const n=t.currentTime,r=Math.floor(t.sampleRate*.1),a=t.createBuffer(1,r,t.sampleRate),s=a.getChannelData(0);for(let l=0;l<r;l++)s[l]=(Math.random()*2-1)*(1-l/r);const i=t.createBufferSource();i.buffer=a;const o=t.createBiquadFilter();o.type="bandpass",o.frequency.value=1600;const c=t.createGain();c.gain.setValueAtTime(.26,n),c.gain.exponentialRampToValueAtTime(.001,n+.1),i.connect(o).connect(c).connect(t.destination),i.start(n)})}playSummon(){this._withCtx(t=>{const n=t.currentTime,r=t.createOscillator(),a=t.createGain();r.type="sine",r.frequency.setValueAtTime(140,n),r.frequency.exponentialRampToValueAtTime(60,n+.16),a.gain.setValueAtTime(.32,n),a.gain.exponentialRampToValueAtTime(.001,n+.2),r.connect(a).connect(t.destination),r.start(n),r.stop(n+.21);const s=t.createOscillator(),i=t.createGain();s.type="sine",s.frequency.setValueAtTime(587.33,n+.04),i.gain.setValueAtTime(.16,n+.04),i.gain.exponentialRampToValueAtTime(.001,n+.26),s.connect(i).connect(t.destination),s.start(n+.04),s.stop(n+.28)})}playAttack(){this._withCtx(t=>{const n=t.currentTime,r=t.createOscillator(),a=t.createGain();r.type="sawtooth",r.frequency.setValueAtTime(420,n),r.frequency.exponentialRampToValueAtTime(130,n+.12),a.gain.setValueAtTime(.22,n),a.gain.exponentialRampToValueAtTime(.001,n+.14),r.connect(a).connect(t.destination),r.start(n),r.stop(n+.15)})}playDamage(){this._withCtx(t=>{const n=t.currentTime,r=t.createOscillator(),a=t.createGain();r.type="triangle",r.frequency.setValueAtTime(175,n),r.frequency.exponentialRampToValueAtTime(45,n+.18),a.gain.setValueAtTime(.36,n),a.gain.exponentialRampToValueAtTime(.001,n+.2),r.connect(a).connect(t.destination),r.start(n),r.stop(n+.21)})}playDeath(){this._withCtx(t=>{const n=t.currentTime,r=t.createOscillator(),a=t.createGain();r.type="sine",r.frequency.setValueAtTime(240,n),r.frequency.exponentialRampToValueAtTime(55,n+.34),a.gain.setValueAtTime(.3,n),a.gain.exponentialRampToValueAtTime(.001,n+.36),r.connect(a).connect(t.destination),r.start(n),r.stop(n+.38)})}playCleanse(){this._withCtx(t=>{const n=t.currentTime;[523.25,659.25,783.99].forEach((r,a)=>{const s=t.createOscillator(),i=t.createGain();s.type="sine",s.frequency.setValueAtTime(r,n+a*.05),i.gain.setValueAtTime(.2,n+a*.05),i.gain.exponentialRampToValueAtTime(.001,n+a*.05+.3),s.connect(i).connect(t.destination),s.start(n+a*.05),s.stop(n+a*.05+.32)})})}playUnlock(){this._withCtx(t=>{const n=t.currentTime;[392,493.88,587.33,783.99].forEach((r,a)=>{const s=t.createOscillator(),i=t.createGain();s.type="sine",s.frequency.setValueAtTime(r,n+a*.09),i.gain.setValueAtTime(.24,n+a*.09),i.gain.exponentialRampToValueAtTime(.001,n+a*.09+.45),s.connect(i).connect(t.destination),s.start(n+a*.09),s.stop(n+a*.09+.48)})})}}const O=new Ma,Se={north:"北渠",mid:"中渠",south:"南渠"},Ca=new Set(["attack","switch_lane_attack","attack_and_heal_core","three_blade_split","breach_charge"]);function st(e,t,n=!1){var r,a,s;if(!(!t||t.length===0)){for(const i of t)if(i.type==="WATER_DIVERTED"){O.playWater();const o=e.querySelector(`.lane-row[data-lane="${i.lane}"]`);o&&(o.classList.add("anim-water-surge"),setTimeout(()=>o.classList.remove("anim-water-surge"),n?280:540))}else if(i.type==="WATER_LEVEL_CHANGED"){const o=(i.to??0)-(i.from??0),c=e.querySelector(`.lane-row[data-lane="${i.lane}"]`);if(c&&o!==0){const l=o>0?"anim-water-surge":"anim-water-drain";o>0&&O.playWater(),c.classList.add(l),setTimeout(()=>c.classList.remove(l),n?280:540);const u=c.querySelector(".lane-controls");u&&ce(u,o>0?`💧 水位 +${o} (${i.to}/3)`:`💨 水位 ${o} (${i.to}/3)`,o>0?"water-up":"water-down")}}else if(i.type==="CARD_PLAYED"){if(O.playPaper(),(r=i.target)!=null&&r.lane){const o=e.querySelector(`.lane-row[data-lane="${i.target.lane}"]`);o&&(o.classList.add("anim-spell-cast"),setTimeout(()=>o.classList.remove("anim-spell-cast"),n?240:420))}}else if(i.type==="UNIT_SUMMONED"){O.playSummon();const o=i.side==="enemy"?`[data-enemy-unit="${i.lane}:${i.slot}"]`:`[data-player-unit="${i.lane}:${i.slot}"]`,c=e.querySelector(o);c&&(c.classList.add("anim-card-deploy"),setTimeout(()=>c.classList.remove("anim-card-deploy"),n?280:480))}else if(i.type==="UNIT_DIED"){O.playDeath();const o=i.side==="player"?`[data-player-slot="${i.lane}:${i.slot}"]`:`[data-enemy-slot="${i.lane}:${i.slot}"]`,c=e.querySelector(o);c&&(c.classList.add("anim-unit-died"),ce(c,`💀 ${i.name||"單位"} 陣亡`,"death"),setTimeout(()=>c.classList.remove("anim-unit-died"),n?450:850)),Da(e,`💀 ${Se[i.lane]||""} ${i.side==="player"?"我方":"敵方"}「${i.name||"單位"}」陣亡！`,i.side==="player"?"player":"enemy")}else if(i.type==="ENEMY_INTENT_EXECUTED"){if(Ca.has((a=i.intent)==null?void 0:a.type)){O.playAttack();const o=e.querySelector(`[data-enemy-unit="${i.lane}:${i.slot}"]`);o&&(o.classList.add("anim-lunge-left"),setTimeout(()=>o.classList.remove("anim-lunge-left"),n?240:440));const c=((s=i.intent)==null?void 0:s.targetLane)||i.lane,l=e.querySelector(`.lane-row[data-lane="${c}"]`);l&&(l.classList.add("anim-enemy-strike"),setTimeout(()=>l.classList.remove("anim-enemy-strike"),n?240:440))}}else if(i.type==="LANE_CLEANSED"){O.playCleanse();const o=e.querySelector(`.lane-row[data-lane="${i.lane}"]`);o&&(o.classList.add("anim-cleanse-aura"),setTimeout(()=>o.classList.remove("anim-cleanse-aura"),n?280:520))}else if(i.type==="LANE_POLLUTED"){O.playDamage();const o=e.querySelector(`.lane-row[data-lane="${i.lane}"]`);if(o){o.classList.add("anim-lane-polluted"),setTimeout(()=>o.classList.remove("anim-lane-polluted"),n?320:600);const c=o.querySelector(".lane-controls");c&&ce(c,"☠️ 水道受污染！","pollute")}}else if(i.type==="POLLUTION_BLOCKED"){const o=e.querySelector(`.lane-row[data-lane="${i.lane}"] .lane-controls`);o&&ce(o,"🛡 免疫污染","heal")}else if(i.type==="FLOOD_TRIGGERED"){O.playWater();const o=e.querySelector(`.lane-row[data-lane="${i.lane}"]`);o&&(o.classList.add("anim-flood-wave"),setTimeout(()=>o.classList.remove("anim-flood-wave"),n?280:550))}else if(i.type==="UNIT_ATTACKED"){O.playAttack();const o=e.querySelector(`[data-player-unit="${i.lane}:${i.slot}"]`);o&&(o.classList.add("anim-lunge-right"),setTimeout(()=>o.classList.remove("anim-lunge-right"),n?220:400))}else if(i.type==="UNIT_DAMAGED"){O.playDamage();const o=i.side==="player"?`[data-player-unit="${i.lane}:${i.slot}"]`:`[data-enemy-unit="${i.lane}:${i.slot}"]`,c=e.querySelector(o);c&&(i.source==="pollution"?(c.classList.add("anim-pollution-tick"),Ra(c),ce(c,`☠️ -${i.amount}`,"pollute-dmg"),setTimeout(()=>c.classList.remove("anim-pollution-tick"),n?300:540)):(c.classList.add("anim-hit-shake"),Xe(c),ce(c,`-${i.amount}`,"dmg"),setTimeout(()=>c.classList.remove("anim-hit-shake"),n?240:420)))}else if(i.type==="UNIT_HEALED"){const o=e.querySelector(`[data-player-unit="${i.lane}:${i.slot}"]`);o&&ce(o,`+${i.amount}`,"heal")}else if(i.type==="UNIT_BUFFED"){const o=e.querySelector(`[data-player-unit="${i.lane}:${i.slot}"]`);o&&ce(o,`+${i.hpDelta} 血`,"heal")}else if(i.type==="CORE_DAMAGED"){O.playDamage();const o=e.querySelector("[data-core-target]"),c=(o==null?void 0:o.querySelector(".portrait-frame, .core-art-wrap"))||o;o&&(o.classList.add("anim-hit-shake"),setTimeout(()=>o.classList.remove("anim-hit-shake"),n?240:420)),c&&(Xe(c),ce(c,`-${i.amount}`,"dmg"))}else if(i.type==="HERO_DAMAGED"){O.playDamage();const o=e.querySelector("[data-hero-target]"),c=(o==null?void 0:o.querySelector(".portrait-frame"))||o;o&&(o.classList.add("anim-hit-shake"),setTimeout(()=>o.classList.remove("anim-hit-shake"),n?240:420)),c&&(Xe(c),ce(c,`-${i.amount}`,"dmg"))}}}function Xe(e){const t=document.createElement("div");t.className="impact-slash",e.appendChild(t),setTimeout(()=>t.remove(),420)}function Ra(e){const t=document.createElement("div");t.className="pollution-burst",e.appendChild(t),setTimeout(()=>t.remove(),540)}function ce(e,t,n){const r=document.createElement("div");r.className=`float-num ${n}`,r.textContent=t,e.appendChild(r),setTimeout(()=>r.remove(),n==="death"?1100:580)}function Da(e,t,n){const r=e.querySelector(".battle-root")||e,a=r.querySelector(".death-toast-banner");a&&a.remove();const s=document.createElement("div");s.className=`death-toast-banner death-${n}`,s.textContent=t,r.appendChild(s),setTimeout(()=>s.remove(),1800)}function Na(e){var o,c;const t=e.find(l=>l.type==="FLOOD_TRIGGERED");if(t)return`🌊 ${Se[t.lane]||""}洪流結算 → 對${t.targetType==="core"?"敵方水閘":"敵方前排"}造成 ${t.amount} 傷`;const n=e.find(l=>l.type==="HIGH_TIDE_TRIGGERED");if(n)return`🌊 漲潮結算：全水道 +1 水，敵方水閘 -${n.coreDamage} 血`;const r=e.find(l=>l.type==="ENEMY_INTENT_EXECUTED");if(r){const l=Se[((o=r.intent)==null?void 0:o.targetLane)||r.lane]||"",u=e.find(f=>f.type==="UNIT_DAMAGED"||f.type==="HERO_DAMAGED"),d=u?`（造成 ${u.amount} 傷）`:"";return`⚔ ${l}敵方行動：${((c=r.intent)==null?void 0:c.label)||"行動"}${d}`}const a=e.find(l=>l.type==="LANE_POLLUTED");if(a)return`☠️ ${Se[a.lane]||""}遭到污染！`;const s=e.find(l=>l.type==="UNIT_DAMAGED"&&l.source==="pollution");if(s)return`☠️ ${Se[s.lane]||""}污染結算：我方單位受 ${s.amount} 傷`;const i=e.find(l=>l.type==="HERO_HEALED");return i?`💧 涓流滋養：英雄回復 +${i.amount} 血`:""}function Ha(e){const t=[];let n=[];const r=()=>{n.length>0&&(t.push(n),n=[])};for(const a of e)a.type==="ENEMY_INTENT_EXECUTED"||a.type==="FLOOD_TRIGGERED"||a.type==="HIGH_TIDE_TRIGGERED"||a.type==="LANE_POLLUTED"||a.type==="UNIT_DAMAGED"&&a.source==="pollution"||a.type==="HERO_HEALED"?(r(),n.push(a)):a.type==="TURN_STARTED"||a.type==="BATTLE_ENDED"?(r(),t.push([a])):n.push(a);return r(),t}function qa(e,t,n=!1,r,a){const s=Ha(t||[]);if(s.length<=1){st(e,t,n),a&&a();return}const i=n?220:520;let o=0;function c(){if(o>=s.length){a&&a();return}const l=s[o++],u=Na(l);r&&r(l,u),st(e,l,n);const d=u?i:Math.round(i*.45);setTimeout(c,d)}c()}function Ua(e){const t=e.parentElement;if(t&&!t.querySelector(".viewport-backdrop")){const n=document.createElement("div");n.className="viewport-backdrop",n.innerHTML=`
      <div class="vp-mist vp-mist-1"></div>
      <div class="vp-mist vp-mist-2"></div>
    `,t.insertBefore(n,e)}}function qe(){return`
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
  `}const Oa={canal_child:`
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
  `};function je(e,t="汴"){return`
    <svg class="ink-svg-art" viewBox="0 0 120 56" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="120" height="56" fill="#efe7d6"/>
      <path d="M0,26 Q28,12 58,22 T120,18 L120,56 L0,56 Z" fill="#d8cebc" opacity="0.55"/>
      ${Oa[e]||`<circle cx="60" cy="28" r="14" fill="#2b6e7d" opacity="0.35"/><text x="60" y="35" text-anchor="middle" font-size="20" fill="#a8322d" font-family="Ma Shan Zheng, serif">${t[0]}</text>`}
    </svg>
  `}const Ba={canal_child:"center 6%",blacksmith_apprentice:"center 38%",escort_guard:"center 36%",counterflow_angler:"center 36%",canal_rusher:"center 5%",night_watchman:"center 36%",old_master_shen_yuan:"center 35%",hoarder_carter:"center 42%",water_curtain:"center 45%",water_carrier:"center 40%"},Ga=new Set(["canal_apprentice","purifier_acolyte","divert_chant","clear_spring","water_curtain","flowing_swordsman","counterflow_angler","levee_mason","curtain_guard","reservoir_turtle","canal_child","heart_of_drought","counterflow_boat","traveling_doctor","purifying_rain","torrent_impact","waterwheel","flood_priest","divert_decree","nourish_earth","master_purifier","levee_colossus","all_canals_one","old_master_shen_yuan","water_carrier","blacksmith_apprentice","night_watchman","fisherman","escort_guard","mechanism_artisan","tavern_keeper","storyteller","old_apothecary","linbian_militia","pump_guardian","merchant_mercenary","canal_rusher","pollution_thrower","hoarder_carter","leech_swarm","water_thief","drought_walker","iron_gate_guard","abacus_liu","wave_turner","enemy_sluice_gate","../boss_luosandao"]);function Ke(e){return e==="epic"?'<span class="rarity-gem gem-epic" title="稀有度：史詩">✦</span>':e==="rare"?'<span class="rarity-gem gem-rare" title="稀有度：稀有">◆</span>':'<span class="rarity-gem gem-common" title="稀有度：普通">●</span>'}function ue(e){const t=e.id;if(!Ga.has(t))return e.faction==="pirate"?`
        <div class="card-art-box faction-pirate pirate-placeholder">
          <div class="pirate-placeholder-flag" aria-hidden="true">⚔</div>
          <div class="pirate-placeholder-name">${e.name}</div>
        </div>
      `:`
      <div class="card-art-box faction-${e.faction||"neutral"}">
        ${je(t,e.name)}
      </div>
    `;const n=t.startsWith("../")?`./assets/${t.slice(3)}.webp`:`./assets/cards/${t}.webp`,r=Ba[t]||"",a=je(t,e.name).replace(/"/g,"&quot;");return`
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
  `}let it=!1;function Ue(){return!!(document.fullscreenElement||document.webkitFullscreenElement||it)}function Qt(e){const t=document.getElementById("fs-toast");t&&t.remove();const n=document.createElement("div");n.id="fs-toast",n.className="fs-toast",n.textContent=e,document.body.appendChild(n),setTimeout(()=>n.remove(),3600)}function Ge(){const t=Ue()?"退出全螢幕":"全螢幕",n=document.getElementById("btn-home-fullscreen"),r=document.getElementById("btn-battle-fullscreen");n&&(n.textContent=t),r&&(r.textContent=t)}async function bn(){const e=document.documentElement,t=!!(e.requestFullscreen||e.webkitRequestFullscreen);if(Ue()){if(document.fullscreenElement||document.webkitFullscreenElement)try{document.exitFullscreen?await document.exitFullscreen():document.webkitExitFullscreen&&document.webkitExitFullscreen()}catch{}it=!1,document.body.classList.remove("pseudo-fullscreen"),window.dispatchEvent(new Event("resize")),Ge();return}if(t)try{e.requestFullscreen?await e.requestFullscreen({navigationUI:"hide"}):e.webkitRequestFullscreen&&e.webkitRequestFullscreen(),Ge();return}catch{}it=!0,document.body.classList.add("pseudo-fullscreen"),window.scrollTo(0,1),window.dispatchEvent(new Event("resize")),Ge(),/iP(hone|ad|od)/i.test(navigator.userAgent)&&!window.navigator.standalone?Qt("iPhone Safari 無法直接隱藏網址列；點瀏覽器「分享 ⬆」→「加入主畫面」即可真正全螢幕遊玩！"):t||Qt("已切換為滿版模式（按「退出全螢幕」可還原）")}async function Ie(){if(Ue())return;const e=document.documentElement;try{e.requestFullscreen?await e.requestFullscreen({navigationUI:"hide"}):e.webkitRequestFullscreen&&e.webkitRequestFullscreen()}catch{}}function Pa(e){let r=0,a=0,s=null;function i(l=!1){const u=window.visualViewport,d=u&&Math.abs((u.scale||1)-1)<.02,f=Math.round((d?u.width:window.innerWidth)||1280),m=Math.round((d?u.height:window.innerHeight)||720);if(!l&&Math.abs(f-r)<4&&Math.abs(m-a)<4)return;r=f,a=m;const v=window.matchMedia("(pointer: coarse)").matches&&f>m&&m<=640,y=m>f&&f<=640,p=y?600:v?Math.max(1280,Math.min(1680,Math.round(720*(f/m)))):1280,_=y?Math.max(820,Math.round(600*(m/f))):720;e.classList.toggle("stage-portrait",y),e.classList.toggle("stage-mobile-landscape",v),e.style.width=`${p}px`,e.style.height=`${_}px`;const h=Math.max(.2,Math.min(f/p,m/_));e.style.transform=`scale(${h})`,Ge()}function o(l=!1){s&&cancelAnimationFrame(s),s=requestAnimationFrame(()=>{s=null,i(l)})}function c(){i(!0),setTimeout(()=>i(!0),150),setTimeout(()=>i(!0),380)}window.addEventListener("resize",()=>o(!1)),window.addEventListener("orientationchange",c),document.addEventListener("fullscreenchange",()=>i(!0)),document.addEventListener("webkitfullscreenchange",()=>i(!0)),window.visualViewport&&window.visualViewport.addEventListener("resize",()=>o(!1)),i(!0)}const Yt=[{title:"教學 1/4：看敵人意圖與乾涸懲罰",text:"敵人頭上的紅色標籤會提前顯示下回合行動（例如攻擊哪條水道或截水）。注意：敵人所在水道若水位為 0（乾涸），其攻擊力會 +1！"},{title:"教學 2/4：分水系統與水位效果",text:"點「分水 (-1水)」可讓水位 +1（上限 3）：1 涓流（敵攻後我方回 1 血，不衰減）、2 暢流（我方攻 +1 且進場單位卡費 -1，不衰減）、3 洪流（打敵前排 3 傷／空渠打水閘 2 傷，結算後降回 1）。"},{title:"教學 3/4：出牌、暢流減費與放大檢視",text:"水量共用於出牌與分水：先將水道升至 2（暢流），再打進該水道的單位卡可減 1 費！點手牌後再點亮起的目標即可施放（無須選目標的法術會直接發動）；手機／平板長按卡片（或點卡片上的 ⓘ、電腦按右鍵）可全螢幕放大查看完整說明！"},{title:"教學 4/4：單位攻擊、陣亡與漲潮破局",text:"單位召喚當回合會「整備中」（速攻除外），下回合亮綠框後點選即可攻擊同水道敵人或水閘。建築卡亦可置於前排阻擋敵方攻擊；單位陣亡後本場戰鬥會直接離場（不回棄牌堆），下場戰鬥恢復完整牌組。拖至第 9 回合會觸發「漲潮」，每回合全水道 +1 水並對敵方水閘造成遞增傷害！"}];function gn(e,t=()=>{}){const n=e.querySelector(".tutorial-bubble");n&&n.remove();let r=0;const a=document.createElement("div");a.className="tutorial-bubble";function s(){a.remove(),t()}function i(){const o=Yt[r],c=r===0,l=r===Yt.length-1;a.innerHTML=`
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
    `,a.querySelector("#btn-tut-close").addEventListener("click",s),a.querySelector("#btn-tut-skip").addEventListener("click",s),a.querySelector("#btn-tut-prev").addEventListener("click",()=>{r>0&&(r-=1,i())}),a.querySelector("#btn-tut-next").addEventListener("click",()=>{l?s():(r+=1,i())})}i(),e.appendChild(a)}const Kt={順流:"所在水道水位 ≥ 2 時發動額外效果。",逆流:"所在水道水位 ＝ 0 時發動額外效果。",蓄水:"死亡時返還指定水量。",淨化:"解除水道污染狀態。",遠程:"可攻擊任意水道的敵方前排或核心。",保留:"回合結束時不會被棄掉。",速攻:"召喚當回合即可進行攻擊。",建築卡:"佔據我方站位格，不能攻擊但可被敵人攻擊，適用水位效果。",戰吼:"召喚進場時立即觸發效果。"},Va="0 乾涸：敵攻 +1（逆流發動）｜1 涓流：敵攻後我方回復 1（不衰減）｜2 暢流：我方攻 +1、單位卡費 -1（不衰減）｜3 洪流：打敵前排 3（空渠核心 2），結算後降回 1";function ja(e,t,n=null){if(!e)return"";let r="";switch(t&&t.waterLevel===0&&((n==null?void 0:n.enemyId)==="drought_walker"?r=`（基礎 ${n.atk} + 全域乾涸 +1 + 乾涸行者被動 +2 = ${e.value}）`:n?r=`（基礎 ${n.atk} + 全域乾涸 +1 = ${e.value}）`:r="（含敵方乾涸 +1）"),e.type){case"attack":return`攻擊 ${F[e.targetLane]} 我方前排（空渠則打英雄）造成 ${e.value} 點傷害${r}`;case"steal_water":return`截水：使 ${F[e.targetLane]} 水位 -${e.value}`;case"pollute":return`污染：使 ${F[e.targetLane]} 水位效果失效並於回合結束扣我方單位 1 血`;case"summon":return`召喚新敵方單位進 ${F[e.targetLane]}（滿格則改召其他水道）`;case"raise_price":return"漲價：下回合玩家所有手牌費用 +1";case"switch_lane_attack":return`換渠突襲：移動至 ${F[e.targetLane]} 並造成 ${e.value} 點傷害${r}`;case"attack_and_heal_core":return`攻擊造成 ${e.value} 點傷害${r}並回復敵方核心 ${e.heal} 點生命`;case"guard":return"守衛：所在水道敵方單位受到傷害 -1";case"three_blade_split":return`三刀分流：對三條水道我方前排各造成 ${e.unitDmg} 點傷害（空渠打英雄 ${e.heroDmg} 點）`;case"sever_river":return`截江：將 ${F[e.targetLane]} 水位歸零，羅三刀回復等同被截水位的生命`;case"summon_lackeys":return`召嘍囉：於 ${(e.targetLanes||[]).map(a=>F[a]).join("、")} 各召喚 1 名偷水賊`;case"breach_charge":return`決堤衝鋒：對英雄造成「乾涸水道數 × 2${e.bonus?" + 1":""}」點傷害（三渠有水則無傷）`;default:return e.label||""}}const Ae={combat:"戰鬥攻擊",unit_attack:"單位攻擊",enemy_attack:"敵方攻擊",flood:"洪流結算",flood_priest:"洪流祭司",high_tide:"漲潮破局",pollution:"污染扣血",trickle:"涓流回血",hero_skill:"英雄技能",spell:"法術效果",boss_split:"三刀分流",breach_charge:"決堤衝鋒",sever_river:"截江回血",reservoir_keyword:"蓄水返還",master_purifier:"清渠大師"};function Fa(e){if(e.result)return!1;if(e.pendingDiscard>0||(e.water>=1||e.freeDivertsLeft>0)&&C.some(a=>e.lanes[a].waterLevel<We)||!e.hero.skillUsedThisTurn&&e.water>=pt(e))return!0;for(const a of C){const s=e.lanes[a];for(const i of["downstream","upstream"])if(Re(s.playerSlots[i],s))return!0}const n=C.some(a=>!e.lanes[a].playerSlots.downstream||!e.lanes[a].playerSlots.upstream),r=C.some(a=>e.lanes[a].enemySlots.downstream||e.lanes[a].enemySlots.upstream);for(const a of e.hand){if(a.type==="unit"){if(C.some(i=>(!e.lanes[i].playerSlots.downstream||!e.lanes[i].playerSlots.upstream)&&ge(e,a,i)<=e.water))return!0;continue}if(!(ge(e,a)>e.water)&&!(a.type==="building"&&!n)&&!(a.type==="spell"&&a.effects.some(s=>s.target==="enemy_unit")&&!r))return!0}return!1}function zt(e,t,n={name:"沈清",skillName:"淨渠"}){const r=[];for(const a of t)switch(a.type){case"CARD_PLAYED":r.push(`[第${e}回] 出牌「${a.cardName||""}」（花費 ${a.cost} 水${a.discounted?"，暢流減費 -1":""}）`);break;case"HIGH_TIDE_WARNING":r.push(`[第${a.turn}回] ⚠ 汛期將至：下回合起每回合全水道 +1 水且敵方水閘受漲潮傷害！`);break;case"HIGH_TIDE_TRIGGERED":r.push(`[第${a.turn}回] 🌊 漲潮結算：全水道水位 +1，敵方水閘受到 ${a.coreDamage} 點漲潮傷害`);break;case"UNIT_SUMMONED":r.push(`[第${e}回] ${a.side==="player"?"我方":"敵方"}召喚「${a.name}」進駐 ${F[a.lane]}`);break;case"WATER_DIVERTED":r.push(`[第${e}回] ${F[a.lane]} 分水${a.free?"（免費）":"（-1水）"} → 水位 ${a.newLevel}`);break;case"WATER_LEVEL_CHANGED":r.push(`[第${e}回] ${F[a.lane]} 水位變化：${a.from} → ${a.to}`);break;case"HERO_SKILL_USED":r.push(`[第${e}回] ${n.name}施放「${n.skillName||"淨渠"}」於 ${F[a.lane]}（花費 ${a.cost} 水）`);break;case"UNIT_ATTACKED":r.push(`[第${e}回] ${F[a.lane]} 我方單位攻擊 → 預估傷害 ${a.damage}`);break;case"FLOOD_TRIGGERED":r.push(`[第${e}回] ${F[a.lane]} 洪流結算 → 對${a.targetType==="core"?"敵方水閘":"敵方前排"}造成 ${a.amount} 傷`);break;case"UNIT_DAMAGED":r.push(`[第${e}回] ${F[a.lane]} ${a.side==="player"?"我方":"敵方"}單位受傷 -${a.amount}（${Ae[a.source]||a.source}），剩 ${a.remainingHp} 血`);break;case"UNIT_HEALED":r.push(`[第${e}回] ${F[a.lane]} ${a.side==="player"?"我方":"敵方"}單位回復 +${a.amount}（${Ae[a.source]||a.source}），現 ${a.remainingHp} 血`);break;case"UNIT_BUFFED":r.push(`[第${e}回] ${F[a.lane]} 我方單位生命上限與當前生命 +${a.hpDelta}`);break;case"CORE_DAMAGED":r.push(`[第${e}回] 敵方水閘受傷 -${a.amount}（${Ae[a.source]||a.source}），剩 ${a.remainingHp} 血`);break;case"HERO_DAMAGED":r.push(`[第${e}回] ${n.name}受傷 -${a.amount}（${Ae[a.source]||a.source}），剩 ${a.remainingHp} 血`);break;case"HERO_HEALED":r.push(`[第${e}回] ${n.name}回復 +${a.amount} 血，現 ${a.remainingHp} 血`);break;case"LANE_POLLUTED":r.push(`[第${e}回] ${F[a.lane]} 遭到污染（水位效果失效，回合末扣我方 1 血）`);break;case"LANE_CLEANSED":r.push(`[第${e}回] ${F[a.lane]} 已淨化，恢復正常水流`);break;case"WATER_GAINED":r.push(`[第${e}回] 獲得 +${a.amount} 點水量（${Ae[a.source]||a.source}）`);break;case"UNIT_DIED":r.push(`[第${e}回] 💀 ${F[a.lane]} ${a.side==="player"?"我方":"敵方"}「${a.name||"單位"}」陣亡`);break;case"PRICE_RAISED":r.push(`[第${e}回] 算盤劉漲價：下回合所有手牌費用 +${a.amount}`);break;case"TURN_STARTED":r.push(`--- 第 ${a.turn} 回合開始（水量 ${a.water}） ---`);break}return r}function Wa(e,t,n,r){let a=t,s=null,i=null,o=!1;const c=[`--- 第 ${a.turn} 回合開始（水量 ${a.water}） ---`];let l="請出牌、分水或點擊已就緒的單位進行攻擊。",u=!1,d=JSON.parse(JSON.stringify(a)),f=c.length,m=!1,w=new Set;O.setBgmMode("battle"),r&&r(a);function v(b,M,T){var H,g,k,D,P,N,U,S,I,B,Y;for(const $ of M)if($.type==="WATER_LEVEL_CHANGED"&&b.lanes[$.lane])b.lanes[$.lane].waterLevel=$.to;else if($.type==="LANE_POLLUTED"&&b.lanes[$.lane])b.lanes[$.lane].polluted=!0;else if($.type==="LANE_CLEANSED"&&b.lanes[$.lane])b.lanes[$.lane].polluted=!1;else if($.type==="LANE_POLLUTED"&&b.lanes[$.lane])b.lanes[$.lane].polluted=!0;else if($.type==="HERO_DAMAGED"||$.type==="HERO_HEALED")b.hero.hp=$.remainingHp;else if($.type==="CORE_DAMAGED"||$.type==="CORE_HEALED")b.enemyCore.hp=$.remainingHp;else if($.type==="UNIT_DAMAGED"||$.type==="UNIT_HEALED"){const L=$.side==="player"?(H=b.lanes[$.lane])==null?void 0:H.playerSlots:(g=b.lanes[$.lane])==null?void 0:g.enemySlots;L!=null&&L[$.slot]&&(L[$.slot].hp=$.remainingHp)}else if($.type==="UNIT_DIED"){const L=$.side==="player"?(k=b.lanes[$.lane])==null?void 0:k.playerSlots:(D=b.lanes[$.lane])==null?void 0:D.enemySlots;L&&(L[$.slot]=null)}else if($.type==="UNIT_MOVED"){const L=$.side==="player"?(P=b.lanes[$.fromLane])==null?void 0:P.playerSlots:(N=b.lanes[$.fromLane])==null?void 0:N.enemySlots,V=$.side==="player"?(U=b.lanes[$.toLane])==null?void 0:U.playerSlots:(S=b.lanes[$.toLane])==null?void 0:S.enemySlots;L&&V&&L[$.fromSlot]&&(V[$.toSlot]=L[$.fromSlot],L[$.fromSlot]=null)}else if($.type==="UNIT_SUMMONED"&&$.side==="enemy"){const L=(B=(I=T.lanes[$.lane])==null?void 0:I.enemySlots)==null?void 0:B[$.slot];(Y=b.lanes[$.lane])!=null&&Y.enemySlots&&(b.lanes[$.lane].enemySlots[$.slot]=L?JSON.parse(JSON.stringify(L)):{enemyId:$.enemyId,name:$.name,hp:4,maxHp:4,atk:2})}else $.type==="WATER_GAINED"?b.water+=$.amount:$.type==="PRICE_RAISED"?b.nextTurnCostModifier=(b.nextTurnCostModifier||0)+$.amount:$.type==="TURN_STARTED"?(b.turn=$.turn,b.water=$.water):$.type==="BATTLE_ENDED"&&(b.result=$.result)}function y(b){if(!u)try{const M=a.turn,T=a,H=na(a,b),g=H.state;s=null;const k=re();if(b.type==="END_TURN"){u=!0;const P=JSON.parse(JSON.stringify(T));a=P,l="回合結束，依序結算效果與敵方行動…",h(),qa(e,H.events,k.fastEnemyTurn,(N,U)=>{v(P,N,g);const S=zt(M,N,a.hero);S.length>0&&c.push(...S),U&&(l=U),h()},()=>{a=g,d=JSON.parse(JSON.stringify(g)),f=c.length,m=!1,u=!1,l=p(H.events)||l,r&&r(a),h()});return}a=g,m=!0;const D=zt(M,H.events,a.hero);D.length>0&&c.push(...D),l=p(H.events)||l,a.pendingDiscard>0&&(l=`請點選 ${a.pendingDiscard} 張手牌棄掉。`),r&&r(a),h(),st(e,H.events,k.fastEnemyTurn)}catch(M){l=`無法執行：${M.message}`,h()}}function p(b){if(!b.length)return"";const M=b.find(N=>N.type==="BATTLE_ENDED");if(M)return M.result==="victory"?"擊破敵方水閘，勝利！":"英雄生命歸零，戰敗！";const T=b.find(N=>N.type==="TURN_STARTED");if(T)return`第 ${T.turn} 回合開始，獲得 ${T.water} 點水量`;const H=b.find(N=>N.type==="WATER_DIVERTED");if(H)return`${F[H.lane]} 分水完成，水位 ${H.newLevel}`;const g=b.find(N=>N.type==="HERO_SKILL_USED");if(g)return`施放「${a.hero.skillName||"淨渠"}」於 ${F[g.lane]}`;const k=b.find(N=>N.type==="UNIT_ATTACKED");if(k)return`單位攻擊造成 ${k.damage} 點傷害`;const D=b.find(N=>N.type==="UNIT_SUMMONED");return D?`召喚「${D.name}」至 ${F[D.lane]}`:b.find(N=>N.type==="CARD_PLAYED")?"已施放法術牌。":""}function _(b){if(b.type==="unit"||b.type==="building")return"empty_player_slot";const M=b.effects[0];return M?M.target==="selected_lane"||M.target==="selected_lane_friendly_units"?"lane":M.type==="water_level_two_lanes"?"two_lanes":M.target==="enemy_unit"?"enemy_unit":M.target==="hero_or_friendly_unit"?"hero_or_friendly_unit":"none":"none"}function h(){const b=(s==null?void 0:s.mode)==="card"?a.hand[s.handIndex]:null,M=b?_(b):null,T=(s==null?void 0:s.mode)==="attack"?sn(a,s.lane,s.slot):[],H=M==="hero_or_friendly_unit",g=T.some(S=>S.type==="enemy_core"),k=pt(a),D=a.freeDivertsLeft>0,P=re(),N=!a.result&&!Fa(a),U=!a.hero.skillUsedThisTurn&&a.water>=k&&!a.result&&a.pendingDiscard===0;e.innerHTML=`
      <div class="battle-root">
        ${qe()}
        <header class="top-bar">
          <div class="title">《分水汴》</div>
          <div class="turn-info">第 ${a.turn} 回合</div>
          ${a.turn===8?'<div class="tide-warning-tag">⚠ 汛期將至</div>':a.turn>=9?`<div class="tide-active-tag">🌊 漲潮中 (水閘-${a.turn-8})</div>`:""}
          <div class="status-msg">${l}</div>
          ${a.cardCostModifier>0?`<div class="price-raise-tag">漲價：本回卡費 +${a.cardCostModifier}</div>`:""}
          ${D?`<div class="free-divert-tag">免費分水剩 ${a.freeDivertsLeft} 次</div>`:""}
          <button class="btn" id="btn-reset-turn" title="還原本回合所有出牌、分水與攻擊" ${!m||u||a.result?"disabled":""}>重置本回</button>
          <button class="btn ${o?"primary":""}" id="btn-toggle-log">戰況紀錄 (${c.length}) ${o?"▴":"▾"}</button>
          <button class="btn" id="btn-open-tutorial" title="開啟教學說明">教學</button>
          <button class="btn" id="btn-battle-fullscreen" title="切換全螢幕">${Ue()?"退出全螢幕":"全螢幕"}</button>
          <button class="btn" id="btn-toggle-speed" title="切換敵方回合動畫速度">${P.fastEnemyTurn?"敵回：加速":"敵回：正常"}</button>
          <button class="btn" id="btn-toggle-mute" title="切換音效靜音">${P.muted?"靜音中":"音效開"}</button>
          <button class="btn" data-view-pile="all">牌組 (${a.drawPile.length+a.hand.length+a.discardPile.length})</button>
          <button class="btn danger" id="btn-retreat" title="放棄本輪並前往結算" ${a.result?"disabled":""}>撤退</button>
        </header>

        ${o?`
          <div class="battle-log-drawer">
            <div class="log-drawer-header">
              <strong>戰況計算過程紀錄</strong>
              <button class="btn" id="btn-close-log">收合</button>
            </div>
            <div class="log-drawer-body">
              ${c.slice().reverse().map(S=>`<div class="log-line">${S}</div>`).join("")}
            </div>
          </div>
        `:""}

        <div class="arena">
          <aside class="side-panel hero-panel ${a.hero.faction==="pirate"?"hero-pirate":""} ${H?"targetable":""}" data-hero-target>
            <div class="panel-label">我方水庫（英雄）</div>
            <div class="portrait-frame">
              ${a.hero.faction==="pirate"?'<div class="pirate-hero-emblem" title="水上漂・江小魚"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d="M12 40 V8 M12 9 L38 14 L30 21 L38 28 L12 29" fill="rgba(255,235,220,0.22)" stroke="#fff5eb" stroke-width="2.5" stroke-linejoin="round"/></svg><span>江小魚</span></div>':`<img class="hero-portrait" src="./assets/hero_shenqing.webp" alt="${a.hero.name}" />`}
            </div>
            <div class="entity-name">${a.hero.name}</div>
            <div class="hp-bar">生命：${a.hero.hp} / ${a.hero.maxHp}</div>
            <div class="water-pool">水量：<span>${a.water}</span> / ${Math.max(a.maxWater,a.water)}</div>
            <button
              class="btn hero-skill-btn ${U?"hero-skill-ready":""} ${(s==null?void 0:s.mode)==="hero_skill"?"selected":""}"
              data-hero-skill
              ${U?"":"disabled"}
            >
              ${a.hero.faction==="pirate"?"截流":"淨渠"} (${k}水)${a.hero.skillUsedThisTurn?" [已用]":""}
            </button>
            <div class="hint-small">${a.hero.faction==="pirate"?"指定水道水位 -1；若因此乾涸對敵水閘造成 1 傷":"淨化一條水道並回復該渠我方單位 1 血"}</div>
            <div class="water-legend-mini">
              <div><strong>0 乾涸</strong>：敵攻 +1</div>
              <div><strong>1 涓流</strong>：敵攻後回1</div>
              <div><strong>2 暢流</strong>：攻+1 費-1</div>
              <div><strong>3 洪流</strong>：打3(核2)→1</div>
            </div>
          </aside>

          <main class="lanes-container">
            ${C.map(S=>{var $;const I=a.lanes[S],B=M==="lane"||M==="two_lanes"||(s==null?void 0:s.mode)==="hero_skill"||(s==null?void 0:s.mode)==="rope_dest"&&s.validLanes.includes(S),Y=(s==null?void 0:s.mode)==="card"&&(($=s.pickedLanes)==null?void 0:$.includes(S));return`
                <div class="lane-row water-lv-${I.waterLevel} ${I.polluted?"polluted":""} ${B?"lane-targetable":""} ${Y?"selected":""}" data-lane="${S}">
                  <div class="lane-controls">
                    <div class="lane-name">${F[S]}</div>
                    <div class="water-meter" title="${Va}">
                      ${[1,2,3].map(L=>`<span class="pip ${I.waterLevel>=L?"filled":""}"></span>`).join("")}
                      <span class="water-num">${I.waterLevel}/3 (${qn(I.waterLevel)})</span>
                    </div>
                    ${I.polluted?'<div class="polluted-tag">污染</div>':""}
                    <button
                      class="btn divert-btn"
                      data-divert="${S}"
                      ${a.water<1&&!D||I.waterLevel>=We||a.result||a.pendingDiscard>0?"disabled":""}
                    >
                      ${D?"分水 (免費)":"分水 (-1水)"}
                    </button>
                  </div>

                  <div class="slots-group player-slots">
                    ${["upstream","downstream"].map(L=>A(S,L,I,M,b)).join("")}
                  </div>

                  <div class="lane-divider">→</div>

                  <div class="slots-group enemy-slots">
                    ${["downstream","upstream"].map(L=>R(S,L,I,T,M)).join("")}
                  </div>
                </div>
              `}).join("")}
          </main>

          <aside class="side-panel core-panel ${g?"targetable":""}" data-core-target>
            <div class="panel-label">敵方目標</div>
            ${Object.values(a.lanes).some(S=>{var I,B;return((I=S.enemySlots.downstream)==null?void 0:I.enemyId)==="luo_sandao"||((B=S.enemySlots.upstream)==null?void 0:B.enemyId)==="luo_sandao"})?'<div class="portrait-frame"><img class="hero-portrait boss-portrait" src="./assets/boss_luosandao.webp" alt="羅三刀" /></div>':`<div class="core-art-wrap">${ue({id:"enemy_sluice_gate",name:"敵方水閘",faction:"pirate"})}</div>`}
            <div class="entity-name">${a.enemyCore.name}</div>
            <div class="hp-bar enemy-hp">水閘血量：${a.enemyCore.hp} / ${a.enemyCore.maxHp}</div>
            <div class="hint-small">${Object.values(a.lanes).some(S=>{var I,B;return((I=S.enemySlots.downstream)==null?void 0:I.enemyId)==="luo_sandao"||((B=S.enemySlots.upstream)==null?void 0:B.enemyId)==="luo_sandao"})?"擊破水閘即獲勝；中渠有羅三刀鎮守須先擊破，北／南空渠可直接打閘。":"擊破水閘即獲勝；空渠時可直接攻擊水閘。"}</div>
            ${Object.values(a.lanes).some(S=>{var I,B;return((I=S.enemySlots.downstream)==null?void 0:I.enemyId)==="luo_sandao"||((B=S.enemySlots.upstream)==null?void 0:B.enemyId)==="luo_sandao"})?a.enemyCore.hp<=12?'<div class="boss-rage-hint active">🔥 狂暴生效中！三刀／決堤傷害 +1</div>':'<div class="boss-rage-hint">水閘 ≤12 血時羅三刀狂暴（三刀／決堤傷 +1）</div>':""}
          </aside>
        </div>

        <footer class="bottom-bar">
          <button class="pile-box pile-btn" data-view-pile="draw" title="點擊查看抽牌堆">抽牌堆<br/><strong>${a.drawPile.length}</strong></button>
          <div class="hand-center-wrap">
            <div class="hand-inspect-hint">💡 長按卡片可以放大查看完整說明（電腦可按右鍵或點 ⓘ）</div>
            <div class="hand-row">
            ${(()=>{let S=0;return a.hand.map((I,B)=>{const Y=(s==null?void 0:s.mode)==="card"&&s.handIndex===B,$=a.pendingDiscard>0,L=!u&&!w.has(I.instanceId),V=L?Math.min(S++,6)*55:0,G=ge(a,I,null),Z=I.type==="unit"?Math.min(...C.filter(X=>!a.lanes[X].playerSlots.downstream||!a.lanes[X].playerSlots.upstream).map(X=>ge(a,I,X)),G):G,K=$||a.water>=Z&&!a.result,te=I.type==="unit"&&Z<G,me=(I.keywords||[]).map(X=>Kt[X]?`${X}：${Kt[X]}`:X).join("｜");return`
                  <button
                    class="card rarity-${I.rarity} type-${I.type} ${Y?"selected":""} ${$?"targetable":""} ${K?"":"unaffordable"} ${L?"anim-card-drawn":""}"
                    data-card-index="${B}"
                    data-card-id="${I.id}"
                    data-card-upgraded="${I.upgraded?"1":"0"}"
                    title="${me?`${me}｜`:""}點擊或右鍵查看詳細說明"
                    data-affordable="${K?"1":"0"}"
                    ${L?`style="animation-delay:${V}ms;"`:""}
                  >
                    <div class="card-top">
                      <span class="card-cost ${G>I.cost?"cost-increased":te?"cost-discounted":""}">
                        ${te?`${Z}~${G}水`:`${G}水`}
                      </span>
                      <span class="card-type-badge badge-${I.type}">${I.type==="unit"?"單位":I.type==="building"?"建築":"法術"}</span>
                      <span class="inspect-mini-btn" data-inspect-btn title="查看完整說明">ⓘ</span>
                    </div>
                    ${ue(I)}
                    <div class="card-name">${I.name}${I.upgraded?"＋":""}</div>
                    <div class="card-text">${I.text}</div>
                    <div class="card-stats stats-${I.type}">
                      ${I.type==="unit"?`攻 ${I.atk} ／ 血 ${I.hp}`:I.type==="building"?`⛩ 耐久 ${I.hp}`:"✦ 即時法術"}
                    </div>
                  </button>
                `}).join("")})()}
            </div>
          </div>
          <button class="pile-box pile-btn" data-view-pile="discard" title="點擊查看棄牌堆">棄牌堆<br/><strong>${a.discardPile.length}</strong></button>
          <button class="btn end-turn-btn ${N?"end-turn-highlight":""}" data-end-turn ${a.result||a.pendingDiscard>0?"disabled":""}>
            結束回合${N?"<br/><small>無可執行動作</small>":""}
          </button>
        </footer>

        ${W()}

        ${a.result?`
          <div class="overlay">
            <div class="modal">
              <h2>${a.result==="victory"?"戰鬥勝利！":"戰鬥失敗"}</h2>
              <p>${a.result==="victory"?"成功擊破敵方水閘。":`${a.hero.name}生命歸零。`}</p>
              <button class="btn primary" data-battle-continue>${a.result==="victory"?"領取獎勵":"返回主畫面"}</button>
            </div>
          </div>
        `:""}
      </div>
    `,u||(w=new Set(a.hand.map(S=>S.instanceId))),E()}function A(b,M,T,H,g){var I;const k=T.playerSlots[M],D=M==="upstream"?"上游":"下游(前)";if(!k){const B=g?ge(a,g,b):null,Y=B===null||a.water>=B,$=H==="empty_player_slot"&&Y,L=(g==null?void 0:g.type)==="unit"&&!T.polluted&&T.waterLevel>=2;return`
        <div class="slot empty ${$?"targetable":""}" data-player-slot="${b}:${M}">
          <span class="slot-label">${D}</span>
          <span class="slot-empty-text">${$?L?`暢流 ${B}水 (-1)`:`${B}水 召喚`:"空位"}</span>
        </div>
      `}const P=Re(k,T)&&!a.result&&a.pendingDiscard===0,N=(s==null?void 0:s.mode)==="attack"&&s.lane===b&&s.slot===M,U=H==="hero_or_friendly_unit",S=ht(k,T,a);return`
      <div
        class="slot unit player-unit ${P?"ready":""} ${N?"selected":""} ${U?"targetable":""}"
        data-player-unit="${b}:${M}"
        data-card-id="${k.cardId}"
        title="右鍵或點 ⓘ 查看單位詳細說明"
      >
        <span class="inspect-mini-btn slot-inspect-btn" data-inspect-btn title="查看完整說明">ⓘ</span>
        ${ue({id:k.cardId,name:k.name,faction:k.faction||((I=a.hero)==null?void 0:I.faction)||"purifier"})}
        <div class="unit-name">${k.name}</div>
        <div class="unit-stats">${k.type==="building"?"建築":`攻 ${S}`} / 血 ${k.hp}/${k.maxHp}</div>
        <div class="unit-state">${k.type==="building"?"建築物":P?"可攻擊":k.hasAttacked?"已攻擊":S<=0&&!k.summonedThisTurn?"無攻擊力":"整備中"}</div>
      </div>
    `}function R(b,M,T,H,g){const k=T.enemySlots[M],D=M==="downstream"?"前排":"後排";if(!k)return`
        <div class="slot empty enemy-empty" data-enemy-slot="${b}:${M}">
          <span class="slot-label">${D}</span>
          <span class="slot-empty-text">空位</span>
        </div>
      `;const P=H.some($=>$.type==="enemy_unit"&&$.lane===b&&$.slot===M),N=g==="enemy_unit",U=k.intent?a.lanes[k.intent.targetLane]:null;let S=k.intent;if(k.intent&&(k.intent.type==="attack"||k.intent.type==="switch_lane_attack"||k.intent.type==="attack_and_heal_core")){const $=Le(k,U);S={...k.intent,value:$,label:k.intent.type==="attack"?`攻擊 ${$}`:k.intent.type==="switch_lane_attack"?`換渠突襲 ${$}`:`攻擊 ${$} / 回核 ${k.intent.heal}`}}const I=S?`${S.label}${S.type==="steal_water"||S.type==="pollute"?` (${F[S.targetLane]})`:""}`:"",B=k.enemyId==="luo_sandao"?"../boss_luosandao":k.enemyId,Y=ja(S,U,k);return`
      <div
        class="slot unit enemy-unit ${P||N?"targetable":""}"
        data-enemy-unit="${b}:${M}"
        data-enemy-id="${k.enemyId}"
        title="${Y}｜右鍵或點 ⓘ 查看敵人詳情"
      >
        <div class="intent-badge" title="${Y}">${I}</div>
        <span class="inspect-mini-btn slot-inspect-btn" data-inspect-btn title="查看敵人詳情">ⓘ</span>
        ${ue({id:B,name:k.name,faction:k.faction||"pirate"})}
        <div class="unit-name">${k.name}</div>
        <div class="unit-stats">攻 ${k.atk} / 血 ${k.hp}/${k.maxHp}</div>
      </div>
    `}function W(){if(!i)return"";const b=i==="draw"?"抽牌堆":i==="discard"?"棄牌堆":"本場牌組",M=i==="draw"?a.drawPile:i==="discard"?a.discardPile:[...a.drawPile,...a.hand,...a.discardPile];return`
      <div class="overlay">
        <div class="modal modal-wide">
          <h3>${b}（共 ${M.length} 張）</h3>
          <div class="deck-pick-grid">
            ${M.length===0?"<p>目前沒有卡牌</p>":M.map(T=>`
                  <div class="pile-card-item" data-card-id="${T.id}" data-card-upgraded="${T.upgraded?"1":"0"}" title="右鍵查看詳細說明">
                    <strong>${T.name}${T.upgraded?"＋":""}</strong> (${T.cost}水)
                    <div class="pile-card-text">${T.text}</div>
                  </div>
                `).join("")}
          </div>
          <button class="btn primary" id="btn-close-pile">關閉</button>
        </div>
      </div>
    `}function E(){var M,T,H,g,k,D,P,N,U,S,I,B,Y,$;e.querySelectorAll("[data-divert]").forEach(L=>{L.addEventListener("click",V=>{V.stopPropagation(),y({type:"DIVERT_WATER",lane:L.dataset.divert})})}),(M=e.querySelector("[data-hero-skill]"))==null||M.addEventListener("click",()=>{s=(s==null?void 0:s.mode)==="hero_skill"?null:{mode:"hero_skill"},l=s?`請點選要施放「${a.hero.skillName||"淨渠"}」的水道。`:"已取消選擇。",h()});function b(L){if((s==null?void 0:s.mode)==="hero_skill")return y({type:"USE_HERO_SKILL",lane:L}),!0;if((s==null?void 0:s.mode)==="rope_dest")return s.validLanes.includes(L)?(y({type:"PLAY_CARD",handIndex:s.handIndex,target:{type:"enemy_unit",lane:s.enemyLane,slot:s.enemySlot,toLane:L}}),!0):!1;if((s==null?void 0:s.mode)==="card"){const V=a.hand[s.handIndex],G=_(V);if(G==="lane")return y({type:"PLAY_CARD",handIndex:s.handIndex,target:{lane:L}}),!0;if(G==="two_lanes"){const Z=s.pickedLanes||[];return Z.includes(L)||(Z.length===0?(s.pickedLanes=[L],l=`已選第 1 條水道（${F[L]}），請選第 2 條水道。`,h()):y({type:"PLAY_CARD",handIndex:s.handIndex,target:{lanes:[Z[0],L]}})),!0}}return!1}e.querySelectorAll("[data-lane]").forEach(L=>{L.addEventListener("click",()=>{b(L.dataset.lane)})}),e.querySelectorAll("[data-card-index]").forEach(L=>{L.addEventListener("click",()=>{if(L.dataset.affordable==="0"){l="水量不足，無法出牌！",h();return}const V=Number(L.dataset.cardIndex);if(a.pendingDiscard>0){y({type:"DISCARD_CARD",handIndex:V});return}const G=a.hand[V];if(_(G)==="none"){y({type:"PLAY_CARD",handIndex:V,target:{}});return}(s==null?void 0:s.mode)==="card"&&s.handIndex===V?(s=null,l="已取消選牌。"):(s={mode:"card",handIndex:V,pickedLanes:[]},l=`已選擇「${G.name}」，請點選高亮目標。`),h()})}),e.querySelectorAll("[data-player-slot]").forEach(L=>{L.addEventListener("click",V=>{const[G,Z]=L.dataset.playerSlot.split(":");if(b(G)){V.stopPropagation();return}if(V.stopPropagation(),(s==null?void 0:s.mode)!=="card")return;const K=a.hand[s.handIndex];_(K)==="empty_player_slot"&&y({type:"PLAY_CARD",handIndex:s.handIndex,target:{lane:G,slot:Z}})})}),e.querySelectorAll("[data-player-unit]").forEach(L=>{L.addEventListener("click",V=>{V.stopPropagation();const[G,Z]=L.dataset.playerUnit.split(":");if(b(G))return;if((s==null?void 0:s.mode)==="card"){const te=a.hand[s.handIndex];if(_(te)==="hero_or_friendly_unit"){y({type:"PLAY_CARD",handIndex:s.handIndex,target:{type:"friendly_unit",lane:G,slot:Z}});return}}const K=a.lanes[G].playerSlots[Z];Re(K,a.lanes[G])&&!a.result&&a.pendingDiscard===0&&((s==null?void 0:s.mode)==="attack"&&s.lane===G&&s.slot===Z?(s=null,l="已取消攻擊選擇。"):(s={mode:"attack",lane:G,slot:Z},l=`已選擇「${K.name}」，請點選高亮敵方目標。`),h())})}),(T=e.querySelector("[data-hero-target]"))==null||T.addEventListener("click",()=>{if((s==null?void 0:s.mode)!=="card")return;const L=a.hand[s.handIndex];_(L)==="hero_or_friendly_unit"&&y({type:"PLAY_CARD",handIndex:s.handIndex,target:{type:"hero"}})}),e.querySelectorAll("[data-enemy-unit]").forEach(L=>{L.addEventListener("click",V=>{V.stopPropagation();const[G,Z]=L.dataset.enemyUnit.split(":");if(!b(G)){if((s==null?void 0:s.mode)==="card"){const K=a.hand[s.handIndex];if(_(K)==="enemy_unit"){if((K.effects||[]).some(te=>te.type==="move_enemy_adjacent")){const te=C.indexOf(G),me=[C[te-1],C[te+1]].filter(X=>X&&!a.lanes[X].enemySlots[Z]);if(me.length>1){s={mode:"rope_dest",handIndex:s.handIndex,enemyLane:G,enemySlot:Z,validLanes:me},l="請點選要將敵方單位移入的相鄰水道（北渠或南渠）。",h();return}}y({type:"PLAY_CARD",handIndex:s.handIndex,target:{type:"enemy_unit",lane:G,slot:Z}});return}}(s==null?void 0:s.mode)==="attack"&&y({type:"ATTACK",lane:s.lane,slot:s.slot,target:{type:"enemy_unit",lane:G,slot:Z}})}})}),(H=e.querySelector("[data-core-target]"))==null||H.addEventListener("click",()=>{(s==null?void 0:s.mode)==="attack"&&y({type:"ATTACK",lane:s.lane,slot:s.slot,target:{type:"enemy_core"}})}),(g=e.querySelector("[data-end-turn]"))==null||g.addEventListener("click",()=>{y({type:"END_TURN"})}),(k=e.querySelector("#btn-retreat"))==null||k.addEventListener("click",()=>{a.result||n("defeat",a)}),(D=e.querySelector("#btn-reset-turn"))==null||D.addEventListener("click",()=>{u||a.result||!m||(a=JSON.parse(JSON.stringify(d)),s=null,c.length=f,c.push(`[第${a.turn}回] ↺ 已還原至本回合初始狀態`),m=!1,l="已還原至本回合初始狀態，請重新出牌或調度。",r&&r(a),O.playPaper(),h())}),(P=e.querySelector("#btn-toggle-log"))==null||P.addEventListener("click",()=>{o=!o,h()}),(N=e.querySelector("#btn-open-tutorial"))==null||N.addEventListener("click",()=>{gn(e,()=>{})}),(U=e.querySelector("#btn-battle-fullscreen"))==null||U.addEventListener("click",async()=>{await bn(),h()}),(S=e.querySelector("#btn-close-log"))==null||S.addEventListener("click",()=>{o=!1,h()}),(I=e.querySelector("#btn-toggle-speed"))==null||I.addEventListener("click",()=>{const L=re();De({...L,fastEnemyTurn:!L.fastEnemyTurn}),h()}),(B=e.querySelector("#btn-toggle-mute"))==null||B.addEventListener("click",()=>{const L=re(),V=!L.muted;De({...L,muted:V}),O.setMuted(V),V||O.playWater(),h()}),e.querySelectorAll("[data-view-pile]").forEach(L=>{L.addEventListener("click",()=>{i=L.dataset.viewPile,h()})}),(Y=e.querySelector("#btn-close-pile"))==null||Y.addEventListener("click",()=>{i=null,h()}),($=e.querySelector("[data-battle-continue]"))==null||$.addEventListener("click",()=>{n(a.result,a)})}h()}const Za={reservoir:"🏺",divert_compass:"🧭",purify_pearl:"🔮",levee_map:"🗺",intercept_hook:'<svg class="relic-svg-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="vertical-align:middle;"><path d="M12 3v9a4 4 0 1 1-7-2.6M12 3l2 2M12 3l-2 2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',ticket_pouch:"👝",lotus_lamp:"🪷",ration_bag:"🎒",iron_gate_key:"🗝",water_gauge:"📏",water_charm:"🧿",merchant_iou:"📜"};function Te(e){return Za[e]||"💠"}const Qa={common:"普通",rare:"稀有",epic:"史詩"};function Jt(e,t,n,r,a,s="cards"){let i=s,o=!1,c="all";const l=t.filter(p=>p.rarity!=="starter"),u=l.filter(p=>ve(p,r)).length,d=new Set((r==null?void 0:r.collectedCards)||[]),f=l.filter(p=>d.has(p.id)).length,m=new Set((r==null?void 0:r.collectedRelics)||[]),w=n.filter(p=>m.has(p.id)).length;function v(p,_){var W,E,b,M;if(!_||!p.upgrade)return p.text;if(p.upgrade.text)return p.upgrade.text;let h=p.text||"";const A=(E=(W=p.effects)==null?void 0:W[0])==null?void 0:E.value;p.upgrade.value!==void 0&&A!==void 0&&(h=h.replace(String(A),String(p.upgrade.value)));const R=(M=(b=p.effects)==null?void 0:b[0])==null?void 0:M.base;return p.upgrade.base!==void 0&&R!==void 0&&(h=h.replace(String(R),String(p.upgrade.base))),h}function y(){var _;const p=c==="all"?l:l.filter(h=>h.faction===c);e.innerHTML=`
      <div class="screen-root codex-root">
        <header class="screen-header">
          <div class="codex-header-left">
            <h2>${i==="cards"?`卡牌圖鑑（已解鎖 ${u} / ${l.length} ｜ 已收錄 ${f} / ${l.length}）`:`遺物圖鑑（已收集 ${w} / ${n.length}）`}</h2>
            <div class="codex-tabs">
              <button class="btn ${i==="cards"?"primary":""}" id="tab-codex-cards">卡牌圖鑑</button>
              <button class="btn ${i==="relics"?"primary":""}" id="tab-codex-relics">遺物圖鑑</button>
              ${i==="cards"?`<button class="btn ${o?"accent-upgrade-toggle":""}" id="btn-toggle-codex-upgraded">${o?"✦ 強化後（＋）":"☆ 切換強化預覽"}</button>
                     <button class="btn ${c==="all"?"primary":""}" data-codex-faction="all">全部</button>
                     <button class="btn ${c==="purifier"?"primary":""}" data-codex-faction="purifier">淨水師</button>
                     <button class="btn ${c==="pirate"?"primary":""}" data-codex-faction="pirate">海盜</button>
                     <button class="btn ${c==="neutral"?"primary":""}" data-codex-faction="neutral">中立</button>`:""}
            </div>
          </div>
          <button class="btn" id="btn-codex-back">返回主畫面</button>
        </header>

        ${i==="cards"?`
          ${c==="pirate"?`
            <div class="codex-hero-banner faction-pirate">
              <div class="pirate-hero-emblem codex-hero-avatar">
                <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d="M12 40 V8 M12 9 L38 14 L30 21 L38 28 L12 29" fill="rgba(255,235,220,0.22)" stroke="#fff5eb" stroke-width="2.5" stroke-linejoin="round"/></svg>
                <span>江小魚</span>
              </div>
              <div class="codex-hero-info">
                <h3>水上漂・江小魚（海盜英雄）</h3>
                <p>起始生命 22｜英雄技能「<strong>截流</strong>」：花 2 水指定水道水位 -1；若因此乾涸對敵水閘造成 1 傷（每回合 1 次）。</p>
              </div>
            </div>
          `:c==="purifier"?`
            <div class="codex-hero-banner faction-purifier">
              <img class="codex-hero-avatar" src="./assets/hero_shenqing.webp" alt="淨水師・沈清" />
              <div class="codex-hero-info">
                <h3>淨水師・沈清（淨水師英雄）</h3>
                <p>起始生命 20｜英雄技能「<strong>淨渠</strong>」：花 2 水淨化一條水道，並回復該水道我方單位各 1 點生命（每回合 1 次）。</p>
              </div>
            </div>
          `:""}
          <div class="codex-grid">
            ${p.map(h=>{var T,H,g,k;if(!ve(h,r))return`
                    <div class="codex-card locked-card">
                      <div class="codex-silhouette">？</div>
                      <div class="codex-lock-cond">未解鎖<br/>條件：${Ne[h.unlock_batch]||""}</div>
                    </div>
                  `;const R=o&&!!h.upgrade,W=R&&((T=h.upgrade)==null?void 0:T.cost)!==void 0?h.upgrade.cost:h.cost,E=R&&((H=h.upgrade)==null?void 0:H.atk)!==void 0?h.upgrade.atk:h.atk,b=R&&((g=h.upgrade)==null?void 0:g.hp)!==void 0?h.upgrade.hp:h.hp,M=v(h,R);return`
                  <div class="codex-card rarity-${h.rarity} type-${h.type} ${R?"codex-upgraded":""}" data-card-id="${h.id}" data-card-upgraded="${R?"1":"0"}" title="點擊或右鍵查看詳細說明">
                    ${Ke(h.rarity)}
                    <div class="card-top">
                      <span class="card-cost ${R&&((k=h.upgrade)==null?void 0:k.cost)!==void 0?"cost-discounted":""}">${W}水</span>
                      <span class="card-type-badge badge-${h.type}">${h.type==="unit"?"單位":h.type==="building"?"建築":"法術"}</span>
                      <span class="card-rarity rarity-tag-${h.rarity}">${Qa[h.rarity]}</span>
                    </div>
                    ${ue(h)}
                    <div class="card-name">${h.name}${R?"＋":""}${d.has(h.id)?" ★":""}</div>
                    <div class="card-text">${M}</div>
                    <div class="card-stats stats-${h.type}">
                      ${h.type==="unit"?`攻 ${E} ／ 血 ${b}`:h.type==="building"?`⛩ 耐久 ${b}`:"✦ 即時法術"}
                    </div>
                  </div>
                `}).join("")}
          </div>
        `:`
          <div class="relic-codex-grid">
            ${n.map(h=>m.has(h.id)?`
                  <div class="relic-codex-card collected">
                    <div class="relic-codex-badge">已收錄</div>
                    <div class="relic-codex-icon">${Te(h.id)}</div>
                    <div class="relic-codex-name">${h.name}</div>
                    <div class="relic-codex-text">${h.text}</div>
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
    `,e.querySelector("#tab-codex-cards").addEventListener("click",()=>{i="cards",y()}),e.querySelector("#tab-codex-relics").addEventListener("click",()=>{i="relics",y()}),(_=e.querySelector("#btn-toggle-codex-upgraded"))==null||_.addEventListener("click",()=>{o=!o,y()}),e.querySelectorAll("[data-codex-faction]").forEach(h=>{h.addEventListener("click",()=>{c=h.dataset.codexFaction,y()})}),e.querySelector("#btn-codex-back").addEventListener("click",a)}y()}function Ya(e,t,n,{cardCatalog:r,unlockProgress:a,onDone:s,onStartBattle:i,onHeroDied:o}){let c=null,l=!1;function u(){var d;e.innerHTML=`
      <div class="screen-root placeholder-root">
        ${qe()}
        <div class="reward-scroll event-scroll">
          <div class="rest-header-badge">臨汴奇遇</div>
          <h2>${n.title}</h2>
          <div class="scene-banner">${je(n.id,n.title)}</div>
          <p class="event-desc">${n.description}</p>
          <div class="event-status">目前生命：<strong>${t.heroHp}/${t.heroMaxHp}</strong> ｜ 水票：<strong>${t.tickets}</strong></div>

          ${c===null?`
            <div class="event-options">
              ${n.options.map(f=>{const m=f.costTickets>0&&t.tickets<f.costTickets;return`
                    <button class="btn event-opt-btn" data-opt-id="${f.id}" ${m?"disabled":""}>
                      ${f.label}${m?"（水票不足）":""}
                    </button>
                  `}).join("")}
            </div>
          `:`
            <div class="event-result">${c}</div>
            <button class="btn primary" id="btn-event-continue">${l?"前往結算":"繼續前進"}</button>
          `}
        </div>
      </div>
    `,e.querySelectorAll("[data-opt-id]").forEach(f=>{f.addEventListener("click",()=>{O.playPaper();const m=Ta(t,n.id,f.dataset.optId,{cardCatalog:r,unlockProgress:a});if(m.startBattle){i(m.startBattle);return}c=m.message,l=m.heroDied,u()})}),(d=e.querySelector("#btn-event-continue"))==null||d.addEventListener("click",()=>{l?o():s()})}u()}let lt=null,Xt=!1;function Ka(){return lt}function za(){Xt||typeof fetch!="function"||(Xt=!0,fetch("./version.json",{cache:"no-store"}).then(e=>e.ok?e.json():null).then(e=>{e!=null&&e.version&&(lt=String(e.version),typeof document<"u"&&document.querySelectorAll("[data-version-slot]").forEach(t=>{t.textContent=lt,t.style.display=""}))}).catch(()=>{}))}function Ja(e,{savedSnapshot:t,profilesData:n,unlockProgress:r,relicCatalog:a=[],cardCatalog:s=[],rewardCardCount:i=48,muted:o,onToggleMute:c,onSwitchProfile:l,onCreateProfile:u,onExportCode:d,onImportCode:f,onResumeRun:m,onAbandonSavedRun:w,onStartRun:v,onStartEndless:y,onOpenCodex:p,onOpenRelicCodex:_,onTestUnlock:h}){var V,G,Z;za();const A=Ka(),R=((V=n==null?void 0:n.profiles)==null?void 0:V.find(K=>K.id===n.activeId))||{label:"旅人一號"},W=((r==null?void 0:r.collectedCards)||[]).length,E=s.filter(K=>K.rarity!=="starter"&&ve(K,r)).length,b=(r==null?void 0:r.collectedRelics)||[],M=new Set(b),T=cn(),H=(r==null?void 0:r.stats)||{bestLayer:0,endlessBestLayer:0};let g=null,k=((G=t==null?void 0:t.runState)==null?void 0:G.faction)||re().selectedFaction||"purifier",D="",P="",N="",U=new Set((Z=T==null?void 0:T.relics)!=null&&Z.length?T.relics:b);const S="https://ggs7719.github.io/fenshuibian/",I="我正在玩水墨水利策略卡牌遊戲《分水汴》！快來一起引水抗旱、調度三渠！",B=encodeURIComponent(S),Y=encodeURIComponent(I),$=encodeURIComponent(`${I}
${S}`);function L(){var me,X,_t,vt,wt,kt,$t,Lt,xt,Et,Tt,It,At,St,Mt,Ct,Rt,Dt,Nt,Ht,qt,Ut,Ot,Bt,Gt,Pt;e.innerHTML=`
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
        ${qe()}
        <div class="home-top-utils">
          <div class="home-left-utils">
            <span class="home-version" data-version-slot="1" style="${A?"":"display:none;"}">${A||""}</span>
            <span class="profile-chip" title="已解鎖＝可於獎勵與商店出現；已收錄＝曾於對局取得並存入圖鑑">旅人：<strong>${R.label}</strong>（最高第 ${H.bestLayer} 層・已解鎖 ${E}/${i}・已收錄 ${W}/${i} 卡・${b.length}/${a.length||12} 遺物）</span>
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
          <div class="faction-card ${k==="purifier"?"active":""}" data-select-faction="purifier" role="button" tabindex="0">
            <img class="faction-portrait" src="./assets/hero_shenqing.webp" alt="淨水師・沈清" />
            <h3>淨水師・沈清</h3>
            <p>維持水位、淨化污染、中後期發力。起始生命 20。</p>
            ${k==="purifier"?'<span class="tag-ready">已選擇</span>':'<span class="tag-collected-hint">點擊切換</span>'}
          </div>

          <div class="faction-card locked faction-merchant">
            <div class="faction-emblem locked-silhouette merchant-emblem">商</div>
            <h3>商會</h3>
            <p>囤水致富、返利交易</p>
            <span class="tag-locked">正式版開放</span>
          </div>

          <div class="faction-card faction-pirate ${k==="pirate"?"active pirate-active":""}" data-select-faction="pirate" role="button" tabindex="0">
            <div class="faction-emblem pirate-emblem pirate-playable-emblem">
              <svg viewBox="0 0 36 36" width="36" height="36" aria-hidden="true"><path d="M8 30 V6 M8 7 L28 11 L22 16 L28 21 L8 22" fill="rgba(255,235,220,0.22)" stroke="#fff5eb" stroke-width="2.2" stroke-linejoin="round"/></svg>
            </div>
            <h3>海盜・江小魚</h3>
            <p>截流搶水、速攻突襲、雙刀斬擊。起始生命 22。</p>
            ${k==="pirate"?'<span class="tag-ready">已選擇</span>':'<span class="tag-collected-hint">可遊玩（點擊選擇）</span>'}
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
            <button class="btn accent-endless" id="btn-start-endless">無盡模式</button>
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

        ${g==="settings"?`
          <div class="overlay">
            <div class="modal modal-wide profile-modal">
              <h3>遊戲設定與旅人管理</h3>
              <div class="settings-grid">
                <button class="btn" id="btn-home-mute">${o?"音效：關（點此開啟）":"音效：開（點此靜音）"}</button>
                <button class="btn" id="btn-home-fullscreen">${Ue()?"退出全螢幕":"切換全螢幕"}</button>
                <button class="btn" id="btn-open-profiles">切換／新增旅人（${R.label}）</button>
                <button class="btn" id="btn-open-backup">匿名進度碼備份／還原</button>
                <button class="btn" id="btn-test-unlock">預覽解鎖翻卡特效</button>
              </div>
              <label class="seed-label">
                自訂種子碼（留空隨機）：
                <input type="text" id="seed-input" value="${N}" placeholder="例如 20261217" />
              </label>
              <button class="btn primary" id="btn-close-home-modal">完成設定</button>
            </div>
          </div>
        `:g==="profiles"?`
          <div class="overlay">
            <div class="modal modal-wide profile-modal">
              <h3>切換或新增旅人檔案（純本機儲存・免個資）</h3>
              <div class="profile-list">
                ${((n==null?void 0:n.profiles)||[]).map(q=>`
                  <button class="btn ${q.id===n.activeId?"primary":""}" data-switch-pid="${q.id}">
                    ${q.label}${q.id===n.activeId?"（使用中）":""}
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
        `:g==="backup"?`
          <div class="overlay">
            <div class="modal modal-wide profile-modal">
              <h3>匿名進度碼備份／還原（跨裝置延續進度與圖鑑）</h3>
              <p class="muted">複製或記下下方精簡進度碼即可跨裝置還原旅人圖鑑與通關進度（不含任何個人資料）：</p>
              <div class="profile-create-row">
                <input type="text" id="progress-code-box" value="${d()}" readonly style="font-family:monospace;font-size:16px;font-weight:bold;letter-spacing:1px;text-align:center;" />
                <button class="btn" id="btn-copy-progress-code">複製進度碼</button>
              </div>
              <div class="profile-create-row">
                <input type="text" id="import-code-input" placeholder="貼上其他裝置的進度碼匯入..." />
                <button class="btn primary" id="btn-import-code">匯入進度</button>
              </div>
              ${D?`<div class="event-result">${D}</div>`:""}
              <button class="btn" id="btn-close-home-modal">關閉</button>
            </div>
          </div>
        `:g==="share"?`
          <div class="overlay">
            <div class="modal modal-wide share-modal">
              <h3>分享《分水汴》給好友</h3>
              <p class="muted">${I}</p>
              <div class="share-platform-grid">
                <a
                  class="btn share-btn share-line"
                  id="btn-share-line"
                  href="https://social-plugins.line.me/lineit/share?url=${B}&text=${Y}"
                  target="_blank"
                  rel="noopener noreferrer"
                >LINE 分享</a>
                <a
                  class="btn share-btn share-fb"
                  id="btn-share-fb"
                  href="https://www.facebook.com/sharer/sharer.php?u=${B}&quote=${Y}"
                  target="_blank"
                  rel="noopener noreferrer"
                >Facebook 分享</a>
                <button class="btn share-btn share-ig" id="btn-share-ig">Instagram 分享</button>
                <a
                  class="btn share-btn share-threads"
                  id="btn-share-threads"
                  href="https://www.threads.net/intent/post?text=${$}"
                  target="_blank"
                  rel="noopener noreferrer"
                >Threads 分享</a>
              </div>
              <div class="share-copy-row">
                <input type="text" id="share-url-input" value="${S}" readonly />
                <button class="btn primary" id="btn-copy-share-link">複製連結</button>
                ${typeof navigator<"u"&&typeof navigator.share=="function"?'<button class="btn" id="btn-native-share">系統分享</button>':""}
              </div>
              ${P?`<div class="event-result">${P}</div>`:""}
              <button class="btn" id="btn-close-home-modal">關閉</button>
            </div>
          </div>
        `:g==="endless"?`
          <div class="overlay">
            <div class="modal modal-wide endless-prep-modal">
              <h3>🌊 無盡模式出征整備</h3>
              <p class="muted">
                無盡模式進度與牌組會永久保留，每次啟程皆延續上次遊玩的層數（目前紀錄：<strong>第 ${H.endlessBestLayer||0} 層</strong>）。<br/>
                ${T?`<strong>上次進度：第 ${T.totalLayer||0} 層（第 ${T.endlessCycle||1} 輪）｜牌組 ${(T.deck||[]).length+(T.reserve||[]).length} 張</strong>`:`已收錄卡牌（<strong>${W} 張</strong>）可於開局抽入及戰鬥／商店取得！`}
              </p>
              <div class="endless-relic-section">
                <div class="endless-relic-header">
                  <strong>選擇攜帶的已收集遺物（已選 ${U.size} / ${b.length} 件）：</strong>
                  <div class="endless-relic-quick">
                    <button class="btn btn-sm" id="btn-endless-all-relics" ${b.length===0?"disabled":""}>全選</button>
                    <button class="btn btn-sm" id="btn-endless-clear-relics" ${b.length===0?"disabled":""}>全不選</button>
                  </div>
                </div>
                ${b.length===0?'<div class="muted" style="padding:12px;">尚未收集任何遺物（可先在標準模式擊敗菁英、商店或「乾井」事件取得遺物），仍可直接挑戰無盡模式！</div>':`
                  <div class="endless-relic-grid">
                    ${a.filter(q=>M.has(q.id)).map(q=>`
                      <button type="button" class="endless-relic-chip ${U.has(q.id)?"selected":""}" data-endless-relic="${q.id}">
                        <strong>${Te(q.id)} ${q.name}</strong>
                        <span>${q.text}</span>
                      </button>
                    `).join("")}
                  </div>
                `}
              </div>
              <div class="endless-prep-actions">
                <button class="btn" id="btn-close-home-modal">取消</button>
                ${T?'<button class="btn danger" id="btn-reset-endless">重新由第 1 層開始</button>':""}
                <button class="btn primary" id="btn-confirm-endless">${T?`延續無盡（第 ${T.totalLayer||0} 層）`:"啟程無盡水都"}</button>
              </div>
            </div>
          </div>
        `:g==="confirm_new_run"?`
          <div class="overlay">
            <div class="modal">
              <h3>⚠️ 覆蓋現有進度確認</h3>
              <p>偵測到進行中的一輪（${((me=t==null?void 0:t.runState)==null?void 0:me.mode)==="endless"?`無盡第 ${t.runState.totalLayer||0} 層`:`第 ${((X=t==null?void 0:t.runState)==null?void 0:X.currentLayer)||0} 層`}），確定要放棄並以「${k==="pirate"?"海盜・江小魚":"淨水師・沈清"}」開始新局嗎？</p>
              <div class="endless-prep-actions">
                <button class="btn" id="btn-close-home-modal">取消</button>
                <button class="btn danger" id="btn-confirm-overwrite-run">確定開始新局</button>
              </div>
            </div>
          </div>
        `:""}
      </div>
    `,(_t=e.querySelector("#btn-open-settings"))==null||_t.addEventListener("click",()=>{g="settings",L()}),(vt=e.querySelector("#seed-input"))==null||vt.addEventListener("input",q=>{N=q.target.value}),(wt=e.querySelector("#btn-home-mute"))==null||wt.addEventListener("click",c),(kt=e.querySelector("#btn-home-fullscreen"))==null||kt.addEventListener("click",async()=>{await bn(),L()}),($t=e.querySelector("#btn-open-profiles"))==null||$t.addEventListener("click",()=>{g="profiles",L()}),(Lt=e.querySelector("#btn-open-backup"))==null||Lt.addEventListener("click",()=>{g="backup",D="",L()}),(xt=e.querySelector("#btn-share-game"))==null||xt.addEventListener("click",()=>{g="share",P="",L()});const K=async(q,z)=>{var oe;try{(oe=navigator.clipboard)!=null&&oe.writeText&&await navigator.clipboard.writeText(q),P=z}catch{P="請手動複製上方連結進行分享。"}L()};(Et=e.querySelector("#btn-share-ig"))==null||Et.addEventListener("click",async()=>{await K(`${I}
${S}`,"已複製分享文案與連結！開啟 Instagram 後可於貼文或限時動態貼上。"),window.open("https://www.instagram.com/","_blank","noopener,noreferrer")}),(Tt=e.querySelector("#btn-copy-share-link"))==null||Tt.addEventListener("click",()=>{K(`${I}
${S}`,"已複製遊戲分享文案與連結！")}),(It=e.querySelector("#btn-native-share"))==null||It.addEventListener("click",async()=>{try{await navigator.share({title:"分水汴",text:I,url:S})}catch{}}),(At=e.querySelector("#btn-close-home-modal"))==null||At.addEventListener("click",()=>{g=null,L()}),e.querySelectorAll("[data-switch-pid]").forEach(q=>{q.addEventListener("click",()=>{g=null,l(q.dataset.switchPid)})}),(St=e.querySelector("#btn-create-profile"))==null||St.addEventListener("click",()=>{var z;const q=((z=e.querySelector("#new-profile-name"))==null?void 0:z.value)||"";g=null,u(q)}),(Mt=e.querySelector("#btn-copy-progress-code"))==null||Mt.addEventListener("click",async()=>{var z,oe;const q=((z=e.querySelector("#progress-code-box"))==null?void 0:z.value)||"";try{(oe=navigator.clipboard)!=null&&oe.writeText&&await navigator.clipboard.writeText(q),D=`已複製進度碼：${q}`}catch{D=`請手動複製：${q}`}L()}),(Ct=e.querySelector("#btn-import-code"))==null||Ct.addEventListener("click",()=>{var z;const q=((z=e.querySelector("#import-code-input"))==null?void 0:z.value)||"";try{f(q),g=null}catch(oe){D=`匯入失敗：${oe.message}`,L()}}),(Rt=e.querySelector("#btn-resume-run"))==null||Rt.addEventListener("click",()=>{window.matchMedia("(pointer: coarse)").matches&&Ie(),m()}),(Dt=e.querySelector("#btn-abandon-saved"))==null||Dt.addEventListener("click",w);function te(){var oe;const q=(((oe=e.querySelector("#seed-input"))==null?void 0:oe.value)??N).trim();let z=Date.now()&2147483647;if(q){const Vt=Number(q);z=Number.isFinite(Vt)?Vt|0:[...q].reduce((En,Tn)=>En*31+Tn.charCodeAt(0)|0,0)}return z}e.querySelectorAll("[data-select-faction]").forEach(q=>{q.addEventListener("click",()=>{k=q.dataset.selectFaction,De({...re(),selectedFaction:k}),L()})}),e.querySelector("#btn-start-run").addEventListener("click",()=>{if(t){g="confirm_new_run",L();return}window.matchMedia("(pointer: coarse)").matches&&Ie(),v(te(),k)}),(Nt=e.querySelector("#btn-confirm-overwrite-run"))==null||Nt.addEventListener("click",()=>{window.matchMedia("(pointer: coarse)").matches&&Ie(),g=null,v(te(),k)}),(Ht=e.querySelector("#btn-start-endless"))==null||Ht.addEventListener("click",()=>{g="endless",L()}),e.querySelectorAll("[data-endless-relic]").forEach(q=>{q.addEventListener("click",()=>{const z=q.dataset.endlessRelic;U.has(z)?U.delete(z):U.add(z),L()})}),(qt=e.querySelector("#btn-endless-all-relics"))==null||qt.addEventListener("click",()=>{U=new Set(b),L()}),(Ut=e.querySelector("#btn-endless-clear-relics"))==null||Ut.addEventListener("click",()=>{U.clear(),L()}),(Ot=e.querySelector("#btn-confirm-endless"))==null||Ot.addEventListener("click",()=>{window.matchMedia("(pointer: coarse)").matches&&Ie(),g=null,y(te(),[...U],{reset:!1,faction:k})}),(Bt=e.querySelector("#btn-reset-endless"))==null||Bt.addEventListener("click",()=>{window.matchMedia("(pointer: coarse)").matches&&Ie(),g=null,y(te(),[...U],{reset:!0,faction:k})}),e.querySelector("#btn-open-codex").addEventListener("click",p),(Gt=e.querySelector("#btn-open-relic-codex"))==null||Gt.addEventListener("click",_),(Pt=e.querySelector("#btn-test-unlock"))==null||Pt.addEventListener("click",h)}L()}function ke(e){const t={battle:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M5 23 L21 7 M17 5 L23 5 L23 11 M7 5 L23 21 M5 11 L5 5 L11 5" stroke="#2c2721" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',elite:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M7 10 Q14 4 21 10 L23 20 Q14 25 5 20 Z" fill="rgba(168,50,45,0.18)" stroke="#8e1e1a" stroke-width="2.2"/><path d="M9 6 L6 3 M19 6 L22 3 M10 14 L12 15 M18 14 L16 15 M11 19 Q14 17 17 19" stroke="#8e1e1a" stroke-width="2" stroke-linecap="round"/></svg>',event:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><rect x="7" y="5" width="14" height="18" rx="2" fill="#f7eedc" stroke="#5a452c" stroke-width="2"/><path d="M5 7 H23 M5 21 H23 M10 11 H18 M10 15 H16" stroke="#5a452c" stroke-width="1.8" stroke-linecap="round"/></svg>',shop:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3 V6 M9 9 Q14 6 19 9 L20 18 Q14 21 8 18 Z M14 21 V25" fill="rgba(217,155,38,0.28)" stroke="#a36b09" stroke-width="2" stroke-linecap="round"/><path d="M14 9 V18" stroke="#a36b09" stroke-width="1.5"/></svg>',rest:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 4 Q21 13 21 17 A7 7 0 0 1 7 17 Q7 13 14 4 Z" fill="rgba(43,110,125,0.28)" stroke="#1b4d58" stroke-width="2"/><path d="M6 24 Q14 21 22 24" stroke="#2b6e7d" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',boss:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M5 10 L9 5 L14 9 L19 5 L23 10 L21 21 Q14 25 7 21 Z" fill="rgba(168,50,45,0.28)" stroke="#801b17" stroke-width="2.2" stroke-linejoin="round"/><path d="M10 14 L14 18 L18 14" stroke="#801b17" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'};return t[e]||t.battle}const be={battle:{label:"戰鬥",icon:ke("battle")},elite:{label:"菁英",icon:ke("elite")},event:{label:"事件",icon:ke("event")},shop:{label:"商店",icon:ke("shop")},rest:{label:"修渠",icon:ke("rest")},boss:{label:"羅三刀",icon:ke("boss")}};function Xa(e,t,n,r,a,s){const i=new Map(n.map(g=>[g.id,g])),o=t.currentNodeId&&t.map.flat().find(g=>g.id===t.currentNodeId),c=new Set;t.currentLayer===0?t.map[0].forEach(g=>c.add(g.id)):o&&o.next.forEach(g=>c.add(g));const l=e.classList.contains("stage-mobile-landscape"),d=(parseInt(e.style.width,10)||1280)-100,f=500,m=l?116:90,w=l?84:66,v=l?132:104,y=l?96:78,p=(l?78:70)+m/2,_=v/2+16,h=(d-p-_)/9,A=58,R=(f-A-6)/3,W=[0,1,2].map(g=>Math.round(A+R*(g+.5))),E=(g,k)=>({x:Math.round(p+g*h),y:W[k]}),b=["北渠","中渠","南渠"],M={};t.map.flat().forEach(g=>{c.has(g.id)&&(M[g.col]=g.id)});const T=[],H=[];for(let g=0;g<9;g++)for(const k of t.map[g]){const D=E(g,k.col);for(const P of k.next){const N=t.map[g+1].find($=>$.id===P);if(!N)continue;const U=E(g+1,N.col),S=k.visited&&N.visited,I=k.visited&&c.has(N.id),B=(D.x+U.x)/2,Y=`M${D.x},${D.y} C${B},${D.y} ${B},${U.y} ${U.x},${U.y}`;I&&!S&&H.push(`<path d="${Y}" class="map-edge-hit" data-edge-target="${N.id}" fill="none" />`),S?T.push(`<path d="${Y}" class="map-edge-lit" fill="none" />`):I?T.push(`<path d="${Y}" class="map-edge-next" fill="none" />`):T.push(`<path d="${Y}" class="map-edge-idle" fill="none" />`)}}e.innerHTML=`
    <div class="screen-root map-root">
      ${qe()}
      <header class="screen-header map-header">
        <div class="run-stats">
          <span class="stat-pill"><strong>${t.faction==="pirate"?"江小魚":"沈清"}</strong> 生命 ${t.heroHp}/${t.heroMaxHp}</span>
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
        遺物：${t.relics.length===0?'<span class="muted">尚未獲得遺物</span>':t.relics.map(g=>{var k,D;return`<span class="relic-pill" title="${((k=i.get(g))==null?void 0:k.text)||""}">${Te(g)} ${((D=i.get(g))==null?void 0:D.name)||g}</span>`}).join("")}
      </div>

      <div class="map-board ${l?"map-board-mobile":""}" style="width:${d}px;height:${f}px;--node-w:${m}px;--node-h:${w}px;--boss-w:${v}px;--boss-h:${y}px;">
        <div class="map-scroll-title">臨汴三渠輿圖</div>
        ${W.map((g,k)=>`
          <div class="map-row-band" style="top:${Math.round(g-R/2)}px;height:${Math.round(R)}px;"></div>
          <button class="map-canal-label" style="top:${g-22}px;" data-canal-col="${k}" ${M[k]?"":"disabled"} title="${M[k]?"點擊前往"+b[k]+"可達節點":b[k]}">${b[k]}</button>`).join("")}
        <svg class="map-lines" width="${d}" height="${f}">
          <!-- Decorative winding ink waterways -->
          ${W.map(g=>`<path d="M${p-40},${g} Q${Math.round(d*.27)},${g-28} ${Math.round(d*.5)},${g+4} T${d-30},${g}" class="bg-river-path" fill="none"/>`).join("")}
          ${T.join("")}
          ${H.join("")}
        </svg>
        ${t.map.map((g,k)=>g.map(D=>{const P=E(k,D.col),N=c.has(D.id),U=be[D.type]||{label:D.type,icon:"●"},S=D.type==="boss";return`
                  <button
                    class="map-node type-${D.type} ${D.visited?"visited":""} ${N?"reachable":""}"
                    style="left:${P.x-(S?v:m)/2}px;top:${P.y-(S?y:w)/2}px;"
                    data-node-id="${D.id}"
                    ${N?"":"disabled"}
                  >
                    <div class="node-icon">${U.icon}</div>
                    <div class="node-text">
                      <span class="node-layer">L${t.mode==="endless"?((t.endlessCycle||1)-1)*10+D.layer:D.layer}</span>
                      <span class="node-label">${U.label}</span>
                    </div>
                  </button>
                `}).join("")).join("")}
      </div>

      <div class="map-legend-bar">
        <span>${be.battle.icon} 普通戰鬥</span>
        <span>${be.elite.icon} 菁英（掉遺物）</span>
        <span>${be.shop.icon} 商店</span>
        <span>${be.event.icon} 隨機事件</span>
        <span>${be.rest.icon} 修渠（回血／升級）</span>
        <span>${be.boss.icon} 第10層 Boss・羅三刀</span>
      </div>
    </div>
  `,e.querySelectorAll("[data-node-id]").forEach(g=>{g.addEventListener("click",()=>{r(g.dataset.nodeId)})}),e.querySelectorAll("[data-edge-target]").forEach(g=>{g.addEventListener("click",()=>r(g.dataset.edgeTarget))}),e.querySelectorAll("[data-canal-col]").forEach(g=>{g.addEventListener("click",()=>{const k=M[g.dataset.canalCol];k&&r(k)})}),e.querySelector("#btn-map-edit-deck").addEventListener("click",a),e.querySelector("#btn-abandon-run").addEventListener("click",s)}function er(e,t,n,r){let a="choose",s="";const i=Math.round(t.heroMaxHp*.3),o=t.relics.includes("levee_map"),c=i+(o?3:0);function l(){var u,d,f,m;e.innerHTML=`
      <div class="screen-root placeholder-root">
        ${qe()}
        <div class="reward-scroll rest-scroll">
          <div class="rest-header-badge">渠畔營地</div>
          <h2>修渠整頓</h2>
          <div class="scene-banner">${je("rest_canal","修渠")}</div>
          <p>${t.faction==="pirate"?"江小魚":"沈清"}目前生命：<strong>${t.heroHp} / ${t.heroMaxHp}</strong></p>

          ${a==="choose"?`
            <div class="event-options">
              <button class="btn event-opt-btn" id="btn-rest-heal">
                💧 修渠回復：回復 ${c} 點生命${o?"（含堤防圖 +3）":""}
              </button>
              <button class="btn event-opt-btn" id="btn-rest-upgrade">
                🔨 整修器械：升級牌組中 1 張卡牌
              </button>
            </div>
          `:a==="upgrade"?`
            <h3>選擇要升級的卡牌（已升級顯示「＋」，不可重複升級）</h3>
            <div class="deck-pick-grid">
              ${t.deck.map((w,v)=>{const y=n.find(p=>p.id===w.id);return`
                    <button
                      class="btn deck-pick-btn ${w.upgraded?"upgraded-done":""}"
                      data-upgrade-idx="${v}"
                      ${w.upgraded?"disabled":""}
                    >
                      ${(y==null?void 0:y.name)||w.id}${w.upgraded?"＋ (已升級)":""}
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
    `,(u=e.querySelector("#btn-rest-heal"))==null||u.addEventListener("click",()=>{O.playCleanse(),s=`修渠完成，回復了 ${fa(t)} 點生命。`,a="done",l()}),(d=e.querySelector("#btn-rest-upgrade"))==null||d.addEventListener("click",()=>{O.playPaper(),a="upgrade",l()}),e.querySelectorAll("[data-upgrade-idx]").forEach(w=>{w.addEventListener("click",()=>{O.playWater();const v=Number(w.dataset.upgradeIdx);ha(t,v);const y=n.find(p=>p.id===t.deck[v].id);s=`已升級「${(y==null?void 0:y.name)||t.deck[v].id}＋」！`,a="done",l()})}),(f=e.querySelector("#btn-upgrade-back"))==null||f.addEventListener("click",()=>{a="choose",l()}),(m=e.querySelector("#btn-rest-done"))==null||m.addEventListener("click",r)}l()}function _n(e,t,n,r){Array.isArray(t.reserve)||(t.reserve=[]);const a=new Map(n.map(c=>[c.id,c]));let s=`點擊出戰牌組的卡牌可移至備用牌庫（出戰至少需 ${Me} 張）；點擊備用牌庫的卡牌可加入出戰。`;const i=document.createElement("div");i.className="overlay";function o(){const c=t.deck.length>Me;i.innerHTML=`
      <div class="modal modal-wide deck-editor-modal">
        <div class="de-header">
          <h3>編輯牌組</h3>
          <span class="de-msg">${s}</span>
        </div>

        <div class="de-section">
          <h4>出戰牌組（${t.deck.length} 張，至少 ${Me} 張）</h4>
          <div class="de-grid">
            ${t.deck.map((l,u)=>{const d=a.get(l.id);return`
                  <button
                    class="btn de-card-btn"
                    data-to-reserve="${u}"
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
            ${t.reserve.length===0?'<div class="muted">目前沒有備用卡牌</div>':t.reserve.map((l,u)=>{const d=a.get(l.id);return`
                        <button
                          class="btn de-card-btn reserve-item"
                          data-to-deck="${u}"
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
    `,i.querySelectorAll("[data-to-reserve]").forEach(l=>{l.addEventListener("click",()=>{try{ma(t,Number(l.dataset.toReserve)),s="已移至備用牌庫。"}catch(u){s=u.message}o()})}),i.querySelectorAll("[data-to-deck]").forEach(l=>{l.addEventListener("click",()=>{try{ya(t,Number(l.dataset.toDeck)),s="已加入出戰牌組。"}catch(u){s=u.message}o()})}),i.querySelector("#btn-de-done").addEventListener("click",()=>{i.remove(),r&&r()})}o(),e.appendChild(i)}function tr(e,t,n,{runState:r,cardCatalog:a,recovery:s,onEditDeckSaved:i,onComplete:o}){let c=null,l=!1,u=!1,d=null,f=!n||t.relicChoices.length===0,m=0;function w(){var _,h,A,R,W;const v=s?`戰後休整：${s.healed>0?`回復 +${s.healed} 生命`:"生命已滿"}`:"",y=c?t.cardChoices.find(E=>E.id===c):null,p=d?t.relicChoices.find(E=>E.id===d):null;e.innerHTML=`
      <div class="screen-root reward-root">
        <div class="reward-scroll">
          <h2>${n?"菁英戰勝利獎勵":"戰鬥勝利獎勵"}</h2>
          <div class="reward-tickets">
            獲得水票：<strong>+${t.tickets+m}</strong>
            ${v?`<div class="reward-recovery">${v}</div>`:""}
          </div>

          <div class="reward-section">
            <h3>${u?l?"已確認：跳過選卡（+5 水票）":`已加入牌組：「${(y==null?void 0:y.name)||""}」`:"點選一張卡牌預選，再按確認加入牌組"}</h3>
            <div class="reward-cards">
              ${t.cardChoices.map(E=>`
                <button class="card rarity-${E.rarity} type-${E.type} ${c===E.id?"selected":""}" data-pick-card="${E.id}" data-card-id="${E.id}" title="右鍵查看詳細說明" ${u?"disabled":""}>
                  ${Ke(E.rarity)}
                  <div class="card-top">
                    <span class="card-cost">${E.cost}水</span>
                    <span class="card-type-badge badge-${E.type}">${E.type==="unit"?"單位":E.type==="building"?"建築":"法術"}</span>
                  </div>
                  ${ue(E)}
                  <div class="card-name">${E.name}</div>
                  <div class="card-text">${E.text}</div>
                  <div class="card-stats stats-${E.type}">
                    ${E.type==="unit"?`攻 ${E.atk} ／ 血 ${E.hp}`:E.type==="building"?`⛩ 耐久 ${E.hp}`:"✦ 即時法術"}
                  </div>
                </button>
              `).join("")}
            </div>

            ${u?"":`
              <div class="reward-confirm-row">
                <button class="btn ${l?"selected":""}" id="btn-skip-card">跳過選卡（+5 水票）</button>
                <button class="btn primary" id="btn-confirm-card" ${c||l?"":"disabled"}>
                  ${l?"確認跳過選卡":y?`確認加入「${y.name}」`:"請先點選卡牌或跳過"}
                </button>
              </div>
            `}
          </div>

          ${n&&t.relicChoices.length>0?`
            <div class="reward-section">
              <h3>${f?`已獲得遺物：「${(p==null?void 0:p.name)||""}」`:"點選一件遺物預選，再按確認領取"}</h3>
              <div class="reward-relics">
                ${t.relicChoices.map(E=>`
                  <button class="relic-choice ${d===E.id?"selected":""}" data-pick-relic="${E.id}" ${f?"disabled":""}>
                    <div class="relic-choice-icon">${Te(E.id)}</div>
                    <strong>${E.name}</strong>
                    <p>${E.text}</p>
                  </button>
                `).join("")}
              </div>
              ${f?"":`
                <button class="btn primary" id="btn-confirm-relic" ${d?"":"disabled"}>
                  ${p?`確認領取「${p.name}」`:"請先點選遺物"}
                </button>
              `}
            </div>
          `:""}

          <div class="reward-footer-btns">
            <button class="btn" id="btn-reward-edit-deck">編輯牌組 (${r.deck.length}張)</button>
            ${u&&f?'<button class="btn primary" id="btn-reward-done">繼續前進</button>':""}
          </div>
        </div>
      </div>
    `,e.querySelectorAll("[data-pick-card]").forEach(E=>{E.addEventListener("click",()=>{u||(c=E.dataset.pickCard,l=!1,w())})}),(_=e.querySelector("#btn-skip-card"))==null||_.addEventListener("click",()=>{u||(c=null,l=!0,w())}),(h=e.querySelector("#btn-confirm-card"))==null||h.addEventListener("click",()=>{if(!(u||!c&&!l)){if(u=!0,l?m=5:c&&r.deck.push({id:c,upgraded:!1}),i&&i(),u&&f){o({ticketsGained:t.tickets+m});return}w()}}),e.querySelectorAll("[data-pick-relic]").forEach(E=>{E.addEventListener("click",()=>{f||(d=E.dataset.pickRelic,w())})}),(A=e.querySelector("#btn-confirm-relic"))==null||A.addEventListener("click",()=>{if(!(f||!d)){if(f=!0,r.relics.push(d),i&&i(),u&&f){o({ticketsGained:t.tickets+m});return}w()}}),(R=e.querySelector("#btn-reward-edit-deck"))==null||R.addEventListener("click",()=>{_n(e,r,a,()=>{i&&i(),w()})}),(W=e.querySelector("#btn-reward-done"))==null||W.addEventListener("click",()=>{o({ticketsGained:t.tickets+m})})}w()}function nr(e,t,n,r,a){let s=!1,i=t.relics.includes("merchant_iou")?"持有「商會欠條」，全場價格八折！":"歡迎光臨臨汴水市，每間店庫存固定，售完不補。";function o(){var c,l,u;e.innerHTML=`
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
              ${n.cards.map((d,f)=>{const m=d.card,w=!d.sold&&t.tickets>=d.price;return`
                    <div class="shop-item">
                      <div class="card rarity-${m.rarity} type-${m.type} ${d.sold?"sold-card":""}" data-card-id="${m.id}" title="右鍵查看詳細說明">
                        ${Ke(m.rarity)}
                        <div class="card-top">
                          <span class="card-cost">${m.cost}水</span>
                          <span class="card-type-badge badge-${m.type}">${m.type==="unit"?"單位":m.type==="building"?"建築":"法術"}</span>
                        </div>
                        ${ue(m)}
                        <div class="card-name">${m.name}</div>
                        <div class="card-text">${m.text}</div>
                        <div class="card-stats stats-${m.type}">
                          ${m.type==="unit"?`攻 ${m.atk} ／ 血 ${m.hp}`:m.type==="building"?`⛩ 耐久 ${m.hp}`:"✦ 即時法術"}
                        </div>
                      </div>
                      <button class="btn ${w?"primary":""}" data-buy-card="${f}" ${w?"":"disabled"}>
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
                  <h4>${Te(n.relicItem.relic.id)} ${n.relicItem.relic.name}</h4>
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
                ${t.deck.map((d,f)=>{const m=r.find(w=>w.id===d.id);return`
                      <button class="btn deck-pick-btn" data-remove-idx="${f}">
                        ${(m==null?void 0:m.name)||d.id}${d.upgraded?"＋":""} (${(m==null?void 0:m.cost)??"?"}水)
                      </button>
                    `}).join("")}
              </div>
              <button class="btn" id="btn-cancel-remove">取消</button>
            </div>
          </div>
        `:""}
      </div>
    `,e.querySelector("#btn-shop-leave").addEventListener("click",a),e.querySelectorAll("[data-buy-card]").forEach(d=>{d.addEventListener("click",()=>{try{const f=Number(d.dataset.buyCard),m=n.cards[f].card.name;$a(t,n,f),i=`購得「${m}」！`}catch(f){i=f.message}o()})}),(c=e.querySelector("#btn-buy-relic"))==null||c.addEventListener("click",()=>{try{const d=n.relicItem.relic.name;La(t,n),i=`購得遺物「${d}」！`}catch(d){i=d.message}o()}),(l=e.querySelector("#btn-open-remove"))==null||l.addEventListener("click",()=>{s=!0,o()}),e.querySelectorAll("[data-remove-idx]").forEach(d=>{d.addEventListener("click",()=>{try{xa(t,n,Number(d.dataset.removeIdx)),s=!1,i="已從牌組移除該卡牌。"}catch(f){i=f.message}o()})}),(u=e.querySelector("#btn-cancel-remove"))==null||u.addEventListener("click",()=>{s=!1,o()})}o()}function ar(e,{result:t,runState:n,cardCatalog:r,relicCatalog:a,onBackHome:s}){const i=Math.max(1,Math.floor((Date.now()-(n.startedAt||Date.now()))/1e3)),o=String(Math.floor(i/60)).padStart(2,"0"),c=String(i%60).padStart(2,"0"),l=new Map(r.map(m=>[m.id,m])),u=new Map(a.map(m=>[m.id,m])),d=n.mode==="endless",f=d&&n.totalLayer||n.currentLayer;e.innerHTML=`
    <div class="screen-root summary-root">
      <div class="summary-panel">
        <div class="summary-badge ${t}">${d?`無盡模式・止步第 ${f} 層`:t==="victory"?"通關勝利！":"本輪戰敗"}</div>
        <div class="summary-meta">
          <span>到達層數：<strong>${d?`第 ${f} 層（第 ${n.endlessCycle||1} 輪）`:`${n.currentLayer} / 10`}</strong></span>
          <span>本輪用時：<strong>${o}:${c}</strong></span>
          <span>剩餘水票：<strong>${n.tickets}</strong></span>
          <span>種子碼：<strong>${n.seed}</strong></span>
        </div>

        <div class="summary-section">
          <h3>持有遺物（${n.relics.length} 件）</h3>
          <div class="summary-relics">
            ${n.relics.length===0?'<span class="muted">無</span>':n.relics.map(m=>{const w=u.get(m);return`<span class="relic-pill" title="${(w==null?void 0:w.text)||""}">${Te(m)} ${(w==null?void 0:w.name)||m}</span>`}).join("")}
          </div>
        </div>

        <div class="summary-section">
          <h3>最終牌組（${n.deck.length} 張）</h3>
          <div class="summary-deck-grid">
            ${n.deck.map(m=>{const w=l.get(m.id);return`<div class="summary-card-chip">${(w==null?void 0:w.name)||m.id}${m.upgraded?"＋":""} (${(w==null?void 0:w.cost)??"?"}水)</div>`}).join("")}
          </div>
        </div>

        <button class="btn primary" id="btn-summary-home">返回主畫面</button>
      </div>
    </div>
  `,e.querySelector("#btn-summary-home").addEventListener("click",s)}const rr=[{key:"順流",desc:"所在水道水位 ≥ 2（暢流／洪流）且未受污染時，觸發或持續獲得此效果。"},{key:"逆流",desc:"所在水道水位 ＝ 0（乾涸）時，觸發或持續獲得此效果。"},{key:"戰吼",desc:"將此單位／建築召喚進戰場時，立即觸發一次該效果。"},{key:"淨化",desc:"解除指定水道的「污染」狀態，恢復正常水位效果並停止扣血。"},{key:"蓄水",desc:"此單位死亡時，立即為我方返還指定數量的水量（可於本回合繼續使用）。"},{key:"沖刷",desc:"當此單位被移動到相鄰水道時，觸發額外效果。"},{key:"遠程",desc:"攻擊不受水道限制，可攻擊任意水道的敵方前排（空渠則打敵方水閘）。"},{key:"保留",desc:"回合結束時不會被自動棄掉，會留在手中直到下回合。"},{key:"速攻",desc:"召喚進場的當回合即可立即攻擊，無須等到下回合。"},{key:"建築卡",desc:"佔據我方 1 個站位格，不能主動攻擊但可被敵人攻擊，並適用該水道的水位效果。"},{key:"乾涸",desc:"水道水位為 0 時的狀態，無水流增益；Boss「決堤衝鋒」會依乾涸水道數造成傷害。"},{key:"洪流",desc:"水位達到上限 3 級，回合結束時對同水道敵方前排造成 2 點傷害（空渠改打水閘 1 點）。"},{key:"不衰減",desc:"此單位在場期間，所在水道於回合結束時不會自動水位 -1。"},{key:"污染",desc:"使該水道的水位效果全部失效，且回合結束時我方在該水道的單位各受 1 點傷害。"},{key:"截流",desc:"海盜專屬機制：主動降低水道水位以換取水量、抽牌、傷害或搶水令減費。"},{key:"隨機",desc:"效果目標或水道將由系統隨機選取。"}],ot={purifier:"淨水師",neutral:"中立（臨汴市井）",merchant:"商會",pirate:"海盜"},sr={starter:"起始",common:"普通",rare:"稀有",epic:"史詩"},ir={canal_apprentice:{short:"臨汴水學堂的年輕學徒，熟習三渠潮汐與引水步法。",full:"臨汴水學堂的年輕學徒，自幼隨師父巡視北中南三渠。只要渠水充盈暢流，他便能借水勢揮出更凌厲的招式，是淨水師最可靠的基礎戰力。"},purifier_acolyte:{short:"專司濾沙除濁的淨水侍從，能迅速驅散水道穢氣。",full:"身穿青布道袍的淨水侍從，隨身攜帶明礬與竹篩。每當水賊或商會向渠中傾倒濁泥，他總在第一時間踏入渠岸，重還一渠清冽。"},divert_chant:{short:"流傳百年的《分水歌訣》，念誦即可順勢開閘引水。",full:"臨汴初代治水師所留下的口訣：「上承天雨，下分三汴。」念誦歌訣並撥動水閘，不僅能迅速抬升指定水道水位，還能重整後續調度。"},clear_spring:{short:"取自汴山深井的清泉甘露，能撫平傷勢與乾渴。",full:"藏於山巖石縫的百年甘泉，水質澄澈甘甜。在漫長的護水征途中，一瓢清泉往往能讓瀕危的守渠人重新站起，繼續守住堤防。"},water_curtain:{short:"以急流織就的護身水幕，為同渠同伴擋下利刃。",full:"藉分水閘門激起的水霧與水牆，如柔韌的水晶簾幕護住整條水道的守軍，使敵人的刀箭難傷其根本。"},canal_child:{short:"熟知每條暗溝與小閘的臨汴孩童，總能率先引來活水。",full:"在臨汴河畔長大的機靈少年，赤足奔走於石堤之間。哪裡缺水，他便能從暗藏的支流撬開小木閘，替整條水道帶來生機。"},levee_mason:{short:"以糯米灰漿築堤的老石匠，守住水位不致流失。",full:"一生與青石、木樁為伴的築堤匠人。他所修補的石堤滴水不漏，只要他鎮守於水道之上，渠水便不會在夜裡悄然退去。"},reservoir_turtle:{short:"棲息於深潭的靈龜，甲殼能蓄存大量清泉。",full:"傳說中背負古城水脈的巨龜，性情沉穩耐打。即便倒下，其背甲中積蓄的清流也會化作甘泉回饋給治水師。"},curtain_guard:{short:"身披水紋藤甲的護閘衛士，在暢流中幾近不動如山。",full:"受過水幕術式鍛鍊的精銳衛兵。當渠水奔騰暢流時，水氣會自動凝結於他的盾牌之上，大幅減輕敵軍的斬擊。"},counterflow_angler:{short:"越是乾涸荒蕪的河床，這位孤僻釣叟的釣鉤越發致命。",full:"傳聞曾在枯水期獨守斷流十載的老漁翁。他不喜順境，反而專精在無水乾涸的渠道中伏擊敵軍，一竿揮出有如鐵鞭。"},flowing_swordsman:{short:"踏浪而行的劍客，借暢流之勢出劍如電、先發制人。",full:"臨汴江湖中最負盛名的游俠，常沿著水勢最急的河面踏波疾行。只要水道達到暢流，他一落地便能立即揮劍突襲。"},purifying_rain:{short:"天降靈雨洗刷三渠濁氣，令全城水道煥然一新。",full:"淨水師高階祈雨秘術。細密而帶著微光的青雨灑落北中南三渠，瞬間沖刷一切淤泥與污染，並替各渠補回生機。"},torrent_impact:{short:"將整條水道的水勢化作重錘，水位越高威力越驚人。",full:"借千鈞水壓直擊敵陣前排的霸道法術。若該水道正值洪流翻湧，這記激流衝擊足以將重甲敵將連人帶盾轟碎。"},heart_of_drought:{short:"封印旱災餘燼的古老祭壇，與水脈抗衡並反哺戰力。",full:"自大旱年代遺留的玄石核心，在無水之地反而散發詭異共鳴。勇於承擔逆流風險的治水師，會借它的力量在乾渠中逆轉戰局。"},waterwheel:{short:"日夜不息轉動的木製龍骨水車，源源不斷抬升水位。",full:"臨汴工匠集大成的水利機關。巨大木輪隨水波緩緩轉動，每回合自動將底層河水汲入所屬水道，奠定長期水勢優勢。"},flood_priest:{short:"執掌分水古禮的祭司，能引動三條大渠的澎湃潮汐。",full:"歷代守護分水汴主閘的大祭司。他手中銅杖一揮，不僅能同時為兩條水道注滿活水，還能喚來額外手牌延續攻勢。"},divert_decree:{short:"臨汴府頒發的銅符分水令，一令之下三渠齊漲。",full:"代表城主最高水權的青銅兵符與竹簡。一旦出示此令，全城閘門同時開啟，北中南三條水道齊聲上漲。"},nourish_earth:{short:"水足則萬物生，讓整條水道的守軍重煥活力。",full:"治水不僅為戰，更為潤澤一方水土。當清流漫過田畝，前線將士的傷勢亦隨之癒合，士氣大振。"},master_purifier:{short:"淨水師宗師，立於渠畔即可震懾一切污濁。",full:"沈清的授業恩師之一，畢生鑽研「清濁分離」之法。只要他在場，全城水道再也不受宵小污染，且每次淨化都能強化自身。"},levee_colossus:{short:"以千年護堤巨石與神木雕成的護城機關巨像。",full:"臨汴建城之初以整塊青岡岩打造的水閘巨靈。它靜立於前排如同不可逾越的城牆，水位越高其體魄愈發堅固。"},all_canals_one:{short:"分水汴終極奧義，萬流歸宗、全軍共鳴的壯闊奇景。",full:"傳說唯有真正理解「分而治之、合而為一」的渠主方能施展。三渠水勢瞬間匯聚，全軍獲得神力加持並重整旗鼓。"},old_master_shen_yuan:{short:"沈清之師「老渠主」，只要他在，水勢便永不枯竭。",full:"曾獨力守住臨汴水閘三十年的傳奇人物。雖已年邁，但只要他親自坐鎮戰場，便能穩住三渠根基並讓治水師如臂使指。"},water_carrier:{short:"每日挑水走街串巷的市井壯漢，踏實可靠。",full:"在臨汴城中，無論達官貴人或前線守軍，都離不開挑水夫一肩擔起的兩桶清泉，是平民中最堅韌的後盾。"},blacksmith_apprentice:{short:"專為水閘打造鐵鍊與絞盤的年輕鐵匠學徒。",full:"日日守在炭爐邊揮錘打鐵的少年，雖非正規軍旅，但一手鐵錘功夫在關鍵時刻也能替守軍敲出破口。"},traveling_doctor:{short:"背負藥箱雲遊四方的郎中，專治水土不服與刀傷。",full:"見多了旱澇之苦的仁醫，每逢戰事便主動隨隊出征。只要踏上戰場，他便會立即替疲憊的主帥包紮止血。"},night_watchman:{short:"深夜提燈打更的巡堤人，總能搶先察覺敵情。",full:"「天乾物燥，小心水賊！」每當夜幕低垂，他手執銅鑼與紙燈籠沿堤巡視，一有風吹草動便立刻回報並抽牌警示。"},fisherman:{short:"駕著扁舟與魚鷹穿梭急流的熟手漁夫。",full:"平時以打魚為生，戰時則將魚叉化作長矛。只要河水暢流起來，他便能趁著波濤替水師撈來更多補給與手牌。"},escort_guard:{short:"押運水票與糧草的江湖鏢師，大刀一橫威風凜凜。",full:"受雇護衛商旅與水車的資深武師。雖不精通水法，但憑藉一身紮實的硬功夫與大刀，總能劈開敵方前排。"},mechanism_artisan:{short:"戴著銅鏡的巧手機關匠，擅長修繕與改造各種水閘。",full:"對木齒輪與青銅絞盤瞭若指掌的奇才。他能一邊在場上協助築防，一邊替我方建築加固耐久度。"},tavern_keeper:{short:"臨汴河畔最熱鬧酒館的掌櫃，消息靈通且慷慨好客。",full:"三教九流都愛來他店裡喝上一碗。他出手闊綽，每次登場都自帶水票與補給，讓戰局運轉更加寬裕。"},storyteller:{short:"醒木一拍說盡三渠興衰的茶館說書人。",full:"看似文弱，實則以故事鼓舞人心。他口中「大禹治水」與「臨汴分汴」的傳奇，總能讓將士在手牌中保留關鍵底牌。"},old_apothecary:{short:"守著藥臼研製水毒解藥的老藥師。",full:"長年與河畔草藥為伍的醫者。在戰場上每過一回合，他都能熬出溫熱藥湯，穩穩替前排同伴與英雄回復元氣。"},linbian_militia:{short:"為保衛家園自發集結的臨汴百姓義勇軍。",full:"當羅三刀逼近城門，臨汴青壯紛紛拿起長槍走上堤防。單打獨鬥或許平凡，但只要同伴越多，他們的氣勢便越強盛！"},pump_guardian:{short:"鎮守高塔水泵的工程守衛，能將死水化為奔流。",full:"負責操作城防巨型提水塔的精銳工兵。一旦就位，他所守護的渠道便能立即獲得豐沛水勢支援。"}},en={unit:"調度兵法：單位進場當回合處於整備（速攻除外），若所在水道達「暢流（水位 ≥ 2）」可減 1 費並獲得攻擊 +1！",building:"築堤兵法：建築進駐站位後可替我方承傷並維持水道增益，適合置於前排保護後排主力或防止水位衰減。",spell:"行水兵法：法術可即時改變水位、治療或打擊敵陣；善用「免費分水」配合法術，能在一回合內打出洪流爆發！"},vn=`
  <div class="inspect-bg-decor" aria-hidden="true">
    <svg viewBox="0 0 800 220" preserveAspectRatio="none">
      <path d="M0,190 Q120,120 260,165 T540,145 T800,175 L800,220 L0,220 Z" fill="rgba(44,39,33,0.06)"/>
      <path d="M0,205 Q180,150 360,188 T700,165 L800,195 L800,220 L0,220 Z" fill="rgba(43,110,125,0.08)"/>
    </svg>
  </div>
`;function gt(e,t,n=!1){var f,m,w,v,y,p,_;if(!t)return;const r=e.querySelector(".inspect-overlay");r&&r.remove();const a=n&&((f=t.upgrade)==null?void 0:f.cost)!==void 0?t.upgrade.cost:t.cost,s=n&&((m=t.upgrade)==null?void 0:m.atk)!==void 0?t.upgrade.atk:t.atk,i=n&&((w=t.upgrade)==null?void 0:w.hp)!==void 0?t.upgrade.hp:t.hp;let o=t.text||"";if(n&&t.upgrade)if(t.upgrade.text)o=t.upgrade.text;else{const h=(y=(v=t.effects)==null?void 0:v[0])==null?void 0:y.value;t.upgrade.value!==void 0&&h!==void 0&&(o=o.replace(String(h),String(t.upgrade.value)));const A=(_=(p=t.effects)==null?void 0:p[0])==null?void 0:_.base;t.upgrade.base!==void 0&&A!==void 0&&(o=o.replace(String(A),String(t.upgrade.base)))}const c=rr.filter(h=>(t.keywords||[]).includes(h.key)||(t.text||"").includes(h.key)),l=ir[t.id],u=l?c.length<=1?l.full:l.short:t.faction==="pirate"?"（背景故事待補）":`${ot[t.faction]||"臨汴"}所屬的重要卡牌，善加調度可左右三渠戰局。`,d=document.createElement("div");d.className="overlay inspect-overlay",d.innerHTML=`
    <div class="modal inspect-modal">
      ${vn}
      <div class="inspect-left">
        <div class="inspect-art-wrap rarity-${t.rarity}">
          ${ue(t)}
          <span class="inspect-seal-stamp">典藏</span>
        </div>
        <div class="inspect-meta">
          <span>勢力：${ot[t.faction]||t.faction}</span>
          <span>稀有度：${sr[t.rarity]||t.rarity}</span>
        </div>
        <div class="inspect-lore-note">
          <strong>水利小箋</strong>
          <p>${en[t.type]||en.spell}</p>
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
        <div class="inspect-effect-box">${o}</div>

        <div class="inspect-lore-story">
          <h4>人物／背景典故</h4>
          <p>${u}</p>
        </div>

        <div class="inspect-skills">
          <h4>技能與關鍵字詳解</h4>
          ${c.length===0?'<div class="inspect-skill-item"><strong>【基礎調度】</strong>此卡牌無複雜關鍵字，出牌即可直接生效；搭配水道「暢流／洪流」能發揮更高價值。</div>':c.map(h=>`
                <div class="inspect-skill-item">
                  <strong>【${h.key}】</strong>${h.desc}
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
  `,d.addEventListener("click",h=>{h.target===d||h.target.id==="btn-close-inspect"?d.remove():h.target.id==="btn-inspect-toggle-upgrade"&&(d.remove(),gt(e,t,!n))}),e.appendChild(d)}function lr(e,t){if(!t)return;const n=e.querySelector(".inspect-overlay");n&&n.remove();const r={attack:"攻擊：對同水道我方前排（空渠則打英雄）造成等同攻擊力的傷害。",steal_water:"截水：使當前水位最高的水道水位 -1。",pollute:"污染：使一條未受污染的水道陷入污染（水位效果失效，回合結束我方單位扣 1 血）。",summon_mercenary:"召喚傭兵：於水道空位召喚 1 名商會傭兵（10血/3攻）。",summon_rusher:"召喚快手：於水道空位召喚 1 名衝渠快手（5血/3攻）。",raise_price:"漲價：使下回合玩家所有手牌費用 +1。",switch_lane_attack:"換渠突襲：移動至另一條水道並發動攻擊。",attack_and_heal_core:"攻擊並回復：造成傷害同時回復敵方水閘 2 點生命。",guard:"守衛：不主動攻擊，所在水道敵方單位受到的傷害 -1。",three_blade_split:"三刀分流：對三條水道我方前排各造成 2 傷（空渠打英雄 1 傷；狂暴時各 +1）。",sever_river:"截江：將水位最高的水道歸零，羅三刀回復等同被截水位的生命。",summon_lackeys:"召嘍囉：於隨機兩條水道各召喚 1 名偷水賊。",breach_charge:"決堤衝鋒：對英雄造成「乾涸水道數 × 2」點傷害（狂暴時有傷 +1）。"},a=t.id==="luo_sandao"?"../boss_luosandao":t.id,s=document.createElement("div");s.className="overlay inspect-overlay",s.innerHTML=`
    <div class="modal inspect-modal">
      ${vn}
      <div class="inspect-left">
        <div class="inspect-art-wrap rarity-rare" style="border-color:#a8322d;">
          ${ue({id:a,name:t.name,faction:t.faction})}
          <span class="inspect-seal-stamp enemy-seal">敵情</span>
        </div>
        <div class="inspect-meta">
          <span>勢力：${ot[t.faction]||t.faction}</span>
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
              <strong>第 ${o+1} 動：</strong>${r[i]||i}
            </div>
          `).join("")}
        </div>

        <div class="inspect-footer-row">
          <span class="inspect-wave-ornament">〰 敵陣軍報 〰</span>
          <button class="btn primary" id="btn-close-inspect">關閉（或點擊空白處）</button>
        </div>
      </div>
    </div>
  `,s.addEventListener("click",i=>{i.target===s||i.target.id==="btn-close-inspect"?s.remove():i.target.id==="btn-inspect-toggle-upgrade"&&(s.remove(),gt(e,cardDef,!upgraded))}),e.appendChild(s)}function or(e,t,n=[]){const r=new Map(t.map(l=>[l.id,l])),a=new Map(n.map(l=>[l.id,l]));function s(l){if(!l)return!1;const u=l.closest("[data-enemy-id]");if(u){const f=a.get(u.dataset.enemyId);if(f)return lr(e,f),!0}const d=l.closest("[data-card-id]");if(d){const f=r.get(d.dataset.cardId);if(f)return gt(e,f,d.dataset.cardUpgraded==="1"),!0}return!1}e.addEventListener("contextmenu",l=>{s(l.target)&&l.preventDefault()}),e.addEventListener("click",l=>{const u=l.target.closest("[data-inspect-btn]");if(u){l.stopPropagation(),l.preventDefault(),s(u);return}const d=l.target.closest(".codex-card[data-card-id], .pile-card-item[data-card-id]");d&&s(d)});let i=null,o=!1;e.addEventListener("touchstart",l=>{if(l.touches.length!==1)return;const u=l.target.closest("[data-card-id], [data-enemy-id]");u&&(o=!1,i=setTimeout(()=>{o=s(u)},420))},{passive:!0});const c=()=>{i&&(clearTimeout(i),i=null)};e.addEventListener("touchmove",c,{passive:!0}),e.addEventListener("touchcancel",c,{passive:!0}),e.addEventListener("touchend",l=>{c(),o&&(l.preventDefault(),o=!1)})}function Fe(e,t,n,r){if(!t||t.length===0){r();return}O.playUnlock();const a=document.createElement("div");a.className="unlock-overlay",a.innerHTML=`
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
                ${Ke(s.rarity)}
                <div class="uc-cost">${s.cost}水</div>
                ${ue(s)}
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
  `,a.querySelector(".unlock-confirm-btn").addEventListener("click",()=>{a.remove(),r()}),e.appendChild(a)}const Q=document.getElementById("stage");Pa(Q);Ua(Q);or(Q,j.cards,Ce.enemies);Q.style.backgroundImage="linear-gradient(rgba(246, 240, 228, 0.68), rgba(235, 226, 206, 0.78)), url('./assets/bg_linbian.webp')";Q.style.backgroundSize="cover";Q.style.backgroundPosition="center";const cr=re();O.setMuted(cr.muted);O.initOnFirstGesture();let x=null;function Ee(e){if(!e)return;const t=new Set(j.starterDeck),n=[...e.deck||[],...e.reserve||[]].map(r=>r.id).filter(r=>!t.has(r));n.length>0&&ca(n),Array.isArray(e.relics)&&e.relics.length>0&&da(e.relics)}function de(){x=null,O.setBgmMode("ambient");const e=Qe(),t=ae(),n=ra(),r=re();O.setMuted(r.muted),Ja(Q,{savedSnapshot:n,profilesData:e,unlockProgress:t,relicCatalog:pe.relics,cardCatalog:j.cards,rewardCardCount:j.cards.filter(a=>a.rarity!=="starter").length,muted:r.muted,onToggleMute:()=>{const a=re(),s=!a.muted;De({...a,muted:s}),O.setMuted(s),s||O.playWater(),de()},onSwitchProfile:a=>{aa(a),de()},onCreateProfile:a=>{at(a),de()},onExportCode:()=>ia(),onImportCode:a=>{la(a),de()},onResumeRun:()=>{O.playPaper(),n&&dr(n)},onAbandonSavedRun:()=>{var a;if(((a=n==null?void 0:n.runState)==null?void 0:a.mode)==="endless"){const s=n.runState.totalLayer||n.runState.currentLayer||0;s>0&&bt(s,!1,void 0,!0);const i={...n.runState,heroHp:Math.max(1,n.runState.heroHp||n.runState.heroMaxHp)};xe(i)}yt(),de()},onStartRun:(a,s="purifier")=>{O.playPaper();const i=ae(),o=s==="pirate"?j.pirateStarterDeck:j.starterDeck;x=hn({seed:a,starterDeck:o,collectedCards:i.collectedCards,faction:s,cardCatalog:j.cards}),he()},onStartEndless:(a,s,i={})=>{O.playPaper();const o=i.faction||"purifier";if(i.reset)sa();else try{const u=cn();if(u&&Array.isArray(u.map)&&u.map.length>0){x={...u,mode:"endless",heroHp:Math.max(1,u.heroHp||u.heroMaxHp||20),relics:[...new Set(s||u.relics||[])]};const d=x.currentNodeId&&x.map.flat().find(m=>m.id===x.currentNodeId);x.currentLayer===0||d&&Array.isArray(d.next)&&d.next.length>0||mn(x),xe(x),he();return}}catch{}const c=ae(),l=o==="pirate"?j.pirateStarterDeck:j.starterDeck;x=pa({seed:a,starterDeck:l,collectedCards:c.collectedCards,startingRelicIds:s,faction:o,cardCatalog:j.cards}),xe(x),he()},onOpenCodex:()=>{const a=ae();Jt(Q,j.cards,pe.relics,a,de,"cards")},onOpenRelicCodex:()=>{const a=ae();Jt(Q,j.cards,pe.relics,a,de,"relics")},onTestUnlock:()=>{const a=j.cards.filter(s=>s.unlock_batch==="U1");Fe(Q,a,`${Ne.U1}（預覽）`,()=>{})}})}function dr(e){x=e.runState,e.screen==="battle"&&e.battleContext?kn(e.battleContext):e.screen==="reward"&&e.rewardContext?wn(e.rewardContext.rewards,e.rewardContext.isElite,e.rewardContext.recovery):e.screen==="shop"&&e.shopInventory?$n(e.shopInventory):e.screen==="event"&&e.eventDef?Ln(e.eventDef,e.eventLayerCol):e.screen==="rest"?xn():he()}function he(){O.setBgmMode("ambient"),(x==null?void 0:x.mode)==="endless"&&xe(x),_e({screen:"map",runState:x}),Xa(Q,x,pe.relics,ur,()=>{_n(Q,x,j.cards,he)},()=>{if((x==null?void 0:x.mode)==="endless"){const e=x.totalLayer||x.currentLayer||0;e>0&&bt(e,!1,void 0,!0),Ee(x),xe({...x,heroHp:Math.max(1,x.heroHp||x.heroMaxHp||20)})}yt(),de()})}function ct(e){O.setBgmMode("ambient");const t=x.mode==="endless",n=t&&x.totalLayer||x.currentLayer;bt(n,e==="victory",void 0,t),Ee(x),t&&xe({...x,heroHp:x.heroMaxHp||20}),yt(),ar(Q,{result:e,runState:x,cardCatalog:j.cards,relicCatalog:pe.relics,onBackHome:de})}function wn(e,t,n=null){O.setBgmMode("ambient"),_e({screen:"reward",runState:x,rewardContext:{rewards:e,isElite:t,recovery:n}}),tr(Q,e,t,{runState:x,cardCatalog:j.cards,recovery:n,onEditDeckSaved:()=>{Ee(x),_e({screen:"reward",runState:x,rewardContext:{rewards:e,isElite:t,recovery:n}})},onComplete:({ticketsGained:r})=>{Ee(x),x.tickets+=r,he()}})}function kn(e){const{state:t,layer:n,col:r,isElite:a,isBoss:s,doubleTickets:i}=e;Wa(Q,t,(c,l)=>{if(c==="defeat"){ct("defeat");return}if(x.heroHp=l.hero.hp,s){const f=()=>{if(x.mode==="endless"){const w=x.endlessCycle||1,v=mn(x),y=document.createElement("div");y.className="overlay",y.innerHTML=`
              <div class="modal">
                <h2>🌊 第 ${w} 輪破關！</h2>
                <p>成功擊敗羅三刀（累計第 ${x.totalLayer} 層），回復 ${v.healed} 點生命！<br/>水勢再漲，準備邁入無盡第 ${x.endlessCycle} 輪（敵人水閘與戰力微幅強化）。</p>
                <button class="btn primary" id="btn-next-endless-cycle">繼續前進</button>
              </div>
            `,y.querySelector("#btn-next-endless-cycle").addEventListener("click",()=>{y.remove(),he()}),Q.appendChild(y)}else ct("victory")},{unlockedNow:m}=rt("U3",j.cards);m.length>0?Fe(Q,m,Ne.U3,f):f();return}const u=yn(x,2),d=()=>{const f=ae(),m=ga(x,a,j.cards,pe.relics,f);i&&(m.tickets*=2),wn(m,a,u)};if(a){const{unlockedNow:f}=rt("U1",j.cards);if(f.length>0){Fe(Q,f,Ne.U1,d);return}}d()},c=>{_e({screen:"battle",runState:x,battleContext:{state:c,layer:n,col:r,isElite:a,isBoss:s,doubleTickets:i}})});const o=re();n===1&&!o.tutorialCompleted&&!t.result&&gn(Q,()=>{De({...re(),tutorialCompleted:!0})})}function dt({layer:e,col:t,encounter:n,isElite:r=!1,isBoss:a=!1,doubleTickets:s=!1}){const i=x.nextBattleBonusWater||0;x.nextBattleBonusWater=0;let o=n;if(x.mode==="endless"&&(x.endlessCycle||1)>1){const l=x.endlessCycle-1;o={...n,coreHp:n.coreHp+l*3}}const{state:c}=Zn({seed:x.seed+(x.totalLayer||e)*100+t|0,deckCardIds:x.deck,encounter:o,cardCatalog:j.cards,enemyCatalog:Ce.enemies,faction:x.faction||"purifier",heroHp:x.heroHp,heroMaxHp:x.heroMaxHp,relics:x.relics,isEliteOrBoss:r||a,bonusStartWater:i});kn({state:c,layer:e,col:t,isElite:r,isBoss:a,doubleTickets:s})}function $n(e){_e({screen:"shop",runState:x,shopInventory:e}),nr(Q,x,e,j.cards,()=>{Ee(x),he()})}function Ln(e,t){_e({screen:"event",runState:x,eventDef:e,eventLayerCol:t});const n=ae();Ya(Q,x,e,{cardCatalog:j.cards,unlockProgress:n,onDone:()=>{Ee(x),he()},onHeroDied:()=>ct("defeat"),onStartBattle:({encounterId:r,doubleTickets:a})=>{const s=Ce.encounters.find(i=>i.id===r);dt({layer:t.layer,col:t.col,encounter:s,isElite:!1,doubleTickets:a})}})}function xn(){_e({screen:"rest",runState:x}),er(Q,x,j.cards,he)}function ur(e){const t=x.map.flat().find(n=>n.id===e);if(t){if(t.visited=!0,x.currentLayer=t.layer,x.totalLayer=(x.totalLayer||0)+1,x.currentNodeId=t.id,t.type==="battle"||t.type==="elite"){const n=t.type==="elite",r=ba(t.layer,n,x,Ce);dt({layer:t.layer,col:t.col,encounter:r,isElite:n})}else if(t.type==="shop"){const n=ae(),r=ka(x,j.cards,pe.relics,n);$n(r)}else if(t.type==="event"){const n=Ea(x,Dn.events);Ln(n,{layer:t.layer,col:t.col})}else if(t.type==="rest")xn();else if(t.type==="boss"){const n=Ce.encounters.find(s=>s.id==="boss_luo_sandao"),r=()=>{dt({layer:t.layer,col:t.col,encounter:n,isBoss:!0})},{unlockedNow:a}=rt("U2",j.cards);a.length>0?Fe(Q,a,Ne.U2,r):r()}}}de();
