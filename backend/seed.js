export const names = {
  BJ:'北京', TJ:'天津', HE:'河北', SX:'山西', NM:'内蒙古',
  LN:'辽宁', JL:'吉林', HL:'黑龙江',
  SH:'上海', JS:'江苏', ZJ:'浙江', AH:'安徽', FJ:'福建', JX:'江西', SD:'山东',
  HA:'河南', HB:'湖北', HN:'湖南',
  GD:'广东', GX:'广西', HI:'海南',
  CQ:'重庆', SC:'四川', GZ:'贵州', YN:'云南', XZ:'西藏',
  SN:'陕西', GS:'甘肃', QH:'青海', NX:'宁夏', XJ:'新疆',
  HK:'香港', MO:'澳门', TW:'台湾',
};

import { extraSeedQuestions } from './seedExtra.js';
import { pairSeedQuestions } from './seedPairs.js';
import { stealthSeedQuestions } from './seedStealth.js';

const ALL = Object.keys(names);

/**
 * 100 crisp, high-discrimination regional questions across all 34 Chinese provinces
 * (36 core + 64 extended in seedExtra.js).
 * Every (question, province) option prior is normalized to exactly 10.0 virtual people.
 */
const coreSeedQuestions = [
  // ==================== 饮食口味 (food) ====================
  {
    id:'q_doufunao', category:'food', categoryLabel:'饮食', text:'豆腐脑吃什么味？',
    options:[
      { id:'opt_salty', label:'咸口（卤汁 / 虾皮 / 榨菜）', shortTag:'咸口豆腐脑',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SD','HA','SN','GS','NX','QH','XJ','SH','JS','AH'], medium:['ZJ','HB'] },
      { id:'opt_sweet', label:'甜口（白糖 / 姜汁 / 桂花）', shortTag:'甜口豆花',
        strong:['GD','GX','HI','FJ','HK','MO','TW','ZJ'], medium:['JX','HN','JS','SH'] },
      { id:'opt_spicy', label:'麻辣 / 蘸水口', shortTag:'麻辣豆花',
        strong:['SC','CQ','GZ','YN'], medium:['HN','HB','JX','SN'] },
      { id:'opt_neutral', label:'很少吃 / 都行', shortTag:'口味随缘',
        strong:['XZ','QH','XJ'], medium:ALL },
    ],
  },
  {
    id:'q_spicy_level', category:'food', categoryLabel:'饮食', text:'平时吃辣的风格？',
    options:[
      { id:'opt_mala', label:'麻辣鲜香（花椒+红油）', shortTag:'麻辣派',
        strong:['SC','CQ'], medium:['GZ','YN','SN','HB'] },
      { id:'opt_ganla', label:'爆辣 / 鲜辣 / 酸辣（小米辣）', shortTag:'鲜辣酸辣',
        strong:['HN','JX','GZ','YN','GX'], medium:['HB','CQ','SC'] },
      { id:'opt_oil_spicy', label:'油泼辣子，重香不死辣', shortTag:'油泼辣子',
        strong:['SN','GS','NX','XJ','QH','SX','HA'], medium:['SD','HB','HE'] },
      { id:'opt_mild', label:'微辣点缀，家常偏咸鲜', shortTag:'咸鲜微辣',
        strong:['BJ','TJ','HE','LN','JL','HL','SD','AH','JS','NM','HB'], medium:['SH','ZJ','HA'] },
      { id:'opt_no_spicy', label:'几乎不吃辣，偏清淡鲜甜', shortTag:'清淡鲜甜',
        strong:['GD','FJ','ZJ','SH','HK','MO','TW','HI'], medium:['JS','GX'] },
    ],
  },
  {
    id:'q_staple_food', category:'food', categoryLabel:'饮食', text:'连吃三天不腻的主食？',
    options:[
      { id:'opt_rice', label:'大米饭', shortTag:'米饭派',
        strong:['GD','GX','HI','FJ','JX','HN','HB','ZJ','SH','JS','SC','CQ','GZ','YN','HK','MO','TW'], medium:['AH','LN','JL','HL'] },
      { id:'opt_noodles', label:'各种面条', shortTag:'面条控',
        strong:['SX','SN','GS','XJ','HA','QH','NX'], medium:['BJ','TJ','HE','SD','CQ','HB'] },
      { id:'opt_mantou', label:'馒头 / 大饼 / 饺子', shortTag:'馒头饺子',
        strong:['SD','HE','BJ','TJ','LN','JL','HL','NM','HA'], medium:['SX','SN','AH','JS'] },
      { id:'opt_rice_noodle', label:'米粉 / 米线 / 河粉', shortTag:'嗦粉派',
        strong:['GX','YN','HN','JX','GZ','GD','HI'], medium:['SC','CQ','FJ','HB'] },
    ],
  },
  {
    id:'q_breakfast', category:'food', categoryLabel:'饮食', text:'哪组早餐最有家乡味？',
    options:[
      { id:'opt_bf_canton', label:'早茶 / 肠粉 / 沙茶面', shortTag:'早茶肠粉',
        strong:['GD','HK','MO','FJ','HI'], medium:['GX','TW'] },
      { id:'opt_bf_wuhan_hunan', label:'热干面 / 拌粉 / 牛肉粉', shortTag:'热干面拌粉',
        strong:['HB','HN','JX','GZ'], medium:['CQ','SC','GX','YN'] },
      { id:'opt_bf_north', label:'煎饼果子 / 胡辣汤 / 豆腐脑油条', shortTag:'煎饼胡辣汤',
        strong:['TJ','BJ','HE','SD','HA','SX','NM','LN','JL','HL'], medium:['SN','AH'] },
      { id:'opt_bf_jiangnan', label:'小笼包 / 生煎 / 葱油拌面', shortTag:'生煎小笼包',
        strong:['SH','JS','ZJ','AH','TW'], medium:['FJ'] },
      { id:'opt_bf_west', label:'肉夹馍 / 牛肉面 / 小面 / 烤馕', shortTag:'肉夹馍小面',
        strong:['SN','GS','QH','NX','XJ','XZ','CQ','SC','YN'], medium:['GZ','NM'] },
    ],
  },
  {
    id:'q_zongzi', category:'food', categoryLabel:'饮食', text:'端午粽子最爱哪种？',
    options:[
      { id:'opt_meat', label:'鲜肉 / 蛋黄五花肉粽', shortTag:'鲜肉蛋黄粽',
        strong:['SH','JS','ZJ','AH','GD','FJ','GX','HI','HK','MO','TW','SC','CQ','JX','HN','HB'], medium:['YN','GZ'] },
      { id:'opt_sweet_date', label:'蜜枣 / 豆沙 / 白米蘸白糖', shortTag:'甜口蜜枣粽',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SD','HA','SN','GS','QH','NX','XJ'], medium:['AH','JS','HB'] },
      { id:'opt_alkali', label:'碱水粽 / 灰水粽', shortTag:'碱水灰水粽',
        strong:['GD','GX','FJ','JX','TW','HK','MO','GZ','YN'], medium:['ZJ','HN','SC'] },
    ],
  },
  {
    id:'q_hotpot_dip', category:'food', categoryLabel:'饮食', text:'吃火锅必调什么蘸料？',
    options:[
      { id:'opt_sesame', label:'麻酱 + 腐乳 + 韭菜花', shortTag:'麻酱蘸料',
        strong:['BJ','TJ','HE','NM','LN','JL','HL','SD','HA','SX'], medium:['SN','GS','NX','XJ'] },
      { id:'opt_oil_garlic', label:'香油 + 大量蒜泥 + 蚝油', shortTag:'香油蒜泥',
        strong:['SC','CQ'], medium:['GZ','YN','HB','HN','SN','SH','JS','ZJ'] },
      { id:'opt_shacha_soy', label:'沙茶酱 / 酱油小米辣 / 蒜蓉', shortTag:'沙茶酱油',
        strong:['GD','FJ','TW','HK','MO','HI','GX'], medium:['ZJ','SH','JX'] },
      { id:'opt_dry_zheergen', label:'干碟辣椒面 / 糊辣椒折耳根', shortTag:'干碟折耳根',
        strong:['GZ','YN','SC','CQ'], medium:['HN','GX','JX'] },
    ],
  },
  {
    id:'q_zheergen', category:'food', categoryLabel:'饮食', text:'对折耳根（鱼腥草）的态度？',
    options:[
      { id:'opt_love_z', label:'灵魂配菜！凉拌蘸水都爱', shortTag:'爱折耳根',
        strong:['GZ','YN','SC','CQ'], medium:['GX','HN','HB'] },
      { id:'opt_soup_z', label:'偶尔煲汤/喝凉茶用，不生吃', shortTag:'煲汤鱼腥草',
        strong:['GD','GX','FJ','JX','HN','HB','HI'], medium:['ZJ','TW'] },
      { id:'opt_hate_z', label:'完全吃不惯 / 没怎么见过', shortTag:'不吃折耳根',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SD','HA','SH','JS','ZJ','AH','SN','GS','QH','NX','XJ','XZ','HK','MO','TW'], medium:['HB'] },
    ],
  },
  {
    id:'q_sugar_veggie', category:'food', categoryLabel:'饮食', text:'家里炒青菜会放糖吗？',
    options:[
      { id:'opt_yes_sugar', label:'会放一点提鲜，甚至爱浓油赤酱', shortTag:'炒菜放糖',
        strong:['SH','JS','ZJ','TW'], medium:['AH','FJ','GD','HK','MO'] },
      { id:'opt_no_sugar', label:'基本不放，咸鲜或加蒜蓉/辣椒', shortTag:'炒菜不放糖',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SD','HA','HB','HN','JX','SC','CQ','GZ','YN','SN','GS','QH','NX','XJ','XZ','GX','HI'], medium:['GD','FJ','AH'] },
    ],
  },
  {
    id:'q_vinegar', category:'food', categoryLabel:'饮食', text:'家里吃面/饺子对醋的态度？',
    options:[
      { id:'opt_must_vinegar', label:'无醋不欢，老陈醋必须倒半碗', shortTag:'老陈醋重度',
        strong:['SX','SN','GS','NX'], medium:['HE','HA','TJ','BJ','SD','JS'] },
      { id:'opt_normal_vinegar', label:'吃饺子/包子蘸一点香醋米醋', shortTag:'正常蘸醋',
        strong:['JS','SH','ZJ','AH','BJ','TJ','HE','SD','HA','LN','JL','HL','NM','HB','SC','CQ','XJ','QH'], medium:['HN','JX','YN','GZ'] },
      { id:'opt_rare_vinegar', label:'很少放醋，更常蘸酱油或辣椒', shortTag:'少醋重酱油',
        strong:['GD','GX','HI','FJ','HK','MO','TW'], medium:['HN','JX','GZ','YN'] },
    ],
  },
  {
    id:'q_raw_garlic', category:'food', categoryLabel:'饮食', text:'吃面条或饺子配生大蒜吗？',
    options:[
      { id:'opt_yes_garlic', label:'必须就着生蒜瓣咬，越辣越香', shortTag:'吃面就大蒜',
        strong:['SD','HA','HE','SX','SN','BJ','TJ','LN','JL','HL','NM','GS','NX','XJ','QH'], medium:['AH','JS'] },
      { id:'opt_no_garlic', label:'只吃蒜泥/炒熟的蒜，不生咬', shortTag:'不生咬大蒜',
        strong:['SH','JS','ZJ','FJ','JX','HB','HN','GD','GX','HI','SC','CQ','GZ','YN','HK','MO','TW','XZ'], medium:['AH'] },
    ],
  },
  {
    id:'q_meat_pref', category:'food', categoryLabel:'饮食', text:'家里餐桌哪种肉出镜率最高？',
    options:[
      { id:'opt_beef_lamb', label:'牛羊肉（手把肉 / 烤串 / 炖羊肉）', shortTag:'牛羊肉为主',
        strong:['NM','XJ','XZ','QH','NX','GS'], medium:['SN','SX','BJ','TJ','YN'] },
      { id:'opt_seafood', label:'海鲜鱼虾蟹贝（白灼 / 清蒸）', shortTag:'海鲜日常',
        strong:['FJ','ZJ','GD','HI','SD','LN','SH','HK','MO','TW'], medium:['JS','GX','TJ'] },
      { id:'opt_pork_poultry', label:'猪肉 / 鸡鸭鹅（小炒 / 腊味 / 炖菜）', shortTag:'猪禽家常',
        strong:['SC','CQ','HN','HB','JX','GZ','YN','AH','HA','HE','SX','SN','JL','HL','JS','GX'], medium:['GD','BJ','SD','ZJ'] },
    ],
  },
  {
    id:'q_mooncake', category:'food', categoryLabel:'饮食', text:'中秋最亲切的月饼口味？',
    options:[
      { id:'opt_mc_canton', label:'莲蓉双黄 / 奶黄流心 / 冰皮', shortTag:'莲蓉双黄流心',
        strong:['GD','HK','MO','GX','HI','FJ','TW'], medium:['SH','ZJ','JS','HN','JX'] },
      { id:'opt_mc_su', label:'酥皮鲜肉榨菜 / 椒盐百果', shortTag:'酥皮鲜肉月饼',
        strong:['SH','JS','ZJ','AH'], medium:['FJ','JX'] },
      { id:'opt_mc_yun', label:'咸火腿 / 荞麦火腿月饼', shortTag:'火腿月饼',
        strong:['YN','GZ'], medium:['SC','CQ','GX'] },
      { id:'opt_mc_north', label:'五仁 / 枣泥 / 青红丝老式大月饼', shortTag:'五仁枣泥大月饼',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SD','HA','SN','GS','QH','NX','XJ'], medium:['AH','HB'] },
    ],
  },
  {
    id:'q_bbq_style', category:'food', categoryLabel:'饮食', text:'夜宵吃烧烤最习惯哪种？',
    options:[
      { id:'opt_bbq_db', label:'大油边 / 铁签小串 / 鸡架烤冷面', shortTag:'大油边鸡架',
        strong:['LN','JL','HL','NM'], medium:['BJ','TJ','HE'] },
      { id:'opt_bbq_zb', label:'小饼卷葱蘸料 / 烤腰子大蒜', shortTag:'小饼卷葱烤串',
        strong:['SD','HA','HE','BJ','TJ','JS','AH'], medium:['SX','SN'] },
      { id:'opt_bbq_nw', label:'红柳大串 / 烤包子 / 刷辣子孜然', shortTag:'红柳牛羊串',
        strong:['XJ','GS','NX','QH','SN','NM','SX'], medium:['XZ'] },
      { id:'opt_bbq_sw', label:'把把烧 / 烤脑花 / 烤苕皮豆干', shortTag:'把把烧烤苕皮',
        strong:['SC','CQ','GZ','YN','HN','HB'], medium:['JX','GX'] },
      { id:'opt_bbq_south', label:'炭烤生蚝 / 蜜汁烤翅 / 糖水配串', shortTag:'生蚝蜜汁串',
        strong:['GD','GX','HI','FJ','HK','MO','TW','ZJ','SH'], medium:['JS','JX'] },
    ],
  },

  // ==================== 方言与称呼 (dialect) ====================
  {
    id:'q_potato_name', category:'dialect', categoryLabel:'方言', text:'老家管马铃薯叫什么？',
    options:[
      { id:'opt_tudou', label:'土豆', shortTag:'叫土豆',
        strong:['BJ','TJ','HE','LN','JL','HL','SD','HA','SH','JS','ZJ','AH','HB','HN','JX','XJ'], medium:['GD','GX','FJ'] },
      { id:'opt_yangyu', label:'洋芋', shortTag:'叫洋芋',
        strong:['SC','CQ','YN','GZ','SN','GS','QH','NX'], medium:['HB','XZ','HN'] },
      { id:'opt_shanyao', label:'山药蛋 / 地蛋', shortTag:'山药蛋',
        strong:['SX','NM','SD','HE'], medium:['LN','JL','HL','HA'] },
      { id:'opt_shuzai', label:'薯仔 / 马铃薯', shortTag:'薯仔',
        strong:['GD','HK','MO','TW','FJ','HI'], medium:['GX'] },
    ],
  },
  {
    id:'q_grandma_name', category:'dialect', categoryLabel:'称呼', text:'妈妈的妈妈怎么叫？',
    options:[
      { id:'opt_laolao', label:'姥姥 / 姥娘', shortTag:'叫姥姥',
        strong:['BJ','TJ','HE','LN','JL','HL','SD','HA','NM'], medium:['SX','SN','AH','JS'] },
      { id:'opt_waipo', label:'外婆 / 阿婆', shortTag:'叫外婆',
        strong:['SH','JS','ZJ','AH','FJ','JX','HB','HN','GD','GX','HI','SC','CQ','GZ','YN','HK','MO','TW'], medium:['SN','GS'] },
      { id:'opt_popo_other', label:'婆婆 / 嘎婆 / 阿嬷 / 外奶奶', shortTag:'地方称谓',
        strong:['SC','CQ','TW','FJ','SX','SN','GS','NX','QH','XZ','XJ'], medium:['GD','YN','GZ'] },
    ],
  },
  {
    id:'q_corn_name', category:'dialect', categoryLabel:'方言', text:'老家管“玉米”叫什么？',
    options:[
      { id:'opt_baomi', label:'苞米', shortTag:'叫苞米',
        strong:['LN','JL','HL','NM'], medium:['HE','SD'] },
      { id:'opt_bangzi', label:'棒子 / 玉米棒子', shortTag:'叫棒子',
        strong:['BJ','TJ','HE','SD','HA'], medium:['SX','SN','AH'] },
      { id:'opt_baogu', label:'包谷', shortTag:'叫包谷',
        strong:['SC','CQ','GZ','YN','HB','HN','SN','GS','GX'], medium:['JX','AH'] },
      { id:'opt_yumi', label:'玉米 / 粟米 / 番麦', shortTag:'玉米粟米',
        strong:['GD','HK','MO','FJ','TW','HI','SH','JS','ZJ','JX','XJ','QH','NX','XZ','SX'], medium:['AH','HN'] },
    ],
  },
  {
    id:'q_chat_word', category:'dialect', categoryLabel:'方言', text:'老家管“聊天”怎么说？',
    options:[
      { id:'opt_laoke', label:'唠嗑 / 唠家常', shortTag:'唠嗑',
        strong:['LN','JL','HL','NM','HE'], medium:['BJ','TJ','SD'] },
      { id:'opt_kan', label:'侃大山 / 聊闲天 / 拉呱', shortTag:'侃大山拉呱',
        strong:['BJ','TJ','SD','HA','HE','SX','SN','GS','NX','QH','XJ'], medium:['AH','JS'] },
      { id:'opt_longmen', label:'摆龙门阵 / 吹壳子 / 策', shortTag:'摆龙门阵',
        strong:['SC','CQ','GZ','YN','HN','HB'], medium:['SN','GX'] },
      { id:'opt_gashanhu', label:'嘎讪胡 / 讲空话 / 谈天', shortTag:'嘎讪胡',
        strong:['SH','JS','ZJ','AH'], medium:['JX','FJ'] },
      { id:'opt_chuishui', label:'倾计 / 吹水 / 讲古 / 泡茶聊天', shortTag:'倾计吹水',
        strong:['GD','HK','MO','GX','HI','FJ','TW'], medium:['JX'] },
    ],
  },
  {
    id:'q_longjohns', category:'dialect', categoryLabel:'方言', text:'冬天穿的贴身长裤叫什么？',
    options:[
      { id:'opt_qiuku', label:'秋裤 / 衬裤', shortTag:'叫秋裤',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SD','HA','SN','GS','QH','NX','XJ','HB','HN','SC','CQ','GZ','YN','GD','GX','FJ'], medium:['AH','JX'] },
      { id:'opt_mianmaoku', label:'棉毛裤', shortTag:'叫棉毛裤',
        strong:['SH','JS','ZJ','AH'], medium:['JX','FJ'] },
      { id:'opt_no_need', label:'卫生裤 / 几乎不穿', shortTag:'几乎不穿',
        strong:['GD','HI','HK','MO','TW','GX','FJ'], medium:['YN'] },
    ],
  },
  {
    id:'q_slang_word', category:'dialect', categoryLabel:'方言', text:'哪个口头禅最常听见？',
    options:[
      { id:'opt_slang_db', label:'干哈呀 / 整点 / 杠杠的', shortTag:'东北话',
        strong:['LN','JL','HL','NM'], medium:['HE','TJ'] },
      { id:'opt_slang_sw', label:'要得 / 巴适 / 搞啥子', shortTag:'西南官话',
        strong:['SC','CQ','GZ','YN'], medium:['HB','HN','SN'] },
      { id:'opt_slang_yue', label:'唔该 / 靓仔 / 顶唔顺', shortTag:'粤语圈',
        strong:['GD','HK','MO','GX'], medium:['HI'] },
      { id:'opt_slang_wu', label:'侬好 / 灵光 / 晓得伐', shortTag:'吴语圈',
        strong:['SH','ZJ','JS'], medium:['AH'] },
      { id:'opt_slang_zhongyuan', label:'中 / 俺们 / 咋弄 / 聊咋咧', shortTag:'中原关中话',
        strong:['HA','SD','SN','SX','HE','GS','AH','BJ','TJ'], medium:['NX','QH','XJ'] },
      { id:'opt_slang_other', label:'以上都不太像', shortTag:'其他方言',
        strong:['FJ','TW','HN','JX','HI','XZ','XJ','HB'], medium:['GX','GD','QH','NX'] },
    ],
  },
  {
    id:'q_pronunciation', category:'dialect', categoryLabel:'方言', text:'老家方言容易混淆哪组音？',
    options:[
      { id:'opt_nl_hf', label:'n / l 不分，或者 h / f 不分', shortTag:'n/l 或 h/f 不分',
        strong:['HN','HB','SC','CQ','GZ','YN','JX','AH','JS','FJ','GX'], medium:['GD','ZJ'] },
      { id:'opt_flat_tongue', label:'平翘舌（z/zh）不太分', shortTag:'平翘舌不分',
        strong:['GD','FJ','TW','HK','MO','SH','ZJ','JS','HI','GX','YN','SC','CQ'], medium:['HN','JX','HB'] },
      { id:'opt_erhua', label:'卷舌儿化音重，平翘分得很清', shortTag:'儿化音重',
        strong:['BJ','TJ','HE','LN','JL','HL','SD','HA','NM','SX','SN'], medium:['GS','NX','XJ'] },
      { id:'opt_tone_distinct', label:'入声/多声调，外地人完全听不懂', shortTag:'多声调方言',
        strong:['GD','FJ','ZJ','SH','HK','MO','TW','HI','JX','GX'], medium:['JS','HN','SX'] },
    ],
  },
  {
    id:'q_bike_name', category:'dialect', categoryLabel:'方言', text:'老家平时管“自行车”叫？',
    options:[
      { id:'opt_zixingche', label:'自行车', shortTag:'自行车',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SD','HA','SN','GS','QH','NX','XJ','HB','HN','SC','CQ','GZ','YN','AH','JS'], medium:['SH','ZJ'] },
      { id:'opt_danche', label:'单车', shortTag:'叫单车',
        strong:['GD','GX','HI','HK','MO'], medium:['FJ','HN','JX','SC'] },
      { id:'opt_jiaotache', label:'脚踏车 / 铁马', shortTag:'脚踏车',
        strong:['SH','ZJ','JS','FJ','TW'], medium:['AH','JX'] },
      { id:'opt_yangche', label:'洋车 / 车子', shortTag:'洋车',
        strong:['HA','SD','HE','SX','SN'], medium:['AH','JS'] },
    ],
  },
  {
    id:'q_tomato_name', category:'dialect', categoryLabel:'方言', text:'炒鸡蛋配的红色蔬果叫？',
    options:[
      { id:'opt_xihongshi', label:'西红柿', shortTag:'西红柿',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SD','HA','SN','GS','QH','NX','XJ','AH','HB','HN','JX'], medium:['JS','SC'] },
      { id:'opt_fanqie', label:'番茄', shortTag:'叫番茄',
        strong:['GD','GX','HI','FJ','SH','ZJ','JS','SC','CQ','GZ','YN','HK','MO','TW'], medium:['HB','HN','JX'] },
      { id:'opt_yangshizi', label:'洋柿子 / 毛秀才', shortTag:'洋柿子',
        strong:['LN','JL','HL','NM','HE','SD','YN','GZ'], medium:['HA','SX'] },
    ],
  },

  // ==================== 气候体感 (climate) ====================
  {
    id:'q_winter_heat', category:'climate', categoryLabel:'气候', text:'冬天在家怎么取暖？',
    options:[
      { id:'opt_central', label:'集中供暖，屋里穿短袖', shortTag:'集中供暖',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SD','SN','GS','QH','NX','XJ'], medium:['HA','XZ'] },
      { id:'opt_damp_cold', label:'空调 / 烤火，室内湿冷', shortTag:'湿冷硬扛',
        strong:['SH','JS','ZJ','AH','JX','HB','HN','SC','CQ','GZ'], medium:['HA','FJ'] },
      { id:'opt_warm_winter', label:'不太冷，羽绒服很少穿', shortTag:'暖冬地区',
        strong:['GD','GX','HI','YN','HK','MO','TW','FJ'], medium:['GZ'] },
    ],
  },
  {
    id:'q_cockroach', category:'climate', categoryLabel:'气候', text:'老家的蟑螂有多大？',
    options:[
      { id:'opt_flying_boss', label:'巴掌大，还会飞', shortTag:'巨型会飞',
        strong:['GD','GX','HI','FJ','HK','MO','TW'], medium:['ZJ','JX','HN'] },
      { id:'opt_small_bug', label:'很小一只 / 很少见', shortTag:'迷你罕见',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SD','HA','SN','GS','QH','NX','XJ','XZ'], medium:['JS','AH','SH','SC'] },
      { id:'opt_medium_bug', label:'中等个头，偶尔出现', shortTag:'中等常见',
        strong:['SH','JS','ZJ','AH','HB','HN','JX','SC','CQ','GZ','YN'], medium:['HA','SD'] },
    ],
  },
  {
    id:'q_weather_pain', category:'climate', categoryLabel:'气候', text:'哪种天气最让你头疼？',
    options:[
      { id:'opt_huinantian', label:'回南天 / 梅雨季，到处潮湿', shortTag:'回南天梅雨',
        strong:['GD','GX','HI','FJ','HK','MO','TW','ZJ','SH','JS','JX','HN'], medium:['AH','HB'] },
      { id:'opt_dry_sand', label:'大风干燥 / 沙尘暴 / 静电', shortTag:'干燥大风',
        strong:['BJ','TJ','HE','SX','NM','SN','GS','NX','QH','XJ','HA','SD'], medium:['LN','XZ'] },
      { id:'opt_heavy_snow', label:'暴雪 + 零下二三十度', shortTag:'极寒暴雪',
        strong:['HL','JL','LN','NM','XJ','QH','XZ'], medium:['HE','GS'] },
      { id:'opt_cloud_uv', label:'常年阴天少太阳 / 高原强紫外线', shortTag:'阴天或强光',
        strong:['SC','CQ','GZ','YN','XZ'], medium:['QH','HB'] },
    ],
  },
  {
    id:'q_typhoon', category:'climate', categoryLabel:'气候', text:'台风天停课停工常见吗？',
    options:[
      { id:'opt_often_typhoon', label:'几乎每年都有，窗户贴米字胶带', shortTag:'台风常客',
        strong:['GD','FJ','HI','ZJ','TW','HK','MO','GX'], medium:['SH','JS'] },
      { id:'opt_rare_typhoon', label:'偶尔外围下大雨，很少停课', shortTag:'偶遇台风雨',
        strong:['SH','JS','AH','JX','SD','LN','HN'], medium:['HB','ZJ'] },
      { id:'opt_never_typhoon', label:'内陆地区，基本没见过台风', shortTag:'内陆无台风',
        strong:['BJ','TJ','HE','SX','NM','JL','HL','HA','HB','SC','CQ','GZ','YN','XZ','SN','GS','QH','NX','XJ'], medium:['HN','AH'] },
    ],
  },
  {
    id:'q_sunset_time', category:'climate', categoryLabel:'气候', text:'夏天晚上天黑的时间？',
    options:[
      { id:'opt_late_sunset', label:'晚上 9 点甚至 10 点天还亮', shortTag:'极晚日落',
        strong:['XJ','XZ','QH','GS'], medium:['YN','SC','NX'] },
      { id:'opt_early_sunset', label:'冬天下午 4 点多就全黑了', shortTag:'冬日极早天黑',
        strong:['HL','JL','LN','NM'], medium:['BJ','TJ','HE','SD'] },
      { id:'opt_normal_sunset', label:'夏天 7 点多黑，冬天 5–6 点黑', shortTag:'常规日落',
        strong:['BJ','TJ','HE','SX','SH','JS','ZJ','AH','FJ','JX','SD','HA','HB','HN','GD','GX','HI','CQ','SC','GZ','YN','SN','HK','MO','TW'], medium:['NX','GS'] },
    ],
  },

  // ==================== 生活习惯 (habit) ====================
  {
    id:'q_soup_habit', category:'habit', categoryLabel:'习惯', text:'家里吃饭怎么喝汤？',
    options:[
      { id:'opt_canton_soup', label:'饭前先喝老火靓汤', shortTag:'老火靓汤',
        strong:['GD','HK','MO','GX','HI'], medium:['FJ'] },
      { id:'opt_stew_soup', label:'炖汤 / 蛋花汤配米饭', shortTag:'炖汤配饭',
        strong:['FJ','JX','ZJ','SH','JS','HB','HN','SC','CQ','AH','TW'], medium:['GZ','YN'] },
      { id:'opt_noodle_soup', label:'面汤 / 疙瘩汤 / 羊汤胡辣汤', shortTag:'面汤胡辣汤',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SD','HA','SN','GS','QH','NX','XJ'], medium:['XZ'] },
    ],
  },
  {
    id:'q_bathhouse', category:'habit', categoryLabel:'习惯', text:'去公共澡堂搓澡吗？',
    options:[
      { id:'opt_love_bath', label:'太爱了，泡澡搓背是标配', shortTag:'洗浴文化',
        strong:['LN','JL','HL','NM','TJ','BJ','HE','SD'], medium:['SX','HA','JS'] },
      { id:'opt_heard_it', label:'偶尔去，冬天泡一下挺舒服', shortTag:'偶尔去澡堂',
        strong:['HA','JS','AH','SN','SX','GS','NX','QH','XJ'], medium:['BJ','SD','HB','SH'] },
      { id:'opt_shocked', label:'接受不了，必须单独隔间', shortTag:'独立淋浴',
        strong:['GD','GX','HI','FJ','ZJ','SH','JX','HN','HB','SC','CQ','GZ','YN','HK','MO','TW'], medium:['XZ'] },
    ],
  },
  {
    id:'q_market_buy', category:'habit', categoryLabel:'习惯', text:'老家买菜一般怎么买？',
    options:[
      { id:'opt_buy_piece', label:'按根按两买，老板还帮切', shortTag:'精细单买',
        strong:['GD','SH','JS','ZJ','FJ','GX','HI','HK','MO','TW','SC','CQ','HB','HN','JX'], medium:['AH','YN','GZ'] },
      { id:'opt_buy_bulk', label:'按捆按袋囤，水果论箱拎', shortTag:'论捆囤菜',
        strong:['LN','JL','HL','BJ','TJ','HE','NM','SD','SX','HA','SN','GS','XJ','NX','QH'], medium:['XZ'] },
    ],
  },
  {
    id:'q_wash_dishes', category:'habit', categoryLabel:'习惯', text:'下馆子开吃前会用茶水烫碗吗？',
    options:[
      { id:'opt_yes_scald', label:'条件反射，必须先烫一遍餐具', shortTag:'餐前烫碗',
        strong:['GD','HK','MO','GX','HI','FJ'], medium:['TW','JX','HN'] },
      { id:'opt_no_scald', label:'很少烫，拆开塑封直接吃', shortTag:'直接开吃',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SD','HA','SH','JS','ZJ','AH','HB','SC','CQ','GZ','YN','SN','GS','QH','NX','XJ','XZ'], medium:['HN','JX'] },
    ],
  },
  {
    id:'q_direction', category:'memory', categoryLabel:'日常', text:'给陌生人怎么指路？',
    options:[
      { id:'opt_nesw', label:'东南西北', shortTag:'东南西北',
        strong:['BJ','TJ','SD','HA','HE','LN','JL','HL','SN','SX','NM','GS','NX','XJ'], medium:['JS','AH'] },
      { id:'opt_lr', label:'前后左右', shortTag:'前后左右',
        strong:['SH','ZJ','JS','GD','GX','HI','FJ','JX','HB','HN','SC','CQ','GZ','YN','HK','MO','TW'], medium:['AH','QH','XZ'] },
    ],
  },

  // ==================== 节庆与日常 (festival / memory) ====================
  {
    id:'q_spring_festival', category:'festival', categoryLabel:'节庆', text:'除夕夜必吃什么？',
    options:[
      { id:'opt_dumpling', label:'包饺子', shortTag:'除夕饺子',
        strong:['BJ','TJ','HE','SX','NM','LN','JL','HL','SD','HA','SN','GS','QH','NX','XJ'], medium:['AH','JS'] },
      { id:'opt_niangao_tangyuan', label:'年糕 / 八宝饭 / 汤圆', shortTag:'年糕汤圆',
        strong:['SH','JS','ZJ','AH','HB','JX'], medium:['FJ','HN','TW'] },
      { id:'opt_chicken_fish', label:'白切鸡 / 盆菜 / 佛跳墙', shortTag:'白切鸡海鲜',
        strong:['GD','GX','HI','FJ','HK','MO','TW'], medium:['ZJ'] },
      { id:'opt_hotpot_sausage', label:'香肠腊肉 / 火锅 / 扣肉', shortTag:'腊肉火锅',
        strong:['SC','CQ','GZ','YN','HN','HB'], medium:['JX','GX','XZ'] },
    ],
  },
  {
    id:'q_red_packet', category:'festival', categoryLabel:'节庆', text:'过年给普通亲戚小孩红包？',
    options:[
      { id:'opt_small_rp', label:'5–50 元讨个好彩头（利是）', shortTag:'小额利是',
        strong:['GD','HK','MO','GX','HI'], medium:['FJ','TW'] },
      { id:'opt_mid_rp', label:'100–200 元比较常见', shortTag:'百元红包',
        strong:['SC','CQ','GZ','YN','HB','HN','HA','SD','HE','SX','SN','GS','QH','NX','XJ','LN','JL','HL','NM','AH','JX'], medium:['BJ','TJ'] },
      { id:'opt_big_rp', label:'经常 500 起步，甚至上千', shortTag:'大额压岁钱',
        strong:['FJ','ZJ','JS','SH','BJ','TJ','TW'], medium:['SD','JX','AH'] },
    ],
  },
  {
    id:'q_drink_tea', category:'memory', categoryLabel:'日常', text:'老家平时常喝什么茶饮？',
    options:[
      { id:'opt_gongfu_tea', label:'功夫茶 / 铁观音 / 凉茶', shortTag:'功夫茶凉茶',
        strong:['FJ','GD','TW','HK','MO','GX','HI'], medium:['ZJ'] },
      { id:'opt_green_tea', label:'绿茶 / 茉莉花茶 / 盖碗茶', shortTag:'绿茶盖碗茶',
        strong:['ZJ','AH','JS','SC','CQ','BJ','TJ','HB','HN','JX','SH'], medium:['SD','HA'] },
      { id:'opt_milk_tea', label:'咸奶茶 / 酥油茶 / 三炮台 / 普洱', shortTag:'奶茶酥油茶',
        strong:['NM','XZ','XJ','QH','NX','GS','YN'], medium:['SN','GZ'] },
      { id:'opt_plain_water', label:'白开水 / 啤酒为主', shortTag:'白水啤酒',
        strong:['LN','JL','HL','SD','HE','HA','SX','SN'], medium:['BJ','TJ'] },
    ],
  },
  {
    id:'q_terrain', category:'memory', categoryLabel:'日常', text:'老家周边地貌最接近哪种？',
    options:[
      { id:'opt_plain', label:'一马平川的大平原', shortTag:'辽阔平原',
        strong:['HA','HE','SD','BJ','TJ','JS','SH','AH','HL','JL','LN'], medium:['HB'] },
      { id:'opt_mountain', label:'出门见山，坡多弯多', shortTag:'山城丘陵',
        strong:['CQ','GZ','YN','SC','FJ','JX','HN','GX','ZJ','SX','SN','GS','TW'], medium:['GD','HB','AH'] },
      { id:'opt_coast', label:'靠海，去海边吹风很方便', shortTag:'海滨城市',
        strong:['HI','FJ','GD','ZJ','SD','LN','HK','MO','TW','SH'], medium:['JS','GX','TJ'] },
      { id:'opt_plateau', label:'高原 / 草原 / 戈壁雪山', shortTag:'高原草原',
        strong:['XZ','QH','XJ','NM','GS','NX','YN'], medium:['SC','SN'] },
    ],
  },
  {
    id:'q_mahjong', category:'memory', categoryLabel:'日常', text:'亲戚聚会打牌最常玩什么？',
    options:[
      { id:'opt_mj_blood', label:'血战到底 / 捉鸡麻将 / 跑得快', shortTag:'血战麻将',
        strong:['SC','CQ','GZ','YN','HN','HB'], medium:['SN','GX'] },
      { id:'opt_guandan', label:'掼蛋 / 斗地主 / 升级', shortTag:'掼蛋扑克',
        strong:['JS','AH','SH','ZJ','BJ','TJ','SD','HE','HA'], medium:['JX','LN'] },
      { id:'opt_gd_mj', label:'推倒胡 / 鸡平胡 / 十三水', shortTag:'推倒胡十三水',
        strong:['GD','HK','MO','FJ','TW','GX','HI'], medium:['ZJ'] },
      { id:'opt_north_mj', label:'保皇 / 够级 / 刨幺 / 推倒和', shortTag:'保皇够级刨幺',
        strong:['LN','JL','HL','SD','NM','HE','SX','SN','GS','XJ'], medium:['BJ','TJ','HA'] },
    ],
  },
];

export const seedQuestions = [...coreSeedQuestions, ...extraSeedQuestions, ...pairSeedQuestions, ...stealthSeedQuestions];
