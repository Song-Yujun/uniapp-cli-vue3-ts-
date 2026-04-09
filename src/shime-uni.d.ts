export {}
import CustomHeader from './components/CustomHeader/CustomHeader.vue'

declare module "vue" {
  type Hooks = App.AppInstance & Page.PageInstance;
  interface ComponentCustomOptions extends Hooks {}
}
declare module '@vue/runtime-core' {
  export interface GlobalComponents {
    CustomHeader: typeof CustomHeader
  }
}