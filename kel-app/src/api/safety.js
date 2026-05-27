import service from '../utils/service';
import config from '../config';

/**
 * 按人员类型分组统计施工人员数量
 * @returns {Promise}
 */
export const getPersonTypeGroupByPersonType = () => {
  return service.get(`${config.url}/business/constructionPerson/personTypeGroupByPersonType`);
};

/**
 * 按标段和人员类型分组统计施工人员数量
 * @param {string} section - 标段名称（一标段、二标段、三标段）
 * @returns {Promise}
 */
export const getPersonTypeGroupByPersonTypeBySection = (section) => {
  return service.get(`${config.url}/business/constructionPerson/personTypeGroupByPersonType`, {
    params: { section },
  });
};

/**
 * 获取施工人员列表（分页）
 * @param {Object} query - 查询参数 { pageNum, pageSize, personName, personType, section, workType }
 * @returns {Promise}
 */
export const listConstructionPerson = (query) => {
  return service.get(`${config.url}/business/constructionPerson/list`, {
    params: query,
    paramsSerializer: (params) => {
      const list = [];
      for (const key in params) {
        if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
          list.push(`${key}=${encodeURIComponent(params[key])}`);
        }
      }
      return list.join('&');
    },
  });
};

/**
 * 获取施工人员详情
 * @param {number} id - 主键ID
 * @returns {Promise}
 */
export const getConstructionPersonInfo = (id) => {
  return service.get(`${config.url}/business/constructionPerson/${id}`);
};

