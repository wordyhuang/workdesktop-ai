import{d as W,S as Y,T as H,U as x,s as M,r as q,o as d,c as u,a as s,w as t,b as e,e as l,t as o,p as y,F as j,x as B,u as b,m as Q,f as i,_ as X}from"./index-CP5Z9Bwg.js";const Z={class:"example-page"},ee={key:0,style:{"margin-top":"8px"}},se={key:0,style:{"margin-top":"12px"}},te={style:{margin:"8px 0 0","padding-left":"20px","font-size":"13px",color:"#606266"}},ae={key:0,style:{"margin-top":"8px"}},le={key:0,style:{"margin-top":"12px",display:"flex",gap:"16px","flex-wrap":"wrap"}},oe={style:{flex:"1","min-width":"280px"}},re={style:{background:"#f5f7fa",padding:"8px","border-radius":"4px","font-size":"12px",margin:"0"}},ne={style:{flex:"1","min-width":"280px"}},de={style:{background:"#f5f7fa",padding:"8px","border-radius":"4px","font-size":"12px",margin:"0"}},ie={key:1,style:{margin:"8px 0 0","padding-left":"20px","font-size":"13px",color:"#606266"}},ue={style:{"margin-top":"8px","font-size":"12px",color:"#909399","white-space":"pre-wrap"}},ce=`<template>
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
<\/script>`,pe=`import { RequestAPI } from 'workdesktop-ai'

// RequestAPI 是本库公开的请求核心类，所有组件都基于它开发
// 库内置全局单例 request；也可自建独立实例（可传 axios 配置）
const customApi = new RequestAPI({ baseURL: '/other-api', timeout: 20000 })

// 方法与全局单例完全一致：get/post/put/delete/request
const result = await customApi.get('/user/list', { currentPage: 1, pageSize: 5 })
// result: { success, data, code, message, raw }`,ge=`import { request } from 'workdesktop-ai'

// request.get(url, params?, reqOptions?)
const result = await request.get('/user/list', {
  currentPage: 1,
  pageSize: 5
})
// result: { success, data, code, message, raw }
if (result.success) {
  console.log(result.data.list, result.data.total)
}`,me=`// POST 提交
const r1 = await request.post('/user/save', {
  name: '张三', dept: '技术部', role: 2, status: 1
})
if (!r1.success) {
  // 业务失败（如后端返回 code != 0），已 resolve，不会抛异常
  console.warn(r1.message)
}

// DELETE 删除
const r2 = await request.delete('/user', { id: 12 })`,fe=`import { useRequest } from 'workdesktop-ai'

// 声明式：绑定接口 + 策略，返回响应式状态与方法
const { data, loading, error, run, refresh, abort } = useRequest('/user/list', {
  method: 'get',
  immediate: false,   // 不自动请求，点击后 run()
})

// run(params) 手动请求；refresh() 用上次参数重发；abort() 中断
await run({ currentPage: 1, pageSize: 5 })`,ye=`import { request } from 'workdesktop-ai'

// 订阅全局请求事件，返回取消订阅函数
const off = request.on((payload) => {
  // payload.type: apiBefore/apiSuccess/apiFail/apiException/apiAfter
  console.log(payload.type, payload.url, payload.code, payload.message)
})

// 组件卸载时取消订阅
onUnmounted(off)`,be=`<template>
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
<\/script>`,ve=`// 解封演示：请求后同时拿到原始响应与解封结果
const result = await request.get('/user/list', { currentPage: 1, pageSize: 2 })

// result.raw         → 后端原始响应体 { code, message, data }
// result.success     → code >= 0 为 true
// result.code        → 后端 code
// result.message     → 后端 message
// result.data        → 解封后的业务数据（data 字段）
// result.data.list / result.data.total → 列表数据与总条数`,we=W({__name:"use-request",setup(_e){const O=new Y,k=i(!1),v=i(null),$=async()=>{k.value=!0;try{v.value=await O.get("/user/list",{currentPage:1,pageSize:5})}finally{k.value=!1}},P=i(!1),g=i(null),U=async()=>{P.value=!0;try{g.value=await x.get("/user/list",{currentPage:1,pageSize:5})}finally{P.value=!1}},R=i(!1),w=i(null),D=async()=>{R.value=!0;try{w.value=await x.post("/user/save",{name:"手动新增用户",dept:"技术部",role:2,status:1})}finally{R.value=!1}},{data:z,loading:E,run:N}=H("/user/list",{method:"get",immediate:!1}),S=i(!1),h=i(""),F=x.on(r=>{h.value=`${new Date().toLocaleTimeString()} [${r.type}] url=${r.url||"-"} code=${r.code??"-"} msg=${r.message||"-"}
${h.value}`}),G=async()=>{S.value=!0;try{await x.get("/user/list",{currentPage:1,pageSize:3})}finally{S.value=!1}};M(F);const A=i(!1),C=i(null),T=i(null),V=async()=>{A.value=!0;try{const r=await x.get("/user/list",{currentPage:1,pageSize:2});C.value=r,T.value=r.raw}finally{A.value=!1}};function L(r){try{return JSON.stringify(r,null,2)}catch{return String(r)}}const J=[{field:"code",type:"number|string",desc:"状态码。code >= successCode（默认 0）视为成功；可配 response.successCode"},{field:"message",type:"string",desc:"提示消息（成功/失败提示文案来源）"},{field:"data",type:"any",desc:"业务数据；列表接口为 { list, total, pageSize, currentPage }"},{field:"data.list",type:"array",desc:"列表数据（列表接口）"},{field:"data.total",type:"number",desc:"总条数（列表接口，分页用）"},{field:"data.pageSize",type:"number",desc:"每页条数（列表接口，回显用）"},{field:"data.currentPage",type:"number",desc:"当前页码（列表接口，回显用）"}],K=[{field:"success",type:"boolean",desc:"是否成功（业务失败也为 false，但不 reject）"},{field:"data",type:"any",desc:"解封后的业务数据"},{field:"code",type:"number|string",desc:"响应状态码"},{field:"message",type:"string",desc:"响应消息"},{field:"raw",type:"any",desc:"原始响应体"}];return(r,a)=>{const m=q("el-table-column"),I=q("el-table"),c=q("demo-block"),f=q("el-button"),_=q("el-tag");return d(),u("div",Z,[s(c,{title:"后端返回标准（响应格式约定）",desc:"WorkDesktop 约定后端统一返回 { code, message, data }；列表接口 data 为 { list, total, pageSize, currentPage }。成功判定：code >= response.successCode（默认 0）。字段名均可通过全局配置覆盖",code:be},{default:t(()=>[s(I,{data:J,border:"",size:"small",style:{width:"100%"}},{default:t(()=>[s(m,{prop:"field",label:"字段",width:"150"}),s(m,{prop:"type",label:"类型",width:"140"}),s(m,{prop:"desc",label:"说明"})]),_:1}),a[1]||(a[1]=e("div",{style:{"margin-top":"12px","font-size":"13px","line-height":"1.8"}},[e("p",null,[e("b",null,"成功判定规则：")]),e("ul",{style:{margin:"0","padding-left":"20px"}},[e("li",null,"code 未返回或非数字 → 视为成功（兼容非标准响应）"),e("li",null,[e("code",null,"code >= response.successCode"),l("（默认 0）→ 成功，进入 "),e("code",null,"api-success")]),e("li",null,[l("否则业务失败，"),e("code",null,"resolve(success=false)"),l(" 进入 "),e("code",null,"api-fail"),l("，"),e("b",null,"不抛异常")]),e("li",null,"直接返回数组 / 原始值（无 code 包裹）→ 兼容按成功处理")]),e("p",{style:{"margin-top":"8px"}},[e("b",null,"与后端字段不一致？"),l("通过全局配置改名，无需改后端："),e("code",null,"response.props"),l("（code/message/data）、 "),e("code",null,"response.list"),l("（list/total/pageSize/currentPage）、"),e("code",null,"request.pageParam"),l("（请求分页字段）。 ")])],-1))]),_:1}),s(c,{title:"RequestAPI 自建实例",desc:"RequestAPI 是本库公开的请求核心类，所有组件都基于它开发。库内置全局单例 request；也可 new RequestAPI(axiosConfig) 自建独立实例（独立 baseURL / 超时等），方法与 request 完全一致",code:pe},{default:t(()=>[e("div",null,[s(f,{type:"success",plain:"",loading:k.value,onClick:$},{default:t(()=>[...a[2]||(a[2]=[l("new RequestAPI().get（自建实例请求）",-1)])]),_:1},8,["loading"]),v.value?(d(),u("p",ee,[s(_,{type:v.value.success?"success":"danger",size:"small"},{default:t(()=>{var n;return[l(" success: "+o(v.value.success)+" · total: "+o((n=v.value.data)==null?void 0:n.total),1)]}),_:1},8,["type"])])):y("",!0)])]),_:1}),s(c,{title:"手动 GET 请求",desc:"request 是全局单例（所有组件共享的请求核心）。request.get(url, params?, reqOptions?) 返回 Promise<ApiResult>，自动加 urlPrefix、loading、提示、解封响应",code:ge},{default:t(()=>{var n;return[e("div",null,[s(f,{type:"success",loading:P.value,onClick:U},{default:t(()=>[...a[3]||(a[3]=[l("GET /user/list（第 1 页 5 条）",-1)])]),_:1},8,["loading"]),g.value?(d(),u("div",se,[s(_,{type:g.value.success?"success":"danger",size:"small"},{default:t(()=>[l(" success: "+o(g.value.success),1)]),_:1},8,["type"]),s(_,{size:"small",style:{"margin-left":"8px"}},{default:t(()=>{var p;return[l("total: "+o((p=g.value.data)==null?void 0:p.total),1)]}),_:1}),e("ul",te,[(d(!0),u(j,null,B((((n=g.value.data)==null?void 0:n.list)||[]).slice(0,3),p=>(d(),u("li",{key:p.id},o(p.id)+" · "+o(p.name)+" · "+o(p.dept),1))),128))])])):y("",!0)])]}),_:1}),s(c,{title:"手动 POST / DELETE 请求",desc:"request.post(url, data?, reqOptions?) 提交数据；request.delete(url, params?) 删除。业务失败 resolve(success=false)，不抛异常",code:me},{default:t(()=>[e("div",null,[s(f,{type:"primary",loading:R.value,onClick:D},{default:t(()=>[...a[4]||(a[4]=[l("POST /user/save（新增）",-1)])]),_:1},8,["loading"]),w.value?(d(),u("p",ae,[s(_,{type:w.value.success?"success":"danger",size:"small"},{default:t(()=>[l(o(w.value.success?"新增成功":"失败："+w.value.message),1)]),_:1},8,["type"])])):y("",!0)])]),_:1}),s(c,{title:"ApiResult 结构",desc:"所有请求方法返回 Promise<ApiResult>，业务失败不 reject（success=false），仅网络异常 reject",code:ce},{default:t(()=>[s(I,{data:K,border:"",size:"small",style:{width:"100%"}},{default:t(()=>[s(m,{prop:"field",label:"字段",width:"120"}),s(m,{prop:"type",label:"类型",width:"140"}),s(m,{prop:"desc",label:"说明"})]),_:1})]),_:1}),s(c,{title:"响应解封演示",desc:"点击请求，对照查看「后端原始响应」与「解封后的 ApiResult」——库自动从 { code, message, data } 提取字段并判定 success",code:ve},{default:t(()=>[e("div",null,[s(f,{type:"primary",loading:A.value,onClick:V},{default:t(()=>[...a[5]||(a[5]=[l("GET /user/list（解封演示）",-1)])]),_:1},8,["loading"]),C.value?(d(),u("div",le,[e("div",oe,[a[6]||(a[6]=e("p",null,[e("b",null,"后端原始响应（result.raw）")],-1)),e("pre",re,o(L(T.value)),1)]),e("div",ne,[a[7]||(a[7]=e("p",null,[e("b",null,"解封后的 ApiResult")],-1)),e("pre",de,o(L(C.value)),1)])])):y("",!0)])]),_:1}),s(c,{title:"声明式 useRequest",desc:"useRequest(api, options) 绑定接口与请求策略，返回 { data, loading, error, run, refresh, abort }，适合在组件内声明式管理请求状态",code:fe},{default:t(()=>[e("div",null,[s(f,{type:"warning",loading:b(E),onClick:a[0]||(a[0]=n=>b(N)({currentPage:1,pageSize:5}))},{default:t(()=>[l(o(b(z)?"重新加载":"加载用户列表"),1)]),_:1},8,["loading"]),b(E)?(d(),Q(_,{key:0,size:"small",type:"warning",style:{"margin-left":"8px"}},{default:t(()=>[...a[8]||(a[8]=[l("加载中...",-1)])]),_:1})):y("",!0),b(z)?(d(),u("ul",ie,[(d(!0),u(j,null,B(b(z).list.slice(0,3),n=>(d(),u("li",{key:n.id},o(n.id)+" · "+o(n.name)+" · "+o(n.dept),1))),128))])):y("",!0)])]),_:1}),s(c,{title:"请求事件监听",desc:"request.on(handler) 订阅 apiBefore / apiSuccess / apiFail / apiException / apiAfter 事件，返回取消订阅函数",code:ye},{default:t(()=>[e("div",null,[s(f,{type:"info",plain:"",loading:S.value,onClick:G},{default:t(()=>[...a[9]||(a[9]=[l("触发一次请求并观察事件",-1)])]),_:1},8,["loading"]),e("div",ue,o(h.value||"（暂无事件，点击按钮触发）"),1)])]),_:1})])}}}),qe=X(we,[["__scopeId","data-v-257c264f"]]);export{qe as default};
