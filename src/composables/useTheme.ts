import { ref, watchEffect, onMounted } from 'vue';

// 定义模式类型
type ThemeMode = 'light' | 'dark' | 'auto';
type SystemThemeType = 'light' | 'dark'; // 系统只能是这两个

const themeMode = ref<ThemeMode>(uni.getStorageSync('theme_mode') || 'auto');
const systemTheme = ref<'light' | 'dark'>('light');

export function useTheme() {
  
  // 1. 获取系统当前主题
  const getSystemTheme = (): SystemThemeType => {
    const res = uni.getSystemInfoSync();
    // 使用 as 进行类型断言，并给定一个默认值
    const theme = (res.theme || 'light') as SystemThemeType;
    return theme;
  };

  // 2. 计算最终生效的主题类名
  const getThemeClass = () => {
    if (themeMode.value === 'auto') {
      return systemTheme.value === 'dark' ? 'theme-dark' : '';
    }
    return themeMode.value === 'dark' ? 'theme-dark' : '';
  };

  // 3. 监听模式切换
  const setThemeMode = (mode: ThemeMode) => {
    themeMode.value = mode;
    uni.setStorageSync('theme_mode', mode);
  };

  // 4. 初始化监听
  onMounted(() => {
    systemTheme.value = getSystemTheme();
    // 监听系统主题变化（仅限微信小程序等支持平台）
    uni.onThemeChange((res) => {
      systemTheme.value = res.theme;
    });
  });

  return {
    themeMode,
    setThemeMode,
    getThemeClass
  };
}