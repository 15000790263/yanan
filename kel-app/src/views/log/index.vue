<template>
  <div class="construction-log">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-info">
        <p class="page-date">{{ currentDate }}</p>
      </div>

      <div class="header-weather" v-if="logData.weather">
        <van-icon :name="getWeatherIcon()" class="weather-icon" />
        <span class="weather-text">{{ logData.weather }}</span>
      </div>

      <div class="history-btn" @click="$router.push('/log/history')">历史记录</div>
    </div>

    <!-- 基本信息 -->
    <div class="info-section">
      <div class="section-title">
        <div class="title-icon">
          <van-icon name="info-o" />
        </div>
        <span>基本信息</span>
      </div>
      <div class="info-card">
        <van-cell-group>
          <van-field
            v-model="logData.projectName"
            label="项目名称"
            placeholder="请选择进度计划"
            readonly
          />
          <van-field v-model="logData.weather" label="天气" readonly />
          <van-field v-model="logData.section" label="标段" readonly />
        </van-cell-group>
      </div>
    </div>

    <!-- 今日施工内容 -->
    <div class="work-section">
      <div class="section-title">
        <div class="title-icon">
          <van-icon name="orders-o" />
        </div>
        <span>今日施工内容</span>
        <van-button
          size="small"
          type="primary"
          plain
          hairline
          round
          @click="openAddProcessPopup('today')"
        >
          <van-icon name="plus" />
          添加
        </van-button>
      </div>
      <div class="work-card">
        <van-collapse v-model="collapseActive" class="process-collapse">
          <van-collapse-item
            v-for="(process, index) in logData.processes"
            :key="index"
            :name="index"
          >
            <template #title>
              <div class="collapse-title">
                <div class="process-parent" v-if="process.level1Process || process.level2Process">
                  <!-- <span v-if="process.level1Process">{{ process.level1Process }}</span>
                  <span v-if="process.level1Process && process.level2Process"> / </span>
                  <span v-if="process.level2Process">{{ process.level2Process }}</span> -->
                  <span v-if="process.level3Process">{{
                    process.level1Process + ' / ' + process.level2Process
                  }}</span>
                  <span v-else-if="process.level2Process">{{ process.level1Process }}</span>
                </div>
                <div class="process-main">
                  <span v-if="process.level3Process">{{ process.level3Process }}</span>
                  <span v-else-if="process.level2Process">{{ process.level2Process }}</span>
                  <span v-else-if="process.level1Process">{{ process.level1Process }}</span>
                  <span class="completion-rate" v-if="process.completionRate">
                    ({{ process.completionRate }}%)
                  </span>
                </div>
              </div>
            </template>
            <div class="collapse-content">
              <van-field
                v-model="process.todayContent"
                label="完成内容"
                placeholder="描述今日完成情况"
                type="textarea"
                rows="2"
                autosize
              />
              <van-field
                v-model="process.cumulativeProgress"
                label="累计进度"
                placeholder="0-100"
                type="number"
                :min="0"
                :max="100"
                @blur="
                  () => {
                    if (process?.cumulativeProgress <= process?.completionRate ?? 0)
                      process.cumulativeProgress = process?.completionRate ?? 0;
                    if (process?.cumulativeProgress > 100) process.cumulativeProgress = 100;
                  }
                "
              >
                <template #right-icon>
                  <span class="progress-unit">%</span>
                </template>
              </van-field>
              <van-field
                v-model="process.problems"
                label="存在问题"
                placeholder="请输入存在问题"
                type="textarea"
                rows="2"
                autosize
              />
              <!-- 附件上传 -->
              <van-field label="附件" class="attachment-field">
                <template #input>
                  <div class="attachment-area">
                    <div
                      v-for="(file, fileIndex) in process.attachmentFiles"
                      :key="fileIndex"
                      class="preview-item"
                    >
                      <img v-if="file.url" :src="file.url" @click="previewImage(file.url)" />
                      <img
                        v-else-if="file.blobUrl"
                        :src="file.blobUrl"
                        @click="previewImage(file.blobUrl)"
                      />
                      <van-icon
                        name="cross"
                        class="preview-delete"
                        @click.stop="removeAttachment(process, fileIndex)"
                      />
                    </div>
                    <div class="attachment-content" @click="handleAddAttachment(process)">
                      <van-icon name="photograph" class="upload-icon" />
                      <!-- <span class="attachment-count">{{
                        process.attachmentFiles?.length || 0
                      }}</span> -->
                    </div>
                  </div>
                </template>
              </van-field>
            </div>
          </van-collapse-item>
        </van-collapse>
      </div>
    </div>

    <!-- 工序选择弹窗 -->
    <van-popup v-model:show="showProcessPicker" position="bottom" round>
      <van-cascader
        v-model="cascaderValue"
        title="选择工序"
        :options="processCascaderOptions"
        :placeholder="processCascaderOptions.length === 0 ? '请先选择标段获取工序' : '请选择工序'"
        closeable
        @close="showProcessPicker = false"
        @finish="handleProcessCascaderFinish"
      />
    </van-popup>

    <!-- 明日计划 -->
    <div class="plan-section">
      <div class="section-title">
        <div class="title-icon">
          <van-icon name="calendar-o" />
        </div>
        <span>明日施工计划</span>
        <van-button
          size="small"
          type="primary"
          plain
          hairline
          round
          @click="openAddProcessPopup('tomorrow')"
        >
          <van-icon name="plus" />
          添加
        </van-button>
      </div>
      <div class="plan-card">
        <div v-if="logData.plans.length === 0" class="empty-process">
          <van-empty class="!p-0" description="暂无明日计划" />
        </div>
        <van-collapse v-else v-model="planCollapseActive" class="process-collapse">
          <van-collapse-item v-for="(plan, index) in logData.plans" :key="index" :name="index">
            <template #title>
              <div class="collapse-title">
                <div class="process-parent" v-if="plan.level1Process || plan.level2Process">
                  <!-- <span v-if="plan.level1Process">{{ plan.level1Process }}</span>
                  <span v-if="plan.level1Process && plan.level2Process"> / </span>
                  <span v-if="plan.level2Process">{{ plan.level2Process }}</span> -->

                  <span v-if="plan.level3Process">{{
                    plan.level1Process + ' / ' + plan.level2Process
                  }}</span>
                  <span v-else-if="plan.level2Process">{{ plan.level1Process }}</span>
                </div>
                <div class="process-main">
                  <span v-if="plan.level3Process">{{ plan.level3Process }}</span>
                  <span v-else-if="plan.level2Process">{{ plan.level2Process }}</span>
                  <span v-else-if="plan.level1Process">{{ plan.level1Process }}</span>
                  <span v-else>请选择工序</span>
                  <span class="completion-rate" v-if="plan.completionRate">
                    ({{ plan.completionRate }}%)
                  </span>
                </div>
              </div>
            </template>
            <div class="collapse-content">
              <van-field
                v-model="plan.content"
                label="明日计划"
                placeholder="描述明日施工计划"
                type="textarea"
                rows="2"
                autosize
              />
              <van-field
                v-model="plan.progress"
                label="累计进度"
                placeholder="0-100"
                type="number"
                :min="0"
                :max="100"
                @blur="
                  () => {
                    if (plan?.progress <= plan?.completionRate ?? 0)
                      plan.progress = plan?.completionRate ?? 0;
                    if (plan?.progress > 100) plan.progress = 100;
                  }
                "
              >
                <template #right-icon>
                  <span class="progress-unit">%</span>
                </template>
              </van-field>
            </div>
          </van-collapse-item>
        </van-collapse>
      </div>
    </div>

    <!-- 添加工序弹窗 -->
    <van-popup
      v-model:show="showAddProcessPopup"
      position="bottom"
      round
      :style="{ height: '70%' }"
    >
      <div class="add-process-popup">
        <div class="popup-header">
          <span>添加工序</span>
          <van-icon name="cross" @click="showAddProcessPopup = false" />
        </div>
        <div class="popup-search">
          <van-search
            v-model="searchProcessName"
            placeholder="输入工序名称搜索"
            show-action
            @search="handleSearchProcess"
          >
            <template #action>
              <div @click="handleSearchProcess">
                <van-icon name="search" />
              </div>
            </template>
          </van-search>
        </div>
        <div class="popup-content">
          <van-checkbox-group v-model="selectedProcessNames">
            <div
              v-for="item in searchProcessList"
              :key="item.processNo || item.name"
              class="search-process-item"
            >
              <van-checkbox :name="item.fullName" shape="square">
                <div class="process-item-info">
                  <div class="process-parent" v-if="item.level1Name || item.level2Name">
                    <!-- {{ item.level1Name }}
                    <span v-if="item.level2Name"> / {{ item.level2Name }}</span> -->
                    <span v-if="item.level3Name">{{
                      item.level1Name + ' / ' + item.level2Name
                    }}</span>
                    <span v-else-if="item.level2Name">{{ item.level1Name }}</span>
                  </div>
                  <div class="process-main">
                    {{ item.level3Name || item.level2Name || item.level1Name }}
                    <span class="completion-rate" v-if="item.completionRate">
                      ({{ item.completionRate }}%)
                    </span>
                  </div>
                </div>
              </van-checkbox>
            </div>
          </van-checkbox-group>
          <van-empty
            v-if="searchProcessList.length === 0 && hasSearched"
            description="未找到相关工序"
          />
        </div>
        <div class="popup-footer">
          <van-button type="primary" round block @click="handleConfirmAddProcess">
            确认添加
          </van-button>
        </div>
      </div>
    </van-popup>

    <!-- 提交按钮 -->
    <div class="submit-section">
      <van-button type="primary" round block @click="handleSubmit"> 提交日志 </van-button>
    </div>

    <!-- 提交Loading -->
    <van-overlay v-model:show="submitting" :click-overlay="() => {}">
      <div class="submit-loading">
        <van-loading size="32px" color="#fff">提交中...</van-loading>
      </div>
    </van-overlay>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch, h } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { showToast, showConfirmDialog, showImagePreview } from 'vant';
import {
  getLogList,
  saveConstructionLog,
  saveConstructionToday,
  saveConstructionTomorrow,
  getProcessTree,
  getLogDetail,
  updateConstructionLog,
  deleteConstructionToday,
  deleteConstructionTomorrow,
  updateConstructionToday,
  updateConstructionTomorrow,
} from '@/api/construction-log';
import service from '@/utils/service';
import config from '@/config';
import { getScheduleList } from '@/api/schedule';
import { batchUpload, getFileInfo } from '@/api/system';
import { getMedia } from '@/utils/media';
import dayjs from 'dayjs';
import useUserStore from '@/stores/user';

defineOptions({
  name: 'ConstructionLog',
});

// 路由
const router = useRouter();
const route = useRoute();

// 用户Store
const userStore = useUserStore();

// 编辑模式 - 判断是否是从历史记录点击编辑进来的
const isEditMode = computed(() => !!route.query.logId);
const editLogId = computed(() => (route.query.logId ? Number(route.query.logId) : null));

// 当前日期
const currentDate = computed(() => {
  const now = new Date();
  return `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
});

// 天气代码映射
const weatherCodeMap = {
  0: '晴',
  1: '晴',
  2: '多云',
  3: '阴',
  45: '雾',
  48: '雾',
  51: '小雨',
  53: '中雨',
  55: '大雨',
  56: '雨夹雪',
  57: '雨夹雪',
  61: '小雨',
  63: '中雨',
  65: '大雨',
  66: '小雪',
  67: '中雪',
  71: '小雪',
  73: '中雪',
  75: '大雪',
  77: '雪粒',
  80: '小雨',
  81: '中雨',
  82: '大雨',
  85: '小雪',
  86: '大雪',
  95: '雷暴',
  96: '雷暴',
  99: '雷暴',
};

// 日志数据
const logData = reactive({
  projectCode: '1',
  projectName: '杏子川采油厂郝家坪联合站迁建工程',
  section: '',
  weather: '',
  onsiteLeader: '',
  emergencyEvent: '',
  logNo: '',
  logDate: '',
  status: 1, // 默认"未审核"
  processes: [
    {
      processNo: '',
      level1Process: '',
      level2Process: '',
      level3Process: '',
      completionRate: '',
      todayContent: '',
      todayWorkload: '',
      totalWorkload: '',
      cumulativeProgress: '',
      problems: '',
      attachment: '',
      attachmentFiles: [],
    },
  ],
  plans: [
    // {
    //   processName: '',
    //   level1Process: '',
    //   level2Process: '',
    //   level3Process: '',
    //   completionRate: '',
    //   content: '',
    //   progress: '',
    // },
  ],
});

// 提交中状态
const submitting = ref(false);

// 编辑模式：记录原始的今日/明日记录的ID集合，用于增量更新
const originalTodayIds = ref([]);
const originalTomorrowIds = ref([]);
const todayLogExists = ref(false);

// 折叠面板展开状态
const collapseActive = ref([]);
const planCollapseActive = ref([]);

// 添加工序弹窗
const showAddProcessPopup = ref(false);
const searchProcessName = ref('');
const searchProcessList = ref([]);
const selectedProcessNames = ref([]);
const hasSearched = ref(false);
const addProcessTarget = ref('today'); // 'today' | 'tomorrow'

function transformProcessTree(data, level = 0) {
  level += 1;
  return data.map(item => {
    const o = {
      text: item.name,
      value: item.name,
      completionRate: item.completionRate ?? 0,
      processNo: item.processNo,
    };

    if (item.children && item.children.length > 0) {
      o.children = transformProcessTree(item.children, level);
    }

    return o;
  });
}

// 初始化记录人和天气
onMounted(async () => {
  logData.logDate = new Date().toISOString().slice(0, 10);
  // logData.logDate = '2026-06-01';
  logData.logNo = 'LOG' + Date.now();
  logData.section = userStore.deptName;

  // 非编辑模式 - 检查今日是否已填报
  if (!isEditMode.value) {
    const exist = await checkTodayLogExists();
    if (exist) {
      todayLogExists.value = true;
      showToast('今日日志已填报，无法再次填报');
    }
  }

  // 获取项目信息（projectCode和projectName）
  // await fetchProjectInfo();

  fetchWeather();

  // 获取工序树并自动填充所有施工内容
  await fetchProcessTreeAndFill();

  // 获取明日计划工序树并填充
  await fetchPlanProcessTreeAndFill();

  // 编辑模式 - 加载已有日志数据
  if (isEditMode.value && editLogId.value) {
    await loadLogData(editLogId.value);
  }
});

// 获取项目信息
async function fetchProjectInfo() {
  try {
    const { data: res } = await getScheduleList({
      deptId: userStore.deptId,
      pageNum: 1,
      pageSize: 1,
    });

    if (res.code === 200 && res.rows && res.rows.length > 0) {
      const schedule = res.rows[0];
      logData.projectCode = schedule.projectCode;
      logData.projectName = schedule.projectName;
    }
  } catch (error) {
    // 静默处理错误
  }
}

// 获取工序树并自动填充施工内容
async function fetchProcessTreeAndFill() {
  try {
    const { data: res } = await getProcessTree(userStore.deptId, logData.logDate);
    if (res.code === 200 && res.data) {
      processCascaderOptions.value = transformProcessTree(res.data);

      console.log(res.data);
      // 扁平化工序树为数组
      const flatProcesses = flattenProcessTree(res.data);

      console.log(flatProcesses);

      // 自动填充到 logData.processes
      if (flatProcesses.length > 0) {
        logData.processes = flatProcesses.map(p => ({
          processNo: p.processNo || '',
          level1Process: p.level1Process || '',
          level2Process: p.level2Process || '',
          level3Process: p.level3Process || '',
          completionRate: p.completionRate ?? '',
          todayContent: '',
          todayWorkload: '',
          totalWorkload: '',
          cumulativeProgress: p.completionRate ?? '',
          problems: '',
          attachment: '',
          attachmentFiles: [],
        }));
      }
    }
  } catch (error) {
    // 静默处理错误
  }
}

// 扁平化工序树（支持两级或三级树）
// level: 当前层级(1/2/3), level1: 一级名称, level2: 二级名称
function flattenProcessTree(data, level = 1, level1 = '', level2 = '') {
  let result = [];
  data.forEach(item => {
    if (item.children && item.children.length > 0) {
      // 有子节点，继续递归
      if (level === 1) {
        result = result.concat(flattenProcessTree(item.children, level + 1, item.name, ''));
      } else if (level === 2) {
        result = result.concat(flattenProcessTree(item.children, level + 1, level1, item.name));
      }
    } else {
      // 叶子节点
      result.push({
        processNo: item.processNo || '',
        level1Process: level1 || '',
        level2Process: level === 2 ? item.name : level2 || '', // 两级树时 level2 即工序名
        level3Process: level === 3 ? item.name : '', // 三级树时 level3 是工序名
        completionRate: item.completionRate ?? 0,
      });
    }
  });
  return result;
}

// 获取明日计划工序树并填充
async function fetchPlanProcessTreeAndFill() {
  try {
    const tomorrowDate = dayjs().add(1, 'day').format('YYYY-MM-DD');
    const { data: res } = await getProcessTree(userStore.deptId, tomorrowDate);
    if (res.code === 200 && res.data) {
      // 扁平化工序树为数组
      const flatProcesses = flattenProcessTree(res.data);
      // 填充到 logData.plans
      if (flatProcesses.length > 0) {
        logData.plans = flatProcesses.map(p => ({
          processNo: p.processNo || '',
          level1Process: p.level1Process || '',
          level2Process: p.level2Process || '',
          level3Process: p.level3Process || '',
          processName: p.level3Process || '',
          completionRate: p.completionRate ?? '',
          content: '',
          progress: p.completionRate ?? '',
        }));
      }
    }
  } catch (error) {
    // 静默处理错误
  }
}

// 加载日志数据（编辑用）
async function loadLogData(id) {
  try {
    const { data: res } = await getLogDetail(id);
    if (res.code === 200 && res.data) {
      const log = res.data.log;
      // 基本信息
      logData.projectCode = log.projectCode;
      logData.projectName = log.projectName;
      logData.section = log.section;
      logData.weather = log.weather;
      logData.onsiteLeader = log.onsiteLeader || '';
      logData.logNo = log.logNo;
      logData.logDate = log.logDate;
      logData.status = log.status;

      // 今日施工内容
      const todayList = res.data.todayList || [];
      // 处理附件（关联ID和URL，便于后续处理删除）
      const processWithAttachments = await Promise.all(
        todayList.map(async p => {
          let attachmentFiles = [];
          if (p.attachment) {
            const fileIds = p.attachment.split(',').filter(Boolean);
            const fileInfos = await Promise.all(
              fileIds.map(async id => {
                try {
                  const fileRes = await getFileInfo(id);
                  if (fileRes.data.code === 200) {
                    const url = fileRes.data.data.url;
                    // 只保留图片类型
                    const ext = url.toLowerCase().split('.').pop();
                    if (['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].includes(ext)) {
                      return { id, url };
                    }
                  }
                } catch {
                  // ignore
                }
                return null;
              })
            );
            attachmentFiles = fileInfos.filter(Boolean);
          }
          return {
            id: p.id,
            processNo: p.processNo,
            level1Process: p.level1Process,
            level2Process: p.level2Process,
            level3Process: p.level3Process,
            completionRate: p.completionRate || '',
            todayContent: p.todayContent,
            todayWorkload: p.todayWorkload || '',
            totalWorkload: p.totalWorkload || '',
            cumulativeProgress: p.cumulativeProgress,
            problems: p.problems || '',
            attachment: p.attachment || '',
            attachmentFiles,
          };
        })
      );
      logData.processes = processWithAttachments;
      originalTodayIds.value = (res.data.todayList || []).map(t => t.id);
      if (logData.processes.length === 0) {
        logData.processes.push({
          id: null,
          processNo: '',
          level1Process: '',
          level2Process: '',
          level3Process: '',
          completionRate: '',
          todayContent: '',
          todayWorkload: '',
          totalWorkload: '',
          cumulativeProgress: '',
          problems: '',
          attachment: '',
          attachmentFiles: [],
        });
      }

      // 明日施工计划
      const tomorrowList = res.data.tomorrowList || [];
      logData.plans = tomorrowList.map(p => ({
        id: p.id,
        processName: p.processName,
        processNo: p.processNo,
        level1Process: p.level1Process,
        level2Process: p.level2Process,
        level3Process: p.processName,
        completionRate: p.completionRate || '',
        content: p.tomorrowPlan,
        progress: p.plannedProgress,
      }));
      originalTomorrowIds.value = tomorrowList.map(t => t.id);
      if (logData.plans.length === 0) {
        logData.plans.push({
          id: null,
          processName: '',
          level1Process: '',
          level2Process: '',
          level3Process: '',
          completionRate: '',
          content: '',
          progress: '',
        });
      }
    }
  } catch (error) {
    showToast('加载数据失败');
  }
}

// 获取天气
async function fetchWeather() {
  try {
    const res = await fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=36.860317&longitude=109.325230&current_weather=true'
    );
    const data = await res.json();
    if (data.current_weather) {
      const { temperature, weathercode } = data.current_weather;
      const weatherText = weatherCodeMap[weathercode] || '未知';
      logData.weather = `${weatherText} ${temperature}℃`;
    }
  } catch (error) {
    // 静默处理错误，使用默认值
    logData.weather = '晴 0℃';
  }
}

// 检查今日是否已填报施工日志
async function checkTodayLogExists() {
  try {
    const { data: res } = await getLogList({ logDate: logData.logDate });
    if (res.code === 200 && res.rows && res.rows.length > 0) {
      return true;
    }
  } catch (error) {
    // ignore
  }
  return false;
}

// 获取天气图标
function getWeatherIcon() {
  if (!logData.weather) return 'Sunny';
  if (logData.weather.includes('晴')) return 'Sunny';
  if (logData.weather.includes('多云')) return 'cloud-o';
  if (logData.weather.includes('阴')) return 'cloud-o';
  if (logData.weather.includes('雨')) return 'rain';
  if (logData.weather.includes('雪')) return 'snowflake';
  if (logData.weather.includes('雷')) return 'lightning';
  if (logData.weather.includes('雾')) return 'cloud-o';
  return 'Sunny';
}

// 添加附件
async function handleAddAttachment(process) {
  const blob = await getMedia(['camera', 'album']);
  if (!blob) return;

  const blobUrl = URL.createObjectURL(blob);
  if (!process.attachmentFiles) {
    process.attachmentFiles = [];
  }
  process.attachmentFiles.push({
    file: blob,
    blobUrl,
  });
}

// 移除附件
function removeAttachment(process, index) {
  if (process.attachmentFiles && process.attachmentFiles[index]) {
    const file = process.attachmentFiles[index];
    // 如果是blob URL，释放它
    if (file.blobUrl) {
      URL.revokeObjectURL(file.blobUrl);
    }
    process.attachmentFiles.splice(index, 1);
  }
}

// 处理附件：上传新文件并合并原有文件，返回最终的文件ID字符串
async function processAttachments(p) {
  const filesToUpload = (p.attachmentFiles || []).filter(f => f.file && !f.url).map(f => f.file);

  let newAttachmentIds = '';
  if (filesToUpload.length > 0) {
    const uploadRes = await batchUpload(filesToUpload);
    if (uploadRes.data.code === 200 && uploadRes.data.data) {
      newAttachmentIds = uploadRes.data.data.join(',');
    }
  }

  const existingIds = (p.attachmentFiles || [])
    .filter(f => f.id)
    .map(f => f.id)
    .join(',');

  if (existingIds && newAttachmentIds) return existingIds + ',' + newAttachmentIds;
  if (existingIds) return existingIds;
  return newAttachmentIds;
}

// 预览图片
function previewImage(url) {
  // 可以使用 Vant 的图片预览功能
  showImagePreview([url]);
}

// 控制状态

// 工序选择相关
const showProcessPicker = ref(false);
const currentProcessIndex = ref(-1);
const cascaderValue = ref('');

// 工序级联选择器数据
const processCascaderOptions = ref([]);

// 方法
// 直接添加施工内容
function handleAddProcess() {
  logData.processes.push({
    processNo: '',
    level1Process: '',
    level2Process: '',
    level3Process: '',
    completionRate: '',
    todayContent: '',
    todayWorkload: '',
    totalWorkload: '',
    cumulativeProgress: '',
    problems: '',
    attachment: '',
    attachmentFiles: [],
  });
}

// 选择工序
function handleSelectProcess(index) {
  if (!logData.section) {
    showToast('请先选择标段');
    return;
  }
  currentProcessIndex.value = index;
  cascaderValue.value = '';
  showProcessPicker.value = true;
}

function handleDeleteProcess(index) {
  logData.processes.splice(index, 1);
}

// 搜索工序
async function handleSearchProcess() {
  const name = searchProcessName.value.trim();
  const params = { deptId: userStore.deptId };
  if (name) {
    params.processName = name;
  }
  try {
    const { data: res } = await service.get(`${config.url}/business/schedule/allProcessTree`, {
      params,
    });
    if (res.code === 200 && res.data) {
      searchProcessList.value = flattenAndEnrichProcessTree(res.data);
      hasSearched.value = true;
    } else {
      searchProcessList.value = [];
      hasSearched.value = true;
    }
  } catch (error) {
    searchProcessList.value = [];
    hasSearched.value = true;
  }
}

// 扁平化并补充工序层级信息（用于搜索结果，支持两级或三级树）
// level: 当前层级(1/2/3), level1Name: 一级名称, level2Name: 二级名称
function flattenAndEnrichProcessTree(data, level = 1, level1Name = '', level2Name = '') {
  let result = [];
  data.forEach(item => {
    if (item.children && item.children.length > 0) {
      // 有子节点，继续递归
      if (level === 1) {
        result = result.concat(
          flattenAndEnrichProcessTree(item.children, level + 1, item.name, '')
        );
      } else if (level === 2) {
        result = result.concat(
          flattenAndEnrichProcessTree(item.children, level + 1, level1Name, item.name)
        );
      }
    } else {
      // 叶子节点（末级工序）
      result.push({
        processNo: item.processNo || '',
        level1Name: level1Name || '',
        level2Name: level === 2 ? item.name : level2Name || '', // 两级树时 level2Name 即工序名
        level3Name: level === 3 ? item.name : '', // 三级树时 level3Name 是工序名
        completionRate: item.completionRate ?? 0,
        fullName:
          (level1Name ? level1Name + ' / ' : '') +
          (level2Name ? level2Name + ' / ' : '') +
          (item.name || ''),
      });
    }
  });
  return result;
}

// 确认添加工序
function handleConfirmAddProcess() {
  const selected = searchProcessList.value.filter(item =>
    selectedProcessNames.value.includes(item.fullName)
  );
  const isToday = addProcessTarget.value === 'today';
  if (isToday) {
    const newItems = selected.map(p => ({
      processNo: p.processNo,
      level1Process: p.level1Name,
      level2Process: p.level2Name,
      level3Process: p.level3Name,
      completionRate: p.completionRate ?? '',
      todayContent: '',
      todayWorkload: '',
      totalWorkload: '',
      cumulativeProgress: p.completionRate ?? '',
      problems: '',
      attachment: '',
      attachmentFiles: [],
    }));
    logData.processes.push(...newItems);
  } else {
    const newItems = selected.map(p => ({
      processNo: p.processNo,
      level1Process: p.level1Name,
      level2Process: p.level2Name,
      level3Process: p.level3Name,
      processName: p.level3Name,
      completionRate: p.completionRate ?? '',
      content: '',
      progress: p.completionRate ?? '',
    }));
    logData.plans.push(...newItems);
  }
  // 重置弹窗状态
  showAddProcessPopup.value = false;
  searchProcessName.value = '';
  searchProcessList.value = [];
  selectedProcessNames.value = [];
  hasSearched.value = false;
}

// 打开添加工序弹窗
async function openAddProcessPopup(target) {
  addProcessTarget.value = target;
  searchProcessName.value = '';
  selectedProcessNames.value = [];
  searchProcessList.value = [];
  hasSearched.value = false;
  showAddProcessPopup.value = true;
  // 打开时默认查询全部工序
  await handleSearchProcess();
}

// 明日计划选择工序
const currentPlanIndex = ref(-1);

function handleSelectPlanProcess(index) {
  if (!logData.section) {
    showToast('请先选择标段');
    return;
  }
  currentPlanIndex.value = index;
  cascaderValue.value = '';
  showProcessPicker.value = true;
}

// 处理级联选择完成
function handleProcessCascaderFinish({ selectedOptions }) {
  console.log(selectedOptions);
  // 判断是今日施工内容还是明日计划
  const isTomorrow = currentPlanIndex.value >= 0;
  const index = isTomorrow ? currentPlanIndex.value : currentProcessIndex.value;
  const list = isTomorrow ? logData.plans : logData.processes;
  const item = list[index];

  if (isTomorrow) {
    // 明日计划
    item.level1Process = selectedOptions[0]?.text || '';
    item.level2Process = selectedOptions[1]?.text || '';
    item.level3Process = selectedOptions[2]?.text || '';
    item.processName = selectedOptions[2]?.text || '';
  } else {
    // 今日施工内容
    item.level1Process = selectedOptions[0]?.text || '';
    item.level2Process = selectedOptions[1]?.text || '';
    item.level3Process = selectedOptions[2]?.text || '';
  }

  if (item && selectedOptions.length >= 3) {
    item.completionRate = selectedOptions[2]?.completionRate ?? 0;
    item.processNo = selectedOptions[2]?.processNo || '';
  } else if (item && selectedOptions.length === 2) {
    item.completionRate = selectedOptions[1]?.completionRate ?? 0;
    item.processNo = selectedOptions[1]?.processNo || '';
  } else if (item && selectedOptions.length === 1) {
    item.completionRate = selectedOptions[0]?.completionRate ?? 0;
    item.level1Process = selectedOptions[0].text;
    item.processNo = selectedOptions[0]?.processNo || '';
  }

  // 重置索引
  currentProcessIndex.value = -1;
  currentPlanIndex.value = -1;
  showProcessPicker.value = false;
}

async function handleSubmit() {
  // 非编辑模式且今日已填报，直接拦截
  if (!isEditMode.value && todayLogExists.value) {
    showToast('今日日志已填报，无法再次填报');
    return;
  }

  // 统计施工内容情况
  const totalProcesses = logData.processes.length;
  const validProcesses = logData.processes.filter(
    p => p.todayContent && Number(p.cumulativeProgress) != '' && p.cumulativeProgress !== null
  );
  const invalidProcesses = logData.processes.filter(
    p => !p.todayContent || Number(p.cumulativeProgress) == '' || p.cumulativeProgress === null
  );

  if (totalProcesses === 0 || validProcesses.length === 0) {
    showToast('请至少填写一个施工内容，且必须填写完成内容和累计进度');
    return;
  }

  // 检查是否有未填完整的施工内容
  let confirmMsg = '';
  let confirmMessageNode = null;
  if (invalidProcesses.length > 0) {
    confirmMessageNode = h('div', [
      h('div', [
        `已填写：`,
        h('span', { style: 'color:#07c160' }, `${validProcesses.length}个`),
        `，`,

        `未填写：`,
        h('span', { style: 'color:#ee6666' }, `${invalidProcesses.length}个`),
      ]),
      h(
        'div',
        { style: 'margin-top:10px' },
        `有 ${invalidProcesses.length} 个施工内容未填写完成内容或累计进度，提交成功后今日无法再次提交，确定要提交吗？`
      ),
    ]);
  } else {
    confirmMsg = isEditMode.value ? '确定要重新提交施工日志吗？' : '确定要提交施工日志吗？';
  }

  showConfirmDialog({
    title: '确认提交',
    message: confirmMessageNode || confirmMsg,
  })
    .then(async () => {
      submitting.value = true;
      try {
        let logId;
        if (isEditMode.value) {
          // 编辑模式：更新日志主表
          const { data: res } = await updateConstructionLog({
            ...logData,
            id: editLogId.value,
            status: 1,
          });
          if (res.code === 200) {
            logId = editLogId.value;
          } else {
            submitting.value = false;
            showToast(res.msg || '提交失败');
            return;
          }

          // 增量更新今日施工内容
          const validProcesses = logData.processes.filter(
            p =>
              p.todayContent &&
              Number(p.cumulativeProgress) != '' &&
              p.cumulativeProgress !== null &&
              (p.processNo || p.level1Process)
          );
          const currentTodayIds = new Set(validProcesses.filter(p => p.id).map(p => p.id));
          const toDeleteTodayIds = originalTodayIds.value.filter(id => !currentTodayIds.has(id));
          if (toDeleteTodayIds.length > 0) {
            await deleteConstructionToday(toDeleteTodayIds.join(','));
          }

          const toInsertToday = validProcesses.filter(p => !p.id);
          const toUpdateToday = validProcesses.filter(p => p.id);

          if (toInsertToday.length > 0) {
            const todayInsertData = await Promise.all(
              toInsertToday.map(async p => {
                const finalAttachmentIds = await processAttachments(p);
                return {
                  processNo: p.processNo,
                  level1Process: p.level1Process,
                  level2Process: p.level2Process,
                  level3Process: p.level3Process,
                  todayContent: p.todayContent,
                  todayWorkload: p.todayWorkload,
                  totalWorkload: p.totalWorkload,
                  cumulativeProgress: p.cumulativeProgress || '',
                  problems: p.problems,
                  attachment: finalAttachmentIds,
                  logId: logId,
                  todayDate: logData.logDate,
                };
              })
            );
            await saveConstructionToday(todayInsertData);
          }

          for (const p of toUpdateToday) {
            const finalAttachmentIds = await processAttachments(p);
            await updateConstructionToday({
              id: p.id,
              processNo: p.processNo,
              level1Process: p.level1Process,
              level2Process: p.level2Process,
              level3Process: p.level3Process,
              todayContent: p.todayContent,
              todayWorkload: p.todayWorkload,
              totalWorkload: p.totalWorkload,
              cumulativeProgress: p.cumulativeProgress || '',
              problems: p.problems,
              attachment: finalAttachmentIds,
              logId: logId,
              todayDate: logData.logDate,
            });
          }

          // 增量更新明日施工计划
          const validPlans = logData.plans.filter(
            p => p.content && (p.processNo || p.level1Process)
          );
          const currentTomorrowIds = new Set(validPlans.filter(p => p.id).map(p => p.id));
          const toDeleteTomorrowIds = originalTomorrowIds.value.filter(
            id => !currentTomorrowIds.has(id)
          );
          if (toDeleteTomorrowIds.length > 0) {
            await deleteConstructionTomorrow(toDeleteTomorrowIds.join(','));
          }

          const toInsertTomorrow = validPlans.filter(p => !p.id);
          const toUpdateTomorrow = validPlans.filter(p => p.id);

          if (toInsertTomorrow.length > 0) {
            const tomorrowInsertData = toInsertTomorrow.map(p => ({
              processNo: p.processNo,
              processName: p.level3Process,
              level1Process: p.level1Process,
              level2Process: p.level2Process,
              tomorrowPlan: p.content,
              plannedProgress: p.progress,
              logId: logId,
              todayDate: logData.logDate,
              tomorrowDate: dayjs().add(1, 'day').format('YYYY-MM-DD'),
            }));
            await saveConstructionTomorrow(tomorrowInsertData);
          }

          for (const p of toUpdateTomorrow) {
            await updateConstructionTomorrow({
              id: p.id,
              processNo: p.processNo,
              processName: p.level3Process,
              level1Process: p.level1Process,
              level2Process: p.level2Process,
              tomorrowPlan: p.content,
              plannedProgress: p.progress,
              logId: logId,
              todayDate: logData.logDate,
              tomorrowDate: dayjs().add(1, 'day').format('YYYY-MM-DD'),
            });
          }
        } else {
          // 新增模式：创建日志
          const { data: res } = await saveConstructionLog({
            ...logData,
            status: 1,
          });
          if (res.code === 200) {
            logId = res.data;
          } else {
            submitting.value = false;
            showToast(res.msg || '提交失败');
            return;
          }

          // 新增模式：批量保存今日施工内容
          const validProcessList = logData.processes.filter(
            p =>
              p.todayContent &&
              Number(p.cumulativeProgress) != '' &&
              p.cumulativeProgress !== null &&
              (p.processNo || p.level1Process)
          );

          if (validProcessList.length > 0) {
            const todayData = await Promise.all(
              validProcessList.map(async p => {
                const finalAttachmentIds = await processAttachments(p);
                return {
                  processNo: p.processNo,
                  level1Process: p.level1Process,
                  level2Process: p.level2Process,
                  level3Process: p.level3Process,
                  todayContent: p.todayContent,
                  todayWorkload: p.todayWorkload,
                  totalWorkload: p.totalWorkload,
                  cumulativeProgress: p.cumulativeProgress || '',
                  problems: p.problems,
                  attachment: finalAttachmentIds,
                  logId: logId,
                  todayDate: logData.logDate,
                };
              })
            );
            await saveConstructionToday(todayData);
          }

          // 新增模式：保存明日施工计划
          if (logData.plans.length > 0) {
            const tomorrowData = logData.plans
              .filter(p => p.content && (p.processNo || p.level1Process))
              .map(p => ({
                processNo: p.processNo,
                processName: p.level3Process,
                level1Process: p.level1Process,
                level2Process: p.level2Process,
                tomorrowPlan: p.content,
                plannedProgress: p.progress,
                logId: logId,
                todayDate: logData.logDate,
                tomorrowDate: dayjs().add(1, 'day').format('YYYY-MM-DD'),
              }));
            if (tomorrowData.length > 0) {
              await saveConstructionTomorrow(tomorrowData);
            }
          }
        }

        showToast('提交成功');
        submitting.value = false;
        setTimeout(() => router.back(), 500);
      } catch (error) {
        submitting.value = false;
        showToast(error.message || '提交失败');
      }
    })
    .catch(() => {
      // 取消
    });
}
</script>

<style scoped lang="less">
// ==================== 变量定义 ====================
@primary-blue: #4a9eff;
@light-blue: #e8f4ff;
@sky-blue: #87ceeb;
@gradient-start: #4a9eff;
@gradient-end: #00b4d8;
@text-dark: #1a1a2e;
@text-gray: #6b7280;
@text-light: #9ca3af;
@card-bg: rgba(255, 255, 255, 0.95);
@shadow-soft: 0 4px 20px rgba(74, 158, 255, 0.15);
@shadow-hover: 0 8px 30px rgba(74, 158, 255, 0.25);
@border-radius: 16px;
@transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

.construction-log {
  min-height: 100vh;
  background: linear-gradient(180deg, #e8f4ff 0%, #f0f7ff 50%, #f5f5f5 100%);
  padding-bottom: 100px;
  overflow-y: auto;
}

// ==================== 页面头部 ====================
.page-header {
  position: relative;
  background: url('/src/assets/image/log/log-h-bg.png') no-repeat center/cover;
  padding: 20px 16px;
  height: 120px;
  color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 1;

  .header-info {
    .page-date {
      font-size: 13px;
      opacity: 0.9;
      margin: 0;
      position: absolute;
      top: 72px;
      left: 122px;
    }
  }

  .header-weather {
    display: flex;
    flex-direction: column;
    align-items: center;

    .weather-icon {
      font-size: 28px;
    }

    .weather-text {
      font-size: 12px;
      margin-top: -40px;
      opacity: 0.9;
    }
  }

  .history-btn {
    position: absolute;
    bottom: 12px;
    right: 16px;
    height: 30px;
    padding: 0 16px;
    border-radius: 20px;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.1));
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.4);
    display: flex;
    align-items: center;
    font-size: 13px;
    font-weight: 500;
    color: #fff;
    cursor: pointer;
  }
}

// ==================== 通用区块 ====================
.info-section,
.schedule-section,
.work-section,
.problem-section,
.plan-section {
  margin: 16px 16px 12px;
  position: relative;

  .section-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 16px;
    font-weight: 600;
    color: @text-dark;
    margin-bottom: 12px;
    padding-left: 4px;

    .title-icon {
      width: 28px;
      height: 28px;
      background: linear-gradient(135deg, @gradient-start, @gradient-end);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(74, 158, 255, 0.3);

      :deep(.van-icon) {
        color: #fff;
        font-size: 15px;
      }
    }

    .van-button {
      margin-left: auto;
      height: 32px;
      font-size: 13px;
      background: linear-gradient(135deg, @gradient-start, @gradient-end);
      border: none;
      box-shadow: 0 4px 12px rgba(74, 158, 255, 0.3);
      color: #fff;

      &:active {
        transform: scale(0.96);
      }
    }

    .van-switch {
      margin-left: auto;
    }
  }
}

// ==================== 信息卡片 ====================
.info-card {
  background: @card-bg;
  border-radius: @border-radius;
  box-shadow: @shadow-soft;
  overflow: hidden;
  backdrop-filter: blur(10px);
  transition: @transition-smooth;

  &:hover {
    box-shadow: @shadow-hover;
  }

  :deep(.van-cell-group) {
    background: transparent;
  }

  :deep(.van-cell) {
    background: transparent;
    padding: 16px;
    font-size: 14px;

    &::after {
      left: 16px;
      right: 16px;
      border-color: rgba(74, 158, 255, 0.1);
    }

    &:last-child::after {
      display: none;
    }

    .van-cell__title {
      color: @text-gray;
      font-size: 13px;
    }

    .van-cell__value {
      color: @text-dark;
      font-weight: 500;
    }
  }
}

// ==================== 施工/计划卡片 ====================
.work-card,
.plan-card {
  .empty-process {
    padding: 32px 20px;
    text-align: center;
    background: @card-bg;
    border-radius: @border-radius;
    box-shadow: @shadow-soft;

    :deep(.van-empty__image) {
      opacity: 0.6;
    }

    :deep(.van-empty__description) {
      color: @text-light;
      font-size: 14px;
    }
  }

  .process-collapse {
    background: transparent;

    :deep(.van-collapse-item) {
      margin-bottom: 12px;
      background: @card-bg;
      border-radius: @border-radius;
      overflow: hidden;
      box-shadow: @shadow-soft;
      transition: @transition-smooth;
      backdrop-filter: blur(10px);

      &:last-child {
        margin-bottom: 0;
      }

      &:active {
        transform: scale(0.99);
      }
    }

    :deep(.van-collapse-item__header) {
      padding: 16px;
      background: transparent;

      .van-cell__title {
        flex: 1;
      }
    }

    :deep(.van-collapse-item__content) {
      padding: 0 16px 16px;
      background: transparent;
    }

    :deep(.van-cell) {
      background: rgba(74, 158, 255, 0.03);
      border-radius: 10px;
      margin-bottom: 10px;
      padding: 14px;

      &::after {
        display: none;
      }

      &:last-child {
        margin-bottom: 0;
      }
    }

    :deep(.van-cell__title) {
      color: @text-gray;
      font-size: 13px;
    }

    :deep(.van-cell__value) {
      color: @text-dark;
    }

    :deep(.van-field__control) {
      font-size: 14px;
      color: @text-dark;
    }

    :deep(.van-field__label) {
      color: @text-gray;
      font-size: 13px;
      width: 70px;
      flex: none;
    }
  }

  .collapse-title {
    .process-parent {
      font-size: 12px;
      color: @text-light;
      margin-bottom: 4px;
      font-weight: 500;
    }

    .process-main {
      font-size: 15px;
      color: @text-dark;
      font-weight: 600;

      .completion-rate {
        display: inline-block;
        font-size: 12px;
        color: @primary-blue;
        font-weight: 500;
        margin-left: 8px;
        background: rgba(74, 158, 255, 0.1);
        padding: 2px 8px;
        border-radius: 10px;
      }
    }
  }

  .collapse-content {
    .progress-unit {
      color: @primary-blue;
      font-weight: 600;
    }
  }
}

// ==================== 附件上传样式 ====================
.attachment-field {
  :deep(.van-field__input) {
    display: flex;
    align-items: flex-start;
  }

  :deep(.van-uploader) {
    .van-uploader__wrapper {
      gap: 8px;
    }

    .van-uploader__upload {
      background: rgba(74, 158, 255, 0.05);
      border: 2px dashed rgba(74, 158, 255, 0.3);
      border-radius: 10px;
    }

    .van-uploader__preview {
      .van-uploader__preview-image {
        border-radius: 10px;
        border: 2px solid rgba(74, 158, 255, 0.2);
      }
    }
  }
}

// ==================== 提交按钮 ====================
.submit-section {
  padding: 20px 16px;
  margin-top: 16px;

  .van-button {
    height: 50px;
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 1px;
    background: linear-gradient(135deg, @gradient-start, @gradient-end);
    border: none;
    border-radius: 25px;
    box-shadow: 0 8px 24px rgba(74, 158, 255, 0.4);
    transition: @transition-smooth;

    &:active {
      transform: scale(0.98) translateY(2px);
      box-shadow: 0 4px 12px rgba(74, 158, 255, 0.3);
    }
  }
}

// ==================== 提交Loading ====================
.submit-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #fff;

  .van-loading {
    :deep(.van-loading__spinner) {
      color: #fff;
    }
  }
}

// ==================== 添加工序弹窗 ====================
.add-process-popup {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #f0f7ff 0%, #fff 100%);

  .popup-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    background: linear-gradient(135deg, @gradient-start, @gradient-end);
    color: #fff;

    span {
      font-size: 17px;
      font-weight: 600;
    }

    .van-icon {
      font-size: 22px;
      opacity: 0.9;
    }
  }

  .popup-search {
    padding: 16px 16px 0;

    :deep(.van-search) {
      background: @card-bg;
      border-radius: 12px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
      padding: 0;

      .van-search__content {
        background: rgba(74, 158, 255, 0.05);
        border-radius: 8px;
      }
    }
  }

  .popup-content {
    flex: 1;
    overflow-y: auto;
    padding: 16px;

    .van-checkbox-group {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .search-process-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      background: @card-bg;
      padding: 16px;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
      transition: @transition-smooth;
      border: 2px solid transparent;

      &:active {
        border-color: rgba(74, 158, 255, 0.3);
      }

      .van-checkbox {
        flex-shrink: 0;

        :deep(.van-checkbox__icon) {
          .van-icon {
            border-color: @primary-blue;
          }
        }
      }

      .process-item-info {
        max-width: 70vw;

        .process-parent {
          font-size: 12px;
          color: @text-light;
          margin-bottom: 4px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .process-main {
          font-size: 14px;
          color: @text-dark;
          font-weight: 500;
          word-break: break-all;
          line-height: 1.4;

          .completion-rate {
            display: inline-block;
            font-size: 11px;
            color: @primary-blue;
            background: rgba(74, 158, 255, 0.1);
            padding: 2px 6px;
            border-radius: 8px;
            margin-left: 6px;
            white-space: nowrap;
          }
        }
      }
    }

    :deep(.van-empty) {
      padding: 40px 0;
    }
  }

  .popup-footer {
    padding: 16px;
    background: #fff;
    border-top: 1px solid rgba(74, 158, 255, 0.1);

    .van-button {
      height: 48px;
      font-size: 16px;
      font-weight: 600;
      background: linear-gradient(135deg, @gradient-start, @gradient-end);
      border: none;
      border-radius: 24px;
      box-shadow: 0 4px 16px rgba(74, 158, 255, 0.3);
    }
  }
}

// ==================== 进度计划选择弹窗 ====================
.schedule-picker-popup {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #f0f7ff 0%, #fff 100%);

  .popup-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    background: linear-gradient(135deg, @gradient-start, @gradient-end);
    color: #fff;

    h3 {
      font-size: 17px;
      font-weight: 600;
      margin: 0;
    }

    .van-icon {
      font-size: 22px;
      opacity: 0.9;
    }
  }

  .popup-content {
    flex: 1;
    overflow-y: auto;
    padding: 16px;

    .schedule-label {
      color: @text-gray;
      font-size: 13px;
      padding: 4px 0 12px 4px;
    }
  }
}

// ==================== 工序选择弹窗 ====================
.process-picker-popup {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #f0f7ff 0%, #fff 100%);

  .popup-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    background: linear-gradient(135deg, @gradient-start, @gradient-end);
    color: #fff;

    h3 {
      font-size: 17px;
      font-weight: 600;
      margin: 0;
    }

    .van-icon {
      font-size: 22px;
      opacity: 0.9;
    }
  }

  .popup-content {
    flex: 1;
    overflow-y: auto;
  }
}

// ==================== 图片选择弹窗 ====================
.type-select-content {
  display: flex;
  justify-content: space-around;
  padding: 30px 20px;

  .type-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 20px;
    background: @card-bg;
    border-radius: 16px;
    box-shadow: @shadow-soft;
    cursor: pointer;
    transition: @transition-smooth;

    &:active {
      transform: scale(0.95);
    }

    img {
      width: 60px;
      height: 60px;
    }

    div {
      font-size: 14px;
      color: @text-dark;
      font-weight: 500;
    }
  }
}

// ==================== 预设工序快捷选择 ====================
.preset-process {
  padding: 0 16px;

  .preset-title {
    font-size: 13px;
    color: @text-light;
    margin: 12px 0 10px;
    padding-left: 4px;
  }

  .preset-list {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;

    .preset-tag {
      cursor: pointer;
      background: @card-bg;
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 13px;
      color: @primary-blue;
      box-shadow: 0 2px 8px rgba(74, 158, 255, 0.15);
      transition: @transition-smooth;

      &:active {
        transform: scale(0.95);
        background: rgba(74, 158, 255, 0.1);
      }
    }
  }
}

// ==================== 附件区域 ====================

.attachment-content {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  background: rgba(74, 158, 255, 0.05);
  border: 2px dashed rgba(74, 158, 255, 0.3);
  border-radius: 12px;
  cursor: pointer;
  transition: @transition-smooth;

  &:active {
    border-color: @primary-blue;
    background: rgba(74, 158, 255, 0.1);
  }

  .upload-icon {
    font-size: 24px;
    color: @primary-blue;
  }

  .attachment-count {
    font-size: 12px;
    color: @text-gray;
    margin-top: 4px;
  }
}

.attachment-area {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  .preview-item {
    position: relative;
    width: 80px;
    height: 80px;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 12px;
      border: 2px solid rgba(74, 158, 255, 0.2);
    }

    .preview-delete {
      position: absolute;
      top: -6px;
      right: -6px;
      width: 22px;
      height: 22px;
      font-size: 16px;
      color: #fff;
      background: linear-gradient(135deg, #ff6b6b, #ee5a5a);
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 8px rgba(238, 90, 90, 0.4);
    }
  }
}
</style>
