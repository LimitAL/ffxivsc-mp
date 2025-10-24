// 职业&职能筛选（搜索）
export const JOB = [{
  text: '不限职业',
  isSearchOnly: true,
  children: [{
    text: '不限职业',
    id: 0,
    type: 0,
    classJob: '所有职业',
  }]
}, {
  text: '职业通用',
  children: [{
    text: '全职业通用',
    id: 1,
    type: 2,
    classJob: '所有职业',
  }, {
    text: '防护职业通用',
    id: 2,
    type: 2,
    classJob: '骑士 战士 暗黑骑士 绝枪战士',
  }, {
    text: '治疗职业通用',
    id: 3,
    type: 2,
    classJob: '白魔法师 学者 占星术士',
  }, {
    text: '远程魔法通用',
    id: 4,
    type: 2,
    classJob: '黑魔法师 召唤师 赤魔法师 青魔法师',
  }, {
    text: '远程物理通用',
    id: 5,
    type: 2,
    classJob: '吟游诗人 机工士 舞者',
  }, {
    text: '强袭职业通用',
    id: 10,
    type: 2,
    classJob: '所有职业',
  }, {
    text: '制敌职业通用',
    id: 11,
    type: 2,
    classJob: '所有职业',
  }, {
    text: '战斗精英通用(防护+进攻)',
    id: 8,
    type: 2,
    classJob: '所有职业',
  }, {
    text: '魔法导师通用(魔法+治疗)',
    id: 9,
    type: 2,
    classJob: '所有职业',
  }, {
    text: '生产职业通用',
    id: 6,
    type: 2,
    classJob: '能工巧匠',
  }, {
    text: '采集职业通用',
    id: 7,
    type: 2,
    classJob: '大地使者',
  }]
}, {
  text: '职别',
  isSearchOnly: true,
  children: [{
    text: '防护职业',
    id: 101,
    type: 3,
    classJob: '骑士 战士 暗黑骑士 绝枪战士',
  }, {
    text: '治疗职业',
    id: 102,
    type: 3,
    classJob: '白魔法师 学者 占星术士',
  }, {
    text: '近战物理职业',
    id: 103,
    type: 3,
    classJob: '武士 武僧 龙骑士 忍者',
  }, {
    text: '远程物理职业',
    id: 104,
    type: 3,
    classJob: '吟游诗人 机工士 舞者',
  }, {
    text: '远程魔法职业',
    id: 105,
    type: 3,
    classJob: '黑魔法师 召唤师 赤魔法师 青魔法师',
  }, {
    text: '生产职业',
    id: 106,
    type: 3,
    classJob: '能工巧匠',
  }, {
    text: '采集职业',
    id: 107,
    type: 3,
    classJob: '大地使者',
  }]
}, {
  text: '战斗精英',
  children: [{
    text: '骑士',
    id: 101201,
    type: 4,
    classJob: '骑士',
  }, {
    text: '战士',
    id: 101202,
    type: 4,
    classJob: '战士',
  }, {
    text: '暗黑骑士',
    id: 101203,
    type: 4,
    classJob: '暗黑骑士',
  }, {
    text: '绝枪战士',
    id: 101204,
    type: 4,
    classJob: '绝枪战士',
  }, {
    text: '龙骑士',
    id: 103205,
    type: 4,
    classJob: '龙骑士',
  }, {
    text: '武僧',
    id: 103206,
    type: 4,
    classJob: '武僧',
  }, {
    text: '武士',
    id: 103207,
    type: 4,
    classJob: '武士',
  }, {
    text: '忍者',
    id: 103208,
    type: 4,
    classJob: '忍者',
  }, {
    text: '钐镰客',
    id: 103209,
    type: 4,
    classJob: '钐镰客',
  }, {
    text: '吟游诗人',
    id: 104209,
    type: 4,
    classJob: '吟游诗人',
  }, {
    text: '机工士',
    id: 104210,
    type: 4,
    classJob: '机工士',
  }, {
    text: '舞者',
    id: 104211,
    type: 4,
    classJob: '舞者',
  }]
}, {
  text: '魔法导师',
  children: [{
    text: '白魔法师',
    id: 102301,
    type: 4,
    classJob: '白魔法师',
  }, {
    text: '学者',
    id: 102302,
    type: 4,
    classJob: '学者',
  }, {
    text: '占星术士',
    id: 102303,
    type: 4,
    classJob: '占星术士',
  }, {
    text: '贤者',
    id: 102304,
    type: 4,
    classJob: '贤者',
  }, {
    text: '黑魔法师',
    id: 105304,
    type: 4,
    classJob: '黑魔法师',
  }, {
    text: '召唤师',
    id: 105305,
    type: 4,
    classJob: '召唤师',
  }, {
    text: '赤魔法师',
    id: 105306,
    type: 4,
    classJob: '赤魔法师',
  }, {
    text: '青魔法师',
    id: 105307,
    type: 4,
    classJob: '青魔法师',
  }]
}, {
  text: '能工巧匠',
  children: [{
    text: '裁衣',
    id: 106401,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '制革',
    id: 106402,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '雕金',
    id: 106403,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '铸甲',
    id: 106404,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '锻铁',
    id: 106405,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '刻木',
    id: 106406,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '烹调',
    id: 106407,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '炼金',
    id: 106408,
    type: 4,
    classJob: '所有职业',
  }]
}, {
  text: '大地使者',
  children: [{
    text: '园艺',
    id: 107501,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '采矿',
    id: 107502,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '捕鱼',
    id: 107503,
    type: 4,
    classJob: '所有职业',
  }]
}];

// 职业&职能筛选（投稿）
export const JOB_BY_SUBMIT = [{
  text: '职业通用',
  children: [{
    text: '全职业通用',
    id: 1,
    type: 2,
    classJob: '所有职业',
  }, {
    text: '防护职业通用',
    id: 2,
    type: 2,
    classJob: '骑士 战士 暗黑骑士 绝枪战士',
  }, {
    text: '治疗职业通用',
    id: 3,
    type: 2,
    classJob: '白魔法师 学者 占星术士',
  }, {
    text: '制敌职业通用',
    id: 10,
    type: 2,
    classJob: '龙骑士 钐镰客'
  }, {
    text: '强袭职业通用',
    id: 11,
    type: 2,
    classJob: '武僧 武士'
  }, {
    text: '游击职业通用',
    id: 12,
    type: 2,
    classJob: '忍者 蝰蛇剑士'
  }, {
    text: '咏咒职业通用',
    id: 4,
    type: 2,
    classJob: '黑魔法师 召唤师 赤魔法师 青魔法师',
  }, {
    text: '精准职业通用',
    id: 5,
    type: 2,
    classJob: '吟游诗人 机工士 舞者',
  }, {
    text: '战斗精英通用(防护+进攻)',
    id: 8,
    type: 2,
    classJob: '所有职业',
  }, {
    text: '魔法导师通用(魔法+治疗)',
    id: 9,
    type: 2,
    classJob: '所有职业',
  }, {
    text: '生产职业通用',
    id: 6,
    type: 2,
    classJob: '能工巧匠',
  }, {
    text: '采集职业通用',
    id: 7,
    type: 2,
    classJob: '大地使者',
  }]
}, {
  text: '防护职业',
  children: [{
    text: '骑士',
    id: 101201,
    type: 4,
    classJob: '骑士',
  }, {
    text: '战士',
    id: 101202,
    type: 4,
    classJob: '战士',
  }, {
    text: '暗黑骑士',
    id: 101203,
    type: 4,
    classJob: '暗黑骑士',
  }, {
    text: '绝枪战士',
    id: 101204,
    type: 4,
    classJob: '绝枪战士',
  }]
}, {
  text: '治疗职业',
  children: [{
    text: '白魔法师',
    id: 102301,
    type: 4,
    classJob: '白魔法师',
  }, {
    text: '学者',
    id: 102302,
    type: 4,
    classJob: '学者',
  }, {
    text: '占星术士',
    id: 102303,
    type: 4,
    classJob: '占星术士',
  }, {
    text: '贤者',
    id: 102304,
    type: 4,
    classJob: '贤者',
  }]
}, {
  text: '近战物理职业',
  children: [{
    text: '龙骑士',
    id: 103205,
    type: 4,
    classJob: '龙骑士',
  }, {
    text: '武僧',
    id: 103206,
    type: 4,
    classJob: '武僧',
  }, {
    text: '武士',
    id: 103207,
    type: 4,
    classJob: '武士',
  }, {
    text: '忍者',
    id: 103208,
    type: 4,
    classJob: '忍者',
  }, {
    text: '钐镰客',
    id: 103209,
    type: 4,
    classJob: '钐镰客',
  }, {
    text: '蝰蛇剑士',
    id: 103210,
    type: 4,
    classJob: '蝰蛇剑士',
  }]
}, {
  text: '远程物理职业',
  children: [{
    text: '吟游诗人',
    id: 104209,
    type: 4,
    classJob: '吟游诗人',
  }, {
    text: '机工士',
    id: 104210,
    type: 4,
    classJob: '机工士',
  }, {
    text: '舞者',
    id: 104211,
    type: 4,
    classJob: '舞者',
  }]
}, {
  text: '远程魔法职业',
  children: [{
    text: '黑魔法师',
    id: 105304,
    type: 4,
    classJob: '黑魔法师',
  }, {
    text: '召唤师',
    id: 105305,
    type: 4,
    classJob: '召唤师',
  }, {
    text: '赤魔法师',
    id: 105306,
    type: 4,
    classJob: '赤魔法师',
  }, {
    text: '绘灵法师',
    id: 105308,
    type: 4,
    classJob: '绘灵法师',
  }, {
    text: '青魔法师',
    id: 105307,
    type: 4,
    classJob: '青魔法师',
  }]
}, {
  text: '能工巧匠',
  children: [{
    text: '裁衣',
    id: 106401,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '制革',
    id: 106402,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '雕金',
    id: 106403,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '铸甲',
    id: 106404,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '锻铁',
    id: 106405,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '刻木',
    id: 106406,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '烹调',
    id: 106407,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '炼金',
    id: 106408,
    type: 4,
    classJob: '所有职业',
  }]
}, {
  text: '大地使者',
  children: [{
    text: '园艺',
    id: 107501,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '采矿',
    id: 107502,
    type: 4,
    classJob: '所有职业',
  }, {
    text: '捕鱼',
    id: 107503,
    type: 4,
    classJob: '所有职业',
  }]
}];

// 种族筛选
export const RACE = [
  '不分种族', '人族', '猫魅族', '拉拉菲尔族', '精灵族', '鲁加族', '敖龙族', '硌狮族', '维埃拉族'
];

// 性别筛选
export const SEX = [
  '不分性别', '男性', '女性'
];

// 时间筛选
export const TIME_TEXT_VALUE = [
  { value: 0, text: '不限时间' },
  { value: 1, text: '最近24小时以内' },
  { value: 2, text: '最近一周以内' },
  { value: 4, text: '最近两周以内' },
  { value: 3, text: '最近一个月以内' }
];

// 发布类型
export const SORT = [
  '最新发布', '收藏最多', '点赞最多'
];

// 摄影分类
export const CHAKA_STYLE = [
  { name: '风光', value: 4 },
  { name: '人像', value: 5 },
  { name: '装修', value: 6 },
  { name: '生物', value: 7 },
  { name: '合成', value: 8 },
];