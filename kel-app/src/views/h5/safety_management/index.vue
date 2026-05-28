<template>
  <div class="safety-management-page">
    <!-- 顶部图片 -->
    <div class="header-image">
      <img src="@/views/h5/assets/head.png" alt="header" />
    </div>

    <!-- 页面标题 -->
    <div class="page-title">
      <h2 class="subtitle">美好的一天 从安全开始</h2>
      <h1 class="title">郝家坪联合站迁建工程</h1>
      <p class="desc">人员安全</p>
    </div>

    <!-- 内容区域 -->
    <div class="content-area">
      <!-- 人员统计概览 -->
      <div class="section-card">
        <h3 class="card-title">
          <van-icon name="friends-o" size="18" class="section-icon" />
          人员统计概览
        </h3>
        <div class="stats-row">
          <div class="stat-item">
            <div class="stat-value text-accent-cyan">{{ personStats.manager }}</div>
            <div class="stat-label">管理人员</div>
          </div>
          <div class="stat-item">
            <div class="stat-value text-accent-green">{{ personStats.worker }}</div>
            <div class="stat-label">施工人员</div>
          </div>
          <div class="stat-item">
            <div class="stat-value text-accent-orange">{{ personStats.special }}</div>
            <div class="stat-label">特殊作业人员</div>
          </div>
        </div>
        <div class="stats-row mt-3">
          <div class="stat-item">
            <div class="stat-value text-accent-blue">{{ personStats.total }}</div>
            <div class="stat-label">当前在场总人数</div>
          </div>
          <div class="stat-item">
            <div class="stat-value text-accent-green">{{ personStats.attendanceRate }}</div>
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
      <!-- <div class="section-card">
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
      </div> -->

      <!-- 安全隐患排查 -->
      <!-- <div class="section-card">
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
      </div> -->

      <!-- 人员台账管理 -->
      <div class="section-card">
        <h3 class="card-title">
          <van-icon name="setting-o" size="18" class="section-icon" />
          人员台账管理
        </h3>
        <div class="function-grid">
          <div
            v-for="(func, index) in functions"
            :key="index"
            class="function-item"
            :class="{ 'func-clickable': index === 0 }"
            @click="index === 0 ? openPersonList() : index === 1 ? openSafetyEducationList() : index === 2 ? openExitPersonList() : index === 3 ? openPersonQualificationList() : func.click?.()"
          >
            <van-icon
              :name="func.icon"
              size="28"
              :class="'func-icon-' + func.color + ' ' + func.class ?? ''"
            />
            <span class="func-name">{{ func.name }}</span>
            <span class="func-count">{{
              typeof func.count === 'function' ? func.count() : func.count
            }}</span>
          </div>
        </div>
      </div>

      <!-- 最近检查记录 -->
      <!-- <div class="section-card">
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
      </div> -->
    </div>

    <!-- 底部图片 -->
    <div class="footer-image">
      <img src="@/views/h5/assets/foot.png" alt="footer" />
    </div>

    <!-- 人员进场记录弹窗 -->
    <PersonListPopup v-model:show="personListVisible" title="人员进场记录" :show-entry-status="true" @detail-open="openPersonDetail" />

    <!-- 人员离场记录弹窗 -->
    <PersonListPopup v-model:show="exitPersonListVisible" title="人员离场记录" entry-status="0" :show-entry-status="false" @detail-open="openPersonDetail" />

    <!-- 人员详情弹窗 -->
    <PersonDetailPopup ref="personDetailRef" v-model:show="personDetailVisible" :person-id="currentPersonId" />

    <!-- 三级安全教育列表弹窗 -->
    <SafetyEducationListPopup v-model:show="safetyEducationVisible" @detail-open="openSafetyEducationDetail" />

    <!-- 三级安全教育详情弹窗 -->
    <SafetyEducationDetailPopup ref="safetyEducationDetailRef" v-model:show="safetyEducationDetailVisible" />

    <!-- 人员资质管理列表弹窗 -->
    <PersonQualificationListPopup v-model:show="personQualificationVisible" @detail-open="openPersonDetail" />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import * as echarts from 'echarts';
import PersonListPopup from './components/PersonListPopup.vue';
import PersonDetailPopup from './components/PersonDetailPopup.vue';
import SafetyEducationListPopup from './components/SafetyEducationListPopup.vue';
import SafetyEducationDetailPopup from './components/SafetyEducationDetailPopup.vue';
import PersonQualificationListPopup from './components/PersonQualificationListPopup.vue';
import {
  getPersonTypeGroupByPersonType,
  getPersonTypeGroupByPersonTypeBySection,
  listConstructionPerson,
} from '@/api/safety';

const personTotal = ref(0);
const exitPersonTotal = ref(0);
const personListVisible = ref(false);
const exitPersonListVisible = ref(false);
const personDetailVisible = ref(false);
const currentPersonId = ref(null);
const personDetailRef = ref(null);
const safetyEducationVisible = ref(false);
const safetyEducationDetailVisible = ref(false);
const safetyEducationDetailRef = ref(null);
const personQualificationVisible = ref(false);

const openPersonList = () => {
  personListVisible.value = true;
};

const openExitPersonList = () => {
  exitPersonListVisible.value = true;
};

const openPersonDetail = row => {
  currentPersonId.value = row.id;
  personDetailVisible.value = true;
  personDetailRef.value?.fetchDetail(row.id);
};

const openSafetyEducationList = () => {
  safetyEducationVisible.value = true;
};

const openSafetyEducationDetail = row => {
  safetyEducationDetailVisible.value = true;
  safetyEducationDetailRef.value?.fetchDetail(row);
};

const openPersonQualificationList = () => {
  personQualificationVisible.value = true;
};

const fetchPersonTotal = async () => {
  try {
    const res = await listConstructionPerson({ pageNum: 1, pageSize: 1 });
    if (res.data.code === 200) {
      personTotal.value = res.data.total || 0;
    }
  } catch (e) {
    console.error('获取人员总数失败', e);
  }
};

const fetchExitPersonTotal = async () => {
  try {
    const res = await listConstructionPerson({ pageNum: 1, pageSize: 1, entryStatus: '0' });
    if (res.data.code === 200) {
      exitPersonTotal.value = res.data.total || 0;
    }
  } catch (e) {
    console.error('获取离场人员总数失败', e);
  }
};

const sectionPersonnel = ref([
  { name: '一标段 - 土方及生活区', total: 0, manager: 0, worker: 0, special: 0 },
  { name: '二标段 - 数字化及生产区', total: 0, manager: 0, worker: 0, special: 0 },
  { name: '三标段 - 站外工程', total: 0, manager: 0, worker: 0, special: 0 },
]);

// 人员统计概览（从接口获取）
const personStats = ref({
  manager: 0, // 管理人员
  worker: 0, // 施工人员
  special: 0, // 特殊作业人员
  total: 0, // 当前在场总人数
  attendanceRate: '0%', // 人员到岗率
});

const fetchPersonTypeStats = async () => {
  try {
    const res = await getPersonTypeGroupByPersonType();
    if (res.data.code === 200) {
      const list = res.data.data || [];
      const stats = { manager: 0, worker: 0, special: 0, total: 0, attendanceRate: '0%' };
      list.forEach(item => {
        const count = item.count || 0;
        stats.total += count;
        if (item.personType === '1') stats.manager = count;
        else if (item.personType === '2') stats.worker = count;
        else if (item.personType === '3') stats.special = count;
      });
      stats.attendanceRate = stats.total > 0 ? '100%' : '0%';
      personStats.value = stats;
    }
  } catch (e) {
    console.error('获取人员统计失败', e);
  }
};

const fetchSectionPersonnel = async () => {
  try {
    const sections = ['一标段', '二标段', '三标段'];
    const results = await Promise.all(
      sections.map(section => getPersonTypeGroupByPersonTypeBySection(section))
    );
    results.forEach((res, index) => {
      if (res.data.code === 200) {
        const list = res.data.data || [];
        let manager = 0,
          worker = 0,
          special = 0;
        list.forEach(item => {
          if (item.personType === '1') manager = item.count || 0;
          else if (item.personType === '2') worker = item.count || 0;
          else if (item.personType === '3') special = item.count || 0;
        });
        sectionPersonnel.value[index] = {
          ...sectionPersonnel.value[index],
          manager,
          worker,
          special,
          total: manager + worker + special,
        };
      }
    });
  } catch (e) {
    console.error('获取各标段人员配置失败', e);
  }
};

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
    count: computed(() => `累计: ${personTotal.value}条`),
    color: 'cyan',
  },
  { name: '三级安全教育', icon: 'shield-o', count: '覆盖率: 100%', color: 'green' },
  {
    name: '人员离场记录',
    icon: 'upgrade',
    class: '-rotate-90',
    count: computed(() => `累计: ${exitPersonTotal.value}条`),
    color: 'orange',
  },
  { name: '人员资质管理', icon: 'credit-pay', count: '有效率: 100%', color: 'blue' },
]);

// 字典翻译辅助函数
const getPersonTypeTag = type => {
  const map = { 1: 'primary', 2: 'success', 3: 'warning' };
  return map[type] || 'default';
};

const getEntryStatusTag = status => {
  const map = { 0: 'default', 1: 'success' };
  return map[status] || 'default';
};

const getTrainingStatusTag = status => {
  const map = { 1: 'success', 2: 'danger', 3: 'success' };
  return map[status] || 'info';
};

const getIosTrainingBadgeClass = status => {
  if (['1', '3'].includes(status)) return 'ios-badge--pass';
  if (status === '2') return 'ios-badge--fail';
  return 'ios-badge--none';
};

const getIosTrainingBadgeText = status => {
  if (['1', '3'].includes(status)) return '已培训';
  if (status === '2') return '不合格';
  return '未培训';
};

const getIos7TrainingClass = status => {
  if (['1', '3'].includes(status)) return 'ios7-row-value--green';
  if (status === '2') return 'ios7-row-value--red';
  return '';
};

const getColorosTrainingStatusClass = status => {
  if (['1', '3'].includes(status)) return 'coloros-status-pass';
  if (status === '2') return 'coloros-status-fail';
  return 'coloros-status-none';
};

const getTrainingStatusClass = status => {
  if (['1', '3'].includes(status)) return 'train-pass';
  if (status === '2') return 'train-fail';
  return 'train-none';
};

const getTrainingStatusText = status => {
  if (['1', '3'].includes(status)) return '已培训';
  if (status === '2') return '不合格';
  return '未培训';
};

const checkRecords = ref([
  { title: '日常安全巡检', date: '2025-06-15', desc: '发现隐患2处，已完成整改2处' },
  { title: '特种作业专项检查', date: '2025-06-10', desc: '发现隐患1处，正在整改中' },
  { title: '消防设施安全检查', date: '2025-06-05', desc: '未发现重大安全隐患' },
  { title: '月度安全大检查', date: '2025-06-01', desc: '发现隐患5处，已完成整改5处' },
]);

onMounted(async () => {
  await fetchPersonTypeStats();
  await fetchSectionPersonnel();
  await fetchPersonTotal();
  await fetchExitPersonTotal();
  initCharts(personStats.value);
});

function initCharts(stats) {
  // 人员类型分布饼图
  const personTypeChart = echarts.init(document.getElementById('personTypeChart'));
  personTypeChart.setOption({
    backgroundColor: 'transparent',
    tooltip: { trigger: 'item' },
    legend: {
      orient: 'horizontal',
      bottom: 0,
      textStyle: { color: '#6b7280', fontSize: 10 },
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
        itemStyle: { borderRadius: 8, borderColor: '#fff', borderWidth: 2 },
        label: {
          show: true,
          position: 'outside',
          textStyle: { color: '#374151', fontSize: 11 },
          formatter: '{b}: {d}%',
        },
        emphasis: { label: { show: true, fontSize: 14, fontWeight: 'bold' } },
        data: [
          { value: stats.manager, name: '管理人员', itemStyle: { color: '#2563eb' } },
          { value: stats.worker, name: '施工人员', itemStyle: { color: '#16a34a' } },
          { value: stats.special, name: '特殊作业', itemStyle: { color: '#f97316' } },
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
      axisLine: { lineStyle: { color: '#e5e7eb' } },
      axisLabel: { color: '#6b7280' },
    },
    yAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: '#e5e7eb' } },
      axisLabel: { color: '#6b7280' },
      splitLine: { lineStyle: { color: '#e5e7eb' } },
    },
    series: [
      {
        name: '隐患数量',
        type: 'bar',
        data: [
          { value: 0, itemStyle: { color: '#ef4444' } },
          { value: 3, itemStyle: { color: '#f97316' } },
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

.section-card {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  border: 1px solid #e5e7eb;
}

.card-title {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0 0 12px 0;
  font-size: 16px;
  font-weight: 600;
  color: #111827;
}

.section-icon {
  color: #1d4ed8;
}

.stats-row {
  display: flex;
  justify-content: space-between;
}

.stat-item {
  flex: 1;
  text-align: center;
  padding: 8px;
  background: #f9fafb;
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
  color: #6b7280;
  margin-top: 4px;
}

.mt-3 {
  margin-top: 12px;
}

.text-accent-cyan {
  color: #06b6d4;
}
.text-accent-green {
  color: #16a34a;
}
.text-accent-orange {
  color: #f97316;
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
  background: #f9fafb;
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
  color: #111827;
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
  color: #6b7280;
}

.detail-value {
  color: #374151;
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
  color: #6b7280;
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
  color: #6b7280;
}

.progress-count {
  font-size: 13px;
  color: #374151;
}

.progress-bar {
  width: 100%;
  height: 6px;
  background: #e5e7eb;
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 3px;
}

.progress-fill.green {
  background: #16a34a;
}
.progress-fill.cyan {
  background: #06b6d4;
}
.progress-fill.orange {
  background: #f97316;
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
  background: #f9fafb;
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
  color: #6b7280;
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
  background: #f9fafb;
  border-radius: 8px;
}

.func-icon-cyan {
  color: #06b6d4;
}
.func-icon-green {
  color: #16a34a;
}
.func-icon-orange {
  color: #f97316;
}
.func-icon-blue {
  color: #2563eb;
}

.func-name {
  font-size: 14px;
  font-weight: 500;
  color: #111827;
  margin-top: 8px;
}

.func-count {
  font-size: 11px;
  color: #6b7280;
  margin-top: 4px;
}

.func-clickable {
  cursor: pointer;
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
  background: #e5e7eb;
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
  left: -18px;
  top: 15px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #06b6d4;
  border: 2px solid #fff;
}

.record-content {
  background: #f9fafb;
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
  color: #111827;
}

.record-date {
  font-size: 12px;
  color: #6b7280;
}

.record-desc {
  font-size: 13px;
  color: #6b7280;
  margin: 0;
}

// 人员进场记录弹窗
.person-list-popup {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f0f2f5;
  overflow-y: auto;
}

.coloros-popup-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 12px;
  height: 48px;
  background: #fff;
  flex-shrink: 0;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
  position: sticky;
  top: 0;
  z-index: 10;
}

.coloros-popup-title {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
  flex: 1;
  text-align: center;
}

.coloros-popup-close {
  font-size: 15px;
  color: #00d4a1;
  font-weight: 500;
  cursor: pointer;
}

.person-van-list {
  flex: 1;
  padding: 10px 0;
}

.coloros-card {
  position: relative;
  background: #fff;
  margin: 0 12px 10px 12px;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  cursor: pointer;
  transition:
    transform 0.15s,
    box-shadow 0.15s;
}

.coloros-card:active {
  transform: scale(0.98);
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.1);
}

.coloros-card-avatar {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 600;
  color: #fff;
}

.avatar-type-1 {
  background: linear-gradient(135deg, #7c3aed, #9f6dff);
}
.avatar-type-2 {
  background: linear-gradient(135deg, #00b07c, #00d4a1);
}
.avatar-type-3 {
  background: linear-gradient(135deg, #ff7a35, #ffa060);
}

.coloros-card-body {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 14px 14px 68px;
  padding-right: 36px;
}

.coloros-card-left {
  flex: 1;
  min-width: 0;
}

.coloros-card-name {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 8px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.coloros-card-info {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
}

.coloros-tag {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 6px;
  font-weight: 400;
}

.coloros-tag-type-1 {
  background: #ede9fe;
  color: #7c3aed;
}
.coloros-tag-type-2 {
  background: #e6faf4;
  color: #00b07c;
}
.coloros-tag-type-3 {
  background: #fff3e8;
  color: #ff7a35;
}

.coloros-sep {
  color: #d0d0d0;
  font-size: 11px;
}

.coloros-work {
  font-size: 12px;
  color: #909090;
}

.coloros-card-section {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 12px;
  color: #c0c0c0;
}

.coloros-card-right {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
}

.coloros-status-badge {
  font-size: 13px;
  padding: 3px 10px;
  border-radius: 6px;
}

.coloros-status-active {
  background: #e6faf4;
  color: #00b07c;
}
.coloros-status-leaved {
  background: #f5f5f5;
  color: #909090;
}
.coloros-status-pass {
  background: #e6f0ff;
  color: #3c9cff;
}
.coloros-status-fail {
  background: #ffe8e8;
  color: #ff4444;
}
.coloros-status-none {
  background: #f5f5f5;
  color: #909090;
}

.coloros-card-arrow {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: #c0c0c0;
}

// ColorOS14风格详情弹窗
.coloros-detail-page {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f0f2f5;
  overflow-y: auto;
}

.coloros-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 48px;
  padding: 0 12px;
  background: #fff;
  flex-shrink: 0;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
}

.coloros-nav-title {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
  flex: 1;
  text-align: center;
}

.coloros-nav-left,
.coloros-nav-right {
  width: 52px;
}

.coloros-close-btn {
  font-size: 15px;
  color: #00d4a1;
  cursor: pointer;
  font-weight: 500;
}

.coloros-back-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  color: #1a1a1a;
  cursor: pointer;
}

.coloros-content {
  flex: 1;
  overflow-y: auto;
}

.coloros-section {
  margin-bottom: 16px;
}

.coloros-section-header {
  font-size: 13px;
  color: #909090;
  padding: 0 16px 8px;
  font-weight: 400;
}

.coloros-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  border-bottom: 0.5px solid #f0f0f0;
}

.coloros-row:last-child {
  border-bottom: none;
}

.coloros-row-label {
  font-size: 14px;
  color: #555;
  flex-shrink: 0;
  min-width: 80px;
}

.coloros-row-value {
  font-size: 14px;
  color: #1a1a1a;
  text-align: right;
  flex: 1;
  margin-left: 8px;
}

.coloros-row-value--sub {
  font-size: 13px;
  color: #909090;
  text-align: right;
  flex: 1;
  margin-left: 8px;
}

.coloros-row-value--green {
  color: #00b07c;
  font-weight: 500;
}

.coloros-row-value--orange {
  color: #ff7a35;
  font-weight: 500;
}

.coloros-row-value--blue {
  color: #3c9cff;
}

.coloros-person-card {
  background: #fff;
  margin: 12px;
  border-radius: 20px;
  padding: 24px 16px;
  text-align: center;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.coloros-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #00d4a1;
  color: #fff;
  font-size: 24px;
  font-weight: 500;
  line-height: 60px;
  margin: 0 auto 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 212, 161, 0.25);
}

.coloros-person-name {
  font-size: 18px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 10px;
}

.coloros-person-meta {
  display: flex;
  justify-content: center;
  gap: 8px;
  font-size: 13px;
  color: #909090;
}

.coloros-meta-item {
  background: #f0f8f5;
  padding: 3px 10px;
  border-radius: 6px;
}

.coloros-meta-item--green {
  background: #e6faf4;
  color: #00b07c;
}

.coloros-meta-item--gray {
  background: #f5f5f5;
  color: #888;
}

.coloros-meta-item--type-1 {
  background: #ede9fe;
  color: #7c3aed;
}

.coloros-meta-item--type-2 {
  background: #e6faf4;
  color: #00b07c;
}

.coloros-meta-item--type-3 {
  background: #fff3e8;
  color: #ff7a35;
}
</style>
