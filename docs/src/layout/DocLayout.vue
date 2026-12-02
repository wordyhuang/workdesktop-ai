<template>
  <div class="doc-layout">
    <!-- 文档站外壳：用 WdStation 构建（左侧分组可折叠菜单：children → el-sub-menu + 内容区 + 底栏，无分导台） -->
    <wd-station v-model:active-group="activeGroupKey" v-model:active-menu="activeMenuKey" title="WorkDesktop"
      :logo="BrandMark" :menu-groups="menuGroups" menus="group" header-mode="title" menu-mode="side" content-mode="page"
      router-mode="router" :toolbar-config="toolbarConfig" copyright="© 2026 WorkDesktop"
      :footer-info="footerInfo" @settings="skinVisible = true" :collapsible="false" :show-header-title="false"
      filter="doc-shell">
      <!-- 顶栏吸顶路径：自动联动模式（WdPath mode="auto" + WdStation 同 filter=doc-shell）。
           常驻显示，路径段由 Station 菜单链 + 内容区标题自动驱动。 -->
      <template #header-center>
        <wd-path
          ref="stickyPathRef"
          class="doc-sticky-title"
          mode="auto"
          filter="doc-shell"
          :show-home="false"
          container=".wd-station__content"
          animation="slide"
        />
      </template>
      <!-- 顶栏右侧：帮助指引（首次到访自动开启，之后可随时重开）+ 皮肤切换入口。
           形态与 Station 内置工具一致：纯 icon + click（原生 title 提示）。 -->
      <template #header-right>
        <el-icon
          class="guide-entry"
          title="帮助指引"
          role="button"
          aria-label="帮助指引"
          @click="guideVisible = true"
        ><QuestionFilled /></el-icon>
        <el-icon
          class="skin-entry"
          title="切换皮肤"
          role="button"
          aria-label="切换皮肤"
          @click="skinVisible = true"
        ><Brush /></el-icon>
      </template>
    </wd-station>

    <!-- 站点框架开启指引（WdGuide）：介绍当前示例 Station 外壳的各区域；
         「不再显示」/「完成」写入 localStorage 后本设备不再自动开启（× / ESC 仅本次关闭），
         右上角「帮助指引」icon 可随时重新开启。 -->
    <wd-guide
      v-model="guideVisible"
      :steps="guideSteps"
      skip-text="不再显示"
      @skip="rememberGuide"
      @finish="rememberGuide"
    />

    <!-- 内容区右侧悬浮快速导航：自动扫描 .wd-station__content 内 H1~H4 标题，
         滚动高亮当前章节；用 fixed 定位悬浮在视口右侧，不抢文档流。
         注意：Station 在 router 模式下内容区只渲染 RouterView，默认插槽不会落地，
         因此挂到 Station 外层、用 fixed 定位跟随视口。 -->
    <wd-anchor
      class="doc-anchor"
      container=".wd-station__content"
      position="fixed"
      :offset="64"
    />

    <!-- 全站主题皮肤：挂到 WdStation 顶栏 settings 工具，点击打开抽屉 -->
    <el-drawer v-model="skinVisible" title="全站主题皮肤" size="420px">
      <div class="skin-picker">
        <p class="skin-picker__tip">
          组件库 14 套系统预设皮肤，选择后经 <code>theme.skin</code> 一键套用，全站实时换肤（Element 组件联动）。
          <el-tag size="small" type="info" effect="plain">刷新恢复默认</el-tag>
        </p>
        <div v-for="s in SITE_SKINS" :key="s.key" class="skin-item" :class="{ 'is-active': s.key === currentSkinKey }"
          role="button" tabindex="0" @click="applySkin(s.key)" @keydown.enter="applySkin(s.key)">
          <div class="skin-swatches">
            <i v-for="c in swatchesOf(s)" :key="c.key" class="skin-swatch" :style="{ background: c.value }"
              :title="c.key" />
          </div>
          <div class="skin-item__main">
            <b>{{ s.label }}</b>
            <span>{{ s.desc }}</span>
          </div>
          <el-icon v-if="s.key === currentSkinKey" class="skin-item__check">
            <CircleCheckFilled />
          </el-icon>
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Brush, CircleCheckFilled, QuestionFilled } from '@element-plus/icons-vue'
import { WdPath, WdAnchor, WdGuide, useGlobalConfig } from '../../../src'
import { componentNav } from '../api-meta'
import { SITE_SKINS, currentSkinKey, swatchesOf, applySkin } from '../skins'
import BrandMark from '../components/BrandMark.vue'

const skinVisible = ref(false)

/* ---------- 站点框架开启指引 ---------- */

/** 「不再显示」/「完成」后的本设备记忆键（localStorage） */
const GUIDE_KEY = 'wd-docs-guide-dismissed'

const guideVisible = ref(false)

onMounted(() => {
  // 首次到访（无记忆）延迟自动开启：等 Station 外壳与首屏渲染稳定后再弹
  if (!localStorage.getItem(GUIDE_KEY)) {
    window.setTimeout(() => { guideVisible.value = true }, 400)
  }
})

/** 「不再显示」/「完成」后本设备不再自动开启（× / ESC 仅关闭本次，不记忆） */
function rememberGuide() {
  localStorage.setItem(GUIDE_KEY, '1')
}

/** 指引步骤：介绍当前示例 Station 外壳框架（各 target 均为常驻外壳区域，无需滚动） */
const guideSteps = [
  {
    target: '.wd-station',
    title: '欢迎使用 WorkDesktop 文档站',
    description:
      '本站基于 WdStation 布局组件搭建：左侧菜单导航 + 顶栏（路径 / 工具）+ 内容工作区 + 底栏版本信息。跟随指引快速认识各区域，约 1 分钟。',
    placement: 'center' as const,
    scrollIntoView: false
  },
  {
    target: '.wd-station__aside',
    title: '左侧导航菜单',
    description:
      '分组可折叠菜单：9 个组件分组、场景示例（工作台 / 统计中心 / 设置中心等完整业务页）与工具指南，点击菜单项切换页面。',
    placement: 'right' as const,
    scrollIntoView: false
  },
  {
    target: '.wd-station__header-center',
    title: '吸顶路径',
    description: '顶栏中部实时显示「文档 / 分组 / 页面」的层级路径，随菜单与内容区标题自动联动，点击路径段可快速回跳。',
    placement: 'bottom' as const,
    scrollIntoView: false
  },
  {
    target: '.wd-station__header-right',
    title: '换肤与帮助',
    description: '画刷按钮打开全站换肤抽屉（14 套预设皮肤实时切换）；问号按钮可随时重新打开本指引。',
    placement: 'bottom' as const,
    scrollIntoView: false
  },
  {
    target: '.wd-station__content',
    title: '内容工作区',
    description:
      '组件文档页包含可运行示例与完整 API 说明；场景示例页是用 Wd 组件搭建的完整业务页面；右侧悬浮锚点可快速跳转当前页章节。',
    placement: 'center' as const,
    scrollIntoView: false
  },
  {
    target: '.wd-station__footer',
    title: '版本信息',
    description: '底栏展示组件库版本号与版权信息。介绍完毕，开始探索吧！',
    placement: 'top' as const,
    scrollIntoView: false
  }
]

/** 底栏版本信息：版本号统一从全局配置读取（src/lib/configs/default-config.ts 的 version） */
const footerInfo = `v${useGlobalConfig().version} · Vue3 + ElementPlus`

/** 顶栏工具点位全部关闭（refresh/settings/user/login）；皮肤入口为 header-right 插槽的画刷按钮 */
const toolbarConfig = { refresh: 'none', settings: 'none', user: 'none', login: 'none' }

/**
 * 导航映射为 WdStation 分组菜单（分组可折叠形态）：
 * - 单分组承载全部菜单；组内「带 children 的节点」由 WdStation 渲染为 el-sub-menu（可折叠分组），
 *   无 children 的节点为平铺菜单项（el-menu-item）
 * - 概览：首页（平铺）
 * - 组件分组：复用 componentNav，每组一个可折叠节点（path → /components/{path}；
 *   菜单显示名去掉 Wd 前缀，如 WdDataGrid → DataGrid）；
 *   「核心基础设施」组末尾额外挂独立页「全局样式 / 主题」（/theme）与「组件联动」（/linkage）
 * - 工具指南：Playground / 场景搭建指引
 * - 场景示例：可运行的业务场景完整页面（工作台等），菜单链随 Path 自动联动
 * 菜单项 path 与路由一致，router 模式点击跳转。
 */
/** 一级分组图标（分组 label → @element-plus/icons-vue 名称） */
const GROUP_ICONS: Record<string, string> = {
  核心基础设施: 'Cpu',
  数据组件: 'DataAnalysis',
  表单组件: 'Tickets',
  按钮组件: 'Pointer',
  容器组件: 'Box',
  表单元素: 'EditPen',
  页面元素: 'Files',
  布局组件: 'Grid'
}

/** 组件菜单图标（菜单 path → 图标名），覆盖全部组件页与独立页 */
const COMPONENT_ICONS: Record<string, string> = {
  // 核心基础设施
  'use-config': 'Tools',
  'use-request': 'RefreshRight',
  'custom-skin': 'Brush',
  // 数据组件
  datagrid: 'List',
  'editable-grid': 'Operation',
  viewer: 'View',
  requester: 'DataLine',
  // 表单组件
  dataform: 'Document',
  // 按钮组件
  'api-button': 'Promotion',
  'confirm-button': 'CircleCheck',
  'dialog-button': 'ChatDotRound',
  'popconfirm-button': 'QuestionFilled',
  'prompt-button': 'ChatLineRound',
  'route-button': 'Position',
  'tips-button': 'InfoFilled',
  'drawer-button': 'Expand',
  'station-tab-button': 'CollectionTag',
  // 容器组件
  drawer: 'Fold',
  iframe: 'Film',
  panel: 'Memo',
  'search-panel': 'Search',
  // 表单元素
  'form-item': 'Edit',
  'search-item': 'Filter',
  select: 'Select',
  'auto-complete': 'Connection',
  'checkbox-list': 'Checked',
  'radio-list': 'Aim',
  switch: 'Switch',
  'date-range-picker': 'Calendar',
  upload: 'Upload',
  'image-upload': 'Picture',
  // 页面元素
  'card-rail': 'CreditCard',
  guide: 'Compass',
  path: 'Location',
  anchor: 'Flag',
  tips: 'ChatRound',
  tag: 'PriceTag',
  // 布局组件
  station: 'OfficeBuilding',
  // 独立页
  '/theme': 'Sunny',
  '/linkage': 'Share'
}

interface DocMenuNode {
  title: string
  path?: string
  icon?: string
  children?: DocMenuNode[]
}

const menuGroups: { key: string; title?: string; menus: DocMenuNode[] }[] = [
  {
    key: 'docs',
    // 单分组平铺不显示分组头，此 title 仅作为自动联动 Path 的菜单链根节点（“文档 / 分组 / 菜单”链首）
    title: '文档',
    menus: [
      { title: '首页', path: '/', icon: 'HomeFilled' },
      ...componentNav.map((g) => ({
        title: g.label,
        icon: GROUP_ICONS[g.label],
        children: [
          ...g.items.map((c) => ({ title: c.name.replace(/^Wd/, ''), path: `/components/${c.path}`, icon: COMPONENT_ICONS[c.path] })),
          // 「全局样式 / 主题」「组件联动」独立页挂在核心基础设施分组下
          ...(g.label === '核心基础设施'
            ? [
                { title: '全局样式 / 主题', path: '/theme', icon: COMPONENT_ICONS['/theme'] },
                { title: '组件联动', path: '/linkage', icon: COMPONENT_ICONS['/linkage'] }
              ]
            : [])
        ]
      })),
      {
        title: '场景示例',
        icon: 'Menu',
        children: [
          { title: '工作台', path: '/scenario/workbench', icon: 'Monitor' },
          { title: '专注工作台', path: '/scenario/focus', icon: 'Timer' },
          { title: '统计中心', path: '/scenario/stats', icon: 'DataAnalysis' },
          { title: '设置中心', path: '/scenario/settings', icon: 'Setting' }
        ]
      },
      {
        title: '工具指南',
        icon: 'Collection',
        children: [
          { title: 'Playground', path: '/playground', icon: 'MagicStick' },
          { title: '场景搭建指引', path: '/scenario-guide', icon: 'Guide' }
        ]
      }
    ]
  }
]

/**
 * 受控高亮：activeGroup / activeMenu 由当前路由反查驱动。
 * WdStation 内部对 $route 的引用在 setup 顶层固化，冷启动（刷新/地址栏直达）时
 * 其内置 route.path 监听不会再触发，反查会停在默认分组；这里改用 vue-router 官方
 * useRoute()（响应式、随导航更新）在展示层受控同步，可覆盖刷新/直达/前进后退。
 * 菜单 _key 规则同 WdStation assignKeys：${groupKey}:${path}（菜单项无 name，取 path；
 * children 与平铺项共用所属分组 groupKey）。
 */
const route = useRoute()
const activeGroupKey = ref('')
const activeMenuKey = ref('')

function findNav(path: string): { groupKey: string; menuKey: string } | null {
  for (const g of menuGroups) {
    for (const m of g.menus) {
      if (m.path === path) return { groupKey: g.key, menuKey: `${g.key}:${m.path}` }
      if (m.children) {
        for (const c of m.children) {
          if (c.path === path) return { groupKey: g.key, menuKey: `${g.key}:${c.path}` }
        }
      }
    }
  }
  return null
}

watch(
  () => route.path,
  (path) => {
    const hit = findNav(path)
    if (hit) {
      activeGroupKey.value = hit.groupKey
      activeMenuKey.value = hit.menuKey
    }
  },
  { immediate: true }
)

/**
 * 顶栏吸顶路径（WdPath mode=auto 与 WdStation 同 filter=doc-shell 自动联动）。
 * Path 组件内部已通过 Station 菜单链 + 内容区标题 + 路由自身驱动刷新；
 * 但受控菜单高亮（本布局 watch route.path 反查同步 activeMenu）与 Path 的 $route
 * 监听在同一 UE 更新周期存在触发时序先后，为避免地址栏直达 / 前进后退等非点击导航
 * 读到旧菜单链，这里在路由切换完成（下个 tick）后主动调一次 Path.refresh() 兜底对齐。
 */
const stickyPathRef = ref<InstanceType<typeof WdPath>>()

watch(() => route.path, () => nextTick(() => stickyPathRef.value?.refresh()))
</script>

<style>
/* 全局根盒模型：清除 body 默认 8px margin，打通 100% 高度链，避免 window 级滚动条 */
html,
body,
#app {
  margin: 0;
  height: 100%;
}
</style>

<style scoped>
.doc-layout {
  height: 100vh;
  overflow: hidden;
}

/* —— 顶栏吸顶路径（Path 组件）：常驻显示；约束宽度、单行渲染避免换行 —— */
.doc-sticky-title {
  max-width: 60%;
}

/* Path 自动模式更新时的路径变化过渡由组件内 animation="slide" 负责，此处无需额外显隐动画 */

/* el-breadcrumb 默认 flex-wrap: wrap，在顶栏有限宽度内改为单行，超长路径由段内省略兜底 */
.doc-sticky-title :deep(.el-breadcrumb) {
  flex-wrap: nowrap;
  min-width: 0;
}

/* —— 皮肤抽屉内容 —— */
.skin-picker__tip {
  margin: 0 0 12px;
  font-size: 13px;
  color: var(--wd-text-color-regular, #606266);
  line-height: 1.7;
}

.skin-picker__tip .el-tag {
  margin-left: 6px;
  vertical-align: 1px;
}

.skin-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid var(--wd-border-color-light, #e4e7ed);
  border-radius: 8px;
  margin-bottom: 8px;
  cursor: pointer;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  background: var(--wd-bg-color, #fff);
}

.skin-item:hover {
  border-color: var(--wd-color-primary, #409eff);
}

.skin-item.is-active {
  border-color: var(--wd-color-primary, #409eff);
  box-shadow: 0 0 0 1px var(--wd-color-primary, #409eff) inset;
}

.skin-item:focus-visible {
  outline: 2px solid var(--wd-color-primary, #409eff);
  outline-offset: 1px;
}

.skin-swatches {
  display: flex;
  flex: none;
}

.skin-swatch {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  border: 1px solid rgba(0, 0, 0, 0.08);
}

.skin-swatch+.skin-swatch {
  margin-left: -5px;
}

.skin-item__main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.skin-item__main b {
  font-size: 14px;
  font-weight: 600;
  color: var(--wd-text-color-primary, #303133);
}

.skin-item__main span {
  font-size: 12px;
  color: var(--wd-text-color-secondary, #909399);
  line-height: 1.5;
}

.skin-item__check {
  color: var(--wd-color-primary, #409eff);
  font-size: 16px;
  flex: none;
}

/* —— 顶栏帮助指引 / 皮肤入口 icon：与 Station 内置工具（wd-station__tool）同形态。
   Station 的 tool 样式为 scoped，对插槽内容不生效，故此处自持同样式 —— */
.guide-entry,
.skin-entry {
  flex: none;
  cursor: pointer;
  font-size: 16px;
  color: var(--wd-text-color-regular, #555b63);
}

.guide-entry:hover,
.skin-entry:hover {
  color: var(--wd-color-primary, #1677ff);
}

/* —— 内容区右侧悬浮快速导航 —— */
.doc-anchor {
  right: 12px;
  top: 80px;
  max-width: 160px;
  font-size: 12px;
}
</style>
