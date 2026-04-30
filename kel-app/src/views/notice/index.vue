<template>
  <div class="notice-page">
    <!-- 顶部导航栏 -->
    <van-nav-bar title="通知公告" left-arrow @click-left="goBack">
      <template #right>
        <span class="add-btn" @click="showAddPopup = true">新增</span>
      </template>
    </van-nav-bar>

    <!-- 标签页 -->
    <div class="tab-bar">
      <div
        v-for="(tab, index) in tabs"
        :key="index"
        :class="['tab-item', { active: activeTab === tab.key }]"
        @click="switchTab(tab.key)"
      >
        <span class="tab-text">{{ tab.name }}</span>
        <span v-if="tab.key === 'todo' && tab.badge > 0" class="badge">{{ tab.badge }}</span>
      </div>
    </div>

    <!-- 内容区域 -->
    <div class="content">
      <!-- 公告列表 -->
      <van-list
        v-model:loading="loading"
        :finished="listFinished"
        :immediate-check="false"
        finished-text="没有更多了"
        @load="onLoadMore"
      >
        <div
          v-for="(item, index) in cardList"
          :key="index"
          class="card-item"
          @click="openDetailPopup(item)"
        >
          <div class="card-content-wrap">
            <div class="card-header">
              <span v-if="item.type" class="card-type" :class="'type-' + item.type">{{
                getTypeLabel(item.type)
              }}</span>
              <span class="card-time">{{ formatDate(item.time) }}</span>
            </div>
            <p class="card-title">{{ item.title }}</p>
            <p class="card-content">{{ item.content }}</p>
          </div>
          <div class="card-image">
            <img
              v-if="item.smallImageList && item.smallImageList.length > 0"
              :src="item.smallImageList[0]"
              alt=""
              @error="handleImageError"
            />
            <img v-else src="@/assets/image/notice/bg.png" alt="" />
          </div>
        </div>
        <van-empty v-if="!loading && cardList.length === 0" description="暂无数据" />
      </van-list>
    </div>

    <!-- 新增弹窗 -->
    <van-popup v-model:show="showAddPopup" position="bottom" round :style="{ height: '85%' }">
      <div class="add-popup">
        <div class="popup-header">
          <span class="popup-title">新增通知</span>
          <van-icon name="cross" @click="showAddPopup = false" />
        </div>
        <van-tabs v-model:active="addFormCategory" shrink>
          <van-tab title="公告" name="notice" />
          <van-tab title="晨会" name="meeting" />
        </van-tabs>
        <div class="popup-form">
          <van-form @submit="handleSubmit">
            <van-cell-group>
              <van-field
                v-model="addForm.title"
                name="title"
                label="标题"
                placeholder="请输入标题"
                :rules="[{ required: true, message: '请输入标题' }]"
              />
              <van-field
                v-if="addFormCategory === 'notice'"
                v-model="addForm.type"
                is-link
                readonly
                name="type"
                label="类型"
                placeholder="请选择类型"
                @click="showTypePicker = true"
                :rules="[{ required: true, message: '请选择类型' }]"
              />
              <van-field
                v-model="addForm.publishDate"
                readonly
                name="publishDate"
                label="发布日期"
              />
              <van-field
                v-model="addForm.content"
                name="content"
                label="内容"
                type="textarea"
                rows="4"
                placeholder="请输入内容"
                :rules="[{ required: true, message: '请输入内容' }]"
              />
              <van-field class="image-field" name="images" label="图片">
                <template #input>
                  <div class="attachment-area">
                    <div
                      v-for="(file, fileIndex) in addForm.imageFiles"
                      :key="fileIndex"
                      class="preview-item"
                    >
                      <img
                        v-if="file.blobUrl"
                        :src="file.blobUrl"
                        @click="
                          previewImage(
                            addForm.imageFiles.map(f => f.blobUrl),
                            fileIndex
                          )
                        "
                      />
                      <img
                        v-else-if="file.url"
                        :src="file.url"
                        @click="
                          previewImage(
                            addForm.imageFiles.map(f => f.url),
                            fileIndex
                          )
                        "
                      />
                      <van-icon
                        name="cross"
                        class="preview-delete"
                        @click.stop="removeImage(fileIndex)"
                      />
                    </div>
                    <div class="attachment-content" @click="handleAddImage">
                      <van-icon name="photograph" class="upload-icon" />
                    </div>
                  </div>
                </template>
              </van-field>
            </van-cell-group>
            <div class="popup-footer">
              <van-button round block type="primary" native-type="submit" :loading="submitLoading">
                提交
              </van-button>
            </div>
          </van-form>
        </div>
      </div>
    </van-popup>

    <!-- 类型选择器 -->
    <van-popup v-model:show="showTypePicker" position="bottom">
      <van-picker
        :columns="typeColumns"
        @confirm="onTypeConfirm"
        @cancel="showTypePicker = false"
      />
    </van-popup>

    <!-- 详情弹窗 -->
    <van-popup
      v-model:show="showDetailPopup"
      position="right"
      :style="{ height: '100%', width: '100%' }"
    >
      <div v-if="detailItem" class="detail-popup">
        <van-nav-bar title="详情" left-arrow @click-left="showDetailPopup = false" />
        <div class="detail-content">
          <!-- 图片轮播 -->
          <div
            v-if="detailItem.imageList && detailItem.imageList.length > 0"
            class="detail-swipe-wrap"
          >
            <van-swipe class="detail-swipe" :loop="true" indicator-color="#fff">
              <van-swipe-item v-for="(img, idx) in detailItem.imageList" :key="idx">
                <img :src="img" @click="previewImage(detailItem.imageList, idx)" alt="" />
              </van-swipe-item>
            </van-swipe>
          </div>
          <!-- 标题 -->
          <h2 class="detail-title">{{ detailItem.title }}</h2>
          <!-- 信息标签 -->
          <div class="detail-info">
            <span v-if="detailItem.type" class="detail-type" :class="'type-' + detailItem.type">{{
              getTypeLabel(detailItem.type)
            }}</span>
            <span class="detail-time">{{ formatDate(detailItem.time) }}</span>
          </div>
          <!-- 内容 -->
          <div class="detail-text">{{ detailItem.content }}</div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import dayjs from 'dayjs';
import { getBusinessNoticeList, addNotice, batchUpload, getFileInfo } from '@/api/notice';
import {
  showToast,
  showLoadingToast,
  closeToast,
  Empty as vanEmpty,
  showImagePreview,
  Swipe as vanSwipe,
  SwipeItem as vanSwipeItem,
  Popup as vanPopup,
  Form as vanForm,
  Field as vanField,
  CellGroup as vanCellGroup,
  Button as vanButton,
  Picker as vanPicker,
  NavBar as vanNavBar,
  Tabs as vanTabs,
  Tab as vanTab,
  List as vanList,
} from 'vant';
import { useDict } from '@/utils/dict';
import config from '@/config';
import { getMedia } from '@/utils/media';

const router = useRouter();

const activeTab = ref('');

// 初始化
onMounted(() => {
  const secondCategory = notice_announcement_category.value?.[1];
  if (secondCategory) {
    activeTab.value = secondCategory.value;
    // 初始加载第一页
    fetchNoticeListByCategory(secondCategory.value);
  }
});
const cardList = ref([]);
const loading = ref(false);
const listFinished = ref(false);
const pageNum = ref(1);
const pageSize = ref(10);

// 新增弹窗相关
const showAddPopup = ref(false);
const submitLoading = ref(false);
const showTypePicker = ref(false);
const showDetailPopup = ref(false);
const detailItem = ref(null);

// 新增表单分类：notice=公告(2)，meeting=晨会(3)
const addFormCategory = ref('notice');

const addForm = ref({
  title: '',
  type: '',
  typeValue: '', // 类型对应的value值
  publishDate: getCurrentDateTime(),
  content: '',
  imageFiles: [], // 上传组件绑定的文件数组
  fileIds: [], // 上传后的文件ID数组
});

// 切换Tab时重置所有填入的内容
watch(addFormCategory, () => {
  addForm.value.title = '';
  addForm.value.type = '';
  addForm.value.typeValue = '';
  addForm.value.content = '';
  // 清理图片blobUrl
  addForm.value.imageFiles.forEach(f => {
    if (f.blobUrl) URL.revokeObjectURL(f.blobUrl);
  });
  addForm.value.imageFiles = [];
  addForm.value.fileIds = [];
});

// 弹窗关闭时重置表单
watch(showAddPopup, val => {
  if (!val) {
    addFormCategory.value = 'notice';
    addForm.value = {
      title: '',
      type: '',
      typeValue: '',
      publishDate: getCurrentDateTime(),
      content: '',
      imageFiles: [],
      fileIds: [],
    };
  }
});

// 获取当前时间格式化字符串
function getCurrentDateTime() {
  return dayjs().format('YYYY-MM-DD HH:mm:ss');
}

// 格式化日期为 YYYY-MM-DD
function formatDate(dateStr) {
  if (!dateStr) return '';
  return dayjs(dateStr).format('YYYY-MM-DD');
}

// 获取字典数据
const { notice_announcement_announcement_type, notice_announcement_category } = useDict(
  'notice_announcement_announcement_type',
  'notice_announcement_category'
);

// 标签页 - 全部从字典获取
const tabs = computed(() => {
  return (
    notice_announcement_category.value?.map(item => ({
      name: item.label,
      key: item.value,
      category: item.value,
      badge: 0,
    })) || []
  );
});

// 类型选择器列
const typeColumns = computed(() => {
  if (notice_announcement_announcement_type.value) {
    return notice_announcement_announcement_type.value.map(item => ({
      text: item.label,
      value: item.value,
    }));
  }
  return [];
});

// 切换标签
function switchTab(key) {
  activeTab.value = key;
  pageNum.value = 1;
  listFinished.value = false;
  cardList.value = [];
  // 切换tab时主动加载
  onLoadMore();
}

// 加载更多
function onLoadMore() {
  if (listFinished.value) {
    loading.value = false;
    return;
  }
  loading.value = true;
  fetchNoticeListByCategory(activeTab.value);
}

// 根据category查询通知列表
async function fetchNoticeListByCategory(category) {
  try {
    if (pageNum.value === 1) {
      showLoadingToast({ message: '加载中...', forbidClick: true });
    }
    const { data: res } = await getBusinessNoticeList({
      pageNum: pageNum.value,
      pageSize: pageSize.value,
      category: category,
    });
    loading.value = false;

    if (res.code === 200) {
      const newList = (res.rows || []).map(item => {
        // 处理图片地址
        let imageList = [];
        if (item.files) {
          const fileArr = item.files.split(';');
          imageList = fileArr.map(url => {
            if (url.startsWith('http')) return url;
            return config.fileUrl + url;
          });
        }
        return {
          id: item.id,
          title: item.title,
          content: item.content,
          time: item.publishDate || item.createTime,
          type: item.type,
          files: item.files,
          status: item.status,
          imageList: imageList,
          smallImageList: imageList.map(url => {
            if (url.includes('_thumb.')) {
              return url;
            } else {
              return url.replace(/(\.\w+)$/, '_thumb$1');
            }
          }),
        };
      });
      // 分页追加：第一页替换，后续追加
      if (pageNum.value === 1) {
        cardList.value = newList;
      } else {
        cardList.value.push(...newList);
      }
      // 判断是否加载完成
      if (newList.length < pageSize.value) {
        listFinished.value = true;
      }
      pageNum.value++;
    } else {
      showToast(res.msg || '获取列表失败');
    }
  } catch (error) {
    loading.value = false;
    showToast('获取列表失败');
  } finally {
    closeToast();
  }
}

// 查询多个类型的通知列表（已废弃）
async function fetchNoticeListByTypes(types) {
  loading.value = true;
  showLoadingToast({ message: '加载中...', forbidClick: true });
  try {
    const allRows = [];
    for (const type of types) {
      const { data: res } = await getBusinessNoticeList({
        pageNum: 1,
        pageSize: 1000,
        type: type,
      });
      if (res.code === 200 && res.rows) {
        allRows.push(...res.rows);
      }
    }
    // 按时间倒序
    allRows.sort(
      (a, b) => new Date(b.publishDate || b.createTime) - new Date(a.publishDate || a.createTime)
    );
    cardList.value = allRows.map(item => {
      let imageList = [];
      if (item.files) {
        const fileArr = item.files.split(';');
        imageList = fileArr.map(url => {
          if (url.startsWith('http')) return url;
          return config.fileUrl + url;
        });
      }
      return {
        id: item.id,
        title: item.title,
        content: item.content,
        time: item.publishDate || item.createTime,
        type: item.type,
        files: item.files,
        status: item.status,
        imageList: imageList,
        smallImageList: imageList.map(url => {
          if (url.includes('_thumb.')) {
            return url;
          } else {
            return url.replace(/(\.\w+)$/, '_thumb$1');
          }
        }),
      };
    });
  } catch (error) {
    showToast('获取列表失败');
  } finally {
    closeToast();
    loading.value = false;
  }
}

function goBack() {
  router.back();
}

// 显示详情弹窗
function openDetailPopup(item) {
  detailItem.value = item;
  showDetailPopup.value = true;
}

// 根据type获取类型标签，从字典动态获取
function getTypeLabel(type) {
  if (!type || !notice_announcement_announcement_type.value) return '通知';
  const item = notice_announcement_announcement_type.value.find(i => i.value == type);
  return item ? item.label : '通知';
}

// 类型选择确认
function onTypeConfirm({ selectedValues, selectedOptions }) {
  const selectedItem = selectedOptions[0];
  addForm.value.type = selectedItem.text;
  addForm.value.typeValue = selectedItem.value;
  showTypePicker.value = false;
}

// 日期选择确认

// 添加图片
async function handleAddImage() {
  const blob = await getMedia(['camera', 'album']);
  if (!blob) return;

  const blobUrl = URL.createObjectURL(blob);
  addForm.value.imageFiles.push({
    file: blob,
    blobUrl,
  });
}

// 移除图片
function removeImage(index) {
  const file = addForm.value.imageFiles[index];
  if (file?.blobUrl) {
    URL.revokeObjectURL(file.blobUrl);
  }
  addForm.value.imageFiles.splice(index, 1);
}

// 提交表单
async function handleSubmit() {
  submitLoading.value = true;
  try {
    // 处理图片上传
    let filesStr = '';
    const newFiles = addForm.value.imageFiles.filter(f => f.file && !f.url);
    const existingIds = addForm.value.imageFiles.filter(f => f.id).map(f => f.id);

    if (newFiles.length > 0) {
      const fileList = newFiles.map(f => f.file);
      const { data: uploadRes } = await batchUpload(fileList);
      if (uploadRes.code === 200) {
        const newFileIds = uploadRes.data || [];
        const allFileIds = [...existingIds, ...newFileIds];
        if (allFileIds.length > 0) {
          const fileNamePromises = allFileIds.map(id => getFileInfo(id));
          const fileNameRes = await Promise.all(fileNamePromises);
          const fileNames = fileNameRes
            .filter(res => res.data?.code === 200)
            .map(res => res.data.data.fileName);
          filesStr = fileNames.join(';');
        }
      }
    } else if (existingIds.length > 0) {
      const fileNamePromises = existingIds.map(id => getFileInfo(id));
      const fileNameRes = await Promise.all(fileNamePromises);
      const fileNames = fileNameRes
        .filter(res => res.data?.code === 200)
        .map(res => res.data.data.fileName);
      filesStr = fileNames.join(';');
    }

    // 根据Tab设置category和type
    const categoryMap = { notice: '2', meeting: '3' };
    const category = categoryMap[addFormCategory.value];
    // 晨会时type默认传"1"，公告时使用选择的typeValue
    const type = addFormCategory.value === 'meeting' ? '1' : addForm.value.typeValue;

    const params = {
      title: addForm.value.title,
      category: category,
      type: type,
      publishDate: addForm.value.publishDate,
      content: addForm.value.content,
      files: filesStr,
      status: '0', // 草稿状态
    };

    const { data: res } = await addNotice(params);
    if (res.code === 200) {
      showToast('提交成功');
      showAddPopup.value = false;
      // 重置表单
      addForm.value = {
        title: '',
        type: '',
        typeValue: '',
        publishDate: getCurrentDateTime(),
        content: '',
        imageFiles: [],
        fileIds: [],
      };
      // 刷新列表（从第一页开始）
      if (activeTab.value) {
        pageNum.value = 1;
        fetchNoticeListByCategory(activeTab.value);
      }
    } else {
      showToast(res.msg || '提交失败');
    }
  } catch (error) {
    showToast('提交失败');
  } finally {
    submitLoading.value = false;
  }
}

// 预览图片
function previewImage(images, startPosition) {
  if (images && images.length > 0) {
    showImagePreview({
      images,
      startPosition: startPosition,
    });
  }
}

function handleImageError(event) {
  event.target.src = '/src/assets/image/notice/bg.png';
}
</script>

<style scoped lang="less">
.notice-page {
  width: 100%;
  height: 100vh;
  background: #f0f2f5;
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);

  /* 顶部导航栏 */
  :deep(.van-nav-bar) {
    .van-nav-bar__title {
      color: #fff;
      font-weight: bold;
    }

    .van-nav-bar__left,
    .van-nav-bar__right {
      i {
        color: #fff;
      }
    }

    .van-nav-bar__right {
      .add-btn {
        color: #fff;
        font-size: 14px;
        padding: 6px 16px;
        border-radius: 20px;
        box-shadow: 0 4px 12px rgba(74, 158, 255, 0.3);
        background: rgba(255, 255, 255, 0.2);
        -webkit-backdrop-filter: blur(10px);
        backdrop-filter: blur(10px);
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        border: 1px solid rgba(255, 255, 255, 0.3);
      }
    }
  }
}

/* 标签页 */
.tab-bar {
  position: fixed;
  top: 48px;
  left: 0;
  right: 0;
  background: #fff;
  display: flex;
  align-items: center;
  padding: 12px 16px;
  gap: 12px;
  z-index: 99;
  overflow-x: auto;
}

.tab-item {
  flex-shrink: 0;
  padding: 8px 16px;
  border: 1px solid #1976d2;
  border-radius: 999px;
  color: #1976d2;
  font-size: 14px;
  position: relative;
  background: #fff;
}

.tab-item.active {
  background: #1976d2;
  color: #fff;
}

.tab-text {
  position: relative;
}

.badge {
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 18px;
  height: 18px;
  background: #f44336;
  color: #fff;
  font-size: 11px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 5px;
}

/* 内容区域 */
.content {
  padding: 12px 16px;
  overflow-y: auto;
  margin-top: 63px;
  height: calc(100% - 46px - 63px); /* 减去导航栏和标签页高度 */
}

.card-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.empty-wrap {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
}

.card-item {
  display: flex;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  height: 120px;
  cursor: pointer;
  margin-bottom: 12px;

  &:last-child {
    margin-bottom: 0;
  }
}

.card-content-wrap {
  flex: 1;
  padding: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.card-image {
  width: 120px;
  height: 120px;
  flex-shrink: 0;
  background: #d0d0d0;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

:deep(.van-swipe-item) {
  img {
    width: 100%;
    height: 100%;
    object-fit: fill;
  }
}

.card-text {
  padding: 12px 16px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.card-type {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
}

.card-type.type-2 {
  color: #1976d2;
  background: #e3f2fd;
}

.card-type.type-3 {
  color: #388e3c;
  background: #e8f5e9;
}

.card-type.type-4 {
  color: #f57c00;
  background: #fff3e0;
}

.card-type.type-5 {
  color: #7b1fa2;
  background: #f3e5f5;
}

.card-time {
  font-size: 12px;
  color: #999;
}

.card-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin: 0 0 6px 0;
  line-height: 1.4;
}

.card-content {
  font-size: 13px;
  color: #666;
  margin: 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  /* 标准属性 */
  line-clamp: 2;
}

/* 新增弹窗 */
.add-popup {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #f0f7ff 0%, #ffffff 100%);
}

.popup-form {
  flex: 1;
  overflow-y: auto;
  padding: 16px;

  :deep(.van-cell-group) {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(74, 158, 255, 0.1);
    overflow: hidden;

    .van-cell {
      padding: 16px;
      font-size: 14px;

      &::after {
        left: 16px;
        right: 16px;
        border-color: rgba(74, 158, 255, 0.1);
      }

      &:last-child::after {
        display: none;
      }

      .van-cell__title {
        color: #6b7280;
        font-size: 13px;
      }

      .van-cell__value {
        color: #1a1a2e;
        font-weight: 500;
      }
    }

    .van-field {
      background: transparent;

      &::after {
        display: none;
      }

      .van-field__label {
        color: #6b7280;
        font-size: 13px;
        width: 70px;
        flex: none;
      }

      .van-field__control {
        font-size: 14px;
        color: #1a1a2e;

        &::placeholder {
          color: #9ca3af;
        }
      }

      .van-field__body {
        background: rgba(74, 158, 255, 0.03);
        border-radius: 10px;
        padding: 12px;
      }

      &.van-cell--required::before {
        color: #4a9eff;
      }
    }
  }
}

.popup-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: linear-gradient(135deg, #4a9eff, #00b4d8);
  color: #fff;

  .popup-title {
    font-size: 17px;
    font-weight: 600;
    color: #fff;
  }

  .van-icon {
    font-size: 22px;
    opacity: 0.9;
  }
}

/* 新增弹窗中的tabs */
.add-popup {
  :deep(.van-tabs) {
    background: #fff;
    padding: 12px 16px;

    .van-tabs__nav {
      background: transparent;
    }

    .van-tabs__line {
      background: #4a9eff;
    }

    .van-tab {
      font-size: 17px;
      color: #666;
    }

    .van-tab--active {
      color: #4a9eff;
      font-weight: 600;
    }
  }
}

.popup-footer {
  flex-shrink: 0;
  padding: 20px 16px;
  background: #fff;
  border-top: 1px solid rgba(74, 158, 255, 0.1);

  .van-button {
    height: 48px;
    font-size: 16px;
    font-weight: 600;
    background: linear-gradient(135deg, #4a9eff, #00b4d8);
    border: none;
    border-radius: 24px;
    box-shadow: 0 4px 16px rgba(74, 158, 255, 0.3);

    &:active {
      transform: scale(0.98);
      box-shadow: 0 2px 8px rgba(74, 158, 255, 0.2);
    }
  }
}

/* 图片上传区域 */
:deep(.image-field) {
  .van-field__value {
    overflow: visible !important;
  }
}

.attachment-area {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.preview-item {
  position: relative;
  width: 80px;
  height: 80px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 12px;
    border: 2px solid rgba(74, 158, 255, 0.2);
  }

  .preview-delete {
    position: absolute;
    top: -6px;
    right: -6px;
    width: 22px;
    height: 22px;
    font-size: 16px;
    color: #fff;
    background: linear-gradient(135deg, #ff6b6b, #ee5a5a);
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 8px rgba(238, 90, 90, 0.4);
  }
}

.attachment-content {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  background: rgba(74, 158, 255, 0.05);
  border: 2px dashed rgba(74, 158, 255, 0.3);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s;

  &:active {
    border-color: #4a9eff;
    background: rgba(74, 158, 255, 0.1);
  }

  .upload-icon {
    font-size: 24px;
    color: #4a9eff;
  }
}

/* 详情弹窗 */
.detail-popup {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f0f2f5;
}

.detail-content {
  flex: 1;
  overflow-y: auto;
  background: #fff;
}

.detail-swipe-wrap {
  width: 100%;
  height: 250px;
  background: #f5f5f5;
}

.detail-swipe {
  width: 100%;
  height: 100%;
}

.detail-swipe img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.detail-title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  padding: 16px;
  margin: 0;
}

.detail-info {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 16px 16px;
}

.detail-time {
  font-size: 12px;
  color: #999;
}

.detail-text {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
  padding: 0 16px 16px;
  white-space: pre-wrap;
  word-break: break-all;
}

.detail-images {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.detail-content-text {
  white-space: pre-wrap;
  word-break: break-all;
  line-height: 1.6;
}

.detail-type {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
}

.detail-type.type-2 {
  color: #1976d2;
  background: #e3f2fd;
}

.detail-type.type-3 {
  color: #388e3c;
  background: #e8f5e9;
}

.detail-type.type-4 {
  color: #f57c00;
  background: #fff3e0;
}

.detail-type.type-5 {
  color: #7b1fa2;
  background: #f3e5f5;
}

.detail-image-item {
  width: calc(50% - 4px);
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 8px;
}

.detail-image-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
