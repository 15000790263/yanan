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
      <h3 class="section-title">物资清单明细</h3>

      <!-- 甲供物资 -->
      <div class="material-list-item" @click="openDetail('甲供物资')">
        <div class="item-left">
          <van-icon name="cluster-o" class="item-icon" />
          <span class="item-name">甲供物资</span>
        </div>
        <van-icon name="arrow" class="item-arrow" />
      </div>

      <!-- 乙供物资 -->
      <div class="material-list-item" @click="openDetail('乙供物资')">
        <div class="item-left">
          <van-icon name="description" class="item-icon secondary" />
          <span class="item-name">乙供物资</span>
        </div>
        <van-icon name="arrow" class="item-arrow" />
      </div>
    </div>

    <!-- 底部图片 -->
    <div class="footer-img">
      <img src="@/views/h5/assets/foot.png" alt="footer" />
    </div>

    <!-- 详情弹窗 -->
    <van-popup
      v-model:show="detailVisible"
      position="right"
      :style="{ height: '100%', width: '100%' }"
    >
      <div class="detail-popup">
        <div class="popup-header">
          <h3 class="popup-title">{{ modalTitle }}</h3>
          <van-icon name="cross" class="popup-close" @click="detailVisible = false" />
        </div>
        <div class="popup-content">
          <!-- 级联选择器 - 表单风格 -->
          <div class="cascade-field" @click="showCascaderPopup = true">
            <span class="cascade-label">物资类型</span>
            <span class="cascade-value">{{ selectedCategoryText || '请选择' }}</span>
            <van-icon name="arrow" class="cascade-arrow" />
          </div>
          <!-- 三级物资类型选择 -->
          <div class="cascade-field" @click="onLevel3Click">
            <span class="cascade-label">三级类型</span>
            <span class="cascade-value">{{ level3Text }}</span>
            <van-icon name="close" class="cascade-clear" @click.stop="clearLevel3" />
            <van-icon name="arrow" class="cascade-arrow" />
          </div>
          <!-- 列表数据 - ColorOS 14风格卡片 -->
          <div class="list-wrapper">
            <van-list
              v-model="listLoading"
              :finished="listFinished"
              finished-text="没有更多了"
              :error="listError"
              error-text="加载失败，点击重新加载"
              :immediate-check="false"
              @load="loadMoreList"
            >
              <div class="card-list">
                <div
                  v-for="(item, index) in listData"
                  :key="index"
                  class="material-card"
                  @click="openItemDetail(item)"
                >
                  <div class="card-icon" :class="getIconClass(index)">
                    <van-icon :name="getIconName(index)" size="18" />
                  </div>
                  <div class="card-content">
                    <div class="card-top">
                      <span class="material-name">{{ item.materialName || '-' }}</span>
                      <van-tag :type="getAuditStatusType(item.auditStatus)" size="small" plain>
                        {{ getAuditStatusText(item.auditStatus) }}
                      </van-tag>
                    </div>
                    <div class="card-info">
                      <div class="info-item">
                        <span class="info-label">规格</span>
                        <span class="info-value">{{ item.specModel || '-' }}</span>
                      </div>
                      <div class="info-item">
                        <span class="info-label">单位</span>
                        <span class="info-value">{{ item.unit || '-' }}</span>
                      </div>
                      <div class="info-item highlight">
                        <span class="info-label">数量</span>
                        <span class="info-value">{{ getQuantity(item) }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </van-list>
            <div v-if="listData.length === 0 && !listLoading" class="empty-tip">
              <van-empty description="暂无数据" />
            </div>
          </div>
        </div>
      </div>
    </van-popup>

    <!-- 级联选择弹窗 -->
    <van-popup v-model:show="showCascaderPopup" position="bottom">
      <van-cascader
        v-model="cascaderVisible"
        :options="categoryOptions"
        :field-names="{ text: 'label', value: 'value', children: 'children' }"
        placeholder="请选择物资分类"
        @close="showCascaderPopup = false"
        @finish="onCascaderFinish"
      />
    </van-popup>

    <!-- 三级物资类型选择弹窗 -->
    <van-popup v-model:show="showLevel3Picker" position="bottom">
      <van-picker
        title="三级物资类型"
        :columns="level3Columns"
        @confirm="onLevel3Confirm"
        @cancel="showLevel3Picker = false"
      />
    </van-popup>

    <!-- 物资详情弹窗 -->
    <van-popup
      v-model:show="itemDetailVisible"
      position="right"
      :style="{ height: '100%', width: '100%' }"
    >
      <div class="item-detail-popup">
        <div class="popup-header">
          <h3 class="popup-title">物资详情</h3>
          <van-icon name="cross" class="popup-close" @click="itemDetailVisible = false" />
        </div>
        <div class="popup-content" v-if="currentItemDetail">
          <!-- iOS 18 风格分类卡片 -->
          <div class="ios18-container">
            <!-- 基本信息卡片 -->
            <div class="ios18-card" v-if="getFieldsByCategory('basic').length > 0">
              <div class="card-header">
                <van-icon name="info-o" class="card-icon" />
                <span class="card-title">基本信息</span>
              </div>
              <div class="card-body">
                <div v-for="item in getFieldsByCategory('basic')" :key="item.key" class="field-row">
                  <span class="field-label">{{ item.label }}</span>
                  <span class="field-value" :class="{ primary: isNumberKey(item.key) }">{{
                    formatFieldValue(item.value, item.key)
                  }}</span>
                </div>
              </div>
            </div>

            <!-- 规格信息卡片 -->
            <div class="ios18-card" v-if="getFieldsByCategory('spec').length > 0">
              <div class="card-header">
                <van-icon name="setting-o" class="card-icon" />
                <span class="card-title">规格信息</span>
              </div>
              <div class="card-body">
                <div v-for="item in getFieldsByCategory('spec')" :key="item.key" class="field-row">
                  <span class="field-label">{{ item.label }}</span>
                  <span class="field-value" :class="{ primary: isNumberKey(item.key) }">{{
                    formatFieldValue(item.value, item.key)
                  }}</span>
                </div>
              </div>
            </div>

            <!-- 进场信息卡片 -->
            <div class="ios18-card" v-if="getFieldsByCategory('entry').length > 0">
              <div class="card-header">
                <van-icon name="logistics" class="card-icon" />
                <span class="card-title">进场信息</span>
              </div>
              <div class="card-body">
                <template v-for="item in getFieldsByCategory('entry')" :key="item.key">
                  <div v-if="!isFileField(item.key)" class="field-row">
                    <span class="field-label">{{ item.label }}</span>
                    <span class="field-value" :class="{ primary: isNumberKey(item.key) }">{{
                      formatFieldValue(item.value, item.key)
                    }}</span>
                  </div>
                  <div v-else class="field-row file-field-row">
                    <span class="field-label">{{ item.label }}</span>
                    <div class="file-list">
                      <span
                        v-for="(file, idx) in getFileListByField(item.key)"
                        :key="idx"
                        class="file-link"
                        :class="{ 'file-img': file.isImage }"
                        @click="previewFile(file, item.key)"
                      >
                        <van-icon :name="file.isImage ? 'photo-o' : 'description'" />
                        {{ file.fileName }}
                      </span>
                    </div>
                  </div>
                </template>
              </div>
            </div>

            <!-- 供货信息卡片 -->
            <div class="ios18-card" v-if="getFieldsByCategory('supply').length > 0">
              <div class="card-header">
                <van-icon name="shop-o" class="card-icon" />
                <span class="card-title">供货信息</span>
              </div>
              <div class="card-body">
                <template v-for="item in getFieldsByCategory('supply')" :key="item.key">
                  <div v-if="!isFileField(item.key)" class="field-row">
                    <span class="field-label">{{ item.label }}</span>
                    <span class="field-value" :class="{ primary: isNumberKey(item.key) }">{{
                      formatFieldValue(item.value, item.key)
                    }}</span>
                  </div>
                  <div v-else class="field-row file-field-row">
                    <span class="field-label">{{ item.label }}</span>
                    <div class="file-list">
                      <span
                        v-for="(file, idx) in getFileListByField(item.key)"
                        :key="idx"
                        class="file-link"
                        :class="{ 'file-img': file.isImage }"
                        @click="previewFile(file, item.key)"
                      >
                        <van-icon :name="file.isImage ? 'photo-o' : 'description'" />
                        {{ file.fileName }}
                      </span>
                    </div>
                  </div>
                </template>
              </div>
            </div>

            <!-- 项目信息卡片 -->
            <div class="ios18-card" v-if="getFieldsByCategory('project').length > 0">
              <div class="card-header">
                <van-icon name="orders-o" class="card-icon" />
                <span class="card-title">项目信息</span>
              </div>
              <div class="card-body">
                <div
                  v-for="item in getFieldsByCategory('project')"
                  :key="item.key"
                  class="field-row"
                >
                  <span class="field-label">{{ item.label }}</span>
                  <span class="field-value" :class="{ primary: isNumberKey(item.key) }">{{
                    formatFieldValue(item.value, item.key)
                  }}</span>
                </div>
              </div>
            </div>

            <!-- 其他信息卡片 -->
            <div class="ios18-card" v-if="getFieldsByCategory('other').length > 0">
              <div class="card-header">
                <van-icon name="more-o" class="card-icon" />
                <span class="card-title">其他信息</span>
              </div>
              <div class="card-body">
                <template v-for="item in getFieldsByCategory('other')" :key="item.key">
                  <div v-if="!isFileField(item.key)" class="field-row">
                    <span class="field-label">{{ item.label }}</span>
                    <span class="field-value" :class="getAuditStatusClass(item.key, item.value)">{{
                      formatFieldValue(item.value, item.key)
                    }}</span>
                  </div>
                  <div v-else class="field-row file-field-row">
                    <span class="field-label">{{ item.label }}</span>
                    <div class="file-list">
                      <span
                        v-for="(file, idx) in getFileListByField(item.key)"
                        :key="idx"
                        class="file-link"
                        :class="{ 'file-img': file.isImage }"
                        @click="previewFile(file, item.key)"
                      >
                        <van-icon :name="file.isImage ? 'photo-o' : 'description'" />
                        {{ file.fileName }}
                      </span>
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>
    </van-popup>

    <!-- PDF预览浮层 -->
    <van-popup
      :show="showPdfPreview"
      @update:show="closePdfPreview"
      position="right"
      :style="{ width: '100%', height: '100%', background: '#1a1a1a' }"
    >
      <div class="pdf-preview-page">
        <div class="pdf-preview-header">
          <span class="pdf-preview-title">PDF预览</span>
          <span class="pdf-preview-pageinfo">{{ pdfCurrentPage }}/{{ pdfPageCount }}</span>
          <span class="pdf-preview-close" @click="closePdfPreview"
            ><van-icon name="cross" size="18" color="#fff"
          /></span>
        </div>
        <div class="pdf-preview-body" ref="pdfContainerRef">
          <van-loading v-if="pdfLoading" color="#fff" size="32px" />
        </div>
        <div class="pdf-preview-footer">
          <span
            class="pdf-preview-btn"
            :class="{ disabled: pdfCurrentPage <= 1 }"
            @click="prevPdfPage"
            >上一页</span
          >
          <span
            class="pdf-preview-btn"
            :class="{ disabled: pdfCurrentPage >= pdfPageCount }"
            @click="nextPdfPage"
            >下一页</span
          >
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue';
import * as echarts from 'echarts';
import { showImagePreview } from 'vant';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker?url';
import {
  getMaterialEntryWeightStatistics,
  getMaterialEntryMonthlyTrend,
  getMaterialStatistics,
  getMaterialCategoryTree,
  getMaterialPipeList,
  getMaterialEntryList,
  getMaterialPlateList,
  getMaterialLevel3List,
} from '@/api/material';
import { getFileInfo } from '@/api/system';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

// 文件字段
const fileFields = ['storagePhotos', 'qualFiles', 'auditFiles'];

// 文件缓存
const fileCache = ref({});

// PDF预览相关
const pdfContainerRef = ref(null);
const showPdfPreview = ref(false);
const pdfPageCount = ref(0);
const pdfCurrentPage = ref(1);
const pdfLoading = ref(false);
let pdfDoc = null;

// 判断是否是文件字段
const isFileField = key => fileFields.includes(key);

// 获取文件列表
const getFileListByField = fieldKey => {
  const value = currentItemDetail.value?.[fieldKey];
  if (!value) return [];
  return fileCache.value[fieldKey] || [];
};

// 预览文件
const previewFile = async (file, fieldKey) => {
  if (file.isImage) {
    const images = getFileListByField(fieldKey)
      .filter(f => f.isImage)
      .map(f => f.url);
    const index = images.indexOf(file.url);
    showImagePreview({ images, startPosition: index });
  } else {
    previewPdf(file.url);
  }
};

// PDF预览
const previewPdf = async url => {
  showPdfPreview.value = true;
  pdfCurrentPage.value = 1;
  pdfLoading.value = true;
  try {
    const loadingTask = pdfjsLib.getDocument({
      url,
      cMapUrl: `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/cmaps/`,
    });
    pdfDoc = await loadingTask.promise;
    pdfPageCount.value = pdfDoc.numPages;
    await nextTick();
    await renderPdfPage(1);
  } catch (e) {
    console.error('PDF加载失败', e);
    showPdfPreview.value = false;
  } finally {
    pdfLoading.value = false;
  }
};

const renderPdfPage = async pageNum => {
  if (!pdfDoc || !pdfContainerRef.value) return;
  try {
    const page = await pdfDoc.getPage(pageNum);
    const baseViewport = page.getViewport({ scale: 1 });
    const screenWidth = window.innerWidth - 32;
    const scale = screenWidth / baseViewport.width;
    const viewport = page.getViewport({ scale });
    pdfContainerRef.value.innerHTML = '';
    const canvas = document.createElement('canvas');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(viewport.width * dpr);
    canvas.height = Math.floor(viewport.height * dpr);
    canvas.style.width = viewport.width + 'px';
    canvas.style.height = viewport.height + 'px';
    pdfContainerRef.value.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    await page.render({ canvasContext: ctx, viewport }).promise;
  } catch (err) {
    // 渲染失败
  }
};

const closePdfPreview = () => {
  showPdfPreview.value = false;
  if (pdfContainerRef.value) pdfContainerRef.value.innerHTML = '';
  pdfDoc = null;
};

const prevPdfPage = () => {
  if (pdfCurrentPage.value > 1) {
    pdfCurrentPage.value--;
    renderPdfPage(pdfCurrentPage.value);
  }
};

const nextPdfPage = () => {
  if (pdfCurrentPage.value < pdfPageCount.value) {
    pdfCurrentPage.value++;
    renderPdfPage(pdfCurrentPage.value);
  }
};

// 加载文件信息
const loadFileInfo = async fieldKey => {
  const value = currentItemDetail.value?.[fieldKey];
  if (!value) return;

  const ids = value.split(',').filter(Boolean);
  if (!ids.length) return;

  try {
    const results = await Promise.all(ids.map(id => getFileInfo(id)));
    const files = results
      .filter(r => r.data?.code === 200 && r.data.data)
      .map(r => {
        const url = r.data.data.url || '';
        const fileName = r.data.data.originalFilename || r.data.data.fileName || '附件';
        const ext = fileName.split('.').pop()?.toLowerCase();
        const isImage = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].includes(ext);
        return {
          id: r.data.data.id,
          url,
          fileName,
          isImage,
        };
      });
    fileCache.value[fieldKey] = files;
  } catch (e) {
    console.error('获取文件信息失败', e);
  }
};

// 加载所有文件
const loadAllFiles = () => {
  fileFields.forEach(field => {
    if (currentItemDetail.value?.[field]) {
      loadFileInfo(field);
    }
  });
};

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

const detailVisible = ref(false);
const modalTitle = ref('');

const trendChartRef = ref(null);
const inspectionChartRef = ref(null);

const openDetail = type => {
  modalTitle.value = type + '清单详情';
  // 设置供应类型：甲供=1，乙供=2
  currentSupplyType.value = type.includes('甲供') ? '1' : '2';
  // 重置列表
  resetList();
  // 设置默认选中分类
  let defaultLevel1;
  let defaultLevel2;
  if (type.includes('甲供')) {
    // 甲供：默认选中第一条数据
    defaultLevel1 = categoryOptions.value[0]?.value;
    defaultLevel2 = categoryOptions.value[0]?.children?.[0]?.value;
  } else {
    // 乙供：默认选中第二条数据的第一条children
    defaultLevel1 = categoryOptions.value[1]?.value;
    defaultLevel2 = categoryOptions.value[1]?.children?.[0]?.value;
  }
  if (defaultLevel1 && defaultLevel2) {
    selectedCategory.value = {
      level1: defaultLevel1,
      level2: defaultLevel2,
    };
    // 设置级联组件的选中值
    cascaderVisible.value = defaultLevel2;
    resetList();
    fetchListData();
  } else if (defaultLevel1) {
    selectedCategory.value = { level1: defaultLevel1, level2: '' };
    cascaderVisible.value = defaultLevel1;
    resetList();
    fetchListData();
  } else {
    selectedCategory.value = { level1: '', level2: '' };
    cascaderVisible.value = '';
  }
  detailVisible.value = true;
};

// 打开物资详情
const currentItemDetail = ref(null);
const itemDetailVisible = ref(false);

// 字段中文名映射
const fieldLabels = {
  materialName: '物资名称',
  specModel: '规格型号',
  unit: '单位',
  quantity: '数量',
  receivedQuantity: '实收数量',
  shipQuantity: '发货数量',
  auditStatus: '审核状态',
  entryTime: '进场时间',
  storageLocation: '存放位置',
  useLocation: '使用位置',
  manufacturer: '生产厂家',
  supplyUnit: '供货单位',
  projectName: '工程名称',
  materialType: '物资类别',
  materialTypeLevel1: '一级分类',
  materialTypeLevel2: '二级分类',
  materialTypeLevel3: '三级分类',
  section: '标段',
  supplyType: '供应类型',
  entryNo: '进场编号',
  batchNo: '批次号',
  remark: '备注',
  storagePhotos: '存放照片',
  qualFiles: '资质附件',
  auditFiles: '审核附件',
};

// 需要排除的字段
const excludeFields = [
  'createBy',
  'createTime',
  'deptId',
  'id',
  'updateBy',
  'updateTime',
  'params',
];

const getFieldLabel = key => {
  return fieldLabels[key] || key;
};

const isNumberKey = key => {
  return ['quantity', 'receivedQuantity', 'shipQuantity'].includes(key);
};

const shouldShowField = key => {
  return !excludeFields.includes(key);
};

// 字段分类映射
const fieldCategories = {
  basic: [
    'materialName',
    'materialType',
    'materialTypeLevel1',
    'materialTypeLevel2',
    'materialTypeLevel3',
    'section',
  ],
  spec: ['specModel', 'unit', 'quantity', 'receivedQuantity', 'shipQuantity'],
  entry: ['entryTime', 'entryNo', 'batchNo', 'storageLocation', 'useLocation', 'storagePhotos'],
  supply: ['supplyUnit', 'manufacturer', 'supplyType', 'qualFiles'],
  project: ['projectName'],
  other: ['auditStatus', 'remark', 'auditFiles'],
};

// 获取指定分类的字段
const getFieldsByCategory = category => {
  if (!currentItemDetail.value) return [];
  const fields = fieldCategories[category] || [];
  const result = [];
  Object.keys(currentItemDetail.value).forEach(key => {
    if (shouldShowField(key) && fields.includes(key)) {
      const value = currentItemDetail.value[key];
      if (value !== null && value !== undefined && value !== '' && fieldLabels[key]) {
        result.push({
          key,
          label: getFieldLabel(key),
          value,
        });
      }
    }
  });
  // 处理不在预定义分类中的其他字段
  if (category === 'other') {
    Object.keys(currentItemDetail.value).forEach(key => {
      if (shouldShowField(key) && !Object.values(fieldCategories).flat().includes(key)) {
        const value = currentItemDetail.value[key];
        if (value !== null && value !== undefined && value !== '' && fieldLabels[key]) {
          result.push({
            key,
            label: getFieldLabel(key),
            value,
          });
        }
      }
    });
  }
  return result;
};

const formatFieldValue = (value, key) => {
  if (key === 'auditStatus') {
    return getAuditStatusText(value);
  }
  if (key === 'supplyType') {
    return value === '1' ? '甲供' : '乙供';
  }
  return String(value);
};

// 获取审核状态颜色类
const getAuditStatusClass = (key, value) => {
  if (key === 'auditStatus') {
    const classMap = {
      0: 'status-default',
      1: 'status-warning',
      2: 'status-success',
      4: 'status-danger',
    };
    return classMap[value] || 'status-default';
  }
  if (isNumberKey(key)) {
    return 'primary';
  }
  return '';
};

const openItemDetail = item => {
  currentItemDetail.value = item;
  fileCache.value = {};
  itemDetailVisible.value = true;
  loadAllFiles();
};

const initTrendChart = data => {
  if (!trendChartRef.value) return;

  const chart = echarts.init(trendChartRef.value);
  chart.setOption({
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
        label: {
          show: true,
          position: 'top',
          formatter: function (params) {
            return params.value === 0 ? '' : params.value;
          },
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
        label: {
          show: true,
          position: 'top',
          formatter: function (params) {
            return params.value === 0 ? '' : params.value;
          },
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
    series: [
      {
        name: '报验情况',
        type: 'pie',
        radius: ['30%', '60%'],
        // center: ['40%', '50%'],
        avoidLabelOverlap: true,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2,
        },
        label: {
          show: true,
          position: 'outside',
          formatter: '{b}: {c}',
        },
        labelLine: {
          show: true,
        },
        data: [
          {
            value: inspectionData.pass,
            name: '已报验',
            itemStyle: {
              color: '#22c55e',
            },
          },
          {
            value: inspectionData.total - inspectionData.pass,
            name: '未报验',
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

// 级联选择相关
const cascaderVisible = ref(false);
const showCascaderPopup = ref(false);
const categoryOptions = ref([]);
const selectedCategory = ref({ level1: '', level2: '' });

// 选中分类的显示文本
const selectedCategoryText = computed(() => {
  if (!selectedCategory.value.level1) return '';
  if (selectedCategory.value.level2) {
    return `${selectedCategory.value.level1} / ${selectedCategory.value.level2}`;
  }
  return selectedCategory.value.level1;
});

// 三级物资类型相关
const level3Options = ref([]);
const showLevel3Picker = ref(false);
const selectedLevel3 = ref('');
const level3Text = computed(() => selectedLevel3.value || '全部');
const level3Columns = computed(() => {
  return level3Options.value;
});

// 三级类型点击
const onLevel3Click = async () => {
  // 清空三级选项
  level3Options.value = [];
  selectedLevel3.value = '';
  // 获取三级数据
  await fetchLevel3Options();
  showLevel3Picker.value = true;
};

// 获取三级物资类型数据
const fetchLevel3Options = async () => {
  try {
    const res = await getMaterialLevel3List({
      level1: selectedCategory.value.level1,
      level2: selectedCategory.value.level2,
    });
    if (res.data.code === 200) {
      // 直接使用数据数组，Vant Picker 需要 { text, value } 格式
      level3Options.value = (res.data.data || []).map(item => {
        if (typeof item === 'string') {
          return { text: item, value: item };
        }
        return { text: item.label || item, value: item.value || item };
      });
    }
  } catch (error) {
    console.error('获取三级物资类型失败:', error);
  }
};

// 三级类型确认
const onLevel3Confirm = ({ selectedOptions }) => {
  selectedLevel3.value = selectedOptions[0]?.value || '';
  showLevel3Picker.value = false;
  resetList();
  fetchListData();
};

// 清空三级类型
const clearLevel3 = () => {
  selectedLevel3.value = '';
  resetList();
  fetchListData();
};

// 列表相关
const listData = ref([]);
const listLoading = ref(false);
const listFinished = ref(false);
const listError = ref(false);
const currentSupplyType = ref('1'); // 当前供应类型：1=甲供，2=乙供
const listQuery = ref({
  pageNum: 1,
  pageSize: 10,
});

// 获取物资分类树
const fetchCategoryTree = async () => {
  try {
    const res = await getMaterialCategoryTree();
    if (res.data.code === 200) {
      categoryOptions.value = res.data.data || [];
      // 自动选中第一个分类
      const firstCategory = res.data.data?.[0];
      if (firstCategory) {
        selectedCategory.value.level1 = firstCategory.value;
        selectedCategory.value.level2 = firstCategory.children?.[0]?.value || '';
        // 选中后获取列表数据
        resetList();
        fetchListData();
      }
    }
  } catch (error) {
    console.error('获取物资分类树失败:', error);
  }
};

// 级联选择完成
const onCascaderFinish = result => {
  console.log('级联选择结果:', result);
  // Vant Cascader 的 finish 事件返回 { selectedOptions, value }，selectedOptions 是选中选项的完整对象数组
  const selectedOptions = result.selectedOptions || [];
  selectedCategory.value.level1 = selectedOptions[0]?.value || '';
  selectedCategory.value.level2 = selectedOptions[1]?.value || '';
  showCascaderPopup.value = false;
  // 清空三级类型
  selectedLevel3.value = '';
  // 重置列表并重新查询
  resetList();
  fetchListData();
};

// 获取列表数据
const fetchListData = async () => {
  if (!selectedCategory.value.level1) {
    listData.value = [];
    listFinished.value = true;
    return;
  }

  try {
    listLoading.value = true;
    listError.value = false;

    const params = {
      pageNum: listQuery.value.pageNum,
      pageSize: listQuery.value.pageSize,
      materialTypeLevel1: selectedCategory.value.level1,
      materialTypeLevel2: selectedCategory.value.level2 || undefined,
      supplyType: currentSupplyType.value,
    };

    // 添加标段参数（全部标段时不传）
    if (activeSection.value !== 'all') {
      params.section = sectionNameMap[activeSection.value];
    }

    // 添加三级物资类型参数
    if (selectedLevel3.value) {
      if (
        selectedCategory.value.level1 === '结构及土建材料' &&
        selectedCategory.value.level2 === '钢材'
      ) {
        params.materialTypeLevel3 = selectedLevel3.value;
      } else {
        params.materialType = selectedLevel3.value;
      }
    }

    // 根据一级分类选择接口
    let res;
    if (selectedCategory.value.level1 === '工艺管道及主材') {
      res = await getMaterialPipeList(params);
    } else if (selectedCategory.value.level1 === '结构及土建材料') {
      if (selectedCategory.value.level2 === '土建') {
        res = await getMaterialEntryList(params);
      } else if (selectedCategory.value.level2 === '钢材') {
        res = await getMaterialPlateList(params);
      } else {
        res = await getMaterialEntryList(params);
      }
    } else {
      res = await getMaterialEntryList(params);
    }

    if (res.data.code === 200) {
      const rows = res.data.rows || [];
      if (listQuery.value.pageNum === 1) {
        listData.value = rows;
      } else {
        listData.value.push(...rows);
      }

      const total = res.data.total || 0;
      listFinished.value = listData.value.length >= total;
    } else {
      listError.value = true;
    }
  } catch (error) {
    console.error('获取列表数据失败:', error);
    listError.value = true;
  } finally {
    listLoading.value = false;
  }
};

// 加载更多列表数据
const loadMoreList = () => {
  if (listLoading.value) return;
  listQuery.value.pageNum++;
  fetchListData();
};

// 重置列表
const resetList = () => {
  listData.value = [];
  listQuery.value.pageNum = 1;
  listFinished.value = false;
  listError.value = false;
};

// 获取数量字段（不同接口字段名不同）
const getQuantity = item => {
  if (item.receivedQuantity !== undefined) {
    return item.receivedQuantity || '-';
  }
  if (item.quantity !== undefined) {
    return item.quantity || '-';
  }
  if (item.shipQuantity !== undefined) {
    return item.shipQuantity || '-';
  }
  return '-';
};

// 获取审核状态文本
const getAuditStatusText = status => {
  const statusMap = {
    0: '未提交',
    1: '已提交',
    2: '已报验',
    4: '已归档',
  };
  return statusMap[status] || '-';
};

// 获取审核状态标签类型
const getAuditStatusType = status => {
  const typeMap = {
    0: 'default',
    1: 'warning',
    2: 'success',
    4: 'danger',
  };
  return typeMap[status] || 'default';
};

// 获取图标颜色类
const getIconClass = index => {
  const classes = ['icon-blue', 'icon-purple', 'icon-green', 'icon-orange'];
  return classes[index % classes.length];
};

// 获取图标名称
const getIconName = index => {
  const icons = ['orders-o', 'cluster-o', 'gift-o', 'bag-o', 'shop-o', 'todo-list-o'];
  return icons[index % icons.length];
};

onMounted(() => {
  initData();
  fetchCategoryTree();
});

watch(activeSection, async () => {
  await fetchTrendData(activeSection.value);
  updateCharts();
  // 如果弹窗打开且已有选中分类，重新查询列表
  if (detailVisible.value && selectedCategory.value.level1) {
    resetList();
    fetchListData();
  }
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

  .cascade-field {
    display: flex;
    align-items: center;
    background: #fff;
    border-radius: 8px;
    padding: 12px 16px;
    margin-bottom: 12px;

    .cascade-label {
      font-size: 14px;
      color: #333;
      margin-right: 12px;
    }

    .cascade-value {
      flex: 1;
      font-size: 14px;
      color: #999;
      text-align: right;
    }

    .cascade-arrow {
      margin-left: 8px;
      color: #999;
    }

    .cascade-clear {
      margin-left: 8px;
      color: #ccc;
    }
  }

  .list-wrapper {
    .card-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .material-card {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      background: #ffffff;
      border-radius: 16px;
      padding: 14px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);

      .card-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border-radius: 10px;
        flex-shrink: 0;

        &.icon-blue {
          background: linear-gradient(135deg, #e6f0ff 0%, #cce0ff 100%);
          color: #0059ff;
        }

        &.icon-purple {
          background: linear-gradient(135deg, #f3e8ff 0%, #e4d4ff 100%);
          color: #8b5cf6;
        }

        &.icon-green {
          background: linear-gradient(135deg, #e6f9f0 0%, #ccf5e2 100%);
          color: #22c55e;
        }

        &.icon-orange {
          background: linear-gradient(135deg, #fff4e6 0%, #ffe4c4 100%);
          color: #f97316;
        }
      }

      .card-content {
        flex: 1;
        min-width: 0;

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;

          .material-name {
            font-size: 15px;
            font-weight: 500;
            color: #1a1a1a;
          }
        }

        .card-info {
          display: flex;
          gap: 12px;

          .info-item {
            display: flex;
            align-items: center;
            gap: 4px;
            font-size: 12px;
            min-width: 0;

            &:first-child {
              flex: 1;
            }

            .info-label {
              color: #999;
              flex-shrink: 0;
            }

            .info-value {
              color: #555;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

            &.highlight {
              .info-label {
                color: #0059ff;
              }
              .info-value {
                color: #0059ff;
                font-weight: 500;
              }
            }
          }
        }
      }
    }

    .empty-tip {
      padding: 40px 0;
    }
  }
}

.material-list-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 8px;
  cursor: pointer;

  .item-left {
    display: flex;
    align-items: center;

    .item-icon {
      font-size: 20px;
      color: #0f3460;
      margin-right: 10px;

      &.secondary {
        color: #165dff;
      }
    }

    .item-name {
      font-size: 15px;
      color: #333;
    }
  }

  .item-arrow {
    font-size: 14px;
    color: #999;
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

.item-detail-popup {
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
    border-bottom: 1px solid #f0f0f0;

    .popup-title {
      font-size: 17px;
      font-weight: 600;
      color: #1a1a1a;
      margin: 0;
    }

    .popup-close {
      font-size: 22px;
      color: #999;
      cursor: pointer;
    }
  }

  .popup-content {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
  }

  .ios18-container {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .ios18-card {
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

    .card-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 14px 16px;
      background: rgba(248, 249, 251, 0.8);
      border-bottom: 1px solid rgba(0, 0, 0, 0.04);

      .card-icon {
        font-size: 16px;
        color: #0059ff;
      }

      .card-title {
        font-size: 14px;
        font-weight: 600;
        color: #1a1a1a;
      }
    }

    .card-body {
      .field-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 13px 16px;
        border-bottom: 1px solid rgba(0, 0, 0, 0.04);

        &:last-child {
          border-bottom: none;
        }

        .field-label {
          font-size: 14px;
          color: #666;
          flex-shrink: 0;
        }

        .field-value {
          font-size: 14px;
          color: #1a1a1a;
          text-align: right;
          max-width: 55%;
          word-break: break-all;

          &.primary {
            color: #0059ff;
            font-weight: 500;
          }

          &.status-default {
            color: #999;
          }

          &.status-warning {
            color: #ff9f1c;
          }

          &.status-success {
            color: #22c55e;
          }

          &.status-danger {
            color: #f87171;
          }
        }
      }
    }
  }
}

.file-field-row {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  padding: 13px 16px;
  width: 100%;
  box-sizing: border-box;

  > .field-label {
    align-self: flex-start;
    margin-bottom: 8px;
    width: auto;
    max-width: none;
  }

  > .file-list {
    align-self: flex-start;
    width: auto;
    max-width: 100%;
  }

  .file-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .file-link {
    display: flex;
    align-items: center;
    gap: 4px;
    color: #3c9cff;
    font-size: 13px;
    padding: 4px 8px;
    background: #f0f5ff;
    border-radius: 6px;
    cursor: pointer;

    &.file-img {
      color: #00b07c;
      background: #e6faf4;
    }
  }
}

/* PDF预览样式 */
.pdf-preview-page {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #1a1a1a;
}

.pdf-preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 48px;
  padding: 0 16px;
  background: #2a2a2a;
  flex-shrink: 0;

  .pdf-preview-title {
    font-size: 16px;
    color: #fff;
    font-weight: 600;
  }

  .pdf-preview-pageinfo {
    font-size: 14px;
    color: #aaa;
  }

  .pdf-preview-close {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    background: #ee4444;
    border-radius: 50%;
  }
}

.pdf-preview-body {
  flex: 1;
  overflow: auto;
  display: flex;
  justify-content: center;
  padding: 0;

  canvas {
    width: 100%;
    height: auto;
    display: block;
  }
}

.pdf-preview-footer {
  display: flex;
  justify-content: space-between;
  padding: 12px 24px;
  background: #2a2a2a;
  flex-shrink: 0;

  .pdf-preview-btn {
    font-size: 15px;
    color: #3c9cff;
    padding: 10px 24px;
    cursor: pointer;
    background: #3c9cff22;
    border-radius: 8px;
    min-width: 100px;
    text-align: center;

    &.disabled {
      color: #666;
      background: #333;
      cursor: not-allowed;
    }
  }
}
</style>
