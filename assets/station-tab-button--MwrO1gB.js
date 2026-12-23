import{s as d}from"./station-data-DGztJfk-.js";import{d as u,r as n,o as c,c as m,a as o,w as e,b as t,u as r,_ as p}from"./index-D77N2QDW.js";const _={class:"example-page"},f={class:"station-tab-stage"},k={class:"station-tab-page"},h={class:"station-tab-actions"},y={class:"station-tab-tip"},g={class:"station-tab-stage"},w={class:"station-tab-page"},v={class:"station-tab-actions"},x=`<wd-station
  :menu-groups="menuGroups"
  content-mode="tabs"
  filter="station-tab-demo"
  router-mode="html"
>
  <wd-station-tab-button
    filter="station-tab-demo"
    label="打开任务列表"
    path="/work/tasks"
    tips="按 path 打开：key / 标题 / 图标自动反查菜单"
  />
</wd-station>`,D=`<wd-station-tab-button
  filter="station-tab-custom"
  label="打开统计标签"
  tab-key="custom:stats"
  tab-title="数据统计"
  tab-icon="DataLine"
/>
<wd-station-tab-button
  filter="station-tab-custom"
  label="打开固定标签"
  tab-key="custom:notice"
  tab-title="公告通知"
  affix
/>`,B=u({__name:"station-tab-button",setup(W){const i=d.menuGroups;return(T,a)=>{const s=n("wd-station-tab-button"),l=n("wd-station"),b=n("demo-block");return c(),m("div",_,[o(b,{title:"打开 Station 标签页",desc:"WdStationTabButton 继承 TipsButton（悬停提示 tips / tipsType / placement）与 el-button 全部属性；点击后按 filter 找到同组的 WdStation，打开并激活一个标签页。只给 path 时由 Station 反查菜单补齐 key / 标题 / 图标",code:x},{default:e(()=>[t("div",f,[o(l,{title:"WorkDesktop",logo:"Platform","menu-groups":r(i),"content-mode":"tabs",filter:"station-tab-demo","user-name":"张管理员",copyright:"© 2026 WorkDesktop","router-mode":"html"},{default:e(()=>[t("div",k,[a[0]||(a[0]=t("h4",null,"内容区",-1)),a[1]||(a[1]=t("p",null,"点击下方按钮打开对应标签页；只传 path 时标签标题取菜单标题，自定义标签未传 tab-title 时取按钮 label",-1)),t("div",h,[o(s,{filter:"station-tab-demo",label:"打开任务列表",path:"/work/tasks",tips:"按 path 打开：key / 标题 / 图标自动反查菜单"}),o(s,{filter:"station-tab-demo",label:"打开用户列表",path:"/sys/user",type:"primary"})])])]),_:1},8,["menu-groups"])]),t("div",y,[a[2]||(a[2]=t("span",null,"同组其它位置也可以放置按钮：",-1)),o(s,{filter:"station-tab-demo",label:"打开消息中心",path:"/work/messages",size:"small",round:""})])]),_:1}),o(b,{title:"自定义标签 key / 标题 / 图标 / 固定标签",desc:"tabKey + tabTitle 可打开不依赖菜单的独立标签；tabIcon 支持 EP 图标名 / 图标字体 class / 组件；affix 打开后标签不可关闭",code:D},{default:e(()=>[t("div",g,[o(l,{title:"WorkDesktop",logo:"Platform","menu-groups":r(i),"content-mode":"tabs",filter:"station-tab-custom","user-name":"张管理员",copyright:"© 2026 WorkDesktop","router-mode":"html"},{default:e(()=>[t("div",w,[a[3]||(a[3]=t("h4",null,"自定义标签",-1)),t("div",v,[o(s,{filter:"station-tab-custom",label:"打开统计标签","tab-key":"custom:stats","tab-title":"数据统计","tab-icon":"DataLine",type:"success"}),o(s,{filter:"station-tab-custom",label:"打开固定标签","tab-key":"custom:notice","tab-title":"公告通知",affix:"",type:"warning"})])])]),_:1},8,["menu-groups"])])]),_:1})])}}}),G=p(B,[["__scopeId","data-v-7f352470"]]);export{G as default};
