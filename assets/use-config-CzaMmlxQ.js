import{d as K,P as O,f as b,Q as w,q as B,v as E,A as g,r as n,o as v,c as U,a as t,w as a,b as s,e as o,t as p,u as z,l as G,n as L,R as $,S as Q,_ as j}from"./index-B5ELAkJ-.js";const H={class:"example-page"},J={style:{"margin-top":"12px"}},X={style:{"margin-top":"12px"}},Y={style:{"margin-top":"8px"}},Z=`import { useGlobalConfig } from 'workdesktop-ai'

// 读取当前全局配置（默认层 + 全局层 merge 结果）
const config = useGlobalConfig()
console.log(config.page?.pager?.pageSize)`,ee=`import { setGlobalConfig } from 'workdesktop-ai'

// 增量合并，返回新配置；仅影响新挂载的组件
setGlobalConfig({ page: { pager: { pageSize: 15 } } })

// 全部重置
import { resetConfig } from 'workdesktop-ai'
resetConfig()`,te=`import { useConfig } from 'workdesktop-ai'

// 组件封装者：合并 WdDataGrid 的全局默认与本地 props
const cfg = useConfig('WdDataGrid', { withPager: false })
// cfg.value.withPager === false（props 覆盖默认）`,se=`// 三级配置覆盖规则：默认层 → 全局层 → 组件 Props（后者覆盖前者）

// 1. 默认层：库内置 defaultConfig（见 src/lib/configs/default-config.ts）

// 2. 全局层：npm 场景 install 时传入
createApp(App).use(WorkDesktop, {
  request: { urlPrefix: '/mock' },
  page: { pager: { pageSize: 10 } }
})
//    script 场景：window.workDesktopConfig = { request: { urlPrefix: '/mock' } }
//    运行中增量修改：setGlobalConfig({ page: { pager: { pageSize: 15 } } })

// 3. 组件 Props：单个组件上直接设置（如 with-pager="false"），只影响当前组件`,ae=`<template>
  <el-button type="primary" plain @click="setRequesterGet">设为默认 GET 并重建</el-button>
  <el-button plain @click="resetRequesterPost" style="margin-left: 8px">恢复默认 POST 并重建</el-button>
  <p style="margin-top: 12px">
    当前 WdRequester 全局默认 method = <b>{{ requesterDefaultMethod }}</b>
  </p>
  <p style="margin-top: 8px">
    <el-tag size="small" type="info" style="margin-right: 8px">未传 method 的实例</el-tag>
    <el-button size="small" type="success" plain :loading="compTrigger" @click="compTrigger = true">
      用当前默认方法请求 /user/list
    </el-button>
    <el-tag v-if="compResult" :type="compResult.success ? 'success' : 'danger'" size="small" style="margin-left: 8px">
      {{ compResult.success ? '请求成功' : '请求失败：' + compResult.message }}
    </el-tag>
  </p>
  <!-- :key 强制重建后，未传 method 的实例读取新的全局默认值 -->
  <wd-requester
    :key="compKey"
    v-model="compTrigger"
    url="/user/list"
    :params="{ currentPage: 1, pageSize: 3 }"
    @api-success="onCompSuccess"
    @api-fail="onCompFail"
  />
</template>

<script>
// page.componentDefault 按组件类型设置 props 默认值，init 时传入：
// app.use(WorkDesktop, {
//   page: { componentDefault: { WdRequester: { method: 'get' }, WdDataGrid: { withPager: true } } }
// })
// 运行中修改只影响重建/新挂载的组件（已挂载组件 onMounted 读取一次并缓存）；
// 组件内 useConfig('组件名', props) 合并 componentDefault 与本地 props，props 中非 undefined 值覆盖默认

import { ref } from 'vue'
import { getGlobalConfig, setGlobalConfig } from 'workdesktop-ai'

const requesterDefaultMethod = ref(getGlobalConfig().page?.componentDefault?.WdRequester?.method || 'post')
const compKey = ref(0)
const compTrigger = ref(false)
const compResult = ref(null)

const setRequesterGet = () => {
  setGlobalConfig({ page: { componentDefault: { WdRequester: { method: 'get' } } } })
  requesterDefaultMethod.value = getGlobalConfig().page.componentDefault.WdRequester.method
  compKey.value++ // 强制重建组件，使新的默认值生效
}

const resetRequesterPost = () => {
  setGlobalConfig({ page: { componentDefault: { WdRequester: { method: 'post' } } } })
  requesterDefaultMethod.value = getGlobalConfig().page.componentDefault.WdRequester.method
  compKey.value++
}

const onCompSuccess = (res) => { compResult.value = res }
const onCompFail = (res) => { compResult.value = res }
<\/script>`,oe=`<template>
  <el-table :data="configItems" border size="small" style="width: 100%">
    <el-table-column prop="path" label="配置路径" width="260" />
    <el-table-column prop="default" label="默认值" width="140" />
    <el-table-column prop="desc" label="说明" />
  </el-table>
</template>

<script>
// 常用全局配置项（路径与默认值）；通过 setGlobalConfig 增量修改，如：
// setGlobalConfig({
//   request: { urlPrefix: '/mock', dedup: true, axiosConfig: { timeout: 30000 } },
//   response: { props: { codeName: 'code', messageName: 'message', dataName: 'data' }, successCode: 0 },
//   page: { pager: { pageSize: 20 } }
// })

const configItems = [
  { path: 'request.urlPrefix', default: "''", desc: '请求前缀，自动拼接到相对 URL 前（如 /mock）' },
  { path: 'request.dedup', default: 'true', desc: '并发相同请求合并去重（method+url+params 一致只发一次网络）；reqOptions.dedup=false 可单次跳过' },
  { path: 'request.axiosConfig.timeout', default: '30000', desc: 'axios 超时时间（毫秒）' },
  { path: 'request.loading.enable', default: 'true', desc: '请求时是否显示全局 loading' },
  { path: 'request.transform.requestInterceptor', default: '—', desc: '请求拦截器（如注入 token）：(config) => config' },
  { path: 'request.pageParam.pageField', default: "'currentPage'", desc: '分页页码字段名' },
  { path: 'request.pageParam.sizeField', default: "'pageSize'", desc: '分页大小字段名' },
  { path: 'request.pageParam.searchField', default: "'param'", desc: '搜索条件外层字段名' },
  { path: 'response.props.codeName', default: "'code'", desc: '响应状态码字段名' },
  { path: 'response.props.messageName', default: "'message'", desc: '响应消息字段名' },
  { path: 'response.props.dataName', default: "'data'", desc: '响应数据字段名' },
  { path: 'response.successCode', default: '0', desc: '判定成功的状态码，code >= successCode 视为成功' },
  { path: 'response.list.listName', default: "'list'", desc: '列表响应中列表数据字段名' },
  { path: 'response.list.totalName', default: "'total'", desc: '列表响应中总条数字段名' },
  { path: 'response.list.pageSizeName', default: "'pageSize'", desc: '列表响应中每页条数字段名' },
  { path: 'response.list.currentPageName', default: "'currentPage'", desc: '列表响应中当前页数字段名' },
  { path: 'response.success.tipsMode', default: "'message'", desc: '成功提示呈现方式（message/notify/messagebox/none），showTips 默认 false 不提示' },
  { path: 'response.fail.tipsMode', default: "'messagebox'", desc: '业务失败（code<successCode）提示呈现方式，showTips 默认 true；title 可配弹框标题' },
  { path: 'response.fail.tipsType', default: "'error'", desc: '业务失败时的提示语义类型（success/warning/error/info）' },
  { path: 'response.exception.tipsMode', default: "'messagebox'", desc: '网络异常提示呈现方式，showTips 默认 true，弹框标题默认「网络异常」' },
  { path: 'page.pager.pageSize', default: '20', desc: 'DataGrid 默认每页条数' },
  { path: 'page.componentDefault', default: '{}', desc: '按组件类型设置 props 默认值（如 WdRequester.method / WdDataGrid.withPager）' },
  { path: 'theme.skin', default: "'default'", desc: '预设皮肤名（14 款）：default/fashion/business/tech/cyberpunk/chinese/flat/cool/governance/apple/arco/antd/soft/song' },
  { path: 'theme.colors', default: '{}', desc: '主题色令牌覆盖（自动应用到 :root CSS 变量），优先级高于皮肤预设' },
  { path: 'theme.cssVars', default: '{}', desc: 'CSS 变量覆盖（--wd-* / --el-*），优先级 cssVars > colors > skin' }
]
<\/script>`,le=K({__name:"use-config",setup(pe){var x,S,D;const d=$(Q()),R=()=>{d.value=g({page:{pager:{pageSize:15}}})},_=()=>{d.value=g({page:{pager:{pageSize:20}}})},P=O("WdDataGrid",{withPager:!1}),C=b(((D=(S=(x=w().page)==null?void 0:x.componentDefault)==null?void 0:S.WdRequester)==null?void 0:D.method)||"post"),q=b(0),f=b(!1),u=b(null),W=()=>{g({page:{componentDefault:{WdRequester:{method:"get"}}}}),C.value=w().page.componentDefault.WdRequester.method,q.value++},N=()=>{g({page:{componentDefault:{WdRequester:{method:"post"}}}}),C.value=w().page.componentDefault.WdRequester.method,q.value++},T=m=>{u.value=m},M=m=>{u.value=m};B(()=>{E(),g({page:{componentDefault:{WdRequester:{method:"post"}}}})});const V=[{path:"request.urlPrefix",default:"''",desc:"请求前缀，自动拼接到相对 URL 前（如 /mock）"},{path:"request.dedup",default:"true",desc:"并发相同请求合并去重（method+url+params 一致只发一次网络），如表格列内多行发起同一请求；reqOptions.dedup=false 可单次跳过"},{path:"request.axiosConfig.timeout",default:"30000",desc:"axios 超时时间（毫秒）"},{path:"request.loading.enable",default:"true",desc:"请求时是否显示全局 loading"},{path:"request.transform.requestInterceptor",default:"—",desc:"请求拦截器（如注入 token）：(config) => config"},{path:"request.pageParam.pageField",default:"'currentPage'",desc:"分页页码字段名"},{path:"request.pageParam.sizeField",default:"'pageSize'",desc:"分页大小字段名"},{path:"request.pageParam.searchField",default:"'param'",desc:"搜索条件外层字段名"},{path:"response.props.codeName",default:"'code'",desc:"响应状态码字段名"},{path:"response.props.messageName",default:"'message'",desc:"响应消息字段名"},{path:"response.props.dataName",default:"'data'",desc:"响应数据字段名"},{path:"response.successCode",default:"0",desc:"判定成功的状态码，code >= successCode 视为成功"},{path:"response.list.listName",default:"'list'",desc:"列表响应中列表数据字段名"},{path:"response.list.totalName",default:"'total'",desc:"列表响应中总条数字段名"},{path:"response.list.pageSizeName",default:"'pageSize'",desc:"列表响应中每页条数字段名"},{path:"response.list.currentPageName",default:"'currentPage'",desc:"列表响应中当前页数字段名"},{path:"response.success.tipsMode",default:"'message'",desc:"成功提示呈现方式（message/notify/messagebox/none），showTips 默认 false 不提示"},{path:"response.fail.tipsMode",default:"'messagebox'",desc:"业务失败（code<successCode）提示呈现方式，showTips 默认 true；title 可配弹框标题"},{path:"response.fail.tipsType",default:"'error'",desc:"业务失败时的提示语义类型（success/warning/error/info）"},{path:"response.exception.tipsMode",default:"'messagebox'",desc:"网络异常提示呈现方式，showTips 默认 true，弹框标题默认「网络异常」"},{path:"page.pager.pageSize",default:"20",desc:"DataGrid 默认每页条数"},{path:"page.componentDefault",default:"{}",desc:"按组件类型设置 props 默认值（如 WdRequester.method / WdDataGrid.withPager）"},{path:"theme.skin",default:"'default'",desc:"预设皮肤名（14 款）：default/fashion/business/tech/cyberpunk/chinese/flat/cool/governance/apple/arco/antd/soft/song"},{path:"theme.colors",default:"{}",desc:"主题色令牌覆盖（自动应用到 :root CSS 变量），优先级高于皮肤预设"},{path:"theme.cssVars",default:"{}",desc:"CSS 变量覆盖（--wd-* / --el-*），优先级 cssVars > colors > skin"}];return(m,e)=>{const h=n("el-descriptions-item"),F=n("el-descriptions"),i=n("demo-block"),c=n("el-button"),k=n("el-tag"),I=n("wd-requester"),y=n("el-table-column"),A=n("el-table");return v(),U("div",H,[t(i,{title:"读取全局配置",desc:"useGlobalConfig() / getGlobalConfig() 读取当前生效的全局配置（默认层 + 全局层 merge 后的结果）",code:Z},{default:a(()=>[s("div",null,[e[2]||(e[2]=s("p",null,"当前全局配置关键项：",-1)),t(F,{column:2,border:"",size:"small",style:{"max-width":"640px"}},{default:a(()=>[t(h,{label:"page.pager.pageSize"},{default:a(()=>{var l,r;return[o(p((r=(l=d.value.page)==null?void 0:l.pager)==null?void 0:r.pageSize),1)]}),_:1}),t(h,{label:"request.urlPrefix"},{default:a(()=>{var l;return[o(p(((l=d.value.request)==null?void 0:l.urlPrefix)||"(空)"),1)]}),_:1}),t(h,{label:"response.successCode"},{default:a(()=>{var l;return[o(p((l=d.value.response)==null?void 0:l.successCode),1)]}),_:1}),t(h,{label:"response.props.codeName"},{default:a(()=>{var l,r;return[o(p((r=(l=d.value.response)==null?void 0:l.props)==null?void 0:r.codeName),1)]}),_:1})]),_:1})])]),_:1}),t(i,{title:"动态修改全局配置",desc:"setGlobalConfig(partial) 增量合并到全局层，返回新配置；修改后新挂载的组件生效（已挂载组件在 onMounted 时读取一次并缓存）",code:ee},{default:a(()=>{var l,r;return[s("div",null,[t(c,{type:"primary",onClick:R},{default:a(()=>[...e[3]||(e[3]=[o("把 pageSize 改为 15",-1)])]),_:1}),t(c,{onClick:_,style:{"margin-left":"8px"}},{default:a(()=>[...e[4]||(e[4]=[o("恢复默认 20",-1)])]),_:1}),s("p",J,[e[5]||(e[5]=o(" 修改后 page.pager.pageSize = ",-1)),s("b",null,p((r=(l=d.value.page)==null?void 0:l.pager)==null?void 0:r.pageSize),1)])])]}),_:1}),t(i,{title:"组件内合并配置 useConfig",desc:"useConfig(componentName, props) 面向组件封装者：合并 componentDefault 全局默认与本地 props，props 中非 undefined 值覆盖默认；开发者可通过 page.componentDefault.WdDataGrid 预设组件默认值（见下方「按组件类型设置默认值」demo）",code:te},{default:a(()=>[s("div",null,[s("p",null,[t(k,{size:"small",type:"info",style:{"margin-right":"8px"}},{default:a(()=>[...e[6]||(e[6]=[o("WdDataGrid 默认",-1)])]),_:1}),e[7]||(e[7]=o(" withPager = ",-1)),s("b",null,p(z(P).withPager),1),e[8]||(e[8]=o("，tableSize = ",-1)),s("b",null,p(z(P).tableSize),1)]),e[9]||(e[9]=s("p",{style:{"font-size":"13px",color:"#909399"}}," 演示传入了 props { withPager: false }，最终合并结果 withPager = false（props 覆盖默认）。 ",-1))])]),_:1}),t(i,{title:"三级配置覆盖规则",desc:"默认层 → 全局层 → 组件 Props",code:se},{default:a(()=>[...e[10]||(e[10]=[s("div",{style:{"font-size":"13px","line-height":"1.8"}},[s("ol",{style:{margin:"0","padding-left":"20px"}},[s("li",null,[s("b",null,"默认层"),o("：库内置 defaultConfig，见 src/lib/configs/default-config.ts")]),s("li",null,[s("b",null,"全局层"),o("：npm 场景 app.use(WorkDesktop, config) 传入，或 script 场景 window.workDesktopConfig 注入；运行中可用 setGlobalConfig() 增量修改 ")]),s("li",null,[s("b",null,"组件 Props"),o("：单个组件上直接设置，只影响当前组件")])])],-1)])]),_:1}),t(i,{title:"按组件类型设置默认值（componentDefault）",desc:"page.componentDefault 按组件类型设置 props 默认值（如 WdRequester.method / WdDataGrid.withPager）。下方演示：全局修改 WdRequester 默认请求方法后用 :key 强制重建组件，未传 method 的实例改用新默认发起请求；配置修改只对重建/新挂载的组件生效（已挂载组件在 onMounted 时读取一次并缓存）",code:ae},{default:a(()=>[s("div",null,[t(c,{type:"primary",plain:"",onClick:W},{default:a(()=>[...e[11]||(e[11]=[o("设为默认 GET 并重建",-1)])]),_:1}),t(c,{plain:"",onClick:N,style:{"margin-left":"8px"}},{default:a(()=>[...e[12]||(e[12]=[o("恢复默认 POST 并重建",-1)])]),_:1}),s("p",X,[e[13]||(e[13]=o(" 当前 WdRequester 全局默认 method = ",-1)),s("b",null,p(C.value),1)]),s("p",Y,[t(k,{size:"small",type:"info",style:{"margin-right":"8px"}},{default:a(()=>[...e[14]||(e[14]=[o("未传 method 的实例",-1)])]),_:1}),t(c,{size:"small",type:"success",plain:"",loading:f.value,onClick:e[0]||(e[0]=l=>f.value=!0)},{default:a(()=>[...e[15]||(e[15]=[o(" 用当前默认方法请求 /user/list ",-1)])]),_:1},8,["loading"]),u.value?(v(),G(k,{key:0,type:u.value.success?"success":"danger",size:"small",style:{"margin-left":"8px"}},{default:a(()=>[o(p(u.value.success?"请求成功（GET/POST /user/list 均有 mock）":"请求失败："+u.value.message),1)]),_:1},8,["type"])):L("",!0)]),(v(),G(I,{key:q.value,modelValue:f.value,"onUpdate:modelValue":e[1]||(e[1]=l=>f.value=l),url:"/user/list",params:{currentPage:1,pageSize:3},onApiSuccess:T,onApiFail:M},null,8,["modelValue"]))])]),_:1}),t(i,{title:"常用全局配置项",desc:"以下为常用配置的真实路径与默认值",code:oe},{default:a(()=>[t(A,{data:V,border:"",size:"small",style:{width:"100%"}},{default:a(()=>[t(y,{prop:"path",label:"配置路径",width:"260"}),t(y,{prop:"default",label:"默认值",width:"140"}),t(y,{prop:"desc",label:"说明"})]),_:1})]),_:1})])}}}),ne=j(le,[["__scopeId","data-v-c3721530"]]);export{ne as default};
