# 媒体选择工具函数实现计划

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 封装 `getMedia()` 函数，提供拍照、相册选择、视频录制三个功能的统一入口

**Architecture:** 在 `src/utils/media.js` 中实现，通过 Vant ActionSheet 弹出选择菜单，根据用户选择调用 `getPhoto()`、`getAlbum()`、`getVideo()` 处理各类媒体文件

**Tech Stack:** Vant ActionSheet、Cordova Camera Plugin、Cordova Media Plugin

---

## Chunk 1: 创建 media.js 并实现 getAlbum()

**Files:**
- Create: `kel-app/src/utils/media.js`

**Dependencies:**
- 复用 `cordova-tools.js` 中的 `getPermissions()`
- 复用 `video-capture.jsx` 中的 `getVideo()`

- [ ] **Step 1: 创建 media.js 文件**

```js
import { showActionSheet } from 'vant'
import { getPhoto, getPermissions } from './cordova-tools'
import { getVideo } from './video-capture'

/**
 * @description 从相册选择图片
 * @returns {Promise<Blob|false>}
 */
export async function getAlbum() {
  return new Promise(resolve => {
    // ...
  })
}
```

- [ ] **Step 2: 实现 getAlbum() 核心逻辑**

调用 Cordova ImagePicker 插件，打开相册选择图片，转换为 Blob 返回

- [ ] **Step 3: 实现 getMedia() 主函数**

根据传入的选项数组决定显示哪些菜单项，调用 ActionSheet，用户选择后执行对应操作

- [ ] **Step 4: 提交代码**

```bash
git add kel-app/src/utils/media.js
git commit -m "feat(media): 添加 getMedia 媒体选择工具函数"
```

---

## 实现细节

### getAlbum() 实现

```js
export async function getAlbum() {
  const res = await getPermissions('READ_EXTERNAL_STORAGE', 'WRITE_EXTERNAL_STORAGE')
  if (!res) return false

  return new Promise(resolve => {
    navigator.camera.getPicture(
      url => {
        window.resolveLocalFileSystemURL(url, fileEntry => {
          fileEntry.file(file => {
            const reader = new FileReader()
            reader.readAsArrayBuffer(file)
            reader.onload = e => {
              const blob = new Blob([e.target.result], { type: file.type })
              resolve(blob)
            }
          })
        })
      },
      () => resolve(false),
      {
        sourceType: Camera.PictureSourceType.PHOTOLIBRARY,
        destinationType: Camera.DestinationType.FILE_URI,
      }
    )
  })
}
```

### getMedia() 实现

```js
const ACTIONS = {
  camera: { name: '拍照', action: getPhoto },
  album: { name: '从相册选择', action: getAlbum },
  record: { name: '录像', action: getVideo },
}

export async function getMedia(types) {
  const allTypes = ['camera', 'album', 'record']
  const selectedTypes = types?.length ? types : allTypes

  const actions = selectedTypes.map(type => ACTIONS[type].name)

  return new Promise(resolve => {
    showActionSheet({
      title: '选择操作',
      actions: actions.map((name, index) => ({ name, index })),
    }).then(({ selectedIndex }) => {
      if (selectedIndex === undefined) {
        resolve(false)
        return
      }
      const type = selectedTypes[selectedIndex]
      ACTIONS[type].action().then(resolve)
    }).catch(() => resolve(false))
  })
}
```
