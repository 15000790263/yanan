/* eslint-disable no-undef */
import { showDialog, closeDialog } from 'vant';
import { h } from 'vue';
import { getPhoto, getPermissions } from './cordova-tools';
import { getVideo } from './video-capture';

/**
 * @description 从相册选择图片
 * @returns {Promise<Blob|false>}
 */
export async function getAlbum() {
  const res = await getPermissions('READ_EXTERNAL_STORAGE', 'WRITE_EXTERNAL_STORAGE');
  if (!res) return false;

  return new Promise(resolve => {
    navigator.camera.getPicture(
      url => {
        window.resolveLocalFileSystemURL(
          `file://${url}`,
          fileEntry => {
            fileEntry.file(file => {
              const reader = new FileReader();
              reader.readAsArrayBuffer(file);
              reader.onload = e => {
                const blob = new Blob([e.target.result], { type: file.type });
                resolve(blob);
              };
            });
          },
          error => {
            console.error('获取文件失败', error);
          }
        );
      },
      () => resolve(false),
      {
        sourceType: Camera.PictureSourceType.SAVEDPHOTOALBUM,
        destinationType: Camera.DestinationType.FILE_URI,
      }
    );
  });
}

const ACTIONS = {
  camera: { name: '拍照', action: getPhoto },
  album: { name: '从相册选择', action: getAlbum },
  record: { name: '录像', action: getVideo },
};

/**
 * @description 媒体选择工具函数
 * @param {string[]} [types] - 可选的功能数组，如 ['camera', 'album', 'record']。不传或传空数组显示全部
 * @returns {Promise<Blob|false>} 成功返回 Blob，失败或取消返回 false
 *
 * @example
 * // 全部功能
 * const file = await getMedia()
 *
 * // 仅拍照
 * const file = await getMedia(['camera'])
 *
 * // 拍照 + 相册
 * const file = await getMedia(['camera', 'album'])
 */
export async function getMedia(types) {
  const allTypes = ['camera', 'album', 'record'];
  const selectedTypes = types?.length ? types : allTypes;

  const options = selectedTypes.map(type => ACTIONS[type].name);

  return new Promise(resolve => {
    showDialog({
      title: '选择操作',
      message: () =>
        h('div', { class: 'media-select' }, [
          ...options.map((name, index) =>
            h(
              'div',
              {
                class: 'media-option',
                style:
                  'padding: 12px 0; text-align: center; border-bottom: 1px solid #eee; cursor: pointer;',
                onClick: () => {
                  closeDialog();
                  ACTIONS[selectedTypes[index]].action().then(resolve);
                },
              },
              name
            )
          ),
        ]),
      showConfirmButton: false,
      showCancelButton: true,
      cancelButtonText: '取消',
      cancel: () => resolve(false),
    });
  });
}
