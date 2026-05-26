<template>
  <div class="construction-intro">
    <!-- 顶部Logo -->
    <div class="header-logo">
      <img src="@/views/h5/assets/head.png" alt="延长石油logo" class="logo-img" />
    </div>

    <!-- 页面标题 -->
    <div class="page-title">
      <h2 class="subtitle">美好的一天 从安全开始</h2>
      <h1 class="title">郝家坪联合站迁建工程</h1>
      <p class="desc">项目实施单位信息</p>
    </div>

    <!-- 项目总体信息 -->
    <!-- <div class="summary-card">
      <div class="card-title">
        <van-icon name="info-o" />
        <span>项目总体信息</span>
      </div>
      <van-row :gutter="12" class="summary-grid">
        <van-col span="12">
          <div class="summary-item">
            <p class="summary-label">项目总面积</p>
            <p class="summary-value cyan">92 <span class="unit">亩</span></p>
          </div>
        </van-col>
        <van-col span="12">
          <div class="summary-item">
            <p class="summary-label">总投资</p>
            <p class="summary-value green">2.25 <span class="unit">亿元</span></p>
          </div>
        </van-col>
        <van-col span="12">
          <div class="summary-item">
            <p class="summary-label">开工日期</p>
            <p class="summary-value cyan">2026-03-20</p>
          </div>
        </van-col>
        <van-col span="12">
          <div class="summary-item">
            <p class="summary-label">计划竣工</p>
            <p class="summary-value green">2026-09-30</p>
          </div>
        </van-col>
      </van-row>

      <div class="project-intro">
        <div class="intro-title">
          <van-icon name="orders-o" class="icon-cyan" />
          项目简介
        </div>
        <p class="intro-text">
          杏子川采油厂郝家坪联合站迁建工程项目，规划建设一座原油处理及集输数字化综合联合站，设计年处理原油65万吨，处理污水35万方，新建供水、集输、供气管线共计38.6km。该站来油共分三部分，分别是墩也联合站管线来油、坪桥联合站管线来油以及车辆拉油，经过加温脱水处理后输送至永坪炼油厂。
        </p>
      </div>
    </div> -->

    <!-- 工程基本信息 -->
    <!-- <div class="info-card">
      <div class="card-title">
        <van-icon name="info-o" />
        <span>工程基本信息</span>
      </div>
      <div class="info-grid">
        <div class="info-row">
          <span class="label">工程名称：</span>
          <span class="value accent">郝家坪联合站迁建工程</span>
        </div>
        <div class="info-row">
          <span class="label">建设单位：</span>
          <span class="value">延长油田股份有限公司杏子川采油厂</span>
        </div>
        <div class="info-row">
          <span class="label">设计单位：</span>
          <span class="value">中油（新疆）石油工程有限公司</span>
        </div>
        <div class="info-row">
          <span class="label">地勘单位：</span>
          <span class="value">陕西中岩工程勘察有限公司</span>
        </div>
        <div class="info-row">
          <span class="label">监理单位：</span>
          <span class="value">文信工程咨询有限公司</span>
        </div>
        <div class="info-row">
          <span class="label">工程地点：</span>
          <span class="value">延安市安塞区建华寺镇</span>
        </div>
      </div>
    </div> -->

    <!-- 设计单位 -->
    <div class="bid-section design-section">
      <div class="bid-header">
        <van-tag color="#7c3aed" size="large">设计单位</van-tag>
        <span class="bid-name">中油（新疆）石油工程有限公司</span>
      </div>

      <div class="bid-info">
        <div class="bid-row">
          <van-icon name="shop-o" class="icon-cyan" />
          <span class="label">企业名称：</span>
          <span class="value cyan">中油（新疆）石油工程有限公司</span>
        </div>
        <div class="bid-row">
          <van-icon name="certificate" class="icon-cyan" />
          <span class="label">企业资质：</span>
          <div class="personnel-right">
            <span class="value">石油天然气(海洋石油)行业甲级</span>
            <span class="cert-link" @click="showImage('shejidanweizizhi01.png')">营业执照</span>
            <span class="cert-link" @click="showImage('shejidanweizizhi02.png')">工程设计资质证书</span>
          </div>
        </div>
        <div class="bid-row">
          <van-icon name="user-o" class="icon-cyan" />
          <span class="label">单位法人：</span>
          <span class="value">肖冠军</span>
        </div>
        <div class="bid-row">
          <van-icon name="manager-o" class="icon-cyan" />
          <span class="label">项目经理：</span>
          <div class="personnel-right">
            <span class="value">罗新占</span>
            <span class="cert-link" @click="showImage('luoxinzhan01.png')">高级专业技术资格证</span>
          </div>
        </div>
        <div class="bid-row expand-row" @click="toggleExpandDesign">
          <van-icon name="friends-o" class="icon-cyan" />
          <span class="label">其他人员：</span>
          <span class="value">共11人</span>
          <van-icon :name="isExpandedDesign ? 'arrow-up' : 'arrow-down'" class="icon-cyan" />
        </div>
        <div class="other-personnel" v-show="isExpandedDesign">
          <div class="personnel-item">
            <span class="personnel-role">项目副经理</span>
            <div class="personnel-right">
              <span class="personnel-name">朱鹏飞</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">工艺工程师</span>
            <div class="personnel-right">
              <span class="personnel-name">董晨</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">电气工程师</span>
            <div class="personnel-right">
              <span class="personnel-name">王延磊</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">仪表工程师</span>
            <div class="personnel-right">
              <span class="personnel-name">杜雷</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">通信工程师</span>
            <div class="personnel-right">
              <span class="personnel-name">周遵西</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">结构工程师</span>
            <div class="personnel-right">
              <span class="personnel-name">葛民</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">建筑工程师</span>
            <div class="personnel-right">
              <span class="personnel-name">陈敏</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">给排水工程师</span>
            <div class="personnel-right">
              <span class="personnel-name">王芳梅</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">道路工程师</span>
            <div class="personnel-right">
              <span class="personnel-name">刘伟林</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">岩土工程师</span>
            <div class="personnel-right">
              <span class="personnel-name">肖普三</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">天然气工程师</span>
            <div class="personnel-right">
              <span class="personnel-name">贺陈琴</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 监理单位 -->
    <div class="bid-section supervision-section">
      <div class="bid-header">
        <van-tag color="#f59e0b" size="large">监理单位</van-tag>
        <span class="bid-name">文信工程咨询有限公司</span>
      </div>

      <div class="bid-info">
        <div class="bid-row">
          <van-icon name="shop-o" class="icon-cyan" />
          <span class="label">企业名称：</span>
          <span class="value cyan">文信工程咨询有限公司</span>
        </div>
        <div class="bid-row">
          <van-icon name="certificate" class="icon-cyan" />
          <span class="label">企业资质：</span>
          <div class="personnel-right">
            <span class="value">工程监理综合资质</span>
            <span class="cert-link" @click="showImage('jianlidanweizizhi01.png')">营业执照（副本）</span>
            <span class="cert-link" @click="showImage('jianlidanweizizhi02.png')">工程监理资质证书</span>
          </div>
        </div>
        <div class="bid-row">
          <van-icon name="user-o" class="icon-cyan" />
          <span class="label">单位法人：</span>
          <span class="value">李逸春</span>
        </div>
        <div class="bid-row">
          <van-icon name="manager-o" class="icon-cyan" />
          <span class="label">总监理工程师：</span>
          <div class="personnel-right">
            <span class="value">呼玉晶</span>
            <span class="cert-link" @click="showImage('huyujing01.png')">注册监理工程师注册执业证书</span>
            <span class="cert-link" @click="showImage('huyujing02.png')">执业印章</span>
          </div>
        </div>
        <div class="bid-row expand-row" @click="toggleExpandSupervision">
          <van-icon name="friends-o" class="icon-cyan" />
          <span class="label">其他人员：</span>
          <span class="value">共4人</span>
          <van-icon :name="isExpandedSupervision ? 'arrow-up' : 'arrow-down'" class="icon-cyan" />
        </div>
        <div class="other-personnel" v-show="isExpandedSupervision">
          <div class="personnel-item">
            <span class="personnel-role">技术负责人</span>
            <div class="personnel-right">
              <span class="personnel-name">肖家平</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">监理工程师</span>
            <div class="personnel-right">
              <span class="personnel-name">冯海涛</span>
              <span class="cert-link" @click="showImage('fenghaitao01.png')">监理工程师执业证书</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">监理工程师</span>
            <div class="personnel-right">
              <span class="personnel-name">折正喜</span>
              <span class="cert-link" @click="showImage('zhezhengxi01.png')">监理工程师执业证书</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">监理工程师</span>
            <div class="personnel-right">
              <span class="personnel-name">李建刚</span>
              <span class="cert-link" @click="showImage('lijiangang01.png')">监理工程师执业证书</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 一标段 -->
    <div class="bid-section bid-1">
      <div class="bid-header">
        <van-tag type="primary" size="large">一标段</van-tag>
        <span class="bid-name">土方及生活区工程</span>
      </div>

      <div class="bid-info">
        <div class="bid-row">
          <van-icon name="shop-o" class="icon-cyan" />
          <span class="label">承建单位：</span>
          <span class="value cyan">陕西华衡城市建设有限公司</span>
        </div>
        <div class="bid-row">
          <van-icon name="certificate" class="icon-cyan" />
          <span class="label">企业资质：</span>
          <div class="personnel-right">
            <span class="value">建筑工程施工总承包一级</span>
            <span class="cert-link" @click="showImage('yibiaoqiyezizhi.png')"
              >建筑业企业资质证书（副本）</span
            >
          </div>
        </div>
        <div class="bid-row">
          <van-icon name="user-o" class="icon-cyan" />
          <span class="label">单位法人：</span>
          <span class="value">杨国良</span>
          <span class="value">15529555961</span>
        </div>
        <div class="bid-row">
          <van-icon name="manager-o" class="icon-cyan" />
          <span class="label">项目经理：</span>
          <div class="personnel-right">
            <div>
              <span class="value">袁帅</span>
              <span class="value">15706000474</span>
            </div>
            <span class="cert-link" @click="showImage('yuanshuai01.png')">二级建造师注册证书</span>
            <span class="cert-link" @click="showImage('yuanshuai02.png')"
              >建筑施工企业项目负责人安全生产考核合格证书</span
            >
            <span class="cert-link" @click="showImage('yuanshuai03.png')"
              >陕西省二级建造师执业资格证书</span
            >
          </div>
        </div>
        <div class="bid-row expand-row" @click="toggleExpand1">
          <van-icon name="friends-o" class="icon-cyan" />
          <span class="label">其他人员：</span>
          <span class="value">共8人</span>
          <van-icon :name="isExpanded1 ? 'arrow-up' : 'arrow-down'" class="icon-cyan" />
        </div>
        <div class="other-personnel" v-show="isExpanded1">
          <div class="personnel-item">
            <span class="personnel-role">技术负责人</span>
            <div class="personnel-right">
              <span class="personnel-name">任规定</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">安全负责人</span>
            <div class="personnel-right">
              <span class="personnel-name">王建峰</span>
              <span class="cert-link" @click="showImage('wangjianfeng.png')"
                >建筑施工企业综合类专职安全生产管理人员安全生产考核合格证书</span
              >
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">安全员</span>
            <div class="personnel-right">
              <span class="personnel-name">刘安政</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">施工员</span>
            <div class="personnel-right">
              <span class="personnel-name">赵晨阳</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">质量负责人</span>
            <div class="personnel-right">
              <span class="personnel-name">卫江</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">材料员</span>
            <div class="personnel-right">
              <span class="personnel-name">杨增奇</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">资料员</span>
            <div class="personnel-right">
              <span class="personnel-name">刘小娜</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">造价负责人</span>
            <div class="personnel-right">
              <span class="personnel-name">张泽</span>
            </div>
          </div>
        </div>
        <div class="bid-row">
          <van-icon name="chart-trending-o" class="icon-green" />
          <span class="label">当前进度：</span>
          <span class="value green">19.64%</span>
        </div>
      </div>

      <div class="scope-box">
        <div class="scope-title">
          <van-icon name="orders-o" class="icon-cyan" />
          工程范围
        </div>
        <ul class="scope-list">
          <li><van-icon name="passed" class="icon-success" />前期土方工程</li>
          <li><van-icon name="clock-o" class="icon-warning" />卸油平台及护坡</li>
          <li><van-icon name="clock-o" class="icon-warning" />综合办公楼</li>
        </ul>
      </div>

      <van-progress
        :percentage="19.64"
        :stroke-width="8"
        color="#10b981"
        track-color="#e5e7eb"
        class="progress"
      />
      <p class="progress-tip">预计完成日期：2026-09-30</p>
    </div>

    <!-- 二标段 -->
    <div class="bid-section bid-2">
      <div class="bid-header">
        <van-tag color="#06b6d4" size="large">二标段</van-tag>
        <span class="bid-name">数字化及生产区工程</span>
      </div>

      <div class="bid-info">
        <div class="bid-row">
          <van-icon name="shop-o" class="icon-cyan" />
          <span class="label">承建单位：</span>
          <span class="value cyan">中国化学工程第四建设有限公司</span>
        </div>
        <div class="bid-row">
          <van-icon name="certificate" class="icon-cyan" />
          <span class="label">企业资质：</span>
          <div class="personnel-right">
            <span class="value">化工石油工程施工总承包特级</span>
            <span class="cert-link" @click="showImage('erbiaoqiyezizhi01.png')"
              >营业执照（副本）</span
            >
            <span class="cert-link" @click="showImage('erbiaoqiyezizhi02.png')"
              >安全生产许可证</span
            >
            <span class="cert-link" @click="showImage('erbiaoqiyezizhi03.png')"
              >特种设备生产许可证（压力容器制造）</span
            >
            <span class="cert-link" @click="showImage('erbiaoqiyezizhi04.png')"
              >特种设备生产许可证（锅炉安装）</span
            >
            <span class="cert-link" @click="showImage('erbiaoqiyezizhi05.png')"
              >化工装置拆除施工企业安全服务能力等级证书（甲级）</span
            >
          </div>
        </div>
        <div class="bid-row">
          <van-icon name="user-o" class="icon-cyan" />
          <span class="label">单位法人：</span>
          <span class="value">周鸿</span>
          <span class="value">13891120727</span>
        </div>
        <div class="bid-row">
          <van-icon name="manager-o" class="icon-cyan" />
          <span class="label">项目经理：</span>
          <div class="personnel-right">
            <div>
              <span class="value">王振</span>
              <span class="value">18240898555</span>
            </div>
            <span class="cert-link" @click="showImage('wangzhen01.png')"
              >中华人民共和国一级建造师注册证书</span
            >
            <span class="cert-link" @click="showImage('wangzhen02.png')"
              >建筑施工企业项目负责人安全生产考核合格证书</span
            >
            <span class="cert-link" @click="showImage('wangzhen03.png')"
              >陕西省专业技术职称资格证书 - 副高级工程师</span
            >
          </div>
        </div>
        <div class="bid-row expand-row" @click="toggleExpand">
          <van-icon name="friends-o" class="icon-cyan" />
          <span class="label">其他人员：</span>
          <span class="value">共16人</span>
          <van-icon :name="isExpanded ? 'arrow-up' : 'arrow-down'" class="icon-cyan" />
        </div>
        <div class="other-personnel" v-show="isExpanded">
          <div class="personnel-item">
            <span class="personnel-role">技术负责人</span>
            <div class="personnel-right">
              <span class="personnel-name">樊智宏</span>
              <span class="cert-link" @click="showImage('fanzhihong01.png')"
                >专业技术资格证书 - 高级工程师</span
              >
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">技术员</span>
            <div class="personnel-right">
              <span class="personnel-name">朱恪炯</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">专职安全负责人</span>
            <div class="personnel-right">
              <span class="personnel-name">陈贵珍</span>
              <span class="cert-link" @click="showImage('chenguizhen01.png')"
                >建筑施工企业土建类专职安全生产管理人员安全生产考核合格证书</span
              >
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">质量负责人</span>
            <div class="personnel-right">
              <span class="personnel-name">雷骏溢</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">造价负责人</span>
            <div class="personnel-right">
              <span class="personnel-name">赵韬</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">施工员</span>
            <div class="personnel-right">
              <span class="personnel-name">吴毅丰</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">施工员</span>
            <span class="personnel-name">刘泽宇</span>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">施工员</span>
            <span class="personnel-name">张颍</span>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">质量员</span>
            <span class="personnel-name">梁熙尧</span>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">质量员</span>
            <span class="personnel-name">丁晓辉</span>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">安全员</span>
            <span class="personnel-name">李国斌</span>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">安全员</span>
            <span class="personnel-name">于金龙</span>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">安全员</span>
            <span class="personnel-name">周银鹏</span>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">材料员</span>
            <span class="personnel-name">刘苏玉</span>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">资料员</span>
            <span class="personnel-name">李毅娇</span>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">造价员</span>
            <span class="personnel-name">陈继荣</span>
          </div>
        </div>
        <div class="bid-row">
          <van-icon name="chart-trending-o" class="icon-green" />
          <span class="label">当前进度：</span>
          <span class="value green">15.27%</span>
        </div>
      </div>

      <div class="scope-box">
        <div class="scope-title">
          <van-icon name="orders-o" class="icon-cyan" />
          工程范围
        </div>
        <ul class="scope-list">
          <li><van-icon name="clock-o" class="icon-warning" />15具罐</li>
          <li><van-icon name="clock-o" class="icon-warning" />卸油口</li>
          <li><van-icon name="clock-o" class="icon-warning" />卸水口</li>
          <li><van-icon name="clock-o" class="icon-warning" />消防泵房及配电室</li>
          <li><van-icon name="clock-o" class="icon-warning" />水处理间</li>
          <li><van-icon name="clock-o" class="icon-warning" />锅炉房</li>
          <li><van-icon name="clock-o" class="icon-warning" />生产区配套</li>
          <li><van-icon name="clock-o" class="icon-warning" />数字化</li>
        </ul>
      </div>

      <van-progress
        :percentage="15.27"
        :stroke-width="8"
        color="#2563eb"
        track-color="#e5e7eb"
        class="progress"
      />
      <p class="progress-tip">预计完成日期：2026-09-30</p>
    </div>

    <!-- 三标段 -->
    <div class="bid-section bid-3">
      <div class="bid-header">
        <van-tag type="success" size="large">三标段</van-tag>
        <span class="bid-name">站外部分</span>
      </div>

      <div class="bid-info">
        <div class="bid-row">
          <van-icon name="shop-o" class="icon-cyan" />
          <span class="label">承建单位：</span>
          <span class="value cyan">陕西建工第九建设集团有限公司</span>
        </div>
        <div class="bid-row">
          <van-icon name="certificate" class="icon-cyan" />
          <span class="label">企业资质：</span>
          <div class="personnel-right">
            <span class="value">建筑工程施工总承包特级</span>
            <span class="cert-link" @click="showImage('sanbiaoqiyezizhi01.png')"
              >营业执照（副本）</span
            >
            <span class="cert-link" @click="showImage('sanbiaoqiyezizhi02.png')"
              >建筑业企业资质证书（副本）</span
            >
            <span class="cert-link" @click="showImage('sanbiaoqiyezizhi03.png')"
              >特种设备生产许可证</span
            >
            <span class="cert-link" @click="showImage('sanbiaoqiyezizhi04.png')"
              >安全生产许可证</span
            >
          </div>
        </div>
        <div class="bid-row">
          <van-icon name="user-o" class="icon-cyan" />
          <span class="label">单位法人：</span>
          <span class="value">韩建伟</span>
          <span class="value ml"></span>
        </div>
        <div class="bid-row">
          <van-icon name="manager-o" class="icon-cyan" />
          <span class="label">项目经理：</span>
          <div class="personnel-right">
            <span class="value">李海清13186308699</span>
            <span class="cert-link" @click="showImage('lihaiqing01.png')"
              >一级建造师执业资格证书</span
            >
            <span class="cert-link" @click="showImage('lihaiqing02.png')"
              >中华人民共和国一级建造师注册证书</span
            >
            <span class="cert-link" @click="showImage('lihaiqing03.png')"
              >建筑施工企业项目负责人安全生产考核合格证书</span
            >
          </div>
        </div>
        <div class="bid-row expand-row" @click="toggleExpand2">
          <van-icon name="friends-o" class="icon-cyan" />
          <span class="label">其他人员：</span>
          <span class="value">共9人</span>
          <van-icon :name="isExpanded2 ? 'arrow-up' : 'arrow-down'" class="icon-cyan" />
        </div>
        <div class="other-personnel" v-show="isExpanded2">
          <div class="personnel-item">
            <span class="personnel-role">项目技术负责人</span>
            <div class="personnel-right">
              <span class="personnel-name">余德强</span>
              <span class="cert-link" @click="showImage('yudeqiang01.png')"
                >陕西省专业技术职称资格证书 - 中级工程师</span
              >
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">项目安全员</span>
            <div class="personnel-right">
              <span class="personnel-name">李超</span>
              <span class="cert-link" @click="showImage('lichao01.png')"
                >建筑施工企业"安管人员"安全生产考核合格证书</span
              >
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">项目安全员</span>
            <div class="personnel-right">
              <span class="personnel-name">贺治州</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">施工员</span>
            <div class="personnel-right">
              <span class="personnel-name">王磊</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">质量员</span>
            <div class="personnel-right">
              <span class="personnel-name">郭磊</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">造价员</span>
            <div class="personnel-right">
              <span class="personnel-name">李雄伟</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">资料员</span>
            <div class="personnel-right">
              <span class="personnel-name">杨杰</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">材料员</span>
            <div class="personnel-right">
              <span class="personnel-name">张阳</span>
            </div>
          </div>
          <div class="personnel-item">
            <span class="personnel-role">安全员</span>
            <div class="personnel-right">
              <span class="personnel-name">刘延东</span>
            </div>
          </div>
        </div>
        <div class="bid-row">
          <van-icon name="chart-trending-o" class="icon-green" />
          <span class="label">当前进度：</span>
          <span class="value green">29.0%</span>
        </div>
      </div>

      <div class="scope-box">
        <div class="scope-title">
          <van-icon name="orders-o" class="icon-cyan" />
          工程范围
        </div>
        <ul class="scope-list">
          <li><van-icon name="clock-o" class="icon-warning" />2.6公里沥青道路及配套工程</li>
          <li>
            <van-icon name="clock-o" class="icon-warning" />DN150生活供水管线5.6公里及配套工程
          </li>
          <li><van-icon name="clock-o" class="icon-warning" />D219生产供水管线4.9公里及配套工程</li>
          <li><van-icon name="clock-o" class="icon-warning" />D133输油管线4.4公里及配套工程</li>
          <li><van-icon name="clock-o" class="icon-warning" />D114输油管线4.3公里及配套工程</li>
          <li><van-icon name="clock-o" class="icon-warning" />D219外输管线3.98公里及配套工程</li>
          <li>
            <van-icon name="clock-o" class="icon-warning" />DN150柔性复合注水管线4.9公里及配套工程
          </li>
          <li><van-icon name="clock-o" class="icon-warning" />D60天然气管线2.65公里及配套工程</li>
          <li><van-icon name="clock-o" class="icon-warning" />敷设光缆14.55公里</li>
        </ul>
      </div>

      <van-progress
        :percentage="29.0"
        :stroke-width="8"
        color="#2563eb"
        track-color="#e5e7eb"
        class="progress"
      />
      <p class="progress-tip">预计完成日期：2026-09-30</p>
    </div>

    <!-- 底部图片 -->
    <div class="footer-img">
      <img src="@/views/h5/assets/foot.png" alt="footer" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { showImagePreview } from 'vant';

const isExpanded = ref(false);
const isExpanded1 = ref(false);
const isExpanded2 = ref(false);
const isExpandedDesign = ref(false);
const isExpandedSupervision = ref(false);

const showImage = filename => {
  const imageUrl = new URL(`./assets/${filename}`, import.meta.url).href;
  showImagePreview({
    images: [imageUrl],
    showIndex: false,
    closeable: true,
    title: filename,
  });
};

const toggleExpand = () => {
  isExpanded.value = !isExpanded.value;
};

const toggleExpand1 = () => {
  isExpanded1.value = !isExpanded1.value;
};

const toggleExpand2 = () => {
  isExpanded2.value = !isExpanded2.value;
};

const toggleExpandDesign = () => {
  isExpandedDesign.value = !isExpandedDesign.value;
};

const toggleExpandSupervision = () => {
  isExpandedSupervision.value = !isExpandedSupervision.value;
};
</script>

<style lang="less" scoped>
.construction-intro {
  background-color: #fff;
  height: 100vh;
  overflow-y: auto;
}

.header-logo {
  width: 100%;
  padding: 0;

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

.info-card {
  margin: 0 12px 12px;
  padding: 16px;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
}

.card-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 12px;
}

.info-grid {
  .info-row {
    display: flex;
    align-items: flex-start;
    margin-bottom: 10px;
    font-size: 13px;
    line-height: 1.5;
  }

  .label {
    color: #6b7280;
    min-width: 70px;
  }

  .value {
    color: #374151;
    text-align: right;
    flex: 1;

    &.accent {
      color: #1d4ed8;
      font-weight: 500;
    }

    &.success {
      color: #16a34a;
      font-weight: 500;
    }
  }

  .ml {
    margin-left: 16px;
  }
}

.bid-section {
  margin: 0 12px 12px;
  padding: 16px;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    border-radius: 3px 0 0 3px;
  }

  &.bid-1::before {
    background-color: #2563eb;
  }

  &.bid-2::before {
    background-color: #06b6d4;
  }

  &.bid-3::before {
    background-color: #10b981;
  }

  &.design-section::before {
    background-color: #7c3aed;
  }

  &.supervision-section::before {
    background-color: #f59e0b;
  }
}

.bid-header {
  display: flex;
  align-items: center;
  margin-bottom: 12px;

  .bid-name {
    margin-left: 10px;
    font-size: 16px;
    font-weight: 600;
    color: #111827;
  }
}

.bid-info {
  margin-bottom: 12px;

  .bid-row {
    display: flex;
    align-items: flex-start;
    margin-bottom: 8px;
    font-size: 13px;
    flex-wrap: wrap;

    .personnel-right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      flex: 1;
      min-width: 0;

      .cert-link {
        display: block;
        margin-top: 6px;
        padding: 4px 8px;
        background: #e0f2fe;
        border-radius: 4px;
        color: #0369a1;
        font-weight: 500;
        font-size: 12px;
        max-width: 200px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        box-sizing: border-box;
      }
    }

    &.expand-row {
      cursor: pointer;
      user-select: none;
    }
  }

  .label {
    color: #6b7280;
  }

  .value {
    color: #374151;
    margin-left: auto;

    & + .value {
      margin-left: unset !important;
    }

    &.cyan {
      color: #06b6d4;
      font-weight: 600;
      margin-left: auto;
    }

    &.green {
      color: #16a34a;
      font-weight: 600;
    }

    &.clickable {
      color: #06b6d4;
      font-weight: 600;
      cursor: pointer;
      text-decoration: underline;
    }
  }
}

.icon-cyan {
  color: #06b6d4;
  margin-right: 4px;
  margin-top: 3px;
}

.icon-green {
  color: #10b981;
  margin-right: 4px;
}

.icon-success {
  color: #16a34a;
  margin-right: 4px;
}

.icon-warning {
  color: #f97316;
  margin-right: 4px;
}

.scope-box {
  background: #f9fafb;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;

  .scope-title {
    font-size: 14px;
    font-weight: 600;
    color: #111827;
    margin-bottom: 8px;
    display: flex;
    align-items: center;
  }

  .scope-list {
    list-style: none;
    padding: 0;
    margin: 0;

    li {
      display: flex;
      align-items: center;
      font-size: 13px;
      color: #6b7280;
      margin-bottom: 6px;

      &:last-child {
        margin-bottom: 0;
      }
    }
  }
}

.other-personnel {
  background: #f0f9ff;
  border-radius: 8px;
  padding: 12px;
  margin: 8px 0;

  .personnel-item {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 6px 0;
    border-bottom: 1px solid #e0f2fe;

    &:last-child {
      border-bottom: none;
    }
  }

  .personnel-role {
    color: #64748b;
    font-size: 13px;
    flex-shrink: 0;
  }

  .personnel-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    flex: 1;
    min-width: 0;

    .cert-link {
      display: inline-block;
      margin-top: 4px;
      padding: 4px 8px;
      background: #e0f2fe;
      border-radius: 4px;
      color: #0369a1;
      font-weight: 500;
      max-width: 200px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      box-sizing: border-box;
    }
  }

  .personnel-name {
    color: #1e293b;
    font-size: 13px;
    font-weight: 500;

    &.clickable {
      color: #06b6d4;
      cursor: pointer;
      text-decoration: underline;
    }
  }
}

.cert-link {
  display: inline-block;
  padding: 4px 8px;
  margin: 4px 2px 0 2px;
  background: #e0f2fe;
  border-radius: 4px;
  color: #0369a1;
  font-weight: 500;
  font-size: 12px;
  cursor: pointer;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  box-sizing: border-box;
}

.personnel-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  flex: 1;
  min-width: 0;

  .cert-link {
    display: block;
    margin-top: 6px;
    padding: 4px 8px;
    background: #e0f2fe;
    border-radius: 4px;
    color: #0369a1;
    font-weight: 500;
    max-width: 200px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    box-sizing: border-box;
  }
}

.progress {
  margin-bottom: 6px;
}

.progress-tip {
  font-size: 12px;
  color: #9ca3af;
  text-align: right;
  margin: 0;
}

.summary-card {
  margin: 0 12px 12px;
  padding: 16px;
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
}

.summary-grid {
  margin-bottom: 12px;
}

.summary-item {
  background: #f9fafb;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
  text-align: center;

  .summary-label {
    font-size: 12px;
    color: #6b7280;
    margin-bottom: 4px;
  }

  .summary-value {
    font-size: 20px;
    font-weight: bold;

    .unit {
      font-size: 12px;
      font-weight: normal;
    }

    &.cyan {
      color: #06b6d4;
    }

    &.green {
      color: #16a34a;
    }
  }
}

.project-intro {
  background: #f9fafb;
  border-radius: 8px;
  padding: 12px;

  .intro-title {
    font-size: 14px;
    font-weight: 600;
    color: #111827;
    margin-bottom: 8px;
    display: flex;
    align-items: center;
  }

  .intro-text {
    font-size: 13px;
    color: #6b7280;
    line-height: 1.6;
    margin: 0;
  }
}

.footer-img {
  margin-top: 12px;

  img {
    width: 100%;
    display: block;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
