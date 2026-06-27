const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const getOpenId = () => {
  const { OPENID } = cloud.getWXContext()

  return {
    openid: OPENID
  }
}

exports.main = async (event, context) => {
  switch (event.type) {
    case 'getOpenId':
      return getOpenId()
  }
}
