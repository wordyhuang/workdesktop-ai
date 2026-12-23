import{d as V,r as a,o as c,c as _,a as e,w as t,b as m,e as x,t as D,F as k,x as U,_ as B}from"./index-D77N2QDW.js";const F={class:"example-page"},q=`<wd-dialog-button type="primary" label="打开对话框"
  title="通知">
  <p>任意内容</p>
</wd-dialog-button>

<wd-dialog-button type="success" label="iframe 对话框"
  title="内嵌页面" url="https://www.example.com" />`,C=`<wd-data-grid api="/user/list" :active="true" filter="demo-dialog"
  :with-pager="false" :with-index="true">
  <!-- toolbar 插槽：新增按钮与表格一体，提交成功后自动关闭对话框并刷新本表 -->
  <template #toolbar>
    <wd-dialog-button type="primary" label="新增用户" title="新增用户"
      filter="demo-dialog" head-refresh-datagrid="demo-dialog">
      <wd-data-form mode="create" submit-api="/user/save" :rules="rules">
        <template #default="{ model }">
          <el-form-item label="姓名" prop="name">
            <el-input v-model="model.name" />
          </el-form-item>
          <el-form-item label="部门" prop="dept">
            <el-select v-model="model.dept" style="width: 100%">
              <el-option v-for="d in depts" :key="d" :label="d" :value="d" />
            </el-select>
          </el-form-item>
          <el-form-item label="邮箱" prop="email">
            <el-input v-model="model.email" />
          </el-form-item>
        </template>
      </wd-data-form>
    </wd-dialog-button>
  </template>
  <el-table-column prop="id" label="ID" width="70" />
  <el-table-column prop="name" label="姓名" min-width="120" />
  <el-table-column prop="dept" label="部门" width="110" />
  <el-table-column prop="role" label="角色" width="100">
    <template #default="{ row }">{{ roleText(row.role) }}</template>
  </el-table-column>
</wd-data-grid>`,I=V({__name:"dialog-button",setup(N){function b(n){return{1:"管理员",2:"编辑",3:"访客"}[n]||"未知"}const f=["技术部","产品部","设计部","市场部","运营部"],g={name:[{required:!0,message:"请输入姓名",trigger:"blur"}],dept:[{required:!0,message:"请选择部门",trigger:"change"}],email:[{required:!0,message:"请输入邮箱",trigger:"blur"}]};return(n,p)=>{const r=a("wd-dialog-button"),u=a("demo-block"),s=a("el-input"),i=a("el-form-item"),w=a("el-option"),h=a("el-select"),y=a("wd-data-form"),d=a("el-table-column"),v=a("wd-data-grid");return c(),_("div",F,[e(u,{title:"基础对话框",desc:"WdDialogButton 固定弹出对话框（居中），内部放任意内容：DataForm、表格等",code:q,layout:"row"},{default:t(()=>[e(r,{type:"primary",label:"打开对话框",title:"通知"},{default:t(()=>[...p[0]||(p[0]=[m("div",{class:"dialog-content"},[m("p",null,"这是一个对话框。"),m("p",null,"内部可以放任意内容，包括 DataForm、表格等。")],-1)])]),_:1}),e(r,{type:"success",label:"iframe 对话框",title:"内嵌页面",url:"https://www.example.com"})]),_:1}),e(u,{title:"新增表单对话框",desc:"弹层内放置 DataForm，提交成功后自动关闭并刷新同组表格（headRefreshDatagrid）",code:C},{default:t(()=>[e(v,{api:"/user/list",active:!0,filter:"demo-dialog","with-pager":!1,"with-index":!0,style:{height:"260px"}},{toolbar:t(()=>[e(r,{type:"primary",label:"新增用户",title:"新增用户",filter:"demo-dialog","head-refresh-datagrid":"demo-dialog"},{default:t(()=>[e(y,{mode:"create","submit-api":"/user/save",rules:g},{default:t(({model:o})=>[e(i,{label:"姓名",prop:"name"},{default:t(()=>[e(s,{modelValue:o.name,"onUpdate:modelValue":l=>o.name=l},null,8,["modelValue","onUpdate:modelValue"])]),_:2},1024),e(i,{label:"部门",prop:"dept"},{default:t(()=>[e(h,{modelValue:o.dept,"onUpdate:modelValue":l=>o.dept=l,style:{width:"100%"}},{default:t(()=>[(c(),_(k,null,U(f,l=>e(w,{key:l,label:l,value:l},null,8,["label","value"])),64))]),_:1},8,["modelValue","onUpdate:modelValue"])]),_:2},1024),e(i,{label:"邮箱",prop:"email"},{default:t(()=>[e(s,{modelValue:o.email,"onUpdate:modelValue":l=>o.email=l},null,8,["modelValue","onUpdate:modelValue"])]),_:2},1024)]),_:1})]),_:1})]),default:t(()=>[e(d,{prop:"id",label:"ID",width:"70"}),e(d,{prop:"name",label:"姓名","min-width":"120"}),e(d,{prop:"dept",label:"部门",width:"110"}),e(d,{prop:"role",label:"角色",width:"100"},{default:t(({row:o})=>[x(D(b(o.role)),1)]),_:1})]),_:1})]),_:1})])}}}),E=B(I,[["__scopeId","data-v-65773578"]]);export{E as default};
