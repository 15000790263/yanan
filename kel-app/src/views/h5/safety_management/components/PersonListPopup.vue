<template>
  <van-popup
    :show="show"
    @update:show="$emit('update:show', $event)"
    position="right"
    :style="{ width: '100%', height: '100%', background: '#f0f2f5' }"
  >
    <div class="person-list-popup">
      <div class="coloros-popup-header">
        <span class="coloros-back-btn" @click="$emit('update:show', false)"
          ><van-icon name="arrow-left" size="20"
        /></span>
        <span class="coloros-popup-title">{{ title }}</span>
        <div style="width: 52px" />
      </div>
      <div class="section-filter">
        <span
          v-for="sec in sectionList"
          :key="sec"
          class="section-btn"
          :class="{ active: selectedSection === sec }"
          @click="toggleSection(sec)"
        >{{ sec }}</span>
      </div>
      <van-list
        ref="listRef"
        :finished="finished"
        finished-text="没有更多了"
        :loading="loading"
        @load="onLoad"
        class="person-van-list"
      >
        <div
          v-for="item in list"
          :key="item.id"
          class="coloros-card"
          @click="$emit('detail-open', item)"
        >
          <div class="coloros-card-body">
            <div class="coloros-card-avatar" :class="'avatar-type-' + item.personType">
              {{ (item.personName || '-').charAt(0) }}
            </div>
            <div class="coloros-card-left">
              <div class="coloros-card-name">{{ item.personName || '-' }}</div>
              <div class="coloros-card-info">
                <span class="coloros-tag" :class="'coloros-tag-type-' + item.personType">{{
                  getDictLabel(person_type, item.personType)
                }}</span>
                <span class="coloros-sep">|</span>
                <span class="coloros-work">{{ item.workType || '-' }}</span>
              </div>
              <div class="coloros-card-section">
                <van-icon name="location-o" size="11" />{{ item.section || '-' }}
              </div>
            </div>
            <div class="coloros-card-right">
              <span
                v-if="showEntryStatus"
                class="coloros-status-badge"
                :class="
                  item.entryStatus === '0' ? 'coloros-status-leaved' : 'coloros-status-active'
                "
                >{{ item.entryStatus === '0' ? '离场' : '进场' }}</span
              >
            </div>
          </div>
          <div class="coloros-card-arrow"><van-icon name="arrow" size="14" /></div>
        </div>
      </van-list>
    </div>
  </van-popup>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue';
import { useDict } from '@/utils/dict';
import { listConstructionPerson } from '@/api/safety';

const props = defineProps({
  show: Boolean,
  title: { type: String, default: '人员列表' },
  entryStatus: { type: String, default: undefined },
  showEntryStatus: { type: Boolean, default: true },
});

const emit = defineEmits(['update:show', 'detail-open']);

watch(
  () => props.show,
  async val => {
    if (val) {
      reset();
      await nextTick();
      loadList();
    }
  }
);

const { person_type } = useDict('person_type');

const list = ref([]);
const loading = ref(false);
const finished = ref(false);
const pageNum = ref(1);
const pageSize = ref(10);
const listRef = ref(null);
const total = ref(0);
const sectionList = ['一标段', '二标段', '三标段'];
const selectedSection = ref('');

const getDictLabel = (dictList, value) => {
  return dictList?.find(d => d.value === value)?.label || '-';
};

const toggleSection = sec => {
  if (selectedSection.value === sec) {
    selectedSection.value = '';
  } else {
    selectedSection.value = sec;
  }
  reset();
  loadList();
};

const loadList = async () => {
  if (finished.value) return;
  loading.value = true;
  try {
    const query = { pageNum: pageNum.value, pageSize: pageSize.value };
    if (props.entryStatus !== undefined) query.entryStatus = props.entryStatus;
    if (selectedSection.value) query.section = selectedSection.value;
    const res = await listConstructionPerson(query);
    if (res.data.code === 200) {
      const rows = res.data.rows || [];
      if (pageNum.value === 1) {
        list.value = rows;
      } else {
        list.value.push(...rows);
      }
      total.value = res.data.total || 0;
      if (list.value.length >= total.value) {
        finished.value = true;
      } else {
        pageNum.value++;
      }
    }
  } catch (e) {
    console.error('获取人员列表失败', e);
  } finally {
    loading.value = false;
  }
};

const onLoad = () => {
  if (loading.value || finished.value) return;
  loadList();
};

const reset = () => {
  list.value = [];
  pageNum.value = 1;
  finished.value = false;
  total.value = 0;
  loadList();
};

defineExpose({ total, reset });
</script>

<style scoped>
.person-list-popup {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f0f2f5;
  overflow-y: auto;
}

.section-filter {
  display: flex;
  gap: 8px;
  padding: 10px 12px;
  background: #fff;
  flex-shrink: 0;
  position: sticky;
  top: 48px;
  z-index: 9;
}

.section-btn {
  flex: 1;
  height: 32px;
  line-height: 32px;
  text-align: center;
  font-size: 13px;
  color: #666;
  background: #f5f5f5;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s;
}

.section-btn.active {
  color: #fff;
  background: #00b07c;
}

.coloros-popup-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 12px;
  height: 48px;
  background: #fff;
  flex-shrink: 0;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
  position: sticky;
  top: 0;
  z-index: 10;
}

.coloros-popup-title {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
  flex: 1;
  text-align: center;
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

.person-van-list {
  flex: 1;
  padding: 10px 0;
}

.coloros-card {
  position: relative;
  background: #fff;
  margin: 0 12px 10px 12px;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  cursor: pointer;
  transition:
    transform 0.15s,
    box-shadow 0.15s;
}

.coloros-card:active {
  transform: scale(0.98);
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.1);
}

.coloros-card-avatar {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 600;
  color: #fff;
}

.avatar-type-1 {
  background: linear-gradient(135deg, #7c3aed, #9f6dff);
}
.avatar-type-2 {
  background: linear-gradient(135deg, #00b07c, #00d4a1);
}
.avatar-type-3 {
  background: linear-gradient(135deg, #ff7a35, #ffa060);
}

.coloros-card-body {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 14px 14px 68px;
  padding-right: 36px;
}

.coloros-card-left {
  flex: 1;
  min-width: 0;
}

.coloros-card-name {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 8px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.coloros-card-info {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 6px;
}

.coloros-tag {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 6px;
  font-weight: 400;
}

.coloros-tag-type-1 {
  background: #ede9fe;
  color: #7c3aed;
}
.coloros-tag-type-2 {
  background: #e6faf4;
  color: #00b07c;
}
.coloros-tag-type-3 {
  background: #fff3e8;
  color: #ff7a35;
}

.coloros-sep {
  color: #d0d0d0;
  font-size: 11px;
}

.coloros-work {
  font-size: 12px;
  color: #909090;
}

.coloros-card-section {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 12px;
  color: #c0c0c0;
}

.coloros-card-right {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.coloros-card-arrow {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: #c0c0c0;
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
</style>
