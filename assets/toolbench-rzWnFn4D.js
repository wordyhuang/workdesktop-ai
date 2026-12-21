import{d as $,r as u,o as y,c as f,a as o,w as l,b as t,t as i,F as A,x as E,f as d,p as L,_ as I}from"./index-CMYUbtDc.js";const M={class:"example-page"},N={class:"toolbench-stage"},O={class:"toolbench-demo-page"},R={class:"toolbench-demo-title"},z={class:"toolbench-demo-desc"},H={class:"toolbench-demo-metrics"},Q={class:"toolbench-metric-label"},V={class:"toolbench-metric-value"},W={class:"toolbench-stage"},j={class:"toolbench-demo-page"},q={class:"toolbench-demo-desc"},G={class:"toolbench-stage"},J={class:"toolbench-demo-page"},K={class:"toolbench-stage"},X={class:"toolbench-demo-page"},Y={class:"toolbench-demo-desc"},Z=`<wd-toolbench
  title="回调处理台"
  logo="Platform"
  :tools="tools"
  :system-tools="systemTools"
  v-model:active-tool="activeTool"
  user-name="张管理员"
  @tool-select="onToolSelect"
  @logout="onLogout"
>
  <wd-panel :title="currentTool.title" :description="currentTool.description">
    工具内容
  </wd-panel>
</wd-toolbench>

<!-- tools：工具栏上半区（功能工具），systemTools：下半区（系统工具，贴底固定）
  tools: [
    { key: 'overview', title: '总览', icon: 'DataBoard' },
    { key: 'callbacks', title: '回调处理', icon: 'PhoneFilled', badge: 12 },
    { key: 'analytics', title: '数据分析', icon: 'TrendCharts' }
  ]
  systemTools: [
    { key: 'notice', title: '通知', icon: 'Bell', dot: true },
    { key: 'settings', title: '设置', icon: 'Setting' }
  ]
  注意：容器需给出确定高度（示例舞台 height: 520px），否则布局塌陷、内容区不滚动 -->`,ee=`<wd-toolbench
  title="日志检索台"
  :tools="logTools"
  :system-tools="logSystemTools"
  v-model:active-tool="logActive"
  @tool-select="onAreaSelect"
>
  <wd-panel title="分区事件演示">...</wd-panel>
</wd-toolbench>

<!-- tool-select(item, area)：area 为 function（功能工具）/ system（系统工具） -->
function onAreaSelect(item, area) {
  if (area === 'system') openSettingsOrNotice(item)
  else switchToolContent(item.key)
}`,te=`<wd-toolbench
  title="数据清洗台"
  :tools="cleanTools"
  active-tool="dedupe"
  @tool-select="onControlledSelect"
>
  <template #logo>
    <span class="toolbench-brand">DC</span>
  </template>
  <wd-panel title="受控激活">...</wd-panel>
</wd-toolbench>

<!-- active-tool 受控：点击只抛事件，需自行处理 switch 与未保存拦截 -->
function onControlledSelect(item, area) {
  askSaveThenSwitch(() => { /* 确认后再切换 */ })
}`,oe=`<wd-toolbench
  title="图片 logo 工具台"
  logo="/static/brand-logo.svg"
  :tools="tools"
  :system-tools="systemTools"
  v-model:active-tool="activeTool"
>
  <wd-panel title="工具内容">...</wd-panel>
</wd-toolbench>

<!-- logo 四种形态：图片地址（http(s) / 绝对或相对路径 / data URI）、
  ElementPlus 图标名（Platform）、图标字体 class（'fa-solid fa-toolbox'）、组件对象；
  设置后在工具栏最顶部渲染，不传时回退标题首字 -->`,le=$({__name:"toolbench",setup(se){const p=[{key:"overview",title:"总览",icon:"DataBoard",description:"工具台运行概况"},{key:"callbacks",title:"回调处理",icon:"PhoneFilled",badge:12,description:"待处理的第三方回调"},{key:"analytics",title:"数据分析",icon:"TrendCharts",description:"回调量与成功率趋势"},{key:"members",title:"团队",icon:"User",description:"工具台协作者"},{key:"docs",title:"文档",icon:"Document",description:"对接与排障文档"},{key:"reports",title:"报表",icon:"Histogram",description:"日/周对账报表"}],x=[{key:"notice",title:"通知",icon:"Bell",dot:!0},{key:"settings",title:"设置",icon:"Setting"},{key:"help",title:"帮助",icon:"QuestionFilled"}],C={overview:{desc:"汇总回调处理台的待办、成功率与最近一次同步时间。",metrics:[{label:"待处理",value:"12"},{label:"今日成功率",value:"99.2%"},{label:"平均耗时",value:"86ms"}]},callbacks:{desc:"第三方平台推送的回调事件，按状态分流处理与重试。",metrics:[{label:"待处理",value:"12"},{label:"处理中",value:"3"},{label:"失败待重试",value:"2"}]},analytics:{desc:"回调量与成功率趋势，可按平台、事件类型下钻。",metrics:[{label:"今日回调",value:"8,416"},{label:"峰值 QPS",value:"126"},{label:"失败率",value:"0.8%"}]},members:{desc:"工具台的协作者与权限分配，按角色控制处理范围。",metrics:[{label:"协作者",value:"9"},{label:"管理员",value:"2"},{label:"在线",value:"4"}]},docs:{desc:"第三方平台对接说明、签名校验与常见报错排查手册。",metrics:[{label:"文档数",value:"18"},{label:"本周更新",value:"3"},{label:"待补充",value:"1"}]},reports:{desc:"按日/周生成对账报表，支持导出后交由财务核对。",metrics:[{label:"本周报表",value:"7"},{label:"待核对",value:"2"},{label:"已归档",value:"5"}]}},m=d("overview"),n=L(()=>{const s=p.find(c=>c.key===m.value)||p[0],e=C[s.key]||{desc:"",metrics:[]};return{...s,...e}});function B(s,e){b(e==="system"?`系统工具：${s.title}`:`功能工具：${s.title}`)}function b(s){console.log("[toolbench]",s)}const k=[{key:"search",title:"日志检索",icon:"Search"},{key:"trace",title:"链路追踪",icon:"Connection"},{key:"alert",title:"告警订阅",icon:"WarningFilled",badge:"HOT"},{key:"archive",title:"归档任务",icon:"FolderOpened",disabled:!0}],w=[{key:"notice",title:"通知",icon:"Bell",dot:!0},{key:"settings",title:"设置",icon:"Setting"}],h=d("search"),T=d("点击工具栏任一工具，这里会回显事件与所属分区");function P(s,e){T.value=`tool-select：${s.title}（area = ${e}）`}const D=[{key:"dedupe",title:"去重",icon:"CopyDocument"},{key:"normalize",title:"字段归一",icon:"MagicStick"},{key:"validate",title:"校验",icon:"CircleCheck"}],S=d("点击「字段归一」只会记录事件，高亮仍停留在「去重」");function F(s,e){S.value=`已拦截：${s.title}（area = ${e}），active-tool 未改变`}const g=d("search"),U="data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="#2f6bff"/><path d="M9 15h6l3.5 15h4.5l3-11 3 11h4.5L37 15h6l-6.5 22h-5.5l-2-8-2 8h-5.5z" fill="#fff"/></svg>');return(s,e)=>{const c=u("wd-panel"),r=u("wd-toolbench"),v=u("demo-block"),_=u("wd-tips");return y(),f("div",M,[o(v,{title:"基础用法",desc:"tools 传功能工具（工具栏上半区，超出高度时区内滚动），systemTools 传系统工具（下半区，贴底固定）承载设置/通知/帮助等常驻入口；右侧内容区由默认插槽自渲染。组件不接管路由，工具切换通过 v-model:active-tool 与 tool-select 自行驱动内容",code:Z},{default:l(()=>[t("div",N,[o(r,{title:"回调处理台",logo:"Platform",tools:p,"system-tools":x,"active-tool":m.value,"onUpdate:activeTool":e[0]||(e[0]=a=>m.value=a),"user-name":"张管理员",onToolSelect:B,onLogout:e[1]||(e[1]=a=>b("logout"))},{default:l(()=>[o(c,{title:n.value.title,description:n.value.description},{default:l(()=>[t("div",O,[t("h4",R,i(n.value.title),1),t("p",z,i(n.value.desc),1),t("div",H,[(y(!0),f(A,null,E(n.value.metrics,a=>(y(),f("div",{key:a.label,class:"toolbench-metric"},[t("span",Q,i(a.label),1),t("span",V,i(a.value),1)]))),128))])])]),_:1},8,["title","description"])]),_:1},8,["active-tool"])])]),_:1}),o(v,{title:"功能工具 / 系统工具分区与事件",desc:"tool-select 事件回传 (item, area)，area 为 function 表示功能工具、system 表示系统工具：功能工具通常切换内容区，系统工具更多是「打开设置 / 查看通知」这类动作，可按 area 分流处理；badge 显示数量角标（封顶 99+），dot 显示红点",code:ee},{default:l(()=>[t("div",W,[o(r,{title:"日志检索台",tools:k,"system-tools":w,"active-tool":h.value,"onUpdate:activeTool":e[2]||(e[2]=a=>h.value=a),onToolSelect:P},{default:l(()=>[o(c,{title:"分区事件演示",description:"点击上方功能工具或底部系统工具，观察下方事件回传"},{default:l(()=>[t("div",j,[o(_,{type:"box","bg-type":"auto",tips:T.value},null,8,["tips"]),t("p",q,"当前激活工具："+i(h.value),1)])]),_:1})]),_:1},8,["active-tool"])])]),_:1}),o(v,{title:"自定义品牌区与受控激活",desc:"logo 插槽可替换默认品牌区（默认无 logo 时显示标题首字，有 logo 图标时显示图标）；active-tool 受控时点击工具只抛事件，是否切换由调用方决定——适合需要「未保存拦截」后再切工具的场景",code:te},{default:l(()=>[t("div",G,[o(r,{title:"数据清洗台",tools:D,"active-tool":"dedupe",tooltip:"",onToolSelect:F},{logo:l(()=>[...e[4]||(e[4]=[t("span",{class:"toolbench-brand"},"DC",-1)])]),default:l(()=>[o(c,{title:"受控激活",description:"active-tool 固定为 dedupe，点击其他工具只会记录事件、不会改变高亮"},{default:l(()=>[t("div",J,[o(_,{type:"box","bg-type":"auto",tips:S.value},null,8,["tips"])])]),_:1})]),_:1})])]),_:1}),o(v,{title:"图片 logo",desc:"logo 传图片地址（http(s) / 绝对或相对路径 / data URI）时，在工具栏最顶部按图片渲染：等比内缩、不铺品牌色底；图标名字符串（如 Platform）与图标字体 class 仍按图标渲染，不传 logo 时回退标题首字",code:oe},{default:l(()=>[t("div",K,[o(r,{title:"图片 logo 工具台",logo:U,tools:k,"system-tools":w,"active-tool":g.value,"onUpdate:activeTool":e[3]||(e[3]=a=>g.value=a)},{default:l(()=>[o(c,{title:"图片 logo",description:"工具栏最顶部渲染 logo 图片，右侧内容区照常由默认插槽承载"},{default:l(()=>[t("div",X,[o(_,{type:"box","bg-type":"auto",tips:"logo 支持图片地址、ElementPlus 图标名、图标字体 class 与组件四种形态"}),t("p",Y,"当前激活工具："+i(g.value),1)])]),_:1})]),_:1},8,["active-tool"])])]),_:1})])}}}),ce=I(le,[["__scopeId","data-v-5ae40d16"]]);export{ce as default};
