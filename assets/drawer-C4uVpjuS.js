import{d as E,r as u,o as F,c as B,a as t,w as o,e as a,b as s,f as d,g as p,_ as R}from"./index-CW24wGcd.js";const T={class:"example-page"},q=`<!-- 有 title：标题区高度自适应、上下 padding 12px、垂直居中 -->
<wd-drawer v-model="visible" title="标题" size="42%">
  <p>内容</p>
</wd-drawer>

<!-- 无 title：保持原生标题区 -->
<wd-drawer v-model="visible" size="42%">
  <p>内容</p>
</wd-drawer>`,N=`<wd-drawer v-model="visible" title="基础抽屉" size="40%">
  <p>抽屉内容</p>
</wd-drawer>`,H=`<wd-drawer v-model="visible" mode="dialog" title="基础对话框" size="480px">
  <p>对话框内容</p>
</wd-drawer>`,L=`<!-- iframe 抽屉 -->
<wd-drawer
  v-model="visible"
  title="内嵌页面抽屉"
  url="https://www.example.com"
  :data="{ token: 'demo-token', user: 123 }"
  size="60%"
/>

<!-- iframe 对话框 -->
<wd-drawer
  v-model="visible"
  mode="dialog"
  title="内嵌页面对话框"
  url="https://www.example.com"
  size="700px"
/>`,W=`<wd-data-grid api="/user/list" :active="true" filter="iframe-demo"
  :with-pager="false" :with-index="true" style="height: 220px">
  <!-- toolbar 插槽：打开联动抽屉按钮与表格一体，iframe 提交成功后自动刷新本表 -->
  <template #toolbar>
    <el-button type="primary" @click="linkageVisible = true">打开联动抽屉</el-button>
  </template>
  <el-table-column prop="id" label="ID" width="70" />
  <el-table-column prop="name" label="姓名" min-width="120" />
  <el-table-column prop="role" label="角色" width="100" />
</wd-data-grid>

<wd-drawer
  ref="linkageDrawer"
  v-model="linkageVisible"
  title="编辑用户（iframe 表单）"
  :url="linkageChildSrc"
  origin="*"
  reload-on-open
  :data="{ id: 1001, name: '张三' }"
  filter="iframe-demo"
  head-refresh-datagrid
  @iframe-ready="onIframeReady"
  @iframe-dirty="onIframeDirty"
  @iframe-submit-success="onIframeSubmitSuccess"
>
  <template #footer="{ close }">
    <el-button @click="close">取消</el-button>
    <el-button type="primary" @click="submitFromFooter">保存（驱动子页提交）</el-button>
  </template>
</wd-drawer>

<script>
// url 模式自动建立 postMessage 桥接；iframe 子页面协议（wd-container:*）：
//   子页就绪     → { type: 'wd-container:ready' }（父级收到后自动下发 :data 数据）
//   父级下发     → 子页监听 'wd-container:init'，取 payload.data 回填表单
//   父级驱动提交 → 子页监听 'wd-container:submit' 后自行提交
//   子页上报脏   → { type: 'wd-container:dirty', payload: { dirty: true } }（父级自动注册未保存确认）
//   关闭前确认   → 父级发 'wd-container:dirty-confirm'，子页回 'wd-container:dirty-confirm-response'
//                  （带 requestId、payload.allowClose）
//   子页提交成功 → { type: 'wd-container:submit-success' }（父级自动关闭抽屉并刷新同组表格）
// 本例 linkageChildSrc 为演示用 data: URL 子页面，生产环境替换为独立表单页地址；
// reload-on-open 让每次打开都重新加载 iframe（默认 false 保留上次内容）

import { ref } from 'vue'

const linkageVisible = ref(false)
const linkageDrawer = ref()

function onIframeReady() { /* iframe 就绪，已自动下发数据 */ }
function onIframeDirty({ dirty }) { /* dirty=true 时已注册未保存守卫 */ }
function onIframeSubmitSuccess() { /* 抽屉已自动关闭，表格已自动刷新 */ }

function submitFromFooter() {
  // footer 按钮 → 驱动 iframe 内表单提交（子页监听 wd-container:submit 后自行提交）
  linkageDrawer.value?.sendToIframe('wd-container:submit')
}
<\/script>`,X=E({__name:"drawer",setup(j){const f=d(!1),w=d(!1),y=d(!1),b=d(!1),v=d(!1),g=d(!1),c=d(!1),V=d(!1),k=d(!1),I=`data:text/html;charset=utf-8,${encodeURIComponent(`<html><head><meta charset="UTF-8"></head><body style="font-family:sans-serif;padding:16px">
    <h3>iframe 表单</h3>
    <div id="form">
      <p>ID：<b id="fid">—</b></p>
      <p>姓名：<b id="fname">—</b></p>
    </div>
    <div id="log" style="font-size:12px;color:#909399"></div>
    <script>
      var isDirty = false;
      function log(t) { document.getElementById('log').textContent = t; }
      // 就绪：请求父级下发数据
      parent.postMessage({ type: 'wd-container:ready' }, '*');
      window.addEventListener('message', function (e) {
        var d = e.data || {};
        if (d.type === 'wd-container:init') {
          var data = (d.payload && d.payload.data) || {};
          document.getElementById('fid').textContent = data.id;
          document.getElementById('fname').textContent = data.name;
          log('收到父级数据并回填');
        }
        if (d.type === 'wd-container:submit') {
          doSubmit();
        }
        if (d.type === 'wd-container:dirty-confirm') {
          var allow = !isDirty || confirm('有未保存修改，确定关闭？');
          parent.postMessage({
            type: 'wd-container:dirty-confirm-response',
            requestId: d.requestId,
            payload: { allowClose: allow }
          }, '*');
        }
      });
      // 修改姓名 → 上报脏状态（父级自动注册未保存守卫）
      function onChange() {
        isDirty = true;
        parent.postMessage({ type: 'wd-container:dirty', payload: { dirty: true } }, '*');
        log('已上报脏状态，关闭前会确认');
      }
      // 提交成功 → 父级自动关闭抽屉并刷新表格
      function doSubmit() {
        isDirty = false;
        parent.postMessage({ type: 'wd-container:submit-success' }, '*');
      }
    <\/script>
    <button onclick="onChange()">修改（标记脏）</button>
    <button onclick="doSubmit()">子页内提交</button>
  </body></html>`)}`,x=d(null);function D(){p.info("iframe 就绪，已自动下发数据")}function z({dirty:r}){p.info(r?"iframe 有未保存修改（已注册守卫）":"iframe 已保存")}function S(){p.success("iframe 提交成功：抽屉已关闭，表格已刷新")}function U(r){console.log("[iframe-message]",r)}function $(){var r;(r=x.value)==null||r.sendToIframe("wd-container:submit"),p.info("已向 iframe 发送提交指令")}return(r,e)=>{const i=u("el-button"),n=u("wd-drawer"),m=u("demo-block"),C=u("el-table-column"),M=u("wd-data-grid");return F(),B("div",T,[t(m,{title:"基础用法",desc:"v-model 控制显隐，方向/尺寸可配；关闭后触发 confirm 事件",code:N,layout:"row"},{default:o(()=>[t(i,{type:"primary",onClick:e[0]||(e[0]=l=>f.value=!0)},{default:o(()=>[...e[18]||(e[18]=[a("打开抽屉",-1)])]),_:1}),t(i,{type:"success",onClick:e[1]||(e[1]=l=>w.value=!0)},{default:o(()=>[...e[19]||(e[19]=[a("顶部抽屉",-1)])]),_:1}),t(n,{modelValue:f.value,"onUpdate:modelValue":e[2]||(e[2]=l=>f.value=l),title:"基础抽屉",size:"40%"},{default:o(()=>[...e[20]||(e[20]=[s("p",{class:"content-line"},"抽屉内容区域，可放置表单或任意内容。",-1)])]),_:1},8,["modelValue"]),t(n,{modelValue:w.value,"onUpdate:modelValue":e[3]||(e[3]=l=>w.value=l),title:"顶部抽屉",direction:"ttb",size:"280px"},{default:o(()=>[...e[21]||(e[21]=[s("p",{class:"content-line"},"direction=ttb 顶部滑出。",-1)])]),_:1},8,["modelValue"])]),_:1}),t(m,{title:"对话框模式",desc:"同一个 WdDrawer 组件，通过 mode=dialog 切换为对话框（默认 mode=drawer 抽屉）",code:H,layout:"row"},{default:o(()=>[t(i,{type:"warning",onClick:e[4]||(e[4]=l=>v.value=!0)},{default:o(()=>[...e[22]||(e[22]=[a("打开对话框",-1)])]),_:1}),t(i,{type:"danger",onClick:e[5]||(e[5]=l=>g.value=!0)},{default:o(()=>[...e[23]||(e[23]=[a("带关闭确认",-1)])]),_:1}),t(n,{modelValue:v.value,"onUpdate:modelValue":e[6]||(e[6]=l=>v.value=l),mode:"dialog",title:"基础对话框",size:"480px"},{default:o(()=>[...e[24]||(e[24]=[s("p",{class:"content-line"},"这是对话框内容区域，支持任意插槽内容。",-1)])]),_:1},8,["modelValue"]),t(n,{modelValue:g.value,"onUpdate:modelValue":e[7]||(e[7]=l=>g.value=l),mode:"dialog",title:"关闭确认",size:"420px","confirm-message":"确认关闭？有未保存内容将丢失。"},{default:o(()=>[...e[25]||(e[25]=[s("p",{class:"content-line"},"点击 X / 遮罩 / ESC 会触发关闭前确认。",-1)])]),_:1},8,["modelValue"])]),_:1}),t(m,{title:"标题区",desc:"提供 title 后，抽屉上方显示标题，标题区高度自适应、上下 padding 12px、垂直居中；不传 title 时保持原生标题区",code:q,layout:"row"},{default:o(()=>[t(i,{type:"primary",onClick:e[8]||(e[8]=l=>y.value=!0)},{default:o(()=>[...e[26]||(e[26]=[a("带标题抽屉",-1)])]),_:1}),t(i,{onClick:e[9]||(e[9]=l=>b.value=!0)},{default:o(()=>[...e[27]||(e[27]=[a("无标题抽屉（原生）",-1)])]),_:1}),t(n,{modelValue:y.value,"onUpdate:modelValue":e[10]||(e[10]=l=>y.value=l),title:"这是一个高度自适应、垂直居中的标题",size:"42%"},{default:o(()=>[...e[28]||(e[28]=[s("p",{class:"content-line"},"标题文字与关闭按钮在标题区内垂直居中。",-1)])]),_:1},8,["modelValue"]),t(n,{modelValue:b.value,"onUpdate:modelValue":e[11]||(e[11]=l=>b.value=l),size:"42%"},{default:o(()=>[...e[29]||(e[29]=[s("p",{class:"content-line"},"未设置 title，标题区保持原生样式。",-1)])]),_:1},8,["modelValue"])]),_:1}),t(m,{title:"iframe 模式",desc:"设置 url 属性后，容器内部自动渲染填充满整个容器的 iframe，data 参数会拼为 query 参数传递给 iframe",code:L,layout:"row"},{default:o(()=>[t(i,{type:"primary",onClick:e[12]||(e[12]=l=>c.value=!0)},{default:o(()=>[...e[30]||(e[30]=[a("iframe 抽屉",-1)])]),_:1}),t(i,{type:"warning",onClick:e[13]||(e[13]=l=>V.value=!0)},{default:o(()=>[...e[31]||(e[31]=[a("iframe 对话框",-1)])]),_:1}),t(n,{modelValue:c.value,"onUpdate:modelValue":e[14]||(e[14]=l=>c.value=l),title:"内嵌页面抽屉",url:"https://www.example.com",data:{token:"demo-token",user:123},size:"60%"},null,8,["modelValue"]),t(n,{modelValue:V.value,"onUpdate:modelValue":e[15]||(e[15]=l=>V.value=l),mode:"dialog",title:"内嵌页面对话框",url:"https://www.example.com",size:"700px"},null,8,["modelValue"])]),_:1}),t(m,{title:"跨 iframe 联动（表单提交 → 关闭抽屉 + 刷新表格）",desc:"url 模式下自动建立 postMessage 桥接：iframe 内表单上报 wd-container:submit-success 后抽屉自动关闭并刷新同组表格；修改内容触发 wd-container:dirty 自动注册未保存确认；footer 按钮通过 sendToIframe 驱动子页提交；reload-on-open 让每次打开都重新加载 iframe（本例已开启，可观察到每次打开子页重新就绪并回填）",code:W},{default:o(()=>[t(M,{api:"/user/list",active:!0,filter:"iframe-demo","with-pager":!1,"with-index":!0,style:{height:"220px"}},{toolbar:o(()=>[t(i,{type:"primary",onClick:e[16]||(e[16]=l=>k.value=!0)},{default:o(()=>[...e[32]||(e[32]=[a("打开联动抽屉",-1)])]),_:1})]),default:o(()=>[t(C,{prop:"id",label:"ID",width:"70"}),t(C,{prop:"name",label:"姓名","min-width":"120"}),t(C,{prop:"role",label:"角色",width:"100"})]),_:1}),t(n,{ref_key:"linkageDrawer",ref:x,modelValue:k.value,"onUpdate:modelValue":e[17]||(e[17]=l=>k.value=l),title:"编辑用户（iframe 表单）",url:I,origin:"*","reload-on-open":"",data:{id:1001,name:"张三"},filter:"iframe-demo","head-refresh-datagrid":"",onIframeReady:D,onIframeDirty:z,onIframeSubmitSuccess:S,onIframeMessage:U},{footer:o(({close:l})=>[t(i,{onClick:l},{default:o(()=>[...e[33]||(e[33]=[a("取消",-1)])]),_:1},8,["onClick"]),t(i,{type:"primary",onClick:$},{default:o(()=>[...e[34]||(e[34]=[a("保存（驱动子页提交）",-1)])]),_:1})]),_:1},8,["modelValue"])]),_:1})])}}}),J=R(X,[["__scopeId","data-v-5757313c"]]);export{J as default};
