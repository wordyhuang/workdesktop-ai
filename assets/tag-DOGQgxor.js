import{d as p,r as i,o as u,c as g,a as e,w as l,b as d,e as o,g as f,_ as r}from"./index-CP5Z9Bwg.js";const y={class:"example-page"},w={class:"tag-row"},m={class:"tag-row"},c={class:"tag-row"},k={class:"tag-row"},b={class:"tag-row"},F={class:"tag-row"},C={class:"tag-row"},v=`<wd-tag type="primary">主蓝 primary</wd-tag>
<wd-tag type="success">成功绿 success</wd-tag>
<wd-tag type="warning">警告黄 warning</wd-tag>
<wd-tag type="danger">危险红 danger</wd-tag>
<wd-tag type="info">信息灰 info</wd-tag>
<wd-tag type="purple">紫 purple</wd-tag>
<wd-tag type="cyan">青 cyan</wd-tag>
<wd-tag type="orange">橙 orange</wd-tag>
<wd-tag type="pink">品红 pink</wd-tag>
<wd-tag type="geekblue">靛蓝 geekblue</wd-tag>
<wd-tag type="magenta">洋红 magenta</wd-tag>
<wd-tag type="lime">黄绿 lime</wd-tag>`,B=`<wd-tag type="success" effect="light">浅色 light</wd-tag>
<wd-tag type="success" effect="plain">朴素 plain</wd-tag>
<wd-tag type="success" effect="dark">深色 dark</wd-tag>`,P=`<!-- 语义关键词命中：已完成→success / 部署失败→danger / 测试环境→cyan / 促销→magenta / 新鲜→lime -->
<wd-tag type="auto">已完成</wd-tag>
<wd-tag type="auto">部署失败</wd-tag>
<wd-tag type="auto">测试环境</wd-tag>
<wd-tag type="auto">促销</wd-tag>
<wd-tag type="auto">新鲜直达</wd-tag>

<!-- 未命中关键词：按内容稳定 hash 配色，同一文本永远同一颜色 -->
<wd-tag type="auto">环境A</wd-tag>
<wd-tag type="auto">环境B</wd-tag>`,x=`<!-- 只显示 icon（颜色跟随标签色） -->
<wd-tag icon="InfoFilled" type="primary" />

<!-- icon + #default：插槽内容转为悬停 tooltip -->
<wd-tag icon="InfoFilled" type="auto">这是 tips：服务运行正常</wd-tag>

<!-- icon 与其他属性搭配：icon 颜色跟随标签文字色，全部自动联动 -->
<wd-tag icon="SuccessFilled" type="success" effect="dark" />
<wd-tag icon="Plus" type="cyan" closable @close="onClose" />
<wd-tag icon="CircleCheckFilled" type="success" round size="large" />
<wd-tag icon="PriceTag" color="#7c3aed" />
<wd-tag icon="BellFilled" type="warning" effect="plain" closable>tip：库存告警检查中</wd-tag>`,z=`<wd-tag closable @close="onClose">可关闭标签</wd-tag>
<wd-tag type="geekblue" round size="large">圆角大号</wd-tag>
<wd-tag color="#7c3aed" effect="plain">自定义 color</wd-tag>`,I=p({__name:"tag",setup(E){function n(){f.info("标签已关闭")}return(S,t)=>{const a=i("wd-tag"),s=i("demo-block");return u(),g("div",y,[e(s,{title:"12 种预设颜色",desc:"primary / success / warning / danger / info（EP 语义色）+ purple / cyan / orange / pink / geekblue / magenta / lime（扩展色）",code:v,layout:"column"},{default:l(()=>[d("div",w,[e(a,{type:"primary"},{default:l(()=>[...t[0]||(t[0]=[o("主蓝 primary",-1)])]),_:1}),e(a,{type:"success"},{default:l(()=>[...t[1]||(t[1]=[o("成功绿 success",-1)])]),_:1}),e(a,{type:"warning"},{default:l(()=>[...t[2]||(t[2]=[o("警告黄 warning",-1)])]),_:1}),e(a,{type:"danger"},{default:l(()=>[...t[3]||(t[3]=[o("危险红 danger",-1)])]),_:1}),e(a,{type:"info"},{default:l(()=>[...t[4]||(t[4]=[o("信息灰 info",-1)])]),_:1}),e(a,{type:"purple"},{default:l(()=>[...t[5]||(t[5]=[o("紫 purple",-1)])]),_:1})]),d("div",m,[e(a,{type:"cyan"},{default:l(()=>[...t[6]||(t[6]=[o("青 cyan",-1)])]),_:1}),e(a,{type:"orange"},{default:l(()=>[...t[7]||(t[7]=[o("橙 orange",-1)])]),_:1}),e(a,{type:"pink"},{default:l(()=>[...t[8]||(t[8]=[o("品红 pink",-1)])]),_:1}),e(a,{type:"geekblue"},{default:l(()=>[...t[9]||(t[9]=[o("靛蓝 geekblue",-1)])]),_:1}),e(a,{type:"magenta"},{default:l(()=>[...t[10]||(t[10]=[o("洋红 magenta",-1)])]),_:1}),e(a,{type:"lime"},{default:l(()=>[...t[11]||(t[11]=[o("黄绿 lime",-1)])]),_:1})])]),_:1}),e(s,{title:"三种 effect 风格",desc:"light=浅色（默认）/ plain=朴素 / dark=深色；同色板在三种风格下自动派生",code:B,layout:"row"},{default:l(()=>[e(a,{type:"success",effect:"light"},{default:l(()=>[...t[12]||(t[12]=[o("浅色 light",-1)])]),_:1}),e(a,{type:"success",effect:"plain"},{default:l(()=>[...t[13]||(t[13]=[o("朴素 plain",-1)])]),_:1}),e(a,{type:"success",effect:"dark"},{default:l(()=>[...t[14]||(t[14]=[o("深色 dark",-1)])]),_:1}),e(a,{type:"cyan",effect:"light"},{default:l(()=>[...t[15]||(t[15]=[o("浅色 light",-1)])]),_:1}),e(a,{type:"cyan",effect:"plain"},{default:l(()=>[...t[16]||(t[16]=[o("朴素 plain",-1)])]),_:1}),e(a,{type:"cyan",effect:"dark"},{default:l(()=>[...t[17]||(t[17]=[o("深色 dark",-1)])]),_:1})]),_:1}),e(s,{title:"auto 自动配色",desc:'type="auto"：语义关键词命中对应颜色（如「已完成」→绿、「失败」→红、「测试」→青）；未命中时对内容做稳定 hash——同一文本永远同一颜色',code:P,layout:"column"},{default:l(()=>[d("div",c,[e(a,{type:"auto"},{default:l(()=>[...t[18]||(t[18]=[o("已完成",-1)])]),_:1}),e(a,{type:"auto"},{default:l(()=>[...t[19]||(t[19]=[o("部署失败",-1)])]),_:1}),e(a,{type:"auto"},{default:l(()=>[...t[20]||(t[20]=[o("待审核",-1)])]),_:1}),e(a,{type:"auto"},{default:l(()=>[...t[21]||(t[21]=[o("测试环境",-1)])]),_:1}),e(a,{type:"auto"},{default:l(()=>[...t[22]||(t[22]=[o("VIP 会员",-1)])]),_:1}),e(a,{type:"auto"},{default:l(()=>[...t[23]||(t[23]=[o("已归档",-1)])]),_:1}),e(a,{type:"auto"},{default:l(()=>[...t[24]||(t[24]=[o("促销",-1)])]),_:1}),e(a,{type:"auto"},{default:l(()=>[...t[25]||(t[25]=[o("新鲜直达",-1)])]),_:1})]),d("div",k,[t[31]||(t[31]=d("span",{class:"tag-label"},"稳定 hash（同文本刷新后颜色不变）：",-1)),e(a,{type:"auto"},{default:l(()=>[...t[26]||(t[26]=[o("环境A",-1)])]),_:1}),e(a,{type:"auto"},{default:l(()=>[...t[27]||(t[27]=[o("环境B",-1)])]),_:1}),e(a,{type:"auto"},{default:l(()=>[...t[28]||(t[28]=[o("环境C",-1)])]),_:1}),e(a,{type:"auto"},{default:l(()=>[...t[29]||(t[29]=[o("环境D",-1)])]),_:1}),e(a,{type:"auto"},{default:l(()=>[...t[30]||(t[30]=[o("环境E",-1)])]),_:1})])]),_:1}),e(s,{title:"icon 与 tips",desc:"提供 icon 后标签默认只显示该 icon；icon 颜色始终跟随标签文字色，因此与 type / effect / color / closable / round / size 等属性自由搭配时自动联动；同时提供 #default 插槽时，插槽内容转为悬停 tooltip 展示",code:x,layout:"column"},{default:l(()=>[d("div",b,[t[34]||(t[34]=d("span",{class:"tag-label"},"基础：",-1)),e(a,{icon:"InfoFilled",type:"primary"}),e(a,{icon:"WarningFilled",type:"auto"}),e(a,{icon:"fa-solid fa-user",type:"purple"}),e(a,{icon:"InfoFilled",type:"auto"},{default:l(()=>[...t[32]||(t[32]=[o("这是 tips：服务运行正常",-1)])]),_:1}),e(a,{icon:"WarningFilled",type:"auto"},{default:l(()=>[...t[33]||(t[33]=[o("这是 tips：存在异常告警",-1)])]),_:1})]),d("div",F,[t[36]||(t[36]=d("span",{class:"tag-label"},"搭配 effect：",-1)),e(a,{icon:"SuccessFilled",type:"success",effect:"light"}),e(a,{icon:"SuccessFilled",type:"success",effect:"plain"}),e(a,{icon:"SuccessFilled",type:"success",effect:"dark"}),e(a,{icon:"CirclePlusFilled",type:"geekblue",effect:"dark"},{default:l(()=>[...t[35]||(t[35]=[o("tip：dark 下图标为白色",-1)])]),_:1})]),d("div",C,[t[38]||(t[38]=d("span",{class:"tag-label"},"搭配透传能力：",-1)),e(a,{icon:"Plus",type:"cyan",closable:"",onClose:n}),e(a,{icon:"CircleCheckFilled",type:"success",round:"",size:"large"}),e(a,{icon:"PriceTag",color:"#7c3aed"}),e(a,{icon:"BellFilled",type:"warning",effect:"plain",closable:""},{default:l(()=>[...t[37]||(t[37]=[o("tip：库存告警检查中",-1)])]),_:1})])]),_:1}),e(s,{title:"el-tag 能力透传",desc:"继承 el-tag 全部能力：closable / round / size / 自定义 color 等",code:z,layout:"row"},{default:l(()=>[e(a,{closable:"",onClose:n},{default:l(()=>[...t[39]||(t[39]=[o("可关闭标签",-1)])]),_:1}),e(a,{type:"geekblue",round:"",size:"large"},{default:l(()=>[...t[40]||(t[40]=[o("圆角大号",-1)])]),_:1}),e(a,{color:"#7c3aed",effect:"plain"},{default:l(()=>[...t[41]||(t[41]=[o("自定义 color",-1)])]),_:1})]),_:1})])}}}),N=r(I,[["__scopeId","data-v-26f4a4e7"]]);export{N as default};
