import{d as C,r as n,o as x,c as b,a as o,w as l,b as t,e as u,f as m,g as h,_ as H}from"./index-B5ELAkJ-.js";const S={class:"example-page"},V={class:"path-manual-demo"},W={class:"station-stage"},y={class:"path-page"},I={class:"path-anim-switch"},R={class:"path-scope-demo"},B=`<wd-path
  :items="[
    { title: '首页', icon: 'HomeFilled' },
    { title: '用户管理', icon: 'User' },
    { title: '用户列表' }
  ]"
  @item-click="onClick"
/>

// 手动模式：items 完全由调用方填写，点击抛出 item-click（router 模式下带 path 的段自动跳转）`,U=`<wd-station
  title="WorkDesktop" logo="Platform"
  :menu-groups="menuGroups"
  filter="path-demo"
  router-mode="html"
  @menu-select="onMenuSelect"
>
  <div>
    <!-- 与 WdStation 同一 filter → 自动读取当前菜单路径链 -->
    <!-- animation：段变动动画 none（默认）/ fade 淡入淡出 / slide 滑移淡入 -->
    <wd-path mode="auto" filter="path-demo" animation="slide" @item-click="onClick" />
    <article>
      <h1>产品管理</h1>
      <p>页面概述……</p>
      <h2>基本信息</h2>
      <p>内容……</p>
      <h3>规格参数</h3>
      <p>内容……</p>
      <h2>上架信息</h2>
      <p>内容……</p>
    </article>
  </div>
</wd-station>

// 自动模式：首页 / 分组 / 菜单 / 子菜单（来自 Station）
//          + 当前视口标题链 H1 / H2 / H3（来自页面，滚动跟随）
// 滚动页面 → 路径标题段始终跟随当前可视范围内第一个标题`,D=`<template>
  <div>
    <!-- filter 隔离联动组；container 限定标题扫描范围（默认取最近的 .wd-station__content） -->
    <wd-path mode="auto" filter="path-scope" :container="scopeRef" />
    <div ref="scopeRef" class="scope">
      <h1>订单中心</h1>
      <h2>订单列表</h2>
      <h3>待审核</h3>
      <h3>已发货</h3>
      <h2>退款管理</h2>
      <h3>退款单</h3>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const scopeRef = ref(null)
<\/script>`,G=C({__name:"path",setup(M){const f=[{title:"首页",icon:"HomeFilled"},{title:"用户管理",icon:"User"},{title:"用户列表"}],_=[{key:"product",title:"产品中心",icon:"Goods",menus:[{title:"产品管理",icon:"List",children:[{title:"产品列表",affix:!0},{title:"分类管理"}]},{title:"库存管理",icon:"Box"}]},{key:"system",title:"系统设置",icon:"Setting",menus:[{title:"用户管理",icon:"User"},{title:"角色管理",icon:"Avatar"}]}],r=m(null),a=m("slide");function v(i){h.info(`切换菜单：${i.title}`)}function s(i){h.info(`点击路径：${i.title}`)}return(i,e)=>{const d=n("wd-path"),c=n("demo-block"),p=n("el-radio-button"),k=n("el-radio-group"),w=n("wd-station");return x(),b("div",S,[o(c,{title:"手动模式",desc:"items 传入路径数组（title / icon / path），适合已知固定层级；点击抛出 item-click，router 模式下带 path 的段自动以 el-breadcrumb-item 的 to 跳转",code:B},{default:l(()=>[t("div",V,[o(d,{items:f,onItemClick:s})])]),_:1}),o(c,{title:"自动模式 · 联动 WdStation",desc:"mode=auto 且与 WdStation 使用同一 filter：自动读取当前菜单所在路径（分组 → 菜单 → 子菜单），再补充内容区 H1~H4 标题链；点击左侧菜单，路径菜单段联动更新；滚动右侧内容区，路径标题段始终跟随当前可视范围内第一个标题。animation 可设置段变动时的动画（none/fade/slide）",code:U},{default:l(()=>[t("div",W,[o(w,{title:"WorkDesktop",logo:"Platform","menu-groups":_,filter:"path-demo","user-name":"张管理员",copyright:"© 2026 WorkDesktop","router-mode":"html",onMenuSelect:v},{default:l(()=>[t("div",y,[t("div",I,[o(d,{mode:"auto",filter:"path-demo",animation:a.value,onItemClick:s},null,8,["animation"]),o(k,{modelValue:a.value,"onUpdate:modelValue":e[0]||(e[0]=g=>a.value=g),size:"small"},{default:l(()=>[o(p,{value:"none"},{default:l(()=>[...e[1]||(e[1]=[u("无动画",-1)])]),_:1}),o(p,{value:"fade"},{default:l(()=>[...e[2]||(e[2]=[u("淡入淡出",-1)])]),_:1}),o(p,{value:"slide"},{default:l(()=>[...e[3]||(e[3]=[u("滑移",-1)])]),_:1})]),_:1},8,["modelValue"])]),e[4]||(e[4]=t("div",{class:"path-article"},[t("h1",null,"产品管理"),t("p",null,"产品管理页面概述，用于承载路径自动补充的第一个标题层级。"),t("h2",null,"基本信息"),t("p",null,"这里展示产品的基础信息配置区块。"),t("h3",null,"规格参数"),t("p",null,"滚动页面时，路径标题段跟随当前可视范围内第一个标题更新。"),t("h3",null,"价格库存"),t("p",null,"新进入可视区顶部的标题会成为当前路径。"),t("h2",null,"上架信息"),t("p",null,"这里展示产品的上架发布配置区块。")],-1))])]),_:1})])]),_:1}),o(c,{title:"自动模式 · 自定义容器",desc:"container 指定标题扫描范围（选择器或元素引用，默认自动取最近的 .wd-station__content，无则整页）；滚动容器时当前标题链跟随可视范围内第一个标题切换",code:D},{default:l(()=>[t("div",R,[o(d,{mode:"auto",filter:"path-scope",container:r.value,onItemClick:s},null,8,["container"]),t("div",{ref_key:"scopeRef",ref:r,class:"path-scope"},[...e[5]||(e[5]=[t("h1",null,"订单中心",-1),t("p",null,"订单中心的页面介绍。",-1),t("h2",null,"订单列表",-1),t("h3",null,"待审核",-1),t("p",null,"待审核订单说明。",-1),t("h3",null,"已发货",-1),t("p",null,"已发货订单说明。",-1),t("h2",null,"退款管理",-1),t("h3",null,"退款单",-1),t("p",null,"退款单说明。",-1),t("h3",null,"退款进度",-1),t("p",null,"退款进度说明。",-1)])],512)])]),_:1})])}}}),A=H(G,[["__scopeId","data-v-26a809c6"]]);export{A as default};
