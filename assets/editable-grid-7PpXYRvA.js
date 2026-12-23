import{d as h,r as c,o as S,c as z,a as r,w as a,e,b as t,f as m,g as s,_ as C}from"./index-CW24wGcd.js";const D={class:"example-page"},A=`<!-- 加 ref；本地静态数据建议关闭分页；方法调用按钮统一放 toolbar 插槽 -->
<wd-editable-grid ref="editRef" :columns="columns"
  :model-value="rows" :with-pager="false" @save="onSave">
  <template #toolbar>
    <el-button size="small" @click="editRef.addRow()">addRow() 新增一行</el-button>
    <el-button size="small" @click="editRef.getDirtyRows()">getDirtyRows() 脏行数</el-button>
    <el-button size="small" @click="editRef.validate()">validate() 校验</el-button>
    <el-button size="small" type="primary" @click="editRef.saveAll()">saveAll() 批量保存</el-button>
  </template>
</wd-editable-grid>

// 通过 ref 调用方法
const editRef = ref()
editRef.value.addRow()                  // 新增一行
editRef.value.getDirtyRows()            // -> 未保存的脏行数组
await editRef.value.validate()          // -> Promise<boolean>，校验脏行
await editRef.value.saveAll()           // 校验并批量保存`,q=`<!-- 接口模式：DataGrid 分页 + 可编辑同时生效 -->
<wd-editable-grid
  api="/task/list" save-api="/task/batch-save"
  :active="true" :columns="columns" row-key="id"
  :with-selection="true" :dynamic-column="true"
  column-storage-key="demo-task-grid"
  :tools="{ refresh: true, size: true, columnSetting: true }" />`,P=`<wd-editable-grid :columns="rulesColumns"
  :model-value="rows" :with-index="true"
  :with-pager="false" @save="onSave" />

// 列规则与 ElForm 完全一致（async-validator）
const rulesColumns = [
  { prop: 'name', label: '任务名称', editor: 'input',
    rules: [{ required: true, message: '任务名称不能为空', trigger: 'change' }] },
  { prop: 'owner', label: '负责人', editor: 'input',
    rules: [{ min: 2, message: '负责人至少 2 个字', trigger: 'change' }] },
  { prop: 'priority', label: '优先级', editor: 'select',
    options: [{ text: '高', value: '高' }, { text: '中', value: '中' }, { text: '低', value: '低' }],
    rules: [{ required: true, message: '请选择优先级', trigger: 'change' }] },
  { prop: 'progress', label: '进度(%)', editor: 'number',
    rules: [{ type: 'number', min: 0, max: 100, message: '进度需在 0-100 之间', trigger: 'change' }] }
]
// 改动过的单元格最右侧加 is-dirty 感叹号图标（默认），CSS 变量可自定义标识样式；
// 不满足 rules 的单元格显示 is-error，保存会中断提示

// 自定义已修改标识（示例：改为底色高亮 + 关闭图标）：
// .wd-editable-grid__cell.is-dirty {
//   --wd-cell-dirty-show-icon: false;
//   --wd-cell-dirty-decoration: none;
//   --wd-cell-dirty-bg: rgba(230, 162, 60, 0.12);
// }`,N=`<wd-editable-grid :columns="columns"
  :model-value="rows" edit-mode="row"
  :with-index="true" :with-pager="false" @save="onSave" />`,E=h({__name:"editable-grid",setup(G){const i=m();function w(){var o;(o=i.value)==null||o.addRow(),s.success("已调用 addRow()")}function v(){var l;const o=((l=i.value)==null?void 0:l.getDirtyRows())||[];s.info(`getDirtyRows() 当前 ${o.length} 行未保存`)}async function b(){var l;await((l=i.value)==null?void 0:l.validate())?s.success("validate() 校验通过"):s.warning("validate() 存在未通过的行")}function f(){var o;(o=i.value)==null||o.saveAll()}const p=[{prop:"name",label:"任务名称",editor:"input",required:!0},{prop:"owner",label:"负责人",editor:"input",required:!0},{prop:"priority",label:"优先级",editor:"select",options:[{text:"高",value:"高"},{text:"中",value:"中"},{text:"低",value:"低"}],required:!0},{prop:"progress",label:"进度(%)",editor:"number",min:0,max:100,required:!0}],y=[{prop:"name",label:"任务名称",editor:"input",rules:[{required:!0,message:"任务名称不能为空",trigger:"change"}]},{prop:"owner",label:"负责人",editor:"input",rules:[{min:2,message:"负责人至少 2 个字",trigger:"change"}]},{prop:"priority",label:"优先级",editor:"select",options:[{text:"高",value:"高"},{text:"中",value:"中"},{text:"低",value:"低"}],rules:[{required:!0,message:"请选择优先级",trigger:"change"}]},{prop:"progress",label:"进度(%)",editor:"number",min:0,max:100,rules:[{type:"number",min:0,max:100,message:"进度需在 0-100 之间",trigger:"change"}]}],_=m([{name:"组件库文档站",owner:"张三",priority:"高",progress:80},{name:"订单中台重构",owner:"李四",priority:"中",progress:60},{name:"数据看板二期",owner:"王五",priority:"低",progress:35}]),R=m([{name:"权限体系升级",owner:"钱七",priority:"高",progress:15},{name:"移动端适配",owner:"赵六",priority:"中",progress:45}]),k=m([{name:"组件库文档站",owner:"张三",priority:"高",progress:80},{name:"订单中台重构",owner:"李",priority:"中",progress:60},{name:"数据看板二期",owner:"王五",priority:"低",progress:120}]);function g({rows:o}){s.success(`已提交 ${o.length} 行修改`)}return(o,l)=>{const x=c("unpack-note"),n=c("el-button"),d=c("wd-editable-grid"),u=c("demo-block");return S(),z("div",D,[r(x,null,{default:a(()=>[...l[0]||(l[0]=[e(" 该组件自动对 API 返回数据中的 ",-1),t("code",null,"data",-1),e(" 进行解包：",-1),t("code",null,"data",-1),e(" 为分页对象 ",-1),t("code",null,"{ list, total, pageSize, currentPage }",-1),e("，逐项解析出： ",-1),t("ul",null,[t("li",null,[t("code",null,"list"),e("：表格行数据数组")]),t("li",null,[t("code",null,"total"),e("：数据总条数（用于分页）")]),t("li",null,[t("code",null,"pageSize"),e("：每页条数（回显分页器）")]),t("li",null,[t("code",null,"currentPage"),e("：当前页码（回显分页器）")])],-1),e(" 字段名可用全局配置 ",-1),t("code",null,"response.list",-1),e(" 的 ",-1),t("code",null,"listName",-1),e(" / ",-1),t("code",null,"totalName",-1),e(" / ",-1),t("code",null,"pageSizeName",-1),e(" / ",-1),t("code",null,"currentPageName",-1),e(" 自定义（默认 ",-1),t("code",null,"list",-1),e(" / ",-1),t("code",null,"total",-1),e(" / ",-1),t("code",null,"pageSize",-1),e(" / ",-1),t("code",null,"currentPage",-1),e("）。 ",-1)])]),_:1}),r(u,{title:"单元格编辑（cell 模式）+ 方法调用",desc:"点击单元格进入编辑，失焦提交；required 必填校验，未通过则无法批量保存。工具栏按钮演示通过 ref 调用 addRow() / getDirtyRows() / validate() / saveAll()。本地静态数据关闭分页：with-pager=false",code:A},{default:a(()=>[r(d,{ref_key:"editRef",ref:i,columns:p,"model-value":_.value,"with-index":!0,"with-pager":!1,"save-button-text":"保存修改",onSave:g},{toolbar:a(()=>[r(n,{size:"small",onClick:w},{default:a(()=>[...l[1]||(l[1]=[e("addRow() 新增一行",-1)])]),_:1}),r(n,{size:"small",onClick:v},{default:a(()=>[...l[2]||(l[2]=[e("getDirtyRows() 脏行数",-1)])]),_:1}),r(n,{size:"small",onClick:b},{default:a(()=>[...l[3]||(l[3]=[e("validate() 校验",-1)])]),_:1}),r(n,{size:"small",type:"primary",onClick:f},{default:a(()=>[...l[4]||(l[4]=[e("saveAll() 批量保存",-1)])]),_:1})]),_:1},8,["model-value"])]),_:1}),r(u,{title:"行编辑（row 模式）",desc:"行内编辑/保存/取消，取消可还原快照",code:N},{default:a(()=>[r(d,{columns:p,"model-value":R.value,"edit-mode":"row","with-index":!0,"with-pager":!1,"with-toolbar":!0,"save-button-text":"批量提交",onSave:g},null,8,["model-value"])]),_:1}),r(u,{title:"接口分页 + 可编辑（完整继承 DataGrid）",desc:"传 api 即启用接口分页/加载，可与 apiParam、分页、多选、动态列、高度模式、卡片切换、SearchPanel 联动等 DataGrid 能力同时使用；编辑后的脏行走 saveApi 批量保存",code:q},{default:a(()=>[r(d,{api:"/task/list","save-api":"/task/batch-save",active:!0,columns:p,"row-key":"id","with-selection":!0,"dynamic-column":!0,"column-storage-key":"demo-task-grid",tools:{refresh:!0,size:!0,columnSetting:!0}})]),_:1}),r(u,{title:"已修改样式 + ElForm 风格 rules 单元格校验",desc:"改动单元格后，最右侧自动出现「已修改」警告感叹号图标（is-dirty，默认显示图标，可通过 CSS 变量自定义形态、颜色、是否显示，见下方说明）；列配置与 ElForm 完全一致的 rules 时，不满足约束的单元格显示 is-error 红色约束样式，批量保存会中断并提示（title 悬浮可看错误文案）。改回原值样式自动消失",code:P},{default:a(()=>[r(d,{columns:y,"model-value":k.value,"with-index":!0,"with-pager":!1,"save-button-text":"保存修改",onSave:g},null,8,["model-value"])]),_:1})])}}}),B=C(E,[["__scopeId","data-v-54068c1c"]]);export{B as default};
