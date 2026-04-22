import service from '../utils/service';
import config from '../config';

/**
 * 获取进度计划列表
 * @param {Object} query - 查询参数
 * @returns {Promise}
 */
export const getScheduleList = (query) => {
  return service.get(`${config.url}/business/schedule/list`, {
    params: {
      pageNum: 1,
      pageSize: 10,
      ...query
    }
  });
};

/**
 * 获取进度计划详情
 * @param {number} id - 进度计划ID
 * @returns {Promise}
 */
export const getScheduleDetail = (id) => {
  return service.get(`${config.url}/business/schedule/${id}`);
};

/**
 * 获取进度计划统计：各状态数量及总数量
 * @returns {Promise}
 */
export const getScheduleStats = () => {
  return service.get(`${config.url}/business/schedule/stats`);
};

/**
 * 获取进度计划进度统计：总体进度百分比、一标段进度、二标段进度、三标段进度
 * @returns {Promise}
 */
export const getScheduleProgress = () => {
  return service.get(`${config.url}/business/schedule/progress`);
};

/**
 * 获取进度计划列表（甘特图数据）
 * @param {Object} query - 查询参数
 * @returns {Promise}
 */
export const listSchedule = (query) => {
  return service.get(`${config.url}/business/schedule/list`, {
    params: query
  });
};
