<template>
  <div ref="rootRef" class="wd-panel"
    :class="[`wd-panel--shadow-${shadow}`, { 'wd-panel--no-border': !border, 'wd-panel--card': mode === 'card', 'is-fullscreen': innerFullscreen, 'is-fullscreen-container': innerFullscreen && isContainerMode }]">
    <!-- 全屏遮罩：teleport 真实节点（document/window 模式挂 body；container 模式动态迁移到目标容器内） -->
    <teleport :to="maskTarget">
      <div v-if="fullscreenable" class="wd-panel__fullscreen-mask"
        :class="{ 'is-active': innerFullscreen, 'is-in-container': isContainerMode }" />
    </teleport>
    <div v-if="title || $slots.title" class="wd-panel__header"
      :class="{ 'is-collapsible': collapsible, 'is-icon': !!icon, 'is-short-bar': titleBar === 'short' }" role="heading"
      :aria-expanded="collapsible ? openedState : undefined" @click="onHeaderClick"
      @keydown.enter.prevent="onHeaderClick" @keydown.space.prevent="onHeaderClick">
      <div class="wd-panel__header-main"
        :class="{ 'is-desc-inline': descriptionAlign === 'right' && (mode === 'card' || titleBar === 'short') }">
        <el-icon v-if="isIconFontClass(icon)" class="wd-panel__title-icon"><i :class="icon" /></el-icon>
        <el-icon v-else-if="resolveStationIcon(icon)" class="wd-panel__title-icon">
          <component :is="resolveStationIcon(icon)" />
        </el-icon>
        <slot name="title">
          <span class="wd-panel__title" :class="{ 'is-dashed': descriptionExpandable }">{{ title }}</span>
          <span v-if="description" class="wd-panel__description"
            :class="{ 'is-folding': descriptionExpandable, 'is-right': descriptionAlign === 'right' }">{{ description }}</span>
        </slot>
      </div>
      <div v-if="$slots.extra || collapsible || fullscreenable" class="wd-panel__header-extra" @click.stop>
        <slot name="extra" />
        <!-- 自定义全屏触发元素（作用域 { fullscreen, toggle }）：提供后内置专注按钮不再渲染，点击行为由插槽内容自行绑定 -->
        <slot v-if="fullscreenable" name="fullscreen-trigger" :fullscreen="innerFullscreen" :toggle="toggleFullscreen" />
        <el-icon v-if="fullscreenable && !$slots['fullscreen-trigger']" class="wd-panel__fullscreen-trigger" role="button"
          tabindex="0" :aria-label="innerFullscreen ? '退出全屏' : '进入全屏'" @click="toggleFullscreen"
          @keydown.enter.prevent="toggleFullscreen" @keydown.space.prevent="toggleFullscreen">
          <Close v-if="innerFullscreen" />
          <FullScreen v-else />
        </el-icon>
        <el-icon v-if="collapsible" class="wd-panel__collapse-icon" :class="{ 'is-collapsed': !openedState }"
          role="button" :aria-label="openedState ? '收起' : '展开'" tabindex="0" @click="toggle"
          @keydown.enter.prevent="toggle" @keydown.space.prevent="toggle">
          <ArrowDown />
        </el-icon>
      </div>
    </div>
    <div class="wd-panel__content" :class="{ 'is-collapsed': collapsible && !openedState }">
      <div ref="contentInnerRef" class="wd-panel__content-inner">
        <!-- 全屏态且提供 #fullscreen 插槽：内容区整体替换为插槽内容（body/footer 均不渲染）；退出后恢复 -->
        <slot v-if="innerFullscreen && $slots.fullscreen" name="fullscreen" />
        <template v-else>
          <div class="wd-panel__body">
            <slot />
          </div>
          <div v-if="$slots.footer" class="wd-panel__footer">
            <slot name="footer" />
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick, type PropType, type Component } from 'vue'
import { ArrowDown, Close, FullScreen } from '@element-plus/icons-vue'
import { isIconFontClass, resolveStationIcon } from '../../lib/core/station-icon'

defineOptions({ name: 'WdPanel' })

const props = defineProps({
  /** 面板标题 */
  title: { type: String, default: '' },
  /** 标题旁描述 */
  description: { type: String, default: '' },
  /** 是否可折叠（折叠时隐藏主体与底部） */
  collapsible: { type: Boolean, default: false },
  /** 展开状态（配合 collapsible 使用，支持 v-model:opened） */
  opened: { type: Boolean, default: true },
  /** 阴影策略：always=常驻阴影 / hover=悬停时显示 / never=无阴影 */
  shadow: {
    type: String as PropType<'always' | 'hover' | 'never'>,
    default: 'hover'
  },
  /** 是否显示外边框（嵌套在卡片/弹层等容器内时可关闭） */
  border: { type: Boolean, default: true },
  /** description 展示模式：false=显示展示（默认，描述直接显示在标题旁）；true=折叠展示（标题下出现虚线，鼠标悬停标题时才显示描述） */
  descriptionExpandable: { type: Boolean, default: false },
  /** description 在标题右侧空白区的对齐方式：left=紧跟标题（默认）；right=靠面板头部右端对齐 */
  descriptionAlign: {
    type: String as PropType<'left' | 'right'>,
    default: 'left'
  },
  /** 标题左侧品牌色标识条高度形态：long=与头部同高（默认，出厂表现）；short=与标题行同高（约 22px，垂直居中对齐标题行）；icon 或 mode="card" 下标识条隐藏，该属性无效 */
  titleBar: {
    type: String as PropType<'long' | 'short'>,
    default: 'long'
  },
  /** 标题图标（@element-plus/icons-vue 名称字符串 / 图标字体 class 如 'fa-solid fa-user'（需自行引入对应 CSS）/ 直接传组件）；设置后标题前显示图标，且左侧品牌色标识条隐藏 */
  icon: { type: [String, Object] as PropType<string | Component>, default: '' },
  /** 展示模式：panel=常规分区面板（默认）；card=信息卡片（白底大圆角、标题带浅色背景块、描述换行到标题下方，适合 flex 容器一行并行多卡） */
  mode: {
    type: String as PropType<'panel' | 'card'>,
    default: 'panel'
  },
  /** 内容高度阈值（px）：collapsible=true 且内容实际高度超过该值时挂载后自动折叠；0=不自动折叠（完全撑开） */
  collapseHeight: { type: Number, default: 0 },
  /** 是否在右上角显示专注（全屏）按钮：点击后面板从原位放大至全屏（FLIP 过渡 + 遮罩淡入），全屏态按钮变为关闭；内容不重挂载、状态不丢失；提供 #fullscreen 插槽时，全屏态内容区整体替换为插槽内容；提供 #fullscreen-trigger 插槽时（作用域 { fullscreen, toggle }），内置按钮不再渲染、改渲染自定义触发元素 */
  fullscreenable: { type: Boolean, default: false },
  /** 全屏目标位置：document=铺满文档视口（默认，原地 fixed）；window=浏览器原生全屏（Fullscreen API，需用户手势触发，ESC 退出）；container=铺满 fullscreenContainer 指定的上级容器（absolute 相对容器，未找到容器时回退 document）。运行时切换仅影响下一次全屏切换 */
  fullscreenTarget: {
    type: String as PropType<'document' | 'window' | 'container'>,
    default: 'document'
  },
  /** 全屏目标容器（仅 fullscreenTarget="container" 生效）：CSS 选择器（从面板向上查找最近匹配祖先）或 HTMLElement；未设置时自动取最近的可定位祖先（position 非 static），找不到则回退 document 全屏 */
  fullscreenContainer: {
    type: [String, Object] as PropType<string | HTMLElement>,
    default: ''
  },
  /** 全屏状态（配合 fullscreenable，支持 v-model:fullscreen） */
  fullscreen: { type: Boolean, default: false }
})

const emit = defineEmits<{
  (e: 'update:opened', value: boolean): void
  (e: 'change', value: boolean): void
  (e: 'update:fullscreen', value: boolean): void
  (e: 'fullscreen-change', value: boolean): void
}>()

const innerOpened = ref(props.opened)
// 受控（v-model:opened）时跟随外部变化，非受控时使用内部状态
watch(
  () => props.opened,
  (v) => {
    innerOpened.value = v
  }
)
const openedState = computed(() => innerOpened.value)

function toggle() {
  if (!props.collapsible) return
  const next = !openedState.value
  innerOpened.value = next
  emit('update:opened', next)
  emit('change', next)
}

function onHeaderClick() {
  if (props.collapsible) toggle()
}

const contentInnerRef = ref<HTMLElement | null>(null)

// ===== 专注模式（fullscreenable）：原地全屏 FLIP 展开/收缩 =====

const rootRef = ref<HTMLElement | null>(null)

const innerFullscreen = ref(false)

/** container 模式下当前生效的全屏容器（进入时解析，退出/卸载时清空） */
const activeContainer = ref<HTMLElement | null>(null)
const isContainerMode = computed(() => !!activeContainer.value)

/** 遮罩 teleport 目标：container 模式迁移到容器内，其余挂 body */
const maskTarget = computed<HTMLElement | string>(() => activeContainer.value || 'body')

/** container 模式为 static 容器补的临时定位类（退出/卸载时移除） */
const HOST_CLASS = 'wd-fullscreen-host'
let hostClassEl: HTMLElement | null = null

/** 全屏放大过渡时长（ms） */
const ANIM_MS = 280

let animTimer: ReturnType<typeof setTimeout> | null = null
let scrollLocked = false
let prevBodyOverflow = ''

function setFullscreen(value: boolean) {
  innerFullscreen.value = value
  emit('update:fullscreen', value)
  emit('fullscreen-change', value)
}

function lockBodyScroll() {
  if (scrollLocked || typeof document === 'undefined') return
  prevBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  scrollLocked = true
}

function unlockBodyScroll() {
  if (!scrollLocked || typeof document === 'undefined') return
  document.body.style.overflow = prevBodyOverflow
  prevBodyOverflow = ''
  scrollLocked = false
}

function clearAnim() {
  if (animTimer) {
    clearTimeout(animTimer)
    animTimer = null
  }
  const el = rootRef.value
  if (el) {
    el.style.transition = ''
    el.style.transform = ''
    el.style.opacity = ''
  }
}

function viewport() {
  const w = typeof window !== 'undefined' && window.innerWidth ? window.innerWidth : 1024
  const h = typeof window !== 'undefined' && window.innerHeight ? window.innerHeight : 768
  return { w, h }
}

function clampScale(value: number) {
  return Math.min(Math.max(Number.isFinite(value) ? value : 0.85, 0.2), 5)
}

/** 判断元素是否已有定位上下文（inline style 优先，其次 computed；避免依赖样式表注入） */
function isPositioned(node: HTMLElement) {
  const inline = node.style.position
  if (inline && inline !== 'static') return true
  if (typeof getComputedStyle !== 'function') return false
  const pos = getComputedStyle(node).position
  return !!pos && pos !== 'static'
}

/** container 模式解析目标容器：显式指定（selector 从面板向上查找最近匹配祖先 / 直接传元素），未指定时取最近可定位祖先（body 除外） */
function resolveContainer(): HTMLElement | null {
  const el = rootRef.value
  if (!el || typeof document === 'undefined') return null
  const spec = props.fullscreenContainer
  if (spec instanceof HTMLElement) return spec
  if (spec) {
    const parent = el.parentElement
    return parent ? (parent.closest(spec) as HTMLElement | null) : null
  }
  let node: HTMLElement | null = el.parentElement
  while (node && node !== document.body) {
    if (isPositioned(node)) return node
    node = node.parentElement
  }
  return null
}

/** 容器无定位上下文时临时补 relative（退出/卸载时移除） */
function ensureHostPositioning(container: HTMLElement) {
  if (!isPositioned(container)) {
    container.classList.add(HOST_CLASS)
    hostClassEl = container
  }
}

function releaseHostPositioning() {
  if (hostClassEl) {
    hostClassEl.classList.remove(HOST_CLASS)
    hostClassEl = null
  }
}

let hostMinHeightEl: HTMLElement | null = null
let hostPrevMinHeight = ''

/** 进入容器全屏前快照容器高度并以 min-height 锁定：面板脱离文档流后容器不塌缩（退出时恢复）。min-height 受容器 box-sizing 影响：content-box 容器需扣减上下 padding/border，避免容器整体变高 */
function ensureHostSizing(container: HTMLElement) {
  const borderBoxHeight = Math.round(container.getBoundingClientRect().height)
  if (borderBoxHeight <= 0) return
  let minH = borderBoxHeight
  if (typeof getComputedStyle === 'function') {
    const cs = getComputedStyle(container)
    if (cs.boxSizing !== 'border-box') {
      const pad = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0)
      const bor = (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0)
      minH = Math.max(borderBoxHeight - pad - bor, 0)
    }
  }
  hostMinHeightEl = container
  hostPrevMinHeight = container.style.minHeight
  container.style.minHeight = `${minH}px`
}

function releaseHostSizing() {
  if (hostMinHeightEl) {
    hostMinHeightEl.style.minHeight = hostPrevMinHeight
    hostMinHeightEl = null
    hostPrevMinHeight = ''
  }
}

/** 全屏目标区域尺寸与中心点：container 模式取容器 rect（异常时回退视口），其余取视口 */
function targetRect() {
  const container = activeContainer.value
  if (props.fullscreenTarget === 'container' && container) {
    const r = container.getBoundingClientRect()
    const vp = viewport()
    const w = r.width || vp.w
    const h = r.height || vp.h
    return { w, h, cx: r.left + r.width / 2, cy: r.top + r.height / 2 }
  }
  const { w, h } = viewport()
  return { w, h, cx: w / 2, cy: h / 2 }
}

/** 从 (tx, ty) scale 缩放态过渡回原位（放大动画） */
function animateFrom(el: HTMLElement, tx: number, ty: number, scale: number) {
  el.style.transition = 'none'
  el.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`
  el.style.opacity = '0.45'
  void el.getBoundingClientRect()
  el.style.transition = `transform ${ANIM_MS}ms ease, opacity ${ANIM_MS}ms ease`
  el.style.transform = ''
  el.style.opacity = ''
  animTimer = setTimeout(() => {
    animTimer = null
    el.style.transition = ''
    el.style.transform = ''
    el.style.opacity = ''
  }, ANIM_MS + 50)
}

/**
 * 切换全屏状态（FLIP 原位放大/收缩动画，内容不重挂载、状态不丢失）。
 * 目标区域由 fullscreenTarget 决定：document=视口（fixed）/ window=浏览器原生全屏（Fullscreen API）/
 * container=fullscreenContainer 指定的上级容器（absolute 相对容器，未找到时回退 document）。
 * 全屏切换进行中（如 requestFullscreen 悬挂）时忽略重复触发。
 */
let fullscreenApplying = false

async function applyFullscreen(next: boolean) {
  if (fullscreenApplying || next === innerFullscreen.value) return
  fullscreenApplying = true
  try {
    await applyFullscreenInner(next)
  } finally {
    fullscreenApplying = false
  }
}

async function applyFullscreenInner(next: boolean) {
  if (next === innerFullscreen.value) return
  const el = rootRef.value
  if (!el || typeof window === 'undefined') {
    setFullscreen(next)
    return
  }
  clearAnim()

  if (next) {
    // 进入：记录原位，铺满目标区域后从原位缩放态放大到全屏
    const flowRect = el.getBoundingClientRect()
    if (props.fullscreenTarget === 'window') {
      // 浏览器原生全屏：需用户手势上下文，被拒绝（非手势/用户取消）时保持常规态
      try {
        await el.requestFullscreen?.()
      } catch (err) {
        console.warn('[WdPanel] requestFullscreen 被拒绝，未进入全屏：', err)
        return
      }
    } else if (props.fullscreenTarget === 'container') {
      const container = resolveContainer()
      if (container) {
        ensureHostPositioning(container)
        // 快照容器高度锁 min-height：面板脱离文档流后容器不塌缩，面板按原容器尺寸铺满
        ensureHostSizing(container)
        // 先让遮罩迁移到容器内（opacity 0），再激活全屏态以保证淡入过渡
        activeContainer.value = container
        await nextTick()
      } else {
        console.warn('[WdPanel] fullscreenTarget="container" 未找到目标容器，已回退 document 全屏')
      }
    }
    setFullscreen(true)
    // window 原生全屏无需锁页面滚动；document/window 回退之外的容器态（document 与回退）锁 body；container 模式页面仍可滚动
    if (props.fullscreenTarget !== 'window' && !activeContainer.value) lockBodyScroll()
    await nextTick()
    const t = targetRect()
    const scale = clampScale(Math.min(flowRect.width / t.w, flowRect.height / t.h))
    const tx = flowRect.left + flowRect.width / 2 - t.cx
    const ty = flowRect.top + flowRect.height / 2 - t.cy
    animateFrom(el, tx, ty, scale)
  } else {
    // 退出：记录全屏态，回到文档流后从全屏态收缩回原位
    const fullRect = el.getBoundingClientRect()
    setFullscreen(false)
    if (props.fullscreenTarget === 'window') {
      if (typeof document !== 'undefined' && document.fullscreenElement) {
        try {
          await document.exitFullscreen()
        } catch {
          /* 原生退出失败时忽略（可能已被 ESC 退出） */
        }
      }
    } else if (activeContainer.value) {
      releaseHostPositioning()
      releaseHostSizing()
      activeContainer.value = null
    } else {
      unlockBodyScroll()
    }
    await nextTick()
    const flowRect = el.getBoundingClientRect()
    const scale = clampScale(
      Math.min(fullRect.width / (flowRect.width || 1), fullRect.height / (flowRect.height || 1))
    )
    const tx = fullRect.left + fullRect.width / 2 - flowRect.left - flowRect.width / 2
    const ty = fullRect.top + fullRect.height / 2 - flowRect.top - flowRect.height / 2
    animateFrom(el, tx, ty, scale)
  }
}

function toggleFullscreen() {
  void applyFullscreen(!innerFullscreen.value)
}
function enterFullscreen() {
  void applyFullscreen(true)
}
function exitFullscreen() {
  void applyFullscreen(false)
}

watch(
  () => props.fullscreen,
  (value) => {
    if (value !== innerFullscreen.value) void applyFullscreen(value)
  }
)

onMounted(() => {
  if (props.fullscreen) void applyFullscreen(true)
})

/** window 模式：用户 ESC / 浏览器退出原生全屏（fullscreenchange）时同步回常规态并播放收缩动画 */
function onDocFullscreenChange() {
  if (props.fullscreenTarget !== 'window' || typeof document === 'undefined') return
  if (document.fullscreenElement || !innerFullscreen.value) return
  const el = rootRef.value
  if (!el) {
    setFullscreen(false)
    return
  }
  const fullRect = el.getBoundingClientRect()
  setFullscreen(false)
  void nextTick().then(() => {
    const flowRect = el.getBoundingClientRect()
    const scale = clampScale(
      Math.min(fullRect.width / (flowRect.width || 1), fullRect.height / (flowRect.height || 1))
    )
    const tx = fullRect.left + fullRect.width / 2 - flowRect.left - flowRect.width / 2
    const ty = fullRect.top + fullRect.height / 2 - flowRect.top - flowRect.height / 2
    animateFrom(el, tx, ty, scale)
  })
}

onMounted(() => {
  if (typeof document !== 'undefined') document.addEventListener('fullscreenchange', onDocFullscreenChange)
})

onBeforeUnmount(() => {
  clearAnim()
  unlockBodyScroll()
  releaseHostPositioning()
  releaseHostSizing()
  activeContainer.value = null
  if (typeof document !== 'undefined') document.removeEventListener('fullscreenchange', onDocFullscreenChange)
})

defineExpose({ toggleFullscreen, enterFullscreen, exitFullscreen, fullscreen: innerFullscreen })

// collapseHeight > 0 且 collapsible 时：挂载渲染完成后测量内容高度，超限则自动折叠一次
onMounted(async () => {
  if (!props.collapsible || !(props.collapseHeight > 0) || !openedState.value) return
  await nextTick()
  const el = contentInnerRef.value
  if (!el) return
  if (el.scrollHeight > props.collapseHeight) {
    innerOpened.value = false
    emit('update:opened', false)
    emit('change', false)
  }
})
</script>

<style scoped>
.wd-panel {
  width: 100%;
  /* 默认 6px，皮肤/接入方可经 --wd-panel-margin-bottom 单独定制 */
  margin-bottom: var(--wd-panel-margin-bottom, 6px);
  /* 组件级令牌回退链：--wd-panel-* 未设时回落全局令牌，皮肤可单独定制 Panel */
  background: var(--wd-panel-bg, var(--wd-bg-color, #fff));
  /* 背景素材：皮肤可挂纹理/图片（须置于 background 简写之后，否则被简写重置） */
  background-image: var(--wd-panel-bg-image, none);
  border: var(--wd-border-width, 1px) var(--wd-border-style, solid) var(--wd-panel-border-color, var(--wd-border-color-light, #e4e7ed));
  border-radius: var(--wd-panel-radius, var(--wd-radius-base, 4px));
  box-sizing: border-box;
  overflow: hidden;
  transition: box-shadow 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}

/* 阴影跟随可覆盖变量：在任意祖先/全局定义
   --wd-panel-shadow-sm / --wd-panel-shadow-md 即可换肤 */
.wd-panel--shadow-always {
  box-shadow: var(--wd-panel-shadow-sm,
      0 1px 2px rgba(16, 24, 40, 0.04),
      0 1px 6px -1px rgba(16, 24, 40, 0.06));
}

.wd-panel--shadow-hover:hover {
  border-color: var(--wd-border-color, #dcdfe6);
  box-shadow: var(--wd-panel-shadow-md,
      0 4px 8px -2px rgba(16, 24, 40, 0.08),
      0 12px 24px -4px rgba(16, 24, 40, 0.1));
  transform: translateY(-1px);
}

/* 无边框：transparent 保持盒模型一致；:hover 提优先级防止悬停阴影重新上色 */
.wd-panel--no-border,
.wd-panel--no-border:hover {
  border-color: transparent;
}

.wd-panel__header {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--wd-spacing-base, 12px);
  padding: var(--wd-panel-header-padding, var(--wd-spacing-base, 12px) var(--wd-spacing-large, 16px) var(--wd-spacing-base, 12px) 18px);
  background: var(--wd-panel-header-bg, transparent);
  border-bottom: var(--wd-border-width, 1px) var(--wd-border-style, solid) var(--wd-border-color-light, #e4e7ed);
  transition: background-color 0.2s ease;
}

/* 品牌色标识条：组件级令牌回退链，出厂保持 3px 全高主色细条 */
.wd-panel__header::before {
  content: '';
  position: absolute;
  left: 0;
  top: var(--wd-panel-title-bar-inset, 0);
  bottom: var(--wd-panel-title-bar-inset, 0);
  width: var(--wd-panel-title-bar-width, 3px);
  background: var(--wd-panel-title-bar-bg, var(--wd-color-primary, #409eff));
  border-radius: var(--wd-panel-title-bar-radius, 0 var(--wd-radius-small, 2px) var(--wd-radius-small, 2px) 0);
}

/* titleBar='short'：色条与标题行同高（默认 22px），顶部对齐标题行
   （--wd-panel-title-bar-top 默认 12px 与 header 顶部内边距一致，皮肤改 header 上内边距时需同步），
   并与左侧边框留有间距（--wd-panel-title-bar-left 默认 10px）；
   短条浮动后四角均圆角（--wd-panel-title-bar-radius 回退值与长条不同：长条贴边只圆右角）；
   短条形态下 --wd-panel-title-bar-inset 不生效 */
.wd-panel__header.is-short-bar::before {
  top: var(--wd-panel-title-bar-top, 12px);
  bottom: auto;
  left: var(--wd-panel-title-bar-left, 10px);
  height: var(--wd-panel-title-bar-height, 22px);
  border-radius: var(--wd-panel-title-bar-radius, var(--wd-radius-small, 2px));
}

/* short 模式 description 换行显示在标题下方独占整行（与 card 模式同手法，DOM 顺序不变） */
.wd-panel__header.is-short-bar .wd-panel__header-main {
  flex-wrap: wrap;
}

.wd-panel__header.is-short-bar .wd-panel__description {
  width: 100%;
}

/* short 模式 descriptionAlign='right'：描述不换行，与标题同行贴头部右端
  （覆盖上方「描述独占整行」的换行表现；left 时仍保持描述在标题下方） */
.wd-panel__header.is-short-bar .wd-panel__header-main.is-desc-inline .wd-panel__description {
  width: auto;
}

.wd-panel__header.is-icon::before {
  display: none;
}

.wd-panel__header.is-collapsible {
  cursor: pointer;
}

.wd-panel__header.is-collapsible:hover {
  background: var(--wd-bg-color-page, #f5f7fa);
}

.wd-panel__header-main {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
  flex: 1;
}

/* 标题图标：替代品牌色标识条承担视觉锚点角色，主色渲染、随行高垂直居中 */
.wd-panel__title-icon {
  align-self: center;
  font-size: 16px;
  color: var(--wd-panel-title-icon-color, var(--wd-color-primary, #409eff));
}

.wd-panel__title {
  font-size: var(--wd-font-size-base, 14px);
  font-weight: 600;
  line-height: 22px;
  color: var(--wd-panel-title-color, var(--wd-text-color-primary, #303133));
  white-space: nowrap;
}

.wd-panel__description {
  font-size: var(--wd-font-size-small, 12px);
  color: var(--wd-text-color-secondary, #909399);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* descriptionAlign='right'：description 吸收标题右侧剩余空白，贴到面板头部右端 */
.wd-panel__description.is-right {
  margin-left: auto;
}

/* descriptionExpandable=true：标题下出现虚线下划线 */
.wd-panel__title.is-dashed {
  border-bottom: 1px dashed var(--wd-text-color-secondary, #909399);
  padding-bottom: 1px;
}

/* descriptionExpandable=true：描述默认隐藏，鼠标悬停标题时淡入 + 轻微滑入 */
.wd-panel__description.is-folding {
  display: none;
}

.wd-panel__header:hover .wd-panel__description.is-folding {
  display: inline-block;
  animation: wd-panel-description-in 0.24s cubic-bezier(0.22, 0.61, 0.36, 1);
}

/* 居右对齐时从右往左滑入，位移方向与对齐方向一致 */
.wd-panel__header:hover .wd-panel__description.is-folding.is-right {
  animation-name: wd-panel-description-in-right;
}

@keyframes wd-panel-description-in {
  from {
    opacity: 0;
    transform: translateX(-4px);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes wd-panel-description-in-right {
  from {
    opacity: 0;
    transform: translateX(4px);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.wd-panel__header-extra {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}

.wd-panel__collapse-icon {
  cursor: pointer;
  color: var(--wd-text-color-secondary, #909399);
  transition: transform 0.25s ease, color 0.2s ease;
}

.wd-panel__collapse-icon:hover {
  color: var(--wd-color-primary, #409eff);
}

.wd-panel__collapse-icon.is-collapsed {
  transform: rotate(-90deg);
}

/* 右上角专注（全屏）按钮 */
.wd-panel__fullscreen-trigger {
  cursor: pointer;
  color: var(--wd-text-color-secondary, #909399);
  transition: color 0.2s ease;
  outline-offset: 2px;
}

.wd-panel__fullscreen-trigger:hover,
.wd-panel__fullscreen-trigger:focus-visible {
  color: var(--wd-color-primary, #409eff);
}

/* 全屏遮罩：teleport 到 body 的真实节点，随全屏态淡入淡出；
   层级 = 面板层级 - 1（--wd-panel-fullscreen-z-index 皮肤可覆盖，两者联动） */
.wd-panel__fullscreen-mask {
  position: fixed;
  inset: 0;
  background: var(--wd-panel-fullscreen-mask-color, rgba(0, 0, 0, 0.45));
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.28s ease;
  z-index: calc(var(--wd-panel-fullscreen-z-index, 2000) - 1);
}

.wd-panel__fullscreen-mask.is-active {
  opacity: 1;
}

/* container 模式：遮罩随 teleport 迁移到目标容器内，改为 absolute 铺满容器 */
.wd-panel__fullscreen-mask.is-in-container {
  position: absolute;
}

/* 全屏态：原地 fixed 铺满视口（内容不重挂载），
   面板切换为 flex 纵向布局：主体区自动撑满并可滚动（footer 常驻底部），圆角与外边距归零 */
.wd-panel.is-fullscreen {
  position: fixed;
  inset: 0;
  z-index: var(--wd-panel-fullscreen-z-index, 2000);
  height: 100%;
  margin-bottom: 0;
  border-radius: 0;
  display: flex;
  flex-direction: column;
}

/* container 模式：定位由 fixed 覆盖为 absolute，铺满 fullscreenContainer 指定的容器（inset 0 相对容器） */
.wd-panel.is-fullscreen.is-fullscreen-container {
  position: absolute;
}

.wd-panel.is-fullscreen > .wd-panel__content {
  flex: 1;
  min-height: 0;
}

.wd-panel.is-fullscreen .wd-panel__content-inner {
  overflow: auto;
}

/* 折叠动画：grid 1fr -> 0fr，无需测量高度 */
.wd-panel__content {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 0.28s ease;
}

.wd-panel__content.is-collapsed {
  grid-template-rows: 0fr;
}

.wd-panel__content-inner {
  overflow: hidden;
  min-height: 0;
}

.wd-panel__body {
  padding: var(--wd-panel-body-padding, var(--wd-spacing-large, 16px));
}

.wd-panel__footer {
  padding: 10px var(--wd-spacing-large, 16px);
  border-top: var(--wd-border-width, 1px) var(--wd-border-style, solid) var(--wd-border-color-light, #e4e7ed);
  background: var(--wd-panel-footer-bg, var(--wd-bg-color-page, #f5f7fa));
}

/* card 模式：白底大圆角信息卡片——头部整体带浅色背景、description 换行到标题下方、
   隐藏品牌色标识条与头部底部分割线；width:100% 配合外层 flex 容器（gap 布局）可一行并行多卡 */
.wd-panel--card {
  border-radius: var(--wd-panel-card-radius, 12px);
}

.wd-panel--card .wd-panel__header {
  border-bottom: none;
  padding: var(--wd-panel-card-header-padding, var(--wd-spacing-large, 16px));
  /* card 头部背景三级回退：--wd-panel-card-header-bg（card 专属）→ --wd-panel-header-bg（皮肤 panel 头部背景，自动联动）→ #e4e9f0 */
  background: var(--wd-panel-card-header-bg, var(--wd-panel-header-bg, #f8f8f8));
  border-radius: var(--wd-panel-card-radius, 12px) var(--wd-panel-card-radius, 12px) 0 0;
}

.wd-panel--card .wd-panel__header::before {
  display: none;
}

/* 标题行 + 描述换行：header-main 允许换行，description 独占整行掉到标题下方 */
.wd-panel--card .wd-panel__header-main {
  flex-wrap: wrap;
  row-gap: var(--wd-panel-card-title-gap, 6px);
}

.wd-panel--card .wd-panel__description {
  width: 100%;
}

/* card 模式 descriptionAlign='right'：描述不换行，与标题同行贴头部右端并垂直居中
   （覆盖上方「描述独占整行」的换行表现；left 时仍保持描述在标题下方） */
.wd-panel--card .wd-panel__header-main.is-desc-inline {
  align-items: center;
}

.wd-panel--card .wd-panel__header-main.is-desc-inline .wd-panel__description {
  width: auto;
}
</style>

<style>
/* fullscreenTarget="container"：容器为 static 时补定位上下文（容器为外部 DOM，scoped 样式无法命中，需全局类） */
.wd-fullscreen-host {
  position: relative !important;
}
</style>
