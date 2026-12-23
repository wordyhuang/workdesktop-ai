import{d as A,r as g,o as _,c as J,a as e,w as t,b as y,e as s,t as l,m as K,f as a,g as c,_ as P}from"./index-CW24wGcd.js";const D={class:"example-page"},j={class:"row"},G={class:"row"},Q={class:"row"},W={class:"row",style:{"margin-top":"16px"}},X='<wd-iframe :src="src" height="260px" @load="onLoad" />',Y=`<wd-iframe
  ref="iframeRef"
  :src="childPage"
  height="200px"
  origin="*"
  @message="onMessage"
/>
<script>
const iframeRef = ref()
function sendToChild() {
  // 父 → 子：主动下发消息
  iframeRef.value.send({ type: 'greeting', text: '你好，子页面！' })
}
<\/script>`,Z=`<!-- 子页面按约定上报高度 -->
<wd-iframe :src="childPage" auto-height />
<script>
// 子页面内：
parent.postMessage({ type: 'wd-iframe-height', height: 260 }, '*')
<\/script>`,ee=`<!-- 方式一：refreshKey prop，值变化即重载 -->
<wd-iframe :refresh-key="reloadKey" :src="src" />
<!-- 方式二：ref.refresh() 方法 -->
<wd-iframe ref="iframeRef" :src="src" />
<script>
// 方式一：refreshKey 值变化即重载
const reloadKey = ref(0)
function onShow() {
  reloadKey.value += 1 // 每次显示时自增，强制刷新
}
// 方式二：需要时调用方法强制刷新
iframeRef.value.refresh()
<\/script>`,te=`<!-- 不传 loading：跟随全局 request.loading；:loading="false"：开发者关闭遮罩 -->
<wd-iframe :src="src" @complete="onComplete" />
<wd-iframe :src="src" :loading="false" />
<!-- timeout：3000ms 内未加载完成则自动关闭遮罩并触发 timeout -->
<wd-iframe :src="slowOrUnreachableSrc" :timeout="3000" @timeout="onTimeout" />
<script>
function onComplete() {
  // 子页面加载完成、loading 遮罩关闭时触发
}
function onTimeout({ timeout }) {
  // 超时后遮罩已自动关闭
}
<\/script>`,T=3e3,oe="//192.0.2.1/?t=slow",se=A({__name:"iframe",setup(ae){const w=a(null),u=a("—"),S=encodeURIComponent('<html><head><meta charset="UTF-8"></head><body style="font-family:sans-serif;padding:16px"><h3>内嵌子页面</h3><p>这是通过 iframe 嵌入的内容。</p></body></html>'),z=encodeURIComponent(`<html><head><meta charset="UTF-8"></head><body style="font-family:sans-serif;padding:16px"><h3>消息通信子页</h3>
   <div id="recv">等待父页面消息...</div>
   <script>
     // 子 → 父：上报
     window.addEventListener('message', function(e) {
       document.getElementById('recv').textContent = '收到父消息: ' + JSON.stringify(e.data);
     });
   <\/script>
   <button onclick="parent.postMessage({type:'custom', text:'来自子页面的问候'},'*')">向父页面发消息</button>
   </body></html>`),B=encodeURIComponent(`<html><head><meta charset="UTF-8"></head><body style="font-family:sans-serif;padding:16px"><h3>高度自适应子页</h3>
   <p>点击按钮上报不同高度，父容器自动伸缩</p>
   <button onclick="parent.postMessage({type:'wd-iframe-height',height:150},'*')">高度 150px</button>
   <button onclick="parent.postMessage({type:'wd-iframe-height',height:260},'*')">高度 260px</button>
   </body></html>`),v=`data:text/html;charset=utf-8,${S}`,I=`data:text/html;charset=utf-8,${z}`,U=`data:text/html;charset=utf-8,${B}`,h=a(!1),i=a(!0),x=a(0),p=a(!1),b=a(0);function H(){h.value=!0}function L(){i.value=!i.value,h.value=!1,x.value+=1}function $(o){p.value=!0,c.warning(`加载超时 ${o.timeout}ms，遮罩已自动关闭`)}function F(){p.value=!1,b.value+=1}const k=a(0),C=a(0);function N(){C.value+=1}function E(){k.value+=1,c.info("已通过 refreshKey 触发重新加载")}function O(){var o;(o=M.value)==null||o.refresh(),c.info("已通过 refresh() 触发重新加载")}const M=a(null);function V(){c.success("iframe 加载完成")}function R(o){if((o==null?void 0:o.type)==="wd-iframe-height"){u.value=`高度上报：${o.height}px`,c.info(u.value);return}u.value=JSON.stringify(o)}function q(){var o;(o=w.value)==null||o.send({type:"greeting",text:"你好，子页面！"}),c.info("已向子页面发送消息")}return(o,n)=>{const r=g("wd-iframe"),d=g("demo-block"),f=g("el-button"),m=g("el-tag");return _(),J("div",D,[e(d,{title:"固定高度",desc:"height 控制 iframe 高度（数字按 px 或任意 CSS 长度），加载完成触发 load 事件",code:X},{default:t(()=>[e(r,{src:v,height:"260px",onLoad:V})]),_:1}),e(d,{title:"双向消息通信",desc:"基于 postMessage：子页面 parent.postMessage 上报 → 父组件 @message 透传；父组件 ref.send() 主动下发 → 子页面 message 监听接收",code:Y},{default:t(()=>[y("div",j,[e(f,{size:"small",onClick:q},{default:t(()=>[...n[0]||(n[0]=[s("向子页面发送消息",-1)])]),_:1}),e(m,{size:"small",type:"info"},{default:t(()=>[s("最近收到："+l(u.value),1)]),_:1})]),e(r,{ref_key:"iframeRef",ref:w,src:I,height:"200px",origin:"*",onMessage:R},null,512)]),_:1}),e(d,{title:"高度自适应",desc:"autoHeight 开启后，子页面按约定上报 { type:'wd-iframe-height', height }，父组件自动调整 iframe 高度",code:Z},{default:t(()=>[e(r,{src:U,height:"120px","auto-height":"",onMessage:R})]),_:1}),e(d,{title:"重新加载",desc:"refreshKey 变化 或 ref.refresh() 强制重新加载 iframe 内容；适合「每次显示时刷新」场景",code:ee},{default:t(()=>[y("div",G,[e(f,{size:"small",onClick:E},{default:t(()=>[...n[1]||(n[1]=[s("refreshKey +1（prop 方式）",-1)])]),_:1}),e(f,{size:"small",onClick:O},{default:t(()=>[...n[2]||(n[2]=[s("refresh()（方法方式）",-1)])]),_:1}),e(m,{size:"small",type:"info"},{default:t(()=>[s("已加载 "+l(C.value)+" 次",1)]),_:1})]),e(r,{ref_key:"reloadIframeRef",ref:M,"refresh-key":k.value,src:v,height:"180px",onLoad:N},null,8,["refresh-key"])]),_:1}),e(d,{title:"加载状态 / complete / 超时",desc:'加载完成前 iframe 容器内自动出现 loading 遮罩（跟随全局 request.loading），完成触发 complete；timeout 超时自动关闭遮罩；:loading="false" 可由开发者关闭遮罩',code:te},{default:t(()=>[y("div",Q,[e(m,{size:"small",type:h.value?"success":"warning"},{default:t(()=>[s(l(h.value?"子页面加载完成（complete）":"加载中（容器内遮罩）"),1)]),_:1},8,["type"]),e(m,{size:"small",type:i.value?"info":"danger"},{default:t(()=>[s(l(i.value?"loading 跟随全局":"loading 已被开发者关闭"),1)]),_:1},8,["type"]),e(f,{size:"small",onClick:L},{default:t(()=>[s(l(i.value?"关闭 loading":"恢复 loading"),1)]),_:1})]),(_(),K(r,{key:x.value,src:v,height:"180px",loading:i.value?void 0:!1,onComplete:H},null,8,["loading"])),y("div",W,[e(m,{size:"small",type:p.value?"danger":"warning"},{default:t(()=>[s(l(p.value?`已超时 ${T}ms，遮罩自动关闭`:"加载中，3 秒内不完成将超时（src 不可达）"),1)]),_:1},8,["type"]),e(f,{size:"small",onClick:F},{default:t(()=>[...n[3]||(n[3]=[s("重新演示超时",-1)])]),_:1})]),(_(),K(r,{key:b.value,src:oe,timeout:T,height:"120px",onTimeout:$}))]),_:1})])}}}),ie=P(se,[["__scopeId","data-v-cb7bbf55"]]);export{ie as default};
