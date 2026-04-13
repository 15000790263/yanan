# 媒体选择工具函数设计

## 需求概述

封装一个调用相机拍照、打开手机相册、调用摄像头录制视频的工具函数，弹窗让用户选择功能，拿到文件对象作为返回值。

## 实现方式

**函数封装**（非组件），放在 `src/utils/media.js`

理由：
- 调用简单，一行代码搞定
- 弹窗由 Vant ActionSheet 内部处理，无需暴露 UI
- 项目已有 `getPhoto()`、`getVideo()` 等工具函数可直接复用

## API 设计

```js
import { getMedia } from '@/utils/media'

// 全部功能（默认）
const file = await getMedia()

// 仅拍照
const file = await getMedia(['camera'])

// 拍照 + 相册
const file = await getMedia(['camera', 'album'])

// 拍照 + 录像
const file = await getMedia(['camera', 'record'])
```

## 参数规则

- 默认（不传）：显示全部三个选项
- 传空数组 `[]`：显示全部三个选项
- 传数组：只显示指定的功能

## 返回值

- 成功：返回 `Blob` 文件对象
- 失败/取消：返回 `false`

## 内部实现

| 操作 | 调用函数 | 说明 |
|------|---------|------|
| 拍照 | `getPhoto()` | 复用 `cordova-tools.js` 现有实现 |
| 相册 | 新增 `getAlbum()` | 调用 Cordova 相册 API |
| 录像 | `getVideo()` | 复用 `video-capture.jsx` 现有实现 |

## 弹窗设计

- 使用 Vant `ActionSheet`
- 简洁风格，3个选项：
  1. 拍照
  2. 从相册选择
  3. 录像
- 用户选择或取消后关闭

## 文件位置

- `src/utils/media.js` - 新建