import { defineStore } from 'pinia';
import { ref } from 'vue';

export const themeStore = defineStore('theme', () => {
  const theme = ref('light');
  function changeTheme(data) {
    if (data) {
      theme.value = data;
    } else {
      theme.value = theme.value === 'dark' ? 'light' : 'dark';
    }

    // 写死
    theme.value = 'light';
  }
  return {
    theme,
    changeTheme,
  };
});
