import{d as F,r as p,o as v,c as k,a as t,w as a,e as o,b as s,l as O,t as i,n as $,F as U,x as N,f as d,g as A,_ as W}from"./index-CMYUbtDc.js";const G={class:"example-page"},I={key:1,style:{margin:"8px 0 0","padding-left":"20px","font-size":"13px",color:"#606266"}},M={style:{"margin-top":"8px"}},j={style:{"margin-top":"8px"}},H={style:{"margin-top":"8px","font-size":"12px",color:"#909399","white-space":"pre-wrap","line-height":"1.7"}},J=`<wd-requester
  v-model="trigger"
  url="/user/list"
  method="get"
  :params="{ currentPage: 1, pageSize: 5 }"
  @api-success="onSuccess"
  @api-fail="onFail"
/>
<el-button @click="trigger = true">发起请求</el-button>

<script setup>
import { ref } from 'vue'
const trigger = ref(false)  // true 发起，完成后自动回 false
<\/script>`,K=`<wd-requester
  v-model="submitTrigger"
  url="/user/save"
  method="post"
  :params="{ name: '张三' }"
  @api-success="onSubmitSuccess"
/>
<el-button @click="submitTrigger = true">提交</el-button>

<script setup>
import { ref } from 'vue'
const submitTrigger = ref(false)
// 请求完成后 v-model 自动回 false，无需手动复位
<\/script>`,Q=`<wd-requester
  v-model="cancelTrigger"
  url="/user/list"
  method="get"
  @api-before="onApiBefore"
/>
<el-button @click="cancelTrigger = true">发起请求</el-button>

<script setup>
function onApiBefore(abort) {
  // 二次确认：取消则中断本次请求（中断后开关同样复位为 false）
  if (!confirm('确认继续？')) abort()
}
<\/script>`,X=`// npm 项目：app.use 第二参
app.use(WorkDesktop, {
  page: {
    componentDefault: {
      WdRequester: {
        method: 'get',                 // 未显式传 method 的实例默认 GET
        reqOptions: { showTips: false } // 统一关闭请求提示
      }
    }
  }
})

// script 项目：window.workDesktopConfig 同理
window.workDesktopConfig = {
  page: { componentDefault: { WdRequester: { method: 'get' } } }
}

// 优先级：默认层 < 全局层（componentDefault）< 本地 props（显式传参覆盖）`,Y=`<wd-requester
  v-model="eventTrigger"
  url="/user/list"
  method="get"
  @api-before="(abort) => { /* 可手动 abort() */ }"
  @api-success="onSuccess"
  @api-fail="onFail"
  @api-exception="onError"
  @api-after="onAfter"
/>

// 事件时序：
// 正常：api-before → api-success/api-fail → api-after（开关复位 false）
// 中断：api-before（调 abort）→ api-after（开关复位 false）
// 替换：新请求触发时旧请求被静默中断，不触发任何事件`,Z=F({__name:"requester",setup(h){const y=d(!1),f=d(!1),b=d(!1),n=d(null);function B(r){n.value=r}function _(r){n.value=r}function C(r){A.success(r.success?"新增成功":"新增失败："+r.message)}function D(r){r(),A.info("请求已在 apiBefore 中被中断")}function z(){A.info("请求已结束（成功/失败/中断均触发 api-after）")}const w=d(!1),T=d(!1),u=d(""),V=r=>e=>{u.value=`${new Date().toLocaleTimeString()} [api-before] scenario=${r}
${u.value}`,r==="abort"&&(e(),u.value=`${new Date().toLocaleTimeString()} [手动调用 abort()] 本次请求被中断
${u.value}`)},E=r=>{u.value=`${new Date().toLocaleTimeString()} [api-success] success=${r.success}
${u.value}`},q=()=>{u.value=`${new Date().toLocaleTimeString()} [api-after] 请求结束，开关已复位
${u.value}`},R=[{prop:"method",default:"'post'",desc:"请求方法默认值；如全局设 get，则未传 method 的实例默认 GET"},{prop:"reqOptions",default:"{}",desc:"请求选项默认值（showLoading/showTips/tipsConfig/axiosConfig）；如全局设 showTips:false 统一关闭提示"}];return(r,e)=>{const L=p("unpack-note"),m=p("el-button"),S=p("el-tag"),c=p("wd-requester"),g=p("demo-block"),x=p("el-table-column"),P=p("el-table");return v(),k("div",G,[t(L,null,{default:a(()=>[...e[12]||(e[12]=[o(" 该组件不解析 ",-1),s("code",null,"data",-1),o(" 内部结构，请求完成后把整个 ApiResult（含 ",-1),s("code",null,"success",-1),o(" / ",-1),s("code",null,"data",-1),o(" / ",-1),s("code",null,"code",-1),o(" / ",-1),s("code",null,"message",-1),o("）原样通过事件抛出：成功 ",-1),s("code",null,"api-success",-1),o("、业务失败 ",-1),s("code",null,"api-fail",-1),o("、异常 ",-1),s("code",null,"api-exception",-1),o("；其中 ",-1),s("code",null,"data",-1),o(" 即后端返回的业务数据本体。 ",-1)])]),_:1}),t(g,{title:"基本用法",desc:"v-model 为一次性触发开关：true 发起请求，请求完成（成功/失败/异常）后自动回 false。完全封装请求核心 RequestAPI，支持 get/post/put/delete；url/params 为业务参数、实时读取，method 与 reqOptions 可通过全局配置设默认值（见下方「全局配置覆盖默认值」）",code:J},{default:a(()=>[s("div",null,[t(m,{type:"success",onClick:e[0]||(e[0]=l=>y.value=!0)},{default:a(()=>[...e[13]||(e[13]=[o("GET /user/list（第 1 页 5 条）",-1)])]),_:1}),n.value?(v(),O(S,{key:0,type:n.value.success?"success":"danger",size:"small",style:{"margin-left":"8px"}},{default:a(()=>[o(i(n.value.success?"成功 total="+n.value.data.total:"失败："+n.value.message),1)]),_:1},8,["type"])):$("",!0),n.value&&n.value.success?(v(),k("ul",I,[(v(!0),k(U,null,N(n.value.data.list.slice(0,3),l=>(v(),k("li",{key:l.id},i(l.id)+" · "+i(l.name)+" · "+i(l.dept),1))),128))])):$("",!0),t(c,{modelValue:y.value,"onUpdate:modelValue":e[1]||(e[1]=l=>y.value=l),url:"/user/list",method:"get",params:{currentPage:1,pageSize:5},onApiSuccess:B,onApiFail:_},null,8,["modelValue"])])]),_:1}),t(g,{title:"一次性开关：提交后自动复位",desc:"触发开关在请求完成后自动置 false，开发者无需手动复位；再次提交只需把开关置 true。页面同步展示 submitTrigger 当前值，可见请求结束后已自动回到 false",code:K},{default:a(()=>[s("div",null,[t(m,{type:"primary",loading:f.value,onClick:e[2]||(e[2]=l=>f.value=!0)},{default:a(()=>[...e[14]||(e[14]=[o(" POST /user/save（新增） ",-1)])]),_:1},8,["loading"]),s("p",M,[e[15]||(e[15]=o(" 触发开关（submitTrigger）当前为：",-1)),s("b",null,i(f.value),1),e[16]||(e[16]=o("（请求完成后自动回 false） ",-1))]),t(c,{modelValue:f.value,"onUpdate:modelValue":e[3]||(e[3]=l=>f.value=l),url:"/user/save",method:"post",params:{name:"Requester 新增",dept:"技术部",role:2,status:1},onApiSuccess:C},null,8,["modelValue"])])]),_:1}),t(g,{title:"在 apiBefore 中手动中断",desc:"api-before 事件携带 abort 函数（参数名可自定义），可在请求发出前中断本次请求——常用于二次确认、权限拦截等场景；中断后同样会触发 api-after 并将开关复位为 false",code:Q},{default:a(()=>[s("div",null,[t(m,{type:"warning",onClick:e[4]||(e[4]=l=>b.value=!0)},{default:a(()=>[...e[17]||(e[17]=[o("发起请求并立即中断",-1)])]),_:1}),t(S,{size:"small",type:"info",style:{"margin-left":"8px"}},{default:a(()=>[...e[18]||(e[18]=[o("请求将在 apiBefore 中被中断",-1)])]),_:1}),s("p",j,[e[19]||(e[19]=o(" 触发开关（cancelTrigger）当前为：",-1)),s("b",null,i(b.value),1),e[20]||(e[20]=o("（中断后已复位） ",-1))]),t(c,{modelValue:b.value,"onUpdate:modelValue":e[5]||(e[5]=l=>b.value=l),url:"/user/list",method:"get",params:{currentPage:1,pageSize:3},onApiBefore:D,onApiAfter:z},null,8,["modelValue"])])]),_:1}),t(g,{title:"全局配置覆盖默认值",desc:"Requester 支持三级配置（默认层 → 全局层 → 本地 props）。method、reqOptions 的默认值可在 page.componentDefault.WdRequester 中全局设置，未显式传 props 的实例自动生效；本地 props 优先级最高。配置在组件挂载时读取一次，运行中修改只影响之后新挂载的组件",code:X},{default:a(()=>[t(P,{data:R,border:"",size:"small",style:{width:"100%"}},{default:a(()=>[t(x,{prop:"prop",label:"可配置 prop",width:"140"}),t(x,{prop:"default",label:"默认值",width:"120"}),t(x,{prop:"desc",label:"说明"})]),_:1})]),_:1}),t(g,{title:"完整请求事件流",desc:"组件全周期事件：api-before → api-success / api-fail / api-exception → api-after。下面用日志展示两种场景：正常请求与在 apiBefore 中手动中断；被新请求替换的旧请求不会触发任何事件（静默中断）",code:Y},{default:a(()=>[s("div",null,[t(m,{type:"success",plain:"",onClick:e[6]||(e[6]=l=>w.value=!0)},{default:a(()=>[...e[21]||(e[21]=[o("正常请求",-1)])]),_:1}),t(m,{type:"warning",plain:"",onClick:e[7]||(e[7]=l=>T.value=!0)},{default:a(()=>[...e[22]||(e[22]=[o("发起后在 apiBefore 中断",-1)])]),_:1}),t(S,{size:"small",type:"info",style:{"margin-left":"8px"}},{default:a(()=>[o("开关："+i(w.value||T.value),1)]),_:1}),s("div",H,i(u.value||"（暂无事件，点击上方按钮触发）"),1),t(c,{modelValue:w.value,"onUpdate:modelValue":e[8]||(e[8]=l=>w.value=l),url:"/user/list",method:"get",params:{currentPage:1,pageSize:3},onApiBefore:e[9]||(e[9]=l=>V("normal")),onApiSuccess:E,onApiAfter:q},null,8,["modelValue"]),t(c,{modelValue:T.value,"onUpdate:modelValue":e[10]||(e[10]=l=>T.value=l),url:"/user/list",method:"get",params:{currentPage:1,pageSize:3},onApiBefore:e[11]||(e[11]=l=>V("abort")),onApiAfter:q},null,8,["modelValue"])])]),_:1})])}}}),te=W(Z,[["__scopeId","data-v-ef648d7d"]]);export{te as default};
