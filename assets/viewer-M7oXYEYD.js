import{d as z,V as A,r as i,o as m,c as b,a as t,w as a,e as o,b as l,t as p,F as P,x as S,u as T,l as $,f,g as E,_ as F}from"./index-D77N2QDW.js";const L={class:"example-page"},R={class:"profile-card"},q={class:"profile-meta"},G={class:"profile-name"},M={class:"profile-sub"},O={class:"profile-sub"},U={class:"viewer-toolbar"},H=`<wd-viewer title="员工信息" :column="2" :items="items" :data="row">
  <el-descriptions-item label="备注" :span="2">自定义补充内容</el-descriptions-item>
</wd-viewer>

// items 字段配置
const items = [
  { prop: 'name', label: '姓名' },
  { prop: 'dept', label: '部门' },
  { prop: 'email', label: '邮箱', span: 2 }
]`,J=`<wd-viewer
  title="用户详情"
  :column="2"
  api="/user/detail"
  :api-param="{ id: userId }"
  active
  :items="items"
>
  <template #status-cell="{ value }">
    <el-tag :type="value === 1 ? 'success' : 'info'">
      {{ value === 1 ? '启用' : '禁用' }}
    </el-tag>
  </template>
</wd-viewer>`,K=`<wd-viewer :data="row">
  <template #content="{ row }">
    <div class="profile-card">
      <el-avatar :size="56">{{ row.name?.slice(0, 1) }}</el-avatar>
      <div class="profile-meta">
        <div class="profile-name">{{ row.name }} · {{ row.job }}</div>
        <div class="profile-sub">{{ row.dept }}</div>
        <div class="profile-sub">{{ row.email }}</div>
      </div>
    </div>
  </template>
</wd-viewer>`,Q=z({__name:"viewer",setup(W){const u={name:"张伟",dept:"技术部",job:"架构师",email:"user001@workdesktop.cn"},w=[{prop:"name",label:"姓名"},{prop:"dept",label:"部门"},{prop:"job",label:"岗位"},{prop:"email",label:"邮箱"}],g=A.users.slice(0,8).map(s=>({id:s.id,name:s.name})),r=f(1),_=f(),k=[{prop:"id",label:"ID"},{prop:"name",label:"姓名"},{prop:"dept",label:"部门"},{prop:"job",label:"岗位"},{prop:"status",label:"状态"},{prop:"progress",label:"目标进度"},{prop:"email",label:"邮箱",span:2},{prop:"phone",label:"手机号",span:2},{prop:"entryTime",label:"入职日期"},{prop:"createTime",label:"创建时间"}];function y(){var s;(s=_.value)==null||s.requestApi({id:r.value})}function x({data:s}){E.success(`已加载：${(s==null?void 0:s.name)||""}`)}return(s,n)=>{const V=i("unpack-note"),I=i("el-descriptions-item"),c=i("wd-viewer"),d=i("demo-block"),h=i("el-avatar"),j=i("el-option"),B=i("el-select"),C=i("el-button"),D=i("el-tag"),N=i("el-progress");return m(),b("div",L,[t(V,null,{default:a(()=>[...n[1]||(n[1]=[o(" 该组件自动对 API 返回数据中的 ",-1),l("code",null,"data",-1),o(" 进行解包：",-1),l("code",null,"data",-1),o(" 直接作为详情数据对象，按 ",-1),l("code",null,"items",-1),o(" 中各项的 ",-1),l("code",null,"prop",-1),o(" 从 ",-1),l("code",null,"data",-1),o(" 取值渲染对应字段，空值显示 ",-1),l("code",null,"-",-1),o("。 ",-1)])]),_:1}),t(d,{title:"静态数据 + items 配置",desc:"通过 items 声明字段（prop/label/span），data 直接传入对象即可渲染只读描述列表；空值自动显示 -。标题右侧自带「调整大小」与「显示字段」按钮，无需配置即可切换文字大小、勾选显隐、拖拽手柄调整字段顺序（与 DataGrid 列设置一致）",code:H},{default:a(()=>[t(c,{title:"员工信息",column:2,items:w,data:u},{default:a(()=>[t(I,{label:"备注",span:2},{default:a(()=>[...n[2]||(n[2]=[o(" 该员工为 2026 年度核心贡献者，主导多个重点项目落地。 ",-1)])]),_:1})]),_:1})]),_:1}),t(d,{style:{"margin-top":"24px"},title:"content 插槽自由布局",desc:"提供 #content 插槽后完全接管内容布局（脱离描述列表栅格，可做卡片/分栏/头像等任意排版），仍自动装载静态或接口数据，作用域 { row, data }；此模式不再显示描述列表与大小/字段工具",code:K},{default:a(()=>[t(c,{data:u},{content:a(({row:e})=>[l("div",R,[t(h,{size:56},{default:a(()=>{var v;return[o(p((v=e.name)==null?void 0:v.slice(0,1)),1)]}),_:2},1024),l("div",q,[l("div",G,p(e.name)+" · "+p(e.job),1),l("div",M,p(e.dept),1),l("div",O,p(e.email),1)])])]),_:1})]),_:1}),t(d,{style:{"margin-top":"24px"},title:"API 自动获取详情",desc:"配置 api + apiParam，active=true 时挂载自动请求并装载；切换 id 会重新拉取（/mock/user/detail）",code:J},{default:a(()=>[l("div",U,[t(B,{modelValue:r.value,"onUpdate:modelValue":n[0]||(n[0]=e=>r.value=e),style:{width:"200px"},placeholder:"选择用户"},{default:a(()=>[(m(!0),b(P,null,S(T(g),e=>(m(),$(j,{key:e.id,label:`${e.id} - ${e.name}`,value:e.id},null,8,["label","value"]))),128))]),_:1},8,["modelValue"]),t(C,{type:"primary",onClick:y},{default:a(()=>[...n[3]||(n[3]=[o("手动刷新",-1)])]),_:1})]),t(c,{ref_key:"apiViewerRef",ref:_,title:"用户详情（接口加载）",column:2,api:"/user/detail","api-param":{id:r.value},active:"",items:k,onLoadSuccess:x},{"status-cell":a(({value:e})=>[t(D,{type:e===1?"success":"info",size:"small"},{default:a(()=>[o(p(e===1?"启用":"禁用"),1)]),_:2},1032,["type"])]),"progress-cell":a(({value:e})=>[t(N,{percentage:Number(e)||0,"stroke-width":14,style:{width:"180px"}},null,8,["percentage"])]),_:1},8,["api-param"])]),_:1})])}}}),Y=F(Q,[["__scopeId","data-v-7d7924c0"]]);export{Y as default};
