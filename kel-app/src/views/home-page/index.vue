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

      <!-- 项目简介 - 数据卡片化展示 -->
      <div class="project-section">
        <div class="section-header">
          <span class="section-tag">项目概况</span>
          <h2 class="section-title">杏子川采油厂郝家坪联合站迁建工程</h2>
        </div>

        <!-- 核心数据指标 -->
        <div class="metrics-grid">
          <div class="metric-card">
            <span class="metric-value">24063.43</span>
            <span class="metric-unit">万元</span>
            <span class="metric-label">总投资额</span>
          </div>
          <div class="metric-card highlight">
            <span class="metric-value">65×10⁴</span>
            <span class="metric-unit">t/a</span>
            <span class="metric-label">原油外输规模</span>
          </div>
        </div>

        <!-- 详细信息 -->
        <div class="info-cards">
          <div class="info-card">
            <div class="info-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div class="info-content">
              <span class="info-title">油处理系统</span>
              <span class="info-desc">含水原油处理规模 45×10⁴m³/a</span>
            </div>
          </div>

          <div class="info-card">
            <div class="info-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3" />
              </svg>
            </div>
            <div class="info-content">
              <span class="info-title">管线建设</span>
              <span class="info-desc">进站油管线 13.15km · 外输管线 3.5km · 供气管线 10.5km</span>
            </div>
          </div>

          <div class="info-card">
            <div class="info-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path
                  d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"
                />
              </svg>
            </div>
            <div class="info-content">
              <span class="info-title">水处理 & 注水系统</span>
              <span class="info-desc">处理能力 3600m³/d · 回注能力 3600m³/d</span>
            </div>
          </div>
        </div>

        <!-- 底部备注 -->
        <p class="project-note">配套建设站内用电、自控通信、采暖通风、道路等其他配套工程</p>
      </div>
    </div>

    <!-- 详情弹窗 -->
    <van-popup
      v-model:show="showDetailPopup"
      position="right"
      :style="{ height: '100%', width: '100%' }"
    >
      <div v-if="detailItem" class="detail-popup">
        <div class="popup-header">
          <span class="popup-title">详情</span>
          <van-icon name="cross" @click="showDetailPopup = false" />
        </div>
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
import {
  showImagePreview,
  Swipe as vanSwipe,
  SwipeItem as vanSwipeItem,
  Popup as vanPopup,
} from 'vant';
import dayjs from 'dayjs';

defineOptions({
  name: 'HomePage',
});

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
    const allRows = [];
    for (const type of ['2', '3', '4', '5']) {
      const { data: res } = await getBusinessNoticeList({
        pageNum: 1,
        pageSize: 1000,
        type,
      });
      if (res.code === 200 && res.rows) {
        allRows.push(...res.rows);
      }
    }
    allRows.sort(
      (a, b) => new Date(b.publishDate || b.createTime) - new Date(a.publishDate || b.createTime)
    );
    bannerList.value = allRows.map(item => {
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
  const typeMap = {
    2: '业主通知',
    3: '工作检查',
    4: '施工图文',
    5: '监理检查',
  };
  return typeMap[type] || '通知';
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
  background: #ffffff;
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

/* 项目简介区块 */
.project-section {
  margin: 12px 16px;
  padding: 20px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(74, 144, 255, 0.2);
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
  margin-bottom: 16px;
}

.section-tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 600;
  color: #4a9eff;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 6px;
}

.section-title {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  color: #1a1a2e;
  line-height: 1.4;
}

/* 数据指标网格 */
.metrics-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 16px;
}

.metric-card {
  background: linear-gradient(135deg, #f0f7ff 0%, #e8f4ff 100%);
  border-radius: 12px;
  padding: 14px;
  text-align: center;
  border: 1px solid rgba(74, 144, 255, 0.15);
  animation: fadeInScale 0.4s ease-out forwards;
  opacity: 0;
  transform: scale(0.95);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.metric-card:nth-child(1) {
  animation-delay: 0.1s;
}
.metric-card:nth-child(2) {
  animation-delay: 0.2s;
}

.metric-card:active {
  transform: scale(0.97);
}

@keyframes fadeInScale {
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.metric-card.highlight {
  background: linear-gradient(135deg, #4a9eff 0%, #2d7fd3 100%);
}

.metric-card.highlight .metric-value,
.metric-card.highlight .metric-unit {
  color: #fff;
}

.metric-card.highlight .metric-label {
  color: rgba(255, 255, 255, 0.85);
}

.metric-value {
  font-size: 22px;
  font-weight: 700;
  color: #1a1a2e;
  font-family: 'DIN Alternate', 'PingFang SC', sans-serif;
}

.metric-unit {
  font-size: 12px;
  color: #4a9eff;
  margin-left: 2px;
}

.metric-label {
  display: block;
  font-size: 12px;
  color: #5a6a7a;
  margin-top: 4px;
}

/* 信息卡片 */
.info-cards {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.info-card {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px;
  background: #f8fbff;
  border-radius: 10px;
  border: 1px solid rgba(74, 144, 255, 0.08);
  animation: slideInRight 0.4s ease-out forwards;
  opacity: 0;
  transform: translateX(-10px);
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease;
}

.info-card:nth-child(1) {
  animation-delay: 0.25s;
}
.info-card:nth-child(2) {
  animation-delay: 0.35s;
}
.info-card:nth-child(3) {
  animation-delay: 0.45s;
}

.info-card:active {
  background: #e8f4ff;
  border-color: rgba(74, 144, 255, 0.2);
  transform: translateX(2px);
}

@keyframes slideInRight {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.info-icon {
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #4a9eff 0%, #2d7fd3 100%);
  border-radius: 8px;

  svg {
    width: 16px;
    height: 16px;
    color: #fff;
  }
}

.info-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.info-title {
  font-size: 13px;
  font-weight: 600;
  color: #1a1a2e;
}

.info-desc {
  font-size: 12px;
  color: #5a6a7a;
  line-height: 1.4;
}

.project-note {
  margin: 14px 0 0;
  padding: 10px;
  background: linear-gradient(135deg, rgba(74, 144, 255, 0.08) 0%, rgba(74, 144, 255, 0.03) 100%);
  animation: fadeIn 0.4s ease-out 0.55s forwards;
  opacity: 0;
  border-radius: 8px;
  font-size: 12px;
  color: #5a6a7a;
  line-height: 1.6;
  text-align: center;
}

/* 详情弹窗 */
.detail-popup {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #ecf3f7;
}

.popup-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: linear-gradient(135deg, #4a9eff 0%, #2d7fd3 100%);
  color: #fff;
  flex-shrink: 0;

  .popup-title {
    font-size: 17px;
    font-weight: 600;
  }

  .van-icon {
    font-size: 22px;
    opacity: 0.9;
  }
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
