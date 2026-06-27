# 仓库指南

## 项目结构与模块组织

本仓库是原生微信小程序，并接入 CloudBase 云函数。小程序源码位于 `miniprogram/`：全局入口是 `app.js`、`app.json`、`app.wxss`；页面按 `pages/<page>/index.{js,json,wxml,wxss}` 组织。当前页面位于 `miniprogram/pages/index/`。

云函数位于 `cloudfunctions/<functionName>/`。当前函数是 `cloudfunctions/quickstartFunctions/`，包含独立的 `package.json`、`index.js` 和 `config.json`。微信开发者工具配置在 `project.config.json`；本机私有配置可能出现在 `project.private.config.json`。

## 开发、构建与运行命令

仓库根目录没有 `package.json`，因此不要假设存在根级 npm 命令。

- `cd cloudfunctions/quickstartFunctions && npm install`：安装当前云函数依赖。
- `./uploadCloudFunction.sh`：通过脚本中的 `installPath`、`envId`、`projectPath` 变量部署 `quickstartFunctions`。
- 微信开发者工具：导入仓库根目录，用于编译、预览、上传小程序，以及部署云函数。

`cloudfunctions/quickstartFunctions/package.json` 中的 `npm test` 是默认占位脚本，会直接报错退出，不应作为有效测试命令使用。

## 代码风格与命名规范

使用 2 空格缩进，与 `project.config.json` 保持一致。JavaScript 使用单引号，不使用分号。小程序页面逻辑放在 `Page({ ... })` 中，全局初始化放在 `App({ ... })` 中。数据字段和方法使用清晰的 camelCase 命名，例如 `getOpenId`、`loading`、`error`。

新增页面时，将 `.js`、`.json`、`.wxml`、`.wxss` 放在同一个 `miniprogram/pages/<page>/` 目录。新增云函数时，目录名应与部署函数名一致，入口文件保持为 `index.js`。

## 测试说明

当前未配置自动化测试框架，也没有覆盖率要求。界面变更应通过微信开发者工具编译和预览检查。CloudBase 变更应先部署目标云函数，再通过对应小程序流程触发，例如 `wx.cloud.callFunction({ name: 'quickstartFunctions' })`。

## 提交与 Pull Request 规范

当前 checkout 没有 `.git` 元数据，因此无法确认既有提交规范。建议使用简洁的祈使句提交信息，例如 `feat: add decision result page` 或 `fix: handle OpenID fetch error`。

Pull Request 应包含变更摘要、影响到的小程序页面或云函数、手动验证说明，以及可见 UI 变更的截图。涉及 CloudBase 环境、函数部署或配置变化时，需要单独说明。

## 安全与配置提示

不要提交密钥、访问令牌或个人机器路径。CloudBase 环境 ID 和函数名应保持明确、可追踪，并与 `miniprogram/app.js`、`project.config.json` 中的配置一致。
