import { login as loginApi } from '@/api/login';
import { setToken } from '@/utils/session';
import { handleUserRole } from '@/views/login/hooks/init-info.js';
import { showFailToast } from 'vant';
import { RouterView } from 'vue-router';
import config from '../../config';

export default {
  setup() {
    console.log('H5页面加载');
    function login() {
      loginApi({
        username: config.username,
        password: config.password,
      }).then(
        res => {
          setToken(res.data.token);
          handleUserRole();
        },
        err => {
          showFailToast(err.message || '登录失败');
        }
      );
    }

    login();

    return () => h(RouterView);
  },
};
