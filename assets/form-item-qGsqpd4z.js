import{d as C,r as m,o as I,c as B,a as e,w as o,e as i,H as w,f as F,_ as N}from"./index-D77N2QDW.js";const R={class:"example-page"},E=`<el-form :model="form" label-width="90px">
  <wd-form-item label="姓名" prop="name">
    <el-input v-model="form.name" />
  </wd-form-item>
  <wd-form-item label="部门" prop="dept">
    <el-select v-model="form.dept"> ... </el-select>
  </wd-form-item>
  <wd-form-item label="状态" prop="status">
    <el-switch v-model="form.status" />
  </wd-form-item>
</el-form>`,H=`<wd-form-item label="登录账号" prop="account"
  tip="账号一旦创建不可修改，建议使用工号或邮箱">
  <el-input v-model="form.account" />
</wd-form-item>

<!-- tip-placement 控制气泡弹出方向 -->
<wd-form-item label="安全等级" prop="level"
  tip="密码至少 8 位，需包含大小写字母与数字" tip-placement="right">
  <el-radio-group v-model="form.level"> ... </el-radio-group>
</wd-form-item>`,T=`<el-form :model="form" :rules="rules" label-width="90px">
  <wd-form-item label="名称" prop="name" required>
    <el-input v-model="form.name" />
  </wd-form-item>
  <wd-form-item label="邮箱" prop="email" required>
    <el-input v-model="form.email" />
  </wd-form-item>
</el-form>`,W=C({__name:"form-item",setup(j){const d=w({name:"",dept:"",status:1}),r=w({account:"",level:"mid",remark:""}),s=F(),n=w({name:"",email:""}),V={name:[{required:!0,message:"请输入名称",trigger:"blur"}],email:[{required:!0,message:"请输入邮箱",trigger:"blur"},{type:"email",message:"邮箱格式不正确",trigger:"blur"}]};function x(){var p;(p=s.value)==null||p.validate()}function g(){var p;(p=s.value)==null||p.resetFields()}return(p,l)=>{const u=m("el-input"),a=m("wd-form-item"),f=m("el-option"),k=m("el-select"),y=m("el-switch"),_=m("el-form"),c=m("demo-block"),b=m("el-radio"),U=m("el-radio-group"),v=m("el-button"),q=m("el-form-item");return I(),B("div",R,[e(c,{title:"基础用法",desc:"WdFormItem 用法与 el-form-item 完全一致，包裹任意表单控件，通过 label 设置标签、prop 绑定字段（用于校验）",code:E},{default:o(()=>[e(_,{model:d,"label-width":"90px",style:{"max-width":"520px"}},{default:o(()=>[e(a,{label:"姓名",prop:"name"},{default:o(()=>[e(u,{modelValue:d.name,"onUpdate:modelValue":l[0]||(l[0]=t=>d.name=t),placeholder:"请输入姓名"},null,8,["modelValue"])]),_:1}),e(a,{label:"部门",prop:"dept"},{default:o(()=>[e(k,{modelValue:d.dept,"onUpdate:modelValue":l[1]||(l[1]=t=>d.dept=t),placeholder:"请选择部门",style:{width:"100%"}},{default:o(()=>[e(f,{label:"研发部",value:"rd"}),e(f,{label:"产品部",value:"pd"}),e(f,{label:"运营部",value:"op"})]),_:1},8,["modelValue"])]),_:1}),e(a,{label:"状态",prop:"status"},{default:o(()=>[e(y,{modelValue:d.status,"onUpdate:modelValue":l[2]||(l[2]=t=>d.status=t),"active-value":1,"inactive-value":0},null,8,["modelValue"])]),_:1})]),_:1},8,["model"])]),_:1}),e(c,{title:"tip 帮助提示",desc:"提供 tip 属性后，label 右侧自动出现问号图标，鼠标悬停显示解释说明；不传 tip 时与普通 el-form-item 完全一致。tip-placement 可控制气泡方向",code:H},{default:o(()=>[e(_,{model:r,"label-width":"110px",style:{"max-width":"520px"}},{default:o(()=>[e(a,{label:"登录账号",prop:"account",tip:"账号一旦创建不可修改，建议使用工号或邮箱"},{default:o(()=>[e(u,{modelValue:r.account,"onUpdate:modelValue":l[3]||(l[3]=t=>r.account=t),placeholder:"请输入登录账号"},null,8,["modelValue"])]),_:1}),e(a,{label:"安全等级",prop:"level",tip:"密码至少 8 位，需包含大小写字母与数字","tip-placement":"right"},{default:o(()=>[e(U,{modelValue:r.level,"onUpdate:modelValue":l[4]||(l[4]=t=>r.level=t)},{default:o(()=>[e(b,{value:"low"},{default:o(()=>[...l[8]||(l[8]=[i("低",-1)])]),_:1}),e(b,{value:"mid"},{default:o(()=>[...l[9]||(l[9]=[i("中",-1)])]),_:1}),e(b,{value:"high"},{default:o(()=>[...l[10]||(l[10]=[i("高",-1)])]),_:1})]),_:1},8,["modelValue"])]),_:1}),e(a,{label:"备注"},{default:o(()=>[e(u,{modelValue:r.remark,"onUpdate:modelValue":l[5]||(l[5]=t=>r.remark=t),type:"textarea",placeholder:"无 tip，不显示问号图标"},null,8,["modelValue"])]),_:1})]),_:1},8,["model"])]),_:1}),e(c,{title:"必填校验",desc:"prop 配合 el-form 的 rules 即可使用原生校验，required 显示红色星号，与 el-form-item 行为一致",code:T},{default:o(()=>[e(_,{ref_key:"formRef",ref:s,model:n,rules:V,"label-width":"90px",style:{"max-width":"520px"}},{default:o(()=>[e(a,{label:"名称",prop:"name",required:""},{default:o(()=>[e(u,{modelValue:n.name,"onUpdate:modelValue":l[6]||(l[6]=t=>n.name=t),placeholder:"必填项"},null,8,["modelValue"])]),_:1}),e(a,{label:"邮箱",prop:"email",required:""},{default:o(()=>[e(u,{modelValue:n.email,"onUpdate:modelValue":l[7]||(l[7]=t=>n.email=t),placeholder:"请输入邮箱"},null,8,["modelValue"])]),_:1}),e(q,null,{default:o(()=>[e(v,{type:"primary",onClick:x},{default:o(()=>[...l[11]||(l[11]=[i("提交校验",-1)])]),_:1}),e(v,{onClick:g},{default:o(()=>[...l[12]||(l[12]=[i("重置",-1)])]),_:1})]),_:1})]),_:1},8,["model"])]),_:1})])}}}),A=N(W,[["__scopeId","data-v-7af8d848"]]);export{A as default};
