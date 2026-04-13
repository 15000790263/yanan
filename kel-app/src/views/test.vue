<template>
  <div style="padding: 20px">
    <h3>getMedia 测试</h3>

    <van-button type="primary" @click="testAll" style="margin-bottom: 10px">
      全部功能 (拍照/相册/录像)
    </van-button>

    <van-button type="primary" @click="testCamera" style="margin-bottom: 10px"> 仅拍照 </van-button>

    <van-button type="primary" @click="testCameraAlbum" style="margin-bottom: 10px">
      拍照 + 相册
    </van-button>

    <div v-if="fileInfo" style="margin-top: 20px">
      <p>类型: {{ fileInfo.type }}</p>
      <p>大小: {{ fileInfo.size }}</p>
      <p v-if="url">地址: {{ url }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { getMedia } from '@/utils/media';
import { batchUpload } from '@/api/system';
import { showToast, showLoadingToast, closeToast } from 'vant';

const fileInfo = ref(null);
const url = ref('');

async function testAll() {
  showLoadingToast({ message: '处理中...', forbidClick: true });
  const file = await getMedia();
  if (!file) {
    closeToast();
    showToast('获取失败或取消');
    return;
  }

  try {
    const res = await batchUpload([file]);
    url.value = res.data?.url || '';
    fileInfo.value = {
      type: file.type,
      size: (file.size / 1024).toFixed(2) + ' KB',
    };
    showToast('上传成功');
  } catch (e) {
    showToast('上传失败');
  } finally {
    closeToast();
  }
}

async function testCamera() {
  showLoadingToast({ message: '处理中...', forbidClick: true });
  const file = await getMedia(['camera']);
  if (!file) {
    closeToast();
    showToast('失败或取消');
    return;
  }

  try {
    const res = await batchUpload([file]);
    url.value = res.data?.url || '';
    fileInfo.value = { type: file.type, size: (file.size / 1024).toFixed(2) + ' KB' };
    showToast('拍照成功');
  } catch {
    showToast('上传失败');
  } finally {
    closeToast();
  }
}

async function testCameraAlbum() {
  showLoadingToast({ message: '处理中...', forbidClick: true });
  const file = await getMedia(['camera', 'album']);
  if (!file) {
    closeToast();
    showToast('失败或取消');
    return;
  }

  try {
    const res = await batchUpload([file]);
    url.value = res.data?.url || '';
    fileInfo.value = { type: file.type, size: (file.size / 1024).toFixed(2) + ' KB' };
    showToast('成功');
  } catch {
    showToast('上传失败');
  } finally {
    closeToast();
  }
}
</script>
