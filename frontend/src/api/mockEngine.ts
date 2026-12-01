import { PROVINCES, getProvinceName } from '../data/provinces';
import type {
  AnswerQuestionResponse,
  CandidateProvince,
  ContributeQuestionRequest,
  ContributeQuestionResponse,
  CreateSessionResponse,
  DecisiveClue,
  QuestionCategory,
  QuestionDTO,
  StatsResponse,
  SubmitFeedbackResponse,
} from '../types/game';

interface MockOptionDef {
  id: string;
  label: string;
  shortTag: string;
  impactNote: string;
  /** Province codes with strong affinity (higher virtual prior count) */
  strong: string[];
  /** Province codes with moderate affinity */
  medium?: string[];
}

interface MockQuestionDef {
  id: string;
  category: QuestionCategory;
  categoryLabel: string;
  text: string;
  options: MockOptionDef[];
}

const ALL_CODES = PROVINCES.map((p) => p.code);

const SEED_QUESTIONS: MockQuestionDef[] = [
  {
    id: 'q_doufunao',
    category: 'food',
    categoryLabel: '饮食',
    text: '豆腐脑吃什么味？',
    options: [
      {
        id: 'opt_salty',
        label: '咸口（卤汁 / 虾皮 / 榨菜）',
        shortTag: '咸口豆腐脑',
        impactNote: '偏向北方及部分华东',
        strong: ['BJ', 'TJ', 'HE', 'SX', 'NM', 'LN', 'JL', 'HL', 'SD', 'HA', 'SN', 'GS', 'NX', 'QH', 'XJ', 'SH', 'JS', 'AH'],
        medium: ['ZJ', 'HB'],
      },
      {
        id: 'opt_sweet',
        label: '甜口（白糖 / 姜汁 / 桂花）',
        shortTag: '甜口豆花',
        impactNote: '偏向华南及东南沿海',
        strong: ['GD', 'GX', 'HI', 'FJ', 'HK', 'MO', 'TW', 'ZJ'],
        medium: ['JX', 'HN', 'JS', 'SH'],
      },
      {
        id: 'opt_spicy',
        label: '麻辣 / 蘸水口',
        shortTag: '麻辣豆花',
        impactNote: '偏向云贵川渝',
        strong: ['SC', 'CQ', 'GZ', 'YN'],
        medium: ['HN', 'HB', 'JX', 'SN'],
      },
      {
        id: 'opt_neutral',
        label: '很少吃 / 都行',
        shortTag: '口味随缘',
        impactNote: '地域偏向较弱',
        strong: ['XZ', 'QH', 'XJ'],
        medium: ALL_CODES,
      },
    ],
  },
  {
    id: 'q_winter_heat',
    category: 'climate',
    categoryLabel: '气候',
    text: '冬天在家怎么取暖？',
    options: [
      {
        id: 'opt_central',
        label: '集中供暖，屋里穿短袖',
        shortTag: '集中供暖',
        impactNote: '指向北方供暖区',
        strong: ['BJ', 'TJ', 'HE', 'SX', 'NM', 'LN', 'JL', 'HL', 'SD', 'SN', 'GS', 'QH', 'NX', 'XJ'],
        medium: ['HA', 'XZ'],
      },
      {
        id: 'opt_damp_cold',
        label: '空调 / 烤火，室内湿冷',
        shortTag: '湿冷硬扛',
        impactNote: '指向长江流域及江南',
        strong: ['SH', 'JS', 'ZJ', 'AH', 'JX', 'HB', 'HN', 'SC', 'CQ', 'GZ'],
        medium: ['HA', 'FJ'],
      },
      {
        id: 'opt_warm_winter',
        label: '不太冷，羽绒服很少穿',
        shortTag: '暖冬地区',
        impactNote: '指向华南、云南及港澳台',
        strong: ['GD', 'GX', 'HI', 'YN', 'HK', 'MO', 'TW', 'FJ'],
        medium: ['GZ'],
      },
    ],
  },
  {
    id: 'q_spicy_level',
    category: 'food',
    categoryLabel: '饮食',
    text: '平时吃辣的程度？',
    options: [
      {
        id: 'opt_extreme_spicy',
        label: '无辣不欢，微辣等于没放',
        shortTag: '重辣派',
        impactNote: '指向湘赣川渝黔',
        strong: ['HN', 'JX', 'CQ', 'SC', 'GZ'],
        medium: ['HB', 'YN', 'SN', 'GX'],
      },
      {
        id: 'opt_oil_spicy',
        label: '爱吃油泼辣子，香辣为主',
        shortTag: '油泼辣子',
        impactNote: '指向西北及中原',
        strong: ['SN', 'GS', 'NX', 'XJ', 'QH', 'SX', 'HA'],
        medium: ['SC', 'HB', 'SD'],
      },
      {
        id: 'opt_mild',
        label: '能吃微辣，平时咸鲜为主',
        shortTag: '咸鲜微辣',
        impactNote: '指向华北、东北、华东',
        strong: ['BJ', 'TJ', 'HE', 'LN', 'JL', 'HL', 'SD', 'AH', 'JS', 'NM', 'HB'],
        medium: ['SH', 'ZJ', 'HA'],
      },
      {
        id: 'opt_no_spicy',
        label: '几乎不吃辣，偏清淡鲜甜',
        shortTag: '清淡鲜甜',
        impactNote: '指向粤闽浙沪及港澳台',
        strong: ['GD', 'FJ', 'ZJ', 'SH', 'HK', 'MO', 'TW', 'HI'],
        medium: ['JS', 'GX'],
      },
    ],
  },
  {
    id: 'q_potato_name',
    category: 'dialect',
    categoryLabel: '方言',
    text: '老家管马铃薯叫什么？',
    options: [
      {
        id: 'opt_tudou',
        label: '土豆',
        shortTag: '叫土豆',
        impactNote: '常见于华北、东北、华东、华中',
        strong: ['BJ', 'TJ', 'HE', 'LN', 'JL', 'HL', 'SD', 'HA', 'SH', 'JS', 'ZJ', 'AH', 'HB', 'HN', 'JX', 'XJ'],
        medium: ['GD', 'GX', 'FJ'],
      },
      {
        id: 'opt_yangyu',
        label: '洋芋',
        shortTag: '叫洋芋',
        impactNote: '指向西南及陕甘宁青',
        strong: ['SC', 'CQ', 'YN', 'GZ', 'SN', 'GS', 'QH', 'NX'],
        medium: ['HB', 'XZ', 'HN'],
      },
      {
        id: 'opt_shanyao',
        label: '山药蛋 / 地蛋',
        shortTag: '山药蛋',
        impactNote: '指向山西、内蒙、胶东等',
        strong: ['SX', 'NM', 'SD', 'HE'],
        medium: ['LN', 'JL', 'HL', 'HA'],
      },
      {
        id: 'opt_shuzai',
        label: '薯仔 / 马铃薯',
        shortTag: '薯仔',
        impactNote: '指向粤港澳及闽台',
        strong: ['GD', 'HK', 'MO', 'TW', 'FJ', 'HI'],
        medium: ['GX'],
      },
    ],
  },
  {
    id: 'q_grandma_name',
    category: 'dialect',
    categoryLabel: '称呼',
    text: '妈妈的妈妈怎么叫？',
    options: [
      {
        id: 'opt_laolao',
        label: '姥姥 / 姥娘',
        shortTag: '叫姥姥',
        impactNote: '指向华北、东北、鲁豫',
        strong: ['BJ', 'TJ', 'HE', 'LN', 'JL', 'HL', 'SD', 'HA', 'NM'],
        medium: ['SX', 'SN', 'AH', 'JS'],
      },
      {
        id: 'opt_waipo',
        label: '外婆 / 阿婆',
        shortTag: '叫外婆',
        impactNote: '指向南方大部',
        strong: ['SH', 'JS', 'ZJ', 'AH', 'FJ', 'JX', 'HB', 'HN', 'GD', 'GX', 'HI', 'SC', 'CQ', 'GZ', 'YN', 'HK', 'MO', 'TW'],
        medium: ['SN', 'GS'],
      },
      {
        id: 'opt_popo_other',
        label: '婆婆 / 嘎婆 / 阿嬷 / 外奶奶',
        shortTag: '地方称谓',
        impactNote: '指向川渝、闽台、晋陕等',
        strong: ['SC', 'CQ', 'TW', 'FJ', 'SX', 'SN', 'GS', 'NX', 'QH', 'XZ', 'XJ'],
        medium: ['GD', 'YN', 'GZ'],
      },
    ],
  },
  {
    id: 'q_soup_habit',
    category: 'habit',
    categoryLabel: '习惯',
    text: '家里吃饭怎么喝汤？',
    options: [
      {
        id: 'opt_canton_soup',
        label: '饭前先喝老火靓汤',
        shortTag: '老火靓汤',
        impactNote: '指向粤港澳、桂琼',
        strong: ['GD', 'HK', 'MO', 'GX', 'HI'],
        medium: ['FJ'],
      },
      {
        id: 'opt_stew_soup',
        label: '炖汤 / 蛋花汤配米饭',
        shortTag: '炖汤配饭',
        impactNote: '指向闽赣江浙沪、两湖西南',
        strong: ['FJ', 'JX', 'ZJ', 'SH', 'JS', 'HB', 'HN', 'SC', 'CQ', 'AH', 'TW'],
        medium: ['GZ', 'YN'],
      },
      {
        id: 'opt_noodle_soup',
        label: '面汤 / 疙瘩汤 / 羊汤胡辣汤',
        shortTag: '面汤胡辣汤',
        impactNote: '指向北方及西北中原',
        strong: ['BJ', 'TJ', 'HE', 'SX', 'NM', 'LN', 'JL', 'HL', 'SD', 'HA', 'SN', 'GS', 'QH', 'NX', 'XJ'],
        medium: ['XZ'],
      },
    ],
  },
  {
    id: 'q_staple_food',
    category: 'food',
    categoryLabel: '饮食',
    text: '连吃三天不腻的主食？',
    options: [
      {
        id: 'opt_rice',
        label: '大米饭',
        shortTag: '米饭派',
        impactNote: '指向南方及东北',
        strong: ['GD', 'GX', 'HI', 'FJ', 'JX', 'HN', 'HB', 'ZJ', 'SH', 'JS', 'SC', 'CQ', 'GZ', 'YN', 'HK', 'MO', 'TW'],
        medium: ['AH', 'LN', 'JL', 'HL'],
      },
      {
        id: 'opt_noodles',
        label: '各种面条',
        shortTag: '面条控',
        impactNote: '指向晋陕甘新豫',
        strong: ['SX', 'SN', 'GS', 'XJ', 'HA', 'QH', 'NX'],
        medium: ['BJ', 'TJ', 'HE', 'SD', 'CQ', 'HB'],
      },
      {
        id: 'opt_mantou',
        label: '馒头 / 大饼 / 饺子',
        shortTag: '馒头饺子',
        impactNote: '指向鲁冀东北京津蒙',
        strong: ['SD', 'HE', 'BJ', 'TJ', 'LN', 'JL', 'HL', 'NM', 'HA'],
        medium: ['SX', 'SN', 'AH', 'JS'],
      },
      {
        id: 'opt_rice_noodle',
        label: '米粉 / 米线 / 河粉',
        shortTag: '嗦粉派',
        impactNote: '指向桂滇湘赣黔粤',
        strong: ['GX', 'YN', 'HN', 'JX', 'GZ', 'GD', 'HI'],
        medium: ['SC', 'CQ', 'FJ', 'HB'],
      },
    ],
  },
  {
    id: 'q_cockroach',
    category: 'climate',
    categoryLabel: '气候',
    text: '老家的蟑螂有多大？',
    options: [
      {
        id: 'opt_flying_boss',
        label: '巴掌大，还会飞',
        shortTag: '巨型会飞',
        impactNote: '指向华南、福建、港澳台',
        strong: ['GD', 'GX', 'HI', 'FJ', 'HK', 'MO', 'TW'],
        medium: ['ZJ', 'JX', 'HN'],
      },
      {
        id: 'opt_small_bug',
        label: '很小一只 / 很少见',
        shortTag: '迷你罕见',
        impactNote: '指向北方及西北高原',
        strong: ['BJ', 'TJ', 'HE', 'SX', 'NM', 'LN', 'JL', 'HL', 'SD', 'HA', 'SN', 'GS', 'QH', 'NX', 'XJ', 'XZ'],
        medium: ['JS', 'AH', 'SH', 'SC'],
      },
      {
        id: 'opt_medium_bug',
        label: '中等个头，偶尔出现',
        shortTag: '中等常见',
        impactNote: '指向华东、华中、西南',
        strong: ['SH', 'JS', 'ZJ', 'AH', 'HB', 'HN', 'JX', 'SC', 'CQ', 'GZ', 'YN'],
        medium: ['HA', 'SD'],
      },
    ],
  },
  {
    id: 'q_bathhouse',
    category: 'habit',
    categoryLabel: '习惯',
    text: '去公共澡堂搓澡吗？',
    options: [
      {
        id: 'opt_love_bath',
        label: '太爱了，泡澡搓背是标配',
        shortTag: '洗浴文化',
        impactNote: '指向东北及华北',
        strong: ['LN', 'JL', 'HL', 'NM', 'TJ', 'BJ', 'HE', 'SD'],
        medium: ['SX', 'HA', 'JS'],
      },
      {
        id: 'opt_heard_it',
        label: '偶尔去，冬天泡一下挺舒服',
        shortTag: '偶尔去澡堂',
        impactNote: '指向中原、华东北部、西北',
        strong: ['HA', 'JS', 'AH', 'SN', 'SX', 'GS', 'NX', 'QH', 'XJ'],
        medium: ['BJ', 'SD', 'HB', 'SH'],
      },
      {
        id: 'opt_shocked',
        label: '接受不了，必须单独隔间',
        shortTag: '独立淋浴',
        impactNote: '指向南方各省及港澳台',
        strong: ['GD', 'GX', 'HI', 'FJ', 'ZJ', 'SH', 'JX', 'HN', 'HB', 'SC', 'CQ', 'GZ', 'YN', 'HK', 'MO', 'TW'],
        medium: ['XZ'],
      },
    ],
  },
  {
    id: 'q_breakfast',
    category: 'food',
    categoryLabel: '饮食',
    text: '哪组早餐最有家乡味？',
    options: [
      {
        id: 'opt_bf_canton',
        label: '早茶 / 肠粉 / 沙茶面',
        shortTag: '早茶肠粉',
        impactNote: '指向粤港澳、闽琼',
        strong: ['GD', 'HK', 'MO', 'FJ', 'HI'],
        medium: ['GX', 'TW'],
      },
      {
        id: 'opt_bf_wuhan_hunan',
        label: '热干面 / 拌粉 / 牛肉粉',
        shortTag: '热干面拌粉',
        impactNote: '指向鄂湘赣黔',
        strong: ['HB', 'HN', 'JX', 'GZ'],
        medium: ['CQ', 'SC', 'GX', 'YN'],
      },
      {
        id: 'opt_bf_north',
        label: '煎饼果子 / 胡辣汤 / 豆腐脑油条',
        shortTag: '煎饼胡辣汤',
        impactNote: '指向京津冀鲁豫晋东北',
        strong: ['TJ', 'BJ', 'HE', 'SD', 'HA', 'SX', 'NM', 'LN', 'JL', 'HL'],
        medium: ['SN', 'AH'],
      },
      {
        id: 'opt_bf_jiangnan',
        label: '小笼包 / 生煎 / 葱油拌面',
        shortTag: '生煎小笼包',
        impactNote: '指向江浙沪皖台',
        strong: ['SH', 'JS', 'ZJ', 'AH', 'TW'],
        medium: ['FJ'],
      },
      {
        id: 'opt_bf_west',
        label: '肉夹馍 / 牛肉面 / 小面 / 烤馕',
        shortTag: '肉夹馍小面',
        impactNote: '指向西北及川渝滇藏',
        strong: ['SN', 'GS', 'QH', 'NX', 'XJ', 'XZ', 'CQ', 'SC', 'YN'],
        medium: ['GZ', 'NM'],
      },
    ],
  },
  {
    id: 'q_spring_festival',
    category: 'festival',
    categoryLabel: '节庆',
    text: '除夕夜必吃什么？',
    options: [
      {
        id: 'opt_dumpling',
        label: '包饺子',
        shortTag: '除夕饺子',
        impactNote: '指向北方各省',
        strong: ['BJ', 'TJ', 'HE', 'SX', 'NM', 'LN', 'JL', 'HL', 'SD', 'HA', 'SN', 'GS', 'QH', 'NX', 'XJ'],
        medium: ['AH', 'JS'],
      },
      {
        id: 'opt_niangao_tangyuan',
        label: '年糕 / 八宝饭 / 汤圆',
        shortTag: '年糕汤圆',
        impactNote: '指向江浙沪皖',
        strong: ['SH', 'JS', 'ZJ', 'AH', 'HB', 'JX'],
        medium: ['FJ', 'HN', 'TW'],
      },
      {
        id: 'opt_chicken_fish',
        label: '白切鸡 / 盆菜 / 佛跳墙',
        shortTag: '白切鸡海鲜',
        impactNote: '指向粤桂琼闽及港澳台',
        strong: ['GD', 'GX', 'HI', 'FJ', 'HK', 'MO', 'TW'],
        medium: ['ZJ'],
      },
      {
        id: 'opt_hotpot_sausage',
        label: '香肠腊肉 / 火锅 / 扣肉',
        shortTag: '腊肉火锅',
        impactNote: '指向川渝云贵湘鄂',
        strong: ['SC', 'CQ', 'GZ', 'YN', 'HN', 'HB'],
        medium: ['JX', 'GX', 'XZ'],
      },
    ],
  },
  {
    id: 'q_weather_pain',
    category: 'climate',
    categoryLabel: '气候',
    text: '哪种天气最让你头疼？',
    options: [
      {
        id: 'opt_huinantian',
        label: '回南天 / 梅雨季，到处潮湿',
        shortTag: '回南天梅雨',
        impactNote: '指向华南及江南沿海',
        strong: ['GD', 'GX', 'HI', 'FJ', 'HK', 'MO', 'TW', 'ZJ', 'SH', 'JS', 'JX', 'HN'],
        medium: ['AH', 'HB'],
      },
      {
        id: 'opt_dry_sand',
        label: '大风干燥 / 沙尘暴 / 静电',
        shortTag: '干燥大风',
        impactNote: '指向华北、西北、内蒙',
        strong: ['BJ', 'TJ', 'HE', 'SX', 'NM', 'SN', 'GS', 'NX', 'QH', 'XJ', 'HA', 'SD'],
        medium: ['LN', 'XZ'],
      },
      {
        id: 'opt_heavy_snow',
        label: '暴雪 + 零下二三十度',
        shortTag: '极寒暴雪',
        impactNote: '指向东北、内蒙、新疆、青藏',
        strong: ['HL', 'JL', 'LN', 'NM', 'XJ', 'QH', 'XZ'],
        medium: ['HE', 'GS'],
      },
      {
        id: 'opt_cloud_uv',
        label: '常年阴天少太阳 / 高原强紫外线',
        shortTag: '阴天或强光',
        impactNote: '指向西南云贵川渝藏',
        strong: ['SC', 'CQ', 'GZ', 'YN', 'XZ'],
        medium: ['QH', 'HB'],
      },
    ],
  },
  {
    id: 'q_market_buy',
    category: 'habit',
    categoryLabel: '习惯',
    text: '老家买菜一般怎么买？',
    options: [
      {
        id: 'opt_buy_piece',
        label: '按根按两买，老板还帮切',
        shortTag: '精细单买',
        impactNote: '指向南方地区',
        strong: ['GD', 'SH', 'JS', 'ZJ', 'FJ', 'GX', 'HI', 'HK', 'MO', 'TW', 'SC', 'CQ', 'HB', 'HN', 'JX'],
        medium: ['AH', 'YN', 'GZ'],
      },
      {
        id: 'opt_buy_bulk',
        label: '按捆按袋囤，水果论箱拎',
        shortTag: '论捆囤菜',
        impactNote: '指向东北、华北、西北',
        strong: ['LN', 'JL', 'HL', 'BJ', 'TJ', 'HE', 'NM', 'SD', 'SX', 'HA', 'SN', 'GS', 'XJ', 'NX', 'QH'],
        medium: ['XZ'],
      },
    ],
  },
  {
    id: 'q_slang_word',
    category: 'dialect',
    categoryLabel: '方言',
    text: '哪个口头禅最常听见？',
    options: [
      {
        id: 'opt_slang_db',
        label: '干哈呀 / 整点 / 杠杠的',
        shortTag: '东北话',
        impactNote: '指向东北三省及蒙东',
        strong: ['LN', 'JL', 'HL', 'NM'],
        medium: ['HE', 'TJ'],
      },
      {
        id: 'opt_slang_sw',
        label: '要得 / 巴适 / 搞啥子',
        shortTag: '西南官话',
        impactNote: '指向川渝云贵',
        strong: ['SC', 'CQ', 'GZ', 'YN'],
        medium: ['HB', 'HN', 'SN'],
      },
      {
        id: 'opt_slang_yue',
        label: '唔该 / 靓仔 / 顶唔顺',
        shortTag: '粤语圈',
        impactNote: '指向广东、港澳、广西',
        strong: ['GD', 'HK', 'MO', 'GX'],
        medium: ['HI'],
      },
      {
        id: 'opt_slang_wu',
        label: '侬好 / 灵光 / 晓得伐',
        shortTag: '吴语圈',
        impactNote: '指向上海、浙江、苏南',
        strong: ['SH', 'ZJ', 'JS'],
        medium: ['AH'],
      },
      {
        id: 'opt_slang_zhongyuan',
        label: '中 / 俺们 / 咋弄 / 聊咋咧',
        shortTag: '中原关中话',
        impactNote: '指向豫鲁陕晋冀甘',
        strong: ['HA', 'SD', 'SN', 'SX', 'HE', 'GS', 'AH', 'BJ', 'TJ'],
        medium: ['NX', 'QH', 'XJ'],
      },
      {
        id: 'opt_slang_other',
        label: '以上都不太像',
        shortTag: '其他方言',
        impactNote: '指向闽台、湘赣、琼藏新等',
        strong: ['FJ', 'TW', 'HN', 'JX', 'HI', 'XZ', 'XJ', 'HB'],
        medium: ['GX', 'GD', 'QH', 'NX'],
      },
    ],
  },
  {
    id: 'q_drink_tea',
    category: 'memory',
    categoryLabel: '日常',
    text: '老家平时常喝什么茶饮？',
    options: [
      {
        id: 'opt_gongfu_tea',
        label: '功夫茶 / 铁观音 / 凉茶',
        shortTag: '功夫茶凉茶',
        impactNote: '指向闽粤台港澳桂',
        strong: ['FJ', 'GD', 'TW', 'HK', 'MO', 'GX', 'HI'],
        medium: ['ZJ'],
      },
      {
        id: 'opt_green_tea',
        label: '绿茶 / 茉莉花茶 / 盖碗茶',
        shortTag: '绿茶盖碗茶',
        impactNote: '指向江浙皖川渝京津两湖',
        strong: ['ZJ', 'AH', 'JS', 'SC', 'CQ', 'BJ', 'TJ', 'HB', 'HN', 'JX', 'SH'],
        medium: ['SD', 'HA'],
      },
      {
        id: 'opt_milk_tea',
        label: '咸奶茶 / 酥油茶 / 三炮台 / 普洱',
        shortTag: '奶茶酥油茶',
        impactNote: '指向蒙藏新青宁甘滇',
        strong: ['NM', 'XZ', 'XJ', 'QH', 'NX', 'GS', 'YN'],
        medium: ['SN', 'GZ'],
      },
      {
        id: 'opt_plain_water',
        label: '白开水 / 啤酒为主',
        shortTag: '白水啤酒',
        impactNote: '指向东北、鲁冀豫晋',
        strong: ['LN', 'JL', 'HL', 'SD', 'HE', 'HA', 'SX', 'SN'],
        medium: ['BJ', 'TJ'],
      },
    ],
  },
  {
    id: 'q_direction',
    category: 'memory',
    categoryLabel: '日常',
    text: '给陌生人怎么指路？',
    options: [
      {
        id: 'opt_nesw',
        label: '东南西北',
        shortTag: '东南西北',
        impactNote: '指向北方及西北',
        strong: ['BJ', 'TJ', 'SD', 'HA', 'HE', 'LN', 'JL', 'HL', 'SN', 'SX', 'NM', 'GS', 'NX', 'XJ'],
        medium: ['JS', 'AH'],
      },
      {
        id: 'opt_lr',
        label: '前后左右',
        shortTag: '前后左右',
        impactNote: '指向南方及西南',
        strong: ['SH', 'ZJ', 'JS', 'GD', 'GX', 'HI', 'FJ', 'JX', 'HB', 'HN', 'SC', 'CQ', 'GZ', 'YN', 'HK', 'MO', 'TW'],
        medium: ['AH', 'QH', 'XZ'],
      },
    ],
  },
];

const STORAGE_KEY = 'where_ru_from_mock_state_v1';

interface PersistedMockState {
  /** counts[questionId][optionId][provinceCode] = extra user-contributed count */
  learnedCounts: Record<string, Record<string, Record<string, number>>>;
  totalSessions: number;
  completedSessions: number;
  correctSessions: number;
  totalDataUpdates: number;
  userQuestions: {
    id: string;
    category: QuestionCategory;
    text: string;
    options: { label: string }[];
    authorProvinceCode?: string;
  }[];
}

function loadState(): PersistedMockState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as PersistedMockState;
    }
  } catch {
    // ignore
  }
  return {
    learnedCounts: {},
    totalSessions: 328,
    completedSessions: 312,
    correctSessions: 241,
    totalDataUpdates: 312,
    userQuestions: [],
  };
}

function saveState(state: PersistedMockState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

interface SessionRecord {
  id: string;
  answers: { questionId: string; optionId: string }[];
  posteriors: Record<string, number>;
  maxQuestions: number;
  guessedProvinceCode?: string;
  finished: boolean;
}

const sessions = new Map<string, SessionRecord>();

function getLikelihood(
  q: MockQuestionDef,
  optionId: string,
  provinceCode: string,
  state: PersistedMockState
): number {
  const alpha = 1.0;
  let totalForProvince = 0;
  let countForOption = 0;

  for (const opt of q.options) {
    let base = 0.8;
    if (opt.strong.includes(provinceCode)) {
      base = 10.5;
    } else if (opt.medium?.includes(provinceCode)) {
      base = 3.8;
    }
    const learned = state.learnedCounts[q.id]?.[opt.id]?.[provinceCode] ?? 0;
    const val = base + learned * 2.5 + alpha;
    totalForProvince += val;
    if (opt.id === optionId) {
      countForOption = val;
    }
  }
  return countForOption / totalForProvince;
}

function normalize(dist: Record<string, number>): Record<string, number> {
  const sum = Object.values(dist).reduce((a, b) => a + b, 0);
  if (sum <= 0) {
    const u = 1 / ALL_CODES.length;
    return Object.fromEntries(ALL_CODES.map((c) => [c, u]));
  }
  const res: Record<string, number> = {};
  for (const k of Object.keys(dist)) {
    res[k] = dist[k] / sum;
  }
  return res;
}

function entropy(dist: Record<string, number>): number {
  let h = 0;
  for (const p of Object.values(dist)) {
    if (p > 1e-12) {
      h -= p * Math.log2(p);
    }
  }
  return h;
}

function pickNextQuestion(
  posteriors: Record<string, number>,
  answeredIds: Set<string>,
  state: PersistedMockState
): MockQuestionDef | null {
  const remaining = SEED_QUESTIONS.filter((q) => !answeredIds.has(q.id));
  if (remaining.length === 0) return null;

  // Slight variety on question 1
  if (answeredIds.size === 0) {
    const starters = ['q_doufunao', 'q_winter_heat', 'q_breakfast', 'q_staple_food'];
    const pickId = starters[Math.floor(Math.random() * starters.length)];
    return remaining.find((q) => q.id === pickId) ?? remaining[0];
  }

  let bestQ = remaining[0];
  let bestExpectedEntropy = Infinity;

  for (const q of remaining) {
    let expectedH = 0;
    for (const opt of q.options) {
      let pOpt = 0;
      const nextDist: Record<string, number> = {};
      for (const code of ALL_CODES) {
        const lik = getLikelihood(q, opt.id, code, state);
        const joint = posteriors[code] * lik;
        nextDist[code] = joint;
        pOpt += joint;
      }
      if (pOpt > 1e-9) {
        expectedH += pOpt * entropy(normalize(nextDist));
      }
    }
    if (expectedH < bestExpectedEntropy) {
      bestExpectedEntropy = expectedH;
      bestQ = q;
    }
  }
  return bestQ;
}

function toQuestionDTO(q: MockQuestionDef): QuestionDTO {
  return {
    id: q.id,
    category: q.category,
    categoryLabel: q.categoryLabel,
    text: q.text,
    options: q.options.map((o) => ({ id: o.id, label: o.label })),
  };
}

function buildTopCandidates(
  posteriors: Record<string, number>,
  answers: { questionId: string; optionId: string }[]
): CandidateProvince[] {
  const sorted = Object.entries(posteriors)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  return sorted.map(([code, prob]) => {
    // Find a matching clue badge for this province from user's answers
    let clueBadge: string | undefined;
    for (let i = answers.length - 1; i >= 0; i--) {
      const ans = answers[i];
      const q = SEED_QUESTIONS.find((item) => item.id === ans.questionId);
      const opt = q?.options.find((o) => o.id === ans.optionId);
      if (opt && opt.strong.includes(code)) {
        clueBadge = opt.shortTag;
        break;
      }
    }
    return {
      provinceCode: code,
      provinceName: getProvinceName(code),
      probability: Number(prob.toFixed(4)),
      clueBadge,
    };
  });
}

function buildDecisiveClues(
  answers: { questionId: string; optionId: string }[],
  targetProvinceCode: string
): DecisiveClue[] {
  const clues: { clue: DecisiveClue; score: number }[] = [];
  for (const ans of answers) {
    const q = SEED_QUESTIONS.find((item) => item.id === ans.questionId);
    const opt = q?.options.find((o) => o.id === ans.optionId);
    if (!q || !opt) continue;
    const isStrong = opt.strong.includes(targetProvinceCode);
    const specificity = 1 / Math.max(opt.strong.length, 1);
    const score = (isStrong ? 2 : 0.4) + specificity * 8;
    clues.push({
      score,
      clue: {
        questionId: q.id,
        questionText: q.text,
        optionLabel: opt.label,
        impactNote: opt.impactNote,
        strength: isStrong && opt.strong.length <= 12 ? 'high' : 'medium',
      },
    });
  }
  return clues
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((x) => x.clue);
}

export const mockEngine = {
  async getStats(): Promise<StatsResponse> {
    const s = loadState();
    return {
      totalSessions: s.totalSessions,
      completedSessions: s.completedSessions,
      hitRate: s.completedSessions > 0 ? s.correctSessions / s.completedSessions : 0.77,
      questionCount: SEED_QUESTIONS.length + s.userQuestions.length,
      totalDataUpdates: s.totalDataUpdates,
    };
  },

  async createSession(): Promise<CreateSessionResponse> {
    const state = loadState();
    state.totalSessions += 1;
    saveState(state);

    const id = `mock_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const uniform = 1 / ALL_CODES.length;
    const posteriors = Object.fromEntries(ALL_CODES.map((c) => [c, uniform]));
    const firstQ = pickNextQuestion(posteriors, new Set(), state)!;

    const record: SessionRecord = {
      id,
      answers: [],
      posteriors,
      maxQuestions: 11,
      finished: false,
    };
    sessions.set(id, record);

    return {
      sessionId: id,
      questionIndex: 1,
      maxQuestions: record.maxQuestions,
      confidence: Number(uniform.toFixed(3)),
      question: toQuestionDTO(firstQ),
      topCandidates: buildTopCandidates(posteriors, []),
    };
  },

  async answerQuestion(
    sessionId: string,
    questionId: string,
    optionId: string
  ): Promise<AnswerQuestionResponse> {
    const record = sessions.get(sessionId);
    if (!record) {
      throw new Error('会话已过期，请重新开始');
    }
    const state = loadState();
    const q = SEED_QUESTIONS.find((item) => item.id === questionId);
    if (q) {
      record.answers.push({ questionId, optionId });
      const updated: Record<string, number> = {};
      for (const code of ALL_CODES) {
        updated[code] = record.posteriors[code] * getLikelihood(q, optionId, code, state);
      }
      record.posteriors = normalize(updated);
    }

    const topCandidates = buildTopCandidates(record.posteriors, record.answers);
    const best = topCandidates[0];
    const second = topCandidates[1];
    const confidence = best?.probability ?? 0.1;
    const gap = confidence - (second?.probability ?? 0);
    const answeredCount = record.answers.length;
    const answeredIds = new Set(record.answers.map((a) => a.questionId));
    const nextQ = pickNextQuestion(record.posteriors, answeredIds, state);

    const readyToGuess =
      !nextQ ||
      answeredCount >= record.maxQuestions ||
      (answeredCount >= 5 && confidence >= 0.78) ||
      (answeredCount >= 6 && gap >= 0.42);

    if (readyToGuess && best) {
      record.guessedProvinceCode = best.provinceCode;
      return {
        status: 'guess',
        sessionId,
        questionIndex: answeredCount,
        maxQuestions: record.maxQuestions,
        confidence: Number(confidence.toFixed(3)),
        guess: best,
        topCandidates,
        decisiveClues: buildDecisiveClues(record.answers, best.provinceCode),
      };
    }

    return {
      status: 'question',
      sessionId,
      questionIndex: answeredCount + 1,
      maxQuestions: record.maxQuestions,
      confidence: Number(confidence.toFixed(3)),
      nextQuestion: toQuestionDTO(nextQ!),
      topCandidates,
    };
  },

  async submitFeedback(
    sessionId: string,
    isCorrect: boolean,
    actualProvinceCode: string
  ): Promise<SubmitFeedbackResponse> {
    const record = sessions.get(sessionId);
    if (!record) {
      throw new Error('会话已过期，请重新开始');
    }
    const state = loadState();
    const guessedCode = record.guessedProvinceCode ?? buildTopCandidates(record.posteriors, record.answers)[0].provinceCode;

    if (!record.finished) {
      record.finished = true;
      state.completedSessions += 1;
      if (isCorrect) state.correctSessions += 1;
      state.totalDataUpdates += 1;

      // Update learned counts for every answered question!
      for (const ans of record.answers) {
        if (!state.learnedCounts[ans.questionId]) {
          state.learnedCounts[ans.questionId] = {};
        }
        if (!state.learnedCounts[ans.questionId][ans.optionId]) {
          state.learnedCounts[ans.questionId][ans.optionId] = {};
        }
        const prev = state.learnedCounts[ans.questionId][ans.optionId][actualProvinceCode] ?? 0;
        state.learnedCounts[ans.questionId][ans.optionId][actualProvinceCode] = prev + 1;
      }
      saveState(state);
    }

    const sortedAll = Object.entries(record.posteriors).sort((a, b) => b[1] - a[1]);
    const rankOfActual = sortedAll.findIndex(([code]) => code === actualProvinceCode) + 1;
    const topCandidates = buildTopCandidates(record.posteriors, record.answers);
    const confidence = topCandidates[0]?.probability ?? 0.5;

    return {
      updated: true,
      updatedAnswerCount: record.answers.length,
      summary: {
        sessionId,
        guessedProvinceCode: guessedCode,
        guessedProvinceName: getProvinceName(guessedCode),
        actualProvinceCode,
        actualProvinceName: getProvinceName(actualProvinceCode),
        isCorrect,
        rankOfActual: rankOfActual > 0 ? rankOfActual : 34,
        totalQuestions: record.answers.length,
        confidence: Number(confidence.toFixed(3)),
        provinceDistribution: topCandidates.slice(0, 5),
        decisiveClues: buildDecisiveClues(record.answers, guessedCode),
      },
    };
  },

  async contributeQuestion(
    payload: ContributeQuestionRequest
  ): Promise<ContributeQuestionResponse> {
    const state = loadState();
    const id = `q_local_${Date.now()}`;
    state.userQuestions.push({ id, ...payload });
    saveState(state);
    return {
      id,
      status: 'accepted',
      message: '已暂存到本地演示题库，连接后端后可同步入库！',
    };
  },
};
