// 职业&职能筛选
export const JOB = [{
  text: '不限职业',
  children: [{
    text: '不限职业',
    id: 0
  }]
}, {
  text: '职业通用',
  children: [{
    text: '全职业通用',
    id: 1
  }, {
    text: '防护通用',
    id: 2
  }, {
    text: '治疗通用',
    id: 3
  }, {
    text: '远程魔法通用',
    id: 4
  }, {
    text: '远程物理通用',
    id: 5
  }, {
    text: '生产通用',
    id: 6
  }, {
    text: '采集通用',
    id: 7
  }]
}, {
  text: '职别',
  children: [{
    text: '防护职业',
    id: 101
  }, {
    text: '治疗职业',
    id: 102
  }, {
    text: '远程魔法职业',
    id: 103
  }, {
    text: '远程物理职业',
    id: 104
  }, {
    text: '生产职业',
    id: 105
  }, {
    text: '采集职业',
    id: 106
  }]
}, {
  text: '战斗精英',
  children: [{
    text: '骑士',
    id: 101201
  }, {
    text: '战士',
    id: 101202
  }, {
    text: '暗黑骑士',
    id: 101203,
  }, {
    text: '绝枪战士',
    id: 101204,
  }, {
    text: '龙骑士',
    id: 103205,
  }, {
    text: '武僧',
    id: 103206,
  }, {
    text: '武士',
    id: 103207,
  }, {
    text: '忍者',
    id: 103208,
  }, {
    text: '吟游诗人',
    id: 104209,
  }, {
    text: '机工士',
    id: 104210,
  }, {
    text: '舞者',
    id: 104211,
  }]
}, {
  text: '魔法导师',
  children: [{
    text: '白魔法师',
    id: 102301,
  }, {
    text: '学者',
    id: 102302,
  }, {
    text: '占星术士',
    id: 102303,
  }, {
    text: '黑魔法师',
    id: 105304,
  }, {
    text: '召唤师',
    id: 105305,
  }, {
    text: '赤魔法师',
    id: 105306,
  }, {
    text: '青魔法师',
    id: 105307,
  }]
}, {
  text: '能工巧匠',
  children: [{
    text: '裁衣',
    id: 106401
  }, {
    text: '制革',
    id: 106402
  }, {
    text: '雕金',
    id: 106403
  }, {
    text: '铸甲',
    id: 106404
  }, {
    text: '锻铁',
    id: 106405
  }, {
    text: '刻木',
    id: 106406
  }, {
    text: '烹调',
    id: 106407
  }, {
    text: '炼金',
    id: 106408
  }]
}, {
  text: '大地使者',
  children: [{
    text: '园艺',
    id: 107501
  }, {
    text: '采矿',
    id: 107502
  }, {
    text: '捕鱼',
    id: 107503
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
export const TIME = [
  '不限时间', '最近24小时以内', '最近一周以内', '最近一个月以内'
];

// 发布类型
export const JOB_TYPE = [
  '最新发布', '收藏最多', '点赞最多'
];