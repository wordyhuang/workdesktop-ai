import{d as m,r as p,o as f,c as b,a as e,w as n,e as t,b as a,g as c,_}from"./index-CW24wGcd.js";const w={class:"example-page"},y=`<wd-popconfirm-button type="danger"
  label="删除用户" title="确认删除该用户？"
  api="/user" api-method="delete" :api-param="{ id: 1 }" />`,g=`<wd-popconfirm-button label="禁用用户"
  title="确定禁用该用户？"
  confirm-button-text="禁用" cancel-button-text="再想想"
  confirm-button-type="danger" :width="180"
  api="/user/status" :api-param="{ id: 2, status: 0 }" />

<wd-popconfirm-button label="悬停提示+确认"
  title="确定执行该操作？"
  tips="点击后需要二次确认" tips-type="dark"
  placement="bottom"
  api="/user/save" :api-param="{ id: 3 }" />`,x=`<wd-popconfirm-button label="确认并回调"
  title="确定执行该操作？"
  api="/user/save" :api-param="{ id: 4 }"
  @confirm="onConfirm" @cancel="onCancel"
  @api-success="onApiSuccess" />`,k=m({__name:"popconfirm-button",setup(v){function l(){c.info("用户点击了确定，开始请求 API")}function r(){c.info("用户点击了取消")}function d(){c.success("API 请求成功")}return(A,s)=>{const u=p("unpack-note"),o=p("wd-popconfirm-button"),i=p("demo-block");return f(),b("div",w,[e(u,null,{default:n(()=>[...s[0]||(s[0]=[t(" 该组件点击后发起 API 请求，对返回数据中的 ",-1),a("code",null,"data",-1),t(" 不做字段提取，而是把请求结果通过事件抛出：成功 ",-1),a("code",null,"api-success",-1),t(" 携带 ",-1),a("code",null,"{ data, code, message }",-1),t("、业务失败 ",-1),a("code",null,"api-fail",-1),t(" 携带 ",-1),a("code",null,"{ code, message }",-1),t("、异常 ",-1),a("code",null,"api-exception",-1),t(" 携带 ",-1),a("code",null,"{ error, message }",-1),t("；其中 ",-1),a("code",null,"data",-1),t(" 即后端返回的业务数据本体。 ",-1)])]),_:1}),e(i,{title:"基础用法",desc:"点击按钮弹出气泡确认，确认后自动请求 API（api 与请求事件同 ApiButton）",code:y,layout:"row"},{default:n(()=>[e(o,{type:"danger",label:"删除用户",title:"确认删除该用户？",api:"/user","api-method":"delete","api-param":{id:1}}),e(o,{type:"primary",label:"保存配置",title:"确定保存当前配置？",api:"/user/save","api-param":{id:1}})]),_:1}),e(i,{title:"自定义文案与样式",desc:"通过 popconfirm 集成属性定制确认/取消按钮文案、类型、弹层宽度与弹出位置；tips 提供悬停提示（hover 显示、click 确认，互不冲突）",code:g,layout:"row"},{default:n(()=>[e(o,{type:"warning",label:"禁用用户",title:"确定禁用该用户？","confirm-button-text":"禁用","cancel-button-text":"再想想","confirm-button-type":"danger",width:180,api:"/user/status","api-param":{id:2,status:0}}),e(o,{label:"悬停提示+确认",title:"确定执行该操作？",tips:"点击后需要二次确认","tips-type":"dark",placement:"bottom",api:"/user/save","api-param":{id:3}})]),_:1}),e(i,{title:"事件",desc:"confirm/cancel 与 api 事件均可监听",code:x,layout:"row"},{default:n(()=>[e(o,{label:"确认并回调",title:"确定执行该操作？",api:"/user/save","api-param":{id:4},onConfirm:l,onCancel:r,onApiSuccess:d})]),_:1})])}}}),h=_(k,[["__scopeId","data-v-8c4421a3"]]);export{h as default};
