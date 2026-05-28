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
              <p class="stat-value blue">{{ dayjs().diff('2026-03-20', 'day') }}</p>
            </div>
          </van-col>
        </van-row>
        <div class="progress-section">
          <div class="progress-header">
            <span class="progress-label">整体完成率</span>
            <span class="progress-value cyan"> {{ progressData.overallProgress }}%</span>
          </div>
          <van-progress
            :percentage="progressData.overallProgress"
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
        <div class="bid-section bid-1" @click="handleSectionClick('一标段')">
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
              <span class="progress-value cyan">{{ progressData.section1Progress }}%</span>
            </div>
            <van-progress
              :percentage="progressData.section1Progress"
              :stroke-width="6"
              color="#2563eb"
              track-color="#e5e7eb"
            />
          </div>
        </div>

        <!-- 二标段 -->
        <div class="bid-section bid-2" @click="handleSectionClick('二标段')">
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
              <span class="progress-value cyan">{{ progressData.section2Progress }}%</span>
            </div>
            <van-progress
              :percentage="progressData.section2Progress"
              :stroke-width="6"
              color="#06b6d4"
              track-color="#e5e7eb"
            />
          </div>
        </div>

        <!-- 三标段 -->
        <div class="bid-section bid-3" @click="handleSectionClick('三标段')">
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
              <span class="progress-value green">{{ progressData.section3Progress }}%</span>
            </div>
            <van-progress
              :percentage="progressData.section3Progress"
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

    <!-- 甘特图弹窗 -->
    <van-popup
      v-model:show="showGanttPopup"
      position="right"
      :style="{ height: '100%', width: '100%' }"
    >
      <div class="gantt-popup-content">
        <van-nav-bar :title="currentSection + '进度'" left-arrow @click-left="closePopup" />
        <div class="list-view">
          <div class="tree-body">
            <template v-for="[level1, l2Map] in treeData" :key="level1">
              <div class="tree-item level1" @click="toggleExpand(level1)">
                <span class="expand-icon">{{ isExpanded(level1) ? '▼' : '▶' }}</span>
                <span class="level-name">{{ level1 }}</span>
              </div>
              <template v-if="isExpanded(level1)">
                <template v-for="[level2, level2Data] in l2Map" :key="level2">
                  <!-- 没有二级工序或只有叶子节点的情况（_leaf_） -->
                  <template v-if="level2 === '_leaf_'">
                    <div
                      v-for="item in level2Data.children"
                      :key="item.id"
                      class="tree-item level2no3"
                    >
                      <div class="item-content">
                        <div class="item-top">
                          <div class="item-name-wrap">
                            <van-icon
                              :name="getStatusIcon(item.status)"
                              size="14"
                              :color="getStatusColor(item.status)"
                            />
                            <span class="item-name">{{ item.displayName }}</span>
                          </div>
                          <div class="item-right">
                            <span class="item-progress">{{ item.completionRate || 0 }}%</span>
                            <span
                              class="item-status"
                              :style="{ color: getStatusColor(item.status) }"
                            >
                              {{ getStatusLabel(item.status) }}
                            </span>
                          </div>
                        </div>
                        <div
                          v-if="item.status === 1 || item.status === 2 || item.status === 3"
                          class="item-bottom"
                        >
                          <van-icon name="clock-o" size="12" color="#f97316" />
                          <span class="item-date">预期完成：{{ item.plannedEndDate }}</span>
                        </div>
                      </div>
                    </div>
                  </template>
                  <!-- 有二级工序的情况 -->
                  <template v-else-if="!level2Data.hasLevel3">
                    <div
                      v-for="item in level2Data.children"
                      :key="item.id"
                      class="tree-item level2no3"
                    >
                      <div class="item-content">
                        <div class="item-top">
                          <div class="item-name-wrap">
                            <van-icon
                              :name="getStatusIcon(item.status)"
                              size="14"
                              :color="getStatusColor(item.status)"
                            />
                            <span class="item-name">{{ item.displayName }}</span>
                          </div>
                          <div class="item-right">
                            <span class="item-progress">{{ item.completionRate || 0 }}%</span>
                            <span
                              class="item-status"
                              :style="{ color: getStatusColor(item.status) }"
                            >
                              {{ getStatusLabel(item.status) }}
                            </span>
                          </div>
                        </div>
                        <div
                          v-if="item.status === 1 || item.status === 2 || item.status === 3"
                          class="item-bottom"
                        >
                          <van-icon name="clock-o" size="12" color="#f97316" />
                          <span class="item-date">预期完成：{{ item.plannedEndDate }}</span>
                        </div>
                      </div>
                    </div>
                  </template>
                  <template v-else>
                    <div class="tree-item level2" @click="toggleExpand(level1 + '|' + level2)">
                      <span class="expand-icon">{{
                        isExpanded(level1 + '|' + level2) ? '▼' : '▶'
                      }}</span>
                      <span class="level-name">{{ level2 }}</span>
                    </div>
                    <template v-if="isExpanded(level1 + '|' + level2)">
                      <div
                        v-for="item in level2Data.children"
                        :key="item.id"
                        class="tree-item level3"
                      >
                        <div class="item-content">
                          <div class="item-top">
                            <div class="item-name-wrap">
                              <van-icon
                                :name="getStatusIcon(item.status)"
                                size="14"
                                :color="getStatusColor(item.status)"
                              />
                              <span class="item-name">{{ item.level3Process }}</span>
                            </div>
                            <div class="item-right">
                              <span class="item-progress">{{ item.completionRate || 0 }}%</span>
                              <span
                                class="item-status"
                                :style="{ color: getStatusColor(item.status) }"
                              >
                                {{ getStatusLabel(item.status) }}
                              </span>
                            </div>
                          </div>
                          <div
                            v-if="item.status === 1 || item.status === 2 || item.status === 3"
                            class="item-bottom"
                          >
                            <van-icon name="clock-o" size="12" color="#f97316" />
                            <span class="item-date">预期完成：{{ item.plannedEndDate }}</span>
                          </div>
                        </div>
                      </div>
                    </template>
                  </template>
                </template>
              </template>
            </template>
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import * as echarts from 'echarts';
import dayjs from 'dayjs';
import { yibiaoduan, erbiaoduan, sanbiaoduan } from './data';
import { getScheduleProgress } from '@/api/schedule';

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

// 弹窗相关
const showGanttPopup = ref(false);
const currentSection = ref('');
const currentSectionData = ref([]);

// 进度数据
const progressData = ref({
  overallProgress: 0,
  section1Progress: 0,
  section2Progress: 0,
  section3Progress: 0
});

// 获取进度数据
const fetchProgress = async () => {
  try {
    const res = await getScheduleProgress();
    if (res.data.code === 200) {
      progressData.value = res.data.data || {};
    }
  } catch (error) {
    console.error('获取进度数据失败:', error);
  }
};

// 状态图标映射
const statusIconMap = {
  0: 'clock-o',
  1: 'clock-o',
  2: 'warning-o',
  3: 'play-circle-o',
  4: 'checked',
  5: 'underway-o',
};

const getStatusIcon = status => {
  return statusIconMap[status] || 'clock-o';
};
const statusColorMap = {
  0: '#94a3b8',
  1: '#94a3b8',
  2: '#ef4444',
  3: '#0ea5e9',
  4: '#10b981',
  5: '#f97316',
};

const statusLabelMap = {
  0: '未填报',
  1: '未开始',
  2: '延期未开始',
  3: '进行中',
  4: '正常完成',
  5: '延期完成',
};

// 获取标段数据
const getSectionData = sectionName => {
  switch (sectionName) {
    case '一标段':
      return yibiaoduan;
    case '二标段':
      return erbiaoduan;
    case '三标段':
      return sanbiaoduan;
    default:
      return [];
  }
};

// 处理数据为树形结构
const treeData = computed(() => {
  const data = currentSectionData.value;
  const map = new Map();
  data.forEach(item => {
    const l1 = item.level1Process || '未知';
    const l2 = item.level2Process;
    const l3 = item.level3Process ? item.level3Process.trim() : '';

    // 如果没有二级工序，直接归入一级分类
    if (!l2) {
      if (!map.has(l1)) {
        map.set(l1, new Map());
      }
      // 使用 level1Process 作为 displayName，作为叶子节点
      map.get(l1).set('_leaf_', { children: [], hasLevel3: false });
      map
        .get(l1)
        .get('_leaf_')
        .children.push({
          ...item,
          isLeaf: true,
          displayName: l1,
        });
      return;
    }

    // 有二级工序的情况
    if (!map.has(l1)) {
      map.set(l1, new Map());
    }
    if (!map.get(l1).has(l2)) {
      map.get(l1).set(l2, { children: [], hasLevel3: !!l3 });
    }
    map
      .get(l1)
      .get(l2)
      .children.push({
        ...item,
        isLeaf: !l3,
        displayName: l3 || l2,
      });
  });
  return map;
});

// 展开状态
const expandedKeys = ref(new Set());

// 初始化展开状态
const initExpandedKeys = () => {
  expandedKeys.value.clear();
  if (treeData.value.size > 0) {
    const firstL1 = treeData.value.keys().next().value;
    if (firstL1) {
      expandedKeys.value.add(firstL1);
      const l2Map = treeData.value.get(firstL1);
      if (l2Map && l2Map.size > 0) {
        const firstL2 = l2Map.keys().next().value;
        if (firstL2) {
          expandedKeys.value.add(firstL1 + '|' + firstL2);
        }
      }
    }
  }
};

const toggleExpand = key => {
  if (expandedKeys.value.has(key)) {
    expandedKeys.value.delete(key);
  } else {
    expandedKeys.value.add(key);
  }
};

const isExpanded = key => expandedKeys.value.has(key);

const getStatusColor = status => {
  return statusColorMap[status] || '#6ec6ff';
};

const getStatusLabel = status => {
  return statusLabelMap[status] || '未知';
};

// 点击标段查看详情
const handleSectionClick = sectionName => {
  currentSection.value = sectionName;
  currentSectionData.value = getSectionData(sectionName);
  initExpandedKeys();
  showGanttPopup.value = true;
};

const closePopup = () => {
  showGanttPopup.value = false;
};

onMounted(async () => {
  await fetchProgress();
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
        data: [progressData.value.section1Progress, progressData.value.section2Progress, progressData.value.section3Progress],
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

// 弹窗样式
.gantt-popup-content {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f8f9fa;
}

.list-view {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fff;
  margin: 12px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.tree-body {
  flex: 1;
  overflow-y: auto;
  background: #f8f9fa;
}

.tree-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.15s;
}

.tree-item:active {
  background: #f0f4f8;
}

.tree-item.level1 {
  font-weight: 600;
  color: #1a1a2e;
  font-size: 15px;
  background: linear-gradient(90deg, #e8f0f8 0%, #f8f9fa 100%);
  border-bottom: 1px solid #dce4ec;
  padding: 14px 16px;
}

.tree-item.level1 .expand-icon {
  color: #216fb8;
  margin-right: 10px;
  font-size: 10px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(33, 111, 184, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.tree-item.level2 {
  color: #2d3748;
  padding-left: 40px;
  font-size: 14px;
  padding-top: 10px;
  background: #fff;
  padding-bottom: 10px;
}

.tree-item.level2 .expand-icon {
  color: #4a5568;
  margin-right: 8px;
  font-size: 10px;
}

.tree-item.level2no3 {
  padding-left: 52px;
  color: #4a5568;
  font-size: 14px;
  border-bottom: 1px solid #f0f0f0;
  padding-top: 12px;
  padding-bottom: 12px;
  background: #fff;
  flex-direction: column;
  align-items: stretch;
}

.tree-item.level3 {
  padding-left: 64px;
  color: #5a6778;
  font-size: 13px;
  border-bottom: 1px solid #f5f5f5;
  padding-top: 11px;
  padding-bottom: 11px;
  background: #fff;
  flex-direction: column;
  align-items: stretch;
}

.item-content {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.item-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.item-bottom {
  display: flex;
  align-items: center;
  margin-top: 6px;
}

.expand-icon {
  width: 16px;
  text-align: center;
  flex-shrink: 0;
}

.level-name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-name {
  flex: 1;
  color: #2d3748;
  word-break: break-word;
  min-width: 0;
}

.item-name-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
}

.item-right {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: 6px;
}

.item-progress {
  min-width: 42px;
  padding: 2px 8px;
  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
  border: 1px solid #93c5fd;
  border-radius: 10px;
  color: #216fb8;
  font-size: 12px;
  font-weight: 700;
  text-align: center;
}

.item-status {
  min-width: 74px;
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 700;
  text-align: right;
  display: inline-block\;;
}

.item-date {
  font-size: 11px;
  color: #f97316;
  white-space: nowrap;
  padding: 2px 8px;
  background: #fff7ed;
  border-radius: 4px;
}
</style>
