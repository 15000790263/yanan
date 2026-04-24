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
              <img :src="item.imageList[0]" alt="" @error="handleImageError" />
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

        <!-- 核心数据指标 - Apple 大卡片风格 -->
        <div class="hero-metrics">
          <div class="hero-card primary">
            <div class="hero-card-content">
              <span class="hero-value">24,063<span class="hero-unit">万元</span></span>
              <span class="hero-label">总投资额</span>
            </div>
            <div class="hero-card-decoration">
              <svg viewBox="0 0 120 60" fill="none" preserveAspectRatio="none">
                <path
                  d="M0 60 Q60 20 120 60"
                  stroke="rgba(255,255,255,0.15)"
                  stroke-width="1.5"
                  fill="none"
                />
                <path
                  d="M0 60 Q60 35 120 60"
                  stroke="rgba(255,255,255,0.1)"
                  stroke-width="1"
                  fill="none"
                />
              </svg>
            </div>
          </div>

          <div class="hero-card secondary">
            <div class="hero-card-content">
              <span class="hero-value"
                >65<span class="hero-sup">×10⁴</span><span class="hero-unit">t/a</span></span
              >
              <span class="hero-label">原油外输规模</span>
            </div>
            <div class="hero-card-decoration">
              <svg viewBox="0 0 120 60" fill="none" preserveAspectRatio="none">
                <path
                  d="M0 60 Q60 20 120 60"
                  stroke="rgba(255,255,255,0.15)"
                  stroke-width="1.5"
                  fill="none"
                />
                <path
                  d="M0 60 Q60 35 120 60"
                  stroke="rgba(255,255,255,0.1)"
                  stroke-width="1"
                  fill="none"
                />
              </svg>
            </div>
          </div>
        </div>

        <!-- 详细信息 - 横向卡片 -->
        <div class="info-row">
          <div class="info-card">
            <div class="info-icon-wrap">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <div class="info-content">
              <span class="info-title">油处理系统</span>
              <span class="info-desc">含水原油处理规模 45×10⁴m³/a</span>
            </div>
          </div>

          <div class="info-card">
            <div class="info-icon-wrap">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M4 21V7l8-4 8 4v14" />
                <path d="M4 21h16" />
                <path d="M12 11v4" />
                <path d="M8 7v4" />
                <path d="M16 7v4" />
              </svg>
            </div>
            <div class="info-content">
              <span class="info-title">管线建设</span>
              <span class="info-desc">进站油管 13.15km · 外输管线 3.5km · 供气管线 10.5km</span>
            </div>
          </div>

          <div class="info-card">
            <div class="info-icon-wrap">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="12" cy="12" r="3" />
                <path
                  d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"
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
    const beginTime = dayjs().subtract(1, 'month').format('YYYY-MM-DD');
    const allRows = [];
    for (const type of ['2', '3', '4', '5']) {
      const { data: res } = await getBusinessNoticeList({
        pageNum: 1,
        pageSize: 1000,
        type,
        ['params[beginTime]']: beginTime,
        ['params[endTime]']: endTime,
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

/* Apple 风格大卡片 - iOS 毛玻璃风格 */
.hero-metrics {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 24px;
}

.hero-card {
  position: relative;
  padding: 20px 16px 18px;
  border-radius: 16px;
  overflow: hidden;
  animation: fadeInScale 0.5s ease-out forwards;
  opacity: 0;
  transform: scale(0.95);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.hero-card:nth-child(1) {
  animation-delay: 0.1s;
}
.hero-card:nth-child(2) {
  animation-delay: 0.2s;
}

.hero-card:active {
  transform: scale(0.97);
}

.hero-card.primary {
  background: linear-gradient(135deg, #4a9eff 0%, #2563eb 100%);
  box-shadow:
    0 2px 8px rgba(74, 144, 255, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  border: 0.5px solid rgba(255, 255, 255, 0.15);
}

.hero-card.secondary {
  background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
  box-shadow:
    0 2px 8px rgba(14, 165, 233, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  border: 0.5px solid rgba(255, 255, 255, 0.15);
}

@keyframes fadeInScale {
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.hero-card-content {
  position: relative;
  z-index: 1;
}

.hero-value {
  display: block;
  font-size: 26px;
  font-weight: 700;
  color: #fff;
  font-family:
    'SF Pro Display',
    -apple-system,
    'PingFang SC',
    sans-serif;
  letter-spacing: -1px;
  line-height: 1.1;
}

.hero-unit {
  font-size: 13px;
  font-weight: 500;
  margin-left: 2px;
  opacity: 0.9;
}

.hero-sup {
  font-size: 16px;
  font-weight: 600;
  vertical-align: super;
}

.hero-label {
  display: block;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.85);
  margin-top: 6px;
  font-weight: 500;
  letter-spacing: 0.3px;
}

.hero-card-decoration {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
  pointer-events: none;
}

.hero-card-decoration svg {
  width: 100%;
  height: 100%;
}

/* 横向信息卡片 - iOS 风格 */
.info-row {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 18px;
}

.info-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 14px;
  border: 0.5px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  animation: fadeInUp 0.4s ease-out forwards;
  opacity: 0;
  transform: translateY(10px);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    background 0.2s ease;
}

.info-card:nth-child(1) {
  animation-delay: 0.3s;
}
.info-card:nth-child(2) {
  animation-delay: 0.4s;
}
.info-card:nth-child(3) {
  animation-delay: 0.5s;
}

.info-card:active {
  background: rgba(240, 248, 255, 0.8);
  transform: translateY(-1px);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.info-icon-wrap {
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #4a9eff 0%, #2d7fd3 100%);
  border-radius: 10px;
  box-shadow: 0 2px 6px rgba(74, 144, 255, 0.3);
}

.info-icon-wrap svg {
  width: 18px;
  height: 18px;
  color: #fff;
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
  font-size: 11px;
  color: #6b7a8a;
  line-height: 1.4;
}

/* 底部备注 - iOS 风格 */
.project-note {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px 14px;
  background: rgba(74, 144, 255, 0.06);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 0.5px solid rgba(74, 144, 255, 0.12);
  animation: fadeIn 0.4s ease-out 0.6s forwards;
  opacity: 0;
  font-size: 12px;
  color: #5a6a7a;
  line-height: 1.6;
}

.note-icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: #4a9eff;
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
