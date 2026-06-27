Page({
  data: {
    openid: '',
    error: '',
    loading: false
  },

  getOpenId() {
    if (this.data.loading) {
      return
    }

    this.setData({
      loading: true,
      error: ''
    })

    wx.cloud.callFunction({
      name: 'quickstartFunctions',
      data: {
        type: 'getOpenId'
      }
    })
      .then((res) => {
        this.setData({
          openid: res.result.openid || '',
          loading: false
        })
      })
      .catch((err) => {
        console.error('获取 OpenID 失败', err)
        this.setData({
          error: '获取失败，请确认云函数已部署',
          loading: false
        })
      })
  }
})
