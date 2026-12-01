// 10 zero-place-name stealth & weak-province tie-breaker questions
// (subtle everyday cues + targeted separation for JL/HL/LN, HI/GD, MO/HK, NX/QH/GS, JS/AH)

export const stealthSeedQuestions = [
  // ---- Subtle / non-obvious lifestyle cues (ideal for Q1–Q4) ----
  {
    id:'q_stealth_street_tree', category:'climate', categoryLabel:'气候',
    text:'老家马路两边最常见的行道树？',
    options:[
      { id:'opt_palm_banyan', label:'椰子树 / 棕榈树 / 大榕树', shortTag:'椰树棕榈榕树',
        strong:['HI','GD','GX','FJ','TW','HK','MO'], medium:['YN'] },
      { id:'opt_camphor_plane', label:'香樟树 / 法国梧桐 / 银杏 / 桂花树', shortTag:'香樟梧桐桂花',
        strong:['SH','JS','ZJ','AH','HB','HN','JX','SC','CQ','GZ','YN'], medium:['FJ','GD','SN'] },
      { id:'opt_poplar_willow', label:'白杨树 / 垂柳 / 国槐 / 白桦', shortTag:'杨柳槐树白桦',
        strong:['BJ','TJ','HE','SD','HA','SX','SN','LN','JL','HL','NM','GS','NX','QH','XJ','XZ'], medium:['AH','JS'] },
    ],
  },
  {
    id:'q_stealth_roof', category:'memory', categoryLabel:'日常',
    text:'老家农村老房子的屋顶常见哪种？',
    options:[
      { id:'opt_flat_grain', label:'平顶（夏天还能上去晒粮乘凉）', shortTag:'平顶晒粮屋',
        strong:['BJ','TJ','HE','SD','HA','SX','SN','GS','NX','XJ','NM','QH','XZ'], medium:['AH'] },
      { id:'opt_white_tile', label:'青瓦白墙坡顶 / 高耸马头墙', shortTag:'青瓦白墙坡顶',
        strong:['ZJ','AH','JS','JX','SH','HB','HN','SC','CQ','GZ','YN'], medium:['FJ'] },
      { id:'opt_red_roof_arcade', label:'红瓦尖顶 / 彩钢斜顶 / 骑楼平顶', shortTag:'红瓦骑楼彩钢顶',
        strong:['GD','GX','FJ','HI','TW','HK','MO','LN','JL','HL'], medium:['SD','ZJ'] },
    ],
  },
  {
    id:'q_stealth_cold_word', category:'dialect', categoryLabel:'方言',
    text:'形容“非常冷”，老家口语更像？',
    options:[
      { id:'opt_gaga_cold', label:'嘎嘎冷 / 贼冷 / 冻死个人', shortTag:'嘎嘎冷贼冷',
        strong:['HL','JL','LN','NM','HE','SD','HA'], medium:['BJ','TJ'] },
      { id:'opt_baizi_cold', label:'冷得打摆子 / 阴冷刺骨', shortTag:'冷得打摆子',
        strong:['SC','CQ','GZ','YN','HB','HN','JX','AH','JS','ZJ','SH'], medium:['SN'] },
      { id:'opt_dong_zhen', label:'好冻 / 冻到震 / 寒到发抖', shortTag:'好冻冻到震',
        strong:['GD','HK','MO','GX','FJ','TW','HI'], medium:['JX'] },
      { id:'opt_dry_cold', label:'冷得直哆嗦 / 干冷刮脸', shortTag:'干冷刮脸',
        strong:['BJ','TJ','SX','SN','GS','QH','NX','XJ','XZ'], medium:['HE','NM'] },
    ],
  },
  {
    id:'q_stealth_dirty_word', category:'dialect', categoryLabel:'方言',
    text:'形容东西“很脏”，老家口语常说？',
    options:[
      { id:'opt_maitai', label:'埋汰 / 造得慌', shortTag:'说埋汰',
        strong:['LN','JL','HL','NM'], medium:['HE','TJ','BJ'] },
      { id:'opt_wocuo', label:'邋遢 / 龌龊 / 腌臜', shortTag:'邋遢龌龊',
        strong:['SH','JS','ZJ','AH','JX','FJ','TW','GD','HK','MO'], medium:['HB','HN'] },
      { id:'opt_zangxixi', label:'脏兮兮 / 灰扑扑 / 埋汰', shortTag:'脏兮兮灰扑扑',
        strong:['BJ','TJ','HE','SD','HA','SX','SN','GS','NX','XJ','QH','XZ'], medium:['NM'] },
      { id:'opt_quhei', label:'脏得很 / 黢黑 / 邋里邋遢', shortTag:'黢黑脏得很',
        strong:['SC','CQ','GZ','YN','HB','HN','GX','HI'], medium:['JX','SN'] },
    ],
  },

  // ---- Weak-province pair discriminators (zero place names!) ----
  {
    id:'q_pair_jl_hl_ln_food', category:'food', categoryLabel:'饮食',
    pairTargets:['JL','HL','LN'],
    text:'下面哪种特色小吃在老家最常见？',
    options:[
      { id:'opt_jl_food', label:'雪衣豆沙、煎粉、现压冷面配辣白菜', shortTag:'雪衣豆沙煎粉',
        strong:['JL'], medium:['HL','LN'] },
      { id:'opt_hl_food', label:'蒜香红肠、奶香老冰棍、杀猪菜、锅包肉', shortTag:'红肠老冰棍杀猪菜',
        strong:['HL'], medium:['JL','NM'] },
      { id:'opt_ln_food', label:'熏拌烤鸡架、老式焖子、炒蚬子、海肠捞饭', shortTag:'烤鸡架焖子蚬子',
        strong:['LN'], medium:['SD','TJ'] },
    ],
  },
  {
    id:'q_pair_jl_hl_ln_geo', category:'climate', categoryLabel:'气候',
    pairTargets:['JL','HL','LN'],
    text:'老家冬天的标志性景象更接近？',
    options:[
      { id:'opt_jl_rime', label:'漫天雾凇挂满树枝、林海温泉滑雪', shortTag:'雾凇温泉林海',
        strong:['JL'], medium:['HL'] },
      { id:'opt_hl_ice', label:'巨型彩灯冰雕、零下三十度泼水成冰', shortTag:'冰雕泼水成冰',
        strong:['HL'], medium:['NM','JL'] },
      { id:'opt_ln_port', label:'海边不封冻港口、丘陵老工业城', shortTag:'不冻港海滨丘陵',
        strong:['LN'], medium:['SD','TJ','HE'] },
    ],
  },
  {
    id:'q_pair_hi_gd_life', category:'food', categoryLabel:'饮食',
    pairTargets:['HI','GD','GX'],
    text:'老家街头最常见的下午茶或小吃？',
    options:[
      { id:'opt_hi_tea', label:'清补凉、老爸茶、斑斓糕、椰子饭配鸡油饭', shortTag:'清补凉老爸茶',
        strong:['HI'], medium:['GD','GX'] },
      { id:'opt_gd_tea', label:'双皮奶、云吞面、凉茶铺、烧腊煲仔饭', shortTag:'双皮奶凉茶煲仔饭',
        strong:['GD','HK','MO'], medium:['GX'] },
      { id:'opt_gx_tea', label:'酸嘢水果摊、老友粉、油茶、龟苓膏', shortTag:'酸嘢油茶龟苓膏',
        strong:['GX'], medium:['GD','HI'] },
    ],
  },
  {
    id:'q_pair_mo_hk_life', category:'food', categoryLabel:'饮食',
    pairTargets:['MO','HK','GD'],
    text:'街边烘焙或茶点里最常买哪种？',
    options:[
      { id:'opt_mo_tart', label:'猪扒包、焦糖葡式蛋挞、杏仁饼、木糠布丁', shortTag:'猪扒包杏仁饼木糠',
        strong:['MO'], medium:['HK','GD'] },
      { id:'opt_hk_bun', label:'丝袜奶茶、冰火菠萝油、鸡蛋仔、咖喱鱼蛋', shortTag:'丝袜奶茶菠萝油',
        strong:['HK'], medium:['MO','GD'] },
      { id:'opt_gd_dimsum', label:'拉肠粉、艇仔粥、姜撞奶、干炒牛河', shortTag:'拉肠粉姜撞奶',
        strong:['GD'], medium:['HK','MO','GX'] },
    ],
  },
  {
    id:'q_pair_nx_qh_gs_food', category:'food', categoryLabel:'饮食',
    pairTargets:['NX','QH','GS'],
    text:'老家最地道的传统美食组合？',
    options:[
      { id:'opt_nx_food', label:'手抓滩羊肉、蒿子面、八宝盖碗茶、辣糊糊', shortTag:'滩羊肉辣糊糊',
        strong:['NX'], medium:['GS','NM'] },
      { id:'opt_qh_food', label:'手工老酸奶、酿皮、牦牛肉干、羊杂碎汤', shortTag:'老酸奶牦牛肉干',
        strong:['QH'], medium:['XZ','GS'] },
      { id:'opt_gs_food', label:'清汤牛肉面、浆水面、灰豆子、洋芋搅团', shortTag:'浆水面灰豆子',
        strong:['GS'], medium:['NX','QH','SN'] },
    ],
  },
  {
    id:'q_pair_js_ah_vibe', category:'food', categoryLabel:'饮食',
    pairTargets:['JS','AH'],
    text:'老家早点或硬菜更常出现哪一组？',
    options:[
      { id:'opt_js_early', label:'锅盖面、蟹黄汤包、早茶烫干丝、甜口红烧', shortTag:'锅盖面烫干丝',
        strong:['JS'], medium:['SH'] },
      { id:'opt_ah_early', label:'臭鳜鱼、毛豆腐、格拉条、咸鲜老母鸡汤', shortTag:'臭鳜鱼格拉条',
        strong:['AH'], medium:['JX','HA'] },
    ],
  },
];
