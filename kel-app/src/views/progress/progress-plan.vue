<template>
  <div class="progress-plan">
    <!-- 统计 -->
    <div class="stats-section">
      <div class="stats-scroll">
        <div
          class="stats-item"
          :class="{ active: activeStatus === '' }"
          @click="handleStatusChange('')"
        >
          <div class="stats-value">{{ stats.all }}</div>
          <div class="stats-label">全部</div>
        </div>
        <div
          class="stats-item"
          :class="{ active: activeStatus === '1' }"
          @click="handleStatusChange('1')"
        >
          <div class="stats-value pending">{{ stats.status1 }}</div>
          <div class="stats-label">未开始</div>
        </div>
        <div
          class="stats-item"
          :class="{ active: activeStatus === '2' }"
          @click="handleStatusChange('2')"
        >
          <div class="stats-value delayed">{{ stats.status2 }}</div>
          <div class="stats-label">延期未开始</div>
        </div>
        <div
          class="stats-item"
          :class="{ active: activeStatus === '3' }"
          @click="handleStatusChange('3')"
        >
          <div class="stats-value in-progress">{{ stats.status3 }}</div>
          <div class="stats-label">进行中</div>
        </div>
        <div
          class="stats-item"
          :class="{ active: activeStatus === '4' }"
          @click="handleStatusChange('4')"
        >
          <div class="stats-value completed">{{ stats.status4 }}</div>
          <div class="stats-label">正常完成</div>
        </div>
        <div
          class="stats-item"
          :class="{ active: activeStatus === '5' }"
          @click="handleStatusChange('5')"
        >
          <div class="stats-value delayed-complete">{{ stats.status5 }}</div>
          <div class="stats-label">延期完成</div>
        </div>
      </div>
    </div>

    <!-- 列表 -->
    <div class="list-section">
      <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
        <van-list
          v-model:loading="loading"
          :finished="finished"
          finished-text="没有更多了"
          @load="onLoad"
        >
          <div
            v-for="(item, index) in scheduleList"
            :key="item.id"
            class="schedule-card"
            :class="`status-${item.status}`"
            @click="handleViewDetail(item)"
          >
            <div class="card-status-bar"></div>
            <div class="card-content">
              <div class="card-top">
                <div class="card-index">{{ String(index + 1).padStart(2, '0') }}</div>
                <div class="project-name">{{ item.projectName }}</div>
                <div class="status-badge" :class="`badge-${item.status}`">
                  <van-icon :name="statusIcon[item.status]" size="10" />
                  <span>{{ statusLabel[item.status] }}</span>
                </div>
              </div>
              <div class="card-meta">
                <div class="meta-item">
                  <span class="meta-label">标段</span>
                  <span class="meta-value">{{ item.section || '-' }}</span>
                </div>
                <div class="meta-divider"></div>
                <div class="meta-item">
                  <span class="meta-label">工序</span>
                  <span class="meta-value">{{ formatProcess(item) }}</span>
                </div>
              </div>
              <div class="card-timeline">
                <div class="timeline-dates">
                  <div class="date-node start">
                    <div class="node-dot"></div>
                    <div class="node-info">
                      <span class="node-label">计划开始</span>
                      <span class="node-value">{{ item.plannedStartDate || '-' }}</span>
                    </div>
                  </div>
                  <div class="timeline-line"></div>
                  <div class="date-node end">
                    <div class="node-dot"></div>
                    <div class="node-info">
                      <span class="node-label">计划结束</span>
                      <span class="node-value">{{ item.plannedEndDate || '-' }}</span>
                    </div>
                  </div>
                </div>
                <div class="timeline-progress">
                  <div class="progress-bar">
                    <div
                      class="progress-fill"
                      :style="{ width: (item.completionRate || 0) + '%' }"
                    ></div>
                    <div
                      class="progress-glow"
                      :style="{ left: (item.completionRate || 0) + '%' }"
                    ></div>
                  </div>
                  <div class="progress-info">
                    <van-icon name="chart-trending-o" size="12" class="progress-icon" />
                    <span class="progress-text">{{ item.completionRate || 0 }}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <van-empty v-if="scheduleList.length === 0 && !loading" description="暂无进度计划" />
        </van-list>
      </van-pull-refresh>
    </div>

    <!-- 详情弹窗 -->
    <van-popup
      v-model:show="showDetail"
      position="right"
      :style="{ width: '100%', height: '100%' }"
    >
      <div class="detail-popup">
        <van-nav-bar
          :title="detailData?.projectName || '进度详情'"
          left-arrow
          @click-left="showDetail = false"
        />
        <div class="detail-content" v-if="detailData">
          <!-- 状态头卡 -->
          <div class="detail-header" :class="`header-${detailData.status}`">
            <div class="header-left">
              <div class="header-status" :class="`badge-${detailData.status}`">
                <van-icon :name="statusIcon[detailData.status]" size="14" />
                <span>{{ statusLabel[detailData.status] }}</span>
              </div>
              <div class="header-project">{{ detailData.projectName }}</div>
            </div>
            <div class="header-metrics">
              <div class="metric-card primary">
                <div class="metric-value">
                  {{ detailData.completionRate || 0 }}<span class="metric-unit">%</span>
                </div>
                <div class="metric-label">完成率</div>
              </div>
              <div class="metric-card">
                <div class="metric-value">
                  {{ detailData.cumulativeCompletion || 0 }}<span class="metric-unit">%</span>
                </div>
                <div class="metric-label">累计完成</div>
              </div>
            </div>
          </div>

          <!-- 进度条 -->
          <div class="detail-progress-card">
            <div class="progress-header">
              <span class="progress-title">进度</span>
              <span class="progress-value" :style="{ color: getStatusColor(detailData.status) }"
                >{{ detailData.completionRate || 0 }}%</span
              >
            </div>
            <div class="progress-track">
              <div
                class="progress-fill"
                :class="`fill-${detailData.status}`"
                :style="{ width: (detailData.completionRate || 0) + '%' }"
              ></div>
            </div>
          </div>

          <!-- 时间轴 -->
          <div class="detail-section">
            <div class="section-title">
              <van-icon name="clock-o" size="14" />
              <span>时间安排</span>
            </div>
            <div class="timeline-card">
              <div class="timeline-row">
                <div class="time-col planned">
                  <div class="time-label">
                    <van-icon name="calendar-o" size="12" />
                    <span>计划开始</span>
                  </div>
                  <div class="time-value">{{ detailData.plannedStartDate || '-' }}</div>
                </div>
                <div class="time-arrow">
                  <van-icon name="arrow" size="12" color="#d0d0d0" />
                </div>
                <div class="time-col planned">
                  <div class="time-label">
                    <van-icon name="calendar-o" size="12" />
                    <span>计划结束</span>
                  </div>
                  <div class="time-value">{{ detailData.plannedEndDate || '-' }}</div>
                </div>
              </div>
              <div
                class="timeline-row"
                v-if="detailData.actualStartDate || detailData.actualEndDate"
              >
                <div class="time-col actual">
                  <div class="time-label">
                    <van-icon name="todo-o" size="12" />
                    <span>实际开始</span>
                  </div>
                  <div class="time-value">{{ detailData.actualStartDate || '-' }}</div>
                </div>
                <div class="time-arrow">
                  <van-icon name="arrow" size="12" color="#d0d0d0" />
                </div>
                <div class="time-col actual">
                  <div class="time-label">
                    <van-icon name="todo-o" size="12" />
                    <span>实际结束</span>
                  </div>
                  <div class="time-value">{{ detailData.actualEndDate || '-' }}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- 基本信息 -->
          <div class="detail-section">
            <div class="section-title">
              <van-icon name="info-o" size="14" />
              <span>基本信息</span>
            </div>
            <div class="info-grid">
              <div class="info-item" v-if="detailData.section">
                <div class="info-label">标段</div>
                <div class="info-value">{{ detailData.section }}</div>
              </div>
              <div class="info-item" v-if="detailData.processNo">
                <div class="info-label">工序编号</div>
                <div class="info-value">{{ detailData.processNo }}</div>
              </div>
              <div class="info-item full">
                <div class="info-label">工序</div>
                <div class="info-value">{{ formatProcess(detailData) }}</div>
              </div>
            </div>
          </div>

          <!-- 存在问题 -->
          <div class="detail-section" v-if="detailData.problems">
            <div class="section-title danger">
              <van-icon name="warning-o" size="14" />
              <span>存在问题</span>
            </div>
            <div class="problem-card">
              <div class="problem-text">{{ detailData.problems }}</div>
            </div>
          </div>

          <!-- 附件 -->
          <div class="detail-section" v-if="attachmentUrls.length > 0">
            <div class="section-title">
              <van-icon name="photograph-o" size="14" />
              <span>附件 ({{ attachmentUrls.length }})</span>
            </div>
            <div class="attachment-grid">
              <van-image
                v-for="(url, idx) in attachmentUrls"
                :key="idx"
                width="90"
                height="90"
                fit="cover"
                :src="url"
                radius="10"
                class="attachment-img"
              />
            </div>
          </div>
        </div>
        <van-loading v-else-if="!detailData" size="24px" />
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { showToast } from 'vant';
import { getScheduleList, getScheduleDetail, getScheduleStats } from '@/api/schedule';
import { getFileInfo } from '@/api/system';

defineOptions({
  name: 'ProgressPlan',
});

// 统计
const stats = reactive({
  all: 0,
  status1: 0,
  status2: 0,
  status3: 0,
  status4: 0,
  status5: 0,
});

// 状态
const activeStatus = ref('');
const statusLabel = { 1: '未开始', 2: '延期未开始', 3: '进行中', 4: '正常完成', 5: '延期完成' };
const statusIcon = {
  1: 'clock-o',
  2: 'warning-o',
  3: 'play-circle-o',
  4: 'checked',
  5: 'underway-o',
};
const statusColor = { 1: '#999', 2: '#f44', 3: '#ff9800', 4: '#07c160', 5: '#f44' };
function getStatusColor(status) {
  return statusColor[status] || '#999';
}

// 列表数据
const scheduleList = ref([]);
const loading = ref(false);
const finished = ref(false);
const refreshing = ref(false);
const pageNum = ref(1);
const pageSize = 10;

// 详情数据
const showDetail = ref(false);
const detailData = ref(null);
const attachmentUrls = ref([]);

// 格式化工序显示
function formatProcess(data) {
  const parts = [];
  if (data.level1Process) parts.push(data.level1Process);
  if (data.level2Process) parts.push(data.level2Process);
  if (data.level3Process) parts.push(data.level3Process);
  return parts.length > 0 ? parts.join(' / ') : '-';
}

// 获取统计
async function fetchStats() {
  try {
    const { data: res } = await getScheduleStats();
    if (res.code === 200 && res.data) {
      const d = res.data;
      stats.all = d.total || 0;
      stats.status1 = d.status1 || 0;
      stats.status2 = d.status2 || 0;
      stats.status3 = d.status3 || 0;
      stats.status4 = d.status4 || 0;
      stats.status5 = d.status5 || 0;
    }
  } catch (error) {
    // ignore
  }
}

fetchStats();

// 获取列表
async function fetchList() {
  try {
    const params = {
      pageNum: pageNum.value,
      pageSize: pageSize,
    };
    if (activeStatus.value !== '') {
      params.status = activeStatus.value;
    }
    const { data: res } = await getScheduleList(params);
    loading.value = false;
    refreshing.value = false;
    if (res.code === 200) {
      const newList = res.rows || [];
      if (pageNum.value === 1) {
        scheduleList.value = newList;
      } else {
        scheduleList.value.push(...newList);
      }
      if (newList.length < pageSize) {
        finished.value = true;
      }
      pageNum.value++;
    }
  } catch (error) {
    loading.value = false;
    refreshing.value = false;
    showToast('获取失败');
  }
}

// 加载更多
function onLoad() {
  if (finished.value) {
    loading.value = false;
    return;
  }
  loading.value = true;
  fetchList();
}

// 刷新
function onRefresh() {
  pageNum.value = 1;
  finished.value = false;
  loading.value = true;
  fetchList();
}

// 切换状态筛选
function handleStatusChange(status) {
  activeStatus.value = status;
  pageNum.value = 1;
  finished.value = false;
  scheduleList.value = [];
  onLoad();
}

// 查看详情
async function handleViewDetail(item) {
  showDetail.value = true;
  detailData.value = null;
  attachmentUrls.value = [];
  try {
    const { data: res } = await getScheduleDetail(item.id);
    if (res.code === 200 && res.data) {
      detailData.value = res.data;
      // 处理附件
      if (res.data.attachment) {
        const fileIds = res.data.attachment.split(',').filter(Boolean);
        const urls = await Promise.all(
          fileIds.map(async id => {
            try {
              const fileRes = await getFileInfo(id);
              return fileRes.data.code === 200 ? fileRes.data.data.url : '';
            } catch {
              return '';
            }
          })
        );
        attachmentUrls.value = urls.filter(Boolean);
      }
    }
  } catch (error) {
    showToast('获取详情失败');
  }
}
</script>

<style scoped lang="less">
// 高级浅蓝色主题变量
@primary-blue: #3b82f6;
@light-blue-100: #eff6ff;
@light-blue-200: #dbeafe;
@light-blue-300: #bfdbfe;
@light-blue-400: #93c5fd;
@light-blue-500: #60a5fa;
@sky-blue-500: #0ea5e9;
@sky-blue-600: #0284c7;
@deep-blue-600: #1e40af;
@white: #ffffff;
@gray-50: #f8fafc;
@gray-100: #f1f5f9;
@gray-200: #e2e8f0;
@gray-300: #cbd5e1;
@gray-400: #94a3b8;
@gray-500: #64748b;
@gray-600: #475569;
@gray-700: #334155;

// 状态色
@status-pending: #94a3b8;
@status-delayed: #ef4444;
@status-progress: #0ea5e9;
@status-completed: #10b981;
@status-delayed-complete: #f97316;

// 阴影
@shadow-sm: 0 1px 2px rgba(59, 130, 246, 0.04);
@shadow-md:
  0 4px 6px -1px rgba(59, 130, 246, 0.08),
  0 2px 4px -1px rgba(59, 130, 246, 0.04);
@shadow-lg:
  0 10px 15px -3px rgba(59, 130, 246, 0.1),
  0 4px 6px -2px rgba(59, 130, 246, 0.05);
@shadow-xl:
  0 20px 25px -5px rgba(59, 130, 246, 0.12),
  0 10px 10px -5px rgba(59, 130, 246, 0.04);

.progress-plan {
  height: calc(100vh - 46px);
  background: linear-gradient(180deg, @light-blue-100 0%, @gray-100 100%);
  position: relative;

  // 装饰性背景圆形
  &::before {
    content: '';
    position: absolute;
    top: -100px;
    right: -100px;
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    top: 50px;
    left: -150px;
    width: 250px;
    height: 250px;
    background: radial-gradient(circle, rgba(14, 165, 233, 0.06) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
  }
}

// 统计
.stats-section {
  padding: 16px 16px 12px;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(59, 130, 246, 0.08);
  position: relative;
  z-index: 10;
}

.stats-scroll {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 10px;
  padding-top: 5px;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }
}

.stats-item {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 56px;
  padding: 12px 14px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(59, 130, 246, 0.1);
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;

  // 玻璃光泽效果
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 50%;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0) 100%);
    border-radius: 16px 16px 0 0;
    pointer-events: none;
  }

  .stats-value {
    font-size: 24px;
    font-weight: 800;
    line-height: 1.2;
    background: linear-gradient(135deg, @gray-700 0%, @gray-600 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    position: relative;
    z-index: 1;
  }

  .stats-label {
    font-size: 10px;
    color: @gray-500;
    margin-top: 4px;
    white-space: nowrap;
    font-weight: 600;
    letter-spacing: 0.3px;
    position: relative;
    z-index: 1;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: @shadow-md;
    border-color: rgba(59, 130, 246, 0.2);
  }

  &.active {
    background: linear-gradient(135deg, @primary-blue 0%, @sky-blue-600 100%);
    border-color: transparent;
    box-shadow: 0 4px 14px rgba(59, 130, 246, 0.4);

    .stats-value,
    .stats-label {
      color: @white;
      -webkit-text-fill-color: @white;
      background: none;
    }

    &::before {
      background: linear-gradient(
        180deg,
        rgba(255, 255, 255, 0.25) 0%,
        rgba(255, 255, 255, 0) 100%
      );
    }
  }

  .pending {
    color: @status-pending;
  }

  .in-progress {
    background: linear-gradient(135deg, @status-progress 0%, @sky-blue-600 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .delayed {
    background: linear-gradient(135deg, @status-delayed 0%, #dc2626 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .completed {
    background: linear-gradient(135deg, @status-completed 0%, #059669 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .delayed-complete {
    background: linear-gradient(135deg, @status-delayed-complete 0%, #ea580c 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

// 列表
.list-section {
  padding: 16px 16px 20px;
  height: calc(100% - 120px);
  overflow-y: auto;
}

.schedule-card {
  position: relative;
  display: flex;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: 20px;
  margin-bottom: 14px;
  overflow: hidden;
  box-shadow: @shadow-md;
  border: 1px solid rgba(59, 130, 246, 0.06);
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    box-shadow: @shadow-lg;
    transform: translateY(-3px);
    border-color: rgba(59, 130, 246, 0.15);
  }

  &:active {
    transform: translateY(-1px) scale(0.99);
    box-shadow: @shadow-sm;
  }

  // 左侧状态光带
  .card-status-bar {
    width: 4px;
    flex-shrink: 0;
    background: linear-gradient(180deg, @gray-300 0%, @gray-400 100%);
  }

  &.status-1 .card-status-bar {
    background: linear-gradient(180deg, @status-pending 0%, #7c3aed);
  }
  &.status-2 .card-status-bar {
    background: linear-gradient(180deg, @status-delayed 0%, #dc2626);
  }
  &.status-3 .card-status-bar {
    background: linear-gradient(180deg, @status-progress 0%, @sky-blue-600);
  }
  &.status-4 .card-status-bar {
    background: linear-gradient(180deg, @status-completed 0%, #059669);
  }
  &.status-5 .card-status-bar {
    background: linear-gradient(180deg, @status-delayed-complete 0%, #ea580c);
  }

  .card-content {
    flex: 1;
    padding: 16px 16px 14px;
    min-width: 0;
  }

  .card-top {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin-bottom: 12px;
  }

  // 序号玻璃球
  .card-index {
    width: 26px;
    height: 26px;
    background: linear-gradient(135deg, @light-blue-200 0%, @light-blue-100 100%);
    border: 1px solid @light-blue-300;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    font-weight: 800;
    color: @primary-blue;
    flex-shrink: 0;
    margin-top: 1px;
    font-family:
      'SF Pro Display',
      -apple-system,
      sans-serif;
    box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.8);
  }

  .project-name {
    font-size: 15px;
    font-weight: 700;
    color: @gray-700;
    line-height: 1.4;
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    letter-spacing: -0.2px;
  }

  // 状态徽章 - 精致胶囊
  .status-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 700;
    flex-shrink: 0;
    letter-spacing: 0.2px;
    box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.5);

    &.badge-1 {
      background: linear-gradient(135deg, @gray-100 0%, @gray-200 100%);
      color: @gray-500;
      border: 1px solid @gray-200;
    }
    &.badge-2 {
      background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
      color: @status-delayed;
      border: 1px solid #fecaca;
    }
    &.badge-3 {
      background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%);
      color: @status-progress;
      border: 1px solid #bae6fd;
    }
    &.badge-4 {
      background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);
      color: @status-completed;
      border: 1px solid #a7f3d0;
    }
    &.badge-5 {
      background: linear-gradient(135deg, #ffedd5 0%, #fed7aa 100%);
      color: @status-delayed-complete;
      border: 1px solid #fed7aa;
    }
  }

  .card-meta {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
    padding: 10px 12px;
    background: linear-gradient(135deg, @light-blue-100 0%, rgba(219, 234, 254, 0.5) 100%);
    border-radius: 12px;
    border: 1px solid @light-blue-200;
  }

  .meta-item {
    display: flex;
    flex-direction: column;
    gap: 3px;
    flex: 1;
    min-width: 0;
  }

  .meta-label {
    font-size: 9px;
    color: @sky-blue-600;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    font-weight: 700;
  }

  .meta-value {
    font-size: 12px;
    color: @gray-700;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .meta-divider {
    width: 1px;
    height: 30px;
    background: linear-gradient(180deg, transparent, @light-blue-300, transparent);
    flex-shrink: 0;
  }

  // 时间轴
  .card-timeline {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .timeline-dates {
    display: flex;
    align-items: center;
    gap: 0;
  }

  .date-node {
    display: flex;
    align-items: center;
    gap: 6px;

    &.start {
      flex: 1;
    }
    &.end {
      flex: 1;
      justify-content: flex-end;
    }
  }

  .node-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: @gray-300;
    flex-shrink: 0;
    border: 2px solid @white;
    box-shadow:
      0 0 0 2px @gray-300,
      inset 0 1px 2px rgba(255, 255, 255, 0.8);
  }

  .status-2 & .node-dot {
    background: @status-delayed;
    box-shadow:
      0 0 0 2px @status-delayed,
      inset 0 1px 2px rgba(255, 255, 255, 0.8);
  }
  .status-3 & .node-dot {
    background: @status-progress;
    box-shadow:
      0 0 0 2px @status-progress,
      inset 0 1px 2px rgba(255, 255, 255, 0.8);
  }
  .status-4 & .node-dot {
    background: @status-completed;
    box-shadow:
      0 0 0 2px @status-completed,
      inset 0 1px 2px rgba(255, 255, 255, 0.8);
  }
  .status-5 & .node-dot {
    background: @status-delayed-complete;
    box-shadow:
      0 0 0 2px @status-delayed-complete,
      inset 0 1px 2px rgba(255, 255, 255, 0.8);
  }

  .node-info {
    display: flex;
    flex-direction: column;
  }

  .start .node-info {
    align-items: flex-start;
  }
  .end .node-info {
    align-items: flex-end;
  }

  .node-label {
    font-size: 9px;
    color: @gray-400;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-weight: 700;
  }

  .node-value {
    font-size: 11px;
    color: @gray-600;
    font-weight: 600;
    font-family:
      'SF Pro Text',
      -apple-system,
      sans-serif;
  }

  .timeline-line {
    flex: 1;
    height: 2px;
    background: linear-gradient(90deg, @light-blue-200, @light-blue-300, @light-blue-200);
    margin: 0 8px;
    position: relative;
    top: -4px;
    border-radius: 1px;
  }

  // 进度条
  .timeline-progress {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .progress-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
    min-width: 0;
  }

  .progress-bar {
    flex: 1;
    height: 8px;
    background: linear-gradient(135deg, @gray-100 0%, @gray-200 100%);
    border-radius: 6px;
    overflow: visible;
    position: relative;
    border: 1px solid @gray-200;
  }

  .progress-fill {
    height: 100%;
    border-radius: 6px;
    background: linear-gradient(90deg, @status-progress, @sky-blue-500);
    transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    box-shadow: 0 0 8px rgba(14, 165, 233, 0.4);
  }

  .progress-glow {
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 14px;
    height: 14px;
    background: @sky-blue-500;
    border-radius: 50%;
    box-shadow: 0 0 12px 3px rgba(14, 165, 233, 0.5);
    transition: left 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    border: 2px solid @white;
  }

  &.status-4 .progress-fill {
    background: linear-gradient(90deg, @status-completed, #34d399);
    box-shadow: 0 0 8px rgba(16, 185, 129, 0.4);
  }

  &.status-4 .progress-glow {
    background: @status-completed;
    box-shadow: 0 0 12px 3px rgba(16, 185, 129, 0.5);
  }

  &.status-5 .progress-fill {
    background: linear-gradient(90deg, @status-delayed-complete, #fb923c);
    box-shadow: 0 0 8px rgba(249, 115, 22, 0.4);
  }

  &.status-5 .progress-glow {
    background: @status-delayed-complete;
    box-shadow: 0 0 12px 3px rgba(249, 115, 22, 0.5);
  }

  &.status-2 .progress-fill {
    background: linear-gradient(90deg, @status-delayed, #f87171);
    box-shadow: 0 0 8px rgba(239, 68, 68, 0.4);
  }

  &.status-2 .progress-glow {
    background: @status-delayed;
    box-shadow: 0 0 12px 3px rgba(239, 68, 68, 0.5);
  }

  .progress-info {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
  }

  .progress-icon {
    color: @sky-blue-500;
  }

  .progress-text {
    font-size: 14px;
    font-weight: 800;
    color: @sky-blue-600;
    min-width: 42px;
    text-align: right;
    font-family:
      'SF Pro Display',
      -apple-system,
      sans-serif;
    letter-spacing: -0.5px;
  }

  &.status-4 .progress-text,
  &.status-4 .progress-icon {
    color: @status-completed;
  }

  &.status-5 .progress-text,
  &.status-5 .progress-icon {
    color: @status-delayed-complete;
  }

  &.status-2 .progress-text,
  &.status-2 .progress-icon {
    color: @status-delayed;
  }
}

// 详情弹窗
.detail-popup {
  height: 100%;
  background: linear-gradient(180deg, @light-blue-100 0%, @white 30%);
  display: flex;
  flex-direction: column;

  :deep(.van-nav-bar) {
    flex-shrink: 0;
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(59, 130, 246, 0.08);
  }

  :deep(.van-nav-bar__title) {
    font-weight: 700;
    color: @gray-700;
    letter-spacing: -0.2px;
  }

  :deep(.van-nav-bar__left),
  :deep(.van-nav-bar__right) {
    i {
      color: @primary-blue;
    }
  }

  .detail-content {
    flex: 1;
    overflow-y: auto;
    padding: 16px 16px 32px;
  }
}

// 状态头卡
.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 20px;
  padding: 18px 18px 16px;
  margin-bottom: 14px;
  box-shadow: @shadow-lg;
  border: 1px solid rgba(59, 130, 246, 0.08);
  position: relative;
  overflow: hidden;

  // 顶部装饰光带
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, @gray-300, @light-blue-300, @gray-300);
  }

  &.header-1::before {
    background: linear-gradient(90deg, @status-pending, #7c3aed);
  }
  &.header-2::before {
    background: linear-gradient(90deg, @status-delayed, #dc2626);
  }
  &.header-3::before {
    background: linear-gradient(90deg, @status-progress, @sky-blue-600);
  }
  &.header-4::before {
    background: linear-gradient(90deg, @status-completed, #059669);
  }
  &.header-5::before {
    background: linear-gradient(90deg, @status-delayed-complete, #ea580c);
  }

  .header-left {
    flex: 1;
    min-width: 0;
    margin-right: 14px;
  }

  .header-status {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 5px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 700;
    margin-bottom: 10px;
    letter-spacing: 0.2px;

    &.badge-1 {
      background: linear-gradient(135deg, @gray-100, @gray-200);
      color: @gray-500;
      border: 1px solid @gray-200;
    }
    &.badge-2 {
      background: linear-gradient(135deg, #fee2e2, #fecaca);
      color: @status-delayed;
      border: 1px solid #fecaca;
    }
    &.badge-3 {
      background: linear-gradient(135deg, #e0f2fe, #bae6fd);
      color: @status-progress;
      border: 1px solid #bae6fd;
    }
    &.badge-4 {
      background: linear-gradient(135deg, #d1fae5, #a7f3d0);
      color: @status-completed;
      border: 1px solid #a7f3d0;
    }
    &.badge-5 {
      background: linear-gradient(135deg, #ffedd5, #fed7aa);
      color: @status-delayed-complete;
      border: 1px solid #fed7aa;
    }
  }

  .header-project {
    font-size: 17px;
    font-weight: 800;
    color: @gray-700;
    line-height: 1.4;
    letter-spacing: -0.3px;
  }

  .header-metrics {
    display: flex;
    gap: 10px;
    flex-shrink: 0;
  }

  .metric-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-width: 70px;
    padding: 10px 12px;
    background: linear-gradient(135deg, @light-blue-100 0%, @white 100%);
    border-radius: 14px;
    border: 1px solid @light-blue-200;
    box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.8);

    .metric-value {
      font-size: 24px;
      font-weight: 900;
      color: @gray-700;
      line-height: 1;
      font-family:
        'SF Pro Display',
        -apple-system,
        sans-serif;
      letter-spacing: -1px;
    }

    .metric-unit {
      font-size: 14px;
      font-weight: 700;
    }

    .metric-label {
      font-size: 10px;
      color: @gray-500;
      margin-top: 4px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 700;
    }

    &.primary {
      background: linear-gradient(135deg, @light-blue-200 0%, @light-blue-100 100%);
      border-color: @light-blue-300;

      .metric-value {
        background: linear-gradient(135deg, @primary-blue 0%, @sky-blue-600 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    }
  }
}

// 进度卡
.detail-progress-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: 18px;
  padding: 16px 18px;
  margin-bottom: 14px;
  box-shadow: @shadow-md;
  border: 1px solid rgba(59, 130, 246, 0.08);

  .progress-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }

  .progress-title {
    font-size: 13px;
    font-weight: 700;
    color: @gray-600;
    letter-spacing: 0.2px;
  }

  .progress-value {
    font-size: 20px;
    font-weight: 900;
    font-family:
      'SF Pro Display',
      -apple-system,
      sans-serif;
    letter-spacing: -0.5px;
  }

  .progress-track {
    height: 12px;
    background: linear-gradient(135deg, @gray-100 0%, @gray-200 100%);
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid @gray-200;
  }

  .progress-fill {
    height: 100%;
    border-radius: 8px;
    transition: width 0.5s ease;

    &.fill-1 {
      background: linear-gradient(90deg, @status-pending, #7c3aed);
    }
    &.fill-2 {
      background: linear-gradient(90deg, @status-delayed, #dc2626);
    }
    &.fill-3 {
      background: linear-gradient(90deg, @status-progress, @sky-blue-600);
    }
    &.fill-4 {
      background: linear-gradient(90deg, @status-completed, #059669);
    }
    &.fill-5 {
      background: linear-gradient(90deg, @status-delayed-complete, #ea580c);
    }
  }
}

// 详情通用区块
.detail-section {
  margin-bottom: 14px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 800;
  color: @gray-600;
  margin-bottom: 10px;
  padding: 0 4px;
  letter-spacing: 0.3px;

  i {
    color: @primary-blue;
  }

  &.danger i {
    color: @status-delayed;
  }
}

// 时间轴卡片
.timeline-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: 18px;
  padding: 16px 18px;
  box-shadow: @shadow-md;
  border: 1px solid rgba(59, 130, 246, 0.08);

  .timeline-row {
    display: flex;
    align-items: center;

    & + .timeline-row {
      margin-top: 14px;
      padding-top: 14px;
      border-top: 1px dashed @light-blue-200;
    }
  }

  .time-col {
    flex: 1;
  }

  .time-arrow {
    padding: 0 10px;
  }

  .time-label {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 10px;
    color: @gray-500;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-weight: 700;
    margin-bottom: 5px;
  }

  .time-value {
    font-size: 13px;
    font-weight: 700;
    color: @gray-700;
    font-family:
      'SF Pro Text',
      -apple-system,
      sans-serif;
  }

  .planned .time-label i {
    color: @primary-blue;
  }

  .planned .time-value {
    color: @gray-700;
  }

  .actual .time-label i {
    color: @status-progress;
  }

  .actual .time-value {
    color: @sky-blue-600;
  }
}

// 信息网格
.info-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: 18px;
  padding: 16px 18px;
  box-shadow: @shadow-md;
  border: 1px solid rgba(59, 130, 246, 0.08);

  .info-item {
    width: calc(50% - 5px);

    &.full {
      width: 100%;
    }

    .info-label {
      font-size: 10px;
      color: @gray-500;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      font-weight: 700;
      margin-bottom: 5px;
    }

    .info-value {
      font-size: 14px;
      color: @gray-700;
      font-weight: 600;
      line-height: 1.4;
    }
  }
}

// 问题卡片
.problem-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: 18px;
  padding: 16px 18px;
  box-shadow: @shadow-md;
  border-left: 4px solid @status-delayed;

  .problem-text {
    font-size: 14px;
    color: @gray-700;
    line-height: 1.6;
    font-weight: 500;
  }
}

// 附件网格
.attachment-grid {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;

  .attachment-img {
    border-radius: 14px;
    overflow: hidden;
    box-shadow: @shadow-md;
    border: 2px solid @white;
  }
}
</style>
