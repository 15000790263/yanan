<template>
  <div class="project-approval-page">
    <!-- 顶部图片 -->
    <div class="header-image">
      <img src="../assets/head.png" alt="header" />
    </div>

    <!-- 页面标题 -->
    <div class="page-title">
      <h2 class="subtitle">美好的一天 从安全开始</h2>
      <h1 class="title">郝家坪联合站迁建工程</h1>
      <p class="desc">项目批复手续公示</p>
    </div>

    <!-- 内容区域 - 项目批复手续公示 -->
    <div class="content-area">
      <!-- 总体完成情况卡片 -->
      <div class="progress-card">
        <div class="progress-header">
          <div class="progress-title-wrap">
            <van-icon name="todo-list-o" size="18" class="progress-icon" />
            <h3 class="progress-title">总体审批进度</h3>
          </div>
          <span class="progress-badge">已批复</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: '100%' }" />
        </div>
        <div class="progress-label">
          <span>立项阶段</span>
          <span>100% 完成</span>
        </div>
      </div>

      <!-- 时间线流程展示 -->
      <div class="timeline">
        <div class="timeline-line" />

        <div v-for="(node, index) in approvalNodes" :key="index" class="timeline-item">
          <div class="timeline-dot" :class="node.status === 'ongoing' ? 'ongoing' : 'completed'" />
          <div class="timeline-card">
            <div class="timeline-card-header">
              <h4 class="timeline-card-title">{{ node.title }}</h4>
              <span
                class="timeline-card-badge"
                :class="node.status === 'ongoing' ? 'ongoing' : 'completed'"
              >
                {{ node.status === 'ongoing' ? '进行中' : '已批复' }}
              </span>
            </div>
            <p class="timeline-card-date">
              <van-icon name="clock" size="12" class="date-icon" />
              {{ node.date }}
            </p>
            <div class="timeline-card-content">
              <p v-html="node.description"></p>
            </div>
            <div class="timeline-card-unit">
              <van-icon name="location" size="12" class="unit-icon" />
              <p class="unit-label">审批单位：</p>
              <p>{{ node.unit }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 批文统计 -->
      <div class="statistics-section">
        <h3 class="statistics-title">
          <van-icon name="award-o" size="18" class="statistics-icon" />
          批文统计
        </h3>
        <div class="statistics-grid">
          <div class="statistics-item">
            <div class="statistics-value text-accent-blue">{{ approvalNodes.length }}</div>
            <div class="statistics-label">已批复</div>
          </div>
          <div class="statistics-item">
            <div class="statistics-value text-accent-cyan">1</div>
            <div class="statistics-label">建设实施中</div>
          </div>
          <div class="statistics-item">
            <div class="statistics-value text-accent-yellow">{{ approvalNodes.length + 1 }}</div>
            <div class="statistics-label">累计获得批文</div>
          </div>
          <div class="statistics-item">
            <div class="statistics-value text-accent-green">100%</div>
            <div class="statistics-label">审批完成率</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部图片 -->
    <div class="footer-image">
      <img src="../assets/foot.png" alt="footer" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js`;

const pdfFiles = {
  0: '../assets/pdf/关于油田公司杏子川采油厂郝家坪联合站搬迁立项的批复(3).pdf',
  1: '../assets/pdf/郝家坪联合站迁建工程项目建议书的批复.pdf',
  2: '../assets/pdf/延长油田股份有限公司杏子川采油厂郝家坪联合站迁建工程可行性研究报告审查批复意见.pdf',
  3: '../assets/pdf/郝家坪联合站迁建工程初步设计审查批复意见.pdf',
  4: '../assets/pdf/郝家坪联合站迁建工程建设用地的批复(陕政土批〔2025〕47号).pdf',
  5: '../assets/pdf/11.1林地、草地批复.pdf',
  6: '../assets/pdf/杏子川采油厂郝家坪联合站迁建工程-土方、生活区部分施工许可证.pdf',
  7: '../assets/pdf/文件_陕西省林业局.pdf',
};

// 将 openPdf 暴露到 window 以便 HTML onclick 调用
window.openPdf = async index => {
  const path = pdfFiles[index];
  if (!path) return;

    const basePath = window.location.pathname.replace(/[^/]*$/, '') + 'assets/pdf/';
  const filename = path.split('/').pop();
  const url = basePath + filename;

  const overlay = document.createElement('div');
  overlay.id = 'pdf-overlay';
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #525659;
    z-index: 9999;
    display: flex;
    flex-direction: column;
  `;

  const container = document.createElement('div');
  container.style.cssText =
    'flex: 1; overflow-y: auto; display: flex; flex-direction: column; align-items: center; padding: 10px 0;';

  const closeBtn = document.createElement('div');
  closeBtn.innerHTML = '✕';
  closeBtn.style.cssText = `
    position: fixed;
    top: 16px;
    right: 16px;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: rgba(220, 38, 38, 0.95);
    color: #fff;
    font-size: 20px;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 10001;
    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
  `;
  closeBtn.onclick = () => document.body.removeChild(overlay);

  overlay.appendChild(closeBtn);
  overlay.appendChild(container);
  document.body.appendChild(overlay);

  try {
    const response = await fetch(url);
    const data = await response.arrayBuffer();

    const loadingTask = pdfjsLib.getDocument({ data });
    const pdf = await loadingTask.promise;
    const totalPages = pdf.numPages;

    const renderAllPages = async () => {
      container.innerHTML = '';
      const screenWidth = window.innerWidth;

      for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
        const page = await pdf.getPage(pageNum);
        const baseViewport = page.getViewport({ scale: 1 });
        const scale = screenWidth / baseViewport.width;
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement('canvas');
        const dpr = window.devicePixelRatio || 1;
        canvas.width = viewport.width * dpr;
        canvas.height = viewport.height * dpr;
        canvas.style.cssText = `display: block; width: ${viewport.width}px; height: ${viewport.height}px; margin-bottom: 16px;`;
        container.appendChild(canvas);

        const context = canvas.getContext('2d');
        context.scale(dpr, dpr);
        await page.render({ canvasContext: context, viewport }).promise;

        // 添加页码标签
        const pageLabel = document.createElement('div');
        pageLabel.style.cssText = `
          width: 100%;
          text-align: center;
          color: #6b7280;
          font-size: 13px;
          padding: 4px 0 20px;
        `;
        pageLabel.textContent = `${pageNum} / ${totalPages}`;
        container.appendChild(pageLabel);
      }
    };

    await renderAllPages();
  } catch (e) {
    console.error('PDF 加载失败', e);
    alert('PDF 加载失败: ' + url);
    if (document.body.contains(overlay)) document.body.removeChild(overlay);
  }
};

const approvalNodes = ref([
  {
    title: '项目立项批复',
    date: '2020年8月27日',
    description:
      '陕西延长石油（集团）有限责任公司<a class="pdf-link" href="javascript:void(0)" onclick="openPdf(0)">《关于油田公司杏子川采油厂郝家坪联合站搬迁立项的批复》（陕油安发〔2020〕42号）</a>',
    unit: '陕西延长石油（集团）有限责任公司',
    status: 'completed',
  },
  {
    title: '项目建议书批复',
    date: '2021年6月11日',
    description:
      '延长油田股份有限公司<a class="pdf-link" href="javascript:void(0)" onclick="openPdf(1)">《延长油田股份有限公司关于杏子川采油厂郝家坪联合站迁建工程项目建议书的批复》（延油发〔2021〕96号）</a>',
    unit: '延长油田股份有限公司',
    status: 'completed',
  },
  {
    title: '可行性研究报告批复',
    date: '2022年3月14日',
    description:
      '油田公司投资管理部<a class="pdf-link" href="javascript:void(0)" onclick="openPdf(2)">《延长油田股份有限公司杏子川采油厂郝家坪联合站迁建工程可行性研究报告审查批复意见》（延油投函（2022）12号）</a>',
    unit: '延长油田股份有限公司投资管理部',
    status: 'completed',
  },
  {
    title: '初步设计审查批复',
    date: '2024年3月28日',
    description:
      '延长油田股份有限公司投资管理部<a class="pdf-link" href="javascript:void(0)" onclick="openPdf(3)">《延长油田股份有限公司关于杏子川采油厂郝家坪联合站迁建工程初步设计审查批复意见》（延油投函（2024）32号）</a>',
    unit: '延长油田股份有限公司投资管理部',
    status: 'completed',
  },
  {
    title: '建设用地批复',
    date: '2025年3月7日',
    description:
      '陕西省人民政府审批土地件<a class="pdf-link" href="javascript:void(0)" onclick="openPdf(4)">《关于杏子川采油厂郝家坪联合站迁建工程项目建设用地的批复》（陕政土批【2025】47号）</a>',
    unit: '陕西省人民政府',
    status: 'completed',
  },
  {
    title: '使用林地批复',
    date: '2024年11月8日 / 2025年6月20日',
    description:
      '陕西省林业局准予行政许可决定书陕林资许准<a class="pdf-link" href="javascript:void(0)" onclick="openPdf(5)">（2024）833号《使用林地审核同意书》</a>及陕林资许准临<a class="pdf-link" href="javascript:void(0)" onclick="openPdf(7)">【2025】63号《临时使用林地审批同意书》</a>',
    unit: '陕西省林业局',
    status: 'completed',
  },
  {
    title: '施工许可证',
    date: '2026年4月14日',
    description:
      '<a class="pdf-link" href="javascript:void(0)" onclick="openPdf(6)">《杏子川采油厂郝家坪联合站迁建工程-土方、生活区部分施工许可证》</a>已办结。',
    unit: '行政审批服务局',
    status: 'completed',
  },
]);
</script>

<style lang="less" scoped>
.project-approval-page {
  height: 100vh;
  background: #fff;
  padding-bottom: 0;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.header-image {
  width: 100%;
  flex-shrink: 0;
  img {
    width: 100%;
    display: block;
  }
}

.footer-image {
  width: 100%;
  flex-shrink: 0;
  margin-top: 12px;
  img {
    width: 100%;
    display: block;
  }
}

.content-area {
  padding: 0 12px;
  flex: 1;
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

.progress-card {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  border: 1px solid #e5e7eb;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.progress-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.progress-title {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin: 0;
}

.progress-icon {
  color: #1d4ed8;
}

.progress-badge {
  padding: 4px 14px;
  background: #dcfce7;
  color: #16a34a;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background: #e5e7eb;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 8px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(to right, #2563eb, #06b6d4);
  border-radius: 4px;
}

.progress-label {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #6b7280;
}

.timeline {
  position: relative;
  padding-left: 28px;
  margin-bottom: 16px;
}

.timeline-line {
  position: absolute;
  left: 8px;
  top: 10px;
  bottom: 0;
  width: 2px;
  background: #e5e7eb;
}

.timeline-item {
  position: relative;
  margin-bottom: 16px;
}

.timeline-item:last-child {
  margin-bottom: 0;
}

.timeline-dot {
  position: absolute;
  left: -25px;
  top: 20px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 3px solid #fff;
  z-index: 1;
  box-shadow: 0 0 0 2px #e5e7eb;
}

.timeline-dot.completed {
  background: #2563eb;
}

.timeline-dot.ongoing {
  background: #06b6d4;
}

.timeline-card {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #e5e7eb;
}

.timeline-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

.timeline-card-title {
  font-size: 15px;
  font-weight: 600;
  color: #111827;
  margin: 0;
  flex: 1;
  padding-right: 8px;
}

.timeline-card-badge {
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 12px;
  flex-shrink: 0;
}

.timeline-card-badge.completed {
  background: #dcfce7;
  color: #16a34a;
}

.timeline-card-badge.ongoing {
  background: #cffafe;
  color: #0891b2;
}

.timeline-card-date {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #6b7280;
  margin: 0 0 10px 0;
}

.date-icon {
  color: #06b6d4;
}

.timeline-card-content {
  font-size: 13px;
  color: #374151;
  line-height: 1.6;
  margin-bottom: 10px;
}

.timeline-card-content p {
  margin: 0;
}

:global(.pdf-link) {
  color: #1d4ed8;
  text-decoration: underline;
}

.timeline-card-unit {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  background: #f9fafb;
  border-radius: 8px;
  font-size: 12px;
  color: #6b7280;
}

.unit-icon {
  color: #1d4ed8;
}

.unit-label {
  color: #6b7280;
  word-break: keep-all;
}

.text-accent-blue {
  color: #2563eb;
}
.text-accent-cyan {
  color: #0891b2;
}
.text-accent-yellow {
  color: #ca8a04;
}
.text-accent-green {
  color: #16a34a;
}

.statistics-section {
  margin-top: 16px;
}

.statistics-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin: 0 0 12px 0;
}

.statistics-icon {
  color: #1d4ed8;
}

.statistics-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.statistics-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #e5e7eb;
}

.statistics-value {
  font-size: 28px;
  font-weight: bold;
}

.statistics-label {
  font-size: 12px;
  color: #6b7280;
  margin-top: 4px;
}
</style>
