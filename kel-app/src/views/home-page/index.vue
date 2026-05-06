<template>
  <div class="home">
    <div class="scroll-content">
      <!-- 轮播图区域 -->
      <div
        class="banner-wrap"
        :class="{
          'with-carousel': bannerList.length > 0,
          'with-hero': !loading && bannerList.length === 0,
        }"
      >
        <van-swipe
          v-if="bannerList.length > 0"
          class="banner-swipe"
          :autoplay="3000"
          :loop="true"
          indicator-color="#4a9eff"
        >
          <van-swipe-item
            v-for="(item, index) in bannerList"
            :key="index"
            @click="openDetailPopup(item)"
          >
            <div class="banner-item">
              <img :src="item.smallImageList[0]" alt="" @error="handleImageError" />
              <div class="banner-overlay">
                <div class="banner-header">
                  <span class="banner-type" :class="'type-' + item.type">{{
                    getTypeLabel(item.type)
                  }}</span>
                </div>
                <h3 class="banner-title">{{ item.title }}</h3>
              </div>
            </div>
          </van-swipe-item>
        </van-swipe>
        <HeroHeader v-if="!loading && bannerList.length === 0" />
        <div v-else-if="loading" class="banner-skeleton"></div>
      </div>

      <!-- 项目简介 - Apple 风格数据展示 -->
      <div class="project-section">
        <div class="section-header">
          <h2 class="section-title">杏子川采油厂郝家坪联合站迁建工程</h2>
        </div>

        <!-- 核心数据指标 - KPI 看板风格 -->
        <div class="kpi-section">
          <div class="kpi-item">
            <svg
              class="kpi-icon"
              style="color: #a78bfa"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="2,14 8,8 12,11 18,4" />
              <polyline points="14,4 18,4 18,8" />
            </svg>
            <div class="kpi-label">总投资额</div>
            <div class="kpi-value">24,063<span class="kpi-unit">万元</span></div>
          </div>
          <div class="kpi-divider"></div>
          <div class="kpi-item">
            <svg
              class="kpi-icon"
              style="color: #38bdf8"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect x="2" y="8" width="4" height="10" rx="1" />
              <rect x="8" y="4" width="4" height="14" rx="1" />
              <rect x="14" y="2" width="4" height="16" rx="1" />
            </svg>
            <div class="kpi-label">原油外输规模</div>
            <div class="kpi-value">
              65<span class="kpi-sup">×10⁴</span><span class="kpi-unit">t/a</span>
            </div>
          </div>
        </div>

        <!-- 功能模块列表 -->
        <div class="module-list">
          <div class="module-item" style="--item-color: #60a5fa">
            <div class="module-icon-wrap" style="background: rgba(96, 165, 250, 0.12)">
              <svg
                class="module-icon"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M10 2L3 6l7 4 7-4-7-4z" />
                <path d="M3 6v6l7 4 7-4V6" />
              </svg>
            </div>
            <div class="module-content">
              <span class="module-title">油处理系统</span>
              <span class="module-desc">含水原油处理规模 45×10⁴m³/a</span>
            </div>
          </div>

          <div class="module-item" style="--item-color: #34d399">
            <div class="module-icon-wrap" style="background: rgba(52, 211, 153, 0.12)">
              <svg
                class="module-icon"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M3 17V7l5-3 5 3v10" />
                <path d="M3 17h14" />
                <path d="M8 10v3" />
                <path d="M13 7v6" />
              </svg>
            </div>
            <div class="module-content">
              <span class="module-title">管线建设</span>
              <span class="module-desc">进站油管 13.15km · 外输管线 3.5km · 供气管线 10.5km</span>
            </div>
          </div>

          <div class="module-item" style="--item-color: #fbbf24">
            <div class="module-icon-wrap" style="background: rgba(251, 191, 36, 0.12)">
              <svg
                class="module-icon"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="10" cy="10" r="3" />
                <path
                  d="M10 2v2M10 16v2M4.93 4.93l1.41 1.41M13.66 13.66l1.41 1.41M2 10h2M16 10h2M4.93 15.07l1.41-1.41M13.66 6.34l1.41-1.41"
                />
              </svg>
            </div>
            <div class="module-content">
              <span class="module-title">水处理 & 注水系统</span>
              <span class="module-desc">处理能力 3600m³/d · 回注能力 3600m³/d</span>
            </div>
          </div>
        </div>

        <!-- 底部备注 -->
        <div class="project-note">
          <svg viewBox="0 0 20 20" fill="currentColor" class="note-icon">
            <path
              fill-rule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clip-rule="evenodd"
            />
          </svg>
          <span>配套建设站内用电、自控通信、采暖通风、道路等其他配套工程</span>
        </div>
      </div>
    </div>

    <!-- 详情弹窗 -->
    <van-popup
      v-model:show="showDetailPopup"
      position="right"
      :style="{ height: '100%', width: '100%' }"
    >
      <div v-if="detailItem" class="detail-popup">
        <van-nav-bar title="详情" left-arrow @click-left="showDetailPopup = false" />
        <div class="detail-content">
          <div
            v-if="detailItem.imageList && detailItem.imageList.length > 0"
            class="detail-swipe-wrap"
          >
            <van-swipe class="detail-swipe" :loop="true" indicator-color="#4a9eff">
              <van-swipe-item v-for="(img, idx) in detailItem.imageList" :key="idx">
                <img :src="img" @click="previewImage(detailItem.imageList, idx)" alt="" />
              </van-swipe-item>
            </van-swipe>
          </div>
          <h2 class="detail-title">{{ detailItem.title }}</h2>
          <div class="detail-info">
            <span class="detail-type" :class="'type-' + detailItem.type">{{
              getTypeLabel(detailItem.type)
            }}</span>
            <span class="detail-time">{{ formatDate(detailItem.time) }}</span>
          </div>
          <div class="detail-text">{{ detailItem.content }}</div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import HeroHeader from './components/HeroHeader.vue';
import { getBusinessNoticeList } from '@/api/notice';
import config from '@/config';
import { useDict } from '@/utils/dict';
import {
  showImagePreview,
  Swipe as vanSwipe,
  SwipeItem as vanSwipeItem,
  Popup as vanPopup,
  NavBar as vanNavBar,
} from 'vant';
import dayjs from 'dayjs';

defineOptions({
  name: 'HomePage',
});

// 获取字典数据
const { notice_announcement_announcement_type } = useDict('notice_announcement_announcement_type');

const bannerList = ref([]);
const loading = ref(true);
const showDetailPopup = ref(false);
const detailItem = ref(null);

onMounted(() => {
  fetchBannerList();
});

async function fetchBannerList() {
  loading.value = true;
  try {
    const endTime = dayjs().format('YYYY-MM-DD');
    const beginTime = dayjs().subtract(10, 'day').format('YYYY-MM-DD');
    const { data: res } = await getBusinessNoticeList({
      pageNum: 1,
      pageSize: 10,
      category: '2',
      ['params[beginTime]']: beginTime,
      ['params[endTime]']: endTime,
    });
    if (res.code === 200) {
      bannerList.value = (res.rows || [])
        .filter(item => item.files)
        .map(item => {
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
    }
  } catch (error) {
    console.error('获取轮播数据失败', error);
  } finally {
    loading.value = false;
  }
}

function openDetailPopup(item) {
  detailItem.value = item;
  showDetailPopup.value = true;
}

function previewImage(images, startPosition) {
  if (images && images.length > 0) {
    showImagePreview({ images, startPosition });
  }
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  return dayjs(dateStr).format('YYYY-MM-DD');
}

function getTypeLabel(type) {
  if (!type || !notice_announcement_announcement_type.value) return '通知';
  const item = notice_announcement_announcement_type.value.find(i => i.value == type);
  return item ? item.label : '通知';
}

function handleImageError(event) {
  event.target.src = '/src/assets/image/notice/bg.png';
}
</script>

<style scoped lang="less">
.home {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #ecf3f7;
  font-family: 'PingFang SC', 'Inter', system-ui, sans-serif;
}
.scroll-content {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.content-bg {
  padding-bottom: 12px;
  background: #ecf3f7;
  flex: 1;
}
.sections-rail {
  width: 100%;
  padding: 0;
  box-sizing: border-box;
}
.section-gap {
  height: 12px;
}
.fixed-chrome {
  flex-shrink: 0;
}
</style>

<style scoped lang="less">
/* 轮播图样式 */
.banner-wrap {
  width: 100%;
  min-height: 204px;
  background: #ecf3f7;
  animation: fadeIn 0.4s ease-out forwards;
}

.banner-wrap.with-hero {
  min-height: 120px;
}

.banner-skeleton {
  margin: 12px 16px;
  height: 180px;
  border-radius: 12px;
  background: linear-gradient(90deg, #e8f4ff 25%, #f0f7ff 50%, #e8f4ff 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.banner-swipe {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(74, 144, 255, 0.15);
  margin: 12px 16px;
}

.banner-item {
  position: relative;
  width: 100%;
  height: 180px;
  background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%);
}

.banner-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.9;
}

.banner-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
  color: #fff;
}

.banner-header {
  margin-bottom: 8px;
}

.banner-type {
  display: inline-block;
  font-size: 11px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 4px;
  letter-spacing: 0.5px;
}

.banner-type.type-2 {
  background: #1976d2;
}

.banner-type.type-3 {
  background: #388e3c;
}

.banner-type.type-4 {
  background: #f57c00;
}

.banner-type.type-5 {
  background: #7b1fa2;
}

.banner-title {
  margin: 0;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.4;
  color: #fff;
}

/* 项目简介区块 - iOS 风格 */
.project-section {
  margin: 12px 16px;
  padding: 24px 20px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 20px;
  border: 0.5px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
  animation: slideUp 0.5s ease-out forwards;
  opacity: 0;
  transform: translateY(20px);
}

@keyframes slideUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.section-header {
  margin-bottom: 20px;
}

.section-title {
  margin: 0;
  font-size: 19px;
  font-weight: 700;
  color: #1a1a2e;
  line-height: 1.4;
  letter-spacing: -0.3px;
}

/* KPI 统计区 */
.kpi-section {
  display: flex;
  align-items: center;
  gap: 0;
  margin-bottom: 20px;
  padding: 16px 18px;
  background: linear-gradient(135deg, #eef3ff 0%, #f5f0ff 100%);
  border-radius: 12px;
  border: 1px solid #e4e9f7;
}

.kpi-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 4px 0;
}

.kpi-icon {
  width: 18px;
  height: 18px;
  margin-bottom: 2px;
}

.kpi-divider {
  width: 1px;
  height: 40px;
  background: #cdd5e0;
  margin: 0 20px;
  flex-shrink: 0;
}

.kpi-label {
  font-size: 12px;
  font-weight: 400;
  color: #6b7a8f;
  letter-spacing: 0.2px;
}

.kpi-value {
  font-size: 22px;
  font-weight: 700;
  color: #1e3a6e;
  font-family:
    'PingFang SC',
    -apple-system,
    sans-serif;
  letter-spacing: -0.5px;
  line-height: 1.1;
}

.kpi-unit {
  font-size: 13px;
  font-weight: 500;
  color: #5c6a7a;
  margin-left: 2px;
}

.kpi-sup {
  font-size: 14px;
  font-weight: 600;
  color: #1e3a6e;
  vertical-align: super;
}

/* 功能模块列表 */
.module-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 18px;
}

.module-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  background: #fff;
  border-radius: 10px;
  border-left: 3px solid var(--item-color);
}

.module-icon-wrap {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  flex-shrink: 0;
}

.module-icon {
  width: 18px;
  height: 18px;
  color: var(--item-color);
}

.module-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.module-title {
  font-size: 13px;
  font-weight: 600;
  color: #1e3a6e;
}

.module-desc {
  font-size: 12px;
  color: #6b7a8f;
  line-height: 1.5;
}

/* 底部备注 */
.project-note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  background: linear-gradient(135deg, #eef3ff 0%, #edf2fa 100%);
  border-radius: 10px;
  border: 1px solid #cdd8f5;
  animation: fadeIn 0.4s ease-out 0.2s forwards;
  opacity: 0;
  font-size: 12px;
  color: #474e67;
  line-height: 1.6;
}

.note-icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: #3b82f6;
  margin-top: 1px;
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
  height: 260px;
  background: #f0f7ff;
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
  font-weight: 600;
  color: #1a1a2e;
  padding: 18px 18px 10px;
  margin: 0;
  line-height: 1.4;
}

.detail-info {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 18px 14px;
}

.detail-type {
  font-size: 12px;
  font-weight: 500;
  padding: 4px 10px;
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

.detail-time {
  font-size: 13px;
  color: #999;
}

.detail-text {
  font-size: 14px;
  color: #555;
  line-height: 1.8;
  padding: 0 18px 18px;
  white-space: pre-wrap;
  word-break: break-all;
}
</style>
