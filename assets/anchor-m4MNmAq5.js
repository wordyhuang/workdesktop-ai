import{d as y,r as R,o as B,c as E,a as t,w as n,b as e,u,E as p,e as h,t as N,f as o,g as b,h as z,_ as V}from"./index-CW24wGcd.js";const $={class:"example-page"},S={class:"anchor-stage"},U={class:"anchor-stage anchor-stage--narrow"},W={class:"anchor-stage anchor-stage--narrow"},j={class:"demo-actions"},D={class:"anchor-stage anchor-stage--narrow"},J={class:"demo-actions"},L={class:"anchor-stage anchor-stage--narrow"},M={class:"anchor-stage anchor-stage--narrow anchor-stage--placement"},O=`<template>
  <div class="stage">
    <div ref="articleRef" class="article">
      <h1>产品中心</h1>
      <h2>基本信息</h2>
      <h3>规格参数</h3>
      <h2>上架信息</h2>
    </div>
    <!-- 默认形态：右侧悬浮、收起为触发按钮、圆点模式隐藏文字；
         用 :expanded="true" 展开预览列表，:dot="false" 显示文字 -->
    <wd-anchor :container="articleRef" position="absolute" :offset="12"
      expanded :dot="false" @change="onChange" @item-click="onClick" />
  </div>
</template>

<script setup>
// 自动解析容器内 h1~h4 → 层级缩进列表 → 滚动高亮当前章节 → 点击平滑跳转
<\/script>`,P=`<wd-anchor :container="articleRef" :max-level="2" @item-click="onClick" />
<!-- max-level=2：只收录到 h2，h3/h4 不进入列表（滚动定位仍按全部标题计算） -->`,T=`<script setup>
import { setAnchorItems } from 'workdesktop-ai'

// 方式一：直接传 items（数组或 JSON 字符串）
const manualItems = ref([{ title: '首页', level: 1 }, { title: '账户设置', level: 2 }])

// 方式二：filter 分组联动 —— 任意位置调用 setAnchorItems，同组所有 Anchor 实例同步菜单
setAnchorItems('demo-anchor', [
  { title: '跨组注入-1', level: 1 },
  { title: '跨组注入-2', level: 2 },
])
<\/script>

<wd-anchor :items="manualItems" filter="demo-anchor" position="absolute" @item-click="onClick" />`,q=`<wd-anchor v-model:expanded="expanded" :container="articleRef" position="absolute">
  <template #toggle><span>≡</span></template>
</wd-anchor>
<!-- v-model:expanded 受控展开态；#toggle 插槽自定义触发按钮内容 -->`,F=`<wd-anchor v-model:expanded="true" :container="articleRef" position="absolute" :dot="false" />
<!-- dot=false：显示完整文字标题；dot 默认 true（圆点模式） -->`,G=`<wd-anchor :container="articleRef" position="absolute" placement="left" />
<!-- placement：right=右侧（默认）/ left=左侧 / top=顶部 / bottom=底部 -->`,H=y({__name:"anchor",setup(K){const f=o(null),m=o(null),w=o(null),v=o(null),g=o(null),x=o(null),i=o(!1),_=o(!0),k=o([{title:"首页",level:1},{title:"账户设置",level:2},{title:"安全中心",level:2}]);function C(c){}function d(c){b.info(`跳转章节：${c.title}`)}function I(){const c=z("demo-anchor",[{title:"跨组注入-1",level:1},{title:"跨组注入-2",level:2},{title:"跨组注入-3",level:3}]);b.success(`已注入 ${c} 个 Anchor 实例`)}function A(){k.value=[{title:"首页",level:1},{title:"账户设置",level:2},{title:"安全中心",level:2}]}return(c,l)=>{const a=R("wd-anchor"),s=R("demo-block");return B(),E("div",$,[t(s,{title:"悬浮快速导航（默认收起+圆点）",desc:"WdAnchor 默认形态：右侧悬浮、收起为一个圆形触发按钮、圆点模式隐藏文字；点击触发按钮展开列表。本演示用 :expanded=true 展开便于预览文字列表效果，实际业务中默认是收起状态",code:O},{default:n(()=>[e("div",S,[e("div",{ref_key:"articleRef",ref:f,class:"anchor-article"},[...l[3]||(l[3]=[e("h1",null,"产品中心",-1),e("p",null,"产品中心总览。快速导航会自动解析本页所有标题，无需手动维护锚点。",-1),e("h2",null,"基本信息",-1),e("p",null,"这里是基本信息区块的说明文字，用于撑长内容触发滚动。",-1),e("h3",null,"规格参数",-1),e("p",null,"规格参数的详细描述，滚动到这里时导航会高亮到本项。",-1),e("h3",null,"价格库存",-1),e("p",null,"价格与库存的详细描述，滚动到这里时导航会高亮到本项。",-1),e("h2",null,"上架信息",-1),e("p",null,"上架发布配置区块的说明文字。",-1),e("h3",null,"渠道管理",-1),e("p",null,"各销售渠道的配置说明。",-1),e("h3",null,"审核流程",-1),e("p",null,"上架前的审核节点说明。",-1),e("h2",null,"运营配置",-1),e("p",null,"运营活动、优惠券、推荐位的配置说明。",-1)])],512),t(a,{container:f.value,position:"absolute",offset:12,expanded:"",dot:!1,onChange:C,onItemClick:d},null,8,["container"])])]),_:1}),t(s,{title:"层级过滤（max-level=2）",desc:"max-level 控制收录的最大标题层级；只展示到 h2，h3/h4 不进入列表，但滚动定位仍按全部标题计算",code:P},{default:n(()=>[e("div",U,[e("div",{ref_key:"article2Ref",ref:m,class:"anchor-article"},[...l[4]||(l[4]=[e("h1",null,"订单中心",-1),e("p",null,"订单中心概述。",-1),e("h2",null,"订单列表",-1),e("h3",null,"待审核",-1),e("p",null,"待审核订单说明（h3，不会出现在导航列表中）。",-1),e("h3",null,"已发货",-1),e("p",null,"已发货订单说明（h3，不会出现在导航列表中）。",-1),e("h2",null,"退款管理",-1),e("h3",null,"退款单",-1),e("p",null,"退款单说明（h3，不会出现在导航列表中）。",-1)])],512),t(a,{container:m.value,position:"absolute","max-level":2,onItemClick:d},null,8,["container"])])]),_:1}),t(s,{title:"手动 items + filter 联动",desc:"通过 items prop 直接传入菜单数组（跳过容器标题扫描）；也可使用 filter 分组 + setAnchorItems API 跨组件/跨页面批量驱动。点击下方按钮模拟外部代码注入菜单",code:T},{default:n(()=>[e("div",W,[e("div",{ref_key:"article3Ref",ref:w,class:"anchor-article"},[...l[5]||(l[5]=[e("h1",null,"固定菜单页",-1),e("p",null,"本页内容没有真正的标题语义，但菜单由业务代码指定。",-1)])],512),t(a,{ref:"anchor3Ref",items:k.value,filter:"demo-anchor",position:"absolute",onItemClick:d},null,8,["items"])]),e("div",j,[t(u(p),{size:"small",onClick:I},{default:n(()=>[...l[6]||(l[6]=[h("setAnchorItems 注入",-1)])]),_:1}),t(u(p),{size:"small",onClick:A},{default:n(()=>[...l[7]||(l[7]=[h("重置为手动 items",-1)])]),_:1})])]),_:1}),t(s,{title:"默认收起 + v-model:expanded + #toggle 插槽",desc:"WdAnchor 默认就是收起形态（仅触发按钮）。通过 v-model:expanded 可受控展开态；#toggle 插槽可自定义触发按钮内容（例如换成图标或文字按钮），点击行为仍由组件接管",code:q},{default:n(()=>[e("div",D,[e("div",{ref_key:"article4Ref",ref:v,class:"anchor-article"},[...l[8]||(l[8]=[e("h1",null,"受控展开",-1),e("p",null,"外部按钮可控制 Anchor 展开/收起。",-1),e("h2",null,"第一章",-1),e("p",null,"第一章内容。",-1),e("h2",null,"第二章",-1),e("p",null,"第二章内容。",-1),e("h2",null,"第三章",-1),e("p",null,"第三章内容。",-1)])],512),t(a,{expanded:i.value,"onUpdate:expanded":l[0]||(l[0]=r=>i.value=r),container:v.value,position:"absolute"},{toggle:n(()=>[...l[9]||(l[9]=[e("span",{class:"my-toggle-icon"},"≡",-1)])]),_:1},8,["expanded","container"])]),e("div",J,[t(u(p),{size:"small",onClick:l[1]||(l[1]=r=>i.value=!i.value)},{default:n(()=>[h(" 外部切换（当前："+N(i.value?"展开":"收起")+"） ",1)]),_:1})])]),_:1}),t(s,{title:"文字模式（dot=false）",desc:"dot 默认开启（圆点）；设 dot=false 后列表项显示文字，适合信息密度高的场景",code:F},{default:n(()=>[e("div",L,[e("div",{ref_key:"article5Ref",ref:g,class:"anchor-article"},[...l[10]||(l[10]=[e("h1",null,"文字导航",-1),e("p",null,"显示完整文字标题。",-1),e("h2",null,"章节 A",-1),e("p",null,"A 段内容。",-1),e("h2",null,"章节 B",-1),e("p",null,"B 段内容。",-1),e("h2",null,"章节 C",-1),e("p",null,"C 段内容。",-1)])],512),t(a,{expanded:_.value,"onUpdate:expanded":l[2]||(l[2]=r=>_.value=r),container:g.value,position:"absolute",dot:!1},null,8,["expanded","container"])])]),_:1}),t(s,{title:"位置 placement",desc:"placement=left/top/bottom 让导航贴左侧 / 顶部 / 底部；与 position=absolute 叠加嵌入舞台",code:G},{default:n(()=>[e("div",M,[e("div",{ref_key:"article6Ref",ref:x,class:"anchor-article"},[...l[11]||(l[11]=[e("h1",null,"左侧导航",-1),e("p",null,"导航贴左侧时的效果。",-1),e("h2",null,"一",-1),e("p",null,"内容 1。",-1),e("h2",null,"二",-1),e("p",null,"内容 2。",-1)])],512),t(a,{container:x.value,position:"absolute",placement:"left"},null,8,["container"])])]),_:1})])}}}),X=V(H,[["__scopeId","data-v-2291214f"]]);export{X as default};
