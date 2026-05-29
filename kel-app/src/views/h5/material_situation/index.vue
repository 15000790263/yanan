<template>
  <div class="material-situation">
    <!-- 顶部Logo -->
    <div class="header-logo">
      <img src="@/views/h5/assets/head.png" alt="延长石油logo" class="logo-img" />
    </div>

    <!-- 页面标题 -->
    <div class="page-title">
      <h2 class="subtitle">美好的一天 从安全开始</h2>
      <h1 class="title">郝家坪联合站迁建工程</h1>
      <p class="desc">智慧工地物资管理</p>
    </div>

    <!-- 项目信息卡片 -->
    <div class="project-card">
      <h2 class="project-title">杏子川采油厂郝家坪联合站迁建工程</h2>
      <div class="project-info">
        <div class="info-item">
          <van-icon name="location-o" class="info-icon" />
          <span>位于安塞区建华镇寺沟行政村，占地面积92亩</span>
        </div>
        <div class="info-item">
          <van-icon name="calendar-o" class="info-icon" />
          <span>2026年3月20日开工 · 计划2026年9月30日完工</span>
        </div>
        <div class="info-item">
          <van-icon name="coupon-o" class="info-icon" />
          <span>总投资：2.25亿元</span>
        </div>
      </div>
      <div class="project-stats">
        <div class="stat-item">
          <div class="stat-value">3</div>
          <div class="stat-label">标段</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">38.6</div>
          <div class="stat-label">管线总长(km)</div>
        </div>
        <div class="stat-item">
          <div class="stat-value">65万</div>
          <div class="stat-label">年处理(吨)</div>
        </div>
      </div>
    </div>

    <!-- 标段切换 -->
    <div class="section-tabs">
      <div
        v-for="tab in sectionTabs"
        :key="tab.id"
        :class="['tab-item', { active: activeSection === tab.id }]"
        @click="activeSection = tab.id"
      >
        {{ tab.name }}
      </div>
    </div>

    <!-- 物资进场统计 -->
    <div class="section">
      <h3 class="section-title">物资进场统计</h3>
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">甲供物资</span>
            <van-icon name="logistics" class="stat-icon" />
          </div>
          <div class="stat-card-body">
            <span class="stat-number">{{ currentData.jia.percentage }}%</span>
            <span class="stat-unit">完成率</span>
          </div>
          <van-progress
            :percentage="currentData.jia.percentage"
            :show-pivot="false"
            color="#FF9F1C"
            track-color="#f3f4f6"
            :stroke-width="8"
          />
          <div class="stat-card-footer">
            <span>计划: {{ currentData.jia.plan.toLocaleString() }} 吨</span>
            <span>已进场: {{ Number(currentData.jia.arrived).toFixed(2) }} 吨</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-card-header">
            <span class="stat-card-label">乙供物资</span>
            <van-icon name="todo-list-o" class="stat-icon" />
          </div>
          <div class="stat-card-body">
            <span class="stat-number">{{ currentData.yi.percentage }}%</span>
            <span class="stat-unit">完成率</span>
          </div>
          <van-progress
            :percentage="currentData.yi.percentage"
            :show-pivot="false"
            color="#165DFF"
            track-color="#f3f4f6"
            :stroke-width="8"
          />
          <div class="stat-card-footer">
            <span>计划: {{ currentData.yi.plan.toLocaleString() }} 吨</span>
            <span>已进场: {{ Number(currentData.yi.arrived).toFixed(2) }} 吨</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 月度进场趋势 -->
    <div class="section">
      <h3 class="section-title">月度进场趋势</h3>
      <div class="chart-card">
        <div ref="trendChartRef" class="chart-container"></div>
      </div>
    </div>

    <!-- 物资报验统计 -->
    <div class="section">
      <h3 class="section-title">物资报验统计</h3>
      <div class="chart-card">
        <div class="inspection-summary">
          <div class="summary-item">
            <div class="summary-value primary">{{ currentData.inspection.total }}</div>
            <div class="summary-label">进场批次</div>
          </div>
          <div class="summary-item border-x">
            <div class="summary-value success">{{ currentData.inspection.pass }}</div>
            <div class="summary-label">报验批次</div>
          </div>
          <div class="summary-item">
            <div class="summary-value accent">{{ currentData.inspection.rate }}</div>
            <div class="summary-label">报验率</div>
          </div>
        </div>
        <div ref="inspectionChartRef" class="chart-container"></div>
      </div>
    </div>

    <!-- 物资影响进度分析 -->
    <!-- <div class="section">
      <h3 class="section-title">物资影响进度分析</h3>
      <div class="impact-card">
        <div class="impact-header">
          <span class="impact-label">当前进度影响</span>
          <span class="impact-value">{{ currentData.impact.level }}</span>
        </div>
        <div class="impact-bar-wrapper">
          <div class="impact-bar-text">
            <span>无影响</span>
            <span>轻度影响</span>
            <span>重度影响</span>
          </div>
          <div class="impact-bar">
            <div
              class="bar-segment green"
              :style="{
                width:
                  currentData.impact.level === '无影响'
                    ? '100%'
                    : currentData.impact.level === '轻度影响'
                      ? '65%'
                      : '30%',
              }"
            ></div>
            <div
              class="bar-segment orange"
              :style="{
                width:
                  currentData.impact.level === '无影响'
                    ? '0%'
                    : currentData.impact.level === '轻度影响'
                      ? '25%'
                      : '40%',
              }"
            ></div>
            <div
              class="bar-segment red"
              :style="{
                width:
                  currentData.impact.level === '无影响'
                    ? '0%'
                    : currentData.impact.level === '轻度影响'
                      ? '10%'
                      : '30%',
              }"
            ></div>
          </div>
        </div>
        <div v-if="currentData.impact.items.length > 0" class="impact-list">
          <div v-for="(item, index) in currentData.impact.items" :key="index" class="impact-item">
            <div class="impact-item-left">
              <van-icon
                :name="item.type === 'danger' ? 'warning' : 'warning'"
                :class="item.type === 'danger' ? 'icon-danger' : 'icon-warning'"
              />
              <span class="impact-name">{{ item.name }}</span>
            </div>
            <span class="impact-delay">{{ item.delay }}</span>
          </div>
        </div>
        <div v-else class="impact-list">
          <div class="impact-item">
            <div class="impact-item-left">
              <van-icon name="passed" class="icon-success" />
              <span class="impact-name">暂无延误物资</span>
            </div>
          </div>
        </div>
      </div>
    </div> -->

    <!-- 物资清单明细 -->
    <div class="section">
      <div class="section-header">
        <h3 class="section-title">物资清单明细</h3>
        <div class="expand-btn" @click="toggleExpandAll">
          <span>{{ isAllExpanded ? '全部收起' : '全部展开' }}</span>
          <van-icon :name="isAllExpanded ? 'arrow-up' : 'arrow-down'" />
        </div>
      </div>

      <!-- 甲供物资 -->
      <div class="material-card">
        <div class="material-header" @click="toggleJiaExpand">
          <div class="material-header-left">
            <van-icon name="cluster-o" class="material-icon" />
            <span class="material-name">甲供物资</span>
            <span class="material-count">(2 大类, 18 子类)</span>
          </div>
          <van-icon :name="jiaExpanded ? 'arrow-up' : 'arrow-down'" class="material-arrow" />
        </div>
        <div v-show="jiaExpanded" class="material-content">
          <div class="table-wrapper">
            <table class="material-table">
              <thead>
                <tr>
                  <th>物资名称</th>
                  <th class="text-right">规格</th>
                  <th class="text-right">计划量</th>
                  <th class="text-right">已进场</th>
                  <th class="text-right">状态</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>输油管道</td>
                  <td class="text-right">DN300</td>
                  <td class="text-right">12.8km</td>
                  <td class="text-right">10.2km</td>
                  <td class="text-right"><van-tag type="warning" size="small">待进场</van-tag></td>
                </tr>
                <tr>
                  <td>供水管道</td>
                  <td class="text-right">DN150</td>
                  <td class="text-right">8.6km</td>
                  <td class="text-right">8.6km</td>
                  <td class="text-right"><van-tag type="success" size="small">已完成</van-tag></td>
                </tr>
                <tr>
                  <td>供气管道</td>
                  <td class="text-right">DN200</td>
                  <td class="text-right">17.2km</td>
                  <td class="text-right">15.8km</td>
                  <td class="text-right"><van-tag type="success" size="small">进行中</van-tag></td>
                </tr>
                <tr>
                  <td>罐体钢板</td>
                  <td class="text-right">15种规格</td>
                  <td class="text-right">1860吨</td>
                  <td class="text-right">1240吨</td>
                  <td class="text-right"><van-tag type="danger" size="small">延误中</van-tag></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="view-detail-btn" @click="openDetail('甲供物资')">
            <span>查看完整清单</span>
            <van-icon name="arrow" />
          </div>
        </div>
      </div>

      <!-- 乙供物资 -->
      <div class="material-card">
        <div class="material-header" @click="toggleYiExpand">
          <div class="material-header-left">
            <van-icon name="description" class="material-icon secondary" />
            <span class="material-name">乙供物资</span>
            <span class="material-count">(2 大类, 12 子类)</span>
          </div>
          <van-icon :name="yiExpanded ? 'arrow-up' : 'arrow-down'" class="material-arrow" />
        </div>
        <div v-show="yiExpanded" class="material-content">
          <div class="table-wrapper">
            <table class="material-table">
              <thead>
                <tr>
                  <th>物资名称</th>
                  <th class="text-right">规格</th>
                  <th class="text-right">计划量</th>
                  <th class="text-right">已进场</th>
                  <th class="text-right">状态</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>商品混凝土</td>
                  <td class="text-right">C30</td>
                  <td class="text-right">12600m³</td>
                  <td class="text-right">9800m³</td>
                  <td class="text-right"><van-tag type="success" size="small">进行中</van-tag></td>
                </tr>
                <tr>
                  <td>石子</td>
                  <td class="text-right">2-4cm</td>
                  <td class="text-right">8500吨</td>
                  <td class="text-right">6200吨</td>
                  <td class="text-right"><van-tag type="success" size="small">进行中</van-tag></td>
                </tr>
                <tr>
                  <td>沙子</td>
                  <td class="text-right">中粗</td>
                  <td class="text-right">6200吨</td>
                  <td class="text-right">5100吨</td>
                  <td class="text-right"><van-tag type="success" size="small">进行中</van-tag></td>
                </tr>
                <tr>
                  <td>钢筋</td>
                  <td class="text-right">Φ16-Φ25</td>
                  <td class="text-right">860吨</td>
                  <td class="text-right">420吨</td>
                  <td class="text-right"><van-tag type="warning" size="small">待进场</van-tag></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="view-detail-btn" @click="openDetail('乙供物资')">
            <span>查看完整清单</span>
            <van-icon name="arrow" />
          </div>
        </div>
      </div>
    </div>

    <!-- 底部图片 -->
    <div class="footer-img">
      <img src="@/views/h5/assets/foot.png" alt="footer" />
    </div>

    <!-- 详情弹窗 -->
    <van-popup v-model:show="detailVisible" position="bottom" round :style="{ height: '80%' }">
      <div class="detail-popup">
        <div class="popup-header">
          <h3 class="popup-title">{{ modalTitle }}</h3>
          <van-icon name="cross" class="popup-close" @click="detailVisible = false" />
        </div>
        <div class="popup-content">
          <div v-if="modalTitle.includes('甲供')" class="modal-summary">
            <div class="summary-grid">
              <div class="summary-box">
                <div class="box-label">总种类</div>
                <div class="box-value primary">18</div>
              </div>
              <div class="summary-box">
                <div class="box-label">总计划量</div>
                <div class="box-value primary">12800 吨</div>
              </div>
            </div>
          </div>
          <div v-else class="modal-summary">
            <div class="summary-grid">
              <div class="summary-box">
                <div class="box-label">总种类</div>
                <div class="box-value primary">12</div>
              </div>
              <div class="summary-box">
                <div class="box-label">总计划量</div>
                <div class="box-value primary">45600 吨</div>
              </div>
            </div>
          </div>
          <div class="table-wrapper">
            <table class="detail-table">
              <thead>
                <tr>
                  <th>物资分类</th>
                  <th>物资名称</th>
                  <th class="text-right">规格型号</th>
                  <th class="text-right">单位</th>
                  <th class="text-right">计划数量</th>
                  <th class="text-right">已进场</th>
                  <th class="text-right">报验状态</th>
                </tr>
              </thead>
              <tbody v-if="modalTitle.includes('甲供')">
                <tr>
                  <td>工艺管道</td>
                  <td>输油管道</td>
                  <td class="text-right">DN300</td>
                  <td class="text-right">km</td>
                  <td class="text-right">12.8</td>
                  <td class="text-right">10.2</td>
                  <td class="text-right"><van-tag type="warning" size="small">待报验</van-tag></td>
                </tr>
                <tr>
                  <td>工艺管道</td>
                  <td>输油管道</td>
                  <td class="text-right">DN200</td>
                  <td class="text-right">km</td>
                  <td class="text-right">8.6</td>
                  <td class="text-right">8.6</td>
                  <td class="text-right"><van-tag type="success" size="small">合格</van-tag></td>
                </tr>
                <tr>
                  <td>工艺管道</td>
                  <td>供水管道</td>
                  <td class="text-right">DN150</td>
                  <td class="text-right">km</td>
                  <td class="text-right">8.6</td>
                  <td class="text-right">8.6</td>
                  <td class="text-right"><van-tag type="success" size="small">合格</van-tag></td>
                </tr>
                <tr>
                  <td>工艺管道</td>
                  <td>供气管道</td>
                  <td class="text-right">DN200</td>
                  <td class="text-right">km</td>
                  <td class="text-right">17.2</td>
                  <td class="text-right">15.8</td>
                  <td class="text-right"><van-tag type="success" size="small">合格</van-tag></td>
                </tr>
                <tr>
                  <td>罐体材料</td>
                  <td>罐体钢板</td>
                  <td class="text-right">δ12</td>
                  <td class="text-right">吨</td>
                  <td class="text-right">620</td>
                  <td class="text-right">480</td>
                  <td class="text-right"><van-tag type="warning" size="small">待报验</van-tag></td>
                </tr>
                <tr>
                  <td>罐体材料</td>
                  <td>罐体钢板</td>
                  <td class="text-right">δ16</td>
                  <td class="text-right">吨</td>
                  <td class="text-right">820</td>
                  <td class="text-right">520</td>
                  <td class="text-right"><van-tag type="danger" size="small">未进场</van-tag></td>
                </tr>
              </tbody>
              <tbody v-else>
                <tr>
                  <td>土建材料</td>
                  <td>商品混凝土</td>
                  <td class="text-right">C30</td>
                  <td class="text-right">m³</td>
                  <td class="text-right">12600</td>
                  <td class="text-right">9800</td>
                  <td class="text-right"><van-tag type="success" size="small">合格</van-tag></td>
                </tr>
                <tr>
                  <td>土建材料</td>
                  <td>商品混凝土</td>
                  <td class="text-right">C25</td>
                  <td class="text-right">m³</td>
                  <td class="text-right">8200</td>
                  <td class="text-right">6400</td>
                  <td class="text-right"><van-tag type="success" size="small">合格</van-tag></td>
                </tr>
                <tr>
                  <td>土建材料</td>
                  <td>石子</td>
                  <td class="text-right">2-4cm</td>
                  <td class="text-right">吨</td>
                  <td class="text-right">8500</td>
                  <td class="text-right">6200</td>
                  <td class="text-right"><van-tag type="success" size="small">合格</van-tag></td>
                </tr>
                <tr>
                  <td>土建材料</td>
                  <td>沙子</td>
                  <td class="text-right">中粗砂</td>
                  <td class="text-right">吨</td>
                  <td class="text-right">6200</td>
                  <td class="text-right">5100</td>
                  <td class="text-right"><van-tag type="success" size="small">合格</van-tag></td>
                </tr>
                <tr>
                  <td>结构材料</td>
                  <td>钢筋</td>
                  <td class="text-right">Φ16</td>
                  <td class="text-right">吨</td>
                  <td class="text-right">320</td>
                  <td class="text-right">180</td>
                  <td class="text-right"><van-tag type="warning" size="small">待报验</van-tag></td>
                </tr>
                <tr>
                  <td>结构材料</td>
                  <td>钢筋</td>
                  <td class="text-right">Φ25</td>
                  <td class="text-right">吨</td>
                  <td class="text-right">540</td>
                  <td class="text-right">240</td>
                  <td class="text-right"><van-tag type="warning" size="small">待报验</van-tag></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue';
import * as echarts from 'echarts';
import {
  getMaterialEntryWeightStatistics,
  getMaterialEntryMonthlyTrend,
  getMaterialStatistics,
} from '@/api/material';

const sectionTabs = [
  { id: 'all', name: '全部标段' },
  { id: '1', name: '一标段' },
  { id: '2', name: '二标段' },
  { id: '3', name: '三标段' },
];

const activeSection = ref('all');

// deptId 映射
const deptIdMap = {
  all: 'ALL',
  1: '200',
  2: '202',
  3: '203',
};

// section 标段名称映射（用于报验统计接口）
const sectionNameMap = {
  all: 'ALL',
  1: '一标段',
  2: '二标段',
  3: '三标段',
};

// 物资进场统计数据（从接口获取，一次获取所有标段数据）
const statisticsData = ref([]);

// 物资报验统计数据（从接口获取）
const inspectionStatistics = ref([]);

// 月度进场趋势数据（按标段缓存）
const trendDataCache = {
  all: [],
  1: [],
  2: [],
  3: [],
};

// 各标段静态计划数据（保持不变）
const sectionPlanData = {
  all: {
    jia: { plan: 12800, categories: 18, subCategories: 18 },
    yi: { plan: 45600, categories: 12, subCategories: 12 },
    impact: {
      level: '轻度影响',
      items: [
        { name: '工艺管道DN300', delay: '预计延误 3 天', type: 'warning' },
        { name: '罐体质板材', delay: '预计延误 7 天', type: 'danger' },
      ],
    },
  },
  1: {
    jia: { plan: 5600, categories: 8, subCategories: 10 },
    yi: { plan: 18000, categories: 6, subCategories: 8 },
    impact: { level: '无影响', items: [] },
  },
  2: {
    jia: { plan: 4200, categories: 6, subCategories: 5 },
    yi: { plan: 15600, categories: 4, subCategories: 3 },
    impact: {
      level: '轻度影响',
      items: [{ name: '钢筋Φ16', delay: '预计延误 2 天', type: 'warning' }],
    },
  },
  3: {
    jia: { plan: 3000, categories: 4, subCategories: 3 },
    yi: { plan: 12000, categories: 2, subCategories: 1 },
    impact: { level: '无影响', items: [] },
  },
};

// 获取当前标段的进场数据（从接口返回数据中过滤）
const getArrivedData = sectionId => {
  const deptId = deptIdMap[sectionId];
  const item = statisticsData.value.find(s => s.deptId === deptId);
  if (!item) {
    return { jia: 0, yi: 0 };
  }
  return {
    jia: parseFloat(item.supplyType1) || 0,
    yi: parseFloat(item.supplyType2) || 0,
  };
};

// 获取当前标段的报验数据（从报验统计接口获取）
const getInspectionData = sectionId => {
  const sectionName = sectionNameMap[sectionId];
  const item = inspectionStatistics.value.find(s => s.section === sectionName);
  if (!item) {
    return { total: 0, pass: 0, rate: '0%' };
  }
  return {
    total: item.entryCount || 0,
    pass: item.inspectedCount || 0,
    rate: item.inspectionRate ? item.inspectionRate.toFixed(2) + '%' : '0%',
  };
};

// 计算当前标段的完整数据
const currentData = computed(() => {
  const planData = sectionPlanData[activeSection.value] || sectionPlanData.all;
  const arrived = getArrivedData(activeSection.value);
  const inspection = getInspectionData(activeSection.value);

  const jiaArrived = arrived.jia;
  const yiArrived = arrived.yi;
  const jiaPlan = planData.jia.plan;
  const yiPlan = planData.yi.plan;

  const jiaPercentage = jiaPlan > 0 ? Math.min(Math.round((jiaArrived / jiaPlan) * 100), 100) : 0;
  const yiPercentage = yiPlan > 0 ? Math.min(Math.round((yiArrived / yiPlan) * 100), 100) : 0;

  return {
    jia: {
      percentage: jiaPercentage,
      plan: jiaPlan,
      arrived: jiaArrived,
      categories: planData.jia.categories,
      subCategories: planData.jia.subCategories,
    },
    yi: {
      percentage: yiPercentage,
      plan: yiPlan,
      arrived: yiArrived,
      categories: planData.yi.categories,
      subCategories: planData.yi.subCategories,
    },
    trend: { jia: [], yi: [] },
    inspection: inspection,
    impact: planData.impact,
  };
});

// 当前趋势数据
const currentTrendData = computed(() => {
  const data = trendDataCache[activeSection.value] || [];
  const months = ['2026-03', '2026-04', '2026-05', '2026-06', '2026-07', '2026-08'];
  const jiaData = [];
  const yiData = [];

  months.forEach(month => {
    const jiaItem = data.find(d => d.month === month && d.supplyType === '1');
    const yiItem = data.find(d => d.month === month && d.supplyType === '2');
    const jiaVal = jiaItem ? parseFloat(jiaItem.weight) : 0;
    const yiVal = yiItem ? parseFloat(yiItem.weight) : 0;
    jiaData.push(parseFloat(jiaVal.toFixed(2)) || 0);
    yiData.push(parseFloat(yiVal.toFixed(2)) || 0);
  });

  return { jia: jiaData, yi: yiData };
});

// 获取物资进场统计数据
const fetchStatistics = async () => {
  try {
    const res = await getMaterialEntryWeightStatistics();
    if (res.data.code === 200) {
      statisticsData.value = res.data.data || [];
    }
  } catch (error) {
    console.error('获取物资进场统计失败:', error);
  }
};

// 获取月度进场趋势数据
const fetchTrendData = async sectionId => {
  try {
    const deptId = deptIdMap[sectionId];
    const params = deptId !== 'ALL' ? { deptId } : {};
    const res = await getMaterialEntryMonthlyTrend(params);
    if (res.data.code === 200) {
      trendDataCache[sectionId] = res.data.data || [];
    }
  } catch (error) {
    console.error('获取月度进场趋势失败:', error);
  }
};

// 获取物资报验统计数据
const fetchInspectionStatistics = async () => {
  try {
    const res = await getMaterialStatistics();
    if (res.data.code === 200) {
      inspectionStatistics.value = res.data.data || [];
    }
  } catch (error) {
    console.error('获取物资报验统计失败:', error);
  }
};

const jiaExpanded = ref(false);
const yiExpanded = ref(false);
const isAllExpanded = ref(false);
const detailVisible = ref(false);
const modalTitle = ref('');

const trendChartRef = ref(null);
const inspectionChartRef = ref(null);

const toggleJiaExpand = () => {
  jiaExpanded.value = !jiaExpanded.value;
};

const toggleYiExpand = () => {
  yiExpanded.value = !yiExpanded.value;
};

const openDetail = type => {
  modalTitle.value = type + '清单详情';
  detailVisible.value = true;
};

const toggleExpandAll = () => {
  isAllExpanded.value = !isAllExpanded.value;
  jiaExpanded.value = isAllExpanded.value;
  yiExpanded.value = isAllExpanded.value;
};

const initTrendChart = data => {
  if (!trendChartRef.value) return;

  const chart = echarts.init(trendChartRef.value);
  chart.setOption({
    tooltip: {
      trigger: 'axis',
    },
    legend: {
      data: ['甲供物资', '乙供物资'],
      bottom: 0,
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      top: '3%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: ['3月', '4月', '5月', '6月', '7月', '8月'],
    },
    yAxis: {
      type: 'value',
      name: '吨',
    },
    series: [
      {
        name: '甲供物资',
        type: 'line',
        data: data.jia,
        itemStyle: {
          color: '#0F3460',
        },
      },
      {
        name: '乙供物资',
        type: 'line',
        data: data.yi,
        itemStyle: {
          color: '#165DFF',
        },
      },
    ],
  });

  const resizeObserver = new ResizeObserver(() => {
    chart.resize();
  });
  resizeObserver.observe(trendChartRef.value);
};

const initInspectionChart = inspectionData => {
  if (!inspectionChartRef.value) return;

  const chart = echarts.init(inspectionChartRef.value);
  chart.setOption({
    tooltip: {
      trigger: 'item',
    },
    legend: {
      orient: 'vertical',
      right: '5%',
    },
    series: [
      {
        name: '报验情况',
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['40%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2,
        },
        label: {
          show: false,
          position: 'center',
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: 'bold',
          },
        },
        labelLine: {
          show: false,
        },
        data: [
          {
            value: inspectionData.pass,
            name: '报验批次',
            itemStyle: {
              color: '#22c55e',
            },
          },
          {
            value: inspectionData.total - inspectionData.pass,
            name: '进场批次',
            itemStyle: {
              color: '#165DFF',
            },
          },
        ],
      },
    ],
  });

  const resizeObserver = new ResizeObserver(() => {
    chart.resize();
  });
  resizeObserver.observe(inspectionChartRef.value);
};

const updateCharts = () => {
  if (trendChartRef.value) {
    initTrendChart(currentTrendData.value);
  }
  if (inspectionChartRef.value) {
    initInspectionChart(currentData.value.inspection);
  }
};

// 初始化数据
const initData = async () => {
  await fetchStatistics();
  await fetchInspectionStatistics();
  await fetchTrendData('all');
  await fetchTrendData(activeSection.value);
  nextTick(() => {
    updateCharts();
    initInspectionChart(currentData.value.inspection);
  });
};

onMounted(() => {
  initData();
});

watch(activeSection, async () => {
  await fetchTrendData(activeSection.value);
  updateCharts();
});
</script>

<style lang="less" scoped>
.material-situation {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #fff;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.header-logo {
  width: 100%;

  .logo-img {
    width: 100%;
    height: auto;
    display: block;
  }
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

.project-card {
  margin: 0 12px 12px;
  padding: 20px;
  background: linear-gradient(135deg, #0f3460 0%, #1a4a7a 100%);
  border-radius: 16px;
  color: #fff;

  .project-title {
    font-size: 18px;
    font-weight: bold;
    margin: 0 0 12px 0;
    line-height: 1.4;
  }

  .project-info {
    .info-item {
      display: flex;
      align-items: flex-start;
      margin-bottom: 8px;
      font-size: 13px;
      opacity: 0.9;

      .info-icon {
        margin-right: 8px;
        margin-top: 2px;
        flex-shrink: 0;
      }
    }
  }

  .project-stats {
    display: flex;
    justify-content: space-around;
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid rgba(255, 255, 255, 0.2);

    .stat-item {
      text-align: center;

      .stat-value {
        font-size: 24px;
        font-weight: bold;
      }

      .stat-label {
        font-size: 12px;
        opacity: 0.8;
        margin-top: 4px;
      }
    }
  }
}

.section-tabs {
  display: flex;
  margin: 12px 12px 0;
  background: #fff;
  border-radius: 12px;
  padding: 4px;
  gap: 4px;

  .tab-item {
    flex: 1;
    text-align: center;
    padding: 10px 8px;
    font-size: 13px;
    color: #6b7280;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;

    &.active {
      background: #0f3460;
      color: #fff;
    }
  }
}

.section {
  margin: 0 12px 16px;

  .section-title {
    font-size: 16px;
    font-weight: 600;
    color: #111827;
    margin: 0 0 12px 0;
  }

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;

    .section-title {
      margin: 0;
    }

    .expand-btn {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 13px;
      color: #165dff;
      cursor: pointer;
    }
  }
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.stat-card {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);

  .stat-card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;

    .stat-card-label {
      font-size: 14px;
      color: #6b7280;
    }

    .stat-icon {
      font-size: 16px;
      color: #165dff;
      opacity: 0.7;
    }
  }

  .stat-card-body {
    margin-bottom: 12px;

    .stat-number {
      font-size: 24px;
      font-weight: bold;
      color: #111827;
    }

    .stat-unit {
      font-size: 14px;
      color: #6b7280;
      margin-left: 4px;
    }
  }

  .stat-card-footer {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-top: 12px;
    font-size: 13px;
    color: #9ca3af;

    span {
      line-height: 1.4;
    }
  }
}

.chart-card {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);

  .chart-container {
    width: 100%;
    height: 240px;
  }
}

.inspection-summary {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f3f4f6;

  .summary-item {
    flex: 1;
    text-align: center;

    &.border-x {
      border-left: 1px solid #f3f4f6;
      border-right: 1px solid #f3f4f6;
    }

    .summary-value {
      font-size: 24px;
      font-weight: bold;

      &.primary {
        color: #0f3460;
      }

      &.success {
        color: #22c55e;
      }

      &.accent {
        color: #ff9f1c;
      }
    }

    .summary-label {
      font-size: 12px;
      color: #6b7280;
      margin-top: 4px;
    }
  }
}

.impact-card {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);

  .impact-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;

    .impact-label {
      font-size: 14px;
      color: #6b7280;
    }

    .impact-value {
      font-size: 14px;
      color: #ff9f1c;
      font-weight: 500;
    }
  }

  .impact-bar-wrapper {
    margin-bottom: 16px;

    .impact-bar-text {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: #9ca3af;
      margin-bottom: 6px;
    }

    .impact-bar {
      display: flex;
      height: 8px;
      border-radius: 4px;
      overflow: hidden;

      .bar-segment {
        &.green {
          background: #4ade80;
        }

        &.orange {
          background: #ff9f1c;
        }

        &.red {
          background: #f87171;
        }
      }
    }
  }

  .impact-list {
    .impact-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px;
      background: #f9fafb;
      border-radius: 8px;
      margin-bottom: 8px;

      &:last-child {
        margin-bottom: 0;
      }

      .impact-item-left {
        display: flex;
        align-items: center;

        .icon-warning {
          color: #ff9f1c;
          margin-right: 8px;
        }

        .icon-success {
          color: #4ade80;
          margin-right: 8px;
        }

        .icon-danger {
          color: #f87171;
          margin-right: 8px;
        }

        .impact-name {
          font-size: 14px;
          color: #374151;
        }
      }

      .impact-delay {
        font-size: 12px;
        color: #9ca3af;
      }
    }
  }
}

.material-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);

  .material-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    cursor: pointer;

    .material-header-left {
      display: flex;
      align-items: center;

      .material-icon {
        font-size: 18px;
        color: #0f3460;
        margin-right: 8px;
      }

      .material-name {
        font-size: 15px;
        font-weight: 500;
        color: #111827;
      }

      .material-count {
        font-size: 12px;
        color: #9ca3af;
        margin-left: 6px;
      }
    }

    .material-arrow {
      color: #9ca3af;
      transition: transform 0.2s;
    }
  }

  .material-content {
    padding: 0 16px 16px;
    border-top: 1px solid #f3f4f6;
  }
}

.table-wrapper {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.material-table {
  width: 100%;
  min-width: 400px;
  font-size: 13px;

  th,
  td {
    padding: 10px 8px;
    text-align: left;
    border-bottom: 1px solid #f3f4f6;
    white-space: nowrap;
  }

  th {
    font-size: 12px;
    color: #9ca3af;
    font-weight: normal;
  }

  td {
    color: #374151;
  }

  .text-right {
    text-align: right;
  }
}

.view-detail-btn {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 12px;
  padding: 10px;
  font-size: 14px;
  color: #165dff;
  cursor: pointer;
}

.footer-img {
  margin-top: 12px;

  img {
    width: 100%;
    display: block;
  }
}

.detail-popup {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f0f4f8;

  .popup-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px;
    background: #fff;
    border-bottom: 1px solid #f3f4f6;

    .popup-title {
      font-size: 16px;
      font-weight: 600;
      color: #111827;
      margin: 0;
    }

    .popup-close {
      font-size: 20px;
      color: #9ca3af;
      cursor: pointer;
    }
  }

  .popup-content {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
  }
}

.modal-summary {
  margin-bottom: 16px;

  .summary-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;

    .summary-box {
      background: #eff6ff;
      border-radius: 8px;
      padding: 12px;
      text-align: center;

      .box-label {
        font-size: 13px;
        color: #6b7280;
        margin-bottom: 4px;
      }

      .box-value {
        font-size: 20px;
        font-weight: bold;

        &.primary {
          color: #0f3460;
        }
      }
    }
  }
}

.detail-table {
  width: 100%;
  min-width: 500px;
  font-size: 12px;
  border-collapse: collapse;

  th,
  td {
    padding: 10px 6px;
    text-align: left;
    border-bottom: 1px solid #f3f4f6;
    white-space: nowrap;
  }

  th {
    background: #f9fafb;
    font-size: 11px;
    color: #9ca3af;
    font-weight: normal;
  }

  td {
    color: #374151;
  }

  .text-right {
    text-align: right;
  }
}
</style>
