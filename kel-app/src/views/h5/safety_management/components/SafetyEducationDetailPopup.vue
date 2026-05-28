<template>
  <van-popup
    :show="show"
    @update:show="$emit('update:show', $event)"
    position="right"
    :style="{ width: '100%', height: '100%', background: '#f0f2f5' }"
  >
    <div class="coloros-detail-page">
      <div class="coloros-nav">
        <div class="coloros-nav-left">
          <span class="coloros-back-btn" @click="$emit('update:show', false)"
            ><van-icon name="arrow-left" size="20"
          /></span>
        </div>
        <div class="coloros-nav-title">培训详情</div>
        <div class="coloros-nav-right" />
      </div>
      <div class="coloros-content">
        <van-loading v-if="loading" style="padding: 80px 0; text-align: center" />
        <template v-else>
          <div class="coloros-person-card">
            <div class="coloros-avatar">{{ (person.personName || '-').charAt(0) }}</div>
            <div class="coloros-person-name">{{ person.personName || '-' }}</div>
            <div class="coloros-person-meta">
              <span
                class="coloros-meta-item"
                :class="'coloros-meta-item--type-' + person.personType"
                >{{ getDictLabel(person_type, person.personType) }}</span
              >
              <span class="coloros-status-badge coloros-status-pass">{{
                getIosTrainingBadgeText(person.trainingStatus)
              }}</span>
            </div>
          </div>

          <div class="coloros-section">
            <div class="coloros-section-header">基本信息</div>
            <div class="coloros-card">
              <div class="coloros-row">
                <span class="coloros-row-label">培训记录编号</span
                ><span class="coloros-row-value coloros-row-value--blue">{{
                  person.trainingRecordNo || '-'
                }}</span>
              </div>
              <div class="coloros-row">
                <span class="coloros-row-label">性别</span
                ><span class="coloros-row-value">{{ person.gender || '-' }}</span>
              </div>
              <div class="coloros-row">
                <span class="coloros-row-label">年龄</span
                ><span class="coloros-row-value">{{ person.age || '-' }}</span>
              </div>
              <div class="coloros-row">
                <span class="coloros-row-label">联系电话</span
                ><span class="coloros-row-value coloros-row-value--blue">{{
                  person.phone || '-'
                }}</span>
              </div>
              <div class="coloros-row">
                <span class="coloros-row-label">工种</span
                ><span class="coloros-row-value">{{ person.workType || '-' }}</span>
              </div>
              <div class="coloros-row">
                <span class="coloros-row-label">所属标段</span
                ><span class="coloros-row-value">{{ person.section || '-' }}</span>
              </div>
            </div>
          </div>

          <div class="coloros-section">
            <div class="coloros-section-header">培训信息</div>
            <div class="coloros-card">
              <div class="coloros-row">
                <span class="coloros-row-label">培训类型</span
                ><span class="coloros-row-value">{{ person.trainingType || '-' }}</span>
              </div>
              <div class="coloros-row">
                <span class="coloros-row-label">培训时间</span
                ><span class="coloros-row-value coloros-row-value--sub">{{
                  person.trainingTime || '-'
                }}</span>
              </div>
              <div class="coloros-row">
                <span class="coloros-row-label">培训内容</span
                ><span class="coloros-row-value coloros-row-value--sub">{{
                  person.trainingContent || '-'
                }}</span>
              </div>
              <div class="coloros-row" v-if="trainingFiles.length">
                <span class="coloros-row-label">培训附件</span>
                <div class="file-list">
                  <span
                    v-for="(file, idx) in trainingFiles"
                    :key="idx"
                    @click="previewPdf(file.url)"
                    class="file-link"
                  >
                    <van-icon name="description" /> {{ file.fileName }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>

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
  </van-popup>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue';
import { showImagePreview } from 'vant';
import * as pdfjsLib from 'pdfjs-dist';
import { useDict } from '@/utils/dict';
import { getConstructionPersonInfo } from '@/api/safety';
import { getFileInfo } from '@/api/system';
import pdfWorker from 'pdfjs-dist/build/pdf.worker?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

const props = defineProps({
  show: Boolean,
  personId: { type: Number, default: null },
});

const emit = defineEmits(['update:show']);

const { person_type } = useDict('person_type');

const person = ref({});
const loading = ref(false);
const trainingFiles = ref([]);
const pdfContainerRef = ref(null);
const showPdfPreview = ref(false);
const pdfPageCount = ref(0);
const pdfCurrentPage = ref(1);
const pdfLoading = ref(false);
let pdfDoc = null;

const trainingFileIds = computed(() => {
  return person.value?.trainingFiles ? person.value.trainingFiles.split(',').filter(Boolean) : [];
});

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

const getDictLabel = (dictList, value) => {
  return dictList?.find(d => d.value === value)?.label || '-';
};

const getIosTrainingBadgeText = status => {
  if (['1', '3'].includes(status)) return '已培训';
  if (status === '2') return '不合格';
  return '未培训';
};

const fetchDetail = async data => {
  loading.value = true;
  person.value = {};
  trainingFiles.value = [];
  try {
    person.value = data || {};
    const trainingIds = trainingFileIds.value;
    if (trainingIds.length) {
      const results = await Promise.all(trainingIds.map(pid => getFileInfo(pid)));
      trainingFiles.value = results
        .filter(r => r.data?.code === 200)
        .map(r => ({
          id: r.data.data.id,
          url: r.data.data.url,
          fileName: r.data.data.originalFilename || r.data.data.fileName || '培训附件',
        }));
    }
  } catch (e) {
    console.error('获取培训详情失败', e);
  } finally {
    loading.value = false;
  }
};

defineExpose({ fetchDetail });
</script>

<style scoped>
.coloros-detail-page {
  height: 100%;
  display: flex;
  flex-direction: column;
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
  padding: 12px 0 32px;
}

.coloros-person-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px 16px;
  background: #fff;
  margin: 0 12px 12px;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.coloros-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: linear-gradient(135deg, #00d4a1, #00b07c);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 12px;
}

.coloros-person-name {
  font-size: 20px;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 12px;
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

.coloros-section {
  margin-bottom: 16px;
}

.coloros-section-header {
  font-size: 13px;
  color: #909090;
  padding: 0 16px 8px;
  font-weight: 400;
}

.coloros-card {
  background: #fff;
  margin: 0 12px;
  border-radius: 16px;
  padding: 4px 0;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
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
  color: #909090;
  flex-shrink: 0;
}

.coloros-row-value {
  font-size: 14px;
  color: #1a1a1a;
  font-weight: 500;
  text-align: right;
}

.coloros-row-value--blue {
  color: #3c9cff;
}

.coloros-row-value--sub {
  color: #6b7280;
  font-weight: 400;
}

.coloros-status-badge {
  font-size: 13px;
  padding: 3px 10px;
  border-radius: 6px;
}

.coloros-status-pass {
  background: #e6f0ff;
  color: #3c9cff;
}

.file-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.file-link {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #3c9cff;
  text-decoration: none;
  font-size: 14px;
  cursor: pointer;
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
}

.pdf-preview-close {
  order: 3;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: #ee4444;
  border-radius: 50%;
}

.pdf-preview-title {
  font-size: 16px;
  color: #fff;
  font-weight: 600;
}

.pdf-preview-pageinfo {
  font-size: 14px;
  color: #aaa;
  order: 2;
}

.pdf-preview-body {
  flex: 1;
  overflow: auto;
  display: flex;
  justify-content: center;
  padding: 0;
}

.pdf-preview-body canvas {
  width: 100%;
  height: auto;
  display: block;
}

.pdf-preview-footer {
  display: flex;
  justify-content: space-between;
  padding: 12px 24px;
  background: #2a2a2a;
  flex-shrink: 0;
}

.pdf-preview-btn {
  font-size: 15px;
  color: #3c9cff;
  padding: 10px 24px;
  cursor: pointer;
  background: #3c9cff22;
  border-radius: 8px;
  min-width: 100px;
  text-align: center;
}

.pdf-preview-btn.disabled {
  color: #666;
  background: #333;
  cursor: not-allowed;
}
</style>
