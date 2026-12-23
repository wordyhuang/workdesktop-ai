import{d as X,r as f,o as M,c as Y,a as s,w as o,b as e,u as i,t as d,e as m,m as Z,I as tt,J as G,L as W,M as et,f as h,g as _,N as ot,O as st,_ as nt}from"./index-CP5Z9Bwg.js";import{s as a}from"./station-data-DGztJfk-.js";const lt={class:"example-page"},at={class:"station-stage"},it={class:"station-demo-page"},rt={class:"station-stage"},ut={class:"station-demo-page"},pt={class:"station-stage"},dt={class:"station-demo-page"},mt={class:"empty-switch"},ct={class:"station-stage"},ft={class:"station-demo-page"},gt={class:"empty-switch"},vt={class:"station-stage"},kt={class:"station-demo-page"},ht={class:"station-stage"},_t={class:"station-demo-page"},yt={class:"station-stage"},wt={class:"station-demo-page"},bt={class:"station-stage"},Dt={class:"station-demo-page"},St={class:"station-stage"},Gt={class:"station-demo-page"},Wt={class:"station-stage"},$t={class:"slot-logo-text"},Pt={class:"slot-menu-top"},Nt={class:"slot-menu-bottom"},Mt={class:"station-demo-page"},zt={class:"slot-id-tip"},Ct={class:"station-stage"},Jt={class:"station-demo-page"},Ot=`<template>
  <el-radio-group v-model="emptyDemo" size="small">
    <el-radio-button value="partial">部分分组为空（hide-empty-group 生效）</el-radio-button>
    <el-radio-button value="all">全部分组为空（hide-empty-nav 隐藏分导台）</el-radio-button>
  </el-radio-group>

  <wd-station
    title="WorkDesktop" logo="Platform"
    :menu-groups="emptyDemo === 'all' ? menuGroupsAllEmpty : menuGroupsSparse"
    hide-empty-nav hide-empty-group
    user-name="张管理员" copyright="© 2026 WorkDesktop"
    router-mode="html"
    @menu-select="onMenuSelect"
  >
    <div>内容区</div>
  </wd-station>
</template>

<script setup>
import { ref } from 'vue'

const emptyDemo = ref('partial')

// 部分分组为空：blank 组 menus: [] → 开启 hide-empty-group 后不渲染（分导台条目与侧边分组标题同步消失）
const menuGroupsSparse = [
  { key: 'workspace', title: '工作区', icon: 'Monitor', menus: [{ title: '工作台', path: '/work/dashboard' }] },
  { key: 'operation', title: '运营中心', icon: 'DataLine', menus: [{ title: '数据报表', path: '/operation/report' }] },
  { key: 'blank', title: '占位分组', menus: [] }
]

// 全部分组为空：所有分组无实际菜单 → 开启 hide-empty-nav 后整个分导台隐藏，顶栏回退系统标题
const menuGroupsAllEmpty = [
  { key: 'blank', title: '占位分组', menus: [] },
  { key: 'empty', title: '空分组', menus: [] }
]
<\/script>`,xt=`<template>
  <el-radio-group v-model="titleDemo" size="small">
    <el-radio-button value="on">竖排 icon + title（默认）</el-radio-button>
    <el-radio-button value="off">仅 icon（EP 原生折叠形态）</el-radio-button>
  </el-radio-group>

  <wd-station
    v-model:collapsed="collapsed"
    title="WorkDesktop" logo="Platform"
    :menu-groups="menuGroups"
    :collapsed-show-title="titleDemo === 'on'"
    user-name="张管理员" copyright="© 2026 WorkDesktop"
    router-mode="html"
    @menu-select="onMenuSelect"
  >
    <div>内容区</div>
  </wd-station>
</template>

<script setup>
import { ref } from 'vue'

// 初始折叠，直接呈现两种折叠形态差异；点击左下角折叠按钮可展开/收起
const collapsed = ref(true)
const titleDemo = ref('on')

const menuGroups = [
  { key: 'workspace', title: '工作区', icon: 'Monitor', menus: [{ title: '工作台', path: '/work/dashboard' }, { title: '消息中心', path: '/work/messages' }] },
  { key: 'system', title: '系统设置', icon: 'Setting', menus: [{ title: '用户管理', path: '/sys/user' }] }
]

function onMenuSelect(item) {
  console.log('menu-select', item)
}
<\/script>`,Ft=X({__name:"station",setup(Vt){const z=`<wd-station
  title="WorkDesktop" logo="Platform"
  :menu-groups="menuGroups"
  :toolbar-config="{ refresh: 'left' }"
  user-name="张管理员"
  copyright="© 2026 WorkDesktop"
  footer-info="v1.0 演示环境"
  router-mode="html"
  @menu-select="onMenuSelect"
>
  <div>内容区</div>
</wd-station>

<script setup>
// menuGroups：左侧菜单分组数据（完整 JSON，见同目录 station-data.json）
const menuGroups = ${JSON.stringify(a.menuGroups,null,2)}
<\/script>`,C=`<wd-station :menus="flatMenus" router-mode="html">
  <div>内容区</div>
</wd-station>

<script setup>
// flatMenus：扁平菜单数据，按 group / groupKey 自动聚合，无组项归「默认」组
const flatMenus = ${JSON.stringify(a.flatMenus,null,2)}
<\/script>`,J=`<wd-station :menu-groups="menuGroups" content-mode="tabs" router-mode="html">
  <div>内容区</div>
</wd-station>

<script setup>
// menuGroups：左侧菜单分组数据（完整 JSON，见同目录 station-data.json）
// 菜单项 affix: true → 固定标签，挂载自动开启、不可关闭
const menuGroups = ${JSON.stringify(a.menuGroups,null,2)}
<\/script>`,O=`<wd-station :menu-groups="menuGroups" menu-mode="top" router-mode="html">
  <div>内容区</div>
</wd-station>

<script setup>
// menuGroups：左侧菜单分组数据（完整 JSON，见同目录 station-data.json）
const menuGroups = ${JSON.stringify(a.menuGroups,null,2)}
<\/script>`,x=`<wd-station :menu-groups="menuGroups" header-mode="title" router-mode="html">
  <div>内容区</div>
</wd-station>

<script setup>
// menuGroups：左侧菜单分组数据（完整 JSON，见同目录 station-data.json）
const menuGroups = ${JSON.stringify(a.menuGroups,null,2)}
<\/script>`,F=`<template>
  <wd-station
    title="WorkDesktop" logo="Platform"
    :menu-groups="menuGroups"
    filter="demo-linkage"
    user-name="张管理员"
    copyright="© 2026 WorkDesktop"
    footer-info="等待联动指令…"
    router-mode="html"
    @refresh="onRefresh"
  >
    <div>
      <p>内容已刷新 {{ refreshCount }} 次</p>
      <el-button size="small" type="primary" @click="onSetFooter">更新底栏信息</el-button>
      <el-button size="small" @click="onRefreshStation">刷新内容区</el-button>
    </div>
  </wd-station>
</template>

<script>
// setStationFooter / refreshStationView：命令式 API，按 filter 定向作用（true 只作用于同 filter 分组）
import { ref } from 'vue'
import { setStationFooter, refreshStationView } from 'workdesktop-ai'

// menuGroups：左侧菜单分组数据（完整 JSON，见同目录 station-data.json）
const menuGroups = ${JSON.stringify(a.menuGroups,null,2)}

const refreshCount = ref(0)

function onSetFooter() {
  // 定向更新 filter=demo-linkage 的 Station 底栏信息，返回作用实例数
  const n = setStationFooter('demo-linkage', \`底栏信息已更新于 \${new Date().toLocaleTimeString()}\`)
}

function onRefreshStation() {
  // 定向强制重挂载内容区（触发被作用实例的 @refresh）
  const n = refreshStationView('demo-linkage')
}

function onRefresh() {
  refreshCount.value += 1
}
<\/script>`,V=`<wd-station
  title="WorkDesktop" logo="Platform"
  :menu-groups="menuGroups" content-mode="tabs"
  user-name="张管理员" copyright="© 2026 WorkDesktop"
  router-mode="html"
>
  <!-- logo：带 collapsed 作用域参数，折叠时只留图标 -->
  <template #logo="{ collapsed }">
    <el-icon><Platform /></el-icon>
    <span v-show="!collapsed">定制品牌</span>
  </template>
  <!-- 侧栏菜单上 / 下方扩展区 -->
  <template #menu-top="{ collapsed }">
    <div v-show="!collapsed">菜单上方区域（如搜索）</div>
  </template>
  <template #menu-bottom="{ collapsed }">
    <div v-show="!collapsed">菜单下方区域 · v1.0.2</div>
  </template>
  <!-- 顶栏左 / 中 / 右扩展区（右侧插在工具栏之前） -->
  <template #header-left>
    <el-tag size="small" type="success">生产环境</el-tag>
  </template>
  <template #header-center>
    <el-input size="small" placeholder="全局搜索（示意）" />
  </template>
  <template #header-right>
    <el-badge :value="3"><el-icon><Bell /></el-icon></el-badge>
  </template>
  <!-- tabs 条左右扩展区 -->
  <template #tabs-left>
    <span>快捷区</span>
  </template>
  <template #tabs-right>
    <el-button size="small" text type="primary">标签设置</el-button>
  </template>
  <!-- 底栏整区替换默认 info / copyright -->
  <template #footer>
    <span>自定义底栏：共 8 条待办</span>
    <span>© 2026 WorkDesktop</span>
  </template>
  <div>内容区</div>
</wd-station>

// 每个插槽内容都由带固定 id 的承载容器包裹，自动化测试可精确定位：
//   #wd-station__header-right / #wd-station__header-left / #wd-station__header-center
//   #wd-station__menu-top / #wd-station__menu-bottom
//   #wd-station__tabs-left / #wd-station__tabs-right
//   #wd-station__footer / #wd-station__content
// 多实例场景 id 会重复，请用 filter 或 class 区分。

<script setup>
// menuGroups：左侧菜单分组数据（完整 JSON，见同目录 station-data.json）
const menuGroups = ${JSON.stringify(a.menuGroups,null,2)}
<\/script>`,E=`<wd-station
  title="WorkDesktop" logo="Platform"
  :menu-groups="menuGroupsDeep" header-mode="both"
  user-name="张管理员" copyright="© 2026 WorkDesktop"
  router-mode="html"
  @menu-select="onMenuSelect"
>
  <div>内容区</div>
</wd-station>

<script setup>
// menuGroupsDeep：both 模式演示数据（在共享 menuGroups 基础上加深一组三级）
const menuGroupsDeep = ${JSON.stringify(a.menuGroupsDeep,null,2)}
<\/script>`,I=`<!-- 第一步：安装图标字体（可选安装，不用 FA 的项目完全无需引入）
  npm i @fortawesome/fontawesome-free -->
<!-- 第二步：入口引入 CSS
  import '@fortawesome/fontawesome-free/css/all.min.css' -->
<wd-station
  title="WorkDesktop" logo="fa-brands fa-vuejs"
  :menu-groups="menuGroupsFa"
  user-name="张管理员" copyright="© 2026 WorkDesktop"
  router-mode="html"
  @menu-select="onMenuSelect"
>
  <div>内容区</div>
</wd-station>

<script setup>
// 图标字体 class（fa- 前缀 / 含空格多 class）→ 组件按 <i :class> 渲染，颜色字号继承所在位置
// bi-（Bootstrap Icons）/ ri-（Remix Icon）/ iconfont 前缀同样识别
const menuGroupsFa = ${JSON.stringify(a.menuGroupsFa,null,2)}
<\/script>`,g=a.menuGroups,R=a.menuGroupsDeep,j=a.flatMenus,A=a.menuGroupsFa,B=[{key:"workspace",title:"工作区",icon:"Monitor",menus:[{title:"工作台",path:"/work/dashboard"}]},{key:"operation",title:"运营中心",icon:"DataLine",menus:[{title:"数据报表",path:"/operation/report"}]},{key:"blank",title:"占位分组",menus:[]}],L=[{key:"blank",title:"占位分组",menus:[]},{key:"empty",title:"空分组",menus:[]}],k=h("partial"),b=h(!0),y=h("on"),c=h("（点击左侧菜单）"),$=h(0);function r(l){c.value=`${l.title}${l.path?`（${l.path}）`:""}`}function D(l){_.info(`触发 ${l} 事件`)}function T(){const l=new Date().toLocaleTimeString(),t=ot("demo-linkage",`底栏信息已更新于 ${l}`);_.success(`已更新 ${t} 个 Station 实例`)}function U(){const l=st("demo-linkage");_.success(`已刷新 ${l} 个 Station 实例`)}function K(){$.value+=1}function S(l){const t=document.getElementById(l);t?(_.success(`已找到 #${l}（标签：<${t.tagName.toLowerCase()}>）`),t.scrollIntoView({behavior:"smooth",block:"center"})):_.error(`未找到 #${l}`)}return(l,t)=>{const u=f("wd-station"),p=f("demo-block"),w=f("el-radio-button"),P=f("el-radio-group"),v=f("el-button"),N=f("el-icon"),q=f("el-tag"),H=f("el-input"),Q=f("el-badge");return M(),Y("div",lt,[s(p,{title:"基础用法",desc:"menuGroups 传入分组菜单，顶部分导台切换分组、左侧菜单联动更换；工具栏默认含刷新/全屏/用户（设置图标默认关闭、可通过 toolbarConfig 开启），toolbarConfig 可把工具调到左侧点位；html 模式内容走默认插槽",code:z},{default:o(()=>[e("div",at,[s(u,{title:"WorkDesktop",logo:"Platform","menu-groups":i(g),"toolbar-config":{refresh:"left"},"user-name":"张管理员",copyright:"© 2026 WorkDesktop","footer-info":"v1.0 演示环境","router-mode":"html",onMenuSelect:r,onRefresh:t[0]||(t[0]=n=>D("refresh")),onSettings:t[1]||(t[1]=n=>D("settings")),onLogout:t[2]||(t[2]=n=>D("logout"))},{default:o(()=>[e("div",it,[t[9]||(t[9]=e("h4",null,"当前菜单",-1)),e("p",null,d(c.value),1)])]),_:1},8,["menu-groups"])])]),_:1}),s(p,{title:"扁平菜单自动归组",desc:"menus 传扁平数组，按 groupKey / group 字段自动聚合分组；未声明分组的菜单归入「默认」组，两种数据结构统一归一",code:C},{default:o(()=>[e("div",rt,[s(u,{title:"WorkDesktop",logo:"Platform",menus:i(j),"user-name":"张管理员",copyright:"© 2026 WorkDesktop","router-mode":"html",onMenuSelect:r},{default:o(()=>[e("div",ut,[t[10]||(t[10]=e("h4",null,"当前菜单",-1)),e("p",null,d(c.value),1)])]),_:1},8,["menus"])])]),_:1}),s(p,{title:"Tabs 内容模式",desc:"content-mode=tabs 开启多标签页：点菜单自动开标签，affix 菜单为固定标签（自动开启、不可关闭），关闭激活标签后跳回上一次激活的标签（activate-previous-tab 可关闭）；tabs 样式默认 slider 滑块下划线式（tabs-style=card 为 EP 原生卡片式），切换标签时主色滑块横向平移过渡",code:J},{default:o(()=>[e("div",pt,[s(u,{title:"WorkDesktop",logo:"Platform","menu-groups":i(g),"content-mode":"tabs","tabs-style":"slider","user-name":"张管理员",copyright:"© 2026 WorkDesktop","router-mode":"html",onMenuSelect:r},{default:o(()=>[e("div",dt,[t[11]||(t[11]=e("h4",null,"当前标签页",-1)),e("p",null,d(c.value),1)])]),_:1},8,["menu-groups"])])]),_:1}),s(p,{title:"空态隐藏（hide-empty-group / hide-empty-nav）",desc:"数据动态留空时避免渲染空壳：hide-empty-group 让无实际子菜单（menus: [] 或仅剩空壳层级）的分组从分导台与侧边分组标题同步消失；全部分组为空时 hide-empty-nav 隐藏整个分导台（顶栏回退系统标题）。两者默认关闭，判定口径为「递归到无 children 的项视为叶子，存在任一叶子即算有实际菜单」",code:Ot},{default:o(()=>[e("div",mt,[s(P,{modelValue:k.value,"onUpdate:modelValue":t[3]||(t[3]=n=>k.value=n),size:"small"},{default:o(()=>[s(w,{value:"partial"},{default:o(()=>[...t[12]||(t[12]=[m("部分分组为空（hide-empty-group 生效）",-1)])]),_:1}),s(w,{value:"all"},{default:o(()=>[...t[13]||(t[13]=[m("全部分组为空（hide-empty-nav 隐藏分导台）",-1)])]),_:1})]),_:1},8,["modelValue"])]),e("div",ct,[(M(),Z(u,{key:k.value,title:"WorkDesktop",logo:"Platform","menu-groups":k.value==="all"?L:B,"hide-empty-nav":"","hide-empty-group":"","user-name":"张管理员",copyright:"© 2026 WorkDesktop","router-mode":"html",onMenuSelect:r},{default:o(()=>[e("div",ft,[t[14]||(t[14]=e("h4",null,"空态隐藏演示",-1)),e("p",null,d(k.value==="all"?"全部分组为空：分导台已隐藏，顶栏回退系统标题":"「占位分组」为空：已从分导台与侧边分组标题同步消失"),1)])]),_:1},8,["menu-groups"]))])]),_:1}),s(p,{title:"折叠显示标题（collapsed-show-title）",desc:"默认 true：侧栏折叠（64px 窄栏）后菜单项竖排为「icon 上 / title 文字下」，长标题省略号截断；切到 false 回到 EP 原生折叠形态（仅 icon）。有子菜单的项折叠后 hover 弹出子菜单不受影响，折叠 tooltip 照常可用",code:xt},{default:o(()=>[e("div",gt,[s(P,{modelValue:y.value,"onUpdate:modelValue":t[4]||(t[4]=n=>y.value=n),size:"small"},{default:o(()=>[s(w,{value:"on"},{default:o(()=>[...t[15]||(t[15]=[m("竖排 icon + title（默认）",-1)])]),_:1}),s(w,{value:"off"},{default:o(()=>[...t[16]||(t[16]=[m("仅 icon（EP 原生折叠形态）",-1)])]),_:1})]),_:1},8,["modelValue"])]),e("div",vt,[s(u,{collapsed:b.value,"onUpdate:collapsed":t[5]||(t[5]=n=>b.value=n),title:"WorkDesktop",logo:"Platform","menu-groups":i(g),"collapsed-show-title":y.value==="on","user-name":"张管理员",copyright:"© 2026 WorkDesktop","router-mode":"html",onMenuSelect:r},{default:o(()=>[e("div",kt,[t[17]||(t[17]=e("h4",null,"折叠形态演示",-1)),e("p",null,d(b.value?"已折叠："+(y.value==="on"?"菜单项竖排 icon 上 / title 文字下":"仅 icon（EP 原生形态）"):"已展开：点击左下角折叠按钮收起查看"),1)])]),_:1},8,["collapsed","menu-groups","collapsed-show-title"])])]),_:1}),s(p,{title:"顶部菜单模式",desc:"menu-mode=top 时菜单移到顶部横排，折叠按钮变为向上/向下箭头，控制顶部菜单的收起与展开",code:O},{default:o(()=>[e("div",ht,[s(u,{title:"WorkDesktop",logo:"Platform","menu-groups":i(g),"menu-mode":"top","user-name":"张管理员",copyright:"© 2026 WorkDesktop","router-mode":"html",onMenuSelect:r},{default:o(()=>[e("div",_t,[t[18]||(t[18]=e("h4",null,"当前菜单",-1)),e("p",null,d(c.value),1)])]),_:1},8,["menu-groups"])])]),_:1}),s(p,{title:"标题模式",desc:"header-mode=title 时顶栏中央显示系统标题（无分导台），左侧菜单按分组标题展示全量菜单，适合分组较少的系统",code:x},{default:o(()=>[e("div",yt,[s(u,{title:"WorkDesktop",logo:"Platform","menu-groups":i(g),"header-mode":"title","user-name":"张管理员",copyright:"© 2026 WorkDesktop","router-mode":"html",onMenuSelect:r},{default:o(()=>[e("div",wt,[t[19]||(t[19]=e("h4",null,"当前菜单",-1)),e("p",null,d(c.value),1)])]),_:1},8,["menu-groups"])])]),_:1}),s(p,{title:"分导台 + 系统标题并存",desc:"header-mode=both 时顶部显示分导台切换分组，左侧取消分组层、以一级菜单作 title 分组，二级菜单平铺全量展示，二级含三级时才折叠为 sub-menu；一级为叶子菜单时直接显示为可点击菜单项",code:E},{default:o(()=>[e("div",bt,[s(u,{title:"WorkDesktop",logo:"Platform","menu-groups":i(R),"header-mode":"both","user-name":"张管理员",copyright:"© 2026 WorkDesktop","router-mode":"html",onMenuSelect:r},{default:o(()=>[e("div",Dt,[t[20]||(t[20]=e("h4",null,"当前菜单",-1)),e("p",null,d(c.value),1)])]),_:1},8,["menu-groups"])])]),_:1}),s(p,{title:"底栏信息联动",desc:"setStationFooter / refreshStationView 命令式 API：按 filter 定向更新底栏动态信息、强制重挂载内容区；true 只作用于同 filter 分组",code:F},{default:o(()=>[e("div",St,[s(u,{title:"WorkDesktop",logo:"Platform","menu-groups":i(g),filter:"demo-linkage","user-name":"张管理员",copyright:"© 2026 WorkDesktop","footer-info":"等待联动指令…","router-mode":"html",onMenuSelect:r,onRefresh:K},{default:o(()=>[e("div",Gt,[t[23]||(t[23]=e("h4",null,"内容区",-1)),e("p",null,"内容已刷新 "+d($.value)+" 次",1),s(v,{size:"small",type:"primary",onClick:T},{default:o(()=>[...t[21]||(t[21]=[m("更新底栏信息",-1)])]),_:1}),s(v,{size:"small",onClick:U},{default:o(()=>[...t[22]||(t[22]=[m("刷新内容区",-1)])]),_:1})])]),_:1},8,["menu-groups"])])]),_:1}),s(p,{title:"固定点位插槽",desc:"logo / menu-top / menu-bottom / header-left / header-center / header-right / tabs-left / tabs-right / footer 各固定点位均可插槽自定义；logo 与 menu 插槽带 collapsed 作用域参数（折叠时可切换 mini 形态），未传插槽的点位保持默认渲染。**每个插槽内容都由带固定 id 的承载容器包裹**（如 #wd-station__header-right），便于自动化测试用 document.querySelector 精确定位；多实例场景 id 会重复，需用 filter 或 class 区分",code:V},{default:o(()=>[e("div",Wt,[s(u,{title:"WorkDesktop",logo:"Platform","menu-groups":i(g),"content-mode":"tabs","user-name":"张管理员",copyright:"© 2026 WorkDesktop","router-mode":"html",onMenuSelect:r},{logo:o(({collapsed:n})=>[s(N,{class:"slot-logo-icon"},{default:o(()=>[s(i(et))]),_:1}),G(e("span",$t,"定制品牌",512),[[W,!n]])]),"menu-top":o(({collapsed:n})=>[G(e("div",Pt,"菜单上方区域（如搜索）",512),[[W,!n]])]),"menu-bottom":o(({collapsed:n})=>[G(e("div",Nt,"菜单下方区域 · v1.0.2",512),[[W,!n]])]),"header-left":o(()=>[s(q,{size:"small",type:"success"},{default:o(()=>[...t[24]||(t[24]=[m("生产环境",-1)])]),_:1})]),"header-center":o(()=>[s(H,{size:"small",placeholder:"全局搜索（示意）",class:"slot-header-search"})]),"header-right":o(()=>[s(Q,{value:3,class:"slot-notice"},{default:o(()=>[s(N,null,{default:o(()=>[s(i(tt))]),_:1})]),_:1})]),"tabs-left":o(()=>[...t[25]||(t[25]=[e("span",{class:"slot-tabs-left"},"快捷区",-1)])]),"tabs-right":o(()=>[s(v,{size:"small",text:"",type:"primary"},{default:o(()=>[...t[26]||(t[26]=[m("标签设置",-1)])]),_:1})]),footer:o(()=>[...t[27]||(t[27]=[e("span",null,"自定义底栏：共 8 条待办",-1),e("span",null,"© 2026 WorkDesktop",-1)])]),default:o(()=>[e("div",Mt,[t[28]||(t[28]=e("h4",null,"当前标签页",-1)),e("p",null,d(c.value),1)])]),_:1},8,["menu-groups"])]),e("div",zt,[t[32]||(t[32]=e("span",null,"插槽容器 id 定位演示：",-1)),s(v,{size:"small",onClick:t[6]||(t[6]=n=>S("wd-station__header-right"))},{default:o(()=>[...t[29]||(t[29]=[m("#wd-station__header-right",-1)])]),_:1}),s(v,{size:"small",onClick:t[7]||(t[7]=n=>S("wd-station__header-left"))},{default:o(()=>[...t[30]||(t[30]=[m("#wd-station__header-left",-1)])]),_:1}),s(v,{size:"small",onClick:t[8]||(t[8]=n=>S("wd-station__footer"))},{default:o(()=>[...t[31]||(t[31]=[m("#wd-station__footer",-1)])]),_:1})])]),_:1}),s(p,{title:"Font Awesome 图标",desc:"菜单 / 分组 / logo / tab / 路径图标支持 Font Awesome 等图标字体：icon 直接传图标字体 class（如 fa-solid fa-house），组件按 <i :class> 渲染。图标字体 CSS 由使用方自行引入（npm i @fortawesome/fontawesome-free 后 import '@fortawesome/fontawesome-free/css/all.min.css'），组件库零新增依赖；bi-（Bootstrap Icons）/ ri-（Remix Icon）/ iconfont 前缀同样识别",code:I},{default:o(()=>[e("div",Ct,[s(u,{title:"WorkDesktop",logo:"fa-brands fa-vuejs","menu-groups":i(A),"user-name":"张管理员",copyright:"© 2026 WorkDesktop","router-mode":"html",onMenuSelect:r},{default:o(()=>[e("div",Jt,[t[33]||(t[33]=e("h4",null,"当前菜单",-1)),e("p",null,d(c.value),1)])]),_:1},8,["menu-groups"])])]),_:1})])}}}),Rt=nt(Ft,[["__scopeId","data-v-fb947dd9"]]);export{Rt as default};
