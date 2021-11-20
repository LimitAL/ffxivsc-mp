// components/basic/ffxivsc-custom-header/ffxivsc-custom-header.js
Component({
  options: {
    multipleSlots: true, // 多slot支持
  },
  properties: {
    fixed: {
      type: Boolean,
      value: false
    },
    beforeWidth: {
      type: String,
      value: '20%'
    },
    borderBottom: {
      type: Boolean,
      value: false
    },
    hideBottomBorder: {
      type: Boolean,
      value: false
    }
  },
  data: {
    paddingTop: 24, // 导航顶部填充高度 
    menuBtnHeight: 32, // 胶囊高度
    menuBtnLeft: 281, // 胶囊左边界
  },
  lifetimes: {
    attached() {
      // 获取胶囊信息
      const MenuBtnInfo = wx.getMenuButtonBoundingClientRect();
      // console.log(MenuBtnInfo);
      this.setData({
        paddingTop: MenuBtnInfo.top,
        menuBtnHeight: MenuBtnInfo.height,
        menuBtnLeft: MenuBtnInfo.left
      });
    }
  },
  methods: {

  }
})