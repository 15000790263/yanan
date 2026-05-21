<template>
  <div class="construction-intro-page">
    <!-- 头部项目信息区域 -->
    <!-- <header class="project-header">
      <van-icon name="cluster" size="24" class="header-icon" />
      <span>郝家坪联合站迁建工程</span>
    </header> -->

    <header class="project-header">
      <span>美好的一天 从安全开始</span>
    </header>

    <!-- 内容区域 -->
    <div class="content-area">
      <div class="section-title">
        <van-icon name="description" size="20" class="title-icon" />
        郝家坪联合站迁建工程
      </div>
      <p class="section-subtitle">各标段承建施工单位及工程范围</p>

      <!-- 一标段 -->
      <div class="section-card">
        <div class="section-card-header">
          <span class="section-tag section-tag-blue">一标段</span>
          <h3 class="section-card-title">土方及生活区工程</h3>
        </div>
        <div class="section-info">
          <div class="info-row">
            <van-icon name="shop-o" size="16" class="info-icon" />
            <span class="info-label">承建单位：</span>
            <span class="info-value text-accent-cyan">陕西华衡城市建设有限公司</span>
          </div>
          <div class="info-row">
            <van-icon name="certificate" size="16" class="info-icon" />
            <span class="info-label">企业资质：</span>
            <span class="info-value">市政公用工程施工总承包一级</span>
          </div>
          <div class="info-row">
            <van-icon name="chart-trending-o" size="16" class="info-icon" />
            <span class="info-label">当前进度：</span>
            <span class="info-value text-accent-green">85%</span>
          </div>
        </div>
        <div class="scope-box">
          <h4 class="scope-title">
            <van-icon name="orders-o" size="14" class="scope-icon" />
            工程范围
          </h4>
          <ul class="scope-list">
            <li v-for="(item, index) in section1Scope" :key="index" :class="item.status">
              <van-icon :name="item.status === 'completed' ? 'passed' : 'underway-o'" size="12" />
              {{ item.name }}
            </li>
          </ul>
        </div>
        <div class="progress-wrap">
          <div class="progress-bar">
            <div class="progress-fill" style="width: 85%" />
          </div>
          <p class="progress-date">预计完成日期：2026-06-15</p>
        </div>
      </div>

      <!-- 二标段 -->
      <div class="section-card">
        <div class="section-card-header">
          <span class="section-tag section-tag-cyan">二标段</span>
          <h3 class="section-card-title">数字化及生产区工程</h3>
        </div>
        <div class="section-info">
          <div class="info-row">
            <van-icon name="shop-o" size="16" class="info-icon" />
            <span class="info-label">承建单位：</span>
            <span class="info-value text-accent-cyan">中国化学工程第四建设有限公司</span>
          </div>
          <div class="info-row">
            <van-icon name="certificate" size="16" class="info-icon" />
            <span class="info-label">企业资质：</span>
            <span class="info-value">化工石油工程施工总承包特级</span>
          </div>
          <div class="info-row">
            <van-icon name="chart-trending-o" size="16" class="info-icon" />
            <span class="info-label">当前进度：</span>
            <span class="info-value text-accent-green">62%</span>
          </div>
        </div>
        <div class="scope-box">
          <h4 class="scope-title">
            <van-icon name="orders-o" size="14" class="scope-icon" />
            工程范围
          </h4>
          <ul class="scope-list">
            <li v-for="(item, index) in section2Scope" :key="index" :class="item.status">
              <van-icon :name="item.status === 'completed' ? 'passed' : 'underway-o'" size="12" />
              {{ item.name }}
            </li>
          </ul>
        </div>
        <div class="progress-wrap">
          <div class="progress-bar">
            <div class="progress-fill progress-cyan" style="width: 62%" />
          </div>
          <p class="progress-date">预计完成日期：2026-08-20</p>
        </div>
      </div>

      <!-- 三标段 -->
      <div class="section-card">
        <div class="section-card-header">
          <span class="section-tag section-tag-green">三标段</span>
          <h3 class="section-card-title">站外管线工程</h3>
        </div>
        <div class="section-info">
          <div class="info-row">
            <van-icon name="shop-o" size="16" class="info-icon" />
            <span class="info-label">承建单位：</span>
            <span class="info-value text-accent-cyan">陕西建工第九建设集团有限公司</span>
          </div>
          <div class="info-row">
            <van-icon name="certificate" size="16" class="info-icon" />
            <span class="info-label">企业资质：</span>
            <span class="info-value">建筑工程施工总承包特级</span>
          </div>
          <div class="info-row">
            <van-icon name="chart-trending-o" size="16" class="info-icon" />
            <span class="info-label">当前进度：</span>
            <span class="info-value text-accent-green">45%</span>
          </div>
        </div>
        <div class="scope-box">
          <h4 class="scope-title">
            <van-icon name="orders-o" size="14" class="scope-icon" />
            工程范围
          </h4>
          <ul class="scope-list">
            <li v-for="(item, index) in section3Scope" :key="index" :class="item.status">
              <van-icon :name="item.status === 'completed' ? 'passed' : 'underway-o'" size="12" />
              {{ item.name }}
            </li>
          </ul>
        </div>
        <div class="progress-wrap">
          <div class="progress-bar">
            <div class="progress-fill progress-blue" style="width: 45%" />
          </div>
          <p class="progress-date">预计完成日期：2026-09-25</p>
        </div>
      </div>

      <!-- 项目总体信息 -->
      <div class="overview-card">
        <h3 class="overview-title">
          <van-icon name="info-o" size="18" class="overview-icon" />
          项目总体信息
        </h3>
        <div class="overview-grid">
          <div class="overview-item">
            <p class="overview-label">项目总面积</p>
            <p class="overview-value text-accent-cyan">92<span class="overview-unit">亩</span></p>
          </div>
          <div class="overview-item">
            <p class="overview-label">总投资</p>
            <p class="overview-value text-accent-green">
              2.25<span class="overview-unit">亿元</span>
            </p>
          </div>
          <div class="overview-item">
            <p class="overview-label">开工日期</p>
            <p class="overview-value text-accent-cyan">2026-03-20</p>
          </div>
          <div class="overview-item">
            <p class="overview-label">计划竣工</p>
            <p class="overview-value text-accent-green">2026-09-30</p>
          </div>
        </div>
        <div class="overview-desc">
          <h4 class="desc-title">项目简介</h4>
          <p class="desc-content">
            杏子川采油厂郝家坪联合站迁建工程项目，规划建设一座原油处理及集输数字化综合联合站，设计年处理原油65万吨，处理污水35万方，新建供水、集输、供气管线共计38.6km。该站来油共分三部分，分别是墩也联合站管线来油、坪桥联合站管线来油以及车辆拉油，经过加温脱水处理后输送至永坪炼油厂。
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const section1Scope = ref([
  { name: '场地平整及土方开挖工程', status: 'completed' },
  { name: '生活区办公及宿舍楼建设', status: 'completed' },
  { name: '厂区围墙及大门建设', status: 'completed' },
  { name: '场地道路基础工程', status: 'completed' },
  { name: '绿化及附属配套工程', status: 'pending' },
]);

const section2Scope = ref([
  { name: '3台50000m³原油储罐制作安装', status: 'completed' },
  { name: '脱水装置及加温设施安装', status: 'completed' },
  { name: '工艺流程管线安装', status: 'completed' },
  { name: '智能化控制系统安装调试', status: 'pending' },
  { name: '生产区设备电气安装', status: 'pending' },
]);

const section3Scope = ref([
  { name: '墩也联合站来油管线铺设 (12.5km)', status: 'completed' },
  { name: '坪桥联合站来油管线铺设 (10.2km)', status: 'pending' },
  { name: '永坪炼油厂输油管线铺设 (15.9km)', status: 'pending' },
  { name: '管线穿跨越工程', status: 'completed' },
  { name: '管线试压及吹扫', status: 'pending' },
]);
</script>

<style lang="less" scoped>
.construction-intro-page {
  min-height: 100vh;
  background: #0a0e27;
  overflow: hidden;
}

.project-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px;
  background: #141b4d;
  border-radius: 12px;
  margin: 12px;
  height: 60px;
  color: #fff;
  font-weight: 900;
  font-size: 20px;
}

.header-icon {
  color: #06b6d4;
}

.content-area {
  padding: 16px;
  overflow-y: auto;
  height: calc(100vh - 84px);
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 18px;
  font-weight: 600;
  color: #f8fafc;
  text-align: center;
  margin-bottom: 4px;
}

.title-icon {
  color: #06b6d4;
}

.section-subtitle {
  text-align: center;
  font-size: 14px;
  color: #cbd5e1;
  margin-bottom: 16px;
}

.section-card {
  background: #141b4d;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
}

.section-card-header {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.section-tag {
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
  color: #fff;
}

.section-tag-blue {
  background: #2563eb;
}

.section-tag-cyan {
  background: #06b6d4;
}

.section-tag-green {
  background: #10b981;
}

.section-card-title {
  margin: 0 0 0 12px;
  font-size: 16px;
  font-weight: 600;
  color: #f8fafc;
}

.section-info {
  margin-bottom: 12px;
}

.info-row {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  font-size: 14px;
}

.info-icon {
  color: #06b6d4;
  margin-right: 6px;
}

.info-label {
  color: #cbd5e1;
}

.info-value {
  color: #f8fafc;
  font-weight: 500;
}

.text-accent-cyan {
  color: #06b6d4;
}

.text-accent-green {
  color: #10b981;
}

.scope-box {
  background: rgba(10, 14, 39, 0.4);
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
}

.scope-title {
  display: flex;
  align-items: center;
  gap: 4px;
  margin: 0 0 10px 0;
  font-size: 14px;
  font-weight: 600;
  color: #f8fafc;
}

.scope-icon {
  color: #06b6d4;
}

.scope-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.scope-list li {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #cbd5e1;
  margin-bottom: 8px;
}

.scope-list li:last-child {
  margin-bottom: 0;
}

.scope-list li.completed {
  color: #10b981;
}

.scope-list li.pending {
  color: #f97316;
}

.progress-wrap {
  margin-top: 8px;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background: rgba(10, 14, 39, 0.4);
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #10b981;
  border-radius: 4px;
}

.progress-cyan {
  background: #06b6d4;
}

.progress-blue {
  background: #2563eb;
}

.progress-date {
  font-size: 12px;
  color: #cbd5e1;
  margin: 4px 0 0 0;
  text-align: right;
}

.overview-card {
  background: #141b4d;
  border-radius: 12px;
  padding: 16px;
}

.overview-title {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0 0 12px 0;
  font-size: 16px;
  font-weight: 600;
  color: #f8fafc;
}

.overview-icon {
  color: #06b6d4;
}

.overview-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 12px;
}

.overview-item {
  background: rgba(10, 14, 39, 0.4);
  border-radius: 8px;
  padding: 12px;
}

.overview-label {
  font-size: 12px;
  color: #cbd5e1;
  margin: 0 0 4px 0;
}

.overview-value {
  font-size: 18px;
  font-weight: bold;
  margin: 0;
}

.overview-unit {
  font-size: 12px;
  font-weight: normal;
}

.overview-desc {
  background: rgba(10, 14, 39, 0.4);
  border-radius: 8px;
  padding: 12px;
}

.desc-title {
  margin: 0 0 8px 0;
  font-size: 14px;
  font-weight: 600;
  color: #f8fafc;
}

.desc-content {
  margin: 0;
  font-size: 13px;
  color: #cbd5e1;
  line-height: 1.6;
}
</style>
