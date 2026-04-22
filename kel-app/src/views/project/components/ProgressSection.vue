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
const currentSection = ref('');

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
        <div class="popup-header">
          <span class="popup-title">{{ currentSection }}进度</span>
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
/* .gantt-popup {
  max-height: 85vh;
} */

.popup-content {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f8f9fa;
}

.popup-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background: linear-gradient(135deg, #1a5fb4 0%, #216fb8 100%);
  flex-shrink: 0;
}

.popup-title {
  font-size: 17px;
  font-weight: 600;
  color: #fff;
  letter-spacing: 0.5px;
}

.popup-close {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  transition: background 0.2s;
}

.popup-close:active {
  background: rgba(255, 255, 255, 0.3);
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
  padding: 3px 8px;
  background: #e8f0f8;
  border-radius: 10px;
  color: #216fb8;
  font-size: 12px;
  font-weight: 500;
  text-align: center;
  margin-right: 8px;
}

.item-status {
  min-width: 52px;
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 500;
  text-align: center;
}

/* 图例 */
.gantt-footer {
  padding: 14px 16px;
  background: #fff;
  border-top: 1px solid #eee;
  flex-shrink: 0;
  margin: 0 12px 12px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.legend-list {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  color: #5a6778;
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 3px;
}
</style>
