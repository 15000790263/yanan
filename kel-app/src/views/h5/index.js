import { login as loginApi } from '@/api/login';
import { setToken } from '@/utils/session';
import { handleUserRole } from '@/views/login/hooks/init-info.js';
import { showFailToast, showLoadingToast, closeToast } from 'vant';
import { RouterView } from 'vue-router';
import config from '../../config';
import { h } from 'vue';

export default {
  beforeRouteEnter() {
    showLoadingToast({
      message: '加载中...',
      forbidClick: true,
    });
    return new Promise((resolve, reject) => {
      loginApi({
        username: config.username,
        password: config.password,
      })
        .then(
          res => {
            setToken(res.data.token);
            handleUserRole();
            resolve();
          },
          err => {
            showFailToast(err.message || '登录失败');
            reject(err);
          }
        )
        .finally(closeToast);
    });
  },
  setup: () => () => h(RouterView),
};
