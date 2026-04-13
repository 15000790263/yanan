<template>
  <div class="material-page">
    <!-- 顶部导航 -->
    <van-nav-bar title="物资报验" left-arrow @click-left="onBack" />

    <!-- 统计区域 -->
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
          :class="{ active: activeStatus === '0' }"
          @click="handleStatusChange('0')"
        >
          <div class="stats-value pending">{{ stats.status0 }}</div>
          <div class="stats-label">未提交</div>
        </div>
        <div
          class="stats-item"
          :class="{ active: activeStatus === '1' }"
          @click="handleStatusChange('1')"
        >
          <div class="stats-value reviewing">{{ stats.status1 }}</div>
          <div class="stats-label">监理审核中</div>
        </div>
        <div
          class="stats-item"
          :class="{ active: activeStatus === '2' }"
          @click="handleStatusChange('2')"
        >
          <div class="stats-value approved">{{ stats.status2 }}</div>
          <div class="stats-label">审核合格</div>
        </div>
        <div
          class="stats-item"
          :class="{ active: activeStatus === '3' }"
          @click="handleStatusChange('3')"
        >
          <div class="stats-value rejected">{{ stats.status3 }}</div>
          <div class="stats-label">审核不合格</div>
        </div>
      </div>
    </div>

    <!-- 列表区域 -->
    <div class="list-section">
      <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
        <van-list
          v-model:loading="loading"
          :finished="finished"
          finished-text="没有更多了"
          @load="onLoad"
        >
          <div
            v-for="(item, index) in materialList"
            :key="item.id"
            class="material-card"
            :class="`status-${item.auditStatus}`"
            @click="handleViewDetail(item)"
          >
            <div class="card-status-bar"></div>
            <div class="card-content">
              <div class="card-top">
                <div class="card-index">{{ String(index + 1).padStart(2, '0') }}</div>
                <div class="material-name">{{ item.materialName }}</div>
                <div class="status-badge" :class="`badge-${item.auditStatus}`">
                  <van-icon :name="statusIcon[item.auditStatus]" size="10" />
                  <span>{{ statusLabel[item.auditStatus] }}</span>
                </div>
              </div>
              <div class="card-meta">
                <div class="meta-item">
                  <span class="meta-label">报验编号</span>
                  <span class="meta-value">{{ item.inspectionCode || '-' }}</span>
                </div>
                <div class="meta-divider"></div>
                <div class="meta-item">
                  <span class="meta-label">物资类型</span>
                  <span class="meta-value">{{ getMaterialTypeLabel(item.materialType) }}</span>
                </div>
              </div>
              <div class="card-footer">
                <div class="footer-item">
                  <van-icon name="clock-o" size="12" />
                  <span>{{ item.arrivalTime || '-' }}</span>
                </div>
                <div class="footer-user">
                  <van-icon name="user-o" size="12" />
                  <span>{{ item.createBy || '-' }}</span>
                </div>
              </div>
            </div>
          </div>
          <van-empty v-if="materialList.length === 0 && !loading" description="暂无物资报验记录" />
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
          :title="detailData?.materialName || '报验详情'"
          left-arrow
          @click-left="showDetail = false"
        />
        <div class="detail-content" v-if="detailData">
          <!-- 状态头卡 -->
          <div class="detail-header" :class="`header-${detailData.auditStatus}`">
            <div class="header-left">
              <div class="header-status" :class="`badge-${detailData.auditStatus}`">
                <van-icon :name="statusIcon[detailData.auditStatus]" size="14" />
                <span>{{ statusLabel[detailData.auditStatus] }}</span>
              </div>
              <div class="header-title">{{ detailData.materialName }}</div>
            </div>
          </div>

          <!-- 基本信息 -->
          <div class="detail-section">
            <div class="section-title">
              <van-icon name="info-o" size="14" />
              <span>基本信息</span>
            </div>
            <div class="info-grid">
              <div class="info-item">
                <div class="info-label">报验编号</div>
                <div class="info-value">{{ detailData.inspectionCode || '-' }}</div>
              </div>
              <div class="info-item">
                <div class="info-label">物资类型</div>
                <div class="info-value">{{ getMaterialTypeLabel(detailData.materialType) }}</div>
              </div>
              <div class="info-item">
                <div class="info-label">进场时间</div>
                <div class="info-value">{{ detailData.arrivalTime || '-' }}</div>
              </div>
              <div class="info-item">
                <div class="info-label">关联计划</div>
                <div class="info-value">{{ detailData.planName || '-' }}</div>
              </div>
              <div class="info-item full">
                <div class="info-label">创建时间</div>
                <div class="info-value">{{ detailData.createTime || '-' }}</div>
              </div>
            </div>
          </div>

          <!-- 报验说明 -->
          <div class="detail-section" v-if="detailData.remark">
            <div class="section-title">
              <van-icon name="description-o" size="14" />
              <span>报验说明</span>
            </div>
            <div class="remark-card">
              <div class="remark-text">{{ detailData.remark }}</div>
            </div>
          </div>

          <!-- 质量证明文件 -->
          <div class="detail-section" v-if="detailData.qualityDoc">
            <div class="section-title">
              <van-icon name="certificate" size="14" />
              <span>质量证明文件</span>
            </div>
            <div class="file-card">
              <div class="file-name">{{ detailData.qualityDoc }}</div>
            </div>
          </div>

          <!-- 进场照片 -->
          <div class="detail-section" v-if="attachmentUrls.length > 0">
            <div class="section-title">
              <van-icon name="photograph-o" size="14" />
              <span>进场照片 ({{ attachmentUrls.length }})</span>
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

          <!-- 审核信息 -->
          <div class="detail-section" v-if="detailData.auditTime">
            <div class="section-title">
              <van-icon name="checked" size="14" />
              <span>审核信息</span>
            </div>
            <div class="info-grid">
              <div class="info-item">
                <div class="info-label">审核人</div>
                <div class="info-value">{{ detailData.auditUser || '-' }}</div>
              </div>
              <div class="info-item">
                <div class="info-label">审核时间</div>
                <div class="info-value">{{ detailData.auditTime || '-' }}</div>
              </div>
              <div class="info-item full">
                <div class="info-label">审核意见</div>
                <div class="info-value">{{ detailData.auditComment || '-' }}</div>
              </div>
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
import { useRouter } from 'vue-router';
import { getMaterialList, getMaterialDetail, getMaterialPlanDetail } from '@/api/material';
import { getFileInfo } from '@/api/system';
import { useDict } from '@/utils/dict';

defineOptions({
  name: 'MaterialIndex',
});

const router = useRouter();

// 物资类型字典
const { supplies_type } = useDict('supplies_type');

// 获取物资类型标签
function getMaterialTypeLabel(value) {
  if (!value && value !== 0) return '-';
  const item = supplies_type.value.find(p => String(p.value) === String(value));
  return item ? item.label : value;
}

// 统计
const stats = reactive({
  all: 0,
  status0: 0,
  status1: 0,
  status2: 0,
  status3: 0,
});

// 状态
const activeStatus = ref('');
const statusLabel = { 0: '未提交', 1: '监理审核中', 2: '审核合格', 3: '审核不合格' };
const statusIcon = { 0: 'clock-o', 1: 'search', 2: 'checked', 3: 'close' };

// 列表数据
const materialList = ref([]);
const loading = ref(false);
const finished = ref(false);
const refreshing = ref(false);
const pageNum = ref(1);
const pageSize = 10;

// 详情数据
const showDetail = ref(false);
const detailData = ref(null);
const attachmentUrls = ref([]);

// 返回
function onBack() {
  router.back();
}

// 获取列表
async function fetchList() {
  try {
    const params = {
      pageNum: pageNum.value,
      pageSize: pageSize,
    };
    if (activeStatus.value !== '') {
      params.auditStatus = activeStatus.value;
    }
    const { data: res } = await getMaterialList(params);
    loading.value = false;
    refreshing.value = false;
    if (res.code === 200) {
      const newList = res.rows || [];
      if (pageNum.value === 1) {
        materialList.value = newList;
      } else {
        materialList.value.push(...newList);
      }
      // 更新统计
      if (pageNum.value === 1) {
        stats.all = res.total || 0;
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
  materialList.value = [];
  onLoad();
}

// 查看详情
async function handleViewDetail(item) {
  showDetail.value = true;
  detailData.value = null;
  attachmentUrls.value = [];
  try {
    const { data: res } = await getMaterialDetail(item.id);
    if (res.code === 200 && res.data) {
      detailData.value = res.data;
      // 处理进场照片
      if (res.data.arrivalPhoto) {
        const photoIds = res.data.arrivalPhoto.split(',').filter(Boolean);
        const urls = await Promise.all(
          photoIds.map(async (id) => {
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
      // 获取关联计划名称
      if (res.data.planId) {
        try {
          const planRes = await getMaterialPlanDetail(res.data.planId);
          if (planRes.data.code === 200 && planRes.data.data) {
            detailData.value.planName = planRes.data.data.materialName;
          }
        } catch {
          // 忽略计划详情获取失败
        }
      }
    }
  } catch (error) {
    showToast('获取详情失败');
  }
}
</script>

<style scoped lang="less">
.material-page {
  height: 100vh;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
}

// 统计
.stats-section {
  padding: 12px 16px 8px;
  background: #fff;
  flex-shrink: 0;
}

.stats-scroll {
  display: flex;
  gap: 6px;
  overflow-x: auto;
  padding-bottom: 8px;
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
  min-width: 48px;
  padding: 8px 12px;
  border-radius: 8px;
  background: #f5f5f5;
  cursor: pointer;

  .stats-value {
    font-size: 22px;
    font-weight: 700;
    line-height: 1.2;
    color: #333;
  }

  .stats-label {
    font-size: 11px;
    color: #999;
    margin-top: 2px;
    white-space: nowrap;
  }

  &.active {
    background: #ff6700;

    .stats-value,
    .stats-label {
      color: #fff;
    }
  }

  .pending {
    color: #999;
  }

  .reviewing {
    color: #ff9800;
  }

  .approved {
    color: #07c160;
  }

  .rejected {
    color: #f44;
  }
}

// 列表
.list-section {
  flex: 1;
  padding: 14px 16px 16px;
  overflow-y: auto;
}

.material-card {
  position: relative;
  display: flex;
  background: #fff;
  border-radius: 14px;
  margin-bottom: 14px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04);
  transition: box-shadow 0.25s ease, transform 0.25s ease;

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1), 0 2px 6px rgba(0, 0, 0, 0.06);
  }

  &:active {
    transform: scale(0.985);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  }

  .card-status-bar {
    width: 5px;
    flex-shrink: 0;
    background: #d9d9d9;
  }

  &.status-0 .card-status-bar { background: linear-gradient(180deg, #d9d9d9, #c0c0c0); }
  &.status-1 .card-status-bar { background: linear-gradient(180deg, #ff9800, #f08800); }
  &.status-2 .card-status-bar { background: linear-gradient(180deg, #07c160, #05a050); }
  &.status-3 .card-status-bar { background: linear-gradient(180deg, #f44, #d93030); }

  .card-content {
    flex: 1;
    padding: 14px 14px 12px;
    min-width: 0;
  }

  .card-top {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 10px;
  }

  .card-index {
    width: 22px;
    height: 22px;
    background: #f0f0f0;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    font-weight: 700;
    color: #999;
    flex-shrink: 0;
    margin-top: 1px;
    font-family: 'Courier New', monospace;
  }

  .material-name {
    font-size: 15px;
    font-weight: 600;
    color: #1a1a1a;
    line-height: 1.4;
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  .status-badge {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    padding: 3px 8px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    flex-shrink: 0;

    &.badge-0 {
      background: #f5f5f5;
      color: #999;
    }
    &.badge-1 {
      background: #fff8e6;
      color: #ff9800;
    }
    &.badge-2 {
      background: #e8fdf0;
      color: #07c160;
    }
    &.badge-3 {
      background: #fff0f0;
      color: #f44;
    }
  }

  .card-meta {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
    padding: 8px 10px;
    background: linear-gradient(135deg, #fafafa, #f3f3f3);
    border-radius: 8px;
    border: 1px solid #f0f0f0;
  }

  .meta-item {
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1;
    min-width: 0;
  }

  .meta-label {
    font-size: 10px;
    color: #b0b0b0;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-weight: 600;
  }

  .meta-value {
    font-size: 12px;
    color: #333;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .meta-divider {
    width: 1px;
    height: 28px;
    background: linear-gradient(180deg, transparent, #e5e5e5, transparent);
    flex-shrink: 0;
  }

  .card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 11px;
    color: #999;
  }

  .footer-item,
  .footer-user {
    display: flex;
    align-items: center;
    gap: 4px;
  }
}

// 详情弹窗
.detail-popup {
  height: 100%;
  background: #f2f2f2;
  display: flex;
  flex-direction: column;

  :deep(.van-nav-bar) {
    flex-shrink: 0;
    background: #fff;
  }

  :deep(.van-nav-bar__title) {
    font-weight: 600;
    color: #1a1a1a;
  }

  .detail-content {
    flex: 1;
    overflow-y: auto;
    padding: 14px 16px 24px;
  }
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  background: #fff;
  border-radius: 14px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  border-left: 5px solid #d9d9d9;

  &.header-0 { border-left-color: #d9d9d9; }
  &.header-1 { border-left-color: #ff9800; }
  &.header-2 { border-left-color: #07c160; }
  &.header-3 { border-left-color: #f44; }

  .header-left {
    flex: 1;
    min-width: 0;
  }

  .header-status {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    margin-bottom: 8px;

    &.badge-0 { background: #f5f5f5; color: #999; }
    &.badge-1 { background: #fff8e6; color: #ff9800; }
    &.badge-2 { background: #e8fdf0; color: #07c160; }
    &.badge-3 { background: #fff0f0; color: #f44; }
  }

  .header-title {
    font-size: 16px;
    font-weight: 700;
    color: #1a1a1a;
    line-height: 1.4;
  }
}

.detail-section {
  margin-bottom: 12px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  font-weight: 700;
  color: #666;
  margin-bottom: 8px;
  padding: 0 2px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.info-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  background: #fff;
  border-radius: 14px;
  padding: 14px 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

  .info-item {
    width: calc(50% - 4px);

    &.full {
      width: 100%;
    }

    .info-label {
      font-size: 10px;
      color: #b0b0b0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 600;
      margin-bottom: 4px;
    }

    .info-value {
      font-size: 13px;
      color: #333;
      font-weight: 500;
      line-height: 1.4;
    }
  }
}

.remark-card {
  background: #fff;
  border-radius: 14px;
  padding: 14px 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

  .remark-text {
    font-size: 13px;
    color: #666;
    line-height: 1.6;
  }
}

.file-card {
  background: #fff;
  border-radius: 14px;
  padding: 14px 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

  .file-name {
    font-size: 13px;
    color: #333;
    line-height: 1.4;
    word-break: break-all;
  }
}

.attachment-grid {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;

  .attachment-img {
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  }
}
</style>
