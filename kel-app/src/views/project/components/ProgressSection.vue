<script setup>
import { showToast } from 'vant';
import { ref, onMounted, computed, nextTick } from 'vue';
import { getScheduleProgress, listSchedule } from '@/api/schedule';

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

// 状态颜色映射
const statusColorMap = {
  1: '#6ec6ff', // 未开始
  2: '#f59b8f', // 延期未开始
  3: '#7ddc9c', // 进行中
  4: '#f2c66d', // 正常完成
  5: '#9f8cff', // 延期完成
};

const legendData = [
  { status: 1, label: '未开始', color: statusColorMap[1] },
  { status: 2, label: '延期未开始', color: statusColorMap[2] },
  { status: 3, label: '进行中', color: statusColorMap[3] },
  { status: 4, label: '正常完成', color: statusColorMap[4] },
  { status: 5, label: '延期完成', color: statusColorMap[5] },
];

// 点击标段查看详情
const handleSectionClick = async section => {
  if (section.name !== '一标段') return;
  await fetchGanttData();
};

// 获取甘特图数据
const fetchGanttData = async () => {
  ganttData.value = []; // 先清空
  try {
    const res = await listSchedule({ pageSize: 9999, pageNum: 1, section: '一标段' });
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
          class="sub-row"
          :class="{ clickable: section.name === '一标段' }"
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
      position="bottom"
      :style="{ height: '85vh', width: '100%' }"
      round
      @opened="onPopupOpened"
      @closed="onPopupClosed"
    >
      <div class="popup-content">
        <div class="popup-header">
          <span class="popup-title">一标段进度</span>
          <span class="popup-close" @click="closePopup">×</span>
        </div>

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

        <!-- 图例 -->
        <div class="gantt-footer">
          <div class="legend-list">
            <div v-for="item in legendData" :key="item.status" class="legend-item">
              <span class="legend-color" :style="{ background: item.color }"></span>
              <span class="legend-text">{{ item.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<style scoped>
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
.gantt-popup {
  max-height: 85vh;
}

.popup-content {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
}

.popup-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid #eee;
  flex-shrink: 0;
}

.popup-title {
  font-size: 16px;
  font-weight: bold;
  color: #333;
}

.popup-close {
  font-size: 24px;
  color: #999;
  cursor: pointer;
  line-height: 1;
}

/* 视图切换按钮 */
.view-toggle {
  display: flex;
  padding: 12px 16px;
  gap: 8px;
  border-bottom: 1px solid #f0f0f0;
  flex-shrink: 0;
}

.toggle-btn {
  flex: 1;
  padding: 10px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #fff;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  transition: all 0.2s;
}

.toggle-btn.active {
  background: #216fb8;
  border-color: #216fb8;
  color: #fff;
}

/* 甘特图样式 */
.gantt-body {
  flex: 1;
  display: flex;
  min-height: 0;
  overflow: hidden;
}

.left-table {
  width: 140px;
  flex-shrink: 0;
  border-right: 1px solid #e0e0e0;
  display: flex;
  flex-direction: column;
  background: #fafafa;
  min-height: 0;
}

.left-header {
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid #e0e0e0;
  background: #f5f7fa;
  flex-shrink: 0;
}

.header-label {
  font-size: 13px;
  font-weight: 600;
  color: #333;
}

.left-body {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 0;
  min-height: 0;
}

.left-body.tree-view {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 0;
  min-height: 0;
}

.tree-view .tree-item {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  font-size: 13px;
  cursor: pointer;
  border-bottom: 1px solid #f5f5f5;
  transition: background 0.2s;
}

.tree-view .tree-item:active {
  background: #f5f5f5;
}

.tree-view .tree-item.level1 {
  font-weight: 600;
  color: #333;
  font-size: 14px;
  background: #f0f5ff;
}

.tree-view .tree-item.level2 {
  color: #555;
  padding-left: 28px;
  font-size: 13px;
}

.tree-view .tree-item.level3 {
  color: #666;
  padding-left: 48px;
  font-size: 12px;
}

.tree-view .expand-icon {
  width: 14px;
  color: #666;
  margin-right: 6px;
  font-size: 11px;
  flex-shrink: 0;
}

.tree-view .level-name,
.tree-view .item-name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.left-row.level1-row {
  background: #f0f5ff;
}

.left-row.level2-row {
  background: #fafafa;
}

.left-row.level1-row .col-project,
.left-row.level2-row .col-part {
  font-weight: 600;
  color: #333;
}

.left-row .col {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  padding: 6px 8px;
  box-sizing: border-box;
  text-align: center;
  line-height: 1.4;
  border-right: 1px solid #f0f0f0;
}

.left-row .col:last-child {
  border-right: none;
}

.col-project {
  width: 80px;
  flex-shrink: 0;
  background: #f5f7fa;
}

.col-part {
  flex: 1;
  min-width: 0;
}

.col-subpart {
  flex: 1;
  justify-content: flex-start !important;
  text-align: left !important;
  padding-left: 10px !important;
  color: #666;
}

.right-chart-wrap {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.timeline-header {
  height: 80px;
  overflow: hidden;
  border-bottom: 1px solid #e0e0e0;
  flex-shrink: 0;
  background: #f5f7fa;
}

.halfyear-row,
.month-row {
  display: flex;
  height: 40px;
  box-sizing: border-box;
}

.halfyear-cell,
.month-cell {
  flex-shrink: 0;
  border-right: 1px solid #e0e0e0;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #333;
  font-size: 13px;
  box-sizing: border-box;
}

.month-cell {
  font-size: 12px;
}

.chart-scroll {
  flex: 1;
  overflow: auto;
  background: #fff;
  position: relative;
}

.chart-inner {
  position: relative;
  box-sizing: border-box;
}

.today-line {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #34dafd;
  z-index: 10;
  pointer-events: none;
}

.month-line {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: #e0e0e0;
  z-index: 5;
  pointer-events: none;
}

.gantt-row {
  position: absolute;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
}

.gantt-bar-bg {
  position: absolute;
  height: 24px;
  border-radius: 4px;
  background: #e8e8e8;
  overflow: hidden;
}

.gantt-bar-progress {
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s;
}

.gantt-bar {
  position: absolute;
  height: 24px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 8px;
  box-sizing: border-box;
  overflow: hidden;
}

.bar-progress {
  font-size: 11px;
  color: #fff;
  font-weight: 500;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.chart-inner {
  position: relative;
  box-sizing: border-box;
  min-height: 400px;
}

/* 列表视图（树形结构） */
.list-view {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.tree-body {
  flex: 1;
  overflow-y: auto;
  padding: 8px 0;
}

.tree-item {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s;
}

.tree-item:active {
  background: #f5f5f5;
}

.tree-item.level1 {
  font-weight: 600;
  color: #333;
  font-size: 15px;
  background: #f5f7fa;
  border-bottom: 1px solid #e8e8e8;
}

.tree-item.level1 .expand-icon {
  color: #216fb8;
  margin-right: 8px;
  font-size: 12px;
}

.tree-item.level2 {
  color: #555;
  padding-left: 32px;
  font-size: 14px;
}

.tree-item.level2 .expand-icon {
  color: #666;
  margin-right: 8px;
  font-size: 11px;
}

.tree-item.level2no3 {
  padding-left: 56px;
  color: #555;
  font-size: 14px;
  border-bottom: 1px solid #f5f5f5;
}

.tree-item.level3 {
  padding-left: 56px;
  color: #888;
  font-size: 13px;
  border-bottom: 1px solid #f5f5f5;
}

.tree-item.level3:hover {
  background: #fafafa;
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
}

.item-progress {
  width: 45px;
  color: #216fb8;
  font-size: 12px;
  text-align: right;
  margin-right: 8px;
}

.item-status {
  width: 60px;
  font-size: 12px;
  text-align: right;
}

/* 图例 */
.gantt-footer {
  padding: 12px 16px;
  border-top: 1px solid #eee;
  flex-shrink: 0;
  background: #fafafa;
}

.legend-list {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
}

.legend-color {
  width: 14px;
  height: 14px;
  border-radius: 2px;
}

.legend-text {
  color: #666;
}
</style>
