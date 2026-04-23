<script setup>
import { showToast } from 'vant';
import { ref, onMounted, computed, nextTick } from 'vue';
import { getScheduleProgress, listSchedule, getScheduleDetail } from '@/api/schedule';
import { getFileInfo } from '@/api/system';

const progressTitleIcon = new URL('@/assets/image/home/smart-title-icon.png', import.meta.url).href;

// 标段进度数据
const mainProgress = ref(0);
const subSections = ref([
  { name: '一标段', progress: 0, color: 'linear-gradient(90deg, #2C5DFF 0%, #3BE5FF 102%)' },
  { name: '二标段', progress: 0, color: 'linear-gradient(270deg, #FF3731 0%, #FF6D3D 100%)' },
  { name: '三标段', progress: 0, color: 'linear-gradient(90deg, #FFF531 0%, #FFA83D 99%)' },
]);

// 弹窗相关
const showGanttPopup = ref(false);
const ganttData = ref([]);
const currentSection = ref('');

// 详情弹窗
const showDetail = ref(false);
const detailData = ref(null);
const attachmentUrls = ref([]);

// 状态颜色映射
const statusColorMap = {
  1: '#94a3b8', // 未开始
  2: '#ef4444', // 延期未开始
  3: '#0ea5e9', // 进行中
  4: '#10b981', // 正常完成
  5: '#f97316', // 延期完成
};

const statusLabel = { 1: '未开始', 2: '延期未开始', 3: '进行中', 4: '正常完成', 5: '延期完成' };
const statusIcon = {
  1: 'clock-o',
  2: 'warning-o',
  3: 'play-circle-o',
  4: 'checked',
  5: 'underway-o',
};

// 点击标段查看详情
const handleSectionClick = async section => {
  await fetchGanttData(section.name);
};

// 获取甘特图数据
const fetchGanttData = async sectionName => {
  ganttData.value = []; // 先清空
  currentSection.value = sectionName;
  try {
    const res = await listSchedule({ pageSize: 9999, pageNum: 1, section: sectionName });
    let rows = [];

    // 解析接口返回数据
    if (res.data) {
      if (res.data.code === 200 && res.data.rows) {
        rows = res.data.rows;
      } else if (Array.isArray(res.data.rows)) {
        rows = res.data.rows;
      } else if (Array.isArray(res.data.data)) {
        rows = res.data.data;
      } else if (Array.isArray(res.data)) {
        rows = res.data;
      }
    }

    if (!rows || rows.length === 0) {
      showToast('暂无数据');
      showGanttPopup.value = false;
      return;
    }

    ganttData.value = rows;
    // 默认展开第一个一级和二级
    expandedKeys.value.clear();
    await nextTick(); // 等待数据更新后计算 treeData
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
    showGanttPopup.value = true;
  } catch (error) {
    console.error('获取甘特图数据失败:', error);
    showToast('获取数据失败');
    showGanttPopup.value = false;
  }
};

// 获取进度数据
const fetchProgress = async () => {
  try {
    const res = await getScheduleProgress();
    const data = res.data.data || res.data;
    mainProgress.value = data.overallProgress;
    subSections.value[0].progress = data.section1Progress;
    subSections.value[1].progress = data.section2Progress;
    subSections.value[2].progress = data.section3Progress;
  } catch (error) {
    console.error('获取进度数据失败:', error);
  }
};

// 列表视图数据（树形结构）
const expandedKeys = ref(new Set());

const treeData = computed(() => {
  const map = new Map();
  ganttData.value.forEach(item => {
    const l1 = item.level1Process || '未知';
    const l2 = item.level2Process || '未知';
    const l3 = item.level3Process ? item.level3Process.trim() : '';
    if (!map.has(l1)) {
      map.set(l1, new Map());
    }
    // 有三级工序：正常二级结构；没有三级工序：二级直接是叶子节点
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

const toggleExpand = key => {
  if (expandedKeys.value.has(key)) {
    expandedKeys.value.delete(key);
  } else {
    expandedKeys.value.add(key);
  }
};

const isExpanded = key => expandedKeys.value.has(key);

const closePopup = () => {
  showGanttPopup.value = false;
};

const onPopupOpened = () => {};

const onPopupClosed = () => {};

const getStatusLabel = status => {
  const map = { 1: '未开始', 2: '延期未开始', 3: '进行中', 4: '已完成', 5: '延期完成' };
  return map[status] || '未知';
};

const getStatusColor = status => {
  return statusColorMap[status] || '#6ec6ff';
};

onMounted(() => {
  fetchProgress();
});

// 格式化工序显示
function formatProcess(data) {
  const parts = [];
  if (data.level1Process) parts.push(data.level1Process);
  if (data.level2Process) parts.push(data.level2Process);
  if (data.level3Process) parts.push(data.level3Process);
  return parts.length > 0 ? parts.join(' / ') : '-';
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

<template>
  <div class="progress-section">
    <div class="card-inner">
      <!-- Header row -->
      <div class="section-header">
        <img :src="progressTitleIcon" alt="" class="section-icon" />
        <span class="section-title">施工进度</span>
      </div>
      <div class="divider"></div>

      <!-- Main progress bar with label -->
      <div class="main-progress-area">
        <span class="pct-label">{{ mainProgress }}%</span>
        <div class="main-bar-row">
          <div class="bar-label-pill">
            <span class="pill-text">施工进度</span>
          </div>
          <div class="main-bar-track">
            <van-progress
              class="w-full"
              :percentage="mainProgress"
              :stroke-width="12"
              :show-pivot="false"
              color="linear-gradient(90deg, #2c99ff, #6cff3b)"
              track-color="#e8eaec"
            />
          </div>
        </div>
      </div>

      <!-- Sub progress rows -->
      <div class="sub-rows">
        <div
          v-for="(section, index) in subSections"
          :key="index"
          class="sub-row clickable"
          @click="handleSectionClick(section)"
        >
          <span class="sub-label">{{ section.name }}</span>
          <div class="sub-track">
            <van-progress
              class="w-full"
              :percentage="section.progress"
              :stroke-width="12"
              :show-pivot="false"
              :color="section.color"
              track-color="#e8eaec"
            />
          </div>
          <span class="sub-pct">{{ section.progress }}%</span>
        </div>
      </div>
    </div>

    <!-- 甘特图弹窗 -->
    <van-popup
      v-model:show="showGanttPopup"
      class="gantt-popup"
      position="right"
      :style="{ height: '100%', width: '100%' }"
      @opened="onPopupOpened"
      @closed="onPopupClosed"
    >
      <div class="popup-content">
        <van-nav-bar :title="currentSection + '进度'" left-arrow @click-left="closePopup" />

        <!-- 列表视图（树形折叠结构） -->
        <div class="list-view">
          <div class="tree-body">
            <template v-for="[level1, l2Map] in treeData" :key="level1">
              <!-- 一级工序 -->
              <div class="tree-item level1" @click="toggleExpand(level1)">
                <span class="expand-icon">{{ isExpanded(level1) ? '▼' : '▶' }}</span>
                <span class="level-name">{{ level1 }}</span>
              </div>

              <!-- 二级工序（在一级展开时显示） -->
              <template v-if="isExpanded(level1)">
                <template v-for="[level2, level2Data] in l2Map" :key="level2">
                  <!-- 没有三级工序的二级直接显示详情（不显示展开图标） -->
                  <template v-if="!level2Data.hasLevel3">
                    <div
                      v-for="item in level2Data.children"
                      :key="item.id"
                      class="tree-item level2no3"
                      @click="handleViewDetail(item)"
                    >
                      <span class="item-name">{{ item.displayName }}</span>
                      <span class="item-progress">{{ item.completionRate || 0 }}%</span>
                      <span class="item-status" :style="{ color: getStatusColor(item.status) }">
                        {{ getStatusLabel(item.status) }}
                      </span>
                    </div>
                  </template>
                  <!-- 有三级工序的二级显示展开图标 -->
                  <template v-else>
                    <div class="tree-item level2" @click="toggleExpand(level1 + '|' + level2)">
                      <span class="expand-icon">{{
                        isExpanded(level1 + '|' + level2) ? '▼' : '▶'
                      }}</span>
                      <span class="level-name">{{ level2 }}</span>
                    </div>

                    <!-- 三级工序（在二级展开时显示） -->
                    <template v-if="isExpanded(level1 + '|' + level2)">
                      <div
                        v-for="item in level2Data.children"
                        :key="item.id"
                        class="tree-item level3"
                        @click="handleViewDetail(item)"
                      >
                        <span class="item-name">{{ item.level3Process }}</span>
                        <span class="item-progress">{{ item.completionRate || 0 }}%</span>
                        <span class="item-status" :style="{ color: getStatusColor(item.status) }">
                          {{ getStatusLabel(item.status) }}
                        </span>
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

<style scoped lang="less">
.progress-section {
  position: relative;
  margin: 0 12px;
  border-radius: 16px;
  overflow: hidden;
}
.card-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 16px;
}
.card-inner {
  position: relative;
  z-index: 1;
  padding: 18px 12px 14px 12px;
  border-radius: 16px;
  background: #ffffff;
}
.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}
.section-icon {
  width: 15px;
  height: 12px;
  object-fit: contain;
}
.section-title {
  font-family: 'PingFang SC', sans-serif;
  font-size: 16px;
  color: #666666;
}
.divider {
  height: 2px;
  background: #d9e1e4;
  margin: 0 0 6px 0;
}
.main-progress-area {
  padding: 0 0 8px;
}
.pct-label {
  font-family: 'Inter', sans-serif;
  font-size: 12px;
  color: #448ccd;
  display: block;
  margin-bottom: 2px;
  padding-left: 74px;
}
.main-bar-row {
  display: flex;
  align-items: center;
  gap: 4px;
}
.bar-label-pill {
  background: #216fb8;
  border-radius: 4px;
  padding: 4px 8px;
  flex-shrink: 0;
}
.pill-text {
  font-family: 'PingFang SC', sans-serif;
  font-size: 13px;
  color: #fff;
  white-space: nowrap;
}
.main-bar-track {
  flex: 1;
  height: 12px;
  background: #e8eaec;
  border-radius: 6px;
  overflow: hidden;
}
.main-bar-fill {
  width: 17%;
  height: 100%;
  background: linear-gradient(90deg, #2c99ff, #6cff3b);
  border-radius: 6px;
}

/* Sub rows */
.sub-rows {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.sub-row {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #f4f4f4;
  border-radius: 4px;
  padding: 13px 16px 13px 28px;
  box-sizing: border-box;
}
.sub-row.clickable {
  cursor: pointer;
}
.sub-row.clickable:active {
  background: #e8e8e8;
}
.sub-label {
  font-family: 'PingFang SC', sans-serif;
  font-size: 13px;
  color: #8f9193;
  flex-shrink: 0;
  width: 43px;
}
.sub-track {
  flex: 1;
  height: 12px;
  overflow: hidden;
  display: flex;
  align-items: center;
}
.bar-progress-img {
  width: 100%;
  height: 12px;
  object-fit: contain;
}
.sub-bar-img {
  display: none;
}
.sub-pct {
  font-family: 'Inter', sans-serif;
  font-size: 12px;
  font-weight: 300;
  color: #888a8c;
  flex-shrink: 0;
  width: 30px;
  text-align: right;
}

/* 弹窗样式 */
/* .gantt-popup {
  max-height: 85vh;
} */

.popup-content {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f8f9fa;

  :deep(.van-nav-bar) {
    flex-shrink: 0;
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(59, 130, 246, 0.08);
  }

  :deep(.van-nav-bar__title) {
    font-weight: 700;
    color: #334155;
    letter-spacing: -0.2px;
  }

  :deep(.van-nav-bar__left),
  :deep(.van-nav-bar__right) {
    i {
      color: #3b82f6;
    }
  }
}

/* 列表视图（树形结构） */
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
}

.tree-item.level3 {
  padding-left: 64px;
  color: #5a6778;
  font-size: 13px;
  border-bottom: 1px solid #f5f5f5;
  padding-top: 11px;
  padding-bottom: 11px;
  background: #fff;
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
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #2d3748;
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
  margin-right: 8px;
}

.item-status {
  min-width: 52px;
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 700;
  text-align: center;
}

// 详情弹窗
.detail-popup {
  height: 100%;
  background: linear-gradient(180deg, #eff6ff 0%, #ffffff 30%);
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
    color: #334155;
    letter-spacing: -0.2px;
  }

  :deep(.van-nav-bar__left),
  :deep(.van-nav-bar__right) {
    i {
      color: #3b82f6;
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
  box-shadow:
    0 10px 15px -3px rgba(59, 130, 246, 0.1),
    0 4px 6px -2px rgba(59, 130, 246, 0.05);
  border: 1px solid rgba(59, 130, 246, 0.08);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #cbd5e1, #93c5fd, #cbd5e1);
  }

  &.header-1::before {
    background: linear-gradient(90deg, #94a3b8, #7c3aed);
  }
  &.header-2::before {
    background: linear-gradient(90deg, #ef4444, #dc2626);
  }
  &.header-3::before {
    background: linear-gradient(90deg, #0ea5e9, #0ea5e9);
  }
  &.header-4::before {
    background: linear-gradient(90deg, #10b981, #059669);
  }
  &.header-5::before {
    background: linear-gradient(90deg, #f97316, #ea580c);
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
      background: linear-gradient(135deg, #f1f5f9, #e2e8f0);
      color: #94a3b8;
      border: 1px solid #e2e8f0;
    }
    &.badge-2 {
      background: linear-gradient(135deg, #fee2e2, #fecaca);
      color: #ef4444;
      border: 1px solid #fecaca;
    }
    &.badge-3 {
      background: linear-gradient(135deg, #e0f2fe, #bae6fd);
      color: #0ea5e9;
      border: 1px solid #bae6fd;
    }
    &.badge-4 {
      background: linear-gradient(135deg, #d1fae5, #a7f3d0);
      color: #10b981;
      border: 1px solid #a7f3d0;
    }
    &.badge-5 {
      background: linear-gradient(135deg, #ffedd5, #fed7aa);
      color: #f97316;
      border: 1px solid #fed7aa;
    }
  }

  .header-project {
    font-size: 17px;
    font-weight: 800;
    color: #334155;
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
    background: linear-gradient(135deg, #eff6ff 0%, #ffffff 100%);
    border-radius: 14px;
    border: 1px solid #dbeafe;
    box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.8);

    .metric-value {
      font-size: 24px;
      font-weight: 900;
      color: #334155;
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
      color: #64748b;
      margin-top: 4px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 700;
    }

    &.primary {
      background: linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%);
      border-color: #93c5fd;

      .metric-value {
        background: linear-gradient(135deg, #3b82f6 0%, #0ea5e9 100%);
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
  box-shadow:
    0 4px 6px -1px rgba(59, 130, 246, 0.08),
    0 2px 4px -1px rgba(59, 130, 246, 0.04);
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
    color: #475569;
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
    background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid #e2e8f0;
  }

  .progress-fill {
    height: 100%;
    border-radius: 8px;
    transition: width 0.5s ease;

    &.fill-1 {
      background: linear-gradient(90deg, #94a3b8, #7c3aed);
    }
    &.fill-2 {
      background: linear-gradient(90deg, #ef4444, #dc2626);
    }
    &.fill-3 {
      background: linear-gradient(90deg, #0ea5e9, #0ea5e9);
    }
    &.fill-4 {
      background: linear-gradient(90deg, #10b981, #059669);
    }
    &.fill-5 {
      background: linear-gradient(90deg, #f97316, #ea580c);
    }
  }
}

// 详情通用区块
.detail-section {
  margin-bottom: 14px;

  .section-title {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 800;
    color: #475569;
    margin-bottom: 10px;
    padding: 0 4px;
    letter-spacing: 0.3px;

    i {
      color: #3b82f6;
    }

    &.danger i {
      color: #ef4444;
    }
  }
}

// 时间轴卡片
.timeline-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: 18px;
  padding: 16px 18px;
  box-shadow:
    0 4px 6px -1px rgba(59, 130, 246, 0.08),
    0 2px 4px -1px rgba(59, 130, 246, 0.04);
  border: 1px solid rgba(59, 130, 246, 0.08);

  .timeline-row {
    display: flex;
    align-items: center;

    & + .timeline-row {
      margin-top: 14px;
      padding-top: 14px;
      border-top: 1px dashed #dbeafe;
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
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-weight: 700;
    margin-bottom: 5px;
  }

  .time-value {
    font-size: 13px;
    font-weight: 700;
    color: #334155;
    font-family:
      'SF Pro Text',
      -apple-system,
      sans-serif;
  }

  .planned .time-label i {
    color: #3b82f6;
  }

  .planned .time-value {
    color: #334155;
  }

  .actual .time-label i {
    color: #0ea5e9;
  }

  .actual .time-value {
    color: #0ea5e9;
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
  box-shadow:
    0 4px 6px -1px rgba(59, 130, 246, 0.08),
    0 2px 4px -1px rgba(59, 130, 246, 0.04);
  border: 1px solid rgba(59, 130, 246, 0.08);

  .info-item {
    width: calc(50% - 5px);

    &.full {
      width: 100%;
    }

    .info-label {
      font-size: 10px;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      font-weight: 700;
      margin-bottom: 5px;
    }

    .info-value {
      font-size: 14px;
      color: #334155;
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
  box-shadow:
    0 4px 6px -1px rgba(59, 130, 246, 0.08),
    0 2px 4px -1px rgba(59, 130, 246, 0.04);
  border-left: 4px solid #ef4444;

  .problem-text {
    font-size: 14px;
    color: #334155;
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
    box-shadow:
      0 4px 6px -1px rgba(59, 130, 246, 0.08),
      0 2px 4px -1px rgba(59, 130, 246, 0.04);
    border: 2px solid #ffffff;
  }
}
</style>
