import{d as V,r as a,o as c,c as w,a as e,w as t,b as n,e as x,t as D,F as k,x as U,_ as B}from"./index-D77N2QDW.js";const F={class:"example-page"},q=`<wd-drawer-button type="primary" label="打开对话框"
  mode="dialog" title="通知">
  <p>任意内容</p>
</wd-drawer-button>

<wd-drawer-button type="success" label="iframe 对话框"
  mode="dialog" title="内嵌页面" url="https://www.example.com" />`,C=`<wd-data-grid api="/user/list" :active="true" filter="demo-drawer"
  :with-pager="false" :with-index="true">
  <!-- toolbar 插槽：新增按钮与表格一体，提交成功后自动关闭抽屉并刷新本表 -->
  <template #toolbar>
    <wd-drawer-button type="primary" label="新增用户" title="新增用户"
      filter="demo-drawer" head-refresh-datagrid="demo-drawer">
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
    </wd-drawer-button>
  </template>
  <el-table-column prop="id" label="ID" width="70" />
  <el-table-column prop="name" label="姓名" min-width="120" />
  <el-table-column prop="dept" label="部门" width="110" />
  <el-table-column prop="role" label="角色" width="100">
    <template #default="{ row }">{{ roleText(row.role) }}</template>
  </el-table-column>
</wd-data-grid>`,I=V({__name:"drawer-button",setup(N){function _(p){return{1:"管理员",2:"编辑",3:"访客"}[p]||"未知"}const b=["技术部","产品部","设计部","市场部","运营部"],f={name:[{required:!0,message:"请输入姓名",trigger:"blur"}],dept:[{required:!0,message:"请选择部门",trigger:"change"}],email:[{required:!0,message:"请输入邮箱",trigger:"blur"}]};return(p,i)=>{const d=a("wd-drawer-button"),u=a("demo-block"),s=a("el-input"),m=a("el-form-item"),g=a("el-option"),h=a("el-select"),y=a("wd-data-form"),r=a("el-table-column"),v=a("wd-data-grid");return c(),w("div",F,[e(u,{title:"抽屉 / 对话框按钮",desc:"同一个 WdDrawerButton，通过 mode 切换弹出形式：mode=drawer 抽屉（默认），mode=dialog 对话框",code:q,layout:"row"},{default:t(()=>[e(d,{type:"primary",label:"打开对话框",mode:"dialog",title:"通知"},{default:t(()=>[...i[0]||(i[0]=[n("div",{class:"dialog-content"},[n("p",null,"这是一个通过 mode=dialog 打开的对话框。"),n("p",null,"内部可以放任意内容，包括 DataForm、表格等。")],-1)])]),_:1}),e(d,{type:"success",label:"iframe 对话框",mode:"dialog",title:"内嵌页面",url:"https://www.example.com"})]),_:1}),e(u,{title:"新增表单抽屉",desc:"mode=drawer（默认）打开抽屉，内部 DataForm 提交成功后自动关闭并刷新同组表格（headRefreshDatagrid）",code:C},{default:t(()=>[e(v,{api:"/user/list",active:!0,filter:"demo-drawer","with-pager":!1,"with-index":!0,style:{height:"260px"}},{toolbar:t(()=>[e(d,{type:"primary",label:"新增用户",title:"新增用户",filter:"demo-drawer","head-refresh-datagrid":"demo-drawer"},{default:t(()=>[e(y,{mode:"create","submit-api":"/user/save",rules:f},{default:t(({model:o})=>[e(m,{label:"姓名",prop:"name"},{default:t(()=>[e(s,{modelValue:o.name,"onUpdate:modelValue":l=>o.name=l},null,8,["modelValue","onUpdate:modelValue"])]),_:2},1024),e(m,{label:"部门",prop:"dept"},{default:t(()=>[e(h,{modelValue:o.dept,"onUpdate:modelValue":l=>o.dept=l,style:{width:"100%"}},{default:t(()=>[(c(),w(k,null,U(b,l=>e(g,{key:l,label:l,value:l},null,8,["label","value"])),64))]),_:1},8,["modelValue","onUpdate:modelValue"])]),_:2},1024),e(m,{label:"邮箱",prop:"email"},{default:t(()=>[e(s,{modelValue:o.email,"onUpdate:modelValue":l=>o.email=l},null,8,["modelValue","onUpdate:modelValue"])]),_:2},1024)]),_:1})]),_:1})]),default:t(()=>[e(r,{prop:"id",label:"ID",width:"70"}),e(r,{prop:"name",label:"姓名","min-width":"120"}),e(r,{prop:"dept",label:"部门",width:"110"}),e(r,{prop:"role",label:"角色",width:"100"},{default:t(({row:o})=>[x(D(_(o.role)),1)]),_:1})]),_:1})]),_:1})])}}}),E=B(I,[["__scopeId","data-v-b159e7ec"]]);export{E as default};
