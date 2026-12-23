import{d as A,r as d,o as S,c as U,a as l,w as t,e as s,b as n,u as N,I as H,F as L,x as $,t as y,H as D,f as m,g as M,_ as j}from"./index-D77N2QDW.js";const q={class:"example-page"},G={class:"demo-gray-bg"},J={class:"demo-card-row"},K={class:"demo-card-row"},O={class:"demo-fs-host"},Q=`<wd-panel title="基本信息" description="用户基础资料">
  <el-descriptions :column="2" border>
    <el-descriptions-item label="姓名">张三</el-descriptions-item>
  </el-descriptions>
</wd-panel>`,W=`<wd-panel v-model:opened="opened" collapsible title="可折叠面板" description="点击标题区域切换">
  <p>主体内容</p>
</wd-panel>`,X=`<wd-panel title="常驻阴影" shadow="always">
  <template #extra>
    <el-button link type="primary" size="small">刷新</el-button>
  </template>
  <p>主体内容</p>
</wd-panel>`,Y=`<wd-panel title="基本信息" description="表单分组容器">
  <el-form label-width="80px">
    <el-form-item label="姓名">
      <el-input v-model="form.name" placeholder="请输入姓名" />
    </el-form-item>
    <el-form-item label="部门">
      <el-select v-model="form.dept" placeholder="请选择部门" style="width: 100%">
        <el-option label="技术部" value="tech" />
        <el-option label="产品部" value="product" />
      </el-select>
    </el-form-item>
    <el-form-item label="邮箱">
      <el-input v-model="form.email" placeholder="请输入邮箱" />
    </el-form-item>
  </el-form>
  <template #footer>
    <el-button size="small">取消</el-button>
    <el-button size="small" type="primary">保存</el-button>
  </template>
</wd-panel>`,Z=`<!-- 默认带边框 -->
<wd-panel title="带边框（默认）" description="border=true">
  <p>默认带 1px 描边，适合独立分区。</p>
</wd-panel>

<!-- 无边框：适合嵌在已有容器内，建议搭配 shadow="never" -->
<wd-panel :border="false" shadow="never" title="无边框" description="border=false">
  <p>去掉描边，适合嵌在卡片 / 弹层 / 灰色底区块内。</p>
</wd-panel>

<!-- 不传 title：不渲染标题栏 -->
<wd-panel>
  <p>不传 title（也不使用 title 插槽）时不渲染标题栏。</p>
</wd-panel>`,h=`<!-- 默认：描述直接显示 -->
<wd-panel title="显示展示（默认）" description="description 直接显示在标题旁">
  <p>主体内容</p>
</wd-panel>

<!-- 折叠展示：标题下虚线，悬停标题才显示 -->
<wd-panel title="折叠展示" description="鼠标悬停标题才显示这段描述" description-expandable>
  <p>主体内容</p>
</wd-panel>`,ee=`<!-- collapsible 开启且内容实际高度超过 80px 时，渲染完成后自动收起；可点击标题重新展开 -->
<wd-panel title="自动折叠面板" collapsible :collapse-height="80">
  <p v-for="i in 6" :key="i">第 {{ i }} 行内容</p>
</wd-panel>

<!-- 内容不足阈值：保持展开 -->
<wd-panel title="未超限面板" collapsible :collapse-height="80">
  <p>内容不足阈值时不会被折叠。</p>
</wd-panel>`,le=`<!-- 开启 fullscreenable：右上角内置专注（全屏）按钮；全屏后内容不重挂载，输入状态保留 -->
<wd-panel title="专注面板" description="表单状态在进入/退出全屏前后保留" fullscreenable>
  <el-form label-width="80px">
    <el-form-item label="关键字">
      <el-input v-model="focusInput" placeholder="输入文字后点击右上角进入全屏——内容会保留" />
    </el-form-item>
    <el-form-item label="备注">
      <el-input v-model="focusTextarea" type="textarea" :rows="2" placeholder="多行输入同样保留" />
    </el-form-item>
  </el-form>
</wd-panel>

<!-- v-model:fullscreen 受控 + ref 方法调用 -->
<wd-panel
  ref="focusPanelRef"
  v-model:fullscreen="focusFullscreen"
  title="受控专注面板"
  description="v-model:fullscreen 双向绑定 + ref 方法调用"
  fullscreenable
>
  <template #extra>
    <el-button size="small" @click="focusPanelRef?.toggleFullscreen()">代码切换全屏</el-button>
  </template>
  <p>当前全屏状态：<el-tag size="small">{{ focusFullscreen ? '全屏' : '常规' }}</el-tag></p>
  <el-table :data="focusRows" border size="small">
    <el-table-column prop="name" label="名称" width="120" />
    <el-table-column prop="value" label="说明" />
  </el-table>
</wd-panel>`,te=`<!-- 未提供 #fullscreen 插槽：全屏时原内容原地放大（默认行为） -->
<wd-panel title="普通面板" fullscreenable>
  <p>主体内容</p>
</wd-panel>

<!-- 提供 #fullscreen 插槽：全屏态内容区整体替换为插槽内容（default 与 footer 均不渲染），退出后恢复 -->
<wd-panel title="全屏视图面板" fullscreenable>
  <p>常规态主体内容</p>
  <template #footer>
    <el-button size="small">常规态按钮（全屏时一并隐藏）</el-button>
  </template>
  <template #fullscreen>
    <div class="fs-view">
      <h3>全屏专用视图</h3>
      <p>全屏时内容区被该插槽整体替换，布局与留白由插槽内容自行控制。</p>
    </div>
  </template>
</wd-panel>`,ne=`<!-- 提供 #fullscreen-trigger 插槽：内置专注按钮不渲染，改渲染自定义触发元素 -->
<!-- 作用域 { fullscreen, toggle }：fullscreen 为当前是否全屏，toggle 用于切换；点击行为自行绑定 -->
<wd-panel title="自定义触发器面板" fullscreenable>
  <p>主体内容</p>
  <template #fullscreen-trigger="{ fullscreen, toggle }">
    <el-button size="small" type="primary" plain @click="toggle">
      {{ fullscreen ? '退出专注模式' : '进入专注模式' }}
    </el-button>
  </template>
  <template #fullscreen>
    <div class="fs-view">全屏专用视图（#fullscreen 插槽可叠加使用）</div>
  </template>
</wd-panel>`,oe=`<!-- 默认 document：铺满文档视口并锁定页面滚动 -->
<wd-panel title="视口全屏（默认）" fullscreenable>
  <p>主体内容</p>
</wd-panel>

<!-- container：铺满指定的上级容器（未指定 fullscreen-container 时自动找最近可定位祖先） -->
<div class="fs-host">
  <wd-panel title="容器全屏" fullscreenable fullscreen-target="container">
    <p>全屏时铺满外层容器（absolute），容器外内容保持可见。</p>
  </wd-panel>
</div>

<!-- window：浏览器原生全屏（Fullscreen API，需用户手势触发，ESC 退出自动同步） -->
<wd-panel title="原生全屏" fullscreenable fullscreen-target="window">
  <p>主体内容</p>
</wd-panel>`,ie=`<!-- 默认 left：描述紧跟标题 -->
<wd-panel title="居左（默认）" description="紧跟标题显示">
  <p>主体内容</p>
</wd-panel>

<!-- right：描述吸收剩余空白，贴到面板头部右端 -->
<wd-panel title="居右" description="贴到面板头部右端" description-align="right">
  <p>主体内容</p>
</wd-panel>

<!-- card 模式：left=描述换行显示在标题下方 -->
<wd-panel mode="card" title="卡片 · 左侧对齐" description="描述换行显示在标题下方" description-align="left">
  <p>主体内容</p>
</wd-panel>

<!-- card 模式：right=描述与标题同行、垂直居中 -->
<wd-panel mode="card" title="卡片 · 右侧对齐" description="与标题同行、垂直居中" description-align="right">
  <p>主体内容</p>
</wd-panel>`,se=`<!-- EP 图标名：@element-plus/icons-vue 组件名字符串，组件查表解析 -->
<wd-panel title="EP 图标名" icon="Setting">
  <p>标题前显示图标，左侧品牌色标识条自动隐藏。</p>
</wd-panel>

<!-- 直接传组件；也支持图标字体 class（如 icon="fa-solid fa-user"，需自行引入对应字体 CSS） -->
<wd-panel title="直接传组件" :icon="User">
  <p>icon 三种形态：EP 图标名 / 图标字体 class / 组件对象。</p>
</wd-panel>`,ae=`<!-- card 模式：白底大圆角、头部整体带浅色背景、description 显示在标题下方 -->
<!-- 外层用 flex 容器（gap 控制间距）即可一行并行多个卡片 -->
<div style="display: flex; gap: 12px">
  <wd-panel mode="card" title="账号信息" description="用户基础资料">
    <template #extra>
      <el-button link type="primary" size="small">编辑资料</el-button>
    </template>
    <p>卡片主体内容。</p>
  </wd-panel>

  <wd-panel mode="card" title="通知设置" description="选择你希望接收的通知方式和内容">
    <p>卡片主体内容。</p>
  </wd-panel>
</div>`,de=`<!-- card 模式 + description-align="right"：描述不换行，与标题同行垂直居中，贴到卡片头部右端 -->
<!-- 配合 flex 容器（gap 控制间距）一行并行多卡，各自的描述右对齐 -->
<div style="display: flex; gap: 12px">
  <wd-panel mode="card" title="账号信息" description="用户基础资料" description-align="right">
    <p>卡片主体内容。</p>
  </wd-panel>

  <wd-panel mode="card" title="月度销售" description="数据截至今日" description-align="right">
    <p>卡片主体内容。</p>
  </wd-panel>
</div>`,pe=`<!-- 默认 long：竖条与头部同高 -->
<wd-panel title="长条（默认）" description="与头部同高">
  <p>主体内容</p>
</wd-panel>

<!-- short：竖条与标题行同高、顶部对齐标题行且与边框留有间距，描述换行显示在标题下方 -->
<wd-panel title="短条" description="与标题行同高" title-bar="short">
  <p>主体内容</p>
</wd-panel>`,re=A({__name:"panel",setup(ue){const r=D({name:"",dept:"",email:""}),x=m(!0),_=m(""),z=m(""),c=m(!1),V=m(),I=[{name:"数据状态",value:"全屏展开不重挂载，表格数据全程保留"},{name:"滚动位置",value:"退出全屏后回到原位，滚动位置不变"}],k=[{name:"替换范围",value:"全屏态内容区整体替换，default 与 footer 均不渲染"},{name:"退出恢复",value:"退出全屏后恢复默认内容渲染"}];function R(E){M.info(E?"面板已展开":"面板已收起")}return(E,e)=>{const w=d("el-descriptions-item"),T=d("el-descriptions"),o=d("wd-panel"),P=d("el-tag"),p=d("el-button"),a=d("demo-block"),b=d("el-input"),f=d("el-form-item"),C=d("el-option"),B=d("el-select"),F=d("el-form"),u=d("el-table-column"),v=d("el-table");return S(),U("div",q,[l(a,{title:"基础用法",desc:"带标题/描述的面板，作为表单分组与详情分区容器；标题左侧带品牌色标识条，悬停呈现浮起阴影",code:Q},{default:t(()=>[l(o,{title:"基本信息",description:"用户基础资料"},{default:t(()=>[l(T,{column:2,border:""},{default:t(()=>[l(w,{label:"姓名"},{default:t(()=>[...e[8]||(e[8]=[s("张三",-1)])]),_:1}),l(w,{label:"部门"},{default:t(()=>[...e[9]||(e[9]=[s("技术部",-1)])]),_:1}),l(w,{label:"邮箱"},{default:t(()=>[...e[10]||(e[10]=[s("zhangsan@example.com",-1)])]),_:1})]),_:1})]),_:1}),l(o,{title:"自定义插槽",description:"title 与 footer 插槽"},{title:t(()=>[e[12]||(e[12]=n("span",{style:{color:"#409eff"}},"自定义标题",-1)),l(P,{size:"small",style:{"margin-left":"8px"}},{default:t(()=>[...e[11]||(e[11]=[s("标签",-1)])]),_:1})]),footer:t(()=>[l(p,{size:"small",type:"primary"},{default:t(()=>[...e[13]||(e[13]=[s("操作按钮",-1)])]),_:1})]),default:t(()=>[e[14]||(e[14]=n("p",null,"面板主体内容。",-1))]),_:1})]),_:1}),l(a,{title:"作为容器",desc:"Panel 作为表单分组容器：把一组相关表单项收进一个分区，footer 统一放置表单操作按钮",code:Y},{default:t(()=>[l(o,{title:"基本信息",description:"表单分组容器"},{footer:t(()=>[l(p,{size:"small"},{default:t(()=>[...e[15]||(e[15]=[s("取消",-1)])]),_:1}),l(p,{size:"small",type:"primary"},{default:t(()=>[...e[16]||(e[16]=[s("保存",-1)])]),_:1})]),default:t(()=>[l(F,{"label-width":"80px"},{default:t(()=>[l(f,{label:"姓名"},{default:t(()=>[l(b,{modelValue:r.name,"onUpdate:modelValue":e[0]||(e[0]=i=>r.name=i),placeholder:"请输入姓名"},null,8,["modelValue"])]),_:1}),l(f,{label:"部门"},{default:t(()=>[l(B,{modelValue:r.dept,"onUpdate:modelValue":e[1]||(e[1]=i=>r.dept=i),placeholder:"请选择部门",style:{width:"100%"}},{default:t(()=>[l(C,{label:"技术部",value:"tech"}),l(C,{label:"产品部",value:"product"})]),_:1},8,["modelValue"])]),_:1}),l(f,{label:"邮箱"},{default:t(()=>[l(b,{modelValue:r.email,"onUpdate:modelValue":e[2]||(e[2]=i=>r.email=i),placeholder:"请输入邮箱"},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1}),l(a,{title:"可折叠",desc:"collapsible 开启折叠，点击标题或箭头收起/展开，支持 v-model:opened 受控与 change 事件",code:W},{default:t(()=>[l(o,{opened:x.value,"onUpdate:opened":e[3]||(e[3]=i=>x.value=i),collapsible:"",title:"可折叠面板",description:"点击标题区域切换",onChange:R},{footer:t(()=>[l(p,{size:"small",type:"primary"},{default:t(()=>[...e[17]||(e[17]=[s("保存",-1)])]),_:1})]),default:t(()=>[e[18]||(e[18]=n("p",null,"折叠时主体与底部一并隐藏，展开时带有平滑的高度过渡动画。",-1))]),_:1},8,["opened"])]),_:1}),l(a,{title:"右侧操作区与阴影",desc:"extra 插槽放置标题右侧操作；shadow 支持 always / hover（默认）/ never",code:X},{default:t(()=>[l(o,{title:"常驻阴影",shadow:"always"},{extra:t(()=>[l(p,{link:"",type:"primary",size:"small"},{default:t(()=>[...e[19]||(e[19]=[s("刷新",-1)])]),_:1}),l(p,{link:"",type:"primary",size:"small"},{default:t(()=>[...e[20]||(e[20]=[s("更多",-1)])]),_:1})]),default:t(()=>[e[21]||(e[21]=n("p",null,'shadow="always" 时常驻轻阴影，适合需要突出的核心分区。',-1))]),_:1}),l(o,{title:"无阴影",shadow:"never",style:{"margin-bottom":"0"}},{default:t(()=>[...e[22]||(e[22]=[n("p",null,'shadow="never" 时仅保留描边，适合密集排列的次级分区。',-1)])]),_:1})]),_:1}),l(a,{title:"边框与标题",desc:"border 控制是否显示外边框（默认 true）；标题栏根据是否传入 title（或 title 插槽）自动添加，不传则不渲染标题区",code:Z},{default:t(()=>[l(o,{title:"带边框（默认）",description:"border=true"},{default:t(()=>[...e[23]||(e[23]=[n("p",null,"默认带 1px 描边，适合独立分区。",-1)])]),_:1}),n("div",G,[l(o,{border:!1,shadow:"never",title:"无边框",description:"border=false",style:{"margin-bottom":"0"}},{default:t(()=>[...e[24]||(e[24]=[n("p",null,"去掉描边，适合嵌在已有容器（卡片 / 弹层 / 灰色底区块）内。",-1)])]),_:1})]),l(o,{style:{"margin-bottom":"0"}},{default:t(()=>[...e[25]||(e[25]=[n("p",null,"不传 title（也不使用 title 插槽）时不渲染标题栏，主体直接从面板边缘开始。",-1)])]),_:1})]),_:1}),l(a,{title:"描述折叠展示",desc:"descriptionExpandable 控制描述展示：默认显示展示（描述直接显示在标题旁）；设为 true 时标题下出现虚线，鼠标悬停标题才以淡入动效显示描述",code:h},{default:t(()=>[l(o,{title:"显示展示（默认）",description:"description 直接显示在标题旁"},{default:t(()=>[...e[26]||(e[26]=[n("p",null,"descriptionExpandable 未设（false）：描述常驻显示，保持默认表现。",-1)])]),_:1}),l(o,{title:"折叠展示",description:"鼠标悬停标题才显示这段描述","description-expandable":"",style:{"margin-bottom":"0"}},{default:t(()=>[...e[27]||(e[27]=[n("p",null,"descriptionExpandable=true：描述默认隐藏，标题下出现虚线下划线，鼠标移到标题上时才显示描述。",-1)])]),_:1})]),_:1}),l(a,{title:"描述对齐方式",desc:"descriptionAlign 控制 description 对齐：默认 left 紧跟标题；right 时贴到面板头部右端。card 模式下 left=描述换行显示在标题下方，right=描述与标题同行、垂直居中",code:ie},{default:t(()=>[l(o,{title:"居左（默认）",description:"紧跟标题显示"},{default:t(()=>[...e[28]||(e[28]=[n("p",null,"descriptionAlign 未设（left）：描述紧跟标题，保持默认表现。",-1)])]),_:1}),l(o,{title:"居右",description:"贴到面板头部右端","description-align":"right",style:{"margin-bottom":"0"}},{default:t(()=>[...e[29]||(e[29]=[n("p",null,'descriptionAlign="right"：描述吸收标题右侧剩余空白，贴到面板右端。',-1)])]),_:1}),l(o,{mode:"card",title:"卡片 · 左侧对齐",description:"card 模式下描述换行显示在标题下方","description-align":"left",style:{"margin-bottom":"0"}},{default:t(()=>[...e[30]||(e[30]=[n("p",null,"card + left：描述独占一行，显示在标题下方。",-1)])]),_:1}),l(o,{mode:"card",title:"卡片 · 右侧对齐",description:"card 模式下与标题同行、垂直居中","description-align":"right",style:{"margin-bottom":"0"}},{default:t(()=>[...e[31]||(e[31]=[n("p",null,"card + right：描述不换行，与标题同行贴右端并垂直居中。",-1)])]),_:1})]),_:1}),l(a,{title:"标题图标",desc:"icon 设置标题图标：支持 EP 图标名、图标字体 class、直接传组件三种形态；设置后标题前显示图标，左侧品牌色标识条自动隐藏",code:se},{default:t(()=>[l(o,{title:"EP 图标名",description:"icon='Setting'",icon:"Setting"},{default:t(()=>[...e[32]||(e[32]=[n("p",null,"icon 传 @element-plus/icons-vue 的图标名字符串（如 Setting），组件查表解析渲染。",-1)])]),_:1}),l(o,{title:"直接传组件",description:"icon 也可传组件或图标字体 class",icon:N(H),style:{"margin-bottom":"0"}},{default:t(()=>[...e[33]||(e[33]=[n("p",null,"icon 支持直接传图标组件；图标字体 class（如 'fa-solid fa-user'）同样支持。",-1)])]),_:1},8,["icon"])]),_:1}),l(a,{title:"标识条形态",desc:"titleBar 控制标题左侧品牌色竖条高度：long 与头部同高、贴边（默认）；short 与标题行同高、顶部对齐标题行且与边框留有间距，描述换行显示在标题下方",code:pe},{default:t(()=>[l(o,{title:"长条（默认）",description:"与头部同高"},{default:t(()=>[...e[34]||(e[34]=[n("p",null,"titleBar 未设（long）：竖条与头部同高，保持默认表现。",-1)])]),_:1}),l(o,{title:"短条",description:"与标题行同高","title-bar":"short",style:{"margin-bottom":"0"}},{default:t(()=>[...e[35]||(e[35]=[n("p",null,'titleBar="short"：竖条与标题行同高、顶部对齐标题行、与边框留有间距；描述换行显示在标题下方。',-1)])]),_:1})]),_:1}),l(a,{title:"卡片模式",desc:"mode='card' 切换为信息卡片：白底大圆角、头部整体带浅色背景、description 显示在标题下方；配合 flex 容器可一行并行多卡",code:ae},{default:t(()=>[n("div",J,[l(o,{mode:"card",title:"账号信息",description:"用户基础资料"},{extra:t(()=>[l(p,{link:"",type:"primary",size:"small"},{default:t(()=>[...e[36]||(e[36]=[s("编辑资料",-1)])]),_:1})]),default:t(()=>[e[37]||(e[37]=n("p",null,"姓名：张三",-1)),e[38]||(e[38]=n("p",null,"部门：技术部",-1))]),_:1}),l(o,{mode:"card",title:"通知设置",description:"选择你希望接收的通知方式和内容"},{default:t(()=>[...e[39]||(e[39]=[n("p",null,"任务变更通知：已开启",-1),n("p",null,"项目动态通知：已开启",-1)])]),_:1})])]),_:1}),l(a,{title:"卡片模式 · 描述右对齐",desc:"card 模式下 description-align='right'：描述不换行、与标题同行并垂直居中，贴到卡片头部右端；配合 flex 容器多卡并行时各自的描述右对齐",code:de},{default:t(()=>[n("div",K,[l(o,{mode:"card",title:"账号信息",description:"用户基础资料","description-align":"right"},{default:t(()=>[...e[40]||(e[40]=[n("p",null,"姓名：张三",-1),n("p",null,"部门：技术部",-1)])]),_:1}),l(o,{mode:"card",title:"月度销售",description:"数据截至今日","description-align":"right"},{default:t(()=>[...e[41]||(e[41]=[n("p",null,"累计 $128,400",-1),n("p",null,"环比 +12.6%",-1)])]),_:1})])]),_:1}),l(a,{title:"内容超限自动折叠",desc:"collapseHeight 指定内容高度阈值（px）：开启 collapsible 且内容实际高度超过该值时，渲染完成后自动收起，可点击标题重新展开；默认 0 表示不折叠、完全撑开",code:ee},{default:t(()=>[l(o,{title:"自动折叠面板",description:"内容超过 80px，渲染完成后自动收起",collapsible:"","collapse-height":80},{default:t(()=>[(S(),U(L,null,$(6,i=>n("p",{key:i},"第 "+y(i)+" 行内容，用于撑高面板验证超限自动折叠。",1)),64))]),_:1}),l(o,{title:"未超限面板（保持展开）",description:"内容未超过 80px，保持展开",collapsible:"","collapse-height":80,style:{"margin-bottom":"0"}},{default:t(()=>[...e[42]||(e[42]=[n("p",null,"内容不足阈值时不会被折叠。",-1)])]),_:1})]),_:1}),l(a,{title:"专注模式",desc:"开启 fullscreenable 后右上角内置专注（全屏）按钮：点击后面板从原位放大至全屏（FLIP 缩放 + 遮罩淡入，内容不重挂载），全屏态按钮变为关闭，点击后收缩回原位并恢复页面滚动；下例同时演示输入/表格状态保留、v-model:fullscreen 受控与 ref 方法调用",code:le},{default:t(()=>[l(o,{title:"专注面板",description:"表单状态在进入/退出全屏前后保留",fullscreenable:""},{default:t(()=>[l(F,{"label-width":"80px"},{default:t(()=>[l(f,{label:"关键字"},{default:t(()=>[l(b,{modelValue:_.value,"onUpdate:modelValue":e[4]||(e[4]=i=>_.value=i),placeholder:"输入文字后点击右上角进入全屏——内容会保留"},null,8,["modelValue"])]),_:1}),l(f,{label:"备注"},{default:t(()=>[l(b,{modelValue:z.value,"onUpdate:modelValue":e[5]||(e[5]=i=>z.value=i),type:"textarea",rows:2,placeholder:"多行输入同样保留"},null,8,["modelValue"])]),_:1})]),_:1})]),_:1}),l(o,{ref_key:"focusPanelRef",ref:V,fullscreen:c.value,"onUpdate:fullscreen":e[7]||(e[7]=i=>c.value=i),title:"受控专注面板",description:"v-model:fullscreen 双向绑定 + ref 方法调用",fullscreenable:"",style:{"margin-bottom":"0"}},{extra:t(()=>[l(p,{size:"small",onClick:e[6]||(e[6]=i=>{var g;return(g=V.value)==null?void 0:g.toggleFullscreen()})},{default:t(()=>[...e[43]||(e[43]=[s("代码切换全屏",-1)])]),_:1})]),default:t(()=>[n("p",null,[e[44]||(e[44]=s(" 当前全屏状态： ",-1)),l(P,{size:"small",type:c.value?"success":"info"},{default:t(()=>[s(y(c.value?"全屏":"常规"),1)]),_:1},8,["type"]),e[45]||(e[45]=s(" （全屏中编辑表格数据，退出后内容原样保留） ",-1))]),l(v,{data:I,border:"",size:"small",style:{"margin-top":"8px"}},{default:t(()=>[l(u,{prop:"name",label:"名称",width:"120"}),l(u,{prop:"value",label:"说明"})]),_:1})]),_:1},8,["fullscreen"])]),_:1}),l(a,{title:"全屏插槽",desc:"提供 #fullscreen 插槽后，全屏态内容区整体替换为插槽内容（default 与 footer 均不渲染），退出全屏后恢复默认渲染；未提供插槽的面板全屏时仍是原内容原地放大（对比示例）",code:te},{default:t(()=>[l(o,{title:"普通面板",description:"未提供 #fullscreen 插槽：全屏时原内容放大",fullscreenable:""},{default:t(()=>[l(v,{data:k,border:"",size:"small"},{default:t(()=>[l(u,{prop:"name",label:"名称",width:"140"}),l(u,{prop:"value",label:"说明"})]),_:1})]),_:1}),l(o,{title:"全屏视图面板",description:"提供 #fullscreen 插槽：全屏时显示专用视图，退出后恢复",fullscreenable:"",style:{"margin-bottom":"0"}},{footer:t(()=>[l(p,{size:"small"},{default:t(()=>[...e[46]||(e[46]=[s("常规态按钮（全屏时一并隐藏）",-1)])]),_:1})]),fullscreen:t(()=>[...e[47]||(e[47]=[n("div",{class:"demo-fullscreen-view"},[n("h3",null,"全屏专用视图"),n("p",null,"进入全屏后，内容区被 #fullscreen 插槽整体替换，footer 一并隐藏；布局与留白由插槽内容自行控制。"),n("div",{class:"demo-fullscreen-stats"},[n("div",{class:"demo-fullscreen-stat"},[n("span",{class:"num"},"128,400"),n("span",{class:"label"},"累计销售额")]),n("div",{class:"demo-fullscreen-stat"},[n("span",{class:"num"},"+12.6%"),n("span",{class:"label"},"环比增长")]),n("div",{class:"demo-fullscreen-stat"},[n("span",{class:"num"},"2,038"),n("span",{class:"label"},"订单数")]),n("div",{class:"demo-fullscreen-stat"},[n("span",{class:"num"},"98.2%"),n("span",{class:"label"},"完成率")])]),n("p",{class:"demo-fullscreen-tip"},"退出全屏（右上角关闭按钮）后恢复默认内容。")],-1)])]),default:t(()=>[e[48]||(e[48]=n("p",null,"常规态：这里是默认主体内容（进入全屏后不会显示）。",-1)),l(v,{data:k,border:"",size:"small",style:{"margin-top":"8px"}},{default:t(()=>[l(u,{prop:"name",label:"名称",width:"140"}),l(u,{prop:"value",label:"说明"})]),_:1})]),_:1})]),_:1}),l(a,{title:"自定义全屏触发器",desc:"提供 #fullscreen-trigger 插槽后，右上角内置专注按钮不再渲染，改渲染自定义触发元素（作用域 { fullscreen, toggle }：fullscreen 为当前是否全屏，toggle 用于切换）；点击行为由插槽内容自行绑定，可与 #fullscreen 插槽叠加使用",code:ne},{default:t(()=>[l(o,{title:"自定义触发器面板",fullscreenable:"",style:{"margin-bottom":"0"}},{extra:t(()=>[...e[49]||(e[49]=[n("span",{style:{color:"var(--el-text-color-secondary)","font-size":"12px","margin-right":"8px"}},"操作区：",-1)])]),"fullscreen-trigger":t(({fullscreen:i,toggle:g})=>[l(p,{size:"small",type:"primary",plain:"",onClick:g},{default:t(()=>[s(y(i?"退出专注模式":"进入专注模式"),1)]),_:2},1032,["onClick"])]),fullscreen:t(()=>[...e[50]||(e[50]=[n("div",{class:"demo-fullscreen-view"},[n("h3",null,"专注视图"),n("p",null,"由自定义触发元素进入全屏；#fullscreen 插槽仍然生效，退出后恢复默认内容。")],-1)])]),default:t(()=>[e[51]||(e[51]=n("p",null,"右上角没有内置按钮，触发入口是 extra 区的自定义文字按钮。",-1))]),_:1})]),_:1}),l(a,{title:"全屏目标位置",desc:"fullscreenTarget 指定全屏目标：document（默认）铺满文档视口并锁滚动；container 铺满 fullscreenContainer 指定的上级容器（未指定时自动找最近可定位祖先），遮罩同步迁移到容器内、容器外内容保持可见；window 调用浏览器原生全屏（需用户手势触发，ESC 退出自动同步）",code:oe},{default:t(()=>[l(o,{title:"视口全屏（默认）",description:"fullscreenTarget 未设（document）",fullscreenable:""},{default:t(()=>[...e[52]||(e[52]=[n("p",null,"铺满文档视口并锁定页面滚动，退出后恢复。",-1)])]),_:1}),n("div",O,[l(o,{title:"容器全屏",description:"fullscreenTarget=container：铺满外层虚线容器",fullscreenable:"","fullscreen-target":"container"},{default:t(()=>[...e[53]||(e[53]=[n("p",null,"全屏时铺满外层容器（absolute），容器外内容保持可见；未指定 fullscreen-container 时自动找最近可定位祖先。",-1)])]),_:1})]),l(o,{title:"原生全屏",description:"fullscreenTarget=window：浏览器原生全屏",fullscreenable:"","fullscreen-target":"window",style:{"margin-bottom":"0"}},{default:t(()=>[...e[54]||(e[54]=[n("p",null,"调用浏览器原生全屏（Fullscreen API，需用户手势触发），隐藏浏览器工具栏；按 ESC 或再点右上角退出。",-1)])]),_:1})]),_:1})])}}}),me=j(re,[["__scopeId","data-v-439c03d9"]]);export{me as default};
