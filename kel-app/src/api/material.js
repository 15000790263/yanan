import service from '../utils/service';
import config from '../config';

/**
 * 获取物资报验列表
 * @param {Object} query - 查询参数
 * @returns {Promise}
 */
export const getMaterialList = (query) => {
  return service.get(`${config.url}/business/materialVerify/list`, {
    params: {
      pageNum: 1,
      pageSize: 10,
      ...query
    }
  });
};

/**
 * 获取物资报验详情
 * @param {number} id - 物资报验ID
 * @returns {Promise}
 */
export const getMaterialDetail = (id) => {
  return service.get(`${config.url}/business/materialVerify/${id}`);
};

/**
 * 获取物资计划详情
 * @param {number} id - 物资计划ID
 * @returns {Promise}
 */
export const getMaterialPlanDetail = (id) => {
  return service.get(`${config.url}/business/materialPlan/${id}`);
};

/**
 * 新增物资报验
 * @param {Object} data - 物资报验数据
 * @returns {Promise}
 */
export const addMaterial = (data) => {
  return service.post(`${config.url}/business/materialVerify`, data);
};

/**
 * 修改物资报验
 * @param {Object} data - 物资报验数据
 * @returns {Promise}
 */
export const updateMaterial = (data) => {
  return service.put(`${config.url}/business/materialVerify`, data);
};

/**
 * 删除物资报验
 * @param {Array} ids - 物资报验ID列表
 * @returns {Promise}
 */
export const deleteMaterial = (ids) => {
  return service.delete(`${config.url}/business/materialVerify/${ids}`);
};

/**
 * 导出物资报验列表
 * @param {Object} query - 查询参数
 * @returns {Promise}
 */
export const exportMaterial = (query) => {
  return service.post(`${config.url}/business/materialVerify/export`, null, {
    params: query
  });
};

/**
 * 获取物资进场统计（重量）
 * @returns {Promise}
 */
export const getMaterialEntryWeightStatistics = () => {
  return service.get(`${config.url}/business/materialEntry/weight/statistics`);
};

/**
 * 获取月度进场趋势
 * @param {Object} query - 查询参数 { deptId }
 * @returns {Promise}
 */
export const getMaterialEntryMonthlyTrend = (query) => {
  return service.get(`${config.url}/business/materialEntry/monthly/trend`, { params: query });
};

/**
 * 获取物资报验统计数据
 * @returns {Promise}
 */
export const getMaterialStatistics = () => {
  return service.get(`${config.url}/business/material/statistics`);
};

/**
 * 获取物资分类树
 * @returns {Promise}
 */
export const getMaterialCategoryTree = () => {
  return service.get(`${config.url}/business/material/category/tree`);
};

/**
 * 获取管材物资进场列表
 * @param {Object} query - 查询参数
 * @returns {Promise}
 */
export const getMaterialPipeList = (query) => {
  return service.get(`${config.url}/business/materialPipe/list`, { params: query });
};

/**
 * 获取物资进场列表（土建类）
 * @param {Object} query - 查询参数
 * @returns {Promise}
 */
export const getMaterialEntryList = (query) => {
  return service.get(`${config.url}/business/materialEntry/list`, { params: query });
};

/**
 * 获取板材物资进场列表
 * @param {Object} query - 查询参数
 * @returns {Promise}
 */
export const getMaterialPlateList = (query) => {
  return service.get(`${config.url}/business/materialPlate/list`, { params: query });
};

/**
 * 获取三级物资类型列表
 * @param {Object} query - 查询参数 { level1, level2 }
 * @returns {Promise}
 */
export const getMaterialLevel3List = (query) => {
  return service.get(`${config.url}/business/material/level3/list`, { params: query });
};
