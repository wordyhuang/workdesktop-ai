import{q as H,T as P,R as F,f as n,d as Q,U as X,r as j,o as c,c as g,a as t,w as s,b as e,e as l,t as r,n as S,F as W,x as J,u as h,l as Y,_ as Z}from"./index-B5ELAkJ-.js";function ee(G,D={}){const{method:m="post",immediate:b=!0,initialParams:B,reqOptions:A,onSuccess:p,onFail:C,onError:w}=D,y=F(null),R=n(!1),_=F(null);let u=null;function N(){return G}async function x(f){R.value=!0,_.value=null,u&&u.abort(),u=new AbortController;const I={...A,signal:u.signal};try{let o;const O=N();return m==="get"||m==="delete"?o=await P.request({url:O,method:m,params:f},I):o=await P.request({url:O,method:m,data:f},I),o.success?(y.value=o.data,p==null||p(o.data,o)):C==null||C(o),o}catch(o){return _.value=o instanceof Error?o:new Error((o==null?void 0:o.message)||"请求失败"),w==null||w(o),null}finally{R.value=!1,u=null}}function E(){return x(T)}function U(){u&&(u.abort(),u=null,R.value=!1)}let T=B;const L=f=>(T=f??T,x(f));return b&&x(B),H(U),{data:y,loading:R,error:_,run:L,refresh:E,abort:U}}const te={class:"example-page"},se={key:0,style:{"margin-top":"8px"}},ae={key:0,style:{"margin-top":"12px"}},le={style:{margin:"8px 0 0","padding-left":"20px","font-size":"13px",color:"#606266"}},oe={key:0,style:{"margin-top":"8px"}},re={key:0,style:{"margin-top":"12px",display:"flex",gap:"16px","flex-wrap":"wrap"}},ne={style:{flex:"1","min-width":"280px"}},ue={style:{background:"#f5f7fa",padding:"8px","border-radius":"4px","font-size":"12px",margin:"0"}},ie={style:{flex:"1","min-width":"280px"}},de={style:{background:"#f5f7fa",padding:"8px","border-radius":"4px","font-size":"12px",margin:"0"}},ce={key:1,style:{margin:"8px 0 0","padding-left":"20px","font-size":"13px",color:"#606266"}},pe={style:{"margin-top":"8px","font-size":"12px",color:"#909399","white-space":"pre-wrap"}},ge=`<template>
  <el-table :data="apiResultRows" border size="small" style="width: 100%">
    <el-table-column prop="field" label="字段" width="120" />
    <el-table-column prop="type" label="类型" width="140" />
    <el-table-column prop="desc" label="说明" />
  </el-table>
</template>

<script>
// ApiResult：所有请求方法返回 Promise<ApiResult>（业务失败不 reject，仅网络异常 reject）
// interface ApiResult<T = any> {
//   success: boolean        // 是否成功（业务失败也为 false，但不 reject）
//   data: T | null          // 解封后的业务数据
//   code?: number | string  // 响应状态码
//   message?: string        // 响应消息
//   raw?: any               // 原始响应体
// }
//
// 业务失败用 success 分支判断：
// const result = await request.get('/user/list')
// if (result.success) { console.log(result.data) }
// else { console.error(result.message) }

const apiResultRows = [
  { field: 'success', type: 'boolean', desc: '是否成功（业务失败也为 false，但不 reject）' },
  { field: 'data', type: 'any', desc: '解封后的业务数据' },
  { field: 'code', type: 'number|string', desc: '响应状态码' },
  { field: 'message', type: 'string', desc: '响应消息' },
  { field: 'raw', type: 'any', desc: '原始响应体' }
]
<\/script>`,fe=`import { RequestAPI } from 'workdesktop-ai'

// RequestAPI 是本库公开的请求核心类，所有组件都基于它开发
// 库内置全局单例 request；也可自建独立实例（可传 axios 配置）
const customApi = new RequestAPI({ baseURL: '/other-api', timeout: 20000 })

// 方法与全局单例完全一致：get/post/put/delete/request
const result = await customApi.get('/user/list', { currentPage: 1, pageSize: 5 })
// result: { success, data, code, message, raw }`,me=`import { request } from 'workdesktop-ai'

// request.get(url, params?, reqOptions?)
const result = await request.get('/user/list', {
  currentPage: 1,
  pageSize: 5
})
// result: { success, data, code, message, raw }
if (result.success) {
  console.log(result.data.list, result.data.total)
}`,ye=`// POST 提交
const r1 = await request.post('/user/save', {
  name: '张三', dept: '技术部', role: 2, status: 1
})
if (!r1.success) {
  // 业务失败（如后端返回 code != 0），已 resolve，不会抛异常
  console.warn(r1.message)
}

// DELETE 删除
const r2 = await request.delete('/user', { id: 12 })`,ve=`import { useRequest } from 'workdesktop-ai'

// 声明式：绑定接口 + 策略，返回响应式状态与方法
const { data, loading, error, run, refresh, abort } = useRequest('/user/list', {
  method: 'get',
  immediate: false,   // 不自动请求，点击后 run()
})

// run(params) 手动请求；refresh() 用上次参数重发；abort() 中断
await run({ currentPage: 1, pageSize: 5 })`,be=`import { request } from 'workdesktop-ai'

// 订阅全局请求事件，返回取消订阅函数
const off = request.on((payload) => {
  // payload.type: apiBefore/apiSuccess/apiFail/apiException/apiAfter
  console.log(payload.type, payload.url, payload.code, payload.message)
})

// 组件卸载时取消订阅
onUnmounted(off)`,we=`<template>
  <el-table :data="responseStdRows" border size="small" style="width: 100%">
    <el-table-column prop="field" label="字段" width="150" />
    <el-table-column prop="type" label="类型" width="140" />
    <el-table-column prop="desc" label="说明" />
  </el-table>

  <div style="margin-top: 12px; font-size: 13px; line-height: 1.8">
    <p><b>成功判定规则：</b></p>
    <ul style="margin: 0; padding-left: 20px">
      <li>code 未返回或非数字 → 视为成功（兼容非标准响应）</li>
      <li><code>code &gt;= response.successCode</code>（默认 0）→ 成功，进入 <code>api-success</code></li>
      <li>否则业务失败，<code>resolve(success=false)</code> 进入 <code>api-fail</code>，<b>不抛异常</b></li>
      <li>直接返回数组 / 原始值（无 code 包裹）→ 兼容按成功处理</li>
    </ul>
    <p style="margin-top: 8px">
      <b>与后端字段不一致？</b>通过全局配置改名，无需改后端：<code>response.props</code>（code/message/data）、
      <code>response.list</code>（list/total/pageSize/currentPage）、<code>request.pageParam</code>（请求分页字段）。
    </p>
  </div>
</template>

<script>
// ===== 后端返回标准（约定俗成 + 可配 transform）=====
// 1. 通用响应：{ code: 0, message: 'ok', data: { ... } }
// 2. 列表响应（data 内嵌分页结构）：
//    { code: 0, message: 'ok', data: { list: [...], total: 53, pageSize: 10, currentPage: 1 } }
// 3. 成功判定：code >= response.successCode（默认 0）
//    code 未返回 / 非数字 → 按成功处理（兼容非标准响应）
// 4. 字段名与后端不一致？全局配置改名，无需改后端：
//    response.props（code/message/data）、response.list（list/total/pageSize/currentPage）、
//    request.pageParam（请求分页字段）

const responseStdRows = [
  { field: 'code', type: 'number|string', desc: '状态码。code >= successCode（默认 0）视为成功；可配 response.successCode' },
  { field: 'message', type: 'string', desc: '提示消息（成功/失败提示文案来源）' },
  { field: 'data', type: 'any', desc: '业务数据；列表接口为 { list, total, pageSize, currentPage }' },
  { field: 'data.list', type: 'array', desc: '列表数据（列表接口）' },
  { field: 'data.total', type: 'number', desc: '总条数（列表接口，分页用）' },
  { field: 'data.pageSize', type: 'number', desc: '每页条数（列表接口，回显用）' },
  { field: 'data.currentPage', type: 'number', desc: '当前页码（列表接口，回显用）' }
]
<\/script>`,_e=`// 解封演示：请求后同时拿到原始响应与解封结果
const result = await request.get('/user/list', { currentPage: 1, pageSize: 2 })

// result.raw         → 后端原始响应体 { code, message, data }
// result.success     → code >= 0 为 true
// result.code        → 后端 code
// result.message     → 后端 message
// result.data        → 解封后的业务数据（data 字段）
// result.data.list / result.data.total → 列表数据与总条数`,xe=Q({__name:"use-request",setup(G){const D=new X,m=n(!1),b=n(null),B=async()=>{m.value=!0;try{b.value=await D.get("/user/list",{currentPage:1,pageSize:5})}finally{m.value=!1}},A=n(!1),p=n(null),C=async()=>{A.value=!0;try{p.value=await P.get("/user/list",{currentPage:1,pageSize:5})}finally{A.value=!1}},w=n(!1),y=n(null),R=async()=>{w.value=!0;try{y.value=await P.post("/user/save",{name:"手动新增用户",dept:"技术部",role:2,status:1})}finally{w.value=!1}},{data:_,loading:u,run:N}=ee("/user/list",{method:"get",immediate:!1}),x=n(!1),E=n(""),U=P.on(i=>{E.value=`${new Date().toLocaleTimeString()} [${i.type}] url=${i.url||"-"} code=${i.code??"-"} msg=${i.message||"-"}
${E.value}`}),T=async()=>{x.value=!0;try{await P.get("/user/list",{currentPage:1,pageSize:3})}finally{x.value=!1}};H(U);const L=n(!1),f=n(null),I=n(null),o=async()=>{L.value=!0;try{const i=await P.get("/user/list",{currentPage:1,pageSize:2});f.value=i,I.value=i.raw}finally{L.value=!1}};function O(i){try{return JSON.stringify(i,null,2)}catch{return String(i)}}const K=[{field:"code",type:"number|string",desc:"状态码。code >= successCode（默认 0）视为成功；可配 response.successCode"},{field:"message",type:"string",desc:"提示消息（成功/失败提示文案来源）"},{field:"data",type:"any",desc:"业务数据；列表接口为 { list, total, pageSize, currentPage }"},{field:"data.list",type:"array",desc:"列表数据（列表接口）"},{field:"data.total",type:"number",desc:"总条数（列表接口，分页用）"},{field:"data.pageSize",type:"number",desc:"每页条数（列表接口，回显用）"},{field:"data.currentPage",type:"number",desc:"当前页码（列表接口，回显用）"}],M=[{field:"success",type:"boolean",desc:"是否成功（业务失败也为 false，但不 reject）"},{field:"data",type:"any",desc:"解封后的业务数据"},{field:"code",type:"number|string",desc:"响应状态码"},{field:"message",type:"string",desc:"响应消息"},{field:"raw",type:"any",desc:"原始响应体"}];return(i,a)=>{const k=j("el-table-column"),V=j("el-table"),v=j("demo-block"),z=j("el-button"),$=j("el-tag");return c(),g("div",te,[t(v,{title:"后端返回标准（响应格式约定）",desc:"WorkDesktop 约定后端统一返回 { code, message, data }；列表接口 data 为 { list, total, pageSize, currentPage }。成功判定：code >= response.successCode（默认 0）。字段名均可通过全局配置覆盖",code:we},{default:s(()=>[t(V,{data:K,border:"",size:"small",style:{width:"100%"}},{default:s(()=>[t(k,{prop:"field",label:"字段",width:"150"}),t(k,{prop:"type",label:"类型",width:"140"}),t(k,{prop:"desc",label:"说明"})]),_:1}),a[1]||(a[1]=e("div",{style:{"margin-top":"12px","font-size":"13px","line-height":"1.8"}},[e("p",null,[e("b",null,"成功判定规则：")]),e("ul",{style:{margin:"0","padding-left":"20px"}},[e("li",null,"code 未返回或非数字 → 视为成功（兼容非标准响应）"),e("li",null,[e("code",null,"code >= response.successCode"),l("（默认 0）→ 成功，进入 "),e("code",null,"api-success")]),e("li",null,[l("否则业务失败，"),e("code",null,"resolve(success=false)"),l(" 进入 "),e("code",null,"api-fail"),l("，"),e("b",null,"不抛异常")]),e("li",null,"直接返回数组 / 原始值（无 code 包裹）→ 兼容按成功处理")]),e("p",{style:{"margin-top":"8px"}},[e("b",null,"与后端字段不一致？"),l("通过全局配置改名，无需改后端："),e("code",null,"response.props"),l("（code/message/data）、 "),e("code",null,"response.list"),l("（list/total/pageSize/currentPage）、"),e("code",null,"request.pageParam"),l("（请求分页字段）。 ")])],-1))]),_:1}),t(v,{title:"RequestAPI 自建实例",desc:"RequestAPI 是本库公开的请求核心类，所有组件都基于它开发。库内置全局单例 request；也可 new RequestAPI(axiosConfig) 自建独立实例（独立 baseURL / 超时等），方法与 request 完全一致",code:fe},{default:s(()=>[e("div",null,[t(z,{type:"success",plain:"",loading:m.value,onClick:B},{default:s(()=>[...a[2]||(a[2]=[l("new RequestAPI().get（自建实例请求）",-1)])]),_:1},8,["loading"]),b.value?(c(),g("p",se,[t($,{type:b.value.success?"success":"danger",size:"small"},{default:s(()=>{var d;return[l(" success: "+r(b.value.success)+" · total: "+r((d=b.value.data)==null?void 0:d.total),1)]}),_:1},8,["type"])])):S("",!0)])]),_:1}),t(v,{title:"手动 GET 请求",desc:"request 是全局单例（所有组件共享的请求核心）。request.get(url, params?, reqOptions?) 返回 Promise<ApiResult>，自动加 urlPrefix、loading、提示、解封响应",code:me},{default:s(()=>{var d;return[e("div",null,[t(z,{type:"success",loading:A.value,onClick:C},{default:s(()=>[...a[3]||(a[3]=[l("GET /user/list（第 1 页 5 条）",-1)])]),_:1},8,["loading"]),p.value?(c(),g("div",ae,[t($,{type:p.value.success?"success":"danger",size:"small"},{default:s(()=>[l(" success: "+r(p.value.success),1)]),_:1},8,["type"]),t($,{size:"small",style:{"margin-left":"8px"}},{default:s(()=>{var q;return[l("total: "+r((q=p.value.data)==null?void 0:q.total),1)]}),_:1}),e("ul",le,[(c(!0),g(W,null,J((((d=p.value.data)==null?void 0:d.list)||[]).slice(0,3),q=>(c(),g("li",{key:q.id},r(q.id)+" · "+r(q.name)+" · "+r(q.dept),1))),128))])])):S("",!0)])]}),_:1}),t(v,{title:"手动 POST / DELETE 请求",desc:"request.post(url, data?, reqOptions?) 提交数据；request.delete(url, params?) 删除。业务失败 resolve(success=false)，不抛异常",code:ye},{default:s(()=>[e("div",null,[t(z,{type:"primary",loading:w.value,onClick:R},{default:s(()=>[...a[4]||(a[4]=[l("POST /user/save（新增）",-1)])]),_:1},8,["loading"]),y.value?(c(),g("p",oe,[t($,{type:y.value.success?"success":"danger",size:"small"},{default:s(()=>[l(r(y.value.success?"新增成功":"失败："+y.value.message),1)]),_:1},8,["type"])])):S("",!0)])]),_:1}),t(v,{title:"ApiResult 结构",desc:"所有请求方法返回 Promise<ApiResult>，业务失败不 reject（success=false），仅网络异常 reject",code:ge},{default:s(()=>[t(V,{data:M,border:"",size:"small",style:{width:"100%"}},{default:s(()=>[t(k,{prop:"field",label:"字段",width:"120"}),t(k,{prop:"type",label:"类型",width:"140"}),t(k,{prop:"desc",label:"说明"})]),_:1})]),_:1}),t(v,{title:"响应解封演示",desc:"点击请求，对照查看「后端原始响应」与「解封后的 ApiResult」——库自动从 { code, message, data } 提取字段并判定 success",code:_e},{default:s(()=>[e("div",null,[t(z,{type:"primary",loading:L.value,onClick:o},{default:s(()=>[...a[5]||(a[5]=[l("GET /user/list（解封演示）",-1)])]),_:1},8,["loading"]),f.value?(c(),g("div",re,[e("div",ne,[a[6]||(a[6]=e("p",null,[e("b",null,"后端原始响应（result.raw）")],-1)),e("pre",ue,r(O(I.value)),1)]),e("div",ie,[a[7]||(a[7]=e("p",null,[e("b",null,"解封后的 ApiResult")],-1)),e("pre",de,r(O(f.value)),1)])])):S("",!0)])]),_:1}),t(v,{title:"声明式 useRequest",desc:"useRequest(api, options) 绑定接口与请求策略，返回 { data, loading, error, run, refresh, abort }，适合在组件内声明式管理请求状态",code:ve},{default:s(()=>[e("div",null,[t(z,{type:"warning",loading:h(u),onClick:a[0]||(a[0]=d=>h(N)({currentPage:1,pageSize:5}))},{default:s(()=>[l(r(h(_)?"重新加载":"加载用户列表"),1)]),_:1},8,["loading"]),h(u)?(c(),Y($,{key:0,size:"small",type:"warning",style:{"margin-left":"8px"}},{default:s(()=>[...a[8]||(a[8]=[l("加载中...",-1)])]),_:1})):S("",!0),h(_)?(c(),g("ul",ce,[(c(!0),g(W,null,J(h(_).list.slice(0,3),d=>(c(),g("li",{key:d.id},r(d.id)+" · "+r(d.name)+" · "+r(d.dept),1))),128))])):S("",!0)])]),_:1}),t(v,{title:"请求事件监听",desc:"request.on(handler) 订阅 apiBefore / apiSuccess / apiFail / apiException / apiAfter 事件，返回取消订阅函数",code:be},{default:s(()=>[e("div",null,[t(z,{type:"info",plain:"",loading:x.value,onClick:T},{default:s(()=>[...a[9]||(a[9]=[l("触发一次请求并观察事件",-1)])]),_:1},8,["loading"]),e("div",pe,r(E.value||"（暂无事件，点击按钮触发）"),1)])]),_:1})])}}}),Pe=Z(xe,[["__scopeId","data-v-257c264f"]]);export{Pe as default};
