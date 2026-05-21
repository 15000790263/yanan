<template>
  <div class="project-approval-page">
    <!-- 头部项目信息区域 -->
    <header class="project-header">
      <!-- <van-icon name="cluster" size="24" class="header-icon" /> -->
      <span>美好的一天 从安全开始</span>
    </header>

    <!-- 内容区域 - 项目批复手续公示 -->
    <div class="content-area">
      <div class="section-title">
        <van-icon name="description" size="20" class="title-icon" />
        郝家坪联合站迁建工程
      </div>
      <p class="section-subtitle">项目批复手续公示</p>

      <!-- 总体完成情况卡片 -->
      <div class="progress-card">
        <div class="progress-header">
          <div class="progress-title-wrap">
            <van-icon name="todo-list-o" size="18" class="progress-icon" />
            <h3 class="progress-title">总体审批进度</h3>
          </div>
          <span class="progress-badge">已批复</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: '100%' }" />
        </div>
        <div class="progress-label">
          <span>立项阶段</span>
          <span>100% 完成</span>
        </div>
      </div>

      <!-- 时间线流程展示 -->
      <div class="timeline">
        <div class="timeline-line" />

        <div v-for="(node, index) in approvalNodes" :key="index" class="timeline-item">
          <div class="timeline-dot" :class="node.status === 'ongoing' ? 'ongoing' : 'completed'">
            <van-icon v-if="node.status === 'completed'" name="success" size="8" class="dot-icon" />
          </div>
          <div class="timeline-card">
            <div class="timeline-card-header">
              <div class="timeline-card-title-wrap">
                <van-icon name="description" size="16" class="card-title-icon" />
                <h4 class="timeline-card-title">{{ node.title }}</h4>
              </div>
              <span
                class="timeline-card-badge"
                :class="node.status === 'ongoing' ? 'ongoing' : 'completed'"
              >
                {{ node.status === 'ongoing' ? '进行中' : '已批复' }}
              </span>
            </div>
            <p class="timeline-card-date">
              <van-icon name="clock" size="12" class="date-icon" />
              {{ node.date }}
            </p>
            <div class="timeline-card-content">
              <p>{{ node.description }}</p>
              <div class="timeline-card-unit">
                <van-icon name="location" size="12" class="unit-icon" />
                <span class="text-accent-cyan">审批单位：</span>
                {{ node.unit }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 批文统计 -->
      <div class="statistics-section">
        <h3 class="statistics-title">
          <van-icon name="award" size="18" class="statistics-icon" />
          批文统计
        </h3>
        <div class="statistics-grid">
          <div class="statistics-item">
            <div class="statistics-value text-accent-blue">{{ approvalNodes.length }}</div>
            <div class="statistics-label">已批复</div>
          </div>
          <div class="statistics-item">
            <div class="statistics-value text-accent-cyan">1</div>
            <div class="statistics-label">建设实施中</div>
          </div>
          <div class="statistics-item">
            <van-icon name="orders" size="24" class="stat-icon" />
            <div class="statistics-value text-accent-yellow">{{ approvalNodes.length + 1 }}</div>
            <div class="statistics-label">累计获得批文</div>
          </div>
          <div class="statistics-item">
            <van-icon name="chart-trending" size="24" class="stat-icon" />
            <div class="statistics-value text-accent-green">100%</div>
            <div class="statistics-label">审批完成率</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const approvalNodes = ref([
  {
    title: '项目立项批复',
    date: '2020年8月27日',
    description:
      '陕西延长石油（集团）有限责任公司《关于油田公司杏子川采油厂郝家坪联合站搬迁立项的批复》（陕油安发〔2020〕42号）',
    unit: '陕西延长石油（集团）有限责任公司',
    status: 'completed',
  },
  {
    title: '项目建议书批复',
    date: '2021年6月11日',
    description:
      '延长油田股份有限公司《延长油田股份有限公司关于杏子川采油厂郝家坪联合站迁建工程项目建议书的批复》（延油发〔2021〕96号）',
    unit: '延长油田股份有限公司',
    status: 'completed',
  },
  {
    title: '可行性研究报告批复',
    date: '2022年3月14日',
    description:
      '油田公司投资管理部《延长油田股份有限公司杏子川采油厂郝家坪联合站迁建工程可行性研究报告审查批复意见》（延油投函（2022）12号）',
    unit: '延长油田股份有限公司投资管理部',
    status: 'completed',
  },
  {
    title: '初步设计审查批复',
    date: '2024年3月28日',
    description:
      '延长油田股份有限公司投资管理部《延长油田股份有限公司关于杏子川采油厂郝家坪联合站迁建工程初步设计审查批复意见》（延油投函（2024）32号）',
    unit: '延长油田股份有限公司投资管理部',
    status: 'completed',
  },
  {
    title: '建设用地批复',
    date: '2025年3月7日',
    description:
      '陕西省人民政府审批土地件《关于杏子川采油厂郝家坪联合站迁建工程项目建设用地的批复》（陕政土批【2025】47号）',
    unit: '陕西省人民政府',
    status: 'completed',
  },
  {
    title: '使用林地批复',
    date: '2024年11月8日 / 2025年6月20日',
    description:
      '陕西省林业局准予行政许可决定书陕林资许准（2024）833号《使用林地审核同意书》及陕林资许准临【2025】63号《临时使用林地审批同意书》',
    unit: '陕西省林业局',
    status: 'completed',
  },
  {
    title: '施工许可证',
    date: '2026年4月14日',
    description: '《杏子川采油厂郝家坪联合站迁建工程-土方、生活区部分施工许可证》已办结',
    unit: '行政审批服务局',
    status: 'completed',
  },
]);
</script>

<style lang="less" scoped>
.project-approval-page {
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

.project-title {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: bold;
  color: #f8fafc;
  text-align: center;
}

.text-accent-cyan {
  color: #06b6d4;
  word-break: keep-all;
}

.text-accent-green {
  color: #10b981;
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

.progress-card {
  background: #141b4d;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.progress-title {
  font-size: 16px;
  font-weight: 600;
  color: #f8fafc;
  margin: 0;
}

.progress-title-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
}

.progress-icon {
  color: #06b6d4;
}

.progress-badge {
  padding: 4px 12px;
  background: rgba(16, 185, 129, 0.2);
  color: #10b981;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background: rgba(10, 14, 39, 0.5);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(to right, #2563eb, #06b6d4);
  border-radius: 4px;
}

.progress-label {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #cbd5e1;
}

.timeline {
  position: relative;
  padding-left: 24px;
}

.timeline-line {
  position: absolute;
  left: 8px;
  top: 30px;
  bottom: 0;
  width: 2px;
  background: rgba(37, 99, 235, 0.5);
}

.timeline-item {
  position: relative;
  margin-bottom: 24px;
}

.timeline-item:last-child {
  margin-bottom: 0;
}

.timeline-dot {
  position: absolute;
  left: -21px;
  top: 50%;
  transform: translateY(-50%);
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid;
  z-index: 1;
}

.timeline-dot.completed {
  background: #10b981;
  border-color: #10b981;
}

.timeline-dot.ongoing {
  background: #06b6d4;
  border-color: #06b6d4;
}

.dot-icon {
  color: #fff;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.timeline-card {
  background: #141b4d;
  border-radius: 12px;
  padding: 14px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.timeline-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.timeline-card-title {
  font-size: 15px;
  font-weight: 600;
  color: #f8fafc;
  margin: 0;
}

.timeline-card-title-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
}

.card-title-icon {
  color: #06b6d4;
}

.timeline-card-badge {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
}

.timeline-card-badge.completed {
  background: rgba(16, 185, 129, 0.2);
  color: #10b981;
}

.timeline-card-badge.ongoing {
  background: rgba(6, 182, 212, 0.2);
  color: #06b6d4;
}

.timeline-card-date {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #cbd5e1;
  margin: 0 0 8px 0;
}

.date-icon {
  color: #06b6d4;
}

.text-accent-cyan {
  color: #06b6d4;
}

.timeline-card-content {
  font-size: 13px;
  color: #cbd5e1;
  line-height: 1.6;
}

.timeline-card-content p {
  margin: 0;
}

.timeline-card-unit {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 8px;
  padding: 6px 10px;
  background: rgba(10, 14, 39, 0.5);
  border-radius: 6px;
  font-size: 12px;
}

.unit-icon {
  color: #06b6d4;
}

.text-accent-blue {
  color: #2563eb;
}

.text-accent-yellow {
  color: #f59e0b;
}

.statistics-section {
  margin-top: 24px;
}

.statistics-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 16px;
  font-weight: 600;
  color: #f8fafc;
  margin: 0 0 16px 0;
}

.statistics-icon {
  color: #06b6d4;
}

.statistics-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.statistics-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #141b4d;
  border-radius: 12px;
  padding: 16px;
}

.stat-icon {
  color: #06b6d4;
  margin-bottom: 8px;
}

.statistics-value {
  font-size: 24px;
  font-weight: bold;
}

.statistics-label {
  font-size: 13px;
  color: #cbd5e1;
  margin-top: 4px;
}
</style>
