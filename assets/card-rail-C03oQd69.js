import{d as R,r as n,o as v,c as S,a as d,w as a,i as B,j as f,k as g,b as l,t,l as y,m as V,n as $,e as o,f as b,p as D,_ as M}from"./index-CMYUbtDc.js";const j={class:"example-page"},E={class:"demo-task__head"},I={class:"demo-task__no"},Q={class:"demo-task__title"},U={class:"demo-task__foot"},q={class:"demo-task__due"},A={class:"demo-toolbar"},F={class:"demo-toolbar__label"},G={class:"demo-card__title"},H={class:"demo-card__meta"},J={class:"demo-metric__label"},K={class:"demo-metric__value"},L={class:"demo-card__title"},O={class:"demo-card__meta"},W={class:"demo-card__title"},X={class:"demo-card__meta"},Y={class:"demo-nav"},Z={class:"demo-nav__page"},ee=`<wd-card-rail :items="tasks" item-key="id">
  <template #default="{ item, index }">
    <div class="demo-task__head">
      <span class="demo-task__no">{{ String(index + 1).padStart(2, '0') }}</span>
      <el-icon :size="15"><component :is="item.icon" /></el-icon>
      <span class="demo-task__title">{{ item.title }}</span>
    </div>
    <div class="demo-task__foot">
      <el-progress
        v-if="item.percent > 0 && item.percent < 100"
        :percentage="item.percent" :stroke-width="5" :show-text="false" />
      <span class="demo-task__due">截止 {{ item.due }}</span>
      <wd-tag size="small" :type="item.stateType">{{ item.state }}</wd-tag>
    </div>
  </template>
</wd-card-rail>`,te=`<wd-card-rail ref="railRef" v-model:page="page" :items="tasks" :per-page="2" item-key="id">
  <template #default="{ item }">
    <div class="demo-card__title">{{ item.title }}</div>
    <div class="demo-card__meta">{{ item.due }} · {{ item.state }}</div>
  </template>
</wd-card-rail>

<!-- 外部按钮：railRef.value.prev() / next() / goTo(0) -->`,ae=`<wd-card-rail :items="metrics" :per-page="3" item-key="label">
  <template #default="{ item }">
    <div class="demo-metric__label">{{ item.label }}</div>
    <div class="demo-metric__value">{{ item.value }}<i>{{ item.unit }}</i></div>
    <wd-tag size="small" :type="item.delta >= 0 ? 'success' : 'danger'">
      较昨日 {{ item.delta >= 0 ? '+' : '' }}{{ item.delta }}%
    </wd-tag>
  </template>
</wd-card-rail>`,se=`<wd-card-rail :items="tasks" :per-page="2" item-key="id" loop>
  <template #default="{ item }">
    <div class="demo-card__title">{{ item.title }}</div>
    <div class="demo-card__meta">{{ item.due }} · {{ item.state }}</div>
  </template>
</wd-card-rail>`,de=`<wd-card-rail :items="tasks" :per-page="3" item-key="id">
  <template #default="{ item }">
    <div class="demo-card__title">{{ item.title }}</div>
    <div class="demo-card__meta">{{ item.due }} · {{ item.state }}</div>
  </template>
  <template #nav="{ page, maxPage, prev, next, canPrev, canNext }">
    <div class="demo-nav">
      <el-button size="small" :disabled="!canPrev" @click="prev">上一页</el-button>
      <span class="demo-nav__page">{{ page + 1 }} / {{ maxPage + 1 }}</span>
      <el-button size="small" :disabled="!canNext" @click="next">下一页</el-button>
    </div>
  </template>
</wd-card-rail>`,le=R({__name:"card-rail",setup(ie){const p=b(),c=[{id:1,title:"Q4 预算评审会材料准备",due:"今天 11:30",percent:60,state:"进行中",stateType:"warning",icon:B},{id:2,title:"供应商合同续签审批",due:"今天 15:00",percent:20,state:"进行中",stateType:"warning",icon:f},{id:3,title:"11 月部门排期确认",due:"今天 18:00",percent:0,state:"待开始",stateType:"info",icon:g},{id:4,title:"客户拜访复盘纪要归档",due:"今天 10:00",percent:100,state:"已完成",stateType:"success",icon:f},{id:5,title:"渠道月度对账单核对",due:"今天 17:00",percent:45,state:"进行中",stateType:"warning",icon:f},{id:6,title:"本周运营数据周报",due:"今天 20:00",percent:0,state:"待开始",stateType:"info",icon:g},{id:7,title:"年度培训计划初稿",due:"明天 12:00",percent:0,state:"待开始",stateType:"info",icon:g}],u=b(0),w=D(()=>Math.max(0,Math.ceil(c.length/2)-1)),x=[{label:"今日成交额",value:"128.6",unit:"万元",delta:12.4},{label:"新增客户",value:"36",unit:"人",delta:5.2},{label:"待处理审批",value:"8",unit:"件",delta:-3.1},{label:"流程平均时长",value:"2.4",unit:"小时",delta:-8.6},{label:"客户满意度",value:"96.2",unit:"%",delta:1.5}];return(oe,s)=>{const z=n("el-icon"),T=n("el-progress"),k=n("wd-tag"),_=n("wd-card-rail"),m=n("demo-block"),r=n("el-button");return v(),S("div",j,[d(m,{title:"基础用法",desc:"一行 3 条、共 7 条数据：左右按钮位于预留槽位（不遮挡卡片），分页平移、首尾页自动禁用",code:ee},{default:a(()=>[d(_,{items:c,"item-key":"id"},{default:a(({item:e,index:i})=>[l("div",E,[l("span",I,t(String(i+1).padStart(2,"0")),1),d(z,{size:15},{default:a(()=>[(v(),y(V(e.icon)))]),_:2},1024),l("span",Q,t(e.title),1)]),l("div",U,[e.percent>0&&e.percent<100?(v(),y(T,{key:0,percentage:e.percent,"stroke-width":5,"show-text":!1,class:"demo-task__bar"},null,8,["percentage"])):$("",!0),l("span",q,"截止 "+t(e.due),1),d(k,{size:"small",type:e.stateType},{default:a(()=>[o(t(e.state),1)]),_:2},1032,["type"])])]),_:1})]),_:1}),d(m,{title:"受控页码",desc:"v-model:page 受控 + 外部按钮调用 ref 的 prev()/next()/goTo()；perPage=2",code:te},{default:a(()=>[l("div",A,[l("span",F,"当前页："+t(u.value)+" / "+t(w.value),1),d(r,{size:"small",onClick:s[0]||(s[0]=e=>{var i;return(i=p.value)==null?void 0:i.prev()})},{default:a(()=>[...s[4]||(s[4]=[o("上一页",-1)])]),_:1}),d(r,{size:"small",type:"primary",onClick:s[1]||(s[1]=e=>{var i;return(i=p.value)==null?void 0:i.next()})},{default:a(()=>[...s[5]||(s[5]=[o("下一页",-1)])]),_:1}),d(r,{size:"small",onClick:s[2]||(s[2]=e=>{var i;return(i=p.value)==null?void 0:i.goTo(0)})},{default:a(()=>[...s[6]||(s[6]=[o("回到首页",-1)])]),_:1})]),d(_,{ref_key:"railRef",ref:p,page:u.value,"onUpdate:page":s[3]||(s[3]=e=>u.value=e),items:c,"per-page":2,"item-key":"id"},{default:a(({item:e})=>[l("div",G,t(e.title),1),l("div",H,t(e.due)+" · "+t(e.state),1)]),_:1},8,["page"])]),_:1}),d(m,{title:"自定义单项内容",desc:"单项完全交给默认作用域插槽：这里渲染成指标卡；showNav=false 可隐藏翻页按钮",code:ae},{default:a(()=>[d(_,{items:x,"per-page":3,"item-key":"label"},{default:a(({item:e})=>[l("div",J,t(e.label),1),l("div",K,[o(t(e.value),1),l("i",null,t(e.unit),1)]),d(k,{size:"small",type:e.delta>=0?"success":"danger"},{default:a(()=>[o(" 较昨日 "+t(e.delta>=0?"+":"")+t(e.delta)+"% ",1)]),_:2},1032,["type"])]),_:1})]),_:1}),d(m,{title:"循环滑动",desc:"loop=true：首屏「上一页」跳到末页、末页「下一页」回到首屏；只有一页时双按钮仍禁用",code:se},{default:a(()=>[d(_,{items:c,"per-page":2,"item-key":"id",loop:""},{default:a(({item:e})=>[l("div",L,t(e.title),1),l("div",O,t(e.due)+" · "+t(e.state),1)]),_:1})]),_:1}),d(m,{title:"自定义翻页按钮",desc:"通过 #nav 插槽接管翻页入口：默认圆形按钮不再渲染、也不再预留左右槽位，可放到任意位置",code:de},{default:a(()=>[d(_,{items:c,"per-page":3,"item-key":"id"},{default:a(({item:e})=>[l("div",W,t(e.title),1),l("div",X,t(e.due)+" · "+t(e.state),1)]),nav:a(({page:e,maxPage:i,prev:h,next:C,canPrev:N,canNext:P})=>[l("div",Y,[d(r,{size:"small",disabled:!N,onClick:h},{default:a(()=>[...s[7]||(s[7]=[o("上一页",-1)])]),_:1},8,["disabled","onClick"]),l("span",Z,t(e+1)+" / "+t(i+1),1),d(r,{size:"small",disabled:!P,onClick:C},{default:a(()=>[...s[8]||(s[8]=[o("下一页",-1)])]),_:1},8,["disabled","onClick"])])]),_:1})]),_:1})])}}}),ce=M(le,[["__scopeId","data-v-31d5cd7c"]]);export{ce as default};
