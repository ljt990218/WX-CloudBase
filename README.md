# WXCloudBase

WXCloudBase 是一个原生微信小程序项目，当前接入 CloudBase 云开发能力。小程序端通过首页按钮调用云函数，获取并展示当前用户的 OpenID。

## 项目结构

- `miniprogram/`：小程序源码目录。
- `miniprogram/app.js`：全局启动入口，负责初始化 `wx.cloud`。
- `miniprogram/app.json`：页面注册、窗口样式和基础配置。
- `miniprogram/pages/index/`：当前首页页面，包含获取 OpenID 的交互。
- `cloudfunctions/quickstartFunctions/`：CloudBase 云函数，当前支持 `getOpenId`。
- `project.config.json`：微信开发者工具项目配置。
- `uploadCloudFunction.sh`：云函数部署脚本模板。

## 本地开发

1. 使用微信开发者工具导入仓库根目录。
2. 确认 `project.config.json` 中的 `miniprogramRoot` 为 `miniprogram/`，`cloudfunctionRoot` 为 `cloudfunctions/`。
3. 如需安装云函数依赖，进入函数目录执行：

```sh
cd cloudfunctions/quickstartFunctions
npm install
```

4. 在微信开发者工具中编译、预览小程序，并按需上传或部署云函数。

## 云函数

当前云函数名为 `quickstartFunctions`。小程序端调用示例：

```js
wx.cloud.callFunction({
  name: 'quickstartFunctions',
  data: {
    type: 'getOpenId'
  }
})
```

云函数入口在 `cloudfunctions/quickstartFunctions/index.js`。新增能力时，应在事件 `type` 分支中显式处理，不要引入未约定字段。

## 代码约定

- 使用 2 空格缩进。
- JavaScript 使用单引号，不使用分号。
- 页面代码按 `index.js`、`index.json`、`index.wxml`、`index.wxss` 放在同一页面目录。
- CloudBase 环境 ID 和函数名修改后，需要同步检查小程序端调用配置。

## 参考文档

- [云开发文档](https://developers.weixin.qq.com/miniprogram/dev/wxcloud/basis/getting-started.html)
