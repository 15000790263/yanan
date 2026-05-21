<template>
  <div class="material-situation-page">
    <!-- 顶部图片 -->
    <div class="header-image">
      <img src="@/views/h5/assets/head.png" alt="header" />
    </div>

    <!-- 页面标题 -->
    <div class="page-title">
      <h2 class="subtitle">美好的一天 从安全开始</h2>
      <h1 class="title">郝家坪联合站迁建工程</h1>
      <p class="desc">项目物资态势</p>
    </div>

    <!-- 内容区域 -->
    <div class="content-area">
      <!-- 项目工期概览 -->
      <div class="info-card">
        <div class="card-title">
          <van-icon name="calendar-o" />
          <span>项目工期信息</span>
        </div>
        <van-row :gutter="12" class="info-grid">
          <van-col span="12">
            <div class="grid-item">
              <p class="grid-label">开工日期</p>
              <p class="grid-value">2026年3月20日</p>
            </div>
          </van-col>
          <van-col span="12">
            <div class="grid-item">
              <p class="grid-label">计划竣工</p>
              <p class="grid-value">2026年9月30日</p>
            </div>
          </van-col>
          <van-col span="24">
            <div class="grid-item">
              <p class="grid-label">总工期</p>
              <p class="grid-value cyan">195天</p>
            </div>
          </van-col>
        </van-row>
      </div>

      <!-- 标段建设信息 -->
      <div class="info-card">
        <div class="card-title">
          <van-icon name="cluster-o" />
          <span>标段建设信息</span>
        </div>
        <div class="section-list">
          <!-- 一标段 -->
          <div class="section-item section-item-border">
            <div class="section-tag section-tag-blue">一标段</div>
            <div class="section-content">
              <div class="content-row">
                <span class="content-label">承建单位：</span>
                <span class="content-value cyan">陕西华衡城市建设有限公司</span>
              </div>
              <div class="content-row">
                <span class="content-label">主要建设内容：</span>
                <span class="content-value">前期土方工程、卸油台护坡、场站排水及4层综合办公楼</span>
              </div>
            </div>
          </div>

          <!-- 二标段 -->
          <div class="section-item section-item-border">
            <div class="section-tag section-tag-cyan">二标段</div>
            <div class="section-content">
              <div class="content-row">
                <span class="content-label">承建单位：</span>
                <span class="content-value cyan">中国化学工程第四建设有限公司</span>
              </div>
              <div class="content-row">
                <span class="content-label">主要建设内容：</span>
                <span class="content-value"
                  >卸油区、原油处理区、原油外输区、水处理及注水区、消防泵房及变配电区、锅炉房和数字化建设</span
                >
              </div>
            </div>
          </div>

          <!-- 三标段 -->
          <div class="section-item section-item-border section-item-last">
            <div class="section-tag section-tag-green">三标段</div>
            <div class="section-content">
              <div class="content-row">
                <span class="content-label">承建单位：</span>
                <span class="content-value cyan">陕西建工第九建设集团有限公司</span>
              </div>
              <div class="content-row">
                <span class="content-label">主要建设内容：</span>
                <span class="content-value">1.7公里柏油路和35.6公里供水、供气、注水、输油管线</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 物资分类统计 -->
      <div class="info-card">
        <div class="card-title">
          <van-icon name="orders-o" />
          <span>物资分类统计</span>
        </div>
        <van-row :gutter="12" class="material-grid">
          <!-- 甲供物资 -->
          <van-col span="24">
            <div class="material-card material-card-blue">
              <div class="material-header">
                <van-icon name="building" class="material-icon" />
                <span class="material-title">甲供物资</span>
              </div>
              <div class="material-list">
                <div class="material-item">
                  <van-icon name="passed" class="item-icon" />
                  <span>工艺管道</span>
                </div>
                <div class="material-item">
                  <van-icon name="passed" class="item-icon" />
                  <span>储罐用钢板</span>
                </div>
              </div>
              <div class="material-footer">
                <span class="footer-label">物资金额占比</span>
                <span class="footer-value green">35%</span>
              </div>
            </div>
          </van-col>
          <!-- 乙供物资 -->
          <van-col span="24">
            <div class="material-card material-card-red">
              <div class="material-header">
                <van-icon name="shop" class="material-icon" />
                <span class="material-title">乙供物资</span>
              </div>
              <div class="material-tags">
                <p class="tags-title">土建类物资：</p>
                <div class="tags-wrap">
                  <span class="tag-item">沙子</span>
                  <span class="tag-item">石子</span>
                  <span class="tag-item">混凝土</span>
                  <span class="tag-item">片石</span>
                  <span class="tag-item">块石</span>
                  <span class="tag-item">白灰</span>
                </div>
                <p class="tags-title">钢材类物资：</p>
                <div class="tags-wrap">
                  <span class="tag-item">不同规格钢筋</span>
                  <span class="tag-item">辅助用钢管</span>
                </div>
              </div>
              <div class="material-footer">
                <span class="footer-label">物资金额占比</span>
                <span class="footer-value green">65%</span>
              </div>
            </div>
          </van-col>
        </van-row>
      </div>

      <!-- 物资整体态势 -->
      <div class="info-card">
        <div class="card-title">
          <van-icon name="clock-o" />
          <span>物资整体态势</span>
        </div>
        <van-row :gutter="12" class="stats-grid">
          <van-col span="12">
            <div class="stat-item stat-green">
              <p class="stat-label">已进场物资</p>
              <p class="stat-value">68%</p>
            </div>
          </van-col>
          <van-col span="12">
            <div class="stat-item stat-yellow">
              <p class="stat-label">待进场物资</p>
              <p class="stat-value">32%</p>
            </div>
          </van-col>
          <van-col span="12">
            <div class="stat-item stat-indigo">
              <p class="stat-label">物资类别</p>
              <p class="stat-value">8大类</p>
            </div>
          </van-col>
          <van-col span="12">
            <div class="stat-item stat-orange">
              <p class="stat-label">关键物资保障率</p>
              <p class="stat-value">98%</p>
            </div>
          </van-col>
        </van-row>
      </div>
    </div>

    <!-- 底部图片 -->
    <div class="footer-image">
      <img src="@/views/h5/assets/foot.png" alt="footer" />
    </div>
  </div>
</template>

<script setup></script>

<style lang="less" scoped>
.material-situation-page {
  height: 100vh;
  background: #fff;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.header-image {
  width: 100%;
  flex-shrink: 0;
  img {
    width: 100%;
    display: block;
  }
}

.footer-image {
  width: 100%;
  flex-shrink: 0;
  margin-top: 12px;
  img {
    width: 100%;
    display: block;
  }
}

.content-area {
  padding: 0 12px;
  flex: 1;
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
  margin: 0 0 12px;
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
  .grid-item {
    background: #f0f9ff;
    border-radius: 8px;
    padding: 12px;
    margin-bottom: 12px;
    text-align: center;
  }

  .grid-item-full {
    grid-column: span 24;
  }

  .grid-label {
    font-size: 12px;
    color: #6b7280;
    margin-bottom: 4px;
  }

  .grid-value {
    font-size: 14px;
    font-weight: 600;
    color: #111827;

    &.cyan {
      color: #06b6d4;
    }

    &.blue {
      color: #2563eb;
    }
  }
}

.section-list {
  position: relative;
}

.section-item {
  margin-bottom: 12px;

  &.section-item-border {
    background: #f9fafb;
    border-radius: 8px;
    padding: 12px;
    border: 1px solid #e5e7eb;
  }

  &.section-item-last {
    margin-bottom: 0;
  }
}

.section-tag {
  display: inline-block;
  padding: 2px 8px;
  color: #fff;
  border-radius: 4px;
  font-size: 12px;
  margin-bottom: 8px;
}

.section-tag-blue {
  background: #2563eb;
}

.section-tag-cyan {
  background: #06b6d4;
}

.section-tag-green {
  background: #16a34a;
}

.section-content {
  background: #f9fafb;
  border-radius: 8px;
  padding: 12px;
}

.content-row {
  display: flex;
  flex-direction: column;
  margin-bottom: 8px;

  &:last-child {
    margin-bottom: 0;
  }
}

.content-label {
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 2px;
}

.content-value {
  font-size: 13px;
  color: #374151;

  &.cyan {
    color: #06b6d4;
  }
}

.material-grid {
  .material-card {
    border-radius: 8px;
    padding: 12px;
    margin-bottom: 12px;
  }

  .material-card-blue {
    background: #f0f9ff;
    border: 2px solid #2563eb;
  }

  .material-card-red {
    background: #fef2f2;
    border: 2px solid #dc2626;
  }
}

.material-header {
  display: flex;
  align-items: center;
  margin-bottom: 8px;

  .material-icon {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    margin-right: 8px;
  }

  .material-title {
    font-size: 14px;
    font-weight: 600;
  }
}

.material-card-blue .material-icon {
  background: #2563eb;
}

.material-card-red .material-icon {
  background: #dc2626;
}

.material-card-blue .material-title {
  color: #2563eb;
}

.material-card-red .material-title {
  color: #dc2626;
}

.material-list {
  margin-bottom: 8px;
}

.material-item {
  display: flex;
  align-items: center;
  margin-bottom: 6px;
  font-size: 13px;
  color: #374151;

  &:last-child {
    margin-bottom: 0;
  }

  .item-icon {
    color: #16a34a;
    margin-right: 6px;
  }
}

.material-tags {
  margin-bottom: 8px;

  .tags-title {
    font-size: 12px;
    color: #374151;
    font-weight: 500;
    margin-bottom: 6px;
  }

  .tags-wrap {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 8px;
  }

  .tag-item {
    padding: 2px 8px;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 4px;
    font-size: 12px;
    color: #374151;
  }
}

.material-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 8px;
  border-top: 1px solid #e5e7eb;

  .footer-label {
    font-size: 12px;
    color: #6b7280;
  }

  .footer-value {
    font-size: 16px;
    font-weight: bold;

    &.green {
      color: #16a34a;
    }
  }
}

.stats-grid {
  .stat-item {
    background: #f9fafb;
    border-radius: 8px;
    padding: 12px;
    text-align: center;
    margin-bottom: 12px;
  }

  .stat-icon {
    font-size: 24px;
    margin-bottom: 6px;
  }

  .stat-label {
    font-size: 12px;
    color: #6b7280;
    margin-bottom: 4px;
  }

  .stat-value {
    font-size: 20px;
    font-weight: bold;
  }

  .stat-green {
    background: #f0fdf4;
    .stat-icon {
      color: #16a34a;
    }
    .stat-value {
      color: #16a34a;
    }
  }

  .stat-yellow {
    background: #fefce8;
    .stat-icon {
      color: #ca8a04;
    }
    .stat-value {
      color: #ca8a04;
    }
  }

  .stat-indigo {
    background: #eef2ff;
    .stat-icon {
      color: #4f46e5;
    }
    .stat-value {
      color: #4f46e5;
    }
  }

  .stat-orange {
    background: #fff7ed;
    .stat-icon {
      color: #f97316;
    }
    .stat-value {
      color: #f97316;
    }
  }
}

.slogan-card {
  background: #dc2626;
  border-radius: 8px;
  padding: 12px;
  text-align: center;
  margin-top: 12px;

  .slogan-text {
    color: #fde047;
    font-size: 14px;
    font-weight: bold;
    margin: 0;
  }
}
</style>
