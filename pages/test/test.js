// pages/test/test.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    nodes: '这是一段文本测试<br><img src="https://fu5.web.sdo.com/10036/202203/16487335073547.png" alt="alt" style="max-width:100%; height:auto">以上是图片<br><br>这是文字颜色测试<font color="#9ae21e">测试</font><br><font color="#1ee2bb">这是文字颜色测试</font><font color="#fbe330">没有问题吧应该<br></font><a href="uid://834B19D0379E26559A0C05B6197AA60E">@雨宫奈亚</a>&nbsp; &nbsp;这是艾特测试<br><br><br><a href="url://https://www.baidu.com">这是链接测试跳转到百度</a><br><font color="#fbe330">这是视频测试<br></font><a href="bv://BV1P5411Z744">【直播回放】【苦情歌专场】届不到的恋 届得到的猫猫头 2022年2月14日20点场</a><br><font color="#fbe330"><br>这是投稿测试<br></font><a href="glamour://12307">【12307】永夏炙恋</a><br><a href="chaka://447">【447】七年回忆</a><font color="#fbe330"><br></font>'
  },

  handleTapButton() {
    wx.navigateToMiniProgram({ // 4737876862178528 pages/index/index.html?blog_id=4740691236749842
      appId: 'wx9074de28009e1111', // LgsXjtHPV?type=comment%3Ftype%3Dcomment&jumpfrom=weibocom&display=0&retcode=6102
      path: '/pages/index/index?blog_id=LgsXjtHPV'
    });
  }
})