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
        <div class="coloros-nav-title">人员详情</div>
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
            </div>
          </div>

          <div class="coloros-section">
            <div class="coloros-section-header">基本信息</div>
            <div class="coloros-card">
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
            <div class="coloros-section-header">证件信息</div>
            <div class="coloros-card">
              <div class="coloros-row">
                <span class="coloros-row-label">证件名称</span
                ><span class="coloros-row-value">{{ person.certName || '-' }}</span>
              </div>
              <div class="coloros-row">
                <span class="coloros-row-label">证件编号</span
                ><span class="coloros-row-value coloros-row-value--blue">{{
                  person.certCode || '-'
                }}</span>
              </div>
              <div class="coloros-row">
                <span class="coloros-row-label">发证机关</span
                ><span class="coloros-row-value coloros-row-value--sub">{{
                  person.certIssuingAuthority || '-'
                }}</span>
              </div>
              <div class="coloros-row">
                <span class="coloros-row-label">有效期至</span
                ><span class="coloros-row-value coloros-row-value--sub">{{
                  person.certValidDate || '-'
                }}</span>
              </div>
            </div>
          </div>

          <div class="coloros-section">
            <div class="coloros-section-header">进出场信息</div>
            <div class="coloros-card">
              <div class="coloros-row">
                <span class="coloros-row-label">进场时间</span
                ><span class="coloros-row-value coloros-row-value--sub">{{
                  person.entryTime || '-'
                }}</span>
              </div>
              <div class="coloros-row">
                <span class="coloros-row-label">离场时间</span
                ><span class="coloros-row-value coloros-row-value--sub">{{
                  person.exitTime || '-'
                }}</span>
              </div>
            </div>
          </div>

          <div class="coloros-section">
            <div class="coloros-section-header">证件照片</div>
            <div class="coloros-card">
              <div class="photo-list" v-if="photoFiles.length">
                <img
                  v-for="(file, idx) in photoFiles"
                  :key="idx"
                  :src="file.url || ''"
                  class="photo-thumb"
                  @click="previewPhoto(idx)"
                />
              </div>
              <div v-else class="coloros-row">
                <span class="coloros-row-value" style="color: #909090">暂无证件照片</span>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { ref, computed } from 'vue';
import { showImagePreview } from 'vant';
import { useDict } from '@/utils/dict';
import { getConstructionPersonInfo } from '@/api/safety';
import { getFileInfo } from '@/api/system';

const props = defineProps({
  show: Boolean,
  personId: { type: Number, default: null },
});

const emit = defineEmits(['update:show']);

const { person_type } = useDict('person_type');

const person = ref({});
const loading = ref(false);
const photoFiles = ref([]);

const photoFileIds = computed(() => {
  return person.value?.photoFile ? person.value.photoFile.split(',').filter(Boolean) : [];
});

const previewPhoto = index => {
  if (!photoFiles.value.length) return;
  const urls = photoFiles.value.map(f => f.url).filter(Boolean);
  showImagePreview({ images: urls, startPosition: index });
};

const getDictLabel = (dictList, value) => {
  return dictList?.find(d => d.value === value)?.label || '-';
};

const fetchDetail = async id => {
  loading.value = true;
  person.value = {};
  photoFiles.value = [];
  try {
    const res = await getConstructionPersonInfo(id);
    if (res.data.code === 200) {
      person.value = res.data.data || {};
      const ids = photoFileIds.value;
      if (ids.length) {
        const results = await Promise.all(ids.map(pid => getFileInfo(pid)));
        photoFiles.value = results
          .filter(r => r.data?.code === 200)
          .map(r => ({
            id: r.data.data.id,
            url: r.data.data.url,
            fileName: r.data.data.originalFilename || r.data.data.fileName || '证件照片',
          }));
      }
    }
  } catch (e) {
    console.error('获取人员详情失败', e);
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

.ios7-row-value--green {
  color: #00b07c;
}
.ios7-row-value--red {
  color: #ff4444;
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

.photo-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 12px 16px;
}

.photo-thumb {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  cursor: pointer;
  background: #f5f5f5;
}

</style>
