<template>
  <div class="safety-management-page">
    <!-- 头部项目信息区域 -->
    <header class="project-header">
      <span>美好的一天 从安全开始</span>
    </header>

    <!-- 内容区域 -->
    <div class="content-area">
      <div class="page-title">
        <van-icon name="description" size="20" class="title-icon" />
        郝家坪联合站迁建工程
      </div>
      <p class="page-subtitle">人员安全</p>

      <!-- 人员统计概览 -->
      <div class="section-card">
        <h3 class="card-title">
          <van-icon name="friends-o" size="18" class="section-icon" />
          人员统计概览
        </h3>
        <div class="stats-row">
          <div class="stat-item">
            <div class="stat-value text-accent-cyan">42</div>
            <div class="stat-label">管理人员</div>
          </div>
          <div class="stat-item">
            <div class="stat-value text-accent-green">316</div>
            <div class="stat-label">施工人员</div>
          </div>
          <div class="stat-item">
            <div class="stat-value text-accent-orange">58</div>
            <div class="stat-label">特殊作业人员</div>
          </div>
        </div>
        <div class="stats-row mt-3">
          <div class="stat-item">
            <div class="stat-value text-accent-blue">416</div>
            <div class="stat-label">当前在场总人数</div>
          </div>
          <div class="stat-item">
            <div class="stat-value text-accent-green">98.2%</div>
            <div class="stat-label">人员到岗率</div>
          </div>
        </div>
      </div>

      <!-- 人员类型分布 -->
      <div class="section-card">
        <h3 class="card-title">
          <van-icon name="contact-o" size="18" class="section-icon" />
          人员类型分布
        </h3>
        <div class="chart-container">
          <div id="personTypeChart" class="chart" />
        </div>
      </div>

      <!-- 各标段人员配置 -->
      <div class="section-card">
        <h3 class="card-title">
          <van-icon name="cluster-o" size="18" class="section-icon" />
          各标段人员配置
        </h3>
        <div class="section-list">
          <div v-for="(section, index) in sectionPersonnel" :key="index" class="section-item">
            <div class="section-item-header">
              <span class="section-name">{{ section.name }}</span>
              <span class="section-total">{{ section.total }}人</span>
            </div>
            <div class="section-detail">
              <div class="detail-row">
                <span class="detail-label">管理人员</span>
                <span class="detail-value">{{ section.manager }}人</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">施工人员</span>
                <span class="detail-value">{{ section.worker }}人</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">特殊作业人员</span>
                <span class="detail-value">{{ section.special }}人</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 安全培训统计 -->
      <div class="section-card">
        <h3 class="card-title">
          <van-icon name="award-o" size="18" class="section-icon" />
          安全培训统计
        </h3>
        <div class="training-stats">
          <div class="training-stat">
            <div class="training-value text-accent-green">18</div>
            <div class="training-label">总培训次数</div>
          </div>
          <div class="training-stat">
            <div class="training-value text-accent-cyan">1268</div>
            <div class="training-label">累计参训人次</div>
          </div>
        </div>
        <div class="training-progress">
          <div v-for="(item, index) in trainingList" :key="index" class="progress-item">
            <div class="progress-header">
              <span class="progress-name">{{ item.name }}</span>
              <span class="progress-count">{{ item.count }}</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" :class="item.color" :style="{ width: item.percent }" />
            </div>
          </div>
        </div>
      </div>

      <!-- 安全隐患排查 -->
      <div class="section-card">
        <h3 class="card-title">
          <van-icon name="warning-o" size="18" class="section-icon" />
          安全隐患排查整改
        </h3>
        <div class="danger-stats">
          <div class="danger-item">
            <div class="danger-value text-accent-blue">46</div>
            <div class="danger-label">排查总数</div>
          </div>
          <div class="danger-item">
            <div class="danger-value text-accent-green">42</div>
            <div class="danger-label">已整改</div>
          </div>
          <div class="danger-item">
            <div class="danger-value text-accent-orange">4</div>
            <div class="danger-label">整改中</div>
          </div>
          <div class="danger-item">
            <div class="danger-value text-accent-red">91.3%</div>
            <div class="danger-label">整改率</div>
          </div>
        </div>
        <div class="chart-container">
          <div id="hiddenDangerChart" class="chart" />
        </div>
      </div>

      <!-- 人员台账管理 -->
      <div class="section-card">
        <h3 class="card-title">
          <van-icon name="setting-o" size="18" class="section-icon" />
          人员台账管理
        </h3>
        <div class="function-grid">
          <div v-for="(func, index) in functions" :key="index" class="function-item">
            <van-icon
              :name="func.icon"
              size="28"
              :class="'func-icon-' + func.color + ' ' + func.class ?? ''"
            />
            <span class="func-name">{{ func.name }}</span>
            <span class="func-count">{{ func.count }}</span>
          </div>
        </div>
      </div>

      <!-- 最近检查记录 -->
      <div class="section-card">
        <h3 class="card-title">
          <van-icon name="calendar-o" size="18" class="section-icon" />
          最近检查记录
        </h3>
        <div class="record-list">
          <div v-for="(record, index) in checkRecords" :key="index" class="record-item">
            <div class="record-dot" />
            <div class="record-content">
              <div class="record-header">
                <span class="record-title">{{ record.title }}</span>
                <span class="record-date">{{ record.date }}</span>
              </div>
              <p class="record-desc">{{ record.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import * as echarts from 'echarts';

const sectionPersonnel = ref([
  { name: '一标段 - 土方及生活区', total: 128, manager: 16, worker: 98, special: 14 },
  { name: '二标段 - 数字化及生产区', total: 185, manager: 18, worker: 132, special: 35 },
  { name: '三标段 - 站外工程', total: 103, manager: 8, worker: 86, special: 9 },
]);

const trainingList = ref([
  { name: '三级安全教育', count: '412人/412次', percent: '100%', color: 'green' },
  { name: '专项安全培训', count: '356/420人次', percent: '85%', color: 'cyan' },
  { name: '特种作业培训', count: '58/58人次', percent: '100%', color: 'orange' },
]);

const functions = ref([
  {
    name: '人员进场记录',
    icon: 'upgrade',
    class: 'rotate-90',
    count: '累计: 428条',
    color: 'cyan',
  },
  { name: '三级安全教育', icon: 'shield-o', count: '覆盖率: 100%', color: 'green' },
  {
    name: '人员离场记录',
    icon: 'upgrade',
    class: '-rotate-90',
    count: '累计: 12条',
    color: 'orange',
  },
  { name: '人员资质管理', icon: 'credit-pay', count: '有效率: 98.5%', color: 'blue' },
]);

const checkRecords = ref([
  { title: '日常安全巡检', date: '2025-06-15', desc: '发现隐患2处，已完成整改2处' },
  { title: '特种作业专项检查', date: '2025-06-10', desc: '发现隐患1处，正在整改中' },
  { title: '消防设施安全检查', date: '2025-06-05', desc: '未发现重大安全隐患' },
  { title: '月度安全大检查', date: '2025-06-01', desc: '发现隐患5处，已完成整改5处' },
]);

onMounted(() => {
  initCharts();
});

function initCharts() {
  // 人员类型分布饼图
  const personTypeChart = echarts.init(document.getElementById('personTypeChart'));
  personTypeChart.setOption({
    backgroundColor: 'transparent',
    tooltip: { trigger: 'item' },
    legend: {
      orient: 'horizontal',
      bottom: 0,
      textStyle: { color: '#cbd5e1', fontSize: 10 },
      itemWidth: 14,
      itemHeight: 8,
    },
    series: [
      {
        name: '人员分布',
        type: 'pie',
        radius: ['35%', '60%'],
        center: ['50%', '45%'],
        avoidLabelOverlap: true,
        itemStyle: { borderRadius: 8, borderColor: '#141b4d', borderWidth: 2 },
        label: {
          show: true,
          position: 'outside',
          textStyle: { color: '#f8fafc', fontSize: 11 },
          formatter: '{b}: {d}%',
        },
        emphasis: { label: { show: true, fontSize: 14, fontWeight: 'bold' } },
        data: [
          { value: 42, name: '管理人员', itemStyle: { color: '#2563eb' } },
          { value: 316, name: '施工人员', itemStyle: { color: '#10b981' } },
          { value: 58, name: '特殊作业', itemStyle: { color: '#f59e0b' } },
        ],
      },
    ],
  });

  // 安全隐患柱状图
  const hiddenDangerChart = echarts.init(document.getElementById('hiddenDangerChart'));
  hiddenDangerChart.setOption({
    backgroundColor: 'transparent',
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
    xAxis: {
      type: 'category',
      data: ['重大隐患', '较大隐患', '一般隐患'],
      axisLine: { lineStyle: { color: '#cbd5e1' } },
      axisLabel: { color: '#cbd5e1' },
    },
    yAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: '#cbd5e1' } },
      axisLabel: { color: '#cbd5e1' },
      splitLine: { lineStyle: { color: 'rgba(203, 213, 225, 0.1)' } },
    },
    series: [
      {
        name: '隐患数量',
        type: 'bar',
        data: [
          { value: 0, itemStyle: { color: '#ef4444' } },
          { value: 3, itemStyle: { color: '#f59e0b' } },
          { value: 43, itemStyle: { color: '#06b6d4' } },
        ],
      },
    ],
  });

  window.addEventListener('resize', () => {
    personTypeChart.resize();
    hiddenDangerChart.resize();
  });
}
</script>

<style lang="less" scoped>
.safety-management-page {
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

.content-area {
  padding: 16px;
  overflow-y: auto;
  height: calc(100vh - 84px);
}

.page-title {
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

.page-subtitle {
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

.card-title {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0 0 12px 0;
  font-size: 16px;
  font-weight: 600;
  color: #f8fafc;
}

.section-icon {
  color: #06b6d4;
}

.stats-row {
  display: flex;
  justify-content: space-between;
}

.stat-item {
  flex: 1;
  text-align: center;
  padding: 8px;
  background: rgba(10, 14, 39, 0.4);
  border-radius: 8px;
  margin: 0 4px;
}

.stat-item:first-child {
  margin-left: 0;
}

.stat-item:last-child {
  margin-right: 0;
}

.stat-value {
  font-size: 20px;
  font-weight: bold;
}

.stat-label {
  font-size: 12px;
  color: #cbd5e1;
  margin-top: 4px;
}

.mt-3 {
  margin-top: 12px;
}

.text-accent-cyan {
  color: #06b6d4;
}
.text-accent-green {
  color: #10b981;
}
.text-accent-orange {
  color: #f59e0b;
}
.text-accent-blue {
  color: #2563eb;
}
.text-accent-red {
  color: #ef4444;
}

.chart-container {
  margin-top: 12px;
}

.chart {
  width: 100%;
  height: 200px;
}

.section-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.section-item {
  background: rgba(10, 14, 39, 0.4);
  border-radius: 8px;
  padding: 12px;
}

.section-item-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}

.section-name {
  font-size: 14px;
  font-weight: 500;
  color: #f8fafc;
}

.section-total {
  font-size: 14px;
  color: #06b6d4;
  font-weight: 500;
}

.section-detail {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
}

.detail-label {
  color: #cbd5e1;
}

.detail-value {
  color: #f8fafc;
}

.training-stats {
  display: flex;
  justify-content: space-around;
  margin-bottom: 16px;
}

.training-stat {
  text-align: center;
}

.training-value {
  font-size: 28px;
  font-weight: bold;
}

.training-label {
  font-size: 12px;
  color: #cbd5e1;
  margin-top: 4px;
}

.training-progress {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.progress-item {
  margin-bottom: 8px;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;
}

.progress-name {
  font-size: 13px;
  color: #cbd5e1;
}

.progress-count {
  font-size: 13px;
  color: #f8fafc;
}

.progress-bar {
  width: 100%;
  height: 6px;
  background: rgba(10, 14, 39, 0.4);
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 3px;
}

.progress-fill.green {
  background: #10b981;
}
.progress-fill.cyan {
  background: #06b6d4;
}
.progress-fill.orange {
  background: #f59e0b;
}

.danger-stats {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}

.danger-item {
  flex: 1;
  text-align: center;
  padding: 8px;
  background: rgba(10, 14, 39, 0.4);
  border-radius: 8px;
  margin: 0 4px;
}

.danger-item:first-child {
  margin-left: 0;
}
.danger-item:last-child {
  margin-right: 0;
}

.danger-value {
  font-size: 18px;
  font-weight: bold;
}

.danger-label {
  font-size: 11px;
  color: #cbd5e1;
  margin-top: 2px;
}

.function-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.function-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 8px;
  background: rgba(10, 14, 39, 0.4);
  border-radius: 8px;
}

.func-icon-cyan {
  color: #06b6d4;
}
.func-icon-green {
  color: #10b981;
}
.func-icon-orange {
  color: #f59e0b;
}
.func-icon-blue {
  color: #2563eb;
}

.func-name {
  font-size: 14px;
  font-weight: 500;
  color: #f8fafc;
  margin-top: 8px;
}

.func-count {
  font-size: 11px;
  color: #cbd5e1;
  margin-top: 4px;
}

.record-list {
  display: flex;
  flex-direction: column;
  position: relative;
  padding-left: 20px;
}

.record-list::before {
  content: '';
  position: absolute;
  left: 6px;
  top: 10px;
  bottom: 0;
  width: 1px;
  background: rgba(6, 182, 212, 0.3);
}

.record-item {
  position: relative;
  padding-bottom: 16px;
}

.record-item:last-child {
  padding-bottom: 0;
}

.record-dot {
  position: absolute;
  left: -17px;
  top: 4px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #06b6d4;
  border: 2px solid #141b4d;
}

.record-content {
  background: rgba(10, 14, 39, 0.4);
  border-radius: 8px;
  padding: 12px;
}

.record-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;
}

.record-title {
  font-size: 14px;
  font-weight: 500;
  color: #f8fafc;
}

.record-date {
  font-size: 12px;
  color: #cbd5e1;
}

.record-desc {
  font-size: 13px;
  color: #cbd5e1;
  margin: 0;
}
</style>
