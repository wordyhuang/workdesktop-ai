import{d as _,r as l,o as b,c as f,a as e,w as o,e as t,b as a,g as y,D as w,_ as k}from"./index-CW24wGcd.js";const v={class:"example-page"},x=`<wd-prompt-button label="重命名"
  prompt-title="请输入新名称" param-key="name"
  api="/user/save" :api-param="{ id: 1 }" />`,g=`<wd-prompt-button label="输入并回调"
  prompt-title="请输入内容" @prompt="onPrompt" />`,I=`<wd-prompt-button
  type="primary"
  label="新增用户"
  prompt-title="新增用户"
  api="/user/add"
>
  <template #content>
    <wd-data-form :data="formData" :items="formItems" />
  </template>
</wd-prompt-button>`,P=_({__name:"prompt-button",setup(B){function d(n){y.success(`输入内容：${n}`)}const s=w({name:"",department:"",email:""}),c=[{label:"姓名",prop:"name",type:"input",required:!0},{label:"部门",prop:"department",type:"select",options:[{label:"技术部",value:"tech"},{label:"产品部",value:"product"}]},{label:"邮箱",prop:"email",type:"input"}];return(n,m)=>{const u=l("unpack-note"),p=l("wd-prompt-button"),r=l("demo-block"),i=l("wd-data-form");return b(),f("div",v,[e(u,null,{default:o(()=>[...m[0]||(m[0]=[t(" 该组件点击后发起 API 请求，对返回数据中的 ",-1),a("code",null,"data",-1),t(" 不做字段提取，而是把请求结果通过事件抛出：成功 ",-1),a("code",null,"api-success",-1),t(" 携带 ",-1),a("code",null,"{ data, code, message }",-1),t("、业务失败 ",-1),a("code",null,"api-fail",-1),t(" 携带 ",-1),a("code",null,"{ code, message }",-1),t("、异常 ",-1),a("code",null,"api-exception",-1),t(" 携带 ",-1),a("code",null,"{ error, message }",-1),t("；其中 ",-1),a("code",null,"data",-1),t(" 即后端返回的业务数据本体。 ",-1)])]),_:1}),e(r,{title:"基础用法",desc:"点击弹出输入框，输入值并入请求参数（param-key 指定字段名）后发起请求",code:x,layout:"row"},{default:o(()=>[e(p,{type:"primary",label:"重命名","prompt-title":"请输入新名称","prompt-placeholder":"例如：新项目名","param-key":"name",api:"/user/save","api-param":{id:1}}),e(p,{label:"备注","prompt-title":"添加备注","param-key":"remark",api:"/user/save","api-param":{id:2}})]),_:1}),e(r,{title:"自定义内容（使用 DataForm）",desc:"通过 #content 插槽自定义弹窗内容，支持多字段表单。点击确认后自动请求 API，API 成功自动关闭弹窗，失败保留弹窗可修改",code:I,layout:"row"},{default:o(()=>[e(p,{type:"primary",label:"新增用户","prompt-title":"新增用户",api:"/user/add"},{content:o(()=>[e(i,{data:s,items:c},null,8,["data"])]),_:1})]),_:1}),e(r,{title:"事件",desc:"prompt 事件携带输入值",code:g,layout:"row"},{default:o(()=>[e(p,{label:"输入并回调","prompt-title":"请输入内容",onPrompt:d})]),_:1})])}}}),h=k(P,[["__scopeId","data-v-081198fe"]]);export{h as default};
