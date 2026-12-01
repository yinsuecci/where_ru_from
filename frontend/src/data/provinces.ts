export interface ProvinceInfo {
  code: string;
  name: string;
  region:
    | '华北'
    | '东北'
    | '华东'
    | '华中'
    | '华南'
    | '西南'
    | '西北'
    | '港澳台';
  pinyin: string;
}

export const PROVINCES: ProvinceInfo[] = [
  // 华北
  { code: 'BJ', name: '北京', region: '华北', pinyin: 'beijing bj' },
  { code: 'TJ', name: '天津', region: '华北', pinyin: 'tianjin tj' },
  { code: 'HE', name: '河北', region: '华北', pinyin: 'hebei hb' },
  { code: 'SX', name: '山西', region: '华北', pinyin: 'shanxi sx' },
  { code: 'NM', name: '内蒙古', region: '华北', pinyin: 'neimenggu nmg' },
  // 东北
  { code: 'LN', name: '辽宁', region: '东北', pinyin: 'liaoning ln' },
  { code: 'JL', name: '吉林', region: '东北', pinyin: 'jilin jl' },
  { code: 'HL', name: '黑龙江', region: '东北', pinyin: 'heilongjiang hlj' },
  // 华东
  { code: 'SH', name: '上海', region: '华东', pinyin: 'shanghai sh' },
  { code: 'JS', name: '江苏', region: '华东', pinyin: 'jiangsu js' },
  { code: 'ZJ', name: '浙江', region: '华东', pinyin: 'zhejiang zj' },
  { code: 'AH', name: '安徽', region: '华东', pinyin: 'anhui ah' },
  { code: 'FJ', name: '福建', region: '华东', pinyin: 'fujian fj' },
  { code: 'JX', name: '江西', region: '华东', pinyin: 'jiangxi jx' },
  { code: 'SD', name: '山东', region: '华东', pinyin: 'shandong sd' },
  // 华中
  { code: 'HA', name: '河南', region: '华中', pinyin: 'henan hn' },
  { code: 'HB', name: '湖北', region: '华中', pinyin: 'hubei hb' },
  { code: 'HN', name: '湖南', region: '华中', pinyin: 'hunan hn' },
  // 华南
  { code: 'GD', name: '广东', region: '华南', pinyin: 'guangdong gd' },
  { code: 'GX', name: '广西', region: '华南', pinyin: 'guangxi gx' },
  { code: 'HI', name: '海南', region: '华南', pinyin: 'hainan hn' },
  // 西南
  { code: 'CQ', name: '重庆', region: '西南', pinyin: 'chongqing cq' },
  { code: 'SC', name: '四川', region: '西南', pinyin: 'sichuan sc' },
  { code: 'GZ', name: '贵州', region: '西南', pinyin: 'guizhou gz' },
  { code: 'YN', name: '云南', region: '西南', pinyin: 'yunnan yn' },
  { code: 'XZ', name: '西藏', region: '西南', pinyin: 'xizang xz' },
  // 西北
  { code: 'SN', name: '陕西', region: '西北', pinyin: 'shaanxi shanxi sx' },
  { code: 'GS', name: '甘肃', region: '西北', pinyin: 'gansu gs' },
  { code: 'QH', name: '青海', region: '西北', pinyin: 'qinghai qh' },
  { code: 'NX', name: '宁夏', region: '西北', pinyin: 'ningxia nx' },
  { code: 'XJ', name: '新疆', region: '西北', pinyin: 'xinjiang xj' },
  // 港澳台
  { code: 'HK', name: '香港', region: '港澳台', pinyin: 'xianggang hk' },
  { code: 'MO', name: '澳门', region: '港澳台', pinyin: 'aomen mo' },
  { code: 'TW', name: '台湾', region: '港澳台', pinyin: 'taiwan tw' },
];

export const PROVINCE_REGIONS: ProvinceInfo['region'][] = [
  '华北',
  '东北',
  '华东',
  '华中',
  '华南',
  '西南',
  '西北',
  '港澳台',
];

export const PROVINCE_MAP: Record<string, ProvinceInfo> = Object.fromEntries(
  PROVINCES.map((p) => [p.code, p])
);

export function getProvinceName(code: string): string {
  return PROVINCE_MAP[code]?.name ?? code;
}
