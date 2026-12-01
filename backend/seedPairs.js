// 18 zero-place-name tie-breaker questions targeting the hardest-to-separate
// neighboring province pairs in China. Each carries `pairTargets` so model.js
// boosts it automatically whenever any two target provinces both have high posterior.

export const pairSeedQuestions = [
  // 1. 四川 (SC) vs 重庆 (CQ)
  {
    id:'q_pair_sc_cq_terrain', category:'memory', categoryLabel:'日常',
    pairTargets:['SC','CQ'],
    text:'在市区出门逛街最常见的体验？',
    options:[
      { id:'opt_cq_slope', label:'爬坡上坎，一楼走出去可能是十楼', shortTag:'爬坡上坎立体城',
        strong:['CQ'], medium:['GZ','HK','MO'] },
      { id:'opt_sc_flat', label:'市区地势平坦，骑单车很轻松', shortTag:'盆地平坦骑车',
        strong:['SC','BJ','TJ','SH','JS','HA','SD','HE','SN','AH','HL','JL','LN'], medium:['HB','ZJ'] },
      { id:'opt_other_hill', label:'缓坡丘陵、海滨大道或高原城镇', shortTag:'丘陵海滨高原',
        strong:['FJ','GD','GX','HI','ZJ','JX','HN','YN','GZ','XZ','QH','GS','NX','XJ','NM','SX','TW'], medium:['SC'] },
    ],
  },
  {
    id:'q_pair_sc_cq_hotpot', category:'food', categoryLabel:'饮食',
    pairTargets:['SC','CQ'],
    text:'吃红汤火锅更偏爱哪种风格？',
    options:[
      { id:'opt_cq_jiugong', label:'老牛油九宫格，涮毛肚鸭肠配冰汤圆', shortTag:'牛油九宫格毛肚',
        strong:['CQ'], medium:['SC','GZ'] },
      { id:'opt_sc_chuanchuan', label:'清油牛油都爱，还常吃串串香、钵钵鸡和冒菜', shortTag:'串串钵钵鸡冒菜',
        strong:['SC'], medium:['CQ','SN','YN'] },
      { id:'opt_non_red_pot', label:'平时更常吃清汤 / 铜锅涮肉 / 椰子鸡 / 手切鲜牛肉锅', shortTag:'清汤铜锅牛肉锅',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SH','JS','ZJ','AH','FJ','JX','SD','HA','HB','HN','GD','GX','HI','GZ','YN','XZ','SN','GS','QH','NX','XJ','HK','MO','TW'], medium:[] },
    ],
  },

  // 2. 广东 (GD) vs 广西 (GX)
  {
    id:'q_pair_gd_gx_shop', category:'food', categoryLabel:'饮食',
    pairTargets:['GD','GX'],
    text:'家门口十步一家的小吃店是？',
    options:[
      { id:'opt_gd_shops', label:'肠粉店、烧腊档、糖水铺', shortTag:'肠粉烧腊糖水',
        strong:['GD','HK','MO'], medium:['HI','FJ'] },
      { id:'opt_gx_shops', label:'老友粉、酸笋粉、切粉、生榨粉店', shortTag:'老友粉酸笋粉',
        strong:['GX'], medium:['GD','YN','GZ'] },
      { id:'opt_other_shops', label:'面馆、包子铺、煎饼摊或其他', shortTag:'面馆包子铺',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SH','JS','ZJ','AH','FJ','JX','SD','HA','HB','HN','HI','CQ','SC','GZ','YN','XZ','SN','GS','QH','NX','XJ','TW'], medium:[] },
    ],
  },
  {
    id:'q_pair_gd_gx_sour', category:'food', categoryLabel:'饮食',
    pairTargets:['GD','GX'],
    text:'街边“酸嘢”和酸笋在你老家常见吗？',
    options:[
      { id:'opt_gx_suanye', label:'太常见了！酸笋、酸嘢、黄皮酱是灵魂', shortTag:'酸嘢酸笋黄皮酱',
        strong:['GX'], medium:['YN','GZ','HI'] },
      { id:'opt_gd_ginger', label:'很少吃酸笋，更爱姜葱蓉、豉油、白灼原味', shortTag:'姜葱豉油白灼',
        strong:['GD','HK','MO','FJ'], medium:['HI','TW'] },
      { id:'opt_neither_sour', label:'这两种平时都不太吃', shortTag:'不常吃酸嘢白灼',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SH','JS','ZJ','AH','JX','SD','HA','HB','HN','CQ','SC','GZ','YN','XZ','SN','GS','QH','NX','XJ'], medium:['HI','TW'] },
    ],
  },

  // 3. 广东 (GD) vs 福建 (FJ)
  {
    id:'q_pair_gd_fj_sauce', category:'food', categoryLabel:'饮食',
    pairTargets:['GD','FJ'],
    text:'吃海鲜或面食最常配哪种调味？',
    options:[
      { id:'opt_fj_shacha', label:'沙茶酱、红糟、鱼露、花生酱拌面', shortTag:'沙茶红糟花生酱',
        strong:['FJ','TW'], medium:['GD','ZJ'] },
      { id:'opt_gd_chuhou', label:'姜葱蓉、柱侯酱、陈皮、沙姜豉油', shortTag:'沙姜陈皮柱侯酱',
        strong:['GD','HK','MO'], medium:['GX','HI'] },
      { id:'opt_other_sauce', label:'辣椒、麻酱、醋、豆瓣酱或蒜泥', shortTag:'辣椒麻酱豆瓣',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SH','JS','ZJ','AH','JX','SD','HA','HB','HN','GX','HI','CQ','SC','GZ','YN','XZ','SN','GS','QH','NX','XJ'], medium:[] },
    ],
  },

  // 4. 北京 (BJ) vs 天津 (TJ)
  {
    id:'q_pair_bj_tj_breakfast', category:'food', categoryLabel:'饮食',
    pairTargets:['BJ','TJ'],
    text:'哪组传统早点最有老家味？',
    options:[
      { id:'opt_tj_bf', label:'嘎巴菜、老豆腐、大饼卷一切、煎饼夹果篦儿', shortTag:'嘎巴菜大饼卷一切',
        strong:['TJ'], medium:['HE'] },
      { id:'opt_bj_bf', label:'豆汁儿焦圈、炒肝包子、面茶、糖油饼', shortTag:'豆汁焦圈炒肝',
        strong:['BJ'], medium:['HE'] },
      { id:'opt_other_bf2', label:'都不是我老家的早点', shortTag:'其他早点',
        strong:['SX','NM','LN','JL','HL','SH','JS','ZJ','AH','FJ','JX','SD','HA','HB','HN','GD','GX','HI','CQ','SC','GZ','YN','XZ','SN','GS','QH','NX','XJ','HK','MO','TW'], medium:['HE'] },
    ],
  },
  {
    id:'q_pair_bj_tj_talk', category:'dialect', categoryLabel:'方言',
    pairTargets:['BJ','TJ'],
    text:'街头大爷大妈说话哪种更像老家？',
    options:[
      { id:'opt_tj_talk', label:'见人都爱叫“姐姐/哥哥”，自带捧哏幽默感', shortTag:'叫姐姐自带幽默',
        strong:['TJ'], medium:['HE'] },
      { id:'opt_bj_talk', label:'常说“您吃了吗”“局气/倍儿”，吞音儿化重', shortTag:'局气倍儿吞音',
        strong:['BJ'], medium:['HE'] },
      { id:'opt_other_talk', label:'都不是这两种画风', shortTag:'其他说话画风',
        strong:['SX','NM','LN','JL','HL','SH','JS','ZJ','AH','FJ','JX','SD','HA','HB','HN','GD','GX','HI','CQ','SC','GZ','YN','XZ','SN','GS','QH','NX','XJ','HK','MO','TW'], medium:['HE'] },
    ],
  },

  // 5. 河北 (HE) vs 山东 (SD)
  {
    id:'q_pair_he_sd_food', category:'food', categoryLabel:'饮食',
    pairTargets:['HE','SD'],
    text:'下面哪组小吃在老家随处可见？',
    options:[
      { id:'opt_sd_food', label:'把子肉、大葱蘸酱、蛤蜊配扎啤、白汤羊汤', shortTag:'把子肉蛤蜊扎啤',
        strong:['SD'], medium:['JS','AH'] },
      { id:'opt_he_food', label:'驴肉火烧、缸炉烧饼、焖子、卤香牛肉板面', shortTag:'驴肉火烧缸炉烧饼',
        strong:['HE'], medium:['TJ','BJ'] },
      { id:'opt_other_hesd', label:'都不太常见', shortTag:'其他小吃',
        strong:['SX','NM','LN','JL','HL','SH','JS','ZJ','AH','FJ','JX','HA','HB','HN','GD','GX','HI','CQ','SC','GZ','YN','XZ','SN','GS','QH','NX','XJ','HK','MO','TW'], medium:[] },
    ],
  },

  // 6. 河南 (HA) vs 山东 (SD)
  {
    id:'q_pair_ha_sd_soup', category:'food', categoryLabel:'饮食',
    pairTargets:['HA','SD'],
    text:'早上喝的热汤最亲切的是？',
    options:[
      { id:'opt_ha_hulatang', label:'胡椒味十足的浓稠胡辣汤配油馍头/水煎包', shortTag:'胡辣汤水煎包',
        strong:['HA'], medium:['SN','AH','SD'] },
      { id:'opt_sd_tianmo', label:'咸香甜沫、糁汤、老豆腐配大油条/煎饼', shortTag:'甜沫糁汤煎饼',
        strong:['SD'], medium:['HE','JS'] },
      { id:'opt_other_morn', label:'豆浆、白粥、奶茶、早茶或咖啡', shortTag:'豆浆粥早茶',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SH','JS','ZJ','AH','FJ','JX','HB','HN','GD','GX','HI','CQ','SC','GZ','YN','XZ','SN','GS','QH','NX','XJ','HK','MO','TW'], medium:[] },
    ],
  },

  // 7. 山西 (SX) vs 陕西 (SN)
  {
    id:'q_pair_sx_sn_noodle', category:'food', categoryLabel:'饮食',
    pairTargets:['SX','SN'],
    text:'面馆里最经典的面食组合？',
    options:[
      { id:'opt_sx_noodle', label:'刀削面、剔尖、猫耳朵、莜面栲栳栳，必倒老陈醋', shortTag:'刀削莜面老陈醋',
        strong:['SX'], medium:['NM','HE'] },
      { id:'opt_sn_noodle', label:'宽如裤带的油泼扯面、臊子面、腊汁肉夹馍', shortTag:'油泼扯面肉夹馍',
        strong:['SN'], medium:['GS','NX','HA'] },
      { id:'opt_other_noodle2', label:'都不太常吃，平时米饭/米粉/其他面为主', shortTag:'非晋陕面食',
        strong:['BJ','TJ','HE','NM','LN','JL','HL','SH','JS','ZJ','AH','FJ','JX','SD','HA','HB','HN','GD','GX','HI','CQ','SC','GZ','YN','XZ','GS','QH','NX','XJ','HK','MO','TW'], medium:[] },
    ],
  },

  // 8. 湖南 (HN) vs 湖北 (HB)
  {
    id:'q_pair_hn_hb_bf', category:'food', categoryLabel:'饮食',
    pairTargets:['HN','HB'],
    text:'早上街头最热闹的早点摊？',
    options:[
      { id:'opt_hb_guozhao', label:'热干面、三鲜豆皮、糊汤粉、面窝、蛋酒', shortTag:'热干面豆皮面窝',
        strong:['HB'], medium:['HA','JX'] },
      { id:'opt_hn_mifen', label:'圆粉/扁粉盖码子，配剁椒酸豆角自由加', shortTag:'码子米粉剁椒',
        strong:['HN'], medium:['JX','GX','GZ'] },
      { id:'opt_other_hnhb', label:'包子油条、肠粉、煎饼或粥粉面', shortTag:'其他早点摊',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SH','JS','ZJ','AH','FJ','JX','SD','HA','GD','GX','HI','CQ','SC','GZ','YN','XZ','SN','GS','QH','NX','XJ','HK','MO','TW'], medium:[] },
    ],
  },
  {
    id:'q_pair_hn_hb_dish', category:'food', categoryLabel:'饮食',
    pairTargets:['HN','HB'],
    text:'家里来客人必上的硬菜？',
    options:[
      { id:'opt_hn_dishes', label:'辣椒炒肉、擂辣椒皮蛋、剁椒鱼头、紫苏煎黄瓜', shortTag:'辣椒炒肉剁椒鱼头',
        strong:['HN'], medium:['JX','GZ'] },
      { id:'opt_hb_dishes', label:'粉藕排骨汤、清炒红菜薹、珍珠丸子、油焖大虾', shortTag:'排骨藕汤红菜薹',
        strong:['HB'], medium:['AH','JX'] },
      { id:'opt_other_hnhb2', label:'其他家常硬菜', shortTag:'其他硬菜',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SH','JS','ZJ','AH','FJ','JX','SD','HA','GD','GX','HI','CQ','SC','GZ','YN','XZ','SN','GS','QH','NX','XJ','HK','MO','TW'], medium:[] },
    ],
  },

  // 9. 湖南 (HN) vs 江西 (JX)
  {
    id:'q_pair_hn_jx_powder', category:'food', categoryLabel:'饮食',
    pairTargets:['HN','JX'],
    text:'吃米粉时最熟悉的灵魂搭配？',
    options:[
      { id:'opt_jx_waguan', label:'干拌粉配一小盅炭火煨的瓦罐汤', shortTag:'拌粉配瓦罐汤',
        strong:['JX'], medium:['FJ','AH'] },
      { id:'opt_hn_soup_powder', label:'汤粉或炒粉配现炒肉码子、紫苏和剁椒', shortTag:'现炒码子汤粉',
        strong:['HN'], medium:['GX','GZ','HB'] },
      { id:'opt_other_hnjx', label:'平时很少这么吃粉', shortTag:'不常吃拌粉汤粉',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SH','JS','ZJ','AH','FJ','SD','HA','HB','GD','GX','HI','CQ','SC','GZ','YN','XZ','SN','GS','QH','NX','XJ','HK','MO','TW'], medium:[] },
    ],
  },

  // 10. 云南 (YN) vs 贵州 (GZ)
  {
    id:'q_pair_yn_gz_food', category:'food', categoryLabel:'饮食',
    pairTargets:['YN','GZ'],
    text:'下面哪组风味你从小吃到大？',
    options:[
      { id:'opt_gz_food', label:'红酸汤/白酸汤煮鱼、丝娃娃、洋芋粑、烙锅', shortTag:'酸汤丝娃娃烙锅',
        strong:['GZ'], medium:['CQ','SC','HN'] },
      { id:'opt_yn_food', label:'米线饵丝、鲜花饼、舂鸡脚、野生菌火锅', shortTag:'饵丝鲜花饼菌子',
        strong:['YN'], medium:['SC','GX'] },
      { id:'opt_other_yngz', label:'平时都不太常吃', shortTag:'其他风味',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SH','JS','ZJ','AH','FJ','JX','SD','HA','HB','HN','GD','GX','HI','CQ','SC','XZ','SN','GS','QH','NX','XJ','HK','MO','TW'], medium:[] },
    ],
  },

  // 11. 辽宁 (LN) vs 吉林/黑龙江 (JL/HL)
  {
    id:'q_pair_ln_hl_winter', category:'climate', categoryLabel:'气候',
    pairTargets:['LN','JL','HL'],
    text:'老家冬天的冷度和饮食特点？',
    options:[
      { id:'opt_ln_coast', label:'靠海没那么极寒，烤鸡架、蚬子、海肠捞饭很常见', shortTag:'烤鸡架蚬子海肠',
        strong:['LN'], medium:['SD','TJ'] },
      { id:'opt_hl_jl_cold', label:'动辄零下二三十度，雪糕直接摆大街纸箱卖', shortTag:'大街纸箱卖雪糕',
        strong:['HL','JL'], medium:['NM','LN','XJ'] },
      { id:'opt_other_cold', label:'冬天没这么冷，也不常见这些', shortTag:'非严寒海滨',
        strong:['BJ','TJ','HE','SX','SH','JS','ZJ','AH','FJ','JX','SD','HA','HB','HN','GD','GX','HI','CQ','SC','GZ','YN','XZ','SN','GS','QH','NX','HK','MO','TW'], medium:['NM','XJ'] },
    ],
  },

  // 12. 甘肃 (GS) vs 新疆 (XJ)
  {
    id:'q_pair_gs_xj_food', category:'food', categoryLabel:'饮食',
    pairTargets:['GS','XJ'],
    text:'牛羊肉和面食最常怎么搭配？',
    options:[
      { id:'opt_gs_beef', label:'一清二白三红四绿牛肉面、浆水面、甜醅子', shortTag:'清汤牛肉面甜醅子',
        strong:['GS'], medium:['QH','NX','SN'] },
      { id:'opt_xj_rice', label:'大盘鸡拌皮带面、手抓饭、烤包子、缸子肉', shortTag:'皮带面抓饭烤包子',
        strong:['XJ'], medium:['GS','QH'] },
      { id:'opt_other_gsxj', label:'平时很少吃这两类', shortTag:'其他饮食',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SH','JS','ZJ','AH','FJ','JX','SD','HA','HB','HN','GD','GX','HI','CQ','SC','GZ','YN','XZ','SN','NX','HK','MO','TW'], medium:['QH'] },
    ],
  },

  // 13. 安徽 (AH) vs 江苏 (JS)
  {
    id:'q_pair_ah_js_food', category:'food', categoryLabel:'饮食',
    pairTargets:['AH','JS'],
    text:'下面哪组家常硬菜更熟悉？',
    options:[
      { id:'opt_ah_dishes', label:'臭鳜鱼、毛豆腐、牛肉板面、老母鸡汤', shortTag:'臭鳜鱼毛豆腐',
        strong:['AH'], medium:['JX','ZJ'] },
      { id:'opt_js_dishes2', label:'盐水鸭、锅盖面、清蒸大闸蟹、狮子头', shortTag:'盐水鸭狮子头',
        strong:['JS'], medium:['SH','AH'] },
      { id:'opt_other_ahjs', label:'都不是我老家主打', shortTag:'其他菜系',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SH','ZJ','FJ','JX','SD','HA','HB','HN','GD','GX','HI','CQ','SC','GZ','YN','XZ','SN','GS','QH','NX','XJ','HK','MO','TW'], medium:[] },
    ],
  },

  // 14. 上海 (SH) vs 江苏/浙江 (JS/ZJ)
  {
    id:'q_pair_sh_jszj_taste', category:'food', categoryLabel:'饮食',
    pairTargets:['SH','JS','ZJ'],
    text:'家里做西餐家常菜或老味道？',
    options:[
      { id:'opt_sh_home', label:'罗宋汤、炸猪排蘸辣酱油、红烧肉浓油赤酱', shortTag:'罗宋汤炸猪排辣酱油',
        strong:['SH'], medium:['JS','ZJ'] },
      { id:'opt_jszj_home', label:'清炒时蔬河鲜、清蒸鱼虾、炖老鸭或梅干菜', shortTag:'清蒸河鲜梅干菜',
        strong:['JS','ZJ'], medium:['SH','AH','FJ'] },
      { id:'opt_other_sh', label:'家里很少做这两类口味', shortTag:'其他家常味',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','AH','FJ','JX','SD','HA','HB','HN','GD','GX','HI','CQ','SC','GZ','YN','XZ','SN','GS','QH','NX','XJ','HK','MO','TW'], medium:[] },
    ],
  },
];
