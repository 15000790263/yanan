<template>
  <div class="project-progress-page">
    <!-- 顶部图片 -->
    <div class="header-image">
      <img src="@/views/h5/assets/head.png" alt="header" />
    </div>

    <!-- 页面标题 -->
    <div class="page-title">
      <h2 class="subtitle">美好的一天 从安全开始</h2>
      <h1 class="title">郝家坪联合站迁建工程</h1>
      <p class="desc">项目进度</p>
    </div>

    <!-- 内容区域 -->
    <div class="content-area">
      <!-- 项目整体进度概览 -->
      <div class="info-card">
        <div class="card-title">
          <van-icon name="chart-trending-o" />
          <span>项目整体进度</span>
        </div>
        <van-row :gutter="12" class="stats-grid">
          <van-col span="12">
            <div class="stat-item">
              <p class="stat-label">开工日期</p>
              <p class="stat-value cyan">2026-03-20</p>
            </div>
          </van-col>
          <van-col span="12">
            <div class="stat-item">
              <p class="stat-label">计划完工</p>
              <p class="stat-value green">2026-09-30</p>
            </div>
          </van-col>
          <van-col span="12">
            <div class="stat-item">
              <p class="stat-label">总工期（天）</p>
              <p class="stat-value orange">195</p>
            </div>
          </van-col>
          <van-col span="12">
            <div class="stat-item">
              <p class="stat-label">已施工天数</p>
              <p class="stat-value blue">45</p>
            </div>
          </van-col>
        </van-row>
        <div class="progress-section">
          <div class="progress-header">
            <span class="progress-label">整体完成率</span>
            <span class="progress-value cyan"> 22.35%</span>
          </div>
          <van-progress
            :percentage="22.35"
            :stroke-width="8"
            color="#06b6d4"
            track-color="#e5e7eb"
          />
        </div>
      </div>

      <!-- 各标段施工进度 -->
      <div class="info-card">
        <div class="card-title">
          <van-icon name="cluster-o" />
          <span>各标段施工进度</span>
        </div>

        <!-- 一标段 -->
        <div class="bid-section bid-1">
          <div class="bid-header">
            <span class="bid-tag">一标段</span>
            <span class="bid-name">土方及生活区</span>
          </div>
          <div class="bid-info">
            <div class="info-row">
              <span class="info-label">承建单位：</span>
              <span class="info-value cyan">陕西华衡城市建设有限公司</span>
            </div>
            <div class="info-row">
              <span class="info-label">工期：</span>
              <span class="info-value">2026-03-20 ~ 2026-06-30</span>
            </div>
          </div>
          <div class="bid-progress">
            <div class="progress-header">
              <span class="progress-label">完成进度</span>
              <span class="progress-value cyan">19.64%</span>
            </div>
            <van-progress
              :percentage="19.64"
              :stroke-width="6"
              color="#2563eb"
              track-color="#e5e7eb"
            />
          </div>
        </div>

        <!-- 二标段 -->
        <div class="bid-section bid-2">
          <div class="bid-header">
            <span class="bid-tag bid-tag-cyan">二标段</span>
            <span class="bid-name">数字化及生产区</span>
          </div>
          <div class="bid-info">
            <div class="info-row">
              <span class="info-label">承建单位：</span>
              <span class="info-value cyan">中国化学工程第四建设有限公司</span>
            </div>
            <div class="info-row">
              <span class="info-label">工期：</span>
              <span class="info-value">2026-05-10 ~ 2026-08-30</span>
            </div>
          </div>
          <div class="bid-progress">
            <div class="progress-header">
              <span class="progress-label">完成进度</span>
              <span class="progress-value cyan">15.27%</span>
            </div>
            <van-progress
              :percentage="15.27"
              :stroke-width="6"
              color="#06b6d4"
              track-color="#e5e7eb"
            />
          </div>
        </div>

        <!-- 三标段 -->
        <div class="bid-section bid-3">
          <div class="bid-header">
            <span class="bid-tag bid-tag-green">三标段</span>
            <span class="bid-name">站外部分</span>
          </div>
          <div class="bid-info">
            <div class="info-row">
              <span class="info-label">承建单位：</span>
              <span class="info-value cyan">陕西建工第九建设集团有限公司</span>
            </div>
            <div class="info-row">
              <span class="info-label">工期：</span>
              <span class="info-value">2026-06-15 ~ 2026-09-30</span>
            </div>
          </div>
          <div class="bid-progress">
            <div class="progress-header">
              <span class="progress-label">完成进度</span>
              <span class="progress-value green">29%</span>
            </div>
            <van-progress
              :percentage="29.0"
              :stroke-width="6"
              color="#16a34a"
              track-color="#e5e7eb"
            />
          </div>
        </div>
      </div>

      <!-- 工程量完成统计 -->
      <div class="info-card">
        <div class="card-title">
          <van-icon name="chart-bar-o" />
          <span>工程量完成统计</span>
        </div>
        <div id="progressChart" class="chart" />
      </div>

      <!-- 阶段建设情况 -->
      <div class="info-card">
        <div class="card-title">
          <van-icon name="orders-o" />
          <span>阶段建设情况</span>
        </div>
        <div class="phase-list">
          <div v-for="(phase, index) in phaseList" :key="index" class="phase-item">
            <div class="phase-dot" :class="phase.status">
              <van-icon
                :name="
                  phase.status === 'completed'
                    ? 'passed'
                    : phase.status === 'ongoing'
                      ? 'setting'
                      : 'clock'
                "
              />
            </div>
            <div class="phase-content">
              <h4 class="phase-title">{{ phase.title }}</h4>
              <p class="phase-desc">{{ phase.desc }}</p>
              <p class="phase-date" :class="phase.status">
                {{ phase.status === 'completed' ? '完成时间' : '预计完成' }}：{{ phase.date }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部图片 -->
    <div class="footer-image">
      <img src="@/views/h5/assets/foot.png" alt="footer" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import * as echarts from 'echarts';

const phaseList = ref([
  {
    title: '前期筹备阶段',
    desc: '完成项目选址、征地拆迁、现场三通一平',
    date: '2026-03-20',
    status: 'completed',
  },
  {
    title: '场地平整',
    desc: '完成全场土方开挖与场地平整，总计开挖土方量12.3万立方米',
    date: '2026-04-28',
    status: 'completed',
  },
  {
    title: '基础工程施工',
    desc: '正在进行生活区办公楼基础及生产区主要装置基础施工',
    date: '2026-06-15',
    status: 'ongoing',
  },
  {
    title: '主体结构施工',
    desc: '各建筑物主体结构施工与设备安装',
    date: '2026-08-10',
    status: 'pending',
  },
  {
    title: '工艺管线安装',
    desc: '站内工艺管线及站外管线安装敷设',
    date: '2026-09-10',
    status: 'pending',
  },
  {
    title: '调试投产',
    desc: '设备调试、系统试运、竣工验收',
    date: '2026-09-30',
    status: 'pending',
  },
]);

onMounted(() => {
  initChart();
});

function initChart() {
  const chart = echarts.init(document.getElementById('progressChart'));
  chart.setOption({
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: ['一标段', '二标段', '三标段'],
      axisLine: {
        lineStyle: {
          color: '#e5e7eb',
        },
      },
      axisLabel: {
        color: '#6b7280',
      },
    },
    yAxis: {
      type: 'value',
      name: '完成百分比(%)',
      nameTextStyle: {
        color: '#6b7280',
        padding: [0, 0, 0, 30],
      },
      axisLine: {
        lineStyle: {
          color: '#e5e7eb',
        },
      },
      axisLabel: {
        color: '#6b7280',
        formatter: '{value}%',
      },
      splitLine: {
        lineStyle: {
          color: '#e5e7eb',
        },
      },
      max: 50,
    },
    series: [
      {
        name: '完成率',
        type: 'bar',
        data: [19.64, 15.27, 29.0],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#2563eb' },
            { offset: 1, color: '#06b6d4' },
          ]),
        },
        barWidth: '40%',
      },
    ],
  });

  window.addEventListener('resize', () => {
    chart.resize();
  });
}
</script>

<style lang="less" scoped>
.project-progress-page {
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

.stats-grid {
  margin-bottom: 12px;
}

.stat-item {
  background: #f9fafb;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
  text-align: center;

  .stat-label {
    font-size: 12px;
    color: #6b7280;
    margin-bottom: 4px;
  }

  .stat-value {
    font-size: 18px;
    font-weight: bold;

    &.cyan {
      color: #06b6d4;
    }

    &.green {
      color: #16a34a;
    }

    &.orange {
      color: #f97316;
    }

    &.blue {
      color: #2563eb;
    }
  }
}

.progress-section {
  .progress-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
  }

  .progress-label {
    font-size: 13px;
    color: #6b7280;
  }

  .progress-value {
    font-size: 14px;
    font-weight: 600;

    &.cyan {
      color: #06b6d4;
    }
  }
}

.bid-section {
  background: #f9fafb;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
  position: relative;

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
    background-color: #16a34a;
  }
}

.bid-header {
  display: flex;
  align-items: center;
  margin-bottom: 8px;

  .bid-tag {
    padding: 2px 8px;
    background: #2563eb;
    color: #fff;
    border-radius: 4px;
    font-size: 12px;
  }

  .bid-tag-cyan {
    background: #06b6d4;
  }

  .bid-tag-green {
    background: #16a34a;
  }

  .bid-name {
    margin-left: 8px;
    font-size: 14px;
    font-weight: 600;
    color: #111827;
  }
}

.bid-info {
  margin-bottom: 8px;

  .info-row {
    display: flex;
    align-items: flex-start;
    margin-bottom: 4px;
    font-size: 12px;
  }

  .info-label {
    color: #6b7280;
    min-width: 60px;
  }

  .info-value {
    color: #374151;
    flex: 1;

    &.cyan {
      color: #06b6d4;
    }
  }
}

.bid-progress {
  .progress-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 6px;
  }

  .progress-label {
    font-size: 12px;
    color: #6b7280;
  }

  .progress-value {
    font-size: 13px;
    font-weight: 600;

    &.cyan {
      color: #06b6d4;
    }

    &.green {
      color: #16a34a;
    }
  }
}

.chart {
  width: 100%;
  height: 200px;
}

.phase-list {
  display: flex;
  flex-direction: column;
  position: relative;
  padding-left: 20px;
}

.phase-list::before {
  content: '';
  position: absolute;
  left: 6px;
  top: 10px;
  bottom: 0;
  width: 1px;
  background: #e5e7eb;
}

.phase-item {
  position: relative;
  padding-bottom: 16px;

  &:last-child {
    padding-bottom: 0;
  }
}

.phase-dot {
  position: absolute;
  left: -23px;
  top: 12px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #fff;

  &.completed {
    background: #16a34a;
    color: #fff;
  }

  &.ongoing {
    background: #f97316;
    color: #fff;
  }

  &.pending {
    background: #9ca3af;
    color: #fff;
  }
}

.phase-content {
  background: #f9fafb;
  border-radius: 8px;
  padding: 12px;
}

.phase-title {
  font-size: 14px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 4px;
}

.phase-desc {
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 4px;
  line-height: 1.5;
}

.phase-date {
  font-size: 11px;
  color: #6b7280;

  &.completed {
    color: #16a34a;
  }

  &.ongoing {
    color: #f97316;
  }
}
</style>
