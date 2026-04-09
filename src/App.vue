<script setup lang="ts">
import { onLaunch, onShow, onHide } from "@dcloudio/uni-app";
onLaunch(() => {
  console.log("App Launch");
});
onShow(() => {
  console.log("App Show");
});
onHide(() => {
  console.log("App Hide");
});
</script>
<style lang="scss">
/* 关键：引入你的主题文件 */
@import "@/styles/theme.scss";

/* 额外补充：确保全局无死角 */
page {
  width: 100%;
  height: 100%;
}
</style>
