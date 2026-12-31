(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=a(r);fetch(r.href,s)}})();const va=["canal_apprentice","canal_apprentice","canal_apprentice","canal_apprentice","purifier_acolyte","purifier_acolyte","divert_chant","divert_chant","clear_spring","water_curtain"],wa=["pirate_lackey","pirate_lackey","pirate_lackey","pirate_lackey","water_interceptor","water_interceptor","snatch_water_chant","snatch_water_chant","cut_cable_blade","murky_wave"],ka=JSON.parse('[{"id":"canal_apprentice","name":"守渠學徒","faction":"purifier","rarity":"starter","cost":1,"type":"unit","atk":2,"hp":2,"keywords":["順流"],"effects":[{"trigger":"flowing","type":"buff_atk","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":3},"art":"assets/cards/canal_apprentice.webp","text":"順流：攻擊 +1"},{"id":"purifier_acolyte","name":"淨水侍從","faction":"purifier","rarity":"starter","cost":2,"type":"unit","atk":2,"hp":3,"keywords":["戰吼","淨化"],"effects":[{"trigger":"battlecry","type":"cleanse","target":"self_lane"}],"unlock_batch":null,"upgrade":{"atk":3,"hp":4},"art":"assets/cards/purifier_acolyte.webp","text":"戰吼：淨化所在水道"},{"id":"divert_chant","name":"引水訣","faction":"purifier","rarity":"starter","cost":1,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"water_level","target":"selected_lane","value":1},{"trigger":"cast","type":"draw","target":"self","value":1}],"unlock_batch":null,"upgrade":{"cost":0},"art":"assets/cards/divert_chant.webp","text":"指定水道水位 +1，抽 1 張牌"},{"id":"clear_spring","name":"清泉術","faction":"purifier","rarity":"starter","cost":2,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"heal","target":"hero_or_friendly_unit","value":3}],"unlock_batch":null,"upgrade":{"cost":1,"value":4},"art":"assets/cards/clear_spring.webp","text":"回復英雄 3 點生命，或一個我方單位 3 點"},{"id":"water_curtain","name":"水幕","faction":"purifier","rarity":"starter","cost":1,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"buff_hp","target":"selected_lane_friendly_units","value":2}],"unlock_batch":null,"upgrade":{"value":3},"art":"assets/cards/water_curtain.webp","text":"指定水道我方單位生命 +2（本場戰鬥）"},{"id":"canal_child","name":"引渠童","faction":"purifier","rarity":"common","cost":1,"type":"unit","atk":1,"hp":2,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"water_level","target":"self_lane","value":1}],"unlock_batch":null,"upgrade":{"atk":2,"hp":3},"art":"assets/cards/canal_child.webp","text":"戰吼：所在水道水位 +1"},{"id":"levee_mason","name":"築堤匠","faction":"purifier","rarity":"common","cost":2,"type":"unit","atk":1,"hp":4,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"water_level","target":"self_lane","value":1},{"trigger":"aura","type":"prevent_decay","target":"self_lane"}],"unlock_batch":null,"upgrade":{"atk":2,"hp":5},"art":"assets/cards/levee_mason.webp","text":"戰吼：所在水道水位 +1；所在水道水位不衰減"},{"id":"reservoir_turtle","name":"蓄水龜","faction":"purifier","rarity":"common","cost":2,"type":"unit","atk":0,"hp":5,"keywords":["蓄水"],"effects":[{"trigger":"deathrattle","type":"gain_water","value":2}],"unlock_batch":null,"upgrade":{"atk":1,"hp":6},"art":"assets/cards/reservoir_turtle.webp","text":"蓄水：死亡時獲得 2 點水量"},{"id":"curtain_guard","name":"水幕衛士","faction":"purifier","rarity":"common","cost":2,"type":"unit","atk":2,"hp":4,"keywords":["順流"],"effects":[{"trigger":"flowing","type":"damage_reduction","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":5},"art":"assets/cards/curtain_guard.webp","text":"順流：受到的傷害 -1"},{"id":"counterflow_angler","name":"逆流漁翁","faction":"purifier","rarity":"common","cost":2,"type":"unit","atk":2,"hp":3,"keywords":["戰吼","逆流"],"effects":[{"trigger":"battlecry","type":"draw_if_dry","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":4},"art":"assets/cards/counterflow_angler.webp","text":"戰吼：若所在水道乾涸，抽 1 張牌"},{"id":"flowing_swordsman","name":"順流劍客","faction":"purifier","rarity":"common","cost":3,"type":"unit","atk":3,"hp":3,"keywords":["順流"],"effects":[{"trigger":"flowing","type":"grant_haste"}],"unlock_batch":null,"upgrade":{"atk":4,"hp":4},"art":"assets/cards/flowing_swordsman.webp","text":"順流：速攻"},{"id":"purifying_rain","name":"淨化之雨","faction":"purifier","rarity":"common","cost":2,"type":"spell","atk":null,"hp":null,"keywords":["淨化"],"effects":[{"trigger":"cast","type":"cleanse_all"},{"trigger":"cast","type":"heal_all_friendly_units","value":1}],"unlock_batch":null,"upgrade":{"cost":1,"value":2},"art":"assets/cards/purifying_rain.webp","text":"淨化所有水道，我方單位各回復 1"},{"id":"torrent_impact","name":"激流衝擊","faction":"purifier","rarity":"common","cost":2,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"damage_by_water_level","target":"enemy_unit","base":2}],"unlock_batch":null,"upgrade":{"base":3},"art":"assets/cards/torrent_impact.webp","text":"對一個敵方單位造成「其所在水道水位 +2」點傷害"},{"id":"heart_of_drought","name":"乾涸之心","faction":"purifier","rarity":"rare","cost":1,"type":"spell","atk":null,"hp":null,"keywords":["逆流"],"effects":[{"trigger":"cast","type":"set_water_level","target":"selected_lane","value":0},{"trigger":"cast","type":"draw","target":"self","value":2}],"unlock_batch":null,"upgrade":{"cost":0},"art":"assets/cards/heart_of_drought.webp","text":"指定水道水位降為 0，抽 2 張牌"},{"id":"waterwheel","name":"水車","faction":"purifier","rarity":"rare","cost":2,"type":"building","atk":0,"hp":4,"keywords":["建築卡"],"effects":[{"trigger":"turn_start","type":"water_level","target":"self_lane","value":1}],"unlock_batch":null,"upgrade":{"hp":6},"art":"assets/cards/waterwheel.webp","text":"建築：每回合開始，所在水道水位 +1"},{"id":"counterflow_boat","name":"逆流孤舟","faction":"purifier","rarity":"rare","cost":3,"type":"unit","atk":4,"hp":3,"keywords":["逆流"],"effects":[{"trigger":"dry","type":"buff_atk","value":2}],"unlock_batch":null,"upgrade":{"atk":5,"hp":4},"art":"assets/cards/counterflow_boat.webp","text":"逆流：攻擊 +2"},{"id":"flood_priest","name":"洪流祭司","faction":"purifier","rarity":"rare","cost":4,"type":"unit","atk":3,"hp":5,"keywords":[],"effects":[{"trigger":"on_flood_reached","type":"damage_lane_front","value":3}],"unlock_batch":null,"upgrade":{"atk":4,"hp":6},"art":"assets/cards/flood_priest.webp","text":"所在水道水位變為 3 時，對敵方前排造成 3 點傷害"},{"id":"divert_decree","name":"分水令","faction":"purifier","rarity":"rare","cost":0,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"free_divert","value":2}],"unlock_batch":"U1","upgrade":{"value":3},"art":"assets/cards/divert_decree.webp","text":"本回合分水不花水量（限 2 次）"},{"id":"nourish_earth","name":"潤澤大地","faction":"purifier","rarity":"rare","cost":3,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"water_level_two_lanes","value":1},{"trigger":"cast","type":"draw","target":"self","value":1}],"unlock_batch":"U1","upgrade":{"cost":2},"art":"assets/cards/nourish_earth.webp","text":"指定兩條水道水位各 +1，抽 1 張牌"},{"id":"master_purifier","name":"清渠大師","faction":"purifier","rarity":"epic","cost":4,"type":"unit","atk":3,"hp":6,"keywords":["淨化"],"effects":[{"trigger":"on_cleanse","type":"draw_and_water","draw":1,"water":1}],"unlock_batch":"U2","upgrade":{"atk":4,"hp":7},"art":"assets/cards/master_purifier.webp","text":"你淨化一條水道時，抽 1 張牌並獲得 1 點水量"},{"id":"levee_colossus","name":"堤防巨像","faction":"purifier","rarity":"rare","cost":4,"type":"unit","atk":2,"hp":8,"keywords":["順流"],"effects":[{"trigger":"aura","type":"prevent_decay","target":"self_lane"},{"trigger":"flowing","type":"buff_atk","value":2}],"unlock_batch":"U2","upgrade":{"atk":3,"hp":9},"art":"assets/cards/levee_colossus.webp","text":"所在水道水位不衰減；順流：攻擊 +2"},{"id":"all_canals_one","name":"萬渠歸一","faction":"purifier","rarity":"epic","cost":5,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"water_level_all","value":1},{"trigger":"cast","type":"temp_atk_all_friendly","value":1}],"unlock_batch":"U3","upgrade":{"cost":4},"art":"assets/cards/all_canals_one.webp","text":"三條水道水位各 +1，我方單位本回合攻擊 +1"},{"id":"old_master_shen_yuan","name":"老渠主・沈淵","faction":"purifier","rarity":"epic","cost":5,"type":"unit","atk":4,"hp":7,"keywords":["戰吼","淨化","順流"],"effects":[{"trigger":"battlecry","type":"cleanse_all"},{"trigger":"flowing","type":"immune_pollution"}],"unlock_batch":"U3","upgrade":{"atk":5,"hp":8},"art":"assets/cards/old_master_shen_yuan.webp","text":"戰吼：淨化所有水道；順流：免疫污染"},{"id":"water_carrier","name":"挑水夫","faction":"neutral","rarity":"common","cost":1,"type":"unit","atk":1,"hp":3,"keywords":["蓄水"],"effects":[{"trigger":"deathrattle","type":"gain_water","value":1}],"unlock_batch":null,"upgrade":{"atk":2,"hp":4},"art":"assets/cards/water_carrier.webp","text":"蓄水：死亡時獲得 1 點水量"},{"id":"blacksmith_apprentice","name":"鐵匠學徒","faction":"neutral","rarity":"common","cost":2,"type":"unit","atk":3,"hp":2,"keywords":[],"effects":[],"unlock_batch":null,"upgrade":{"atk":4,"hp":3},"art":"assets/cards/blacksmith_apprentice.webp","text":"無"},{"id":"traveling_doctor","name":"行腳醫","faction":"neutral","rarity":"common","cost":2,"type":"unit","atk":1,"hp":3,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"heal_hero","value":3}],"unlock_batch":null,"upgrade":{"atk":2,"hp":4},"art":"assets/cards/traveling_doctor.webp","text":"戰吼：英雄回復 3 點生命"},{"id":"night_watchman","name":"守夜人","faction":"neutral","rarity":"common","cost":2,"type":"unit","atk":2,"hp":4,"keywords":["遠程"],"effects":[],"unlock_batch":null,"upgrade":{"atk":3,"hp":5},"art":"assets/cards/night_watchman.webp","text":"遠程"},{"id":"fisherman","name":"漁夫","faction":"neutral","rarity":"common","cost":3,"type":"unit","atk":3,"hp":4,"keywords":["順流"],"effects":[{"trigger":"turn_start_flowing","type":"draw","value":1}],"unlock_batch":null,"upgrade":{"atk":4,"hp":5},"art":"assets/cards/fisherman.webp","text":"順流：每回合開始抽 1 張牌"},{"id":"escort_guard","name":"鏢師","faction":"neutral","rarity":"common","cost":4,"type":"unit","atk":4,"hp":5,"keywords":["速攻"],"effects":[],"unlock_batch":null,"upgrade":{"atk":5,"hp":6},"art":"assets/cards/escort_guard.webp","text":"速攻"},{"id":"mechanism_artisan","name":"機關匠","faction":"neutral","rarity":"rare","cost":3,"type":"unit","atk":2,"hp":4,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"water_level","target":"selected_lane","value":1},{"trigger":"battlecry","type":"draw","target":"self","value":1}],"unlock_batch":"U1","upgrade":{"atk":3,"hp":5},"art":"assets/cards/mechanism_artisan.webp","text":"戰吼：指定水道水位 +1，抽 1 張牌"},{"id":"tavern_keeper","name":"酒館老闆","faction":"neutral","rarity":"rare","cost":3,"type":"unit","atk":2,"hp":5,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"draw","target":"self","value":2},{"trigger":"battlecry","type":"discard_select","value":1}],"unlock_batch":"U1","upgrade":{"atk":3,"hp":6},"art":"assets/cards/tavern_keeper.webp","text":"戰吼：抽 2 張牌，棄 1 張牌"},{"id":"storyteller","name":"說書人","faction":"neutral","rarity":"rare","cost":2,"type":"unit","atk":1,"hp":4,"keywords":[],"effects":[{"trigger":"turn_start","type":"water_level_random","value":1}],"unlock_batch":"U2","upgrade":{"atk":2,"hp":5},"art":"assets/cards/storyteller.webp","text":"每回合開始：隨機一條水道水位 +1"},{"id":"old_apothecary","name":"老藥師","faction":"neutral","rarity":"rare","cost":3,"type":"unit","atk":2,"hp":4,"keywords":["戰吼","淨化"],"effects":[{"trigger":"battlecry","type":"cleanse","target":"self_lane"},{"trigger":"battlecry","type":"heal_hero","value":2}],"unlock_batch":"U2","upgrade":{"atk":3,"hp":5},"art":"assets/cards/old_apothecary.webp","text":"戰吼：淨化一條水道，英雄回復 2 點生命"},{"id":"linbian_militia","name":"臨汴義勇","faction":"neutral","rarity":"epic","cost":5,"type":"unit","atk":5,"hp":6,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"all_wet_buff_and_haste","atk":2}],"unlock_batch":"U3","upgrade":{"atk":6,"hp":7},"art":"assets/cards/linbian_militia.webp","text":"戰吼：若三條水道都有水，攻擊 +2 並速攻"},{"id":"pump_guardian","name":"泵站守護者","faction":"neutral","rarity":"epic","cost":5,"type":"unit","atk":4,"hp":8,"keywords":[],"effects":[{"trigger":"turn_start","type":"water_level_random","value":1}],"unlock_batch":"U3","upgrade":{"atk":5,"hp":9},"art":"assets/cards/pump_guardian.webp","text":"每回合開始：隨機一條水道水位 +1"},{"id":"pirate_lackey","name":"水賊嘍囉","faction":"pirate","rarity":"starter","cost":1,"type":"unit","atk":2,"hp":1,"keywords":["速攻"],"effects":[],"unlock_batch":null,"upgrade":{"atk":3,"hp":2},"art":"assets/cards/pirate-shuizeilouluo.webp","text":"速攻"},{"id":"water_interceptor","name":"截流手","faction":"pirate","rarity":"starter","cost":2,"type":"unit","atk":2,"hp":3,"keywords":["戰吼","截流"],"effects":[{"trigger":"battlecry","type":"water_level","target":"self_lane","value":-1},{"trigger":"battlecry","type":"gain_water","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":4},"art":"assets/cards/pirate-jieliushou.webp","text":"戰吼：所在水道水位 -1，獲得 1 點水量"},{"id":"snatch_water_chant","name":"搶水訣","faction":"pirate","rarity":"starter","cost":1,"type":"spell","atk":null,"hp":null,"keywords":["截流"],"effects":[{"trigger":"cast","type":"water_level","target":"selected_lane","value":-1},{"trigger":"cast","type":"draw","value":1}],"unlock_batch":null,"upgrade":{"cost":0},"art":"assets/cards/pirate-qiangshuijue.webp","text":"指定水道水位 -1，抽 1 張牌"},{"id":"cut_cable_blade","name":"砍纜刀","faction":"pirate","rarity":"starter","cost":2,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"damage_enemy_unit","target":"enemy_unit","value":3}],"unlock_batch":null,"upgrade":{"value":4},"art":"assets/cards/pirate-kanlandao.webp","text":"對一個敵方單位造成 3 點傷害"},{"id":"murky_wave","name":"濁浪","faction":"pirate","rarity":"starter","cost":1,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"temp_atk_lane_friendly","target":"selected_lane","value":1}],"unlock_batch":null,"upgrade":{"value":2},"art":"assets/cards/pirate-zhuolang.webp","text":"指定水道我方單位本回合攻擊 +1"},{"id":"boarder","name":"跳幫手","faction":"pirate","rarity":"common","cost":1,"type":"unit","atk":2,"hp":2,"keywords":["逆流"],"effects":[{"trigger":"dry","type":"buff_atk","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":3},"art":"assets/cards/pirate-tiaobangshou.webp","text":"逆流：攻擊 +1"},{"id":"oarsman","name":"搖櫓手","faction":"pirate","rarity":"common","cost":1,"type":"unit","atk":1,"hp":2,"keywords":["戰吼","截流","隨機"],"effects":[{"trigger":"battlecry","type":"water_level_random","value":-1}],"unlock_batch":null,"upgrade":{"atk":2,"hp":3},"art":"assets/cards/pirate-yaolushou.webp","text":"戰吼：隨機一條水道水位 -1"},{"id":"powder_keg","name":"火藥桶","faction":"pirate","rarity":"common","cost":2,"type":"unit","atk":0,"hp":3,"keywords":[],"effects":[{"trigger":"deathrattle","type":"damage_front_enemy","value":2}],"unlock_batch":null,"upgrade":{"value":3},"art":"assets/cards/pirate-huoyaotong.webp","text":"死亡時：對所在水道敵方前排造成 2 點傷害"},{"id":"blade_bannerman","name":"刀旗手","faction":"pirate","rarity":"common","cost":2,"type":"unit","atk":2,"hp":3,"keywords":[],"effects":[{"trigger":"aura","type":"buff_other_haste_atk","value":1}],"unlock_batch":null,"upgrade":{"atk":3,"hp":4},"art":"assets/cards/pirate-daoqishou.webp","text":"你其他速攻單位攻擊 +1"},{"id":"water_ghost","name":"水鬼","faction":"pirate","rarity":"common","cost":2,"type":"unit","atk":3,"hp":2,"keywords":["逆流"],"effects":[{"trigger":"dry","type":"grant_haste"}],"unlock_batch":null,"upgrade":{"atk":4,"hp":3},"art":"assets/cards/pirate-shuigui.webp","text":"逆流：速攻"},{"id":"turbid_flow_art","name":"濁流術","faction":"pirate","rarity":"common","cost":2,"type":"spell","atk":null,"hp":null,"keywords":["截流"],"effects":[{"trigger":"cast","type":"water_level","target":"selected_lane","value":-1},{"trigger":"cast","type":"damage_lane_enemies","target":"selected_lane","value":1}],"unlock_batch":null,"upgrade":{"cost":1},"art":"assets/cards/pirate-zhuoliushu.webp","text":"指定水道水位 -1，該水道敵方單位各受 1 點傷害"},{"id":"grappling_rope","name":"劫船索","faction":"pirate","rarity":"common","cost":2,"type":"spell","atk":null,"hp":null,"keywords":[],"effects":[{"trigger":"cast","type":"move_enemy_adjacent","target":"enemy_unit"}],"unlock_batch":null,"upgrade":{"cost":1},"art":"assets/cards/pirate-jiechuansuo.webp","text":"將一個敵方單位移到相鄰水道（上下游位置不變）"},{"id":"sunken_wreck","name":"沉船殘骸","faction":"pirate","rarity":"common","cost":2,"type":"building","atk":0,"hp":4,"keywords":["建築卡","截流"],"effects":[{"trigger":"turn_start","type":"water_level","target":"self_lane","value":-1},{"trigger":"turn_start","type":"gain_water","value":1}],"unlock_batch":null,"upgrade":{"hp":6},"art":"assets/cards/pirate-chenchuancanhai.webp","text":"每回合開始：所在水道水位 -1，獲得 1 點水量"},{"id":"intercept_first_mate","name":"截流大副","faction":"pirate","rarity":"rare","cost":3,"type":"unit","atk":3,"hp":4,"keywords":["戰吼","截流"],"effects":[{"trigger":"battlecry","type":"drain_to_zero_gain_water","target":"self_lane"}],"unlock_batch":null,"upgrade":{"atk":4,"hp":5},"art":"assets/cards/pirate-jieliudafu.webp","text":"戰吼：指定水道水位降為 0，每降低 1 點獲得 1 點水量"},{"id":"twin_blade_assassin","name":"雙刀客","faction":"pirate","rarity":"rare","cost":3,"type":"unit","atk":4,"hp":3,"keywords":["速攻"],"effects":[{"trigger":"on_kill","type":"refresh_attack"}],"unlock_batch":null,"upgrade":{"atk":5,"hp":4},"art":"assets/cards/pirate-shuangdaoke.webp","text":"速攻；攻擊擊殺單位時，可再攻擊一次"},{"id":"raging_turbid_waves","name":"濁浪滔天","faction":"pirate","rarity":"rare","cost":3,"type":"spell","atk":null,"hp":null,"keywords":["截流"],"effects":[{"trigger":"cast","type":"water_level_all","value":-1},{"trigger":"cast","type":"damage_all_enemies","value":1}],"unlock_batch":null,"upgrade":{"cost":2},"art":"assets/cards/pirate-zhuolangtaotian.webp","text":"所有水道水位 -1，敵方單位各受 1 點傷害"},{"id":"snatch_water_decree","name":"搶水令","faction":"pirate","rarity":"rare","cost":0,"type":"spell","atk":null,"hp":null,"keywords":["截流"],"effects":[{"trigger":"cast","type":"free_intercept","value":1},{"trigger":"cast","type":"draw","value":1}],"unlock_batch":"U1","upgrade":{"value":2},"art":"assets/cards/pirate-qiangshuiling.webp","text":"本回合第一次截流（水位 -1）免費，抽 1 張牌"},{"id":"night_raid_ship","name":"夜襲船","faction":"pirate","rarity":"rare","cost":3,"type":"unit","atk":3,"hp":3,"keywords":["戰吼","隨機"],"effects":[{"trigger":"battlecry","type":"damage_core","value":2}],"unlock_batch":"U1","upgrade":{"atk":4,"hp":4},"art":"assets/cards/pirate-yexichuan.webp","text":"戰吼：隨機一條水道，對敵方核心造成 2 點傷害"},{"id":"cable_breaker","name":"斷纜師","faction":"pirate","rarity":"rare","cost":4,"type":"unit","atk":3,"hp":5,"keywords":["戰吼"],"effects":[{"trigger":"battlecry","type":"destroy_enemy_building","target":"self_lane"}],"unlock_batch":"U2","upgrade":{"atk":4,"hp":6},"art":"assets/cards/pirate-duanlanshi.webp","text":"戰吼：摧毀一個敵方建築"},{"id":"ride_the_crest","name":"借洪峰","faction":"pirate","rarity":"rare","cost":4,"type":"unit","atk":4,"hp":4,"keywords":[],"effects":[{"trigger":"flooding","type":"buff_atk","value":3},{"trigger":"flooding","type":"grant_haste"}],"unlock_batch":"U2","upgrade":{"atk":5,"hp":5},"art":"assets/cards/pirate-jiehongfeng.webp","text":"所在水道洪流（水位 3）時，攻擊 +3 並速攻"},{"id":"breach_dike","name":"決堤","faction":"pirate","rarity":"epic","cost":4,"type":"spell","atk":null,"hp":null,"keywords":["截流"],"effects":[{"trigger":"cast","type":"drain_to_zero_damage_lane","target":"selected_lane","base":2}],"unlock_batch":"U2","upgrade":{"base":3},"art":"assets/cards/pirate-juedi.webp","text":"指定水道水位降為 0，對該水道敵方單位造成「降低水位 +2」點傷害"},{"id":"sever_river_decree","name":"截江令","faction":"pirate","rarity":"epic","cost":5,"type":"spell","atk":null,"hp":null,"keywords":["截流"],"effects":[{"trigger":"cast","type":"water_level_all","value":-1},{"trigger":"cast","type":"temp_atk_all_friendly","value":1}],"unlock_batch":"U3","upgrade":{"cost":4},"art":"assets/cards/pirate-jiejiangling.webp","text":"三條水道水位各 -1，我方單位本回合攻擊 +1"},{"id":"old_pirate_guijianchou","name":"老水賊・鬼見愁","faction":"pirate","rarity":"epic","cost":5,"type":"unit","atk":5,"hp":6,"keywords":["戰吼","截流"],"effects":[{"trigger":"battlecry","type":"all_lanes_drain_draw_on_dry","value":1}],"unlock_batch":"U3","upgrade":{"atk":6,"hp":7},"art":"assets/cards/pirate-guijianchou.webp","text":"戰吼：所有水道水位 -1，每有一條因此乾涸，抽 1 張牌"}]'),j={starterDeck:va,pirateStarterDeck:wa,cards:ka},$a=[{id:"water_thief",name:"偷水賊",faction:"pirate",hp:5,atk:2,keywords:[],intentCycle:["attack","steal_water"],text:"攻擊→截水（水位最高的水道 -1）"},{id:"canal_rusher",name:"衝渠快手",faction:"pirate",hp:5,atk:3,keywords:["速攻"],intentCycle:["attack"],text:"速攻進場，專打同一水道"},{id:"pollution_thrower",name:"污染投手",faction:"pirate",hp:5,atk:1,keywords:[],intentCycle:["pollute","attack"],text:"污染一條水道→攻擊"},{id:"merchant_mercenary",name:"商會傭兵",faction:"merchant",hp:8,atk:3,keywords:[],intentCycle:["attack"],text:"守前排攻擊"},{id:"hoarder_carter",name:"囤水車夫",faction:"merchant",hp:6,atk:1,keywords:[],intentCycle:["attack","attack","summon_mercenary"],text:"每 3 回合召喚 1 名商會傭兵（場上上限 2）"},{id:"leech_swarm",name:"水蛭群",faction:"pollution",hp:6,atk:2,keywords:[],intentCycle:["attack_and_heal_core"],text:"攻擊並回復核心 2 點"},{id:"drought_walker",name:"乾涸行者",faction:"neutral",hp:8,atk:2,keywords:["逆流"],intentCycle:["attack"],text:"所在水道水位 0 時攻擊 +2"},{id:"iron_gate_guard",name:"鐵閘守衛",faction:"merchant",hp:14,atk:1,keywords:[],intentCycle:["guard"],text:"不攻擊，所在水道敵方單位受傷 -1"},{id:"abacus_liu",name:"算盤劉",faction:"merchant",hp:16,atk:2,keywords:[],intentCycle:["attack","summon_mercenary","raise_price"],text:"菁英：每 3 回合漲價（下回合卡費 +1）並召喚傭兵"},{id:"wave_turner",name:"浪裡翻",faction:"pirate",hp:14,atk:3,keywords:["速攻"],intentCycle:["steal_water","switch_lane_attack","steal_water","summon_rusher"],text:"菁英：速攻換水道突襲，截水頻率翻倍"},{id:"luo_sandao",name:"截江客・羅三刀",faction:"pirate",hp:36,atk:2,keywords:[],intentCycle:["three_blade_split","sever_river","summon_lackeys","breach_charge"],text:"Boss：三刀分流／截江／召嘍囉／決堤衝鋒；核心 ≤ 12 血狂暴"}],La=[{id:"tutorial_thieves",name:"教學遭遇：偷水賊",tier:"tutorial",floors:[1],coreHp:12,units:[{enemyId:"water_thief",lane:"north",slot:"downstream"},{enemyId:"water_thief",lane:"south",slot:"downstream"}]},{id:"pirate_raiders",name:"海盜斥候",tier:"early",floors:[2,3],coreHp:14,units:[{enemyId:"water_thief",lane:"north",slot:"downstream"},{enemyId:"canal_rusher",lane:"mid",slot:"downstream"}]},{id:"pirate_ambush",name:"雙路截流",tier:"early",floors:[2,3],coreHp:15,units:[{enemyId:"canal_rusher",lane:"north",slot:"downstream"},{enemyId:"water_thief",lane:"south",slot:"downstream"}]},{id:"toxic_pirates",name:"濁流盜夥",tier:"mid",floors:[4,5,6],coreHp:16,units:[{enemyId:"pollution_thrower",lane:"mid",slot:"upstream"},{enemyId:"leech_swarm",lane:"mid",slot:"downstream"},{enemyId:"water_thief",lane:"north",slot:"downstream"}]},{id:"merchant_convoy",name:"商會護衛隊",tier:"mid",floors:[4,5,6],coreHp:16,units:[{enemyId:"merchant_mercenary",lane:"mid",slot:"downstream"},{enemyId:"hoarder_carter",lane:"mid",slot:"upstream"},{enemyId:"pollution_thrower",lane:"south",slot:"downstream"}]},{id:"iron_blockade",name:"鐵閘封鎖線",tier:"late",floors:[7,8],coreHp:21,units:[{enemyId:"iron_gate_guard",lane:"mid",slot:"downstream"},{enemyId:"hoarder_carter",lane:"mid",slot:"upstream"},{enemyId:"drought_walker",lane:"north",slot:"downstream"}]},{id:"mixed_assault",name:"三渠混戰",tier:"late",floors:[7,8],coreHp:22,units:[{enemyId:"drought_walker",lane:"north",slot:"downstream"},{enemyId:"merchant_mercenary",lane:"mid",slot:"downstream"},{enemyId:"pollution_thrower",lane:"south",slot:"upstream"},{enemyId:"leech_swarm",lane:"south",slot:"downstream"}]},{id:"elite_abacus_liu",name:"菁英：商會帳房・算盤劉",tier:"elite",floors:[4,5,6,7,8],coreHp:24,units:[{enemyId:"abacus_liu",lane:"mid",slot:"upstream"},{enemyId:"merchant_mercenary",lane:"mid",slot:"downstream"}]},{id:"elite_wave_turner",name:"菁英：海盜二當家・浪裡翻",tier:"elite",floors:[4,5,6,7,8],coreHp:22,units:[{enemyId:"wave_turner",lane:"north",slot:"downstream"},{enemyId:"water_thief",lane:"south",slot:"downstream"}]},{id:"boss_luo_sandao",name:"Boss：截江客・羅三刀",tier:"boss",floors:[10],coreHp:36,units:[{enemyId:"luo_sandao",lane:"mid",slot:"upstream"}]}],Me={enemies:$a,encounters:La},xa=[{id:"dry_well",title:"乾井",description:"路旁一口枯井井壁龜裂，井底似乎閃著微光。",options:[{id:"repair_well",label:"花 20 水票修井 → 獲得遺物「淨水珠」",costTickets:20},{id:"explore_well",label:"下井探查 → 50% 獲得隨機稀有卡，50% 損失 4 點生命",costTickets:0}]},{id:"merchant_cart",title:"商會水車",description:"一輛滿載清水的商會水車停在渠邊，護衛正清點帳冊。",options:[{id:"buy_water",label:"買水：花 30 水票 → 下一場戰鬥起始水量 +2",costTickets:30},{id:"rob_water",label:"搶水：與商會護衛隊交戰 → 勝利獲得雙倍水票",costTickets:0}]},{id:"drifting_crate",title:"漂流木箱",description:"一個封緊的木箱順著渠水漂來，箱角刻著臨汴商號的印記。",options:[{id:"open_crate",label:"打開木箱 → 50% 獲得隨機 1 張卡，50% 獲得 25 水票",costTickets:0},{id:"release_crate",label:"放走木箱 → 回復 4 點生命",costTickets:0}]},{id:"old_keeper",title:"老守渠人",description:"白髮蒼蒼的老守渠人坐在閘門邊，正擦拭一把生鏽的鐵鏟。",options:[{id:"listen_story",label:"聽他講古 → 升級牌組中隨機 1 張未升級卡",costTickets:0},{id:"invite_companion",label:"請他同行 → 牌組加入「老渠主・沈淵」，生命上限 -3",costTickets:0}]}],Ea={events:xa},Ta=[{id:"reservoir",name:"蓄水池",text:"回合結束未用完的水量保留 1 點到下回合"},{id:"divert_compass",name:"分水羅盤",text:"每場戰鬥第一次分水免費"},{id:"purify_pearl",name:"淨水珠",text:"每場戰鬥開始，隨機一條水道水位 +1"},{id:"levee_map",name:"堤防圖",text:"修渠（休息點）額外回復 3 點生命"},{id:"intercept_hook",name:"截流鉤",text:"敵人截水時，你抽 1 張牌"},{id:"ticket_pouch",name:"水票袋",text:"戰鬥獎勵水票 +25%"},{id:"lotus_lamp",name:"蓮花盞",text:"英雄技能費用 -1（最低 1）"},{id:"ration_bag",name:"乾糧袋",text:"每場戰鬥第一回合多抽 1 張牌"},{id:"iron_gate_key",name:"鐵閘鑰匙",text:"菁英與 Boss 戰開始時，中渠水位為 2"},{id:"water_gauge",name:"水位尺",text:"洪流傷害 +1"},{id:"water_charm",name:"避水符",text:"每場戰鬥英雄第一次受到的傷害 -3"},{id:"merchant_iou",name:"商會欠條",text:"商店所有價格 -20%"}],ue={relics:Ta};function me(e){let t=e+1831565813|0,a=Math.imul(t^t>>>15,t|1);return a^=a+Math.imul(a^a>>>7,a|61),{value:((a^a>>>14)>>>0)/4294967296,nextState:t}}function Qt(e){const{value:t,nextState:a}=me(e.rngState);return e.rngState=a,t}function we(e,t){const a=Math.floor(Qt(e)*t.length);return t[a]}function ut(e,t){const a=[...t];for(let n=a.length-1;n>0;n--){const r=Math.floor(Qt(e)*(n+1));[a[n],a[r]]=[a[r],a[n]]}return a}const M=["north","mid","south"],F={north:"北渠",mid:"中渠",south:"南渠"},We=3,Ia=10,Kt=5,qt=2;function pe(e,t){return(e.relics||[]).includes(t)}function pt(e){var t;return((t=e.hero)==null?void 0:t.faction)==="pirate"&&(e.freeInterceptLeft||0)>0?0:pe(e,"lotus_lamp")?Math.max(1,qt-1):qt}function Yt(e){return Math.min(6,2+Math.max(1,e))}function Aa(e){return e<=0?"乾涸":e===1?"涓流":e===2?"暢流":"洪流"}function Sa(e){for(const t of["downstream","upstream"]){const a=e.playerSlots[t];if(a&&(a.effects||[]).some(n=>n.trigger==="aura"&&n.type==="prevent_decay"))return!0}return!1}function ft(e){if(e.waterLevel<2)return!1;for(const t of["downstream","upstream"]){const a=e.playerSlots[t];if(a&&(a.effects||[]).some(n=>n.trigger==="flowing"&&n.type==="immune_pollution"))return!0}return!1}function Ma(e,t){return e.hp=Math.max(0,e.hp-t),e.hp<=0}function J(e,t,a,n,r,s,i="combat"){const o=e.lanes[a],c=t==="player"?o.playerSlots:o.enemySlots,l=c[n];if(!l)return!1;let u=r;if(t==="player"){if(!o.polluted&&o.waterLevel>=2)for(const f of l.effects||[])f.trigger==="flowing"&&f.type==="damage_reduction"&&(u=Math.max(0,u-f.value))}else for(const f of["downstream","upstream"]){const h=o.enemySlots[f];if(h&&h.enemyId==="iron_gate_guard"){u=Math.max(0,u-1);break}}const d=Ma(l,u);if(s.push({type:"UNIT_DAMAGED",side:t,lane:a,slot:n,unitId:l.instanceId,amount:u,remainingHp:l.hp,source:i}),d&&(c[n]=null,s.push({type:"UNIT_DIED",side:t,lane:a,slot:n,unitId:l.instanceId,name:l.name}),t==="player")){for(const f of l.effects||[])if(f.trigger==="deathrattle"&&f.type==="gain_water")e.water+=f.value,s.push({type:"WATER_GAINED",amount:f.value,source:"reservoir_keyword"});else if(f.trigger==="deathrattle"&&f.type==="damage_front_enemy"){const h=o.enemySlots.downstream?"downstream":o.enemySlots.upstream?"upstream":null;h&&J(e,"enemy",a,h,f.value,s,"deathrattle")}}return d}function De(e,t,a,n="combat"){e.enemyCore.hp=Math.max(0,e.enemyCore.hp-t),a.push({type:"CORE_DAMAGED",amount:t,remainingHp:e.enemyCore.hp,source:n}),e.enemyCore.hp<=0&&(e.result="victory",a.push({type:"BATTLE_ENDED",result:"victory"}))}function qe(e,t,a,n="combat"){let r=t;pe(e,"water_charm")&&!e.usedWaterCharmThisBattle&&r>0&&(r=Math.max(0,r-3),e.usedWaterCharmThisBattle=!0,a.push({type:"RELIC_TRIGGERED",relicId:"water_charm"})),e.hero.hp=Math.max(0,e.hero.hp-r),a.push({type:"HERO_DAMAGED",amount:r,remainingHp:e.hero.hp,source:n}),e.hero.hp<=0&&(e.result="defeat",a.push({type:"BATTLE_ENDED",result:"defeat"}))}function X(e,t,a,n){const r=e.lanes[t],s=r.waterLevel,i=Math.max(0,Math.min(We,s+a));if(r.waterLevel=i,i!==s&&(n.push({type:"WATER_LEVEL_CHANGED",lane:t,from:s,to:i}),s<3&&i===3))for(const o of["downstream","upstream"]){const c=r.playerSlots[o];if(c){for(const l of c.effects||[])if(l.trigger==="on_flood_reached"&&l.type==="damage_lane_front"){const u=r.enemySlots.downstream?"downstream":r.enemySlots.upstream?"upstream":null;u&&J(e,"enemy",t,u,l.value,n,"flood_priest")}}}return i-s}function Oe(e,t,a,n){const r=e.lanes[t].waterLevel;return X(e,t,a-r,n)}function Ca(e,t,a){if(e.result)throw new Error("Battle has already ended");if(!M.includes(t))throw new Error(`Invalid lane: ${t}`);const n=e.lanes[t];if(n.waterLevel>=We)throw new Error("Lane water level is already at maximum");let r=!1;if(e.freeDivertsLeft>0?(e.freeDivertsLeft-=1,r=!0):pe(e,"divert_compass")&&!e.usedCompassThisBattle&&(e.usedCompassThisBattle=!0,r=!0,a.push({type:"RELIC_TRIGGERED",relicId:"divert_compass"})),!r){if(e.water<1)throw new Error("Not enough water to divert");e.water-=1,a.push({type:"WATER_SPENT",amount:1,reason:"divert"})}X(e,t,1,a),a.push({type:"WATER_DIVERTED",lane:t,newLevel:n.waterLevel,free:r})}function Ra(e,t,a){const n=e.lanes[t];if(ft(n)){a.push({type:"POLLUTION_BLOCKED",lane:t});return}n.polluted||(n.polluted=!0,a.push({type:"LANE_POLLUTED",lane:t}))}function et(e,t,a,n){const r=e.lanes[t];r.polluted&&(r.polluted=!1,a.push({type:"LANE_CLEANSED",lane:t}),n&&n())}function Da(e,t,a){for(const n of t){if(e.result)return;const r=e.lanes[n];for(const s of["downstream","upstream"]){const i=r.playerSlots[s];if(!i||i.hp>=i.maxHp)continue;const o=Math.min(1,i.maxHp-i.hp);i.hp+=o,a.push({type:"UNIT_HEALED",side:"player",lane:n,slot:s,unitId:i.instanceId,amount:o,remainingHp:i.hp,source:"trickle"})}}}function Na(e,t){for(const a of M){if(e.result)return;const n=e.lanes[a];if(n.polluted&&!ft(n))for(const r of["downstream","upstream"])n.playerSlots[r]&&J(e,"player",a,r,1,t,"pollution")}}function Ha(e,t){const a=pe(e,"water_gauge")?1:0,n=[];for(const r of M){if(e.result)return n;const s=e.lanes[r];if(!(s.polluted&&!ft(s))){if(s.waterLevel===1)n.push(r);else if(s.waterLevel===3){const i=s.enemySlots.downstream?"downstream":s.enemySlots.upstream?"upstream":null,o=3+a;if(i)t.push({type:"FLOOD_TRIGGERED",lane:r,targetType:"unit",slot:i,amount:o}),J(e,"enemy",r,i,o,t,"flood");else{const c=2+a;t.push({type:"FLOOD_TRIGGERED",lane:r,targetType:"core",amount:c}),De(e,c,t,"flood")}}}}if(e.result)return n;for(const r of M){const s=e.lanes[r];s.waterLevel===3&&!Sa(s)&&X(e,r,-2,t)}return n}function he(e,t,a){for(let n=0;n<t;n++){if(e.drawPile.length===0){if(e.discardPile.length===0)break;e.drawPile=ut(e,e.discardPile),e.discardPile=[],a.push({type:"DECK_RESHUFFLED",count:e.drawPile.length})}const r=e.drawPile.shift();e.hand.length>=Ia?(e.discardPile.push(r),a.push({type:"CARD_BURNED",cardId:r.id,instanceId:r.instanceId})):(e.hand.push(r),a.push({type:"CARD_DRAWN",cardId:r.id,instanceId:r.instanceId}))}}function tt(e,t){for(const a of M)for(const n of["downstream","upstream"]){const r=e.lanes[a].playerSlots[n];if(r)for(const s of r.effects||[])s.trigger==="on_cleanse"&&s.type==="draw_and_water"&&(he(e,s.draw,t),e.water+=s.water,t.push({type:"WATER_GAINED",amount:s.water,source:"master_purifier"}))}}function Ge(e,t,a,n){var r,s,i,o,c,l,u,d,f,h,_;for(const m of t)switch(m.type){case"water_level":{const p=m.target==="self_lane"?a.lane:((r=a.target)==null?void 0:r.effectLane)||((s=a.target)==null?void 0:s.lane);if(!p)throw new Error("water_level effect requires a target lane");X(e,p,m.value,n);break}case"water_level_two_lanes":{const p=(i=a.target)==null?void 0:i.lanes;if(!Array.isArray(p)||p.length!==2||p[0]===p[1])throw new Error("water_level_two_lanes requires 2 distinct lanes");X(e,p[0],m.value,n),X(e,p[1],m.value,n);break}case"water_level_all":{for(const p of M)X(e,p,m.value,n);break}case"water_level_random":{const p=we(e,M);X(e,p,m.value,n);break}case"set_water_level":{const p=(o=a.target)==null?void 0:o.lane;if(!p)throw new Error("set_water_level requires a target lane");Oe(e,p,m.value,n);break}case"draw":{he(e,m.value,n);break}case"draw_if_dry":{e.lanes[a.lane].waterLevel===0&&he(e,m.value,n);break}case"discard_select":{e.hand.length>0&&(e.pendingDiscard=(e.pendingDiscard||0)+m.value,n.push({type:"DISCARD_REQUIRED",count:e.pendingDiscard}));break}case"cleanse":{const p=m.target==="self_lane"?a.lane:(c=a.target)==null?void 0:c.lane;if(!p)throw new Error("cleanse effect requires a target lane");et(e,p,n,()=>tt(e,n));break}case"cleanse_all":{for(const p of M)et(e,p,n,()=>tt(e,n));break}case"heal":{const p=a.target;if(!p)throw new Error("heal effect requires a target");if(p.type==="hero"){const b=Math.min(m.value,e.hero.maxHp-e.hero.hp);e.hero.hp+=b,n.push({type:"HERO_HEALED",amount:b,remainingHp:e.hero.hp})}else if(p.type==="friendly_unit"){const b=(l=e.lanes[p.lane])==null?void 0:l.playerSlots[p.slot];if(!b)throw new Error("Target friendly unit not found");const w=Math.min(m.value,b.maxHp-b.hp);b.hp+=w,n.push({type:"UNIT_HEALED",side:"player",lane:p.lane,slot:p.slot,unitId:b.instanceId,amount:w,remainingHp:b.hp,source:"spell"})}else throw new Error(`Invalid heal target type: ${p.type}`);break}case"heal_hero":{const p=Math.min(m.value,e.hero.maxHp-e.hero.hp);e.hero.hp+=p,n.push({type:"HERO_HEALED",amount:p,remainingHp:e.hero.hp});break}case"heal_all_friendly_units":{for(const p of M)for(const b of["downstream","upstream"]){const w=e.lanes[p].playerSlots[b];if(!w||w.hp>=w.maxHp)continue;const y=Math.min(m.value,w.maxHp-w.hp);w.hp+=y,n.push({type:"UNIT_HEALED",side:"player",lane:p,slot:b,unitId:w.instanceId,amount:y,remainingHp:w.hp,source:"spell"})}break}case"buff_hp":{const p=(u=a.target)==null?void 0:u.lane;if(!p)throw new Error("buff_hp effect requires a target lane");const b=e.lanes[p];for(const w of["downstream","upstream"]){const y=b.playerSlots[w];y&&(y.maxHp+=m.value,y.hp+=m.value,n.push({type:"UNIT_BUFFED",side:"player",lane:p,slot:w,unitId:y.instanceId,hpDelta:m.value}))}break}case"damage_by_water_level":{const p=a.target;if((p==null?void 0:p.type)!=="enemy_unit")throw new Error("damage_by_water_level requires an enemy_unit target");const b=e.lanes[p.lane].waterLevel+m.base;J(e,"enemy",p.lane,p.slot,b,n,"spell");break}case"free_divert":{e.freeDivertsLeft=(e.freeDivertsLeft||0)+m.value,n.push({type:"FREE_DIVERT_GRANTED",amount:m.value});break}case"temp_atk_all_friendly":{for(const p of M)for(const b of["downstream","upstream"]){const w=e.lanes[p].playerSlots[b];w&&(w.tempAtkBonus=(w.tempAtkBonus||0)+m.value)}break}case"all_wet_buff_and_haste":{M.every(b=>e.lanes[b].waterLevel>0)&&a.unit&&(a.unit.atk+=m.atk,a.unit.tempHaste=!0);break}case"gain_water":{e.water+=m.value,n.push({type:"WATER_GAINED",amount:m.value,source:"card"});break}case"damage_enemy_unit":{const p=a.target;if((p==null?void 0:p.type)!=="enemy_unit")throw new Error("damage_enemy_unit requires an enemy_unit target");J(e,"enemy",p.lane,p.slot,m.value,n,"spell");break}case"temp_atk_lane_friendly":{const p=((d=a.target)==null?void 0:d.lane)||a.lane;if(!p)throw new Error("temp_atk_lane_friendly requires a target lane");for(const b of["downstream","upstream"]){const w=e.lanes[p].playerSlots[b];w&&(w.tempAtkBonus=(w.tempAtkBonus||0)+m.value)}break}case"damage_lane_enemies":{const p=((f=a.target)==null?void 0:f.lane)||a.lane;if(!p)throw new Error("damage_lane_enemies requires a target lane");for(const b of["downstream","upstream"])e.lanes[p].enemySlots[b]&&J(e,"enemy",p,b,m.value,n,"spell");break}case"damage_all_enemies":{for(const p of M)for(const b of["downstream","upstream"])e.lanes[p].enemySlots[b]&&J(e,"enemy",p,b,m.value,n,"spell");break}case"damage_core":{De(e,m.value,n,"card");break}case"move_enemy_adjacent":{const p=a.target;if((p==null?void 0:p.type)!=="enemy_unit")throw new Error("move_enemy_adjacent requires an enemy_unit target");const b=M.indexOf(p.lane),w=[M[b-1],M[b+1]].filter(H=>H&&!e.lanes[H].enemySlots[p.slot]);if(w.length===0)throw new Error("相鄰水道相同位置皆已被佔據");const y=p.toLane&&w.includes(p.toLane)?p.toLane:w[0],R=e.lanes[p.lane].enemySlots[p.slot];e.lanes[p.lane].enemySlots[p.slot]=null,e.lanes[y].enemySlots[p.slot]=R,n.push({type:"UNIT_MOVED",side:"enemy",fromLane:p.lane,fromSlot:p.slot,toLane:y,toSlot:p.slot,unitId:R.instanceId});break}case"drain_to_zero_gain_water":{const p=((h=a.target)==null?void 0:h.lane)||a.lane;if(!p)throw new Error("drain_to_zero_gain_water requires a target lane");const b=e.lanes[p].waterLevel;b>0&&(Oe(e,p,0,n),e.water+=b,n.push({type:"WATER_GAINED",amount:b,source:"card"}));break}case"drain_to_zero_damage_lane":{const p=((_=a.target)==null?void 0:_.lane)||a.lane;if(!p)throw new Error("drain_to_zero_damage_lane requires a target lane");const b=e.lanes[p].waterLevel;b>0&&Oe(e,p,0,n);const w=b+(m.base||0);for(const y of["downstream","upstream"])e.lanes[p].enemySlots[y]&&J(e,"enemy",p,y,w,n,"spell");break}case"free_intercept":{e.freeInterceptLeft=(e.freeInterceptLeft||0)+m.value,n.push({type:"FREE_INTERCEPT_GRANTED",amount:m.value});break}case"destroy_enemy_building":{for(const p of M)for(const b of["downstream","upstream"]){const w=e.lanes[p].enemySlots[b];if(w&&w.type==="building"){J(e,"enemy",p,b,w.hp+99,n,"battlecry");return}}break}case"all_lanes_drain_draw_on_dry":{let p=0;for(const b of M){const w=e.lanes[b].waterLevel;X(e,b,-1,n),w>0&&e.lanes[b].waterLevel===0&&(p+=1)}p>0&&he(e,p*m.value,n);break}default:throw new Error(`Unsupported effect type: ${m.type}`)}}function Ut(e){let t=-1,a=[];for(const n of M){const r=e.lanes[n].waterLevel;r>t?(t=r,a=[n]):r===t&&a.push(n)}return a.length>1?we(e,a):a[0]}function ke(e,t){const a=t.waterLevel===0?1:0,n=e.enemyId==="drought_walker"&&t.waterLevel===0?2:0;return e.atk+a+n}function qa(e,t){var n;let a=0;for(const r of M)for(const s of["downstream","upstream"])((n=e.lanes[r].enemySlots[s])==null?void 0:n.enemyId)===t&&a++;return a}function zt(e){for(const t of M)for(const a of["downstream","upstream"]){const n=e.lanes[t].enemySlots[a];if(!n)continue;const r=n.enemyId==="luo_sandao"&&e.enemyCore.hp<=12,s=r?["three_blade_split","breach_charge"]:n.intentCycle,i=s[n.intentIndex%s.length],o=r?1:0;if(i==="attack"){const c=ke(n,e.lanes[t]);n.intent={type:"attack",targetLane:t,value:c,label:`攻擊 ${c}`}}else if(i==="switch_lane_attack"){const c=M.filter(d=>d!==t),l=we(e,c),u=ke(n,e.lanes[l]);n.intent={type:"switch_lane_attack",targetLane:l,value:u,label:`換渠突襲 ${u}`}}else if(i==="steal_water"){const c=Ut(e);n.intent={type:"steal_water",targetLane:c,value:1,label:"截水 -1"}}else if(i==="pollute"){const c=M.filter(u=>!e.lanes[u].polluted),l=c.length>0?we(e,c):we(e,M);n.intent={type:"pollute",targetLane:l,value:1,label:"污染"}}else if(i==="summon_mercenary")n.intent={type:"summon",enemyId:"merchant_mercenary",targetLane:t,label:"召喚傭兵"};else if(i==="summon_rusher")n.intent={type:"summon",enemyId:"canal_rusher",targetLane:t,label:"召喚快手"};else if(i==="raise_price")n.intent={type:"raise_price",targetLane:t,value:1,label:"漲價 (卡費+1)"};else if(i==="attack_and_heal_core"){const c=ke(n,e.lanes[t]);n.intent={type:"attack_and_heal_core",targetLane:t,value:c,heal:1,label:`攻擊 ${c} / 回核 1`}}else if(i==="guard")n.intent={type:"guard",targetLane:t,label:"守衛 (減傷)"};else if(i==="three_blade_split"){const c=2+o,l=1+o;n.intent={type:"three_blade_split",targetLane:t,unitDmg:c,heroDmg:l,label:`三刀分流 ${c}/${l}`}}else if(i==="sever_river"){const c=Ut(e);n.intent={type:"sever_river",targetLane:c,label:"截江 (歸零回血)"}}else if(i==="summon_lackeys"){const l=ut(e,M).slice(0,2);n.intent={type:"summon_lackeys",targetLane:l[0],targetLanes:l,label:"召嘍囉 (×2)"}}else if(i==="breach_charge")n.intent={type:"breach_charge",targetLane:t,bonus:o,label:`決堤衝鋒 (乾渠×2${o?"+1":""})`};else throw new Error(`Unsupported enemy intent: ${i}`)}}function Ot(e,t){const a=[t,...M.filter(n=>n!==t)];for(const n of a)for(const r of["downstream","upstream"])if(!e.lanes[n].enemySlots[r])return{lane:n,slot:r};return null}function Bt(e,t,a,n,r){e.lanes[a].enemySlots[n]={instanceId:`e_unit_${e.nextInstanceId++}`,enemyId:t.id,name:t.name,faction:t.faction,hp:t.hp,maxHp:t.hp,atk:t.atk,keywords:[...t.keywords||[]],intentCycle:[...t.intentCycle],intentIndex:0,intent:null},r.push({type:"UNIT_SUMMONED",side:"enemy",lane:a,slot:n,name:t.name})}function Ua(e,t,a=[]){const n=new Map(a.map(s=>[s.id,s])),r=[];for(const s of M)for(const i of["downstream","upstream"]){const o=e.lanes[s].enemySlots[i];o&&o.intent&&r.push({unit:o,lane:s,slot:i})}for(const s of r){if(e.result)return;const{unit:i,lane:o,slot:c}=s;if(i.hp<=0)continue;const l=i.intent;if(t.push({type:"ENEMY_INTENT_EXECUTED",lane:o,slot:c,unitId:i.instanceId,intent:l}),l.type==="switch_lane_attack"){const u=e.lanes[l.targetLane].enemySlots,d=u.downstream?u.upstream?null:"upstream":"downstream";d&&(e.lanes[o].enemySlots[c]=null,u[d]=i,t.push({type:"UNIT_MOVED",side:"enemy",fromLane:o,fromSlot:c,toLane:l.targetLane,toSlot:d,unitId:i.instanceId}));const f=e.lanes[l.targetLane],h=ke(i,f),_=f.playerSlots.downstream?"downstream":f.playerSlots.upstream?"upstream":null;_?J(e,"player",l.targetLane,_,h,t,"enemy_attack"):qe(e,h,t,"enemy_attack")}else if(l.type==="attack"||l.type==="attack_and_heal_core"){const u=e.lanes[l.targetLane],d=ke(i,u),f=u.playerSlots.downstream?"downstream":u.playerSlots.upstream?"upstream":null;if(f?J(e,"player",l.targetLane,f,d,t,"enemy_attack"):qe(e,d,t,"enemy_attack"),l.type==="attack_and_heal_core"&&!e.result){const h=Math.min(l.heal,e.enemyCore.maxHp-e.enemyCore.hp);e.enemyCore.hp+=h,t.push({type:"CORE_HEALED",amount:h,remainingHp:e.enemyCore.hp})}}else if(l.type==="steal_water")X(e,l.targetLane,-l.value,t)<0&&pe(e,"intercept_hook")&&(t.push({type:"RELIC_TRIGGERED",relicId:"intercept_hook"}),he(e,1,t));else if(l.type==="pollute")Ra(e,l.targetLane,t);else if(l.type==="raise_price")e.nextTurnCostModifier=(e.nextTurnCostModifier||0)+l.value,t.push({type:"PRICE_RAISED",amount:l.value});else if(l.type==="summon")if(l.enemyId==="merchant_mercenary"&&qa(e,"merchant_mercenary")>=2)t.push({type:"SUMMON_CAPPED",enemyId:l.enemyId});else{const u=Ot(e,l.targetLane),d=n.get(l.enemyId);u&&d&&Bt(e,d,u.lane,u.slot,t)}else if(l.type==="three_blade_split")for(const u of M){if(e.result)break;const d=e.lanes[u],f=d.playerSlots.downstream?"downstream":d.playerSlots.upstream?"upstream":null;f?J(e,"player",u,f,l.unitDmg,t,"boss_split"):qe(e,l.heroDmg,t,"boss_split")}else if(l.type==="sever_river"){const u=l.targetLane,d=e.lanes[u].waterLevel;if(Oe(e,u,0,t),d>0){const f=Math.min(d,i.maxHp-i.hp);i.hp+=f,t.push({type:"UNIT_HEALED",side:"enemy",lane:o,slot:c,unitId:i.instanceId,amount:f,remainingHp:i.hp,source:"sever_river"}),pe(e,"intercept_hook")&&(t.push({type:"RELIC_TRIGGERED",relicId:"intercept_hook"}),he(e,1,t))}}else if(l.type==="summon_lackeys"){const u=n.get("water_thief");if(u)for(const d of l.targetLanes){const f=Ot(e,d);f&&Bt(e,u,f.lane,f.slot,t)}}else if(l.type==="breach_charge"){const u=M.filter(f=>e.lanes[f].waterLevel===0).length,d=u===0?0:u*2+(l.bonus||0);d>0&&qe(e,d,t,"breach_charge")}i.intentIndex+=1}}function ze(){return{waterLevel:0,polluted:!1,playerSlots:{upstream:null,downstream:null},enemySlots:{downstream:null,upstream:null}}}function Oa({seed:e=12345,deckCardIds:t,encounter:a,cardCatalog:n,enemyCatalog:r,faction:s="purifier",heroHp:i,heroMaxHp:o,relics:c=[],isEliteOrBoss:l=!1,bonusStartWater:u=0}){const f=o??(s==="pirate"?22:20),h=i??f,_=new Map(n.map(L=>[L.id,L])),m=new Map(r.map(L=>[L.id,L]));let p=1;const b=t.map(L=>{const g=typeof L=="string"?L:L.id,E=typeof L=="object"&&L.upgraded,I=_.get(g);if(!I)throw new Error(`Unknown card id: ${g}`);const D={...I,keywords:[...I.keywords||[]],effects:structuredClone(I.effects||[]),upgraded:!!E,instanceId:`card_${p++}`};return E&&I.upgrade&&(I.upgrade.atk!==void 0&&(D.atk=I.upgrade.atk),I.upgrade.hp!==void 0&&(D.hp=I.upgrade.hp),I.upgrade.cost!==void 0&&(D.cost=I.upgrade.cost),I.upgrade.value!==void 0&&D.effects[0]&&(D.effects[0].value=I.upgrade.value),I.upgrade.base!==void 0&&D.effects[0]&&(D.effects[0].base=I.upgrade.base)),D}),w={north:ze(),mid:ze(),south:ze()};for(const L of a.units){const g=m.get(L.enemyId);if(!g)throw new Error(`Unknown enemy id: ${L.enemyId}`);w[L.lane].enemySlots[L.slot]={instanceId:`e_unit_${p++}`,enemyId:g.id,name:g.name,faction:g.faction,hp:g.hp,maxHp:g.hp,atk:g.atk,keywords:[...g.keywords||[]],intentCycle:[...g.intentCycle],intentIndex:0,intent:null}}const y=Yt(1)+u,R={rngState:e|0,nextInstanceId:p,turn:1,phase:"player",result:null,pendingDiscard:0,freeDivertsLeft:0,freeInterceptLeft:0,cardCostModifier:0,nextTurnCostModifier:0,usedCompassThisBattle:!1,usedWaterCharmThisBattle:!1,relics:[...c],enemyCatalog:r,hero:{faction:s,name:s==="pirate"?"水上漂・江小魚":"沈清",skillName:s==="pirate"?"截流":"淨渠",hp:h,maxHp:f,skillUsedThisTurn:!1},enemyCore:{name:"敵方水閘",hp:a.coreHp,maxHp:a.coreHp},water:y,maxWater:y,lanes:w,drawPile:[],hand:[],discardPile:[]};R.drawPile=ut(R,b);const H=[{type:"BATTLE_STARTED",turn:1,water:y}];if(pe(R,"purify_pearl")){const L=we(R,M);X(R,L,1,H),H.push({type:"RELIC_TRIGGERED",relicId:"purify_pearl",lane:L})}l&&pe(R,"iron_gate_key")&&(R.lanes.mid.waterLevel<2&&X(R,"mid",2-R.lanes.mid.waterLevel,H),H.push({type:"RELIC_TRIGGERED",relicId:"iron_gate_key"}));const K=pe(R,"ration_bag")?1:0;return he(R,Kt+K,H),zt(R),{state:R,events:H}}function ht(e,t,a=null){var r;let n=e.atk+(e.tempAtkBonus||0);if(!t.polluted&&t.waterLevel>=2){n+=1;for(const s of e.effects||[])s.trigger==="flowing"&&s.type==="buff_atk"&&(n+=s.value),t.waterLevel===3&&s.trigger==="flooding"&&s.type==="buff_atk"&&(n+=s.value)}if(t.waterLevel===0)for(const s of e.effects||[])s.trigger==="dry"&&s.type==="buff_atk"&&(n+=s.value);if(a&&(e.keywords||[]).includes("速攻"))for(const s of M)for(const i of["downstream","upstream"]){const o=(r=a.lanes[s])==null?void 0:r.playerSlots[i];if(!(!o||o.instanceId===e.instanceId))for(const c of o.effects||[])c.trigger==="aura"&&c.type==="buff_other_haste_atk"&&(n+=c.value)}return n}function Ba(e,t){return e?!!(e.tempHaste||(e.keywords||[]).includes("速攻")||t&&!t.polluted&&t.waterLevel>=2&&((e.effects||[]).some(a=>a.trigger==="flowing"&&a.type==="grant_haste")||t.waterLevel===3&&(e.effects||[]).some(a=>a.trigger==="flooding"&&a.type==="grant_haste"))||t&&t.waterLevel===0&&(e.effects||[]).some(a=>a.trigger==="dry"&&a.type==="grant_haste")):!1}function Ce(e,t){return!(!e||e.type==="building"||e.hasAttacked||t&&ht(e,t)<=0||e.summonedThisTurn&&!Ba(e,t))}function Jt(e,t,a){const n=e.lanes[t],r=n==null?void 0:n.playerSlots[a];if(!Ce(r,n))return[];const i=(r.keywords||[]).includes("遠程")?M:[t],o=[];let c=!1;for(const l of i){const u=e.lanes[l].enemySlots;u.downstream?o.push({type:"enemy_unit",lane:l,slot:"downstream",unitId:u.downstream.instanceId}):u.upstream?o.push({type:"enemy_unit",lane:l,slot:"upstream",unitId:u.upstream.instanceId}):c=!0}return c&&o.push({type:"enemy_core"}),o}function Ga(e,t,a,n,r){if(e.result)throw new Error("Battle has already ended");const s=e.lanes[t];if(!s)throw new Error(`Invalid lane: ${t}`);const i=s.playerSlots[a];if(!i)throw new Error("No unit in specified slot");if(!Ce(i,s))throw new Error("Unit cannot attack this turn");if(!Jt(e,t,a).some(u=>u.type!==(n==null?void 0:n.type)?!1:u.type==="enemy_core"?!0:u.lane===n.lane&&u.slot===n.slot))throw new Error("Illegal attack target");const l=ht(i,s,e);i.hasAttacked=!0,r.push({type:"UNIT_ATTACKED",lane:t,slot:a,unitId:i.instanceId,target:n,damage:l}),n.type==="enemy_core"?De(e,l,r,"unit_attack"):J(e,"enemy",n.lane,n.slot,l,r,"unit_attack")&&!e.result&&!i.extraAttackUsed&&(i.effects||[]).some(d=>d.trigger==="on_kill"&&d.type==="refresh_attack")&&(i.hasAttacked=!1,i.extraAttackUsed=!0,r.push({type:"EXTRA_ATTACK_GRANTED",lane:t,slot:a,unitId:i.instanceId}))}function ge(e,t,a=null){let n=Math.max(0,t.cost+(e.cardCostModifier||0));if(t.type==="unit"&&a&&e.lanes[a]){const r=e.lanes[a];!r.polluted&&r.waterLevel>=2&&(n=Math.max(0,n-1))}return n}function Pa(e,t,a,n){if(e.result)throw new Error("Battle has already ended");if(e.pendingDiscard>0)throw new Error("Must discard a card first");if(t<0||t>=e.hand.length)throw new Error("Invalid hand index");const r=e.hand[t],s=r.type==="unit"?a==null?void 0:a.lane:null,i=ge(e,r,null),o=ge(e,r,s);if(e.water<o)throw new Error("Not enough water to play card");if(r.type==="unit"||r.type==="building"){const c=a==null?void 0:a.lane,l=a==null?void 0:a.slot;if(!M.includes(c)||l!=="upstream"&&l!=="downstream")throw new Error("Unit/building must target a valid lane and slot");if(e.lanes[c].playerSlots[l])throw new Error("Target slot is already occupied");e.water-=o,e.hand.splice(t,1);const u={instanceId:`p_unit_${e.nextInstanceId++}`,cardId:r.id,type:r.type,name:r.name,atk:r.atk||0,hp:r.hp,maxHp:r.hp,keywords:[...r.keywords||[]],effects:[...r.effects||[]],summonedThisTurn:!0,hasAttacked:!1,tempAtkBonus:0,tempHaste:!1};e.lanes[c].playerSlots[l]=u,n.push({type:"CARD_PLAYED",cardId:r.id,cardName:r.name,instanceId:r.instanceId,cost:o,discounted:o<i,target:a}),n.push({type:"UNIT_SUMMONED",side:"player",lane:c,slot:l,unitId:u.instanceId,name:u.name});const d=(r.effects||[]).filter(f=>f.trigger==="battlecry");d.length>0&&Ge(e,d,{lane:c,unit:u,target:a},n)}else if(r.type==="spell"){const c=(r.effects||[]).filter(l=>!l.trigger||l.trigger==="cast");ja(e,c,a),e.water-=o,e.hand.splice(t,1),n.push({type:"CARD_PLAYED",cardId:r.id,cardName:r.name,instanceId:r.instanceId,cost:o,discounted:o<i,target:a}),Ge(e,c,{target:a},n),e.discardPile.push(r)}else throw new Error(`Unsupported card type: ${r.type}`)}function Va(e,t,a){if(!e.pendingDiscard||e.pendingDiscard<=0)throw new Error("No discard pending");if(t<0||t>=e.hand.length)throw new Error("Invalid hand index to discard");const[n]=e.hand.splice(t,1);e.discardPile.push(n),e.pendingDiscard-=1,a.push({type:"CARD_DISCARDED",cardId:n.id,instanceId:n.instanceId})}function ja(e,t,a){for(const n of t)if(n.target==="selected_lane"||n.target==="selected_lane_friendly_units"){if(!M.includes(a==null?void 0:a.lane))throw new Error("Spell requires a valid lane target")}else if(n.type==="water_level_two_lanes"){if(!Array.isArray(a==null?void 0:a.lanes)||a.lanes.length!==2||a.lanes[0]===a.lanes[1]||!a.lanes.every(r=>M.includes(r)))throw new Error("Spell requires 2 distinct valid lanes")}else if(n.target==="enemy_unit"){if((a==null?void 0:a.type)!=="enemy_unit"||!M.includes(a.lane)||!e.lanes[a.lane].enemySlots[a.slot])throw new Error("Spell requires an existing enemy unit target");if(n.type==="move_enemy_adjacent"){const r=M.indexOf(a.lane);if(![M[r-1],M[r+1]].filter(Boolean).some(o=>!e.lanes[o].enemySlots[a.slot]))throw new Error("相鄰水道相同位置皆已被佔據")}}else if(n.target==="hero_or_friendly_unit"){if((a==null?void 0:a.type)==="hero"||(a==null?void 0:a.type)==="friendly_unit"&&M.includes(a.lane)&&e.lanes[a.lane].playerSlots[a.slot])continue;throw new Error("Spell requires hero or an existing friendly unit as target")}}function Fa(e,t,a){var s;if(e.result)throw new Error("Battle has already ended");if(e.hero.skillUsedThisTurn)throw new Error("Hero skill already used this turn");const n=pt(e);if(e.water<n)throw new Error("Not enough water for hero skill");if(!M.includes(t))throw new Error(`Invalid lane: ${t}`);if(((s=e.hero)==null?void 0:s.faction)==="pirate"){(e.freeInterceptLeft||0)>0&&n===0?e.freeInterceptLeft-=1:e.water-=n,e.hero.skillUsedThisTurn=!0,a.push({type:"HERO_SKILL_USED",lane:t,cost:n});const i=e.lanes[t].waterLevel;X(e,t,-1,a),i>0&&e.lanes[t].waterLevel===0&&De(e,1,a,"hero_skill");return}e.water-=n,e.hero.skillUsedThisTurn=!0,a.push({type:"HERO_SKILL_USED",lane:t,cost:n}),et(e,t,a,()=>tt(e,a));const r=e.lanes[t];for(const i of["downstream","upstream"]){const o=r.playerSlots[i];if(!o||o.hp>=o.maxHp)continue;const c=Math.min(1,o.maxHp-o.hp);o.hp+=c,a.push({type:"UNIT_HEALED",side:"player",lane:t,slot:i,unitId:o.instanceId,amount:c,remainingHp:o.hp,source:"hero_skill"})}}function Wa(e){return structuredClone(e)}function Za(e,t){if(e.result)throw new Error("Battle has already ended");if(e.pendingDiscard>0)throw new Error("Must discard a card before ending turn");t.push({type:"TURN_ENDED",turn:e.turn});const a=[];for(const i of e.hand)(i.keywords||[]).includes("保留")?a.push(i):(e.discardPile.push(i),t.push({type:"CARD_DISCARDED",cardId:i.id,instanceId:i.instanceId}));e.hand=a;const n=pe(e,"reservoir")&&e.water>0?1:0,r=Ha(e,t);if(e.result||(e.phase="enemy",Ua(e,t,e.enemyCatalog||[]),e.result)||(r.length>0&&Da(e,r,t),Na(e,t),e.result))return;e.turn+=1,e.phase="player",e.hero.skillUsedThisTurn=!1,e.freeDivertsLeft=0,e.freeInterceptLeft=0,e.cardCostModifier=e.nextTurnCostModifier||0,e.nextTurnCostModifier=0;for(const i of M)for(const o of["downstream","upstream"]){const c=e.lanes[i].playerSlots[o];c&&(c.summonedThisTurn=!1,c.hasAttacked=!1,c.extraAttackUsed=!1,c.tempAtkBonus=0,c.tempHaste=!1)}const s=Yt(e.turn);if(e.water=s+n,e.maxWater=s,t.push({type:"TURN_STARTED",turn:e.turn,water:e.water}),e.turn===8)t.push({type:"HIGH_TIDE_WARNING",turn:8});else if(e.turn>=9){for(const o of M)X(e,o,1,t);const i=e.turn-8;if(t.push({type:"HIGH_TIDE_TRIGGERED",turn:e.turn,coreDamage:i}),De(e,i,t,"high_tide"),e.result)return}for(const i of M){const o=e.lanes[i];for(const c of["downstream","upstream"]){const l=o.playerSlots[c];if(!l)continue;const u=(l.effects||[]).filter(d=>d.trigger==="turn_start");if(u.length>0&&Ge(e,u,{lane:i,unit:l},t),!o.polluted&&o.waterLevel>=2){const d=(l.effects||[]).filter(f=>f.trigger==="turn_start_flowing");d.length>0&&Ge(e,d,{lane:i,unit:l},t)}}}he(e,Kt,t),zt(e)}function Qa(e,t){const a=Wa(e),n=[];switch(t.type){case"DIVERT_WATER":Ca(a,t.lane,n);break;case"PLAY_CARD":Pa(a,t.handIndex,t.target,n);break;case"DISCARD_CARD":Va(a,t.handIndex,n);break;case"ATTACK":Ga(a,t.lane,t.slot,t.target,n);break;case"USE_HERO_SKILL":Fa(a,t.lane,n);break;case"END_TURN":Za(a,n);break;default:throw new Error(`Unknown action type: ${t.type}`)}return{state:a,events:n}}function Xt(e){let t=e|0;function a(){const l=me(t);return t=l.nextState,l.value}function n(l,u){return l+Math.floor(a()*(u-l+1))}const r=[];for(let l=0;l<10;l++){if(l===9){r.push([{id:"L10_N1",layer:10,col:1,type:"boss",next:[],visited:!1}]);continue}const u=[];for(let d=0;d<3;d++){let f="battle";if(l===0)f="battle";else if(l===8)f="rest";else{const h=a();h<.45?f="battle":h<.72?f="event":f="rest"}u.push({id:`L${l+1}_N${d}`,layer:l+1,col:d,type:f,next:[],visited:!1})}r.push(u)}const s=[2,5,3,6,4];let i=0;for(const l of s){if(i>=2)break;const u=n(0,2);r[l][u].type="shop",i++}const o=[3,6,4,5,7];let c=0;for(const l of o){if(c>=2)break;const u=[0,1,2].filter(f=>r[l][f].type!=="shop"),d=u[n(0,u.length-1)];r[l][d].type="elite",c++}for(let l=0;l<8;l++){const u=[0,0,0];for(let d=0;d<3;d++){const f=new Set([d]);d>0&&a()<.4&&f.add(d-1),d<2&&a()<.4&&f.add(d+1);const h=[...f].sort((_,m)=>_-m);for(const _ of h)u[_]++,r[l][d].next.push(r[l+1][_].id)}for(let d=0;d<3;d++)u[d]===0&&r[l][d].next.push(r[l+1][d].id)}for(let l=0;l<3;l++)r[8][l].next.push("L10_N1");return r}const Ze="fenshuibian_run_v1",mt="fenshuibian_endless_v1",Pe="fenshuibian_settings_v1",at="fenshuibian_profiles_v1",ne=1;function re(e){if(e)return e;try{return typeof localStorage<"u"?localStorage:null}catch{return null}}function Qe(e){const t={version:ne,activeId:"default",profiles:[{id:"default",label:"旅人一號",createdAt:0}]},a=re(e);if(!a)return t;try{const n=a.getItem(at);if(!n)return a.setItem(at,JSON.stringify(t)),t;const r=JSON.parse(n);return(r==null?void 0:r.version)!==ne||!Array.isArray(r.profiles)||!r.profiles.length?t:r}catch{return t}}function ea(e,t){const a=re(t);if(a)try{a.setItem(at,JSON.stringify({version:ne,...e}))}catch{}}function se(e){return Qe(e).activeId||"default"}function nt(e,t){const a=Qe(t),n=a.profiles.length+1,r=(e||"").trim().slice(0,16)||`旅人${n}號`,s=`p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`;return a.profiles.push({id:s,label:r,createdAt:Date.now()}),a.activeId=s,ea(a,t),a}function Ka(e,t){const a=Qe(t);if(!a.profiles.some(n=>n.id===e))throw new Error("找不到該旅人檔案");return a.activeId=e,ea(a,t),a}function z(e,t){return!t||t==="default"?e:`${e}_${t}`}function _e(e,t){const a=re(t);if(a)try{const n=z(Ze,se(a)),r={version:ne,savedAt:Date.now(),...e};a.setItem(n,JSON.stringify(r))}catch{}}function Ya(e){const t=re(e);if(!t)return null;try{const a=z(Ze,se(t)),n=t.getItem(a);if(!n)return null;const r=JSON.parse(n);return(r==null?void 0:r.version)!==ne||!(r!=null&&r.runState)?null:r}catch{return null}}function yt(e){const t=re(e);if(!t)return;const a=z(Ze,se(t));t.removeItem(a)}function $e(e,t){const a=re(t);if(!(!a||!e))try{const n=z(mt,se(a));a.setItem(n,JSON.stringify({version:ne,savedAt:Date.now(),runState:e}))}catch{}}function ta(e){const t=re(e);if(!t)return null;try{const a=z(mt,se(t)),n=t.getItem(a);if(!n)return null;const r=JSON.parse(n);return(r==null?void 0:r.version)!==ne||!(r!=null&&r.runState)?null:r.runState}catch{return null}}function za(e){const t=re(e);if(!t)return;const a=z(mt,se(t));t.removeItem(a)}function ce(e){const t={version:ne,muted:!1,fastEnemyTurn:!1,tutorialCompleted:!1},a=re(e);if(!a)return t;try{const n=z(Pe,se(a)),r=a.getItem(n);if(!r)return t;const s=JSON.parse(r);return(s==null?void 0:s.version)!==ne?t:{...t,...s}}catch{return t}}function Ve(e,t){const a=re(t);if(!a)return;const n=z(Pe,se(a));a.setItem(n,JSON.stringify({version:ne,...e}))}const aa=((j==null?void 0:j.cards)||[]).map(e=>e.id),na=((ue==null?void 0:ue.relics)||[]).map(e=>e.id),ra=["U1","U2","U3"];function Ja(e){var m,p,b,w;const t=re(e);if(!t)return"";const a=se(t);let n={version:1,batches:[],collectedCards:[],collectedRelics:[],stats:{runs:0,wins:0,bestLayer:0,endlessBestLayer:0}};try{const y=t.getItem(z("fenshuibian_unlocks_v1",a));y&&(n={...n,...JSON.parse(y)})}catch{}const r=new Set(n.collectedCards||[]);let s=0n;aa.forEach((y,R)=>{r.has(y)&&(s|=1n<<BigInt(R))});const i=new Set(n.collectedRelics||[]);let o=0;na.forEach((y,R)=>{i.has(y)&&(o|=1<<R)});const c=new Set(n.batches||[]);let l=0;ra.forEach((y,R)=>{c.has(y)&&(l|=1<<R)});const u=ce(t);u.muted&&(l|=8),u.fastEnemyTurn&&(l|=16),u.tutorialCompleted&&(l|=32);const d=Math.max(0,Number((m=n.stats)==null?void 0:m.runs)||0).toString(36).toUpperCase(),f=Math.max(0,Number((p=n.stats)==null?void 0:p.wins)||0).toString(36).toUpperCase(),h=Math.max(0,Number((b=n.stats)==null?void 0:b.bestLayer)||0).toString(36).toUpperCase(),_=Math.max(0,Number((w=n.stats)==null?void 0:w.endlessBestLayer)||0).toString(36).toUpperCase();return`FSB-${s.toString(36).toUpperCase()}-${l.toString(36).toUpperCase()}-${d}.${f}.${h}.${o.toString(36).toUpperCase()}.${_}`}function Xa(e,t){const a=re(t);if(!a)throw new Error("無法存取本機儲存空間");const n=String(e||"").trim();if(!n)throw new Error("請輸入進度碼");if(n.toUpperCase().startsWith("FSB-")){const c=n.toUpperCase().split("-");if(c.length!==4)throw new Error("精簡進度碼格式錯誤");const l=BigInt(en(c[1])),u=parseInt(c[2],36),d=c[3].split(".");if(Number.isNaN(u)||d.length!==3&&d.length!==5)throw new Error("精簡進度碼格式錯誤");const f=aa.filter((y,R)=>(l&1n<<BigInt(R))!==0n),h=d.length>=4&&parseInt(d[3],36)||0,_=na.filter((y,R)=>(h&1<<R)!==0),m=ra.filter((y,R)=>(u&1<<R)!==0),p={runs:parseInt(d[0],36)||0,wins:parseInt(d[1],36)||0,bestLayer:parseInt(d[2],36)||0,endlessBestLayer:d.length>=5&&parseInt(d[4],36)||0},b=nt("匯入旅人",a),w=b.activeId;return a.setItem(z("fenshuibian_unlocks_v1",w),JSON.stringify({version:1,batches:m,collectedCards:f,collectedRelics:_,stats:p})),a.setItem(z(Pe,w),JSON.stringify({version:ne,muted:!!(u&8),fastEnemyTurn:!!(u&16),tutorialCompleted:!!(u&32)})),b}const r=decodeURIComponent(escape(atob(n))),s=JSON.parse(r);if((s==null?void 0:s.version)!==ne)throw new Error("進度碼版本不相容");const i=nt(`${s.label||"匯入旅人"}`,a),o=i.activeId;return s.run&&a.setItem(z(Ze,o),s.run),s.unlocks&&a.setItem(z("fenshuibian_unlocks_v1",o),s.unlocks),s.settings&&a.setItem(z(Pe,o),s.settings),i}function en(e){let t=0n;for(const a of e.toLowerCase()){const n=parseInt(a,36);if(Number.isNaN(n))throw new Error("精簡進度碼包含無效字元");t=t*36n+BigInt(n)}return t}const sa="fenshuibian_unlocks_v1",Re={U1:"首次擊敗菁英",U2:"首次抵達 Boss（進入第 10 層）",U3:"首次通關"};function ae(e=typeof localStorage<"u"?localStorage:null){const t={version:1,batches:[],collectedCards:[],collectedRelics:[],stats:{runs:0,wins:0,bestLayer:0,endlessBestLayer:0}};if(!e)return t;try{const a=z(sa,se(e)),n=e.getItem(a);if(!n)return t;const r=JSON.parse(n);return Array.isArray(r==null?void 0:r.batches)?{...t,...r,collectedCards:Array.isArray(r.collectedCards)?r.collectedCards:[],collectedRelics:Array.isArray(r.collectedRelics)?r.collectedRelics:[],stats:{...t.stats,...r.stats||{}}}:t}catch{return t}}function Ke(e,t=typeof localStorage<"u"?localStorage:null){if(!t)return;const a=z(sa,se(t));t.setItem(a,JSON.stringify(e))}function tn(e,t=typeof localStorage<"u"?localStorage:null){const a=ae(t),n=new Set(a.collectedCards||[]);let r=!1;for(const s of e)s&&!n.has(s)&&(n.add(s),r=!0);return r&&(a.collectedCards=[...n],Ke(a,t)),a}function an(e,t=typeof localStorage<"u"?localStorage:null){const a=ae(t),n=new Set(a.collectedRelics||[]);let r=!1;for(const s of e||[])s&&!n.has(s)&&(n.add(s),r=!0);return r&&(a.collectedRelics=[...n],Ke(a,t)),a}function bt(e,t,a=typeof localStorage<"u"?localStorage:null,n=!1){const r=ae(a);return r.stats.runs=(r.stats.runs||0)+1,t&&(r.stats.wins=(r.stats.wins||0)+1),r.stats.bestLayer=Math.max(r.stats.bestLayer||0,e||0),n&&(r.stats.endlessBestLayer=Math.max(r.stats.endlessBestLayer||0,e||0)),Ke(r,a),r}function rt(e,t,a=typeof localStorage<"u"?localStorage:null){const n=ae(a);if(n.batches.includes(e))return{unlockedNow:[],progress:n};n.batches.push(e);const r=t.filter(i=>i.unlock_batch===e),s=new Set(n.collectedCards||[]);for(const i of r)s.add(i.id);return n.collectedCards=[...s],Ke(n,a),{unlockedNow:r,progress:n}}function Le(e,t){return e.unlock_batch?((t==null?void 0:t.batches)||[]).includes(e.unlock_batch):!0}function nn(e,t,a=[],n=null,r="purifier"){let s=[...a||[]];if(Array.isArray(n)&&n.length>0){const d=new Set(n.filter(f=>f.faction===r||f.faction==="neutral").map(f=>f.id));s=s.filter(f=>d.has(f))}if(s.length===0)return[...t];let i=e^1367130551|0;const o=()=>{const d=me(i);return i=d.nextState,d.value},c=r==="pirate"?["pirate_lackey","pirate_lackey","water_interceptor","water_interceptor","snatch_water_chant","cut_cable_blade","murky_wave"]:["canal_apprentice","canal_apprentice","purifier_acolyte","divert_chant","divert_chant","clear_spring","water_curtain"],l=s,u=[];for(let d=0;d<3;d++){const f=l.filter(m=>!u.includes(m)),h=f.length>0?f:l,_=h[Math.floor(o()*h.length)];u.push(_)}return[...c,...u]}function ia({seed:e,starterDeck:t,collectedCards:a=[],faction:n="purifier",cardCatalog:r=null}){const s=Xt(e),i=nn(e,t,a,r,n),o=n==="pirate"?22:20;return{mode:"standard",endlessCycle:1,totalLayer:0,seed:e|0,rngState:e^2654435769|0,faction:n,heroHp:o,heroMaxHp:o,tickets:0,deck:i.map(c=>({id:c,upgraded:!1})),reserve:[],relics:[],nextBattleBonusWater:0,startedAt:Date.now(),map:s,currentLayer:0,currentNodeId:null}}function rn({seed:e,starterDeck:t,collectedCards:a=[],startingRelicIds:n=[],faction:r="purifier",cardCatalog:s=null}){const i=ia({seed:e,starterDeck:t,collectedCards:a,faction:r,cardCatalog:s});return i.mode="endless",i.endlessCycle=1,i.totalLayer=0,i.relics=[...new Set(n||[])],i}function la(e){return e.endlessCycle=(e.endlessCycle||1)+1,e.map=Xt(e.seed+e.endlessCycle*7919|0),e.currentLayer=0,e.currentNodeId=null,oa(e,5)}function sn(e){const t=Math.round(e.heroMaxHp*.3),a=e.relics.includes("levee_map")?3:0,n=t+a,r=Math.min(n,e.heroMaxHp-e.heroHp);return e.heroHp+=r,r}function ln(e,t){const a=e.deck[t];if(!a)throw new Error("Invalid card index");if(a.upgraded)throw new Error("Card is already upgraded");a.upgraded=!0}const Se=10;function on(e,t){if(Array.isArray(e.reserve)||(e.reserve=[]),e.deck.length<=Se)throw new Error(`出戰牌組至少需保留 ${Se} 張牌`);if(t<0||t>=e.deck.length)throw new Error("Invalid deck index");const[a]=e.deck.splice(t,1);e.reserve.push(a)}function cn(e,t){if(Array.isArray(e.reserve)||(e.reserve=[]),t<0||t>=e.reserve.length)throw new Error("Invalid reserve index");const[a]=e.reserve.splice(t,1);e.deck.push(a)}function oa(e,t=2){const a=e.heroHp,n=Math.min(e.heroMaxHp,a+t);return e.heroHp=n,{healed:n-a,overflowTickets:0}}function dn(e,t,a,n){let r=a.rngState;const s=()=>{const c=me(r);return r=c.nextState,c.value};let i;t?i=n.encounters.filter(c=>c.tier==="elite"):i=n.encounters.filter(c=>c.tier!=="elite"&&(c.floors||[]).includes(e)),i.length||(i=n.encounters.filter(c=>c.tier==="early"));const o=i[Math.floor(s()*i.length)];return a.rngState=r,o}function un(e,t,a,n,r){let s=e.rngState;const i=()=>{const m=me(s);return s=m.nextState,m.value};let o=t?30:15+Math.floor(i()*6);e.relics.includes("ticket_pouch")&&(o=Math.round(o*1.25));const c=new Set(e.deck.map(m=>a.find(p=>p.id===m.id)).filter(m=>m&&m.rarity==="epic").map(m=>m.id)),l=e.faction||"purifier",u=a.filter(m=>m.rarity!=="starter"&&(m.faction===l||m.faction==="neutral")&&Le(m,r)&&!(m.rarity==="epic"&&c.has(m.id))),d={common:u.filter(m=>m.rarity==="common"),rare:u.filter(m=>m.rarity==="rare"),epic:u.filter(m=>m.rarity==="epic")},f=[],h=new Set;for(let m=0;m<3;m++){const p=i()*100;let b=p<65?"common":p<92?"rare":"epic",w=d[b].filter(y=>!h.has(y.id));if(w.length||(w=u.filter(y=>!h.has(y.id))),w.length>0){const y=w[Math.floor(i()*w.length)];h.add(y.id),f.push(y)}}let _=[];return t&&(_=[...n.filter(b=>!e.relics.includes(b.id))].sort(()=>i()-.5).slice(0,3)),e.rngState=s,{tickets:o,cardChoices:f,relicChoices:_}}const pn={common:30,rare:50,epic:80},fn=120,hn=50;function Je(e,t){return(t.relics||[]).includes("merchant_iou")?Math.round(e*.8):e}function mn(e,t,a,n){let r=e.rngState;const s=()=>{const m=me(r);return r=m.nextState,m.value},i=new Set(e.deck.map(m=>t.find(p=>p.id===m.id)).filter(m=>m&&m.rarity==="epic").map(m=>m.id)),o=e.faction||"purifier",c=t.filter(m=>m.rarity!=="starter"&&(m.faction===o||m.faction==="neutral")&&Le(m,n)&&!(m.rarity==="epic"&&i.has(m.id))),l=[],u=new Set,d=m=>{for(const p of m){const b=c.filter(w=>w.rarity===p&&!u.has(w.id));if(b.length>0){const w=b[Math.floor(s()*b.length)];return u.add(w.id),w}}return null};for(const m of[["common","rare","epic"],["rare","common","epic"],["epic","rare","common"]]){const p=d(m);p&&l.push(p)}const f=l.map(m=>({card:m,price:Je(pn[m.rarity]||30,e),sold:!1})),h=a.filter(m=>!e.relics.includes(m.id)),_=h.length>0?{relic:h[Math.floor(s()*h.length)],price:Je(fn,e),sold:!1}:null;return e.rngState=r,{cards:f,relicItem:_,removePrice:Je(hn,e),removeUsed:!1}}function yn(e,t,a){const n=t.cards[a];if(!n||n.sold)throw new Error("Card not available");if(e.tickets<n.price)throw new Error("水票不足");e.tickets-=n.price,n.sold=!0,e.deck.push({id:n.card.id,upgraded:!1})}function bn(e,t){const a=t.relicItem;if(!a||a.sold)throw new Error("Relic not available");if(e.tickets<a.price)throw new Error("水票不足");e.tickets-=a.price,a.sold=!0,e.relics.push(a.relic.id)}function gn(e,t,a){if(t.removeUsed)throw new Error("Remove already used in this shop");if(e.deck.length<=1)throw new Error("Cannot remove last card");if(a<0||a>=e.deck.length)throw new Error("Invalid card index");if(e.tickets<t.removePrice)throw new Error("水票不足");e.tickets-=t.removePrice,t.removeUsed=!0,e.deck.splice(a,1)}function _n(e,t){let a=e.rngState;const n=me(a);e.rngState=n.nextState;const r=Math.floor(n.value*t.length);return t[r]}function vn(e,t,a,{cardCatalog:n,unlockProgress:r}){let s=e.rngState;const i=()=>{const u=me(s);return s=u.nextState,u.value};let o="",c=null,l=!1;if(t==="dry_well"){if(a==="repair_well"){if(e.tickets<20)throw new Error("水票不足");e.tickets-=20,e.relics.includes("purify_pearl")?(e.tickets+=25,o="枯井湧出清泉（已持有淨水珠），轉售獲得 25 水票！"):(e.relics.push("purify_pearl"),o="修好枯井，獲得遺物「淨水珠」！")}else if(a==="explore_well")if(i()<.5){const u=n.filter(f=>f.rarity==="rare"&&Le(f,r)),d=u[Math.floor(i()*u.length)];e.deck.push({id:d.id,upgraded:!1}),o=`井底尋獲稀有卡「${d.name}」！`}else e.heroHp=Math.max(0,e.heroHp-4),l=e.heroHp<=0,o="井壁坍塌！損失 4 點生命。"}else if(t==="merchant_cart")if(a==="buy_water"){if(e.tickets<30)throw new Error("水票不足");e.tickets-=30,e.nextBattleBonusWater=(e.nextBattleBonusWater||0)+2,o="購得商會清水，下一場戰鬥起始水量 +2！"}else a==="rob_water"&&(c={encounterId:"merchant_convoy",doubleTickets:!0},o="商會護衛隊迎戰！");else if(t==="drifting_crate"){if(a==="open_crate")if(i()<.5){const u=n.filter(f=>f.rarity!=="starter"&&Le(f,r)),d=u[Math.floor(i()*u.length)];e.deck.push({id:d.id,upgraded:!1}),o=`打開木箱，獲得卡牌「${d.name}」！`}else e.tickets+=25,o="打開木箱，獲得 25 水票！";else if(a==="release_crate"){const u=Math.min(4,e.heroMaxHp-e.heroHp);e.heroHp+=u,o=`放走木箱，心境平靜，回復 ${u} 點生命。`}}else if(t==="old_keeper")if(a==="listen_story"){const u=e.deck.map((d,f)=>d.upgraded?-1:f).filter(d=>d>=0);if(u.length===0)o="你的牌組已全部升級完成。";else{const d=u[Math.floor(i()*u.length)];e.deck[d].upgraded=!0;const f=n.find(h=>h.id===e.deck[d].id);o=`聽老守渠人講古，升級了「${(f==null?void 0:f.name)||e.deck[d].id}＋」！`}}else a==="invite_companion"&&(e.deck.push({id:"old_master_shen_yuan",upgraded:!1}),e.heroMaxHp=Math.max(1,e.heroMaxHp-3),e.heroHp=Math.min(e.heroHp,e.heroMaxHp),o="老渠主同行！牌組加入「老渠主・沈淵」，生命上限 -3。");else throw new Error(`Unknown event: ${t}`);return e.rngState=s,{message:o,startBattle:c,heroDied:l}}const wn=[293.66,329.63,392,440,493.88,587.33,659.25],kn=[0,2,3,5,4,3,2,1,0,2,4,3,2,1,0,-1],$n=[0,2,4,5,4,2,3,1,0,4,5,6,5,4,2,1];class Ln{constructor(){this.ctx=null,this.muted=!1,this.initialized=!1,this.bgmTimer=null,this.bgmStep=0,this.bgmMode="ambient"}setBgmMode(t){const a=t==="battle"?"battle":"ambient";this.bgmMode!==a&&(this.bgmMode=a,this.bgmStep=0,!this.muted&&this.initialized&&(this.stopBgm(),this.startBgm()))}setMuted(t){this.muted=!!t,this.muted?this.stopBgm():this.initialized&&this.startBgm()}initOnFirstGesture(){if(this.initialized)return;this.initialized=!0;const t=()=>{const a=this._getOrCreateCtx();a&&a.state==="suspended"?a.resume().then(()=>{this.muted||this.startBgm()}).catch(()=>{}):this.muted||this.startBgm()};window.addEventListener("pointerdown",t,{once:!0}),window.addEventListener("touchstart",t,{once:!0,passive:!0}),window.addEventListener("touchend",t,{once:!0,passive:!0}),window.addEventListener("click",t,{once:!0}),window.addEventListener("keydown",t,{once:!0})}_getOrCreateCtx(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx}_withCtx(t){if(this.muted)return;const a=this._getOrCreateCtx();a&&(a.state==="suspended"?a.resume().then(()=>t(a)).catch(()=>{}):t(a))}startBgm(){if(this.muted||this.bgmTimer||typeof window>"u")return;const t=this.bgmMode==="battle",a=t?360:850,n=()=>{if(this.muted)return;const r=t?$n:kn,s=this.bgmStep,i=r[s%r.length];this.bgmStep+=1,i>=0&&this._withCtx(o=>{const c=o.currentTime,l=wn[i],u=o.createOscillator(),d=o.createBiquadFilter(),f=o.createGain();if(u.type=t?"sawtooth":"triangle",u.frequency.setValueAtTime(l,c),d.type="lowpass",d.frequency.setValueAtTime(t?1500:1800,c),f.gain.setValueAtTime(.001,c),f.gain.linearRampToValueAtTime(t?.14:.22,c+.03),f.gain.exponentialRampToValueAtTime(.001,c+(t?.42:1.3)),u.connect(d).connect(f).connect(o.destination),u.start(c),u.stop(c+(t?.45:1.35)),t){if(s%2===0){const h=o.createOscillator(),_=o.createGain();h.type="sine",h.frequency.setValueAtTime(s%4===0?115:85,c),h.frequency.exponentialRampToValueAtTime(42,c+.16),_.gain.setValueAtTime(s%4===0?.24:.14,c),_.gain.exponentialRampToValueAtTime(.001,c+.18),h.connect(_).connect(o.destination),h.start(c),h.stop(c+.19)}}else if(s%2===1){const h=o.createOscillator(),_=o.createGain();h.type="sine",h.frequency.setValueAtTime(l*.5,c),_.gain.setValueAtTime(.001,c),_.gain.linearRampToValueAtTime(.09,c+.08),_.gain.exponentialRampToValueAtTime(.001,c+1.45),h.connect(_).connect(o.destination),h.start(c),h.stop(c+1.5)}})};n(),this.bgmTimer=window.setInterval(n,a)}stopBgm(){this.bgmTimer&&typeof window<"u"&&(window.clearInterval(this.bgmTimer),this.bgmTimer=null)}playWater(){this._withCtx(t=>{const a=t.currentTime,n=t.createOscillator(),r=t.createGain();n.type="sine",n.frequency.setValueAtTime(320,a),n.frequency.exponentialRampToValueAtTime(760,a+.14),r.gain.setValueAtTime(.28,a),r.gain.exponentialRampToValueAtTime(.001,a+.24),n.connect(r).connect(t.destination),n.start(a),n.stop(a+.25);const s=Math.floor(t.sampleRate*.16),i=t.createBuffer(1,s,t.sampleRate),o=i.getChannelData(0);for(let d=0;d<s;d++)o[d]=(Math.random()*2-1)*(1-d/s);const c=t.createBufferSource();c.buffer=i;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(900,a),l.frequency.exponentialRampToValueAtTime(450,a+.16);const u=t.createGain();u.gain.setValueAtTime(.2,a),u.gain.exponentialRampToValueAtTime(.001,a+.16),c.connect(l).connect(u).connect(t.destination),c.start(a)})}playPaper(){this._withCtx(t=>{const a=t.currentTime,n=Math.floor(t.sampleRate*.1),r=t.createBuffer(1,n,t.sampleRate),s=r.getChannelData(0);for(let l=0;l<n;l++)s[l]=(Math.random()*2-1)*(1-l/n);const i=t.createBufferSource();i.buffer=r;const o=t.createBiquadFilter();o.type="bandpass",o.frequency.value=1600;const c=t.createGain();c.gain.setValueAtTime(.26,a),c.gain.exponentialRampToValueAtTime(.001,a+.1),i.connect(o).connect(c).connect(t.destination),i.start(a)})}playSummon(){this._withCtx(t=>{const a=t.currentTime,n=t.createOscillator(),r=t.createGain();n.type="sine",n.frequency.setValueAtTime(140,a),n.frequency.exponentialRampToValueAtTime(60,a+.16),r.gain.setValueAtTime(.32,a),r.gain.exponentialRampToValueAtTime(.001,a+.2),n.connect(r).connect(t.destination),n.start(a),n.stop(a+.21);const s=t.createOscillator(),i=t.createGain();s.type="sine",s.frequency.setValueAtTime(587.33,a+.04),i.gain.setValueAtTime(.16,a+.04),i.gain.exponentialRampToValueAtTime(.001,a+.26),s.connect(i).connect(t.destination),s.start(a+.04),s.stop(a+.28)})}playAttack(){this._withCtx(t=>{const a=t.currentTime,n=t.createOscillator(),r=t.createGain();n.type="sawtooth",n.frequency.setValueAtTime(420,a),n.frequency.exponentialRampToValueAtTime(130,a+.12),r.gain.setValueAtTime(.22,a),r.gain.exponentialRampToValueAtTime(.001,a+.14),n.connect(r).connect(t.destination),n.start(a),n.stop(a+.15)})}playDamage(){this._withCtx(t=>{const a=t.currentTime,n=t.createOscillator(),r=t.createGain();n.type="triangle",n.frequency.setValueAtTime(175,a),n.frequency.exponentialRampToValueAtTime(45,a+.18),r.gain.setValueAtTime(.36,a),r.gain.exponentialRampToValueAtTime(.001,a+.2),n.connect(r).connect(t.destination),n.start(a),n.stop(a+.21)})}playDeath(){this._withCtx(t=>{const a=t.currentTime,n=t.createOscillator(),r=t.createGain();n.type="sine",n.frequency.setValueAtTime(240,a),n.frequency.exponentialRampToValueAtTime(55,a+.34),r.gain.setValueAtTime(.3,a),r.gain.exponentialRampToValueAtTime(.001,a+.36),n.connect(r).connect(t.destination),n.start(a),n.stop(a+.38)})}playCleanse(){this._withCtx(t=>{const a=t.currentTime;[523.25,659.25,783.99].forEach((n,r)=>{const s=t.createOscillator(),i=t.createGain();s.type="sine",s.frequency.setValueAtTime(n,a+r*.05),i.gain.setValueAtTime(.2,a+r*.05),i.gain.exponentialRampToValueAtTime(.001,a+r*.05+.3),s.connect(i).connect(t.destination),s.start(a+r*.05),s.stop(a+r*.05+.32)})})}playUnlock(){this._withCtx(t=>{const a=t.currentTime;[392,493.88,587.33,783.99].forEach((n,r)=>{const s=t.createOscillator(),i=t.createGain();s.type="sine",s.frequency.setValueAtTime(n,a+r*.09),i.gain.setValueAtTime(.24,a+r*.09),i.gain.exponentialRampToValueAtTime(.001,a+r*.09+.45),s.connect(i).connect(t.destination),s.start(a+r*.09),s.stop(a+r*.09+.48)})})}}const O=new Ln,Ae={north:"北渠",mid:"中渠",south:"南渠"},xn=new Set(["attack","switch_lane_attack","attack_and_heal_core","three_blade_split","breach_charge"]);function st(e,t,a=!1){var n,r,s;if(!(!t||t.length===0)){for(const i of t)if(i.type==="WATER_DIVERTED"){O.playWater();const o=e.querySelector(`.lane-row[data-lane="${i.lane}"]`);o&&(o.classList.add("anim-water-surge"),setTimeout(()=>o.classList.remove("anim-water-surge"),a?280:540))}else if(i.type==="WATER_LEVEL_CHANGED"){const o=(i.to??0)-(i.from??0),c=e.querySelector(`.lane-row[data-lane="${i.lane}"]`);if(c&&o!==0){const l=o>0?"anim-water-surge":"anim-water-drain";o>0&&O.playWater(),c.classList.add(l),setTimeout(()=>c.classList.remove(l),a?280:540);const u=c.querySelector(".lane-controls");u&&le(u,o>0?`💧 水位 +${o} (${i.to}/3)`:`💨 水位 ${o} (${i.to}/3)`,o>0?"water-up":"water-down")}}else if(i.type==="CARD_PLAYED"){if(O.playPaper(),(n=i.target)!=null&&n.lane){const o=e.querySelector(`.lane-row[data-lane="${i.target.lane}"]`);o&&(o.classList.add("anim-spell-cast"),setTimeout(()=>o.classList.remove("anim-spell-cast"),a?240:420))}}else if(i.type==="UNIT_SUMMONED"){O.playSummon();const o=i.side==="enemy"?`[data-enemy-unit="${i.lane}:${i.slot}"]`:`[data-player-unit="${i.lane}:${i.slot}"]`,c=e.querySelector(o);c&&(c.classList.add("anim-card-deploy"),setTimeout(()=>c.classList.remove("anim-card-deploy"),a?280:480))}else if(i.type==="UNIT_DIED"){O.playDeath();const o=i.side==="player"?`[data-player-slot="${i.lane}:${i.slot}"]`:`[data-enemy-slot="${i.lane}:${i.slot}"]`,c=e.querySelector(o);c&&(c.classList.add("anim-unit-died"),le(c,`💀 ${i.name||"單位"} 陣亡`,"death"),setTimeout(()=>c.classList.remove("anim-unit-died"),a?450:850)),Tn(e,`💀 ${Ae[i.lane]||""} ${i.side==="player"?"我方":"敵方"}「${i.name||"單位"}」陣亡！`,i.side==="player"?"player":"enemy")}else if(i.type==="ENEMY_INTENT_EXECUTED"){if(xn.has((r=i.intent)==null?void 0:r.type)){O.playAttack();const o=e.querySelector(`[data-enemy-unit="${i.lane}:${i.slot}"]`);o&&(o.classList.add("anim-lunge-left"),setTimeout(()=>o.classList.remove("anim-lunge-left"),a?240:440));const c=((s=i.intent)==null?void 0:s.targetLane)||i.lane,l=e.querySelector(`.lane-row[data-lane="${c}"]`);l&&(l.classList.add("anim-enemy-strike"),setTimeout(()=>l.classList.remove("anim-enemy-strike"),a?240:440))}}else if(i.type==="LANE_CLEANSED"){O.playCleanse();const o=e.querySelector(`.lane-row[data-lane="${i.lane}"]`);o&&(o.classList.add("anim-cleanse-aura"),setTimeout(()=>o.classList.remove("anim-cleanse-aura"),a?280:520))}else if(i.type==="LANE_POLLUTED"){O.playDamage();const o=e.querySelector(`.lane-row[data-lane="${i.lane}"]`);if(o){o.classList.add("anim-lane-polluted"),setTimeout(()=>o.classList.remove("anim-lane-polluted"),a?320:600);const c=o.querySelector(".lane-controls");c&&le(c,"☠️ 水道受污染！","pollute")}}else if(i.type==="POLLUTION_BLOCKED"){const o=e.querySelector(`.lane-row[data-lane="${i.lane}"] .lane-controls`);o&&le(o,"🛡 免疫污染","heal")}else if(i.type==="FLOOD_TRIGGERED"){O.playWater();const o=e.querySelector(`.lane-row[data-lane="${i.lane}"]`);o&&(o.classList.add("anim-flood-wave"),setTimeout(()=>o.classList.remove("anim-flood-wave"),a?280:550))}else if(i.type==="UNIT_ATTACKED"){O.playAttack();const o=e.querySelector(`[data-player-unit="${i.lane}:${i.slot}"]`);o&&(o.classList.add("anim-lunge-right"),setTimeout(()=>o.classList.remove("anim-lunge-right"),a?220:400))}else if(i.type==="UNIT_DAMAGED"){O.playDamage();const o=i.side==="player"?`[data-player-unit="${i.lane}:${i.slot}"]`:`[data-enemy-unit="${i.lane}:${i.slot}"]`,c=e.querySelector(o);c&&(i.source==="pollution"?(c.classList.add("anim-pollution-tick"),En(c),le(c,`☠️ -${i.amount}`,"pollute-dmg"),setTimeout(()=>c.classList.remove("anim-pollution-tick"),a?300:540)):(c.classList.add("anim-hit-shake"),Xe(c),le(c,`-${i.amount}`,"dmg"),setTimeout(()=>c.classList.remove("anim-hit-shake"),a?240:420)))}else if(i.type==="UNIT_HEALED"){const o=e.querySelector(`[data-player-unit="${i.lane}:${i.slot}"]`);o&&le(o,`+${i.amount}`,"heal")}else if(i.type==="UNIT_BUFFED"){const o=e.querySelector(`[data-player-unit="${i.lane}:${i.slot}"]`);o&&le(o,`+${i.hpDelta} 血`,"heal")}else if(i.type==="CORE_DAMAGED"){O.playDamage();const o=e.querySelector("[data-core-target]"),c=(o==null?void 0:o.querySelector(".portrait-frame, .core-art-wrap"))||o;o&&(o.classList.add("anim-hit-shake"),setTimeout(()=>o.classList.remove("anim-hit-shake"),a?240:420)),c&&(Xe(c),le(c,`-${i.amount}`,"dmg"))}else if(i.type==="HERO_DAMAGED"){O.playDamage();const o=e.querySelector("[data-hero-target]"),c=(o==null?void 0:o.querySelector(".portrait-frame"))||o;o&&(o.classList.add("anim-hit-shake"),setTimeout(()=>o.classList.remove("anim-hit-shake"),a?240:420)),c&&(Xe(c),le(c,`-${i.amount}`,"dmg"))}}}function Xe(e){const t=document.createElement("div");t.className="impact-slash",e.appendChild(t),setTimeout(()=>t.remove(),420)}function En(e){const t=document.createElement("div");t.className="pollution-burst",e.appendChild(t),setTimeout(()=>t.remove(),540)}function le(e,t,a){const n=document.createElement("div");n.className=`float-num ${a}`,n.textContent=t,e.appendChild(n),setTimeout(()=>n.remove(),a==="death"?1100:580)}function Tn(e,t,a){const n=e.querySelector(".battle-root")||e,r=n.querySelector(".death-toast-banner");r&&r.remove();const s=document.createElement("div");s.className=`death-toast-banner death-${a}`,s.textContent=t,n.appendChild(s),setTimeout(()=>s.remove(),1800)}function In(e){var o,c;const t=e.find(l=>l.type==="FLOOD_TRIGGERED");if(t)return`🌊 ${Ae[t.lane]||""}洪流結算 → 對${t.targetType==="core"?"敵方水閘":"敵方前排"}造成 ${t.amount} 傷`;const a=e.find(l=>l.type==="HIGH_TIDE_TRIGGERED");if(a)return`🌊 漲潮結算：全水道 +1 水，敵方水閘 -${a.coreDamage} 血`;const n=e.find(l=>l.type==="ENEMY_INTENT_EXECUTED");if(n){const l=Ae[((o=n.intent)==null?void 0:o.targetLane)||n.lane]||"",u=e.find(f=>f.type==="UNIT_DAMAGED"||f.type==="HERO_DAMAGED"),d=u?`（造成 ${u.amount} 傷）`:"";return`⚔ ${l}敵方行動：${((c=n.intent)==null?void 0:c.label)||"行動"}${d}`}const r=e.find(l=>l.type==="LANE_POLLUTED");if(r)return`☠️ ${Ae[r.lane]||""}遭到污染！`;const s=e.find(l=>l.type==="UNIT_DAMAGED"&&l.source==="pollution");if(s)return`☠️ ${Ae[s.lane]||""}污染結算：我方單位受 ${s.amount} 傷`;const i=e.find(l=>l.type==="HERO_HEALED");return i?`💧 涓流滋養：沈清回復 +${i.amount} 血`:""}function An(e){const t=[];let a=[];const n=()=>{a.length>0&&(t.push(a),a=[])};for(const r of e)r.type==="ENEMY_INTENT_EXECUTED"||r.type==="FLOOD_TRIGGERED"||r.type==="HIGH_TIDE_TRIGGERED"||r.type==="LANE_POLLUTED"||r.type==="UNIT_DAMAGED"&&r.source==="pollution"||r.type==="HERO_HEALED"?(n(),a.push(r)):r.type==="TURN_STARTED"||r.type==="BATTLE_ENDED"?(n(),t.push([r])):a.push(r);return n(),t}function Sn(e,t,a=!1,n,r){const s=An(t||[]);if(s.length<=1){st(e,t,a),r&&r();return}const i=a?220:520;let o=0;function c(){if(o>=s.length){r&&r();return}const l=s[o++],u=In(l);n&&n(l,u),st(e,l,a);const d=u?i:Math.round(i*.45);setTimeout(c,d)}c()}function Mn(e){const t=e.parentElement;if(t&&!t.querySelector(".viewport-backdrop")){const a=document.createElement("div");a.className="viewport-backdrop",a.innerHTML=`
      <div class="vp-mist vp-mist-1"></div>
      <div class="vp-mist vp-mist-2"></div>
    `,t.insertBefore(a,e)}}function Ne(){return`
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
  `}const Cn={canal_child:`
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
      ${Cn[e]||`<circle cx="60" cy="28" r="14" fill="#2b6e7d" opacity="0.35"/><text x="60" y="35" text-anchor="middle" font-size="20" fill="#a8322d" font-family="Ma Shan Zheng, serif">${t[0]}</text>`}
    </svg>
  `}const Rn={canal_child:"center 6%",blacksmith_apprentice:"center 38%",escort_guard:"center 36%",counterflow_angler:"center 36%",canal_rusher:"center 5%",night_watchman:"center 36%",old_master_shen_yuan:"center 35%",hoarder_carter:"center 42%",water_curtain:"center 45%",water_carrier:"center 40%"},Dn=new Set(["canal_apprentice","purifier_acolyte","divert_chant","clear_spring","water_curtain","flowing_swordsman","counterflow_angler","levee_mason","curtain_guard","reservoir_turtle","canal_child","heart_of_drought","counterflow_boat","traveling_doctor","purifying_rain","torrent_impact","waterwheel","flood_priest","divert_decree","nourish_earth","master_purifier","levee_colossus","all_canals_one","old_master_shen_yuan","water_carrier","blacksmith_apprentice","night_watchman","fisherman","escort_guard","mechanism_artisan","tavern_keeper","storyteller","old_apothecary","linbian_militia","pump_guardian","merchant_mercenary","canal_rusher","pollution_thrower","hoarder_carter","leech_swarm","water_thief","drought_walker","iron_gate_guard","abacus_liu","wave_turner","enemy_sluice_gate","../boss_luosandao"]);function Ye(e){return e==="epic"?'<span class="rarity-gem gem-epic" title="稀有度：史詩">✦</span>':e==="rare"?'<span class="rarity-gem gem-rare" title="稀有度：稀有">◆</span>':'<span class="rarity-gem gem-common" title="稀有度：普通">●</span>'}function de(e){const t=e.id;if(!Dn.has(t))return e.faction==="pirate"?`
        <div class="card-art-box faction-pirate pirate-placeholder">
          <div class="pirate-placeholder-flag" aria-hidden="true">⚔</div>
          <div class="pirate-placeholder-name">${e.name}</div>
        </div>
      `:`
      <div class="card-art-box faction-${e.faction||"neutral"}">
        ${je(t,e.name)}
      </div>
    `;const a=t.startsWith("../")?`./assets/${t.slice(3)}.webp`:`./assets/cards/${t}.webp`,n=Rn[t]||"",r=je(t,e.name).replace(/"/g,"&quot;");return`
    <div class="card-art-box faction-${e.faction||"neutral"}">
      <img
        class="card-art-img"
        src="${a}"
        alt="${e.name}"
        ${n?`style="object-position:${n};"`:""}
        loading="lazy"
        data-fallback-svg="${r}"
        onerror="this.outerHTML=this.dataset.fallbackSvg;"
      />
    </div>
  `}let it=!1;function He(){return!!(document.fullscreenElement||document.webkitFullscreenElement||it)}function Gt(e){const t=document.getElementById("fs-toast");t&&t.remove();const a=document.createElement("div");a.id="fs-toast",a.className="fs-toast",a.textContent=e,document.body.appendChild(a),setTimeout(()=>a.remove(),3600)}function Be(){const t=He()?"退出全螢幕":"全螢幕",a=document.getElementById("btn-home-fullscreen"),n=document.getElementById("btn-battle-fullscreen");a&&(a.textContent=t),n&&(n.textContent=t)}async function ca(){const e=document.documentElement,t=!!(e.requestFullscreen||e.webkitRequestFullscreen);if(He()){if(document.fullscreenElement||document.webkitFullscreenElement)try{document.exitFullscreen?await document.exitFullscreen():document.webkitExitFullscreen&&document.webkitExitFullscreen()}catch{}it=!1,document.body.classList.remove("pseudo-fullscreen"),window.dispatchEvent(new Event("resize")),Be();return}if(t)try{e.requestFullscreen?await e.requestFullscreen({navigationUI:"hide"}):e.webkitRequestFullscreen&&e.webkitRequestFullscreen(),Be();return}catch{}it=!0,document.body.classList.add("pseudo-fullscreen"),window.scrollTo(0,1),window.dispatchEvent(new Event("resize")),Be(),/iP(hone|ad|od)/i.test(navigator.userAgent)&&!window.navigator.standalone?Gt("iPhone Safari 無法直接隱藏網址列；點瀏覽器「分享 ⬆」→「加入主畫面」即可真正全螢幕遊玩！"):t||Gt("已切換為滿版模式（按「退出全螢幕」可還原）")}async function Ue(){if(He())return;const e=document.documentElement;try{e.requestFullscreen?await e.requestFullscreen({navigationUI:"hide"}):e.webkitRequestFullscreen&&e.webkitRequestFullscreen()}catch{}}function Nn(e){let n=0,r=0,s=null;function i(l=!1){const u=window.visualViewport,d=u&&Math.abs((u.scale||1)-1)<.02,f=Math.round((d?u.width:window.innerWidth)||1280),h=Math.round((d?u.height:window.innerHeight)||720);if(!l&&Math.abs(f-n)<4&&Math.abs(h-r)<4)return;n=f,r=h;const m=window.matchMedia("(pointer: coarse)").matches&&f>h&&h<=640,p=720,b=m?Math.max(1280,Math.min(1680,Math.round(720*(f/h)))):1280;e.classList.remove("stage-portrait"),e.classList.toggle("stage-mobile-landscape",m),e.style.width=`${b}px`,e.style.height=`${p}px`;const w=Math.max(.2,Math.min(f/b,h/p));e.style.transform=`scale(${w})`,Be()}function o(l=!1){s&&cancelAnimationFrame(s),s=requestAnimationFrame(()=>{s=null,i(l)})}function c(){i(!0),setTimeout(()=>i(!0),150),setTimeout(()=>i(!0),380)}window.addEventListener("resize",()=>o(!1)),window.addEventListener("orientationchange",c),document.addEventListener("fullscreenchange",()=>i(!0)),document.addEventListener("webkitfullscreenchange",()=>i(!0)),window.visualViewport&&window.visualViewport.addEventListener("resize",()=>o(!1)),i(!0)}const Pt=[{title:"教學 1/4：看敵人意圖與乾涸懲罰",text:"敵人頭上的紅色標籤會提前顯示下回合行動（例如攻擊哪條水道或截水）。注意：敵人所在水道若水位為 0（乾涸），其攻擊力會 +1！"},{title:"教學 2/4：分水系統與水位效果",text:"點「分水 (-1水)」可讓水位 +1（上限 3）：1 涓流（敵攻後我方回 1 血，不衰減）、2 暢流（我方攻 +1 且進場單位卡費 -1，不衰減）、3 洪流（打敵前排 3 傷／空渠打水閘 2 傷，結算後降回 1）。"},{title:"教學 3/4：出牌、暢流減費與放大檢視",text:"水量共用於出牌與分水：先將水道升至 2（暢流），再打進該水道的單位卡可減 1 費！點手牌後再點亮起的目標即可施放（無須選目標的法術會直接發動）；手機／平板長按卡片（或點卡片上的 ⓘ、電腦按右鍵）可全螢幕放大查看完整說明！"},{title:"教學 4/4：單位攻擊與漲潮破局",text:"單位召喚當回合會「整備中」（速攻除外），下回合亮綠框後點選即可攻擊同水道敵人或水閘。拖至第 9 回合會觸發「漲潮」，每回合全水道 +1 水並對敵方水閘造成遞增傷害！"}];function da(e,t=()=>{}){const a=e.querySelector(".tutorial-bubble");a&&a.remove();let n=0;const r=document.createElement("div");r.className="tutorial-bubble";function s(){r.remove(),t()}function i(){const o=Pt[n],c=n===0,l=n===Pt.length-1;r.innerHTML=`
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
    `,r.querySelector("#btn-tut-close").addEventListener("click",s),r.querySelector("#btn-tut-skip").addEventListener("click",s),r.querySelector("#btn-tut-prev").addEventListener("click",()=>{n>0&&(n-=1,i())}),r.querySelector("#btn-tut-next").addEventListener("click",()=>{l?s():(n+=1,i())})}i(),e.appendChild(r)}const Vt={順流:"所在水道水位 ≥ 2 時發動額外效果。",逆流:"所在水道水位 ＝ 0 時發動額外效果。",蓄水:"死亡時返還指定水量。",淨化:"解除水道污染狀態。",遠程:"可攻擊任意水道的敵方前排或核心。",保留:"回合結束時不會被棄掉。",速攻:"召喚當回合即可進行攻擊。",建築卡:"佔據我方站位格，不能攻擊但可被敵人攻擊，適用水位效果。",戰吼:"召喚進場時立即觸發效果。"},Hn="0 乾涸：敵攻 +1（逆流發動）｜1 涓流：敵攻後我方回復 1（不衰減）｜2 暢流：我方攻 +1、單位卡費 -1（不衰減）｜3 洪流：打敵前排 3（空渠核心 2），結算後降回 1";function qn(e,t){if(!e)return"";const a=t&&t.waterLevel===0?"（含敵方乾涸 +1）":"";switch(e.type){case"attack":return`攻擊 ${F[e.targetLane]} 我方前排（空渠則打英雄）造成 ${e.value} 點傷害${a}`;case"steal_water":return`截水：使 ${F[e.targetLane]} 水位 -${e.value}`;case"pollute":return`污染：使 ${F[e.targetLane]} 水位效果失效並於回合結束扣我方單位 1 血`;case"summon":return`召喚新敵方單位進 ${F[e.targetLane]}（滿格則改召其他水道）`;case"raise_price":return"漲價：下回合玩家所有手牌費用 +1";case"switch_lane_attack":return`換渠突襲：移動至 ${F[e.targetLane]} 並造成 ${e.value} 點傷害${a}`;case"attack_and_heal_core":return`攻擊造成 ${e.value} 點傷害${a}並回復敵方核心 ${e.heal} 點生命`;case"guard":return"守衛：所在水道敵方單位受到傷害 -1";case"three_blade_split":return`三刀分流：對三條水道我方前排各造成 ${e.unitDmg} 點傷害（空渠打英雄 ${e.heroDmg} 點）`;case"sever_river":return`截江：將 ${F[e.targetLane]} 水位歸零，羅三刀回復等同被截水位的生命`;case"summon_lackeys":return`召嘍囉：於 ${(e.targetLanes||[]).map(n=>F[n]).join("、")} 各召喚 1 名偷水賊`;case"breach_charge":return`決堤衝鋒：對英雄造成「乾涸水道數 × 2${e.bonus?" + 1":""}」點傷害（三渠有水則無傷）`;default:return e.label||""}}const Ie={combat:"戰鬥攻擊",unit_attack:"單位攻擊",enemy_attack:"敵方攻擊",flood:"洪流結算",flood_priest:"洪流祭司",high_tide:"漲潮破局",pollution:"污染扣血",trickle:"涓流回血",hero_skill:"英雄技能淨渠",spell:"法術效果",boss_split:"三刀分流",breach_charge:"決堤衝鋒",sever_river:"截江回血",reservoir_keyword:"蓄水返還",master_purifier:"清渠大師"};function Un(e){if(e.result)return!1;if(e.pendingDiscard>0||(e.water>=1||e.freeDivertsLeft>0)&&M.some(r=>e.lanes[r].waterLevel<We)||!e.hero.skillUsedThisTurn&&e.water>=pt(e))return!0;for(const r of M){const s=e.lanes[r];for(const i of["downstream","upstream"])if(Ce(s.playerSlots[i],s))return!0}const a=M.some(r=>!e.lanes[r].playerSlots.downstream||!e.lanes[r].playerSlots.upstream),n=M.some(r=>e.lanes[r].enemySlots.downstream||e.lanes[r].enemySlots.upstream);for(const r of e.hand){if(r.type==="unit"){if(M.some(i=>(!e.lanes[i].playerSlots.downstream||!e.lanes[i].playerSlots.upstream)&&ge(e,r,i)<=e.water))return!0;continue}if(!(ge(e,r)>e.water)&&!(r.type==="building"&&!a)&&!(r.type==="spell"&&r.effects.some(s=>s.target==="enemy_unit")&&!n))return!0}return!1}function jt(e,t){const a=[];for(const n of t)switch(n.type){case"CARD_PLAYED":a.push(`[第${e}回] 出牌「${n.cardName||""}」（花費 ${n.cost} 水${n.discounted?"，暢流減費 -1":""}）`);break;case"HIGH_TIDE_WARNING":a.push(`[第${n.turn}回] ⚠ 汛期將至：下回合起每回合全水道 +1 水且敵方水閘受漲潮傷害！`);break;case"HIGH_TIDE_TRIGGERED":a.push(`[第${n.turn}回] 🌊 漲潮結算：全水道水位 +1，敵方水閘受到 ${n.coreDamage} 點漲潮傷害`);break;case"UNIT_SUMMONED":a.push(`[第${e}回] ${n.side==="player"?"我方":"敵方"}召喚「${n.name}」進駐 ${F[n.lane]}`);break;case"WATER_DIVERTED":a.push(`[第${e}回] ${F[n.lane]} 分水${n.free?"（免費）":"（-1水）"} → 水位 ${n.newLevel}`);break;case"WATER_LEVEL_CHANGED":a.push(`[第${e}回] ${F[n.lane]} 水位變化：${n.from} → ${n.to}`);break;case"HERO_SKILL_USED":a.push(`[第${e}回] 沈清施放「淨渠」於 ${F[n.lane]}（花費 ${n.cost} 水）`);break;case"UNIT_ATTACKED":a.push(`[第${e}回] ${F[n.lane]} 我方單位攻擊 → 預估傷害 ${n.damage}`);break;case"FLOOD_TRIGGERED":a.push(`[第${e}回] ${F[n.lane]} 洪流結算 → 對${n.targetType==="core"?"敵方水閘":"敵方前排"}造成 ${n.amount} 傷`);break;case"UNIT_DAMAGED":a.push(`[第${e}回] ${F[n.lane]} ${n.side==="player"?"我方":"敵方"}單位受傷 -${n.amount}（${Ie[n.source]||n.source}），剩 ${n.remainingHp} 血`);break;case"UNIT_HEALED":a.push(`[第${e}回] ${F[n.lane]} ${n.side==="player"?"我方":"敵方"}單位回復 +${n.amount}（${Ie[n.source]||n.source}），現 ${n.remainingHp} 血`);break;case"UNIT_BUFFED":a.push(`[第${e}回] ${F[n.lane]} 我方單位生命上限與當前生命 +${n.hpDelta}`);break;case"CORE_DAMAGED":a.push(`[第${e}回] 敵方水閘受傷 -${n.amount}（${Ie[n.source]||n.source}），剩 ${n.remainingHp} 血`);break;case"HERO_DAMAGED":a.push(`[第${e}回] 沈清受傷 -${n.amount}（${Ie[n.source]||n.source}），剩 ${n.remainingHp} 血`);break;case"HERO_HEALED":a.push(`[第${e}回] 沈清回復 +${n.amount} 血，現 ${n.remainingHp} 血`);break;case"LANE_POLLUTED":a.push(`[第${e}回] ${F[n.lane]} 遭到污染（水位效果失效，回合末扣我方 1 血）`);break;case"LANE_CLEANSED":a.push(`[第${e}回] ${F[n.lane]} 已淨化，恢復正常水流`);break;case"WATER_GAINED":a.push(`[第${e}回] 獲得 +${n.amount} 點水量（${Ie[n.source]||n.source}）`);break;case"UNIT_DIED":a.push(`[第${e}回] 💀 ${F[n.lane]} ${n.side==="player"?"我方":"敵方"}「${n.name||"單位"}」陣亡`);break;case"PRICE_RAISED":a.push(`[第${e}回] 算盤劉漲價：下回合所有手牌費用 +${n.amount}`);break;case"TURN_STARTED":a.push(`--- 第 ${n.turn} 回合開始（水量 ${n.water}） ---`);break}return a}function On(e,t,a,n){let r=t,s=null,i=null,o=!1;const c=[`--- 第 ${r.turn} 回合開始（水量 ${r.water}） ---`];let l="請出牌、分水或點擊已就緒的單位進行攻擊。",u=!1,d=JSON.parse(JSON.stringify(r)),f=c.length,h=!1,_=new Set;O.setBgmMode("battle"),n&&n(r);function m(g,E,I){var D,k,$,C,B,N,V,S,A,q,W;for(const v of E)if(v.type==="WATER_LEVEL_CHANGED"&&g.lanes[v.lane])g.lanes[v.lane].waterLevel=v.to;else if(v.type==="LANE_POLLUTED"&&g.lanes[v.lane])g.lanes[v.lane].polluted=!0;else if(v.type==="LANE_CLEANSED"&&g.lanes[v.lane])g.lanes[v.lane].polluted=!1;else if(v.type==="LANE_POLLUTED"&&g.lanes[v.lane])g.lanes[v.lane].polluted=!0;else if(v.type==="HERO_DAMAGED"||v.type==="HERO_HEALED")g.hero.hp=v.remainingHp;else if(v.type==="CORE_DAMAGED"||v.type==="CORE_HEALED")g.enemyCore.hp=v.remainingHp;else if(v.type==="UNIT_DAMAGED"||v.type==="UNIT_HEALED"){const T=v.side==="player"?(D=g.lanes[v.lane])==null?void 0:D.playerSlots:(k=g.lanes[v.lane])==null?void 0:k.enemySlots;T!=null&&T[v.slot]&&(T[v.slot].hp=v.remainingHp)}else if(v.type==="UNIT_DIED"){const T=v.side==="player"?($=g.lanes[v.lane])==null?void 0:$.playerSlots:(C=g.lanes[v.lane])==null?void 0:C.enemySlots;T&&(T[v.slot]=null)}else if(v.type==="UNIT_MOVED"){const T=v.side==="player"?(B=g.lanes[v.fromLane])==null?void 0:B.playerSlots:(N=g.lanes[v.fromLane])==null?void 0:N.enemySlots,G=v.side==="player"?(V=g.lanes[v.toLane])==null?void 0:V.playerSlots:(S=g.lanes[v.toLane])==null?void 0:S.enemySlots;T&&G&&T[v.fromSlot]&&(G[v.toSlot]=T[v.fromSlot],T[v.fromSlot]=null)}else if(v.type==="UNIT_SUMMONED"&&v.side==="enemy"){const T=(q=(A=I.lanes[v.lane])==null?void 0:A.enemySlots)==null?void 0:q[v.slot];(W=g.lanes[v.lane])!=null&&W.enemySlots&&(g.lanes[v.lane].enemySlots[v.slot]=T?JSON.parse(JSON.stringify(T)):{enemyId:v.enemyId,name:v.name,hp:4,maxHp:4,atk:2})}else v.type==="WATER_GAINED"?g.water+=v.amount:v.type==="PRICE_RAISED"?g.nextTurnCostModifier=(g.nextTurnCostModifier||0)+v.amount:v.type==="TURN_STARTED"?(g.turn=v.turn,g.water=v.water):v.type==="BATTLE_ENDED"&&(g.result=v.result)}function p(g){if(!u)try{const E=r.turn,I=r,D=Qa(r,g),k=D.state;s=null;const $=ce();if(g.type==="END_TURN"){u=!0;const B=JSON.parse(JSON.stringify(I));r=B,l="回合結束，依序結算效果與敵方行動…",y(),Sn(e,D.events,$.fastEnemyTurn,(N,V)=>{m(B,N,k);const S=jt(E,N);S.length>0&&c.push(...S),V&&(l=V),y()},()=>{r=k,d=JSON.parse(JSON.stringify(k)),f=c.length,h=!1,u=!1,l=b(D.events)||l,n&&n(r),y()});return}r=k,h=!0;const C=jt(E,D.events);C.length>0&&c.push(...C),l=b(D.events)||l,r.pendingDiscard>0&&(l=`請點選 ${r.pendingDiscard} 張手牌棄掉。`),n&&n(r),y(),st(e,D.events,$.fastEnemyTurn)}catch(E){l=`無法執行：${E.message}`,y()}}function b(g){if(!g.length)return"";const E=g.find(N=>N.type==="BATTLE_ENDED");if(E)return E.result==="victory"?"擊破敵方水閘，勝利！":"英雄生命歸零，戰敗！";const I=g.find(N=>N.type==="TURN_STARTED");if(I)return`第 ${I.turn} 回合開始，獲得 ${I.water} 點水量`;const D=g.find(N=>N.type==="WATER_DIVERTED");if(D)return`${F[D.lane]} 分水完成，水位 ${D.newLevel}`;const k=g.find(N=>N.type==="HERO_SKILL_USED");if(k)return`施放「淨渠」淨化 ${F[k.lane]}`;const $=g.find(N=>N.type==="UNIT_ATTACKED");if($)return`單位攻擊造成 ${$.damage} 點傷害`;const C=g.find(N=>N.type==="UNIT_SUMMONED");return C?`召喚「${C.name}」至 ${F[C.lane]}`:g.find(N=>N.type==="CARD_PLAYED")?"已施放法術牌。":""}function w(g){if(g.type==="unit"||g.type==="building")return"empty_player_slot";const E=g.effects[0];return E?E.target==="selected_lane"||E.target==="selected_lane_friendly_units"?"lane":E.type==="water_level_two_lanes"?"two_lanes":E.target==="enemy_unit"?"enemy_unit":E.target==="hero_or_friendly_unit"?"hero_or_friendly_unit":"none":"none"}function y(){const g=(s==null?void 0:s.mode)==="card"?r.hand[s.handIndex]:null,E=g?w(g):null,I=(s==null?void 0:s.mode)==="attack"?Jt(r,s.lane,s.slot):[],D=E==="hero_or_friendly_unit",k=I.some(S=>S.type==="enemy_core"),$=pt(r),C=r.freeDivertsLeft>0,B=ce(),N=!r.result&&!Un(r),V=!r.hero.skillUsedThisTurn&&r.water>=$&&!r.result&&r.pendingDiscard===0;e.innerHTML=`
      <div class="battle-root">
        ${Ne()}
        <header class="top-bar">
          <div class="title">《分水汴》</div>
          <div class="turn-info">第 ${r.turn} 回合</div>
          ${r.turn===8?'<div class="tide-warning-tag">⚠ 汛期將至</div>':r.turn>=9?`<div class="tide-active-tag">🌊 漲潮中 (水閘-${r.turn-8})</div>`:""}
          <div class="status-msg">${l}</div>
          ${r.cardCostModifier>0?`<div class="price-raise-tag">漲價：本回卡費 +${r.cardCostModifier}</div>`:""}
          ${C?`<div class="free-divert-tag">免費分水剩 ${r.freeDivertsLeft} 次</div>`:""}
          <button class="btn" id="btn-reset-turn" title="還原本回合所有出牌、分水與攻擊" ${!h||u||r.result?"disabled":""}>重置本回</button>
          <button class="btn ${o?"primary":""}" id="btn-toggle-log">戰況紀錄 (${c.length}) ${o?"▴":"▾"}</button>
          <button class="btn" id="btn-open-tutorial" title="開啟教學說明">教學</button>
          <button class="btn" id="btn-battle-fullscreen" title="切換全螢幕">${He()?"退出全螢幕":"全螢幕"}</button>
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
              ${c.slice().reverse().map(S=>`<div class="log-line">${S}</div>`).join("")}
            </div>
          </div>
        `:""}

        <div class="arena">
          <aside class="side-panel hero-panel ${r.hero.faction==="pirate"?"hero-pirate":""} ${D?"targetable":""}" data-hero-target>
            <div class="panel-label">我方水庫（英雄）</div>
            <div class="portrait-frame">
              ${r.hero.faction==="pirate"?'<div class="pirate-hero-emblem" title="水上漂・江小魚"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d="M12 40 V8 M12 9 L38 14 L30 21 L38 28 L12 29" fill="rgba(255,235,220,0.22)" stroke="#fff5eb" stroke-width="2.5" stroke-linejoin="round"/></svg><span>江小魚</span></div>':`<img class="hero-portrait" src="./assets/hero_shenqing.webp" alt="${r.hero.name}" />`}
            </div>
            <div class="entity-name">${r.hero.name}</div>
            <div class="hp-bar">生命：${r.hero.hp} / ${r.hero.maxHp}</div>
            <div class="water-pool">水量：<span>${r.water}</span> / ${r.maxWater}</div>
            <button
              class="btn hero-skill-btn ${V?"hero-skill-ready":""} ${(s==null?void 0:s.mode)==="hero_skill"?"selected":""}"
              data-hero-skill
              ${V?"":"disabled"}
            >
              ${r.hero.faction==="pirate"?"截流":"淨渠"} (${$}水)${r.hero.skillUsedThisTurn?" [已用]":""}
            </button>
            <div class="hint-small">${r.hero.faction==="pirate"?"指定水道水位 -1；若因此乾涸對敵水閘造成 1 傷":"淨化一條水道並回復該渠我方單位 1 血"}</div>
            <div class="water-legend-mini">
              <div><strong>0 乾涸</strong>：敵攻 +1</div>
              <div><strong>1 涓流</strong>：敵攻後回1</div>
              <div><strong>2 暢流</strong>：攻+1 費-1</div>
              <div><strong>3 洪流</strong>：打3(核2)→1</div>
            </div>
          </aside>

          <main class="lanes-container">
            ${M.map(S=>{var v;const A=r.lanes[S],q=E==="lane"||E==="two_lanes"||(s==null?void 0:s.mode)==="hero_skill",W=(s==null?void 0:s.mode)==="card"&&((v=s.pickedLanes)==null?void 0:v.includes(S));return`
                <div class="lane-row water-lv-${A.waterLevel} ${A.polluted?"polluted":""} ${q?"lane-targetable":""} ${W?"selected":""}" data-lane="${S}">
                  <div class="lane-controls">
                    <div class="lane-name">${F[S]}</div>
                    <div class="water-meter" title="${Hn}">
                      ${[1,2,3].map(T=>`<span class="pip ${A.waterLevel>=T?"filled":""}"></span>`).join("")}
                      <span class="water-num">${A.waterLevel}/3 (${Aa(A.waterLevel)})</span>
                    </div>
                    ${A.polluted?'<div class="polluted-tag">污染</div>':""}
                    <button
                      class="btn divert-btn"
                      data-divert="${S}"
                      ${r.water<1&&!C||A.waterLevel>=We||r.result||r.pendingDiscard>0?"disabled":""}
                    >
                      ${C?"分水 (免費)":"分水 (-1水)"}
                    </button>
                  </div>

                  <div class="slots-group player-slots">
                    ${["upstream","downstream"].map(T=>R(S,T,A,E,g)).join("")}
                  </div>

                  <div class="lane-divider">→</div>

                  <div class="slots-group enemy-slots">
                    ${["downstream","upstream"].map(T=>H(S,T,A,I,E)).join("")}
                  </div>
                </div>
              `}).join("")}
          </main>

          <aside class="side-panel core-panel ${k?"targetable":""}" data-core-target>
            <div class="panel-label">敵方目標</div>
            ${Object.values(r.lanes).some(S=>{var A,q;return((A=S.enemySlots.downstream)==null?void 0:A.enemyId)==="luo_sandao"||((q=S.enemySlots.upstream)==null?void 0:q.enemyId)==="luo_sandao"})?'<div class="portrait-frame"><img class="hero-portrait boss-portrait" src="./assets/boss_luosandao.webp" alt="羅三刀" /></div>':`<div class="core-art-wrap">${de({id:"enemy_sluice_gate",name:"敵方水閘",faction:"pirate"})}</div>`}
            <div class="entity-name">${r.enemyCore.name}</div>
            <div class="hp-bar enemy-hp">生命：${r.enemyCore.hp} / ${r.enemyCore.maxHp}</div>
            <div class="hint-small">擊破水閘即獲勝；空渠時可直接攻擊水閘。</div>
            ${Object.values(r.lanes).some(S=>{var A,q;return((A=S.enemySlots.downstream)==null?void 0:A.enemyId)==="luo_sandao"||((q=S.enemySlots.upstream)==null?void 0:q.enemyId)==="luo_sandao"})?'<div class="boss-rage-hint">水閘 ≤12 血時羅三刀狂暴（攻+1）</div>':""}
          </aside>
        </div>

        <footer class="bottom-bar">
          <button class="pile-box pile-btn" data-view-pile="draw" title="點擊查看抽牌堆">抽牌堆<br/><strong>${r.drawPile.length}</strong></button>
          <div class="hand-center-wrap">
            <div class="hand-inspect-hint">💡 長按卡片可以放大查看完整說明（電腦可按右鍵或點 ⓘ）</div>
            <div class="hand-row">
            ${(()=>{let S=0;return r.hand.map((A,q)=>{const W=(s==null?void 0:s.mode)==="card"&&s.handIndex===q,v=r.pendingDiscard>0,T=!u&&!_.has(A.instanceId),G=T?Math.min(S++,6)*55:0,P=ge(r,A,null),Q=A.type==="unit"?Math.min(...M.filter(te=>!r.lanes[te].playerSlots.downstream||!r.lanes[te].playerSlots.upstream).map(te=>ge(r,A,te)),P):P,ee=v||r.water>=Q&&!r.result,ye=A.type==="unit"&&Q<P,Te=(A.keywords||[]).map(te=>Vt[te]?`${te}：${Vt[te]}`:te).join("｜");return`
                  <button
                    class="card rarity-${A.rarity} type-${A.type} ${W?"selected":""} ${v?"targetable":""} ${ee?"":"unaffordable"} ${T?"anim-card-drawn":""}"
                    data-card-index="${q}"
                    data-card-id="${A.id}"
                    data-card-upgraded="${A.upgraded?"1":"0"}"
                    title="${Te?`${Te}｜`:""}點擊或右鍵查看詳細說明"
                    data-affordable="${ee?"1":"0"}"
                    ${T?`style="animation-delay:${G}ms;"`:""}
                  >
                    <div class="card-top">
                      <span class="card-cost ${P>A.cost?"cost-increased":ye?"cost-discounted":""}">
                        ${ye?`${Q}~${P}水`:`${P}水`}
                      </span>
                      <span class="card-type-badge badge-${A.type}">${A.type==="unit"?"單位":A.type==="building"?"建築":"法術"}</span>
                      <span class="inspect-mini-btn" data-inspect-btn title="查看完整說明">ⓘ</span>
                    </div>
                    ${de(A)}
                    <div class="card-name">${A.name}${A.upgraded?"＋":""}</div>
                    <div class="card-text">${A.text}</div>
                    <div class="card-stats stats-${A.type}">
                      ${A.type==="unit"?`攻 ${A.atk} ／ 血 ${A.hp}`:A.type==="building"?`⛩ 耐久 ${A.hp}`:"✦ 即時法術"}
                    </div>
                  </button>
                `}).join("")})()}
            </div>
          </div>
          <button class="pile-box pile-btn" data-view-pile="discard" title="點擊查看棄牌堆">棄牌堆<br/><strong>${r.discardPile.length}</strong></button>
          <button class="btn end-turn-btn ${N?"end-turn-highlight":""}" data-end-turn ${r.result||r.pendingDiscard>0?"disabled":""}>
            結束回合${N?"<br/><small>無可執行動作</small>":""}
          </button>
        </footer>

        ${K()}

        ${r.result?`
          <div class="overlay">
            <div class="modal">
              <h2>${r.result==="victory"?"戰鬥勝利！":"戰鬥失敗"}</h2>
              <p>${r.result==="victory"?"成功擊破敵方水閘。":`${r.hero.name}生命歸零。`}</p>
              <button class="btn primary" data-battle-continue>${r.result==="victory"?"領取獎勵":"返回主畫面"}</button>
            </div>
          </div>
        `:""}
      </div>
    `,u||(_=new Set(r.hand.map(S=>S.instanceId))),L()}function R(g,E,I,D,k){const $=I.playerSlots[E],C=E==="upstream"?"上游":"下游(前)";if(!$){const A=k?ge(r,k,g):null,q=A===null||r.water>=A,W=D==="empty_player_slot"&&q,v=(k==null?void 0:k.type)==="unit"&&!I.polluted&&I.waterLevel>=2;return`
        <div class="slot empty ${W?"targetable":""}" data-player-slot="${g}:${E}">
          <span class="slot-label">${C}</span>
          <span class="slot-empty-text">${W?v?`暢流 ${A}水 (-1)`:`${A}水 召喚`:"空位"}</span>
        </div>
      `}const B=Ce($,I)&&!r.result&&r.pendingDiscard===0,N=(s==null?void 0:s.mode)==="attack"&&s.lane===g&&s.slot===E,V=D==="hero_or_friendly_unit",S=ht($,I,r);return`
      <div
        class="slot unit player-unit ${B?"ready":""} ${N?"selected":""} ${V?"targetable":""}"
        data-player-unit="${g}:${E}"
        data-card-id="${$.cardId}"
        title="右鍵或點 ⓘ 查看單位詳細說明"
      >
        <span class="inspect-mini-btn slot-inspect-btn" data-inspect-btn title="查看完整說明">ⓘ</span>
        ${de({id:$.cardId,name:$.name,faction:"purifier"})}
        <div class="unit-name">${$.name}</div>
        <div class="unit-stats">${$.type==="building"?"建築":`攻 ${S}`} / 血 ${$.hp}/${$.maxHp}</div>
        <div class="unit-state">${$.type==="building"?"建築物":B?"可攻擊":$.hasAttacked?"已攻擊":S<=0&&!$.summonedThisTurn?"無攻擊力":"整備中"}</div>
      </div>
    `}function H(g,E,I,D,k){const $=I.enemySlots[E],C=E==="downstream"?"前排":"後排";if(!$)return`
        <div class="slot empty enemy-empty" data-enemy-slot="${g}:${E}">
          <span class="slot-label">${C}</span>
          <span class="slot-empty-text">空位</span>
        </div>
      `;const B=D.some(v=>v.type==="enemy_unit"&&v.lane===g&&v.slot===E),N=k==="enemy_unit",V=$.intent?r.lanes[$.intent.targetLane]:null;let S=$.intent;if($.intent&&($.intent.type==="attack"||$.intent.type==="switch_lane_attack"||$.intent.type==="attack_and_heal_core")){const v=ke($,V);S={...$.intent,value:v,label:$.intent.type==="attack"?`攻擊 ${v}`:$.intent.type==="switch_lane_attack"?`換渠突襲 ${v}`:`攻擊 ${v} / 回核 ${$.intent.heal}`}}const A=S?`${S.label}${S.type==="steal_water"||S.type==="pollute"?` (${F[S.targetLane]})`:""}`:"",q=$.enemyId==="luo_sandao"?"../boss_luosandao":$.enemyId,W=qn(S,V);return`
      <div
        class="slot unit enemy-unit ${B||N?"targetable":""}"
        data-enemy-unit="${g}:${E}"
        data-enemy-id="${$.enemyId}"
        title="${W}｜右鍵或點 ⓘ 查看敵人詳情"
      >
        <div class="intent-badge" title="${W}">${A}</div>
        <span class="inspect-mini-btn slot-inspect-btn" data-inspect-btn title="查看敵人詳情">ⓘ</span>
        ${de({id:q,name:$.name,faction:$.faction||"pirate"})}
        <div class="unit-name">${$.name}</div>
        <div class="unit-stats">攻 ${$.atk} / 血 ${$.hp}/${$.maxHp}</div>
      </div>
    `}function K(){if(!i)return"";const g=i==="draw"?"抽牌堆":i==="discard"?"棄牌堆":"本場牌組",E=i==="draw"?r.drawPile:i==="discard"?r.discardPile:[...r.drawPile,...r.hand,...r.discardPile];return`
      <div class="overlay">
        <div class="modal modal-wide">
          <h3>${g}（共 ${E.length} 張）</h3>
          <div class="deck-pick-grid">
            ${E.length===0?"<p>目前沒有卡牌</p>":E.map(I=>`
                  <div class="pile-card-item" data-card-id="${I.id}" data-card-upgraded="${I.upgraded?"1":"0"}" title="右鍵查看詳細說明">
                    <strong>${I.name}${I.upgraded?"＋":""}</strong> (${I.cost}水)
                    <div class="pile-card-text">${I.text}</div>
                  </div>
                `).join("")}
          </div>
          <button class="btn primary" id="btn-close-pile">關閉</button>
        </div>
      </div>
    `}function L(){var E,I,D,k,$,C,B,N,V,S,A,q,W,v;e.querySelectorAll("[data-divert]").forEach(T=>{T.addEventListener("click",G=>{G.stopPropagation(),p({type:"DIVERT_WATER",lane:T.dataset.divert})})}),(E=e.querySelector("[data-hero-skill]"))==null||E.addEventListener("click",()=>{s=(s==null?void 0:s.mode)==="hero_skill"?null:{mode:"hero_skill"},l=s?"請點選要施放「淨渠」的水道。":"已取消選擇。",y()});function g(T){if((s==null?void 0:s.mode)==="hero_skill")return p({type:"USE_HERO_SKILL",lane:T}),!0;if((s==null?void 0:s.mode)==="card"){const G=r.hand[s.handIndex],P=w(G);if(P==="lane")return p({type:"PLAY_CARD",handIndex:s.handIndex,target:{lane:T}}),!0;if(P==="two_lanes"){const Q=s.pickedLanes||[];return Q.includes(T)||(Q.length===0?(s.pickedLanes=[T],l=`已選第 1 條水道（${F[T]}），請選第 2 條水道。`,y()):p({type:"PLAY_CARD",handIndex:s.handIndex,target:{lanes:[Q[0],T]}})),!0}}return!1}e.querySelectorAll("[data-lane]").forEach(T=>{T.addEventListener("click",()=>{g(T.dataset.lane)})}),e.querySelectorAll("[data-card-index]").forEach(T=>{T.addEventListener("click",()=>{if(T.dataset.affordable==="0"){l="水量不足，無法出牌！",y();return}const G=Number(T.dataset.cardIndex);if(r.pendingDiscard>0){p({type:"DISCARD_CARD",handIndex:G});return}const P=r.hand[G];if(w(P)==="none"){p({type:"PLAY_CARD",handIndex:G,target:{}});return}(s==null?void 0:s.mode)==="card"&&s.handIndex===G?(s=null,l="已取消選牌。"):(s={mode:"card",handIndex:G,pickedLanes:[]},l=`已選擇「${P.name}」，請點選高亮目標。`),y()})}),e.querySelectorAll("[data-player-slot]").forEach(T=>{T.addEventListener("click",G=>{const[P,Q]=T.dataset.playerSlot.split(":");if(g(P)){G.stopPropagation();return}if(G.stopPropagation(),(s==null?void 0:s.mode)!=="card")return;const ee=r.hand[s.handIndex];w(ee)==="empty_player_slot"&&p({type:"PLAY_CARD",handIndex:s.handIndex,target:{lane:P,slot:Q}})})}),e.querySelectorAll("[data-player-unit]").forEach(T=>{T.addEventListener("click",G=>{G.stopPropagation();const[P,Q]=T.dataset.playerUnit.split(":");if(g(P))return;if((s==null?void 0:s.mode)==="card"){const ye=r.hand[s.handIndex];if(w(ye)==="hero_or_friendly_unit"){p({type:"PLAY_CARD",handIndex:s.handIndex,target:{type:"friendly_unit",lane:P,slot:Q}});return}}const ee=r.lanes[P].playerSlots[Q];Ce(ee,r.lanes[P])&&!r.result&&r.pendingDiscard===0&&((s==null?void 0:s.mode)==="attack"&&s.lane===P&&s.slot===Q?(s=null,l="已取消攻擊選擇。"):(s={mode:"attack",lane:P,slot:Q},l=`已選擇「${ee.name}」，請點選高亮敵方目標。`),y())})}),(I=e.querySelector("[data-hero-target]"))==null||I.addEventListener("click",()=>{if((s==null?void 0:s.mode)!=="card")return;const T=r.hand[s.handIndex];w(T)==="hero_or_friendly_unit"&&p({type:"PLAY_CARD",handIndex:s.handIndex,target:{type:"hero"}})}),e.querySelectorAll("[data-enemy-unit]").forEach(T=>{T.addEventListener("click",G=>{G.stopPropagation();const[P,Q]=T.dataset.enemyUnit.split(":");if(!g(P)){if((s==null?void 0:s.mode)==="card"){const ee=r.hand[s.handIndex];if(w(ee)==="enemy_unit"){p({type:"PLAY_CARD",handIndex:s.handIndex,target:{type:"enemy_unit",lane:P,slot:Q}});return}}(s==null?void 0:s.mode)==="attack"&&p({type:"ATTACK",lane:s.lane,slot:s.slot,target:{type:"enemy_unit",lane:P,slot:Q}})}})}),(D=e.querySelector("[data-core-target]"))==null||D.addEventListener("click",()=>{(s==null?void 0:s.mode)==="attack"&&p({type:"ATTACK",lane:s.lane,slot:s.slot,target:{type:"enemy_core"}})}),(k=e.querySelector("[data-end-turn]"))==null||k.addEventListener("click",()=>{p({type:"END_TURN"})}),($=e.querySelector("#btn-retreat"))==null||$.addEventListener("click",()=>{r.result||a("defeat",r)}),(C=e.querySelector("#btn-reset-turn"))==null||C.addEventListener("click",()=>{u||r.result||!h||(r=JSON.parse(JSON.stringify(d)),s=null,c.length=f,c.push(`[第${r.turn}回] ↺ 已還原至本回合初始狀態`),h=!1,l="已還原至本回合初始狀態，請重新出牌或調度。",n&&n(r),O.playPaper(),y())}),(B=e.querySelector("#btn-toggle-log"))==null||B.addEventListener("click",()=>{o=!o,y()}),(N=e.querySelector("#btn-open-tutorial"))==null||N.addEventListener("click",()=>{da(e,()=>{})}),(V=e.querySelector("#btn-battle-fullscreen"))==null||V.addEventListener("click",async()=>{await ca(),y()}),(S=e.querySelector("#btn-close-log"))==null||S.addEventListener("click",()=>{o=!1,y()}),(A=e.querySelector("#btn-toggle-speed"))==null||A.addEventListener("click",()=>{const T=ce();Ve({...T,fastEnemyTurn:!T.fastEnemyTurn}),y()}),(q=e.querySelector("#btn-toggle-mute"))==null||q.addEventListener("click",()=>{const T=ce(),G=!T.muted;Ve({...T,muted:G}),O.setMuted(G),G||O.playWater(),y()}),e.querySelectorAll("[data-view-pile]").forEach(T=>{T.addEventListener("click",()=>{i=T.dataset.viewPile,y()})}),(W=e.querySelector("#btn-close-pile"))==null||W.addEventListener("click",()=>{i=null,y()}),(v=e.querySelector("[data-battle-continue]"))==null||v.addEventListener("click",()=>{a(r.result,r)})}y()}const Bn={reservoir:"🏺",divert_compass:"🧭",purify_pearl:"🔮",levee_map:"🗺",intercept_hook:"🪝",ticket_pouch:"👝",lotus_lamp:"🪷",ration_bag:"🎒",iron_gate_key:"🗝",water_gauge:"📏",water_charm:"🧿",merchant_iou:"📜"};function Ee(e){return Bn[e]||"💠"}const Gn={common:"普通",rare:"稀有",epic:"史詩"};function Ft(e,t,a,n,r,s="cards"){let i=s,o=!1,c="all";const l=t.filter(b=>b.rarity!=="starter"),u=l.filter(b=>Le(b,n)).length,d=new Set((n==null?void 0:n.collectedCards)||[]),f=l.filter(b=>d.has(b.id)).length,h=new Set((n==null?void 0:n.collectedRelics)||[]),_=a.filter(b=>h.has(b.id)).length;function m(b,w){var K,L,g,E;if(!w||!b.upgrade)return b.text;if(b.upgrade.text)return b.upgrade.text;let y=b.text||"";const R=(L=(K=b.effects)==null?void 0:K[0])==null?void 0:L.value;b.upgrade.value!==void 0&&R!==void 0&&(y=y.replace(String(R),String(b.upgrade.value)));const H=(E=(g=b.effects)==null?void 0:g[0])==null?void 0:E.base;return b.upgrade.base!==void 0&&H!==void 0&&(y=y.replace(String(H),String(b.upgrade.base))),y}function p(){var w;const b=c==="all"?l:l.filter(y=>y.faction===c);e.innerHTML=`
      <div class="screen-root codex-root">
        <header class="screen-header">
          <div class="codex-header-left">
            <h2>${i==="cards"?`卡牌圖鑑（已解鎖 ${u} / ${l.length} ｜ 已收錄 ${f} / ${l.length}）`:`遺物圖鑑（已收集 ${_} / ${a.length}）`}</h2>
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
          <div class="codex-grid">
            ${b.map(y=>{var I,D,k,$;if(!Le(y,n))return`
                    <div class="codex-card locked-card">
                      <div class="codex-silhouette">？</div>
                      <div class="codex-lock-cond">未解鎖<br/>條件：${Re[y.unlock_batch]||""}</div>
                    </div>
                  `;const H=o&&!!y.upgrade,K=H&&((I=y.upgrade)==null?void 0:I.cost)!==void 0?y.upgrade.cost:y.cost,L=H&&((D=y.upgrade)==null?void 0:D.atk)!==void 0?y.upgrade.atk:y.atk,g=H&&((k=y.upgrade)==null?void 0:k.hp)!==void 0?y.upgrade.hp:y.hp,E=m(y,H);return`
                  <div class="codex-card rarity-${y.rarity} type-${y.type} ${H?"codex-upgraded":""}" data-card-id="${y.id}" data-card-upgraded="${H?"1":"0"}" title="點擊或右鍵查看詳細說明">
                    ${Ye(y.rarity)}
                    <div class="card-top">
                      <span class="card-cost ${H&&(($=y.upgrade)==null?void 0:$.cost)!==void 0?"cost-discounted":""}">${K}水</span>
                      <span class="card-type-badge badge-${y.type}">${y.type==="unit"?"單位":y.type==="building"?"建築":"法術"}</span>
                      <span class="card-rarity rarity-tag-${y.rarity}">${Gn[y.rarity]}</span>
                    </div>
                    ${de(y)}
                    <div class="card-name">${y.name}${H?"＋":""}${d.has(y.id)?" ★":""}</div>
                    <div class="card-text">${E}</div>
                    <div class="card-stats stats-${y.type}">
                      ${y.type==="unit"?`攻 ${L} ／ 血 ${g}`:y.type==="building"?`⛩ 耐久 ${g}`:"✦ 即時法術"}
                    </div>
                  </div>
                `}).join("")}
          </div>
        `:`
          <div class="relic-codex-grid">
            ${a.map(y=>h.has(y.id)?`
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
    `,e.querySelector("#tab-codex-cards").addEventListener("click",()=>{i="cards",p()}),e.querySelector("#tab-codex-relics").addEventListener("click",()=>{i="relics",p()}),(w=e.querySelector("#btn-toggle-codex-upgraded"))==null||w.addEventListener("click",()=>{o=!o,p()}),e.querySelectorAll("[data-codex-faction]").forEach(y=>{y.addEventListener("click",()=>{c=y.dataset.codexFaction,p()})}),e.querySelector("#btn-codex-back").addEventListener("click",r)}p()}function Pn(e,t,a,{cardCatalog:n,unlockProgress:r,onDone:s,onStartBattle:i,onHeroDied:o}){let c=null,l=!1;function u(){var d;e.innerHTML=`
      <div class="screen-root placeholder-root">
        ${Ne()}
        <div class="reward-scroll event-scroll">
          <div class="rest-header-badge">臨汴奇遇</div>
          <h2>${a.title}</h2>
          <div class="scene-banner">${je(a.id,a.title)}</div>
          <p class="event-desc">${a.description}</p>
          <div class="event-status">目前生命：<strong>${t.heroHp}/${t.heroMaxHp}</strong> ｜ 水票：<strong>${t.tickets}</strong></div>

          ${c===null?`
            <div class="event-options">
              ${a.options.map(f=>{const h=f.costTickets>0&&t.tickets<f.costTickets;return`
                    <button class="btn event-opt-btn" data-opt-id="${f.id}" ${h?"disabled":""}>
                      ${f.label}${h?"（水票不足）":""}
                    </button>
                  `}).join("")}
            </div>
          `:`
            <div class="event-result">${c}</div>
            <button class="btn primary" id="btn-event-continue">${l?"前往結算":"繼續前進"}</button>
          `}
        </div>
      </div>
    `,e.querySelectorAll("[data-opt-id]").forEach(f=>{f.addEventListener("click",()=>{O.playPaper();const h=vn(t,a.id,f.dataset.optId,{cardCatalog:n,unlockProgress:r});if(h.startBattle){i(h.startBattle);return}c=h.message,l=h.heroDied,u()})}),(d=e.querySelector("#btn-event-continue"))==null||d.addEventListener("click",()=>{l?o():s()})}u()}let lt=null,Wt=!1;function Vn(){return lt}function jn(){Wt||typeof fetch!="function"||(Wt=!0,fetch("./version.json",{cache:"no-store"}).then(e=>e.ok?e.json():null).then(e=>{e!=null&&e.version&&(lt=String(e.version),typeof document<"u"&&document.querySelectorAll("[data-version-slot]").forEach(t=>{t.textContent=lt,t.style.display=""}))}).catch(()=>{}))}function Fn(e,{savedSnapshot:t,profilesData:a,unlockProgress:n,relicCatalog:r=[],muted:s,onToggleMute:i,onSwitchProfile:o,onCreateProfile:c,onExportCode:l,onImportCode:u,onResumeRun:d,onAbandonSavedRun:f,onStartRun:h,onStartEndless:_,onOpenCodex:m,onOpenRelicCodex:p,onTestUnlock:b}){var W,v;jn();const w=Vn(),y=((W=a==null?void 0:a.profiles)==null?void 0:W.find(T=>T.id===a.activeId))||{label:"旅人一號"},R=((n==null?void 0:n.collectedCards)||[]).length,H=(n==null?void 0:n.collectedRelics)||[],K=new Set(H),L=ta(),g=(n==null?void 0:n.stats)||{bestLayer:0,endlessBestLayer:0};let E=null,I="purifier",D="",k="",$="",C=new Set((v=L==null?void 0:L.relics)!=null&&v.length?L.relics:H);const B="https://ggs7719.github.io/fenshuibian/",N="我正在玩水墨水利策略卡牌遊戲《分水汴》！快來一起引水抗旱、調度三渠！",V=encodeURIComponent(B),S=encodeURIComponent(N),A=encodeURIComponent(`${N}
${B}`);function q(){var P,Q,ee,ye,Te,te,_t,vt,wt,kt,$t,Lt,xt,Et,Tt,It,At,St,Mt,Ct,Rt,Dt,Nt;e.innerHTML=`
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
        ${Ne()}
        <div class="home-top-utils">
          <div class="home-left-utils">
            <span class="home-version" data-version-slot="1" style="${w?"":"display:none;"}">${w||""}</span>
            <span class="profile-chip">旅人：<strong>${y.label}</strong>（最高第 ${g.bestLayer} 層・已收錄 ${R}/30 卡・${H.length}/${r.length||12} 遺物）</span>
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
          <div class="faction-card ${I==="purifier"?"active":""}" data-select-faction="purifier" role="button" tabindex="0">
            <img class="faction-portrait" src="./assets/hero_shenqing.webp" alt="淨水師・沈清" />
            <h3>淨水師・沈清</h3>
            <p>維持水位、淨化污染、中後期發力。起始生命 20。</p>
            ${I==="purifier"?'<span class="tag-ready">已選擇</span>':'<span class="tag-collected-hint">點擊切換</span>'}
          </div>

          <div class="faction-card locked faction-merchant">
            <div class="faction-emblem locked-silhouette merchant-emblem">商</div>
            <h3>商會</h3>
            <p>囤水致富、返利交易</p>
            <span class="tag-locked">正式版開放</span>
          </div>

          <div class="faction-card faction-pirate ${I==="pirate"?"active pirate-active":""}" data-select-faction="pirate" role="button" tabindex="0">
            <div class="faction-emblem pirate-emblem pirate-playable-emblem">
              <svg viewBox="0 0 36 36" width="36" height="36" aria-hidden="true"><path d="M8 30 V6 M8 7 L28 11 L22 16 L28 21 L8 22" fill="rgba(255,235,220,0.22)" stroke="#fff5eb" stroke-width="2.2" stroke-linejoin="round"/></svg>
            </div>
            <h3>海盜・江小魚</h3>
            <p>截流搶水、速攻突襲、雙刀斬擊。起始生命 22。</p>
            ${I==="pirate"?'<span class="tag-ready">已選擇</span>':'<span class="tag-collected-hint">可遊玩（點擊選擇）</span>'}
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

        ${E==="settings"?`
          <div class="overlay">
            <div class="modal modal-wide profile-modal">
              <h3>遊戲設定與旅人管理</h3>
              <div class="settings-grid">
                <button class="btn" id="btn-home-mute">${s?"音效：關（點此開啟）":"音效：開（點此靜音）"}</button>
                <button class="btn" id="btn-home-fullscreen">${He()?"退出全螢幕":"切換全螢幕"}</button>
                <button class="btn" id="btn-open-profiles">切換／新增旅人（${y.label}）</button>
                <button class="btn" id="btn-open-backup">匿名進度碼備份／還原</button>
                <button class="btn" id="btn-test-unlock">預覽解鎖翻卡特效</button>
              </div>
              <label class="seed-label">
                自訂種子碼（留空隨機）：
                <input type="text" id="seed-input" value="${$}" placeholder="例如 20261217" />
              </label>
              <button class="btn primary" id="btn-close-home-modal">完成設定</button>
            </div>
          </div>
        `:E==="profiles"?`
          <div class="overlay">
            <div class="modal modal-wide profile-modal">
              <h3>切換或新增旅人檔案（純本機儲存・免個資）</h3>
              <div class="profile-list">
                ${((a==null?void 0:a.profiles)||[]).map(U=>`
                  <button class="btn ${U.id===a.activeId?"primary":""}" data-switch-pid="${U.id}">
                    ${U.label}${U.id===a.activeId?"（使用中）":""}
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
        `:E==="backup"?`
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
              ${D?`<div class="event-result">${D}</div>`:""}
              <button class="btn" id="btn-close-home-modal">關閉</button>
            </div>
          </div>
        `:E==="share"?`
          <div class="overlay">
            <div class="modal modal-wide share-modal">
              <h3>分享《分水汴》給好友</h3>
              <p class="muted">${N}</p>
              <div class="share-platform-grid">
                <a
                  class="btn share-btn share-line"
                  id="btn-share-line"
                  href="https://social-plugins.line.me/lineit/share?url=${V}&text=${S}"
                  target="_blank"
                  rel="noopener noreferrer"
                >LINE 分享</a>
                <a
                  class="btn share-btn share-fb"
                  id="btn-share-fb"
                  href="https://www.facebook.com/sharer/sharer.php?u=${V}&quote=${S}"
                  target="_blank"
                  rel="noopener noreferrer"
                >Facebook 分享</a>
                <button class="btn share-btn share-ig" id="btn-share-ig">Instagram 分享</button>
                <a
                  class="btn share-btn share-threads"
                  id="btn-share-threads"
                  href="https://www.threads.net/intent/post?text=${A}"
                  target="_blank"
                  rel="noopener noreferrer"
                >Threads 分享</a>
              </div>
              <div class="share-copy-row">
                <input type="text" id="share-url-input" value="${B}" readonly />
                <button class="btn primary" id="btn-copy-share-link">複製連結</button>
                ${typeof navigator<"u"&&typeof navigator.share=="function"?'<button class="btn" id="btn-native-share">系統分享</button>':""}
              </div>
              ${k?`<div class="event-result">${k}</div>`:""}
              <button class="btn" id="btn-close-home-modal">關閉</button>
            </div>
          </div>
        `:E==="endless"?`
          <div class="overlay">
            <div class="modal modal-wide endless-prep-modal">
              <h3>🌊 無盡模式出征整備</h3>
              <p class="muted">
                無盡模式進度與牌組會永久保留，每次啟程皆延續上次遊玩的層數（目前紀錄：<strong>第 ${g.endlessBestLayer||0} 層</strong>）。<br/>
                ${L?`<strong>上次進度：第 ${L.totalLayer||0} 層（第 ${L.endlessCycle||1} 輪）｜牌組 ${(L.deck||[]).length+(L.reserve||[]).length} 張</strong>`:`已收錄卡牌（<strong>${R} 張</strong>）可於開局抽入及戰鬥／商店取得！`}
              </p>
              <div class="endless-relic-section">
                <div class="endless-relic-header">
                  <strong>選擇攜帶的已收集遺物（已選 ${C.size} / ${H.length} 件）：</strong>
                  <div class="endless-relic-quick">
                    <button class="btn btn-sm" id="btn-endless-all-relics" ${H.length===0?"disabled":""}>全選</button>
                    <button class="btn btn-sm" id="btn-endless-clear-relics" ${H.length===0?"disabled":""}>全不選</button>
                  </div>
                </div>
                ${H.length===0?'<div class="muted" style="padding:12px;">尚未收集任何遺物（可先在標準模式擊敗菁英、商店或「乾井」事件取得遺物），仍可直接挑戰無盡模式！</div>':`
                  <div class="endless-relic-grid">
                    ${r.filter(U=>K.has(U.id)).map(U=>`
                      <button type="button" class="endless-relic-chip ${C.has(U.id)?"selected":""}" data-endless-relic="${U.id}">
                        <strong>${Ee(U.id)} ${U.name}</strong>
                        <span>${U.text}</span>
                      </button>
                    `).join("")}
                  </div>
                `}
              </div>
              <div class="endless-prep-actions">
                <button class="btn" id="btn-close-home-modal">取消</button>
                ${L?'<button class="btn danger" id="btn-reset-endless">重新由第 1 層開始</button>':""}
                <button class="btn primary" id="btn-confirm-endless">${L?`延續無盡（第 ${L.totalLayer||0} 層）`:"啟程無盡水都"}</button>
              </div>
            </div>
          </div>
        `:""}
      </div>
    `,(P=e.querySelector("#btn-open-settings"))==null||P.addEventListener("click",()=>{E="settings",q()}),(Q=e.querySelector("#seed-input"))==null||Q.addEventListener("input",U=>{$=U.target.value}),(ee=e.querySelector("#btn-home-mute"))==null||ee.addEventListener("click",i),(ye=e.querySelector("#btn-home-fullscreen"))==null||ye.addEventListener("click",async()=>{await ca(),q()}),(Te=e.querySelector("#btn-open-profiles"))==null||Te.addEventListener("click",()=>{E="profiles",q()}),(te=e.querySelector("#btn-open-backup"))==null||te.addEventListener("click",()=>{E="backup",D="",q()}),(_t=e.querySelector("#btn-share-game"))==null||_t.addEventListener("click",()=>{E="share",k="",q()});const T=async(U,Y)=>{var ie;try{(ie=navigator.clipboard)!=null&&ie.writeText&&await navigator.clipboard.writeText(U),k=Y}catch{k="請手動複製上方連結進行分享。"}q()};(vt=e.querySelector("#btn-share-ig"))==null||vt.addEventListener("click",async()=>{await T(`${N}
${B}`,"已複製分享文案與連結！開啟 Instagram 後可於貼文或限時動態貼上。"),window.open("https://www.instagram.com/","_blank","noopener,noreferrer")}),(wt=e.querySelector("#btn-copy-share-link"))==null||wt.addEventListener("click",()=>{T(`${N}
${B}`,"已複製遊戲分享文案與連結！")}),(kt=e.querySelector("#btn-native-share"))==null||kt.addEventListener("click",async()=>{try{await navigator.share({title:"分水汴",text:N,url:B})}catch{}}),($t=e.querySelector("#btn-close-home-modal"))==null||$t.addEventListener("click",()=>{E=null,q()}),e.querySelectorAll("[data-switch-pid]").forEach(U=>{U.addEventListener("click",()=>{E=null,o(U.dataset.switchPid)})}),(Lt=e.querySelector("#btn-create-profile"))==null||Lt.addEventListener("click",()=>{var Y;const U=((Y=e.querySelector("#new-profile-name"))==null?void 0:Y.value)||"";E=null,c(U)}),(xt=e.querySelector("#btn-copy-progress-code"))==null||xt.addEventListener("click",async()=>{var Y,ie;const U=((Y=e.querySelector("#progress-code-box"))==null?void 0:Y.value)||"";try{(ie=navigator.clipboard)!=null&&ie.writeText&&await navigator.clipboard.writeText(U),D=`已複製進度碼：${U}`}catch{D=`請手動複製：${U}`}q()}),(Et=e.querySelector("#btn-import-code"))==null||Et.addEventListener("click",()=>{var Y;const U=((Y=e.querySelector("#import-code-input"))==null?void 0:Y.value)||"";try{u(U),E=null}catch(ie){D=`匯入失敗：${ie.message}`,q()}}),(Tt=e.querySelector("#btn-resume-run"))==null||Tt.addEventListener("click",()=>{window.matchMedia("(pointer: coarse)").matches&&Ue(),d()}),(It=e.querySelector("#btn-abandon-saved"))==null||It.addEventListener("click",f);function G(){var ie;const U=(((ie=e.querySelector("#seed-input"))==null?void 0:ie.value)??$).trim();let Y=Date.now()&2147483647;if(U){const Ht=Number(U);Y=Number.isFinite(Ht)?Ht|0:[...U].reduce((ga,_a)=>ga*31+_a.charCodeAt(0)|0,0)}return Y}e.querySelectorAll("[data-select-faction]").forEach(U=>{U.addEventListener("click",()=>{I=U.dataset.selectFaction,q()})}),e.querySelector("#btn-start-run").addEventListener("click",()=>{window.matchMedia("(pointer: coarse)").matches&&Ue(),h(G(),I)}),(At=e.querySelector("#btn-start-endless"))==null||At.addEventListener("click",()=>{E="endless",q()}),e.querySelectorAll("[data-endless-relic]").forEach(U=>{U.addEventListener("click",()=>{const Y=U.dataset.endlessRelic;C.has(Y)?C.delete(Y):C.add(Y),q()})}),(St=e.querySelector("#btn-endless-all-relics"))==null||St.addEventListener("click",()=>{C=new Set(H),q()}),(Mt=e.querySelector("#btn-endless-clear-relics"))==null||Mt.addEventListener("click",()=>{C.clear(),q()}),(Ct=e.querySelector("#btn-confirm-endless"))==null||Ct.addEventListener("click",()=>{window.matchMedia("(pointer: coarse)").matches&&Ue(),E=null,_(G(),[...C],{reset:!1,faction:I})}),(Rt=e.querySelector("#btn-reset-endless"))==null||Rt.addEventListener("click",()=>{window.matchMedia("(pointer: coarse)").matches&&Ue(),E=null,_(G(),[...C],{reset:!0,faction:I})}),e.querySelector("#btn-open-codex").addEventListener("click",m),(Dt=e.querySelector("#btn-open-relic-codex"))==null||Dt.addEventListener("click",p),(Nt=e.querySelector("#btn-test-unlock"))==null||Nt.addEventListener("click",b)}q()}function ve(e){const t={battle:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M5 23 L21 7 M17 5 L23 5 L23 11 M7 5 L23 21 M5 11 L5 5 L11 5" stroke="#2c2721" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',elite:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M7 10 Q14 4 21 10 L23 20 Q14 25 5 20 Z" fill="rgba(168,50,45,0.18)" stroke="#8e1e1a" stroke-width="2.2"/><path d="M9 6 L6 3 M19 6 L22 3 M10 14 L12 15 M18 14 L16 15 M11 19 Q14 17 17 19" stroke="#8e1e1a" stroke-width="2" stroke-linecap="round"/></svg>',event:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><rect x="7" y="5" width="14" height="18" rx="2" fill="#f7eedc" stroke="#5a452c" stroke-width="2"/><path d="M5 7 H23 M5 21 H23 M10 11 H18 M10 15 H16" stroke="#5a452c" stroke-width="1.8" stroke-linecap="round"/></svg>',shop:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3 V6 M9 9 Q14 6 19 9 L20 18 Q14 21 8 18 Z M14 21 V25" fill="rgba(217,155,38,0.28)" stroke="#a36b09" stroke-width="2" stroke-linecap="round"/><path d="M14 9 V18" stroke="#a36b09" stroke-width="1.5"/></svg>',rest:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 4 Q21 13 21 17 A7 7 0 0 1 7 17 Q7 13 14 4 Z" fill="rgba(43,110,125,0.28)" stroke="#1b4d58" stroke-width="2"/><path d="M6 24 Q14 21 22 24" stroke="#2b6e7d" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',boss:'<svg class="map-ink-svg" viewBox="0 0 28 28" aria-hidden="true"><path d="M5 10 L9 5 L14 9 L19 5 L23 10 L21 21 Q14 25 7 21 Z" fill="rgba(168,50,45,0.28)" stroke="#801b17" stroke-width="2.2" stroke-linejoin="round"/><path d="M10 14 L14 18 L18 14" stroke="#801b17" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'};return t[e]||t.battle}const be={battle:{label:"戰鬥",icon:ve("battle")},elite:{label:"菁英",icon:ve("elite")},event:{label:"事件",icon:ve("event")},shop:{label:"商店",icon:ve("shop")},rest:{label:"修渠",icon:ve("rest")},boss:{label:"羅三刀",icon:ve("boss")}};function Wn(e,t,a,n,r,s){const i=new Map(a.map(k=>[k.id,k])),o=t.currentNodeId&&t.map.flat().find(k=>k.id===t.currentNodeId),c=new Set;t.currentLayer===0?t.map[0].forEach(k=>c.add(k.id)):o&&o.next.forEach(k=>c.add(k));const l=e.classList.contains("stage-mobile-landscape"),d=(parseInt(e.style.width,10)||1280)-100,f=500,h=l?116:90,_=l?84:66,m=l?132:104,p=l?96:78,b=(l?78:70)+h/2,w=m/2+16,y=(d-b-w)/9,R=58,H=(f-R-6)/3,K=[0,1,2].map(k=>Math.round(R+H*(k+.5))),L=(k,$)=>({x:Math.round(b+k*y),y:K[$]}),g=["北渠","中渠","南渠"],E={};t.map.flat().forEach(k=>{c.has(k.id)&&(E[k.col]=k.id)});const I=[],D=[];for(let k=0;k<9;k++)for(const $ of t.map[k]){const C=L(k,$.col);for(const B of $.next){const N=t.map[k+1].find(v=>v.id===B);if(!N)continue;const V=L(k+1,N.col),S=$.visited&&N.visited,A=$.visited&&c.has(N.id),q=(C.x+V.x)/2,W=`M${C.x},${C.y} C${q},${C.y} ${q},${V.y} ${V.x},${V.y}`;A&&!S&&D.push(`<path d="${W}" class="map-edge-hit" data-edge-target="${N.id}" fill="none" />`),S?I.push(`<path d="${W}" class="map-edge-lit" fill="none" />`):A?I.push(`<path d="${W}" class="map-edge-next" fill="none" />`):I.push(`<path d="${W}" class="map-edge-idle" fill="none" />`)}}e.innerHTML=`
    <div class="screen-root map-root">
      ${Ne()}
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
        遺物：${t.relics.length===0?'<span class="muted">尚未獲得遺物</span>':t.relics.map(k=>{var $,C;return`<span class="relic-pill" title="${(($=i.get(k))==null?void 0:$.text)||""}">${Ee(k)} ${((C=i.get(k))==null?void 0:C.name)||k}</span>`}).join("")}
      </div>

      <div class="map-board ${l?"map-board-mobile":""}" style="width:${d}px;height:${f}px;--node-w:${h}px;--node-h:${_}px;--boss-w:${m}px;--boss-h:${p}px;">
        <div class="map-scroll-title">臨汴三渠輿圖</div>
        ${K.map((k,$)=>`
          <div class="map-row-band" style="top:${Math.round(k-H/2)}px;height:${Math.round(H)}px;"></div>
          <button class="map-canal-label" style="top:${k-22}px;" data-canal-col="${$}" ${E[$]?"":"disabled"} title="${E[$]?"點擊前往"+g[$]+"可達節點":g[$]}">${g[$]}</button>`).join("")}
        <svg class="map-lines" width="${d}" height="${f}">
          <!-- Decorative winding ink waterways -->
          ${K.map(k=>`<path d="M${b-40},${k} Q${Math.round(d*.27)},${k-28} ${Math.round(d*.5)},${k+4} T${d-30},${k}" class="bg-river-path" fill="none"/>`).join("")}
          ${I.join("")}
          ${D.join("")}
        </svg>
        ${t.map.map((k,$)=>k.map(C=>{const B=L($,C.col),N=c.has(C.id),V=be[C.type]||{label:C.type,icon:"●"},S=C.type==="boss";return`
                  <button
                    class="map-node type-${C.type} ${C.visited?"visited":""} ${N?"reachable":""}"
                    style="left:${B.x-(S?m:h)/2}px;top:${B.y-(S?p:_)/2}px;"
                    data-node-id="${C.id}"
                    ${N?"":"disabled"}
                  >
                    <div class="node-icon">${V.icon}</div>
                    <div class="node-text">
                      <span class="node-layer">L${t.mode==="endless"?((t.endlessCycle||1)-1)*10+C.layer:C.layer}</span>
                      <span class="node-label">${V.label}</span>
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
  `,e.querySelectorAll("[data-node-id]").forEach(k=>{k.addEventListener("click",()=>{n(k.dataset.nodeId)})}),e.querySelectorAll("[data-edge-target]").forEach(k=>{k.addEventListener("click",()=>n(k.dataset.edgeTarget))}),e.querySelectorAll("[data-canal-col]").forEach(k=>{k.addEventListener("click",()=>{const $=E[k.dataset.canalCol];$&&n($)})}),e.querySelector("#btn-map-edit-deck").addEventListener("click",r),e.querySelector("#btn-abandon-run").addEventListener("click",s)}function Zn(e,t,a,n){let r="choose",s="";const i=Math.round(t.heroMaxHp*.3),o=t.relics.includes("levee_map"),c=i+(o?3:0);function l(){var u,d,f,h;e.innerHTML=`
      <div class="screen-root placeholder-root">
        ${Ne()}
        <div class="reward-scroll rest-scroll">
          <div class="rest-header-badge">渠畔營地</div>
          <h2>修渠整頓</h2>
          <div class="scene-banner">${je("rest_canal","修渠")}</div>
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
              ${t.deck.map((_,m)=>{const p=a.find(b=>b.id===_.id);return`
                    <button
                      class="btn deck-pick-btn ${_.upgraded?"upgraded-done":""}"
                      data-upgrade-idx="${m}"
                      ${_.upgraded?"disabled":""}
                    >
                      ${(p==null?void 0:p.name)||_.id}${_.upgraded?"＋ (已升級)":""}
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
    `,(u=e.querySelector("#btn-rest-heal"))==null||u.addEventListener("click",()=>{O.playCleanse(),s=`修渠完成，回復了 ${sn(t)} 點生命。`,r="done",l()}),(d=e.querySelector("#btn-rest-upgrade"))==null||d.addEventListener("click",()=>{O.playPaper(),r="upgrade",l()}),e.querySelectorAll("[data-upgrade-idx]").forEach(_=>{_.addEventListener("click",()=>{O.playWater();const m=Number(_.dataset.upgradeIdx);ln(t,m);const p=a.find(b=>b.id===t.deck[m].id);s=`已升級「${(p==null?void 0:p.name)||t.deck[m].id}＋」！`,r="done",l()})}),(f=e.querySelector("#btn-upgrade-back"))==null||f.addEventListener("click",()=>{r="choose",l()}),(h=e.querySelector("#btn-rest-done"))==null||h.addEventListener("click",n)}l()}function ua(e,t,a,n){Array.isArray(t.reserve)||(t.reserve=[]);const r=new Map(a.map(c=>[c.id,c]));let s=`點擊出戰牌組的卡牌可移至備用牌庫（出戰至少需 ${Se} 張）；點擊備用牌庫的卡牌可加入出戰。`;const i=document.createElement("div");i.className="overlay";function o(){const c=t.deck.length>Se;i.innerHTML=`
      <div class="modal modal-wide deck-editor-modal">
        <div class="de-header">
          <h3>編輯牌組</h3>
          <span class="de-msg">${s}</span>
        </div>

        <div class="de-section">
          <h4>出戰牌組（${t.deck.length} 張，至少 ${Se} 張）</h4>
          <div class="de-grid">
            ${t.deck.map((l,u)=>{const d=r.get(l.id);return`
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
            ${t.reserve.length===0?'<div class="muted">目前沒有備用卡牌</div>':t.reserve.map((l,u)=>{const d=r.get(l.id);return`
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
    `,i.querySelectorAll("[data-to-reserve]").forEach(l=>{l.addEventListener("click",()=>{try{on(t,Number(l.dataset.toReserve)),s="已移至備用牌庫。"}catch(u){s=u.message}o()})}),i.querySelectorAll("[data-to-deck]").forEach(l=>{l.addEventListener("click",()=>{try{cn(t,Number(l.dataset.toDeck)),s="已加入出戰牌組。"}catch(u){s=u.message}o()})}),i.querySelector("#btn-de-done").addEventListener("click",()=>{i.remove(),n&&n()})}o(),e.appendChild(i)}function Qn(e,t,a,{runState:n,cardCatalog:r,recovery:s,onEditDeckSaved:i,onComplete:o}){let c=null,l=!1,u=!1,d=null,f=!a||t.relicChoices.length===0,h=0;function _(){var w,y,R,H,K;const m=s?`戰後休整：${s.healed>0?`回復 +${s.healed} 生命`:"生命已滿"}`:"",p=c?t.cardChoices.find(L=>L.id===c):null,b=d?t.relicChoices.find(L=>L.id===d):null;e.innerHTML=`
      <div class="screen-root reward-root">
        <div class="reward-scroll">
          <h2>${a?"菁英戰勝利獎勵":"戰鬥勝利獎勵"}</h2>
          <div class="reward-tickets">
            獲得水票：<strong>+${t.tickets+h}</strong>
            ${m?`<div class="reward-recovery">${m}</div>`:""}
          </div>

          <div class="reward-section">
            <h3>${u?l?"已確認：跳過選卡（+5 水票）":`已加入牌組：「${(p==null?void 0:p.name)||""}」`:"點選一張卡牌預選，再按確認加入牌組"}</h3>
            <div class="reward-cards">
              ${t.cardChoices.map(L=>`
                <button class="card rarity-${L.rarity} type-${L.type} ${c===L.id?"selected":""}" data-pick-card="${L.id}" data-card-id="${L.id}" title="右鍵查看詳細說明" ${u?"disabled":""}>
                  ${Ye(L.rarity)}
                  <div class="card-top">
                    <span class="card-cost">${L.cost}水</span>
                    <span class="card-type-badge badge-${L.type}">${L.type==="unit"?"單位":L.type==="building"?"建築":"法術"}</span>
                  </div>
                  ${de(L)}
                  <div class="card-name">${L.name}</div>
                  <div class="card-text">${L.text}</div>
                  <div class="card-stats stats-${L.type}">
                    ${L.type==="unit"?`攻 ${L.atk} ／ 血 ${L.hp}`:L.type==="building"?`⛩ 耐久 ${L.hp}`:"✦ 即時法術"}
                  </div>
                </button>
              `).join("")}
            </div>

            ${u?"":`
              <div class="reward-confirm-row">
                <button class="btn ${l?"selected":""}" id="btn-skip-card">跳過選卡（+5 水票）</button>
                <button class="btn primary" id="btn-confirm-card" ${c||l?"":"disabled"}>
                  ${l?"確認跳過選卡":p?`確認加入「${p.name}」`:"請先點選卡牌或跳過"}
                </button>
              </div>
            `}
          </div>

          ${a&&t.relicChoices.length>0?`
            <div class="reward-section">
              <h3>${f?`已獲得遺物：「${(b==null?void 0:b.name)||""}」`:"點選一件遺物預選，再按確認領取"}</h3>
              <div class="reward-relics">
                ${t.relicChoices.map(L=>`
                  <button class="relic-choice ${d===L.id?"selected":""}" data-pick-relic="${L.id}" ${f?"disabled":""}>
                    <div class="relic-choice-icon">${Ee(L.id)}</div>
                    <strong>${L.name}</strong>
                    <p>${L.text}</p>
                  </button>
                `).join("")}
              </div>
              ${f?"":`
                <button class="btn primary" id="btn-confirm-relic" ${d?"":"disabled"}>
                  ${b?`確認領取「${b.name}」`:"請先點選遺物"}
                </button>
              `}
            </div>
          `:""}

          <div class="reward-footer-btns">
            <button class="btn" id="btn-reward-edit-deck">編輯牌組 (${n.deck.length}張)</button>
            ${u&&f?'<button class="btn primary" id="btn-reward-done">繼續前進</button>':""}
          </div>
        </div>
      </div>
    `,e.querySelectorAll("[data-pick-card]").forEach(L=>{L.addEventListener("click",()=>{u||(c=L.dataset.pickCard,l=!1,_())})}),(w=e.querySelector("#btn-skip-card"))==null||w.addEventListener("click",()=>{u||(c=null,l=!0,_())}),(y=e.querySelector("#btn-confirm-card"))==null||y.addEventListener("click",()=>{if(!(u||!c&&!l)){if(u=!0,l?h=5:c&&n.deck.push({id:c,upgraded:!1}),i&&i(),u&&f){o({ticketsGained:t.tickets+h});return}_()}}),e.querySelectorAll("[data-pick-relic]").forEach(L=>{L.addEventListener("click",()=>{f||(d=L.dataset.pickRelic,_())})}),(R=e.querySelector("#btn-confirm-relic"))==null||R.addEventListener("click",()=>{if(!(f||!d)){if(f=!0,n.relics.push(d),i&&i(),u&&f){o({ticketsGained:t.tickets+h});return}_()}}),(H=e.querySelector("#btn-reward-edit-deck"))==null||H.addEventListener("click",()=>{ua(e,n,r,()=>{i&&i(),_()})}),(K=e.querySelector("#btn-reward-done"))==null||K.addEventListener("click",()=>{o({ticketsGained:t.tickets+h})})}_()}function Kn(e,t,a,n,r){let s=!1,i=t.relics.includes("merchant_iou")?"持有「商會欠條」，全場價格八折！":"歡迎光臨臨汴水市，每間店庫存固定，售完不補。";function o(){var c,l,u;e.innerHTML=`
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
              ${a.cards.map((d,f)=>{const h=d.card,_=!d.sold&&t.tickets>=d.price;return`
                    <div class="shop-item">
                      <div class="card rarity-${h.rarity} type-${h.type} ${d.sold?"sold-card":""}" data-card-id="${h.id}" title="右鍵查看詳細說明">
                        ${Ye(h.rarity)}
                        <div class="card-top">
                          <span class="card-cost">${h.cost}水</span>
                          <span class="card-type-badge badge-${h.type}">${h.type==="unit"?"單位":h.type==="building"?"建築":"法術"}</span>
                        </div>
                        ${de(h)}
                        <div class="card-name">${h.name}</div>
                        <div class="card-text">${h.text}</div>
                        <div class="card-stats stats-${h.type}">
                          ${h.type==="unit"?`攻 ${h.atk} ／ 血 ${h.hp}`:h.type==="building"?`⛩ 耐久 ${h.hp}`:"✦ 即時法術"}
                        </div>
                      </div>
                      <button class="btn ${_?"primary":""}" data-buy-card="${f}" ${_?"":"disabled"}>
                        ${d.sold?"已售完":`購買 (${d.price} 水票)`}
                      </button>
                    </div>
                  `}).join("")}
            </div>
          </section>

          <section class="shop-section">
            <h3>遺物與服務</h3>
            <div class="shop-services-row">
              ${a.relicItem?`
                <div class="shop-service-box">
                  <h4>${Ee(a.relicItem.relic.id)} ${a.relicItem.relic.name}</h4>
                  <p>${a.relicItem.relic.text}</p>
                  <button
                    class="btn ${!a.relicItem.sold&&t.tickets>=a.relicItem.price?"primary":""}"
                    id="btn-buy-relic"
                    ${a.relicItem.sold||t.tickets<a.relicItem.price?"disabled":""}
                  >
                    ${a.relicItem.sold?"已售完":`購買 (${a.relicItem.price} 水票)`}
                  </button>
                </div>
              `:'<div class="shop-service-box"><p>已無可售遺物</p></div>'}

              <div class="shop-service-box">
                <h4>移除卡牌</h4>
                <p>從牌組永久移除 1 張牌（每店限一次）</p>
                <button
                  class="btn ${!a.removeUsed&&t.deck.length>1&&t.tickets>=a.removePrice?"primary":""}"
                  id="btn-open-remove"
                  ${a.removeUsed||t.deck.length<=1||t.tickets<a.removePrice?"disabled":""}
                >
                  ${a.removeUsed?"已使用":`刪卡 (${a.removePrice} 水票)`}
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
                ${t.deck.map((d,f)=>{const h=n.find(_=>_.id===d.id);return`
                      <button class="btn deck-pick-btn" data-remove-idx="${f}">
                        ${(h==null?void 0:h.name)||d.id}${d.upgraded?"＋":""} (${(h==null?void 0:h.cost)??"?"}水)
                      </button>
                    `}).join("")}
              </div>
              <button class="btn" id="btn-cancel-remove">取消</button>
            </div>
          </div>
        `:""}
      </div>
    `,e.querySelector("#btn-shop-leave").addEventListener("click",r),e.querySelectorAll("[data-buy-card]").forEach(d=>{d.addEventListener("click",()=>{try{const f=Number(d.dataset.buyCard),h=a.cards[f].card.name;yn(t,a,f),i=`購得「${h}」！`}catch(f){i=f.message}o()})}),(c=e.querySelector("#btn-buy-relic"))==null||c.addEventListener("click",()=>{try{const d=a.relicItem.relic.name;bn(t,a),i=`購得遺物「${d}」！`}catch(d){i=d.message}o()}),(l=e.querySelector("#btn-open-remove"))==null||l.addEventListener("click",()=>{s=!0,o()}),e.querySelectorAll("[data-remove-idx]").forEach(d=>{d.addEventListener("click",()=>{try{gn(t,a,Number(d.dataset.removeIdx)),s=!1,i="已從牌組移除該卡牌。"}catch(f){i=f.message}o()})}),(u=e.querySelector("#btn-cancel-remove"))==null||u.addEventListener("click",()=>{s=!1,o()})}o()}function Yn(e,{result:t,runState:a,cardCatalog:n,relicCatalog:r,onBackHome:s}){const i=Math.max(1,Math.floor((Date.now()-(a.startedAt||Date.now()))/1e3)),o=String(Math.floor(i/60)).padStart(2,"0"),c=String(i%60).padStart(2,"0"),l=new Map(n.map(h=>[h.id,h])),u=new Map(r.map(h=>[h.id,h])),d=a.mode==="endless",f=d&&a.totalLayer||a.currentLayer;e.innerHTML=`
    <div class="screen-root summary-root">
      <div class="summary-panel">
        <div class="summary-badge ${t}">${d?`無盡模式・止步第 ${f} 層`:t==="victory"?"通關勝利！":"本輪戰敗"}</div>
        <div class="summary-meta">
          <span>到達層數：<strong>${d?`第 ${f} 層（第 ${a.endlessCycle||1} 輪）`:`${a.currentLayer} / 10`}</strong></span>
          <span>本輪用時：<strong>${o}:${c}</strong></span>
          <span>剩餘水票：<strong>${a.tickets}</strong></span>
          <span>種子碼：<strong>${a.seed}</strong></span>
        </div>

        <div class="summary-section">
          <h3>持有遺物（${a.relics.length} 件）</h3>
          <div class="summary-relics">
            ${a.relics.length===0?'<span class="muted">無</span>':a.relics.map(h=>{const _=u.get(h);return`<span class="relic-pill" title="${(_==null?void 0:_.text)||""}">${Ee(h)} ${(_==null?void 0:_.name)||h}</span>`}).join("")}
          </div>
        </div>

        <div class="summary-section">
          <h3>最終牌組（${a.deck.length} 張）</h3>
          <div class="summary-deck-grid">
            ${a.deck.map(h=>{const _=l.get(h.id);return`<div class="summary-card-chip">${(_==null?void 0:_.name)||h.id}${h.upgraded?"＋":""} (${(_==null?void 0:_.cost)??"?"}水)</div>`}).join("")}
          </div>
        </div>

        <button class="btn primary" id="btn-summary-home">返回主畫面</button>
      </div>
    </div>
  `,e.querySelector("#btn-summary-home").addEventListener("click",s)}const zn=[{key:"順流",desc:"所在水道水位 ≥ 2（暢流／洪流）且未受污染時，觸發或持續獲得此效果。"},{key:"逆流",desc:"所在水道水位 ＝ 0（乾涸）時，觸發或持續獲得此效果。"},{key:"戰吼",desc:"將此單位／建築召喚進戰場時，立即觸發一次該效果。"},{key:"淨化",desc:"解除指定水道的「污染」狀態，恢復正常水位效果並停止扣血。"},{key:"蓄水",desc:"此單位死亡時，立即為我方返還指定數量的水量（可於本回合繼續使用）。"},{key:"沖刷",desc:"當此單位被移動到相鄰水道時，觸發額外效果。"},{key:"遠程",desc:"攻擊不受水道限制，可攻擊任意水道的敵方前排（空渠則打敵方水閘）。"},{key:"保留",desc:"回合結束時不會被自動棄掉，會留在手中直到下回合。"},{key:"速攻",desc:"召喚進場的當回合即可立即攻擊，無須等到下回合。"},{key:"建築卡",desc:"佔據我方 1 個站位格，不能主動攻擊但可被敵人攻擊，並適用該水道的水位效果。"},{key:"乾涸",desc:"水道水位為 0 時的狀態，無水流增益；Boss「決堤衝鋒」會依乾涸水道數造成傷害。"},{key:"洪流",desc:"水位達到上限 3 級，回合結束時對同水道敵方前排造成 2 點傷害（空渠改打水閘 1 點）。"},{key:"不衰減",desc:"此單位在場期間，所在水道於回合結束時不會自動水位 -1。"},{key:"污染",desc:"使該水道的水位效果全部失效，且回合結束時我方在該水道的單位各受 1 點傷害。"},{key:"截流",desc:"海盜專屬機制：主動降低水道水位以換取水量、抽牌、傷害或搶水令減費。"},{key:"隨機",desc:"效果目標或水道將由系統隨機選取。"}],ot={purifier:"淨水師",neutral:"中立（臨汴市井）",merchant:"商會",pirate:"海盜"},Jn={starter:"起始",common:"普通",rare:"稀有",epic:"史詩"},Xn={canal_apprentice:{short:"臨汴水學堂的年輕學徒，熟習三渠潮汐與引水步法。",full:"臨汴水學堂的年輕學徒，自幼隨師父巡視北中南三渠。只要渠水充盈暢流，他便能借水勢揮出更凌厲的招式，是淨水師最可靠的基礎戰力。"},purifier_acolyte:{short:"專司濾沙除濁的淨水侍從，能迅速驅散水道穢氣。",full:"身穿青布道袍的淨水侍從，隨身攜帶明礬與竹篩。每當水賊或商會向渠中傾倒濁泥，他總在第一時間踏入渠岸，重還一渠清冽。"},divert_chant:{short:"流傳百年的《分水歌訣》，念誦即可順勢開閘引水。",full:"臨汴初代治水師所留下的口訣：「上承天雨，下分三汴。」念誦歌訣並撥動水閘，不僅能迅速抬升指定水道水位，還能重整後續調度。"},clear_spring:{short:"取自汴山深井的清泉甘露，能撫平傷勢與乾渴。",full:"藏於山巖石縫的百年甘泉，水質澄澈甘甜。在漫長的護水征途中，一瓢清泉往往能讓瀕危的守渠人重新站起，繼續守住堤防。"},water_curtain:{short:"以急流織就的護身水幕，為同渠同伴擋下利刃。",full:"藉分水閘門激起的水霧與水牆，如柔韌的水晶簾幕護住整條水道的守軍，使敵人的刀箭難傷其根本。"},canal_child:{short:"熟知每條暗溝與小閘的臨汴孩童，總能率先引來活水。",full:"在臨汴河畔長大的機靈少年，赤足奔走於石堤之間。哪裡缺水，他便能從暗藏的支流撬開小木閘，替整條水道帶來生機。"},levee_mason:{short:"以糯米灰漿築堤的老石匠，守住水位不致流失。",full:"一生與青石、木樁為伴的築堤匠人。他所修補的石堤滴水不漏，只要他鎮守於水道之上，渠水便不會在夜裡悄然退去。"},reservoir_turtle:{short:"棲息於深潭的靈龜，甲殼能蓄存大量清泉。",full:"傳說中背負古城水脈的巨龜，性情沉穩耐打。即便倒下，其背甲中積蓄的清流也會化作甘泉回饋給治水師。"},curtain_guard:{short:"身披水紋藤甲的護閘衛士，在暢流中幾近不動如山。",full:"受過水幕術式鍛鍊的精銳衛兵。當渠水奔騰暢流時，水氣會自動凝結於他的盾牌之上，大幅減輕敵軍的斬擊。"},counterflow_angler:{short:"越是乾涸荒蕪的河床，這位孤僻釣叟的釣鉤越發致命。",full:"傳聞曾在枯水期獨守斷流十載的老漁翁。他不喜順境，反而專精在無水乾涸的渠道中伏擊敵軍，一竿揮出有如鐵鞭。"},flowing_swordsman:{short:"踏浪而行的劍客，借暢流之勢出劍如電、先發制人。",full:"臨汴江湖中最負盛名的游俠，常沿著水勢最急的河面踏波疾行。只要水道達到暢流，他一落地便能立即揮劍突襲。"},purifying_rain:{short:"天降靈雨洗刷三渠濁氣，令全城水道煥然一新。",full:"淨水師高階祈雨秘術。細密而帶著微光的青雨灑落北中南三渠，瞬間沖刷一切淤泥與污染，並替各渠補回生機。"},torrent_impact:{short:"將整條水道的水勢化作重錘，水位越高威力越驚人。",full:"借千鈞水壓直擊敵陣前排的霸道法術。若該水道正值洪流翻湧，這記激流衝擊足以將重甲敵將連人帶盾轟碎。"},heart_of_drought:{short:"封印旱災餘燼的古老祭壇，與水脈抗衡並反哺戰力。",full:"自大旱年代遺留的玄石核心，在無水之地反而散發詭異共鳴。勇於承擔逆流風險的治水師，會借它的力量在乾渠中逆轉戰局。"},waterwheel:{short:"日夜不息轉動的木製龍骨水車，源源不斷抬升水位。",full:"臨汴工匠集大成的水利機關。巨大木輪隨水波緩緩轉動，每回合自動將底層河水汲入所屬水道，奠定長期水勢優勢。"},flood_priest:{short:"執掌分水古禮的祭司，能引動三條大渠的澎湃潮汐。",full:"歷代守護分水汴主閘的大祭司。他手中銅杖一揮，不僅能同時為兩條水道注滿活水，還能喚來額外手牌延續攻勢。"},divert_decree:{short:"臨汴府頒發的銅符分水令，一令之下三渠齊漲。",full:"代表城主最高水權的青銅兵符與竹簡。一旦出示此令，全城閘門同時開啟，北中南三條水道齊聲上漲。"},nourish_earth:{short:"水足則萬物生，讓整條水道的守軍重煥活力。",full:"治水不僅為戰，更為潤澤一方水土。當清流漫過田畝，前線將士的傷勢亦隨之癒合，士氣大振。"},master_purifier:{short:"淨水師宗師，立於渠畔即可震懾一切污濁。",full:"沈清的授業恩師之一，畢生鑽研「清濁分離」之法。只要他在場，全城水道再也不受宵小污染，且每次淨化都能強化自身。"},levee_colossus:{short:"以千年護堤巨石與神木雕成的護城機關巨像。",full:"臨汴建城之初以整塊青岡岩打造的水閘巨靈。它靜立於前排如同不可逾越的城牆，水位越高其體魄愈發堅固。"},all_canals_one:{short:"分水汴終極奧義，萬流歸宗、全軍共鳴的壯闊奇景。",full:"傳說唯有真正理解「分而治之、合而為一」的渠主方能施展。三渠水勢瞬間匯聚，全軍獲得神力加持並重整旗鼓。"},old_master_shen_yuan:{short:"沈清之師「老渠主」，只要他在，水勢便永不枯竭。",full:"曾獨力守住臨汴水閘三十年的傳奇人物。雖已年邁，但只要他親自坐鎮戰場，便能穩住三渠根基並讓治水師如臂使指。"},water_carrier:{short:"每日挑水走街串巷的市井壯漢，踏實可靠。",full:"在臨汴城中，無論達官貴人或前線守軍，都離不開挑水夫一肩擔起的兩桶清泉，是平民中最堅韌的後盾。"},blacksmith_apprentice:{short:"專為水閘打造鐵鍊與絞盤的年輕鐵匠學徒。",full:"日日守在炭爐邊揮錘打鐵的少年，雖非正規軍旅，但一手鐵錘功夫在關鍵時刻也能替守軍敲出破口。"},traveling_doctor:{short:"背負藥箱雲遊四方的郎中，專治水土不服與刀傷。",full:"見多了旱澇之苦的仁醫，每逢戰事便主動隨隊出征。只要踏上戰場，他便會立即替疲憊的主帥包紮止血。"},night_watchman:{short:"深夜提燈打更的巡堤人，總能搶先察覺敵情。",full:"「天乾物燥，小心水賊！」每當夜幕低垂，他手執銅鑼與紙燈籠沿堤巡視，一有風吹草動便立刻回報並抽牌警示。"},fisherman:{short:"駕著扁舟與魚鷹穿梭急流的熟手漁夫。",full:"平時以打魚為生，戰時則將魚叉化作長矛。只要河水暢流起來，他便能趁著波濤替水師撈來更多補給與手牌。"},escort_guard:{short:"押運水票與糧草的江湖鏢師，大刀一橫威風凜凜。",full:"受雇護衛商旅與水車的資深武師。雖不精通水法，但憑藉一身紮實的硬功夫與大刀，總能劈開敵方前排。"},mechanism_artisan:{short:"戴著銅鏡的巧手機關匠，擅長修繕與改造各種水閘。",full:"對木齒輪與青銅絞盤瞭若指掌的奇才。他能一邊在場上協助築防，一邊替我方建築加固耐久度。"},tavern_keeper:{short:"臨汴河畔最熱鬧酒館的掌櫃，消息靈通且慷慨好客。",full:"三教九流都愛來他店裡喝上一碗。他出手闊綽，每次登場都自帶水票與補給，讓戰局運轉更加寬裕。"},storyteller:{short:"醒木一拍說盡三渠興衰的茶館說書人。",full:"看似文弱，實則以故事鼓舞人心。他口中「大禹治水」與「臨汴分汴」的傳奇，總能讓將士在手牌中保留關鍵底牌。"},old_apothecary:{short:"守著藥臼研製水毒解藥的老藥師。",full:"長年與河畔草藥為伍的醫者。在戰場上每過一回合，他都能熬出溫熱藥湯，穩穩替前排同伴與英雄回復元氣。"},linbian_militia:{short:"為保衛家園自發集結的臨汴百姓義勇軍。",full:"當羅三刀逼近城門，臨汴青壯紛紛拿起長槍走上堤防。單打獨鬥或許平凡，但只要同伴越多，他們的氣勢便越強盛！"},pump_guardian:{short:"鎮守高塔水泵的工程守衛，能將死水化為奔流。",full:"負責操作城防巨型提水塔的精銳工兵。一旦就位，他所守護的渠道便能立即獲得豐沛水勢支援。"}},Zt={unit:"調度兵法：單位進場當回合處於整備（速攻除外），若所在水道達「暢流（水位 ≥ 2）」可減 1 費並獲得攻擊 +1！",building:"築堤兵法：建築進駐站位後可替我方承傷並維持水道增益，適合置於前排保護後排主力或防止水位衰減。",spell:"行水兵法：法術可即時改變水位、治療或打擊敵陣；善用「免費分水」配合法術，能在一回合內打出洪流爆發！"},pa=`
  <div class="inspect-bg-decor" aria-hidden="true">
    <svg viewBox="0 0 800 220" preserveAspectRatio="none">
      <path d="M0,190 Q120,120 260,165 T540,145 T800,175 L800,220 L0,220 Z" fill="rgba(44,39,33,0.06)"/>
      <path d="M0,205 Q180,150 360,188 T700,165 L800,195 L800,220 L0,220 Z" fill="rgba(43,110,125,0.08)"/>
    </svg>
  </div>
`;function gt(e,t,a=!1){var f,h,_,m,p,b,w;if(!t)return;const n=e.querySelector(".inspect-overlay");n&&n.remove();const r=a&&((f=t.upgrade)==null?void 0:f.cost)!==void 0?t.upgrade.cost:t.cost,s=a&&((h=t.upgrade)==null?void 0:h.atk)!==void 0?t.upgrade.atk:t.atk,i=a&&((_=t.upgrade)==null?void 0:_.hp)!==void 0?t.upgrade.hp:t.hp;let o=t.text||"";if(a&&t.upgrade)if(t.upgrade.text)o=t.upgrade.text;else{const y=(p=(m=t.effects)==null?void 0:m[0])==null?void 0:p.value;t.upgrade.value!==void 0&&y!==void 0&&(o=o.replace(String(y),String(t.upgrade.value)));const R=(w=(b=t.effects)==null?void 0:b[0])==null?void 0:w.base;t.upgrade.base!==void 0&&R!==void 0&&(o=o.replace(String(R),String(t.upgrade.base)))}const c=zn.filter(y=>(t.keywords||[]).includes(y.key)||(t.text||"").includes(y.key)),l=Xn[t.id],u=l?c.length<=1?l.full:l.short:t.faction==="pirate"?"（背景故事待補）":`${ot[t.faction]||"臨汴"}所屬的重要卡牌，善加調度可左右三渠戰局。`,d=document.createElement("div");d.className="overlay inspect-overlay",d.innerHTML=`
    <div class="modal inspect-modal">
      ${pa}
      <div class="inspect-left">
        <div class="inspect-art-wrap rarity-${t.rarity}">
          ${de(t)}
          <span class="inspect-seal-stamp">典藏</span>
        </div>
        <div class="inspect-meta">
          <span>勢力：${ot[t.faction]||t.faction}</span>
          <span>稀有度：${Jn[t.rarity]||t.rarity}</span>
        </div>
        <div class="inspect-lore-note">
          <strong>水利小箋</strong>
          <p>${Zt[t.type]||Zt.spell}</p>
        </div>
      </div>

      <div class="inspect-right">
        <div class="inspect-title-row">
          <h3>${t.name}${a?"＋":""}</h3>
          <span class="inspect-cost">${r} 水</span>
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
          ${c.length===0?'<div class="inspect-skill-item"><strong>【基礎調度】</strong>此卡牌無複雜關鍵字，出牌即可直接生效；搭配水道「暢流／洪流」能發揮更高價值。</div>':c.map(y=>`
                <div class="inspect-skill-item">
                  <strong>【${y.key}】</strong>${y.desc}
                </div>
              `).join("")}
        </div>

        <div class="inspect-footer-row">
          <span class="inspect-wave-ornament">〰 臨汴水經 〰</span>
          ${t.upgrade?`<button class="btn" id="btn-inspect-toggle-upgrade">${a?"查看基礎版":"查看強化版（＋）"}</button>`:""}
          <button class="btn primary" id="btn-close-inspect">關閉（或點擊空白處）</button>
        </div>
      </div>
    </div>
  `,d.addEventListener("click",y=>{y.target===d||y.target.id==="btn-close-inspect"?d.remove():y.target.id==="btn-inspect-toggle-upgrade"&&(d.remove(),gt(e,t,!a))}),e.appendChild(d)}function er(e,t){if(!t)return;const a=e.querySelector(".inspect-overlay");a&&a.remove();const n={attack:"攻擊：對同水道我方前排（空渠則打英雄）造成等同攻擊力的傷害。",steal_water:"截水：使當前水位最高的水道水位 -1。",pollute:"污染：使一條未受污染的水道陷入污染（水位效果失效，回合結束我方單位扣 1 血）。",summon_mercenary:"召喚傭兵：於水道空位召喚 1 名商會傭兵（10血/3攻）。",summon_rusher:"召喚快手：於水道空位召喚 1 名衝渠快手（5血/3攻）。",raise_price:"漲價：使下回合玩家所有手牌費用 +1。",switch_lane_attack:"換渠突襲：移動至另一條水道並發動攻擊。",attack_and_heal_core:"攻擊並回復：造成傷害同時回復敵方水閘 2 點生命。",guard:"守衛：不主動攻擊，所在水道敵方單位受到的傷害 -1。",three_blade_split:"三刀分流：對三條水道我方前排各造成 2 傷（空渠打英雄 1 傷；狂暴時各 +1）。",sever_river:"截江：將水位最高的水道歸零，羅三刀回復等同被截水位的生命。",summon_lackeys:"召嘍囉：於隨機兩條水道各召喚 1 名偷水賊。",breach_charge:"決堤衝鋒：對英雄造成「乾涸水道數 × 2」點傷害（狂暴時有傷 +1）。"},r=t.id==="luo_sandao"?"../boss_luosandao":t.id,s=document.createElement("div");s.className="overlay inspect-overlay",s.innerHTML=`
    <div class="modal inspect-modal">
      ${pa}
      <div class="inspect-left">
        <div class="inspect-art-wrap rarity-rare" style="border-color:#a8322d;">
          ${de({id:r,name:t.name,faction:t.faction})}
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
              <strong>第 ${o+1} 動：</strong>${n[i]||i}
            </div>
          `).join("")}
        </div>

        <div class="inspect-footer-row">
          <span class="inspect-wave-ornament">〰 敵陣軍報 〰</span>
          <button class="btn primary" id="btn-close-inspect">關閉（或點擊空白處）</button>
        </div>
      </div>
    </div>
  `,s.addEventListener("click",i=>{i.target===s||i.target.id==="btn-close-inspect"?s.remove():i.target.id==="btn-inspect-toggle-upgrade"&&(s.remove(),gt(e,cardDef,!upgraded))}),e.appendChild(s)}function tr(e,t,a=[]){const n=new Map(t.map(l=>[l.id,l])),r=new Map(a.map(l=>[l.id,l]));function s(l){if(!l)return!1;const u=l.closest("[data-enemy-id]");if(u){const f=r.get(u.dataset.enemyId);if(f)return er(e,f),!0}const d=l.closest("[data-card-id]");if(d){const f=n.get(d.dataset.cardId);if(f)return gt(e,f,d.dataset.cardUpgraded==="1"),!0}return!1}e.addEventListener("contextmenu",l=>{s(l.target)&&l.preventDefault()}),e.addEventListener("click",l=>{const u=l.target.closest("[data-inspect-btn]");if(u){l.stopPropagation(),l.preventDefault(),s(u);return}const d=l.target.closest(".codex-card[data-card-id], .pile-card-item[data-card-id]");d&&s(d)});let i=null,o=!1;e.addEventListener("touchstart",l=>{if(l.touches.length!==1)return;const u=l.target.closest("[data-card-id], [data-enemy-id]");u&&(o=!1,i=setTimeout(()=>{o=s(u)},420))},{passive:!0});const c=()=>{i&&(clearTimeout(i),i=null)};e.addEventListener("touchmove",c,{passive:!0}),e.addEventListener("touchcancel",c,{passive:!0}),e.addEventListener("touchend",l=>{c(),o&&(l.preventDefault(),o=!1)})}function Fe(e,t,a,n){if(!t||t.length===0){n();return}O.playUnlock();const r=document.createElement("div");r.className="unlock-overlay",r.innerHTML=`
    <div class="unlock-scroll">
      <div class="unlock-header">
        <div class="unlock-badge">新卡解鎖</div>
        <div class="unlock-reason">達成條件：${a}</div>
      </div>
      <div class="unlock-cards-row">
        ${t.map((s,i)=>`
          <div class="unlock-card-slot" style="animation-delay: ${i*.22}s">
            <div class="unlock-card-inner">
              <div class="unlock-card-back">分水汴</div>
              <div class="unlock-card-front rarity-${s.rarity} type-${s.type}">
                ${Ye(s.rarity)}
                <div class="uc-cost">${s.cost}水</div>
                ${de(s)}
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
  `,r.querySelector(".unlock-confirm-btn").addEventListener("click",()=>{r.remove(),n()}),e.appendChild(r)}const Z=document.getElementById("stage");Nn(Z);Mn(Z);tr(Z,j.cards,Me.enemies);Z.style.backgroundImage="linear-gradient(rgba(246, 240, 228, 0.68), rgba(235, 226, 206, 0.78)), url('./assets/bg_linbian.webp')";Z.style.backgroundSize="cover";Z.style.backgroundPosition="center";const ar=ce();O.setMuted(ar.muted);O.initOnFirstGesture();let x=null;function xe(e){if(!e)return;const t=new Set(j.starterDeck),a=[...e.deck||[],...e.reserve||[]].map(n=>n.id).filter(n=>!t.has(n));a.length>0&&tn(a),Array.isArray(e.relics)&&e.relics.length>0&&an(e.relics)}function oe(){x=null,O.setBgmMode("ambient");const e=Qe(),t=ae(),a=Ya(),n=ce();O.setMuted(n.muted),Fn(Z,{savedSnapshot:a,profilesData:e,unlockProgress:t,relicCatalog:ue.relics,muted:n.muted,onToggleMute:()=>{const r=ce(),s=!r.muted;Ve({...r,muted:s}),O.setMuted(s),s||O.playWater(),oe()},onSwitchProfile:r=>{Ka(r),oe()},onCreateProfile:r=>{nt(r),oe()},onExportCode:()=>Ja(),onImportCode:r=>{Xa(r),oe()},onResumeRun:()=>{O.playPaper(),a&&nr(a)},onAbandonSavedRun:()=>{var r;if(((r=a==null?void 0:a.runState)==null?void 0:r.mode)==="endless"){const s=a.runState.totalLayer||a.runState.currentLayer||0;s>0&&bt(s,!1,void 0,!0);const i={...a.runState,heroHp:Math.max(1,a.runState.heroHp||a.runState.heroMaxHp)};$e(i)}yt(),oe()},onStartRun:(r,s="purifier")=>{O.playPaper();const i=ae(),o=s==="pirate"?j.pirateStarterDeck:j.starterDeck;x=ia({seed:r,starterDeck:o,collectedCards:i.collectedCards,faction:s,cardCatalog:j.cards}),fe()},onStartEndless:(r,s,i={})=>{O.playPaper();const o=i.faction||"purifier";if(i.reset)za();else try{const u=ta();if(u&&Array.isArray(u.map)&&u.map.length>0){x={...u,mode:"endless",heroHp:Math.max(1,u.heroHp||u.heroMaxHp||20),relics:[...new Set(s||u.relics||[])]};const d=x.currentNodeId&&x.map.flat().find(h=>h.id===x.currentNodeId);x.currentLayer===0||d&&Array.isArray(d.next)&&d.next.length>0||la(x),$e(x),fe();return}}catch{}const c=ae(),l=o==="pirate"?j.pirateStarterDeck:j.starterDeck;x=rn({seed:r,starterDeck:l,collectedCards:c.collectedCards,startingRelicIds:s,faction:o,cardCatalog:j.cards}),$e(x),fe()},onOpenCodex:()=>{const r=ae();Ft(Z,j.cards,ue.relics,r,oe,"cards")},onOpenRelicCodex:()=>{const r=ae();Ft(Z,j.cards,ue.relics,r,oe,"relics")},onTestUnlock:()=>{const r=j.cards.filter(s=>s.unlock_batch==="U1");Fe(Z,r,`${Re.U1}（預覽）`,()=>{})}})}function nr(e){x=e.runState,e.screen==="battle"&&e.battleContext?ha(e.battleContext):e.screen==="reward"&&e.rewardContext?fa(e.rewardContext.rewards,e.rewardContext.isElite,e.rewardContext.recovery):e.screen==="shop"&&e.shopInventory?ma(e.shopInventory):e.screen==="event"&&e.eventDef?ya(e.eventDef,e.eventLayerCol):e.screen==="rest"?ba():fe()}function fe(){O.setBgmMode("ambient"),(x==null?void 0:x.mode)==="endless"&&$e(x),_e({screen:"map",runState:x}),Wn(Z,x,ue.relics,rr,()=>{ua(Z,x,j.cards,fe)},()=>{if((x==null?void 0:x.mode)==="endless"){const e=x.totalLayer||x.currentLayer||0;e>0&&bt(e,!1,void 0,!0),xe(x),$e({...x,heroHp:Math.max(1,x.heroHp||x.heroMaxHp||20)})}yt(),oe()})}function ct(e){O.setBgmMode("ambient");const t=x.mode==="endless",a=t&&x.totalLayer||x.currentLayer;bt(a,e==="victory",void 0,t),xe(x),t&&$e({...x,heroHp:x.heroMaxHp||20}),yt(),Yn(Z,{result:e,runState:x,cardCatalog:j.cards,relicCatalog:ue.relics,onBackHome:oe})}function fa(e,t,a=null){O.setBgmMode("ambient"),_e({screen:"reward",runState:x,rewardContext:{rewards:e,isElite:t,recovery:a}}),Qn(Z,e,t,{runState:x,cardCatalog:j.cards,recovery:a,onEditDeckSaved:()=>{xe(x),_e({screen:"reward",runState:x,rewardContext:{rewards:e,isElite:t,recovery:a}})},onComplete:({ticketsGained:n})=>{xe(x),x.tickets+=n,fe()}})}function ha(e){const{state:t,layer:a,col:n,isElite:r,isBoss:s,doubleTickets:i}=e;On(Z,t,(c,l)=>{if(c==="defeat"){ct("defeat");return}if(x.heroHp=l.hero.hp,s){const f=()=>{if(x.mode==="endless"){const _=x.endlessCycle||1,m=la(x),p=document.createElement("div");p.className="overlay",p.innerHTML=`
              <div class="modal">
                <h2>🌊 第 ${_} 輪破關！</h2>
                <p>成功擊敗羅三刀（累計第 ${x.totalLayer} 層），回復 ${m.healed} 點生命！<br/>水勢再漲，準備邁入無盡第 ${x.endlessCycle} 輪（敵人水閘與戰力微幅強化）。</p>
                <button class="btn primary" id="btn-next-endless-cycle">繼續前進</button>
              </div>
            `,p.querySelector("#btn-next-endless-cycle").addEventListener("click",()=>{p.remove(),fe()}),Z.appendChild(p)}else ct("victory")},{unlockedNow:h}=rt("U3",j.cards);h.length>0?Fe(Z,h,Re.U3,f):f();return}const u=oa(x,2),d=()=>{const f=ae(),h=un(x,r,j.cards,ue.relics,f);i&&(h.tickets*=2),fa(h,r,u)};if(r){const{unlockedNow:f}=rt("U1",j.cards);if(f.length>0){Fe(Z,f,Re.U1,d);return}}d()},c=>{_e({screen:"battle",runState:x,battleContext:{state:c,layer:a,col:n,isElite:r,isBoss:s,doubleTickets:i}})});const o=ce();a===1&&!o.tutorialCompleted&&!t.result&&da(Z,()=>{Ve({...ce(),tutorialCompleted:!0})})}function dt({layer:e,col:t,encounter:a,isElite:n=!1,isBoss:r=!1,doubleTickets:s=!1}){const i=x.nextBattleBonusWater||0;x.nextBattleBonusWater=0;let o=a;if(x.mode==="endless"&&(x.endlessCycle||1)>1){const l=x.endlessCycle-1;o={...a,coreHp:a.coreHp+l*3}}const{state:c}=Oa({seed:x.seed+(x.totalLayer||e)*100+t|0,deckCardIds:x.deck,encounter:o,cardCatalog:j.cards,enemyCatalog:Me.enemies,faction:x.faction||"purifier",heroHp:x.heroHp,heroMaxHp:x.heroMaxHp,relics:x.relics,isEliteOrBoss:n||r,bonusStartWater:i});ha({state:c,layer:e,col:t,isElite:n,isBoss:r,doubleTickets:s})}function ma(e){_e({screen:"shop",runState:x,shopInventory:e}),Kn(Z,x,e,j.cards,()=>{xe(x),fe()})}function ya(e,t){_e({screen:"event",runState:x,eventDef:e,eventLayerCol:t});const a=ae();Pn(Z,x,e,{cardCatalog:j.cards,unlockProgress:a,onDone:()=>{xe(x),fe()},onHeroDied:()=>ct("defeat"),onStartBattle:({encounterId:n,doubleTickets:r})=>{const s=Me.encounters.find(i=>i.id===n);dt({layer:t.layer,col:t.col,encounter:s,isElite:!1,doubleTickets:r})}})}function ba(){_e({screen:"rest",runState:x}),Zn(Z,x,j.cards,fe)}function rr(e){const t=x.map.flat().find(a=>a.id===e);if(t){if(t.visited=!0,x.currentLayer=t.layer,x.totalLayer=(x.totalLayer||0)+1,x.currentNodeId=t.id,t.type==="battle"||t.type==="elite"){const a=t.type==="elite",n=dn(t.layer,a,x,Me);dt({layer:t.layer,col:t.col,encounter:n,isElite:a})}else if(t.type==="shop"){const a=ae(),n=mn(x,j.cards,ue.relics,a);ma(n)}else if(t.type==="event"){const a=_n(x,Ea.events);ya(a,{layer:t.layer,col:t.col})}else if(t.type==="rest")ba();else if(t.type==="boss"){const a=Me.encounters.find(s=>s.id==="boss_luo_sandao"),n=()=>{dt({layer:t.layer,col:t.col,encounter:a,isBoss:!0})},{unlockedNow:r}=rt("U2",j.cards);r.length>0?Fe(Z,r,Re.U2,n):n()}}}oe();
