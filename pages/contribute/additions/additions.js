// pages/contribute/additions/additions.js
import { JOB_BY_SUBMIT, RACE, SEX } from '../../../configs/options';
import { api } from '../../../utils/http';
import log from '../../../utils/log';
import { workSubmit } from '../../../utils/monitor';
const APP = getApp();

Page({
  data: {
    theme: 'light',
    /* Picker */
    jobShow: false,
    jobOptions: [{
      values: JOB_BY_SUBMIT,
      className: 'column1'
    }, {
      values: JOB_BY_SUBMIT[0].children,
      className: 'column2'
    }],
    raceShow: false,
    raceOptions: RACE,
    sexShow: false,
    sexOptions: SEX,
    search: {
      item: '',
      iconUrl: '',
      itemId: 0,
      color: '',
      colorId: ''
    },
    /* 参数 */
    draftId: 0, // 草稿ID
    workId: 0, // 作品ID
    items: {},
    jobId: 1, // 职业ID
    jobLabel: '全职业通用', // 职业名称
    jobClassJob: '所有职业',
    raceId: 0, // 种族ID
    raceLabel: '', // 种族名称
    sexId: 0, // 性别ID
    sexLabel: '', // 性别名称
    /* 搜索参数 */
    list: [],
    finished: false,
    empty: false,
    loading: false,
    /* 部位操作 */
    currentOpretion: 0,
    /* 按钮状态 */
    draftLoading: false,
    submitLoading: false,
    btnDisabled: false
  },
  _options: [],
  onLoad: function (options) {
    if (options.draftId !== '0') { // 草稿模式时，获取草稿信息
      const PAGES = getCurrentPages();
      const PrevPage = PAGES[PAGES.length - 2];
      let items = {};
      PrevPage.originData.item.forEach(item => {
        items[item.category] = item;
      });
      this.setData({
        draftId: parseInt(options.draftId),
        jobId: PrevPage.originData.jobId,
        jobLabel: PrevPage.originData.jobName,
        raceId: PrevPage.originData.raceId,
        raceLabel: PrevPage.originData.raceName,
        sexId: PrevPage.originData.sexId,
        sexLabel: PrevPage.originData.sexName,
        items
      });
    }
    if (options.workId) {
      const PAGES = getCurrentPages();
      const PrevPage = PAGES[PAGES.length - 2];
      let items = {};
      PrevPage.originData.item.forEach(item => {
        items[item.category] = item;
      });
      this.setData({
        workId: parseInt(options.workId),
        jobId: PrevPage.originData.jobId,
        jobLabel: PrevPage.originData.jobName,
        raceId: PrevPage.originData.raceId,
        raceLabel: PrevPage.originData.raceName,
        sexId: PrevPage.originData.sexId,
        sexLabel: PrevPage.originData.sexName,
        items
      });
    }
    // 设置服务器选项数据
    this._options = APP.globalData.config.glamourFormConfig.getSubmitOptions();
    this.setData({
      jobOptions: [{
        values: this._options,
        className: 'column1'
      }, {
        values: this._options[0].children,
        className: 'column2'
      }],
      raceOptions: APP.globalData.config.glamourFormConfig.getSearchOptionsForRace(),
      sexOptions: APP.globalData.config.glamourFormConfig.getSearchOptionsForSex(),
    });
    console.log(this.data.jobOptions);
  },

  onShow() {
    this.setData({
      theme: APP.globalData.deviceInfo.theme
    });
  },

  // 存草稿
  onClickDraftButton() {
    if (!this.validateInSubmit()) {
      return false;
    }
    this.setData({
      draftLoading: true,
      btnDisabled: true
    });
    let params = this.getBaseParams();
    let url = '';
    if (this.options.draftId !== '0') {
      // 编辑草稿
      url = 'works/editDraft';
      params.draftId = this.options.draftId;
    } else {
      // 创建草稿
      url = 'works/createDraft';
    }
    api({
      url,
      method: 'POST',
      data: params
    }).then(res => {
      const PAGES = getCurrentPages();
      const PrevPage = PAGES[PAGES.length - 2];
      PrevPage.resetFileds();
      wx.navigateBack({
        delta: 2
      });
    }).catch(e => {
      console.log('err', e);
      this.setData({
        draftLoading: false,
        btnDisabled: false
      });
    });
  },

  // 提交投稿
  onClickButton() {
    if (!this.validateInSubmit()) {
      return false;
    }
    this.setData({
      submitLoading: true,
      btnDisabled: true
    });
    let params = this.getBaseParams();
    let url = '';
    if (this.options.draftId !== '0') {
      // 提交草稿
      url = 'works/releaseDraft';
      params.draftId = this.options.draftId;
    } else {
      // 创建投稿
      url = 'works/createGlamour';
    }
    api({
      url,
      method: 'POST',
      data: params
    }).then((res) => {
      APP.globalData.refreshFlag.work = true;
      const PAGES = getCurrentPages();
      const PrevPage = PAGES[PAGES.length - 2];
      PrevPage.resetFileds();
      workSubmit(res.data.id);
      wx.navigateBack({
        success: () => {
          wx.redirectTo({
            url: '/pages/detail/detail?id=' + res.data.id + '&type=glamour',
          });
        }
      });
    }).catch(() => {
      this.setData({
        submitLoading: false,
        btnDisabled: false
      });
    });
  },

  // 保存编辑
  onClickEditButton() {
    if (!this.validateInSubmit()) {
      return false;
    }
    this.setData({
      draftLoading: true,
      btnDisabled: true
    });
    let params = this.getBaseParams();
    let url = '';
    url = 'works/editGlamour';
    params.glamourId = this.data.workId;
    api({
      url,
      method: 'POST',
      data: params
    }).then(() => {
      APP.globalData.refreshFlag.work = true;
      const PAGES = getCurrentPages();
      const PrevPage = PAGES[PAGES.length - 2];
      PrevPage.resetFileds();
      wx.navigateBack({
        success: () => {
          wx.redirectTo({
            url: '/pages/detail/detail?id=' + this.data.workId + '&type=glamour',
          });
        }
      });
    }).catch(() => {
      this.setData({
        draftLoading: false,
        btnDisabled: false
      });
    });
  },

  // 构建、获取标准提交参数
  getBaseParams() {
    const Pages = getCurrentPages();
    const PrevPage = Pages[Pages.length - 2];
    let items = [];
    for (let i of Object.keys(this.data.items)) {
      items.push({
        category: parseInt(i),
        itemId: this.data.items[i].itemId,
        colorId: this.data.items[i].colorId
      });
    }
    let chakaIds;
    try {
      chakaIds = PrevPage.data.ids.join(',');
    } catch (e) {
      log.error('[幻化投稿补充页]getBaseParams', e, PrevPage.data);
    }
    return {
      uid: APP.globalData.userInfo.uid,
      token: APP.globalData.userInfo.token,
      title: PrevPage.data.title,
      description: PrevPage.data.description,
      eventId: PrevPage.data.eventId,
      jobId: this.data.jobId,
      raceId: this.data.raceId,
      sexId: this.data.sexId,
      glamourUrls: PrevPage.data.images.filter(item => item.url).map(item => item.url).join(','),
      items: JSON.stringify(items),
      chakaIds
    };
  },

  // 搜索道具
  handleSearchItem(e) {
    this.setData({
      loading: true
    });
    wx.showLoading({
      title: '正在搜索',
    });
    api({
      url: 'search/searchItemList',
      data: {
        uid: APP.globalData.userInfo.uid,
        keyword: e.detail,
        category: this.data.currentOpretion,
        classJob: this.data.jobClassJob,
        searchType: e.currentTarget.dataset.id,
        page: 1,
        pageSize: 20
      }
    }).then(res => {
      this.setData({
        list: res.data.list,
        finished: res.data.isLastPage,
        loading: false,
        empty: res.data.size === 0 && res.data.pageNum === 1
      });
      if (this.data.empty) {
        wx.showToast({
          title: '没有搜索到符合条件的道具',
          icon: 'none'
        });
      }
      wx.hideLoading();
    }).catch(() => {
      wx.hideLoading();
    });
  },

  // 点击确认切换道具
  handleTapItem(e) {
    const SEARCH = this.data.search;
    const DATASET = e.currentTarget.dataset;
    if (e.currentTarget.dataset.key === 'item') {
      SEARCH.item = DATASET.name;
      SEARCH.itemId = DATASET.id;
      SEARCH.iconUrl = DATASET.icon;
    } else {
      SEARCH.color = DATASET.name;
      SEARCH.colorId = DATASET.id;
    }
    this.setData({
      search: SEARCH,
      list: [],
      finished: false,
      empty: false,
      loading: false,
    });
  },

  // 确认道具、染剂
  handleTapConfirm() {
    let items = this.data.items;
    items[this.data.currentOpretion] = {
      itemId: this.data.search.itemId,
      iconUrl: this.data.search.iconUrl,
      name: this.data.search.item,
      color: this.data.search.color,
      colorId: this.data.search.colorId
    };
    this.setData({
      items,
      currentOpretion: '',
      search: { item: '', color: '', itemId: 0, iconUrl: '', colorId: '' }
    });
  },

  // 提交前校验
  validateInSubmit() {
    let items = [];
    for (let i of Object.keys(this.data.items)) {
      items.push({
        category: parseInt(i),
        itemId: this.data.items[i].itemId
      });
    }
    if (items.filter(item => item.itemId !== 0).length < 2) {
      wx.showModal({
        content: '至少需要设定两个以上部位的道具',
        showCancel: false,
      });
      return false;
    }
    if (this.data.raceId === 0 || this.data.sexId === 0) {
      wx.showModal({
        content: '需要选择有效的种族/性别',
        showCancel: false,
      });
      return false;
    }
    return true;
  },

  // 点击打开装备、染剂搜索弹层
  handleTapChangeItem(e) {
    const CATEGORY = e.currentTarget.dataset.category;
    let data = {
      currentOpretion: CATEGORY
    };
    const ITEM = this.data.items[CATEGORY];
    if (ITEM) {
      data.search = {
        item: ITEM.name,
        iconUrl: ITEM.iconUrl || '',
        itemId: ITEM.itemId,
        color: ITEM.color,
        colorId: ITEM.colorId
      };
    };
    this.setData(data);
  },

  // 装备、染剂搜索弹层事件冒泡拦截
  handleItemPickerLayoutCatch(e) {
    console.log('catch');
  },

  // 关闭装备、染剂搜索弹层
  handleItemPickerLayout() {
    this.setData({
      currentOpretion: ''
    });
  },

  // 打开职业选择器
  handleTapJobCell() {
    this.setData({
      jobShow: true
    });
  },

  // 职业选择器列变更
  onJobPickerChange(e) {
    if (e.detail.index === 0) {
      this.setData({
        'jobOptions[1].values': e.detail.value[0].children
      });
    }
  },

  // 职业选择器确认
  onJobPickerConfirm(e) {
    this.setData({
      jobId: e.detail.value[1].id,
      jobLabel: e.detail.value[1].text,
      jobClassJob: e.detail.value[1].classJob
    });
    this.onJobPickerCancel();
  },

  // 职业选择器取消
  onJobPickerCancel() {
    this.setData({
      jobShow: false
    });
  },

  // 打开种族选择器
  handleTapRaceCell() {
    this.setData({
      raceShow: true
    });
  },

  // 种族选择器确认
  onRacePickerConfirm(e) {
    if (e.detail.index === 0) {
      return wx.showModal({
        title: '不可选择',
        content: '请选择有效的种族',
        showCancel: false
      });
    }
    this.setData({
      raceId: e.detail.value.value,
      raceLabel: e.detail.value.text
    });
    this.onRacePickerCancel();
  },

  // 种族选择器取消
  onRacePickerCancel() {
    this.setData({
      raceShow: false
    });
  },

  // 打开性别选择器
  handleTapSexCell() {
    this.setData({
      sexShow: true
    });
  },

  // 性别选择器确认
  onSexPickerConfirm(e) {
    if (e.detail.index === 0) {
      return wx.showModal({
        title: '不可使用',
        content: '请选择有效的种族',
        showCancel: false
      });
    }
    this.setData({
      sexId: e.detail.value.value,
      sexLabel: e.detail.value.text
    });
    this.onSexPickerCancel();
  },

  // 性别选择器取消
  onSexPickerCancel() {
    this.setData({
      sexShow: false
    });
  }
})