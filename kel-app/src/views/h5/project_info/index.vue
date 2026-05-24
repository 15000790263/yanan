<template>
  <div class="construction-intro">
    <!-- 顶部Logo -->
    <div class="header-logo">
      <img src="@/views/h5/assets/head.png" alt="延长石油logo" class="logo-img" />
    </div>

    <!-- 页面标题 -->
    <div class="page-title">
      <h2 class="subtitle">美好的一天 从安全开始</h2>
      <h1 class="title">郝家坪联合站迁建工程</h1>
      <p class="desc">项目信息</p>
    </div>

    <!-- 图片 -->
    <div class="info-image">
      <img src="../assets/info.jpg" alt="info" />
    </div>

    <!-- 项目总体信息 -->
    <div class="summary-card">
      <div class="card-title">
        <van-icon name="info-o" />
        <span>项目总体信息</span>
      </div>
      <van-row :gutter="12" class="summary-grid">
        <van-col span="12">
          <div class="summary-item">
            <p class="summary-label">项目总面积</p>
            <p class="summary-value cyan">92 <span class="unit">亩</span></p>
          </div>
        </van-col>
        <van-col span="12">
          <div class="summary-item">
            <p class="summary-label">总投资</p>
            <p class="summary-value green">2.25 <span class="unit">亿元</span></p>
          </div>
        </van-col>
        <van-col span="12">
          <div class="summary-item">
            <p class="summary-label">开工日期</p>
            <p class="summary-value cyan">2026-03-20</p>
          </div>
        </van-col>
        <van-col span="12">
          <div class="summary-item">
            <p class="summary-label">计划竣工</p>
            <p class="summary-value green">2026-09-30</p>
          </div>
        </van-col>
      </van-row>

      <div class="project-intro">
        <div class="intro-title">
          <van-icon name="orders-o" class="icon-cyan" />
          项目简介
        </div>
        <p class="intro-text">
          杏子川采油厂郝家坪联合站迁建工程项目，规划建设一座原油处理及集输数字化综合联合站，设计年处理原油65万吨，处理污水35万方，新建供水、集输、供气管线共计38.6km。该站来油共分三部分，分别是墩也联合站管线来油、坪桥联合站管线来油以及车辆拉油，经过加温脱水处理后输送至永坪炼油厂。
        </p>
      </div>
    </div>

    <!-- 工程基本信息 -->
    <!-- <div class="info-card">
      <div class="card-title">
        <van-icon name="info-o" />
        <span>工程基本信息</span>
      </div>
      <div class="info-grid">
        <div class="info-row">
          <span class="label">工程名称：</span>
          <span class="value accent">郝家坪联合站迁建工程</span>
        </div>
        <div class="info-row">
          <span class="label">建设单位：</span>
          <span class="value">延长油田股份有限公司杏子川采油厂</span>
        </div>
        <div class="info-row">
          <span class="label">设计单位：</span>
          <span class="value">中油（新疆）石油工程有限公司</span>
        </div>
        <div class="info-row">
          <span class="label">地勘单位：</span>
          <span class="value">陕西中岩工程勘察有限公司</span>
        </div>
        <div class="info-row">
          <span class="label">监理单位：</span>
          <span class="value">文信工程咨询有限公司</span>
        </div>
        <div class="info-row">
          <span class="label">工程地点：</span>
          <span class="value">延安市安塞区建华寺镇</span>
        </div>
      </div>
    </div> -->

    <!-- 施工单位信息 -->
    <div class="contractor-card">
      <div class="card-title">
        <van-icon name="shop-o" />
        <span>施工单位信息</span>
      </div>
      <div class="contractor-list">
        <div class="contractor-item">
          <div class="contractor-header">
            <van-tag type="primary" size="medium">一标段</van-tag>
            <span class="contractor-name">土方及生活区工程</span>
          </div>
          <div class="contractor-body">
            <van-icon name="passed" size="14" class="icon-green" />
            <span class="label">承建单位：</span>
            <span class="value">陕西华衡城市建设有限公司</span>
          </div>
        </div>
        <div class="contractor-item">
          <div class="contractor-header">
            <van-tag color="#06b6d4" size="medium">二标段</van-tag>
            <span class="contractor-name">数字化及生产区工程</span>
          </div>
          <div class="contractor-body">
            <van-icon name="passed" size="14" class="icon-green" />
            <span class="label">承建单位：</span>
            <span class="value">中国化学工程第四建设有限公司</span>
          </div>
        </div>
        <div class="contractor-item">
          <div class="contractor-header">
            <van-tag type="success" size="medium">三标段</van-tag>
            <span class="contractor-name">站外部分</span>
          </div>
          <div class="contractor-body">
            <van-icon name="passed" size="14" class="icon-green" />
            <span class="label">承建单位：</span>
            <span class="value">陕西建工第九建设集团有限公司</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 一标段 -->
    <!-- <div class="bid-section bid-1">
      <div class="bid-header">
        <van-tag type="primary" size="large">一标段</van-tag>
        <span class="bid-name">土方及生活区工程</span>
      </div>

      <div class="bid-info">
        <div class="bid-row">
          <van-icon name="shop-o" class="icon-cyan" />
          <span class="label">承建单位：</span>
          <span class="value cyan">陕西华衡城市建设有限公司</span>
        </div>
        <div class="bid-row">
          <van-icon name="certificate" class="icon-cyan" />
          <span class="label">企业资质：</span>
          <span class="value">市政公用工程施工总承包一级</span>
        </div>
        <div class="bid-row">
          <van-icon name="chart-trending-o" class="icon-green" />
          <span class="label">当前进度：</span>
          <span class="value green">19.64%</span>
        </div>
      </div>

      <div class="scope-box">
        <div class="scope-title">
          <van-icon name="orders-o" class="icon-cyan" />
          工程范围
        </div>
        <ul class="scope-list">
          <li><van-icon name="passed" class="icon-success" />前期土方工程</li>
          <li><van-icon name="clock-o" class="icon-warning" />卸油台护坡</li>
          <li><van-icon name="clock-o" class="icon-warning" />场站排水</li>
          <li><van-icon name="clock-o" class="icon-warning" />4层综合办公楼</li>
        </ul>
      </div>

      <van-progress
        :percentage="19.64"
        :stroke-width="8"
        color="#10b981"
        track-color="#e5e7eb"
        class="progress"
      />
      <p class="progress-tip">预计完成日期：2026-09-30</p>
    </div> -->

    <!-- 二标段 -->
    <!-- <div class="bid-section bid-2">
      <div class="bid-header">
        <van-tag color="#06b6d4" size="large">二标段</van-tag>
        <span class="bid-name">数字化及生产区工程</span>
      </div>

      <div class="bid-info">
        <div class="bid-row">
          <van-icon name="shop-o" class="icon-cyan" />
          <span class="label">承建单位：</span>
          <span class="value cyan">中国化学工程第四建设有限公司</span>
        </div>
        <div class="bid-row">
          <van-icon name="certificate" class="icon-cyan" />
          <span class="label">企业资质：</span>
          <span class="value">化工石油工程施工总承包特级</span>
        </div>
        <div class="bid-row">
          <van-icon name="chart-trending-o" class="icon-green" />
          <span class="label">当前进度：</span>
          <span class="value green">15.27%</span>
        </div>
      </div>

      <div class="scope-box">
        <div class="scope-title">
          <van-icon name="orders-o" class="icon-cyan" />
          工程范围
        </div>
        <ul class="scope-list">
          <li><van-icon name="clock-o" class="icon-warning" />卸油区</li>
          <li><van-icon name="clock-o" class="icon-warning" />原油处理区</li>
          <li><van-icon name="clock-o" class="icon-warning" />原油外输区</li>
          <li><van-icon name="clock-o" class="icon-warning" />水处理及注水区</li>
          <li><van-icon name="clock-o" class="icon-warning" />消防泵房及变配电区</li>
          <li><van-icon name="clock-o" class="icon-warning" />锅炉房</li>
          <li><van-icon name="clock-o" class="icon-warning" />数字化建设</li>
        </ul>
      </div>

      <van-progress
        :percentage="15.27"
        :stroke-width="8"
        color="#2563eb"
        track-color="#e5e7eb"
        class="progress"
      />
      <p class="progress-tip">预计完成日期：2026-09-30</p>
    </div> -->

    <!-- 三标段 -->
    <!-- <div class="bid-section bid-3">
      <div class="bid-header">
        <van-tag type="success" size="large">三标段</van-tag>
        <span class="bid-name">站外管线工程</span>
      </div>

      <div class="bid-info">
        <div class="bid-row">
          <van-icon name="shop-o" class="icon-cyan" />
          <span class="label">承建单位：</span>
          <span class="value cyan">陕西建工第九建设集团有限公司</span>
        </div>
        <div class="bid-row">
          <van-icon name="certificate" class="icon-cyan" />
          <span class="label">企业资质：</span>
          <span class="value">建筑工程施工总承包特级</span>
        </div>
        <div class="bid-row">
          <van-icon name="chart-trending-o" class="icon-green" />
          <span class="label">当前进度：</span>
          <span class="value green">29.0%</span>
        </div>
      </div>

      <div class="scope-box">
        <div class="scope-title">
          <van-icon name="orders-o" class="icon-cyan" />
          工程范围
        </div>
        <ul class="scope-list">
          <li><van-icon name="clock-o" class="icon-warning" />1.7公里柏油路</li>
          <li><van-icon name="clock-o" class="icon-warning" />供水管线铺设</li>
          <li><van-icon name="clock-o" class="icon-warning" />供气管线铺设</li>
          <li><van-icon name="clock-o" class="icon-warning" />注水管线铺设</li>
          <li><van-icon name="clock-o" class="icon-warning" />输油管线铺设</li>
        </ul>
      </div>

      <van-progress
        :percentage="29.0"
        :stroke-width="8"
        color="#2563eb"
        track-color="#e5e7eb"
        class="progress"
      />
      <p class="progress-tip">预计完成日期：2026-09-30</p>
    </div> -->

    <!-- 底部图片 -->
    <div class="footer-img">
      <img src="@/views/h5/assets/foot.png" alt="footer" />
    </div>
  </div>
</template>

<script setup></script>

<style lang="less" scoped>
.construction-intro {
  background-color: #fff;
  height: 100vh;
  overflow-y: auto;
}

.header-logo {
  width: 100%;
  padding: 0;

  .logo-img {
    width: 100%;
    height: auto;
    display: block;
  }
}

.page-title {
  text-align: center;
  padding: 16px;

  .subtitle {
    font-size: 16px;
    color: #1d4ed8;
    margin-bottom: 8px;
  }

  .title {
    font-size: 20px;
    font-weight: bold;
    color: #111827;
    margin-bottom: 8px;
  }

  .desc {
    font-size: 16px;
    color: #374151;
  }
}

.info-card {
  margin: 0 12px 12px;
  padding: 16px;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
}

.card-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 12px;
}

.info-grid {
  .info-row {
    display: flex;
    align-items: flex-start;
    margin-bottom: 10px;
    font-size: 13px;
    line-height: 1.5;
  }

  .label {
    color: #6b7280;
    min-width: 70px;
  }

  .value {
    color: #374151;
    text-align: right;
    flex: 1;

    &.accent {
      color: #1d4ed8;
      font-weight: 500;
    }

    &.success {
      color: #16a34a;
      font-weight: 500;
    }
  }

  .ml {
    margin-left: 16px;
  }
}

.contractor-card {
  margin: 0 12px 12px;
  padding: 16px;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
}

.contractor-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contractor-item {
  background: #f9fafb;
  border-radius: 8px;
  padding: 12px;
}

.contractor-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.contractor-name {
  font-size: 14px;
  color: #374151;
  font-weight: 500;
}

.contractor-body {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  padding-left: 4px;

  .label {
    color: #6b7280;
  }

  .value {
    color: #111827;
  }
}

.icon-green {
  color: #16a34a;
}

.bid-section {
  margin: 0 12px 12px;
  padding: 16px;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    border-radius: 3px 0 0 3px;
  }

  &.bid-1::before {
    background-color: #2563eb;
  }

  &.bid-2::before {
    background-color: #06b6d4;
  }

  &.bid-3::before {
    background-color: #10b981;
  }
}

.bid-header {
  display: flex;
  align-items: center;
  margin-bottom: 12px;

  .bid-name {
    margin-left: 10px;
    font-size: 16px;
    font-weight: 600;
    color: #111827;
  }
}

.bid-info {
  margin-bottom: 12px;

  .bid-row {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
    font-size: 13px;
    flex-wrap: wrap;
  }

  .label {
    color: #6b7280;
  }

  .value {
    color: #374151;

    &.cyan {
      color: #06b6d4;
      font-weight: 600;
    }

    &.green {
      color: #16a34a;
      font-weight: 600;
    }
  }
}

.icon-cyan {
  color: #06b6d4;
  margin-right: 4px;
}

.icon-green {
  color: #10b981;
  margin-right: 4px;
}

.icon-success {
  color: #16a34a;
  margin-right: 4px;
}

.icon-warning {
  color: #f97316;
  margin-right: 4px;
}

.scope-box {
  background: #f9fafb;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;

  .scope-title {
    font-size: 14px;
    font-weight: 600;
    color: #111827;
    margin-bottom: 8px;
    display: flex;
    align-items: center;
  }

  .scope-list {
    list-style: none;
    padding: 0;
    margin: 0;

    li {
      display: flex;
      align-items: center;
      font-size: 13px;
      color: #6b7280;
      margin-bottom: 6px;

      &:last-child {
        margin-bottom: 0;
      }
    }
  }
}

.progress {
  margin-bottom: 6px;
}

.progress-tip {
  font-size: 12px;
  color: #9ca3af;
  text-align: right;
  margin: 0;
}

.info-image {
  width: 100%;
  padding: 0 12px;
  margin-bottom: 12px;
  img {
    width: 100%;
    display: block;
    border-radius: 8px;
  }
}

.summary-card {
  margin: 0 12px 12px;
  padding: 16px;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
}

.summary-grid {
  margin-bottom: 12px;
}

.summary-item {
  background: #f9fafb;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
  text-align: center;

  .summary-label {
    font-size: 12px;
    color: #6b7280;
    margin-bottom: 4px;
  }

  .summary-value {
    font-size: 20px;
    font-weight: bold;

    .unit {
      font-size: 12px;
      font-weight: normal;
    }

    &.cyan {
      color: #06b6d4;
    }

    &.green {
      color: #16a34a;
    }
  }
}

.project-intro {
  background: #f9fafb;
  border-radius: 8px;
  padding: 12px;

  .intro-title {
    font-size: 14px;
    font-weight: 600;
    color: #111827;
    margin-bottom: 8px;
    display: flex;
    align-items: center;
  }

  .intro-text {
    font-size: 13px;
    color: #6b7280;
    line-height: 1.6;
    margin: 0;
  }
}

.footer-img {
  margin-top: 12px;

  img {
    width: 100%;
    display: block;
  }
}
</style>
