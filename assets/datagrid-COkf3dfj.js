import{d as Re,r as p,o as oe,c as Pe,b as r,a as e,w as l,e as o,D as Ue,t as i,u as P,G as De,g as b,l as Me,n as Be,F as $e,f as h,H as Ae,_ as Fe}from"./index-D77N2QDW.js";const Ne={class:"example-page"},Ie={class:"user-cell"},Ee={class:"user-meta"},Oe={class:"user-name"},Je={class:"user-sub"},Ye={class:"detail-content"},Le={class:"detail-section"},Ge={class:"detail-section"},qe={class:"detail-section"},We=["onClick"],He={class:"toolbar-demo-controls"},Ke={class:"toolbar-demo-item"},Qe={class:"toolbar-demo-item"},Xe={class:"toolbar-demo-item"},Ze={class:"toolbar-demo-item"},el={class:"prj-card"},ll={class:"prj-card__head"},tl={class:"prj-card__name"},al={class:"prj-card__meta"},ol={class:"prj-card__foot"},rl={class:"prj-card"},sl={class:"prj-card__head"},dl={class:"prj-card__name"},il={class:"prj-card__meta"},nl={class:"prj-card__foot"},pl={class:"prj-card"},ul={class:"prj-card__head"},ml={class:"prj-card__name"},cl={class:"prj-card__meta"},bl={class:"demo-ctl"},fl={class:"demo-ctl"},wl={class:"fix-box"},gl={style:{"margin-top":"20px"}},vl={style:{"margin-right":"12px",color:"var(--el-color-primary)"}},hl=`<!-- 同时演示：多选回显 + 跨页购物车 + 方法调用(ref)，示例控制区统一放入 toolbar 插槽 -->
<wd-data-grid ref="gridRef"
  border
  api="/user/list"
  :active="true"
  row-key="id"
  :with-selection="true"
  selection-key="name"
  v-model:model-value="checkedNames"
  :with-selection-cart="true"
  cart-row-key="id"
  :tools="{ refresh: true }"
  @cart-change="(v) => (cartCount = v.length)"
>
  <template #toolbar>
    <!-- 多选 + selectionKey 示例控制区 -->
    <span style="margin-right: 12px">当前选中：{{ checkedNames.join('、') || '（空）' }}</span>
    <el-button size="small" @click="setPreset">设置预选（回显勾选）</el-button>
    <el-button size="small" @click="checkedNames = []">清空选中</el-button>
    <!-- 跨页购物车示例控制区 -->
    <span style="margin-right: 12px">已选购物车 {{ cartCount }} 项</span>
    <el-button size="small" @click="showCartCount">getCartList() 取购物车</el-button>
    <el-button size="small" @click="clearCartDemo">clearCart() 清空购物车</el-button>
    <!-- 通用方法调用区 -->
    <el-button size="small" @click="callRefresh">refresh() 刷新</el-button>
    <el-button size="small" @click="callSearch">search({ status: 1 }) 只看启用</el-button>
    <el-button size="small" @click="callResetSearch">resetSearch() 重置查询</el-button>
    <el-button size="small" @click="callGetSelection">getSelection() 取当前页选中</el-button>
    <el-button size="small" @click="callClearSelection">clearSelection() 清空当前页选择</el-button>
  </template>
  <el-table-column prop="name" label="姓名" min-width="120" />
  <el-table-column prop="dept" label="部门" width="120" />
  <el-table-column prop="status" label="状态" width="90">
    <template #default="{ row }">
      <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
        {{ row.status === 1 ? '启用' : '禁用' }}
      </el-tag>
    </template>
  </el-table-column>
</wd-data-grid>

// 可用方法列表：
// gridRef.value.refresh()                       -> 刷新当前页
// gridRef.value.search({ status: 1 })           -> 带条件查询（回到第一页）
// gridRef.value.resetSearch()                   -> 清空条件并刷新
// gridRef.value.getSelection()                  -> 获取当前页选中行数组
// gridRef.value.clearSelection()                -> 清空当前页选中
// gridRef.value.getCartList()                   -> 获取购物车（跨页暂存）数组
// gridRef.value.clearCart()                     -> 清空购物车（计数归零）`,_l=`<wd-data-grid
  :data-source="rows"
  border
  row-key="code"
  :with-selection="true"
  batch-bar
  :height="420"
>
  <el-table-column type="selection" width="50" />
  <el-table-column prop="code" label="项目编号" width="150" />
  <el-table-column prop="name" label="项目名称" min-width="240" show-overflow-tooltip />
  <el-table-column prop="owner" label="负责人" width="90" />
  <el-table-column prop="status" label="状态" width="100" />

  <!-- 批量操作条插槽：勾选任意行后自动浮出，未勾选时自动隐藏 -->
  <template #batch-bar="{ selectedRows, clearSelection }">
    <span style="margin-right: 12px">已选 {{ selectedRows.length }} 项</span>
    <el-button size="small" type="primary" @click="onBatchPass(selectedRows)">批量通过</el-button>
    <el-button size="small" type="danger" @click="onBatchReject(selectedRows)">批量驳回</el-button>
    <el-button size="small" link @click="clearSelection">清除选择</el-button>
  </template>
</wd-data-grid>

// 插槽入参：
// selectedRows  : 当前选中行数组（勾选即更新）
// clearSelection: 函数，调用后清空当前页勾选并隐藏操作条`,yl=`<div>
  <wd-search-panel head-refresh-datagrid filter="main">
    <template #default="{ model }">
      <wd-form-item label="姓名" prop="name">
        <el-input v-model="model.name" placeholder="姓名 / 邮箱 / 手机号" clearable />
      </wd-form-item>
      <wd-form-item label="状态" prop="status">
        <el-select v-model="model.status" clearable placeholder="全部">
          <el-option label="启用" :value="1" />
          <el-option label="禁用" :value="0" />
        </el-select>
      </wd-form-item>
      <wd-form-item label="部门" prop="dept">
        <el-select v-model="model.dept" clearable placeholder="全部">
          <el-option label="技术部" value="技术部" />
          <el-option label="产品部" value="产品部" />
          <el-option label="设计部" value="设计部" />
          <el-option label="市场部" value="市场部" />
          <el-option label="运营部" value="运营部" />
        </el-select>
      </wd-form-item>
    </template>
    <!-- more 插槽：点击「展开」显示更多隐藏搜索项 -->
    <template #more="{ model }">
      <wd-form-item label="性别" prop="gender">
        <el-radio-group v-model="model.gender">
          <el-radio :value="1">男</el-radio>
          <el-radio :value="2">女</el-radio>
        </el-radio-group>
      </wd-form-item>
      <wd-form-item label="角色" prop="role">
        <el-select v-model="model.role" clearable placeholder="全部">
          <el-option label="管理员" :value="1" />
          <el-option label="编辑" :value="2" />
          <el-option label="访客" :value="3" />
        </el-select>
      </wd-form-item>
      <wd-form-item label="入职时间" prop="entryTime">
        <el-date-picker
          v-model="model.entryTime"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="YYYY-MM-DD"
        />
      </wd-form-item>
      <wd-form-item label="绩效等级" prop="performance">
        <el-select v-model="model.performance" clearable placeholder="全部">
          <el-option label="A-优秀" value="A" />
          <el-option label="B-良好" value="B" />
          <el-option label="C-合格" value="C" />
          <el-option label="D-待改进" value="D" />
        </el-select>
      </wd-form-item>
    </template>
  </wd-search-panel>
  <wd-data-grid 
    border 
    api="/user/list" 
    :active="true" 
    filter="main" 
    :tools="{ add: true, export: true, columnSetting: true }"
    style="margin-top: 12px;"
    @add="onAdd"
    @export="onExport"
  >
    <template #toolbar>
      <el-button @click="onBatchImport">批量导入</el-button>
    </template>
    <el-table-column prop="id" label="ID" width="70" />
    <!-- 头像 + 姓名/岗位 双行单元格 -->
    <el-table-column label="姓名" min-width="180">
      <template #default="{ row }">
        <div style="display:flex;align-items:center;gap:8px">
          <el-avatar :size="32" :class="row.gender === 1 ? 'avatar-male' : 'avatar-female'">
            {{ row.name.slice(0, 1) }}
          </el-avatar>
          <div style="display:flex;flex-direction:column;line-height:1.3">
            <span>{{ row.name }}</span>
            <span style="font-size:12px;color:#909399">{{ row.job }}</span>
          </div>
        </div>
      </template>
    </el-table-column>
    <el-table-column prop="email" label="邮箱" min-width="200" show-overflow-tooltip />
    <el-table-column prop="gender" label="性别" width="80">
      <template #default="{ row }">
        <el-tag :type="row.gender === 1 ? 'primary' : 'danger'" size="small">
          {{ row.gender === 1 ? '男' : '女' }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column prop="dept" label="部门" width="110" />
    <el-table-column prop="role" label="角色" width="100">
      <template #default="{ row }">{{ roleText(row.role) }}</template>
    </el-table-column>
    <el-table-column prop="progress" label="季度目标完成度" width="170">
      <template #default="{ row }">
        <el-progress :percentage="row.progress || 0" :stroke-width="10" :status="progressStatus(row.progress)" />
      </template>
    </el-table-column>
    <el-table-column prop="performance" label="绩效" width="100">
      <template #default="{ row }">
        <el-tag :type="performanceType(row.performance)" size="small">
          {{ performanceText(row.performance) }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column prop="entryTime" label="入职时间" width="130" />
    <el-table-column prop="status" label="状态" width="90">
      <template #default="{ row }">
        <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
          {{ row.status === 1 ? '启用' : '禁用' }}
        </el-tag>
      </template>
    </el-table-column>
    <!-- 固定在右侧的操作列：el-button-group + small 实底按钮 -->
    <el-table-column label="操作" width="230" fixed="right">
      <template #default="{ row }">
        <el-button-group>
          <!-- size 是按钮尺寸（el-button 原生）；抽屉尺寸走 drawer-size -->
          <wd-drawer-button
            label="详情"
            type="primary"
            size="small"
            drawer-size="60%"
            :title="\`\${row.name} - 详情\`"
            :data="row"
          >
            <template #default="{ data }">
              <el-descriptions :column="2" border>
                <el-descriptions-item label="工号">No.{{ String(data.id).padStart(4, '0') }}</el-descriptions-item>
                <el-descriptions-item label="姓名">{{ data.name }}</el-descriptions-item>
                <el-descriptions-item label="岗位">{{ data.job }}</el-descriptions-item>
                <el-descriptions-item label="部门">{{ data.dept }}</el-descriptions-item>
                <el-descriptions-item label="手机号">{{ data.phone }}</el-descriptions-item>
                <el-descriptions-item label="邮箱">{{ data.email }}</el-descriptions-item>
                <el-descriptions-item label="入职时间">{{ data.entryTime }}</el-descriptions-item>
                <el-descriptions-item label="状态">{{ data.status === 1 ? '启用' : '禁用' }}</el-descriptions-item>
              </el-descriptions>
            </template>
          </wd-drawer-button>
          <!-- 编辑：抽屉内打开编辑表单；@open 拷贝行数据，保存才回写（取消不影响原行） -->
          <wd-drawer-button
            label="编辑"
            type="warning"
            size="small"
            drawer-size="50%"
            :title="\`\${row.name} - 编辑\`"
            :data="row"
            @open="fillEditForm(row)"
          >
            <template #default>
              <el-form :model="editForm" label-width="80px">
                <el-form-item label="姓名">
                  <el-input v-model="editForm.name" placeholder="请输入姓名" />
                </el-form-item>
                <el-form-item label="性别">
                  <el-radio-group v-model="editForm.gender">
                    <el-radio :value="1">男</el-radio>
                    <el-radio :value="2">女</el-radio>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="部门">
                  <el-select v-model="editForm.dept" placeholder="请选择部门" style="width: 100%">
                    <el-option label="技术部" value="技术部" />
                    <el-option label="产品部" value="产品部" />
                    <el-option label="设计部" value="设计部" />
                    <el-option label="市场部" value="市场部" />
                    <el-option label="运营部" value="运营部" />
                  </el-select>
                </el-form-item>
                <el-form-item label="角色">
                  <el-select v-model="editForm.role" placeholder="请选择角色" style="width: 100%">
                    <el-option label="管理员" :value="1" />
                    <el-option label="编辑" :value="2" />
                    <el-option label="访客" :value="3" />
                  </el-select>
                </el-form-item>
                <el-form-item label="手机号">
                  <el-input v-model="editForm.phone" placeholder="请输入手机号" />
                </el-form-item>
                <el-form-item label="邮箱">
                  <el-input v-model="editForm.email" placeholder="请输入邮箱" />
                </el-form-item>
                <el-form-item label="状态">
                  <el-switch v-model="editForm.status" :active-value="1" :inactive-value="0"
                    active-text="启用" inactive-text="禁用" inline-prompt />
                </el-form-item>
              </el-form>
            </template>
            <template #footer="{ close }">
              <el-button @click="close">取消</el-button>
              <el-button type="primary" @click="onSaveEdit(row, close)">保存</el-button>
            </template>
          </wd-drawer-button>
          <wd-popconfirm-button
            type="danger"
            size="small"
            title="确定删除该条数据吗？"
            @confirm="onDelete(row)"
          >
            删除
          </wd-popconfirm-button>
        </el-button-group>
      </template>
    </el-table-column>
  </wd-data-grid>
</div>

// 编辑抽屉配套逻辑（script setup）：
// const editForm = reactive({ name: '', gender: 1, dept: '', role: 1, phone: '', email: '', status: 1 })
// function fillEditForm(row) {           // 抽屉打开时拷贝行数据
//   Object.assign(editForm, { name: row.name, gender: row.gender, dept: row.dept, role: row.role, phone: row.phone, email: row.email, status: row.status })
// }
// function onSaveEdit(row, close) {      // 保存：回写原行并关闭抽屉
//   Object.assign(row, { ...editForm })
//   close()
// }`,kl=`<!-- 切换控件：按钮形态 / 尺寸 / 内置工具组位置 / 自定义栏位置 -->
<div class="toolbar-demo-controls">
  <div class="toolbar-demo-item">
    <span class="toolbar-demo-label">工具按钮形态：</span>
    <el-radio-group v-model="toolMode" size="small">
      <el-radio-button value="round">圆角</el-radio-button>
      <el-radio-button value="square">方角</el-radio-button>
      <el-radio-button value="group">按钮组</el-radio-button>
    </el-radio-group>
  </div>
  <div class="toolbar-demo-item">
    <span class="toolbar-demo-label">按钮尺寸：</span>
    <el-radio-group v-model="toolSize" size="small">
      <el-radio-button value="large">大</el-radio-button>
      <el-radio-button value="default">默认</el-radio-button>
      <el-radio-button value="small">小</el-radio-button>
    </el-radio-group>
  </div>
  <div class="toolbar-demo-item">
    <span class="toolbar-demo-label">内置工具组位置：</span>
    <el-radio-group v-model="toolsPos" size="small">
      <el-radio-button value="left">左</el-radio-button>
      <el-radio-button value="right">右</el-radio-button>
      <el-radio-button value="bottom">底部</el-radio-button>
    </el-radio-group>
  </div>
  <div class="toolbar-demo-item">
    <span class="toolbar-demo-label">自定义栏位置：</span>
    <el-radio-group v-model="toolbarPos" size="small">
      <el-radio-button value="left">左</el-radio-button>
      <el-radio-button value="right">右</el-radio-button>
      <el-radio-button value="bottom">底部</el-radio-button>
    </el-radio-group>
  </div>
</div>
<wd-data-grid
  border
  api="/user/list"
  :active="true"
  row-key="id"
  :tools="{ add: true, export: true, columnSetting: true, mode: toolMode, buttonSize: toolSize }"
  :tools-position="toolsPos"
  :toolbar-position="toolbarPos"
  style="margin-top: 12px;"
  @add="onAdd"
  @export="onExport"
>
  <!-- toolbar 插槽：自定义按钮，归入自定义工具栏组 -->
  <template #toolbar>
    <el-button @click="onBatchImport">批量导入</el-button>
  </template>
  <el-table-column prop="id" label="ID" width="80" />
  <el-table-column prop="name" label="姓名" min-width="140" />
  <el-table-column prop="dept" label="部门" width="120" />
  <el-table-column prop="status" label="状态" width="90">
    <template #default="{ row }">
      <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
        {{ row.status === 1 ? '启用' : '禁用' }}
      </el-tag>
    </template>
  </el-table-column>
</wd-data-grid>

// script 中的切换状态：
// const toolMode = ref<'round' | 'square' | 'group'>('round')
// const toolSize = ref<'large' | 'default' | 'small'>('default')
// const toolsPos = ref<'left' | 'right' | 'bottom'>('right')      // 默认 right
// const toolbarPos = ref<'left' | 'right' | 'bottom'>('left')    // 默认 left
// 任一组置于 bottom 时，与分页器合并在同一行展示`,zl=`<!-- 静态项目台账：编号/名称/团队/优先级/进度/截止日期/状态 -->
<wd-data-grid :data-source="rows"
  :dynamic-column="true" column-storage-key="demo" :with-index="true" border>
  <el-table-column prop="code" label="项目编号" width="110" />
  <el-table-column prop="name" label="项目名称" min-width="200" show-overflow-tooltip />
  <el-table-column prop="owner" label="负责人" width="90" />
  <el-table-column label="团队" width="80">
    <template #default="{ row }">{{ row.members }} 人</template>
  </el-table-column>
  <el-table-column label="优先级" width="90">
    <template #default="{ row }">
      <el-tag :type="priorityType(row.priority)" size="small" effect="dark">{{ row.priority }}</el-tag>
    </template>
  </el-table-column>
  <el-table-column label="进度" width="170">
    <template #default="{ row }">
      <el-progress :percentage="row.progress" :stroke-width="10" :status="row.done ? 'success' : ''" />
    </template>
  </el-table-column>
  <el-table-column prop="deadline" label="截止日期" width="120" />
  <el-table-column label="状态" width="100">
    <template #default="{ row }">
      <el-tag :type="projectStatusType(row.status)" size="small">
        {{ projectStatusText(row.status) }}
      </el-tag>
    </template>
  </el-table-column>
</wd-data-grid>`,xl=`<!-- 开启 mode-switch + card-item 插槽：工具栏出现「表格/列表切换」按钮 -->
<wd-data-grid :data-source="rows" :mode-switch="true" row-key="code"
  @mode-change="onModeChange">
  <el-table-column prop="code" label="项目编号" width="110" />
  <el-table-column prop="name" label="项目名称" min-width="200" show-overflow-tooltip />
  <el-table-column prop="owner" label="负责人" width="90" />
  <el-table-column label="优先级" width="90">
    <template #default="{ row }">
      <el-tag :type="priorityType(row.priority)" size="small" effect="dark">{{ row.priority }}</el-tag>
    </template>
  </el-table-column>
  <el-table-column label="进度" width="170">
    <template #default="{ row }">
      <el-progress :percentage="row.progress" :stroke-width="10" :status="row.done ? 'success' : ''" />
    </template>
  </el-table-column>
  <el-table-column label="状态" width="100">
    <template #default="{ row }">
      <el-tag :type="projectStatusType(row.status)" size="small">
        {{ projectStatusText(row.status) }}
      </el-tag>
    </template>
  </el-table-column>

  <!-- 列表清单（卡片）模式：单卡片内容完全自定义，入参 { row, index } -->
  <template #card-item="{ row }">
    <div class="prj-card">
      <div class="prj-card__head">
        <span class="prj-card__name">{{ row.name }}</span>
        <el-tag :type="projectStatusType(row.status)" size="small">
          {{ projectStatusText(row.status) }}
        </el-tag>
      </div>
      <div class="prj-card__meta">
        <span>{{ row.code }}</span>
        <span>负责人 {{ row.owner }}</span>
        <span>截止 {{ row.deadline }}</span>
      </div>
      <div class="prj-card__foot">
        <el-progress :percentage="row.progress" :stroke-width="8"
          :status="row.done ? 'success' : ''" style="flex:1" />
        <el-tag :type="priorityType(row.priority)" size="small" effect="dark">{{ row.priority }}</el-tag>
      </div>
    </div>
  </template>
</wd-data-grid>

<script setup>
// mode-change 回传当前视图：'table' | 'card'，可做视图偏好持久化
function onModeChange(mode) {}
<\/script>`,Sl=`<!-- mode-switch-type="tab"：切换控件以分段按钮（tab）呈现，点击直切对应视图 -->
<!-- table-text / card-text 自定义两段文字（默认「表格」「列表」） -->
<wd-data-grid :data-source="rows" :mode-switch="true" mode-switch-type="tab"
  table-text="数据表" card-text="清单" row-key="code"
  @mode-change="onModeChange">
  <el-table-column prop="code" label="项目编号" width="110" />
  <el-table-column prop="name" label="项目名称" min-width="200" show-overflow-tooltip />
  <el-table-column prop="owner" label="负责人" width="90" />

  <!-- 列表清单（卡片）模式：单卡片内容完全自定义，入参 { row, index } -->
  <template #card-item="{ row }">
    <div class="prj-card">
      <div class="prj-card__head">
        <span class="prj-card__name">{{ row.name }}</span>
        <el-tag size="small">{{ row.status }}</el-tag>
      </div>
      <div class="prj-card__meta">
        <span>{{ row.code }}</span>
        <span>负责人 {{ row.owner }}</span>
        <span>截止 {{ row.deadline }}</span>
      </div>
      <div class="prj-card__foot">
        <el-progress :percentage="row.progress" :stroke-width="8" style="flex:1" />
        <el-tag size="small" effect="dark">{{ row.priority }}</el-tag>
      </div>
    </div>
  </template>
</wd-data-grid>

<script setup>
// mode-change 回传当前视图：'table' | 'card'（tab 形态点击哪段就切哪个视图）
function onModeChange(mode) {}
<\/script>`,Cl=`<!-- default-mode="card"：初始即展示卡片视图（仅在提供 card-item 插槽时生效） -->
<!-- v-model:model：双向绑定当前视图，内部切换时回写、外部赋值时视图跟随 -->
<wd-data-grid v-model:model="viewMode" :data-source="rows" :mode-switch="true" default-mode="card" row-key="code"
  @mode-change="onModeChange">
  <el-table-column prop="code" label="项目编号" width="110" />
  <el-table-column prop="name" label="项目名称" min-width="200" show-overflow-tooltip />
  <el-table-column prop="owner" label="负责人" width="90" />

  <template #card-item="{ row }">
    <div class="prj-card">
      <div class="prj-card__head">
        <span class="prj-card__name">{{ row.name }}</span>
        <el-tag size="small">{{ row.status }}</el-tag>
      </div>
      <div class="prj-card__meta">
        <span>{{ row.code }}</span>
        <span>负责人 {{ row.owner }}</span>
        <span>截止 {{ row.deadline }}</span>
      </div>
    </div>
  </template>
</wd-data-grid>

<script setup>
import { ref } from 'vue'

// 初始为 card 视图（default-mode + v-model:model）；切换后 viewMode 自动回写为 'table' | 'card'
const viewMode = ref('card')

function onModeChange(mode) {}
<\/script>`,Vl=`<template>
  <div class="fix-box"><!-- 定高/可滚动父容器：表格高度以此容器内容区为界 -->
    <wd-data-grid :data-source="rows" height="fix" row-key="id">
      <el-table-column prop="id" label="#" width="60" />
      <el-table-column prop="name" label="迭代任务" min-width="240" show-overflow-tooltip />
      <el-table-column prop="owner" label="负责人" width="90" />
      <el-table-column prop="dept" label="所属组" width="100" />
      <el-table-column label="优先级" width="90">
        <template #default="{ row }">
          <el-tag :type="priorityType(row.priority)" size="small" effect="plain">{{ row.priority }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="taskStatusType(row.status)" size="small">{{ taskStatusText(row.status) }}</el-tag>
        </template>
      </el-table-column>
    </wd-data-grid>
  </div>
  <div style="margin-top: 20px;">
    <wd-data-grid :data-source="rows" :height="420" row-key="id">
      <el-table-column prop="id" label="#" width="60" />
      <el-table-column prop="name" label="迭代任务" min-width="240" show-overflow-tooltip />
      <el-table-column prop="owner" label="负责人" width="90" />
      <el-table-column prop="dept" label="所属组" width="100" />
      <el-table-column label="优先级" width="90">
        <template #default="{ row }">
          <el-tag :type="priorityType(row.priority)" size="small" effect="plain">{{ row.priority }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="taskStatusType(row.status)" size="small">{{ taskStatusText(row.status) }}</el-tag>
        </template>
      </el-table-column>
    </wd-data-grid>
  </div>
</template>

<style scoped>
.fix-box { height: 520px; }  /* 内容区固定高；也可为 flex 伸展/可滚动容器 */
/* toolbar 内示例控制区说明文字 */
.demo-ctl { margin-right: 12px; font-size: 12px; color: var(--el-text-color-secondary); }
</style>

<!-- 两种高度模式说明：
  1. height="fix"：顶部取自身位置、底部贴合最近可约束祖先的内容区底；
     数据超出时仅行区域内滚动、表头固定；祖先无定高/滚动约束时退化为内容自适应。
  2. height="420"：数字/CSS 长度：表格整体取固定高度，行区内部滚动 -->`,jl=Re({__name:"datagrid",setup(Tl){const B=h("round"),$=h("default"),A=h("right"),F=h("left"),y=h(),U=h(["张伟"]);function re(){U.value=["王芳","李娜","刘洋"],b.success("已设置预选，表格自动勾选对应行")}const J=h(0);function se(){var a;const s=((a=y.value)==null?void 0:a.getCartList())||[];b.info(`getCartList() 暂存 ${s.length} 项`)}function de(){var s;(s=y.value)==null||s.clearCart(),b.success("已调用 clearCart()")}function ie(){var s;(s=y.value)==null||s.refresh(),b.success("已调用 refresh()")}function ne(){var s;(s=y.value)==null||s.search({status:1}),b.success("已调用 search({ status: 1 })")}function pe(){var s;(s=y.value)==null||s.resetSearch(),b.success("已调用 resetSearch()")}function ue(){var a;const s=((a=y.value)==null?void 0:a.getSelection())||[];b.info(`getSelection() 选中 ${s.length} 行`)}function me(){var s;(s=y.value)==null||s.clearSelection(),b.success("已调用 clearSelection()")}function Y(s,a){const E=s.map(j=>j.name).join("、");b.success(`${a} ${s.length} 项：${E||"（未选中）"}`)}function L(){b.info("「新增」：业务里在此打开新增抽屉/弹窗")}function G(){b.success("「导出」：业务里在此发起文件下载")}function q(){b.info("「批量导入」：toolbar 插槽补充的按钮")}function W(s){return{1:"管理员",2:"编辑",3:"访客"}[s]||"未知"}function H(s){return{A:"danger",B:"success",C:"warning",D:"info"}[s]||"info"}function ce(s){return{A:"A · 优秀",B:"B · 良好",C:"C · 合格",D:"D · 待改进"}[s]||"-"}function be(s){return s>=100?"success":s<30?"exception":s>=80?"warning":""}function k(s){return{紧急:"danger",高:"warning",中:"primary",低:"info"}[s]||"info"}function C(s){return{done:"success",doing:"primary",risk:"danger",pause:"info"}[s]||"info"}function V(s){return{done:"已上线",doing:"进行中",risk:"有风险",pause:"已暂停"}[s]||"进行中"}function K(s){return{done:"success",doing:"warning",todo:"info"}[s]||"info"}function Q(s){return{done:"已完成",doing:"进行中",todo:"待开始"}[s]||"待开始"}const N=h(!1),I=h("");function fe(s){I.value=`https://picsum.photos/800/600?random=${s.id||1}`,N.value=!0}function we(s){b.success(`删除成功：${s.name||"---"}`)}const c=Ae({name:"",gender:1,dept:"",role:1,phone:"",email:"",status:1});function ge(s){Object.assign(c,{name:s.name,gender:s.gender,dept:s.dept,role:s.role,phone:s.phone,email:s.email,status:s.status})}function ve(s,a){Object.assign(s,{...c}),b.success(`保存成功：${c.name||"---"}`),a()}const X=h("card"),D=[{code:"PRJ-2026-001",name:"WorkDesktop 低代码组件库 3.0",owner:"张伟",members:6,priority:"高",progress:92,deadline:"2026-09-30",status:"doing",done:!1},{code:"PRJ-2026-002",name:"订单中台微服务拆分与重构",owner:"刘洋",members:9,priority:"紧急",progress:100,deadline:"2026-07-15",status:"done",done:!0},{code:"PRJ-2026-003",name:"经营数据看板（二期）",owner:"陈静",members:4,priority:"中",progress:65,deadline:"2026-10-20",status:"doing",done:!1},{code:"PRJ-2026-004",name:"App 端 H5 离线包与性能优化",owner:"赵磊",members:5,priority:"高",progress:43,deadline:"2026-08-31",status:"risk",done:!1},{code:"PRJ-2026-005",name:"统一权限中心（RBAC + 数据权限）",owner:"王芳",members:7,priority:"紧急",progress:27,deadline:"2026-09-10",status:"risk",done:!1},{code:"PRJ-2025-018",name:"官网改版与品牌视觉升级",owner:"吴婷",members:3,priority:"低",progress:100,deadline:"2026-05-20",status:"done",done:!0},{code:"PRJ-2026-006",name:"消息推送通道整合（短信/站内/企微）",owner:"周杰",members:4,priority:"中",progress:12,deadline:"2026-11-30",status:"pause",done:!1},{code:"PRJ-2026-007",name:"开放平台 OpenAPI 与开发者门户",owner:"徐强",members:8,priority:"高",progress:58,deadline:"2026-12-15",status:"doing",done:!1}],he=["登录页接入图形验证码","用户列表支持列拖拽排序","修复分页器页码越界问题","表格空数据插画替换","封装 useTable 组合式 API","导出 Excel 增加耗时提示","搜索条件 URL 同步","字典项接入远程缓存","权限指令 v-permission 补全单测","暗色主题下下拉框配色修正","组织树懒加载与勾选回显","文件上传断点续传","富文本编辑器图片压缩","操作日志增加操作人筛选","角色复制功能联调","数据字典批量导入","菜单图标支持自定义 SVG","个人中心手机号换绑","站内信已读/未读批量处理","Webhook 重试策略调优","SSO 单点登录协议升级","列表批量编辑性能优化","审批流加签/减签支持","租户隔离回归测试","看板图表自适应重绘","打印模板变量插值","告警规则静默时段配置","API 限流熔断参数面板","密码强度规则可配置化","登录设备管理与下线","消息模板多语言改造","文件预览支持 Office 格式","首页快捷入口个性化排序","表格合计行逻辑修正","日期控件禁用态对比度修复","导出任务中心进度轮询","第三方企微通讯录同步","操作审计日志归档","动态表单联动规则引擎","大屏数据实时推送","结算单对账差异高亮","退款流程状态机梳理","灰度发布按部门圈选","接口 Mock 数据与文档同步","骨架屏在弱网下的兜底","组件库按需加载体积治理"],Z=["张伟","王芳","刘洋","陈静","杨帆","赵磊","周杰","吴婷"],ee=["平台组","业务组","数据组","质量组"],le=["紧急","高","中","低"],te=he.map((s,a)=>({id:a+1,name:s,owner:Z[a%Z.length],dept:ee[a%ee.length],priority:le[a%le.length],status:a%7===5?"todo":a%4===0?"doing":"done"}));return(s,a)=>{const E=p("unpack-note"),j=p("el-input"),z=p("wd-form-item"),m=p("el-option"),T=p("el-select"),M=p("el-radio"),R=p("el-radio-group"),_e=p("el-date-picker"),ye=p("wd-search-panel"),f=p("el-button"),d=p("el-table-column"),ke=p("el-avatar"),u=p("el-tag"),x=p("el-progress"),g=p("el-descriptions-item"),ze=p("el-descriptions"),xe=p("el-icon"),ae=p("wd-drawer-button"),S=p("el-form-item"),Se=p("el-switch"),Ce=p("el-form"),Ve=p("wd-popconfirm-button"),je=p("el-button-group"),v=p("wd-data-grid"),_=p("demo-block"),w=p("el-radio-button"),Te=p("el-image-viewer");return oe(),Pe($e,null,[r("div",Ne,[e(E,null,{default:l(()=>[...a[19]||(a[19]=[o(" 该组件自动对 API 返回数据中的 ",-1),r("code",null,"data",-1),o(" 进行解包：",-1),r("code",null,"data",-1),o(" 为分页对象 ",-1),r("code",null,"{ list, total, pageSize, currentPage }",-1),o("，逐项解析出： ",-1),r("ul",null,[r("li",null,[r("code",null,"list"),o("：表格行数据数组")]),r("li",null,[r("code",null,"total"),o("：数据总条数（用于分页）")]),r("li",null,[r("code",null,"pageSize"),o("：每页条数（回显分页器）")]),r("li",null,[r("code",null,"currentPage"),o("：当前页码（回显分页器）")])],-1),o(" 字段名可用全局配置 ",-1),r("code",null,"response.list",-1),o(" 的 ",-1),r("code",null,"listName",-1),o(" / ",-1),r("code",null,"totalName",-1),o(" / ",-1),r("code",null,"pageSizeName",-1),o(" / ",-1),r("code",null,"currentPageName",-1),o(" 自定义（默认 ",-1),r("code",null,"list",-1),o(" / ",-1),r("code",null,"total",-1),o(" / ",-1),r("code",null,"pageSize",-1),o(" / ",-1),r("code",null,"currentPage",-1),o("）。 ",-1)])]),_:1}),e(_,{title:"API 数据 + 分页 + 搜索联动 + 工具栏",desc:"SearchPanel 与 DataGrid 放在同一个容器内，配置相同 filter，点击查询自动刷新表格（重置到第一页）；同时演示：<br/>1. border 表格边框<br/>2. tools 内置新增/导出按钮（emit add/export 事件）<br/>3. #toolbar 插槽补充自定义按钮<br/>4. 搜索面板支持默认项 + more 展开更多隐藏条件<br/>5. 多种数据类型展示：文本、Tag、进度条、日期等<br/>6. 最右侧操作列：详情/编辑/删除按钮（编辑走 WdDrawerButton 打开编辑表单）",code:yl},{default:l(()=>[r("div",null,[e(ye,{"head-refresh-datagrid":"",filter:"main"},{default:l(({model:t})=>[e(z,{label:"姓名",prop:"name"},{default:l(()=>[e(j,{modelValue:t.name,"onUpdate:modelValue":n=>t.name=n,placeholder:"姓名 / 邮箱 / 手机号",clearable:"",style:{width:"200px"}},null,8,["modelValue","onUpdate:modelValue"])]),_:2},1024),e(z,{label:"状态",prop:"status"},{default:l(()=>[e(T,{modelValue:t.status,"onUpdate:modelValue":n=>t.status=n,clearable:"",placeholder:"全部",style:{width:"120px"}},{default:l(()=>[e(m,{label:"启用",value:1}),e(m,{label:"禁用",value:0})]),_:1},8,["modelValue","onUpdate:modelValue"])]),_:2},1024),e(z,{label:"部门",prop:"dept"},{default:l(()=>[e(T,{modelValue:t.dept,"onUpdate:modelValue":n=>t.dept=n,clearable:"",placeholder:"全部",style:{width:"140px"}},{default:l(()=>[e(m,{label:"技术部",value:"技术部"}),e(m,{label:"产品部",value:"产品部"}),e(m,{label:"设计部",value:"设计部"}),e(m,{label:"市场部",value:"市场部"}),e(m,{label:"运营部",value:"运营部"})]),_:1},8,["modelValue","onUpdate:modelValue"])]),_:2},1024)]),more:l(({model:t})=>[e(z,{label:"性别",prop:"gender"},{default:l(()=>[e(R,{modelValue:t.gender,"onUpdate:modelValue":n=>t.gender=n},{default:l(()=>[e(M,{value:1},{default:l(()=>[...a[20]||(a[20]=[o("男",-1)])]),_:1}),e(M,{value:2},{default:l(()=>[...a[21]||(a[21]=[o("女",-1)])]),_:1})]),_:1},8,["modelValue","onUpdate:modelValue"])]),_:2},1024),e(z,{label:"角色",prop:"role"},{default:l(()=>[e(T,{modelValue:t.role,"onUpdate:modelValue":n=>t.role=n,clearable:"",placeholder:"全部",style:{width:"120px"}},{default:l(()=>[e(m,{label:"管理员",value:1}),e(m,{label:"编辑",value:2}),e(m,{label:"访客",value:3})]),_:1},8,["modelValue","onUpdate:modelValue"])]),_:2},1024),e(z,{label:"入职时间",prop:"entryTime"},{default:l(()=>[e(_e,{modelValue:t.entryTime,"onUpdate:modelValue":n=>t.entryTime=n,type:"daterange","range-separator":"至","start-placeholder":"开始日期","end-placeholder":"结束日期","value-format":"YYYY-MM-DD",style:{width:"260px"}},null,8,["modelValue","onUpdate:modelValue"])]),_:2},1024),e(z,{label:"绩效等级",prop:"performance"},{default:l(()=>[e(T,{modelValue:t.performance,"onUpdate:modelValue":n=>t.performance=n,clearable:"",placeholder:"全部",style:{width:"120px"}},{default:l(()=>[e(m,{label:"A-优秀",value:"A"}),e(m,{label:"B-良好",value:"B"}),e(m,{label:"C-合格",value:"C"}),e(m,{label:"D-待改进",value:"D"})]),_:1},8,["modelValue","onUpdate:modelValue"])]),_:2},1024)]),_:1}),e(v,{border:"",api:"/user/list",active:!0,filter:"main",tools:{add:!0,export:!0,columnSetting:!0},style:{"margin-top":"12px"},onAdd:L,onExport:G},{toolbar:l(()=>[e(f,{onClick:q},{default:l(()=>[...a[22]||(a[22]=[o("批量导入",-1)])]),_:1})]),default:l(()=>[e(d,{prop:"id",label:"ID",width:"70"}),e(d,{label:"姓名","min-width":"180"},{default:l(({row:t})=>[r("div",Ie,[e(ke,{size:32,class:Ue(t.gender===1?"avatar-male":"avatar-female")},{default:l(()=>[o(i(t.name.slice(0,1)),1)]),_:2},1032,["class"]),r("div",Ee,[r("span",Oe,i(t.name),1),r("span",Je,i(t.job),1)])])]),_:1}),e(d,{prop:"email",label:"邮箱","min-width":"200","show-overflow-tooltip":""}),e(d,{prop:"gender",label:"性别",width:"80"},{default:l(({row:t})=>[e(u,{type:t.gender===1?"primary":"danger",size:"small"},{default:l(()=>[o(i(t.gender===1?"男":"女"),1)]),_:2},1032,["type"])]),_:1}),e(d,{prop:"dept",label:"部门",width:"110"}),e(d,{prop:"role",label:"角色",width:"100"},{default:l(({row:t})=>[o(i(W(t.role)),1)]),_:1}),e(d,{prop:"progress",label:"季度目标完成度",width:"170"},{default:l(({row:t})=>[e(x,{percentage:t.progress||0,"stroke-width":10,status:be(t.progress)},null,8,["percentage","status"])]),_:1}),e(d,{prop:"performance",label:"绩效",width:"90"},{default:l(({row:t})=>[e(u,{type:H(t.performance),size:"small"},{default:l(()=>[o(i(t.performance||"-"),1)]),_:2},1032,["type"])]),_:1}),e(d,{prop:"entryTime",label:"入职时间",width:"130"}),e(d,{prop:"status",label:"状态",width:"90"},{default:l(({row:t})=>[e(u,{type:t.status===1?"success":"info",size:"small"},{default:l(()=>[o(i(t.status===1?"启用":"禁用"),1)]),_:2},1032,["type"])]),_:1}),e(d,{label:"操作",width:"230",fixed:"right"},{default:l(({row:t})=>[e(je,null,{default:l(()=>[e(ae,{label:"详情",type:"primary",size:"small","drawer-size":"60%",title:`${t.name} - 详情`,data:t},{default:l(({data:n})=>[r("div",Ye,[r("div",Le,[a[23]||(a[23]=r("h4",null,"基本信息",-1)),e(ze,{column:2,border:"",size:"default"},{default:l(()=>[e(g,{label:"工号"},{default:l(()=>[o("No."+i(String(n.id).padStart(4,"0")),1)]),_:2},1024),e(g,{label:"姓名"},{default:l(()=>[o(i(n.name),1)]),_:2},1024),e(g,{label:"性别"},{default:l(()=>[e(u,{type:n.gender===1?"primary":"danger",size:"small"},{default:l(()=>[o(i(n.gender===1?"男":"女"),1)]),_:2},1032,["type"])]),_:2},1024),e(g,{label:"岗位"},{default:l(()=>[o(i(n.job),1)]),_:2},1024),e(g,{label:"部门"},{default:l(()=>[o(i(n.dept),1)]),_:2},1024),e(g,{label:"角色"},{default:l(()=>[o(i(W(n.role)),1)]),_:2},1024),e(g,{label:"手机号"},{default:l(()=>[o(i(n.phone),1)]),_:2},1024),e(g,{label:"邮箱"},{default:l(()=>[o(i(n.email),1)]),_:2},1024),e(g,{label:"入职时间"},{default:l(()=>[o(i(n.entryTime),1)]),_:2},1024),e(g,{label:"状态"},{default:l(()=>[e(u,{type:n.status===1?"success":"info",size:"small"},{default:l(()=>[o(i(n.status===1?"启用":"禁用"),1)]),_:2},1032,["type"])]),_:2},1024),e(g,{label:"上季度绩效"},{default:l(()=>[e(u,{type:H(n.performance),size:"small"},{default:l(()=>[o(i(ce(n.performance)),1)]),_:2},1032,["type"])]),_:2},1024)]),_:2},1024)]),r("div",Ge,[a[24]||(a[24]=r("h4",null,"完成进度",-1)),e(x,{percentage:n.progress||0,"stroke-width":16},null,8,["percentage"])]),r("div",qe,[a[26]||(a[26]=r("h4",null,"附件预览",-1)),r("div",{class:"viewer-trigger",onClick:O=>fe(t)},[e(xe,{size:32},{default:l(()=>[e(P(De))]),_:1}),a[25]||(a[25]=r("p",null,"点击查看附件",-1))],8,We)])])]),_:2},1032,["title","data"]),e(ae,{label:"编辑",type:"warning",size:"small","drawer-size":"50%",title:`${t.name} - 编辑`,data:t,onOpen:n=>ge(t)},{default:l(()=>[e(Ce,{model:c,"label-width":"80px"},{default:l(()=>[e(S,{label:"姓名"},{default:l(()=>[e(j,{modelValue:c.name,"onUpdate:modelValue":a[0]||(a[0]=n=>c.name=n),placeholder:"请输入姓名"},null,8,["modelValue"])]),_:1}),e(S,{label:"性别"},{default:l(()=>[e(R,{modelValue:c.gender,"onUpdate:modelValue":a[1]||(a[1]=n=>c.gender=n)},{default:l(()=>[e(M,{value:1},{default:l(()=>[...a[27]||(a[27]=[o("男",-1)])]),_:1}),e(M,{value:2},{default:l(()=>[...a[28]||(a[28]=[o("女",-1)])]),_:1})]),_:1},8,["modelValue"])]),_:1}),e(S,{label:"部门"},{default:l(()=>[e(T,{modelValue:c.dept,"onUpdate:modelValue":a[2]||(a[2]=n=>c.dept=n),placeholder:"请选择部门",style:{width:"100%"}},{default:l(()=>[e(m,{label:"技术部",value:"技术部"}),e(m,{label:"产品部",value:"产品部"}),e(m,{label:"设计部",value:"设计部"}),e(m,{label:"市场部",value:"市场部"}),e(m,{label:"运营部",value:"运营部"})]),_:1},8,["modelValue"])]),_:1}),e(S,{label:"角色"},{default:l(()=>[e(T,{modelValue:c.role,"onUpdate:modelValue":a[3]||(a[3]=n=>c.role=n),placeholder:"请选择角色",style:{width:"100%"}},{default:l(()=>[e(m,{label:"管理员",value:1}),e(m,{label:"编辑",value:2}),e(m,{label:"访客",value:3})]),_:1},8,["modelValue"])]),_:1}),e(S,{label:"手机号"},{default:l(()=>[e(j,{modelValue:c.phone,"onUpdate:modelValue":a[4]||(a[4]=n=>c.phone=n),placeholder:"请输入手机号"},null,8,["modelValue"])]),_:1}),e(S,{label:"邮箱"},{default:l(()=>[e(j,{modelValue:c.email,"onUpdate:modelValue":a[5]||(a[5]=n=>c.email=n),placeholder:"请输入邮箱"},null,8,["modelValue"])]),_:1}),e(S,{label:"状态"},{default:l(()=>[e(Se,{modelValue:c.status,"onUpdate:modelValue":a[6]||(a[6]=n=>c.status=n),"active-value":1,"inactive-value":0,"active-text":"启用","inactive-text":"禁用","inline-prompt":""},null,8,["modelValue"])]),_:1})]),_:1},8,["model"])]),footer:l(({close:n})=>[e(f,{onClick:n},{default:l(()=>[...a[29]||(a[29]=[o("取消",-1)])]),_:1},8,["onClick"]),e(f,{type:"primary",onClick:O=>ve(t,n)},{default:l(()=>[...a[30]||(a[30]=[o("保存",-1)])]),_:1},8,["onClick"])]),_:2},1032,["title","data","onOpen"]),e(Ve,{type:"danger",size:"small",title:"确定删除该条数据吗？",onConfirm:n=>we(t)},{default:l(()=>[...a[31]||(a[31]=[o(" 删除 ",-1)])]),_:1},8,["onConfirm"])]),_:2},1024)]),_:1})]),_:1})])]),_:1}),e(_,{title:"工具栏：按钮形态 / 尺寸 / 位置",desc:"tools.mode 指定内置工具按钮形态（round 圆角 / square 方角 / group 连续按钮组），tools.buttonSize 指定按钮尺寸（large/default/small，与 el-button 对齐：40/32/24px）；tools-position 指定内置工具组位置（left/right/bottom，默认 right），toolbar-position 指定自定义工具栏（toolbar 插槽 + 新增/导出）位置（left/right/bottom，默认 left）；任一组置于 bottom 时与分页器合并在同一行",code:kl},{default:l(()=>[r("div",He,[r("div",Ke,[a[35]||(a[35]=r("span",{class:"toolbar-demo-label"},"工具按钮形态：",-1)),e(R,{modelValue:B.value,"onUpdate:modelValue":a[7]||(a[7]=t=>B.value=t),size:"small"},{default:l(()=>[e(w,{value:"round"},{default:l(()=>[...a[32]||(a[32]=[o("圆角",-1)])]),_:1}),e(w,{value:"square"},{default:l(()=>[...a[33]||(a[33]=[o("方角",-1)])]),_:1}),e(w,{value:"group"},{default:l(()=>[...a[34]||(a[34]=[o("按钮组",-1)])]),_:1})]),_:1},8,["modelValue"])]),r("div",Qe,[a[39]||(a[39]=r("span",{class:"toolbar-demo-label"},"按钮尺寸：",-1)),e(R,{modelValue:$.value,"onUpdate:modelValue":a[8]||(a[8]=t=>$.value=t),size:"small"},{default:l(()=>[e(w,{value:"large"},{default:l(()=>[...a[36]||(a[36]=[o("大",-1)])]),_:1}),e(w,{value:"default"},{default:l(()=>[...a[37]||(a[37]=[o("默认",-1)])]),_:1}),e(w,{value:"small"},{default:l(()=>[...a[38]||(a[38]=[o("小",-1)])]),_:1})]),_:1},8,["modelValue"])]),r("div",Xe,[a[43]||(a[43]=r("span",{class:"toolbar-demo-label"},"内置工具组位置：",-1)),e(R,{modelValue:A.value,"onUpdate:modelValue":a[9]||(a[9]=t=>A.value=t),size:"small"},{default:l(()=>[e(w,{value:"left"},{default:l(()=>[...a[40]||(a[40]=[o("左",-1)])]),_:1}),e(w,{value:"right"},{default:l(()=>[...a[41]||(a[41]=[o("右",-1)])]),_:1}),e(w,{value:"bottom"},{default:l(()=>[...a[42]||(a[42]=[o("底部",-1)])]),_:1})]),_:1},8,["modelValue"])]),r("div",Ze,[a[47]||(a[47]=r("span",{class:"toolbar-demo-label"},"自定义栏位置：",-1)),e(R,{modelValue:F.value,"onUpdate:modelValue":a[10]||(a[10]=t=>F.value=t),size:"small"},{default:l(()=>[e(w,{value:"left"},{default:l(()=>[...a[44]||(a[44]=[o("左",-1)])]),_:1}),e(w,{value:"right"},{default:l(()=>[...a[45]||(a[45]=[o("右",-1)])]),_:1}),e(w,{value:"bottom"},{default:l(()=>[...a[46]||(a[46]=[o("底部",-1)])]),_:1})]),_:1},8,["modelValue"])])]),e(v,{border:"",api:"/user/list",active:!0,"row-key":"id",tools:{add:!0,export:!0,columnSetting:!0,mode:B.value,buttonSize:$.value},"tools-position":A.value,"toolbar-position":F.value,style:{"margin-top":"12px"},onAdd:L,onExport:G},{toolbar:l(()=>[e(f,{onClick:q},{default:l(()=>[...a[48]||(a[48]=[o("批量导入",-1)])]),_:1})]),default:l(()=>[e(d,{prop:"id",label:"ID",width:"80"}),e(d,{prop:"name",label:"姓名","min-width":"140"}),e(d,{prop:"dept",label:"部门",width:"120"}),e(d,{prop:"status",label:"状态",width:"90"},{default:l(({row:t})=>[e(u,{type:t.status===1?"success":"info",size:"small"},{default:l(()=>[o(i(t.status===1?"启用":"禁用"),1)]),_:2},1032,["type"])]),_:1})]),_:1},8,["tools","tools-position","toolbar-position"])]),_:1}),e(_,{title:"静态数据 + 动态列",desc:"dataSource 传入静态数组；dynamic-column 开启列设置（隐藏/排序/持久化）",code:zl},{default:l(()=>[e(v,{"data-source":D,"dynamic-column":!0,"column-storage-key":"doc-datagrid-static","with-index":!0,border:""},{default:l(()=>[e(d,{prop:"code",label:"项目编号",width:"110"}),e(d,{prop:"name",label:"项目名称","min-width":"200","show-overflow-tooltip":""}),e(d,{prop:"owner",label:"负责人",width:"90"}),e(d,{prop:"members",label:"团队",width:"80"},{default:l(({row:t})=>[o(i(t.members)+" 人",1)]),_:1}),e(d,{prop:"priority",label:"优先级",width:"90"},{default:l(({row:t})=>[e(u,{type:k(t.priority),size:"small",effect:"dark"},{default:l(()=>[o(i(t.priority),1)]),_:2},1032,["type"])]),_:1}),e(d,{prop:"progress",label:"进度",width:"170"},{default:l(({row:t})=>[e(x,{percentage:t.progress,"stroke-width":10,status:t.done?"success":""},null,8,["percentage","status"])]),_:1}),e(d,{prop:"deadline",label:"截止日期",width:"120"}),e(d,{prop:"status",label:"状态",width:"100"},{default:l(({row:t})=>[e(u,{type:C(t.status),size:"small"},{default:l(()=>[o(i(V(t.status)),1)]),_:2},1032,["type"])]),_:1})]),_:1})]),_:1}),e(_,{title:"表格 / 列表清单模式（卡片）",desc:"开启 mode-switch 并提供 card-item 插槽后，工具栏出现「表格/列表切换」按钮，点击在表格视图与列表清单（卡片）视图间切换，@mode-change 回传当前视图（table/card）；card-item 插槽入参 { row, index }，单卡片内容完全自定义",code:xl},{default:l(()=>[e(v,{"data-source":D,"mode-switch":!0,"row-key":"code",onModeChange:a[11]||(a[11]=t=>P(b).info(t==="card"?"已切换为列表清单视图":"已切换为表格视图"))},{"card-item":l(({row:t})=>[r("div",el,[r("div",ll,[r("span",tl,i(t.name),1),e(u,{type:C(t.status),size:"small"},{default:l(()=>[o(i(V(t.status)),1)]),_:2},1032,["type"])]),r("div",al,[r("span",null,i(t.code),1),r("span",null,"负责人 "+i(t.owner),1),r("span",null,"截止 "+i(t.deadline),1)]),r("div",ol,[e(x,{percentage:t.progress,"stroke-width":8,status:t.done?"success":"",style:{flex:"1"}},null,8,["percentage","status"]),e(u,{type:k(t.priority),size:"small",effect:"dark"},{default:l(()=>[o(i(t.priority),1)]),_:2},1032,["type"])])])]),default:l(()=>[e(d,{prop:"code",label:"项目编号",width:"110"}),e(d,{prop:"name",label:"项目名称","min-width":"200","show-overflow-tooltip":""}),e(d,{prop:"owner",label:"负责人",width:"90"}),e(d,{prop:"priority",label:"优先级",width:"90"},{default:l(({row:t})=>[e(u,{type:k(t.priority),size:"small",effect:"dark"},{default:l(()=>[o(i(t.priority),1)]),_:2},1032,["type"])]),_:1}),e(d,{prop:"progress",label:"进度",width:"170"},{default:l(({row:t})=>[e(x,{percentage:t.progress,"stroke-width":10,status:t.done?"success":""},null,8,["percentage","status"])]),_:1}),e(d,{prop:"status",label:"状态",width:"100"},{default:l(({row:t})=>[e(u,{type:C(t.status),size:"small"},{default:l(()=>[o(i(V(t.status)),1)]),_:2},1032,["type"])]),_:1})]),_:1})]),_:1}),e(_,{title:"表格 / 列表清单模式（tab 形态）",desc:"mode-switch-type='tab' 时切换控件以分段按钮（tab）呈现，点击「表格 / 列表」直切对应视图（icon 形态为取反切换）；table-text / card-text 可自定义两段文字（默认「表格」「列表」）",code:Sl},{default:l(()=>[e(v,{"data-source":D,"mode-switch":!0,"mode-switch-type":"tab","table-text":"数据表","card-text":"清单","row-key":"code",onModeChange:a[12]||(a[12]=t=>P(b).info(t==="card"?"已切换为清单视图":"已切换为数据表视图"))},{"card-item":l(({row:t})=>[r("div",rl,[r("div",sl,[r("span",dl,i(t.name),1),e(u,{type:C(t.status),size:"small"},{default:l(()=>[o(i(V(t.status)),1)]),_:2},1032,["type"])]),r("div",il,[r("span",null,i(t.code),1),r("span",null,"负责人 "+i(t.owner),1),r("span",null,"截止 "+i(t.deadline),1)]),r("div",nl,[e(x,{percentage:t.progress,"stroke-width":8,status:t.done?"success":"",style:{flex:"1"}},null,8,["percentage","status"]),e(u,{type:k(t.priority),size:"small",effect:"dark"},{default:l(()=>[o(i(t.priority),1)]),_:2},1032,["type"])])])]),default:l(()=>[e(d,{prop:"code",label:"项目编号",width:"110"}),e(d,{prop:"name",label:"项目名称","min-width":"200","show-overflow-tooltip":""}),e(d,{prop:"owner",label:"负责人",width:"90"}),e(d,{prop:"priority",label:"优先级",width:"90"},{default:l(({row:t})=>[e(u,{type:k(t.priority),size:"small",effect:"dark"},{default:l(()=>[o(i(t.priority),1)]),_:2},1032,["type"])]),_:1}),e(d,{prop:"progress",label:"进度",width:"170"},{default:l(({row:t})=>[e(x,{percentage:t.progress,"stroke-width":10,status:t.done?"success":""},null,8,["percentage","status"])]),_:1})]),_:1})]),_:1}),e(_,{title:"默认展示列表清单（default-mode）",desc:"default-mode='card' 时初始即展示卡片视图；该属性仅在提供 card-item 插槽时生效——无插槽时忽略，仍展示表格。v-model:model 可双向绑定当前视图（'table' | 'card'，优先于 default-mode）：内部切换时回写，外部赋值时视图跟随。切换按钮照常可用，可在表格与清单间来回切换",code:Cl},{default:l(()=>[e(v,{model:X.value,"onUpdate:model":a[13]||(a[13]=t=>X.value=t),"data-source":D,"mode-switch":!0,"default-mode":"card","row-key":"code",onModeChange:a[14]||(a[14]=t=>P(b).info(t==="card"?"已切换为列表清单视图":"已切换为表格视图"))},{"card-item":l(({row:t})=>[r("div",pl,[r("div",ul,[r("span",ml,i(t.name),1),e(u,{type:C(t.status),size:"small"},{default:l(()=>[o(i(V(t.status)),1)]),_:2},1032,["type"])]),r("div",cl,[r("span",null,i(t.code),1),r("span",null,"负责人 "+i(t.owner),1),r("span",null,"截止 "+i(t.deadline),1)])])]),default:l(()=>[e(d,{prop:"code",label:"项目编号",width:"110"}),e(d,{prop:"name",label:"项目名称","min-width":"200","show-overflow-tooltip":""}),e(d,{prop:"owner",label:"负责人",width:"90"})]),_:1},8,["model"])]),_:1}),e(_,{title:"方法调用（ref）",desc:"给组件加 ref 后，可通过 grid.refresh() / grid.search(params) / grid.getSelection() / getCartList() / clearCart() / clearSelection() 等方法编程式操作表格，同时演示：<br/>1. 多选 + 选中回显（selectionKey）：v-model:model-value 双向绑定选中项回显勾选<br/>2. 跨页选择「购物车」：勾选行跨页累计，翻页/搜索不清空",code:hl},{default:l(()=>[e(v,{ref_key:"gridRef",ref:y,border:"",api:"/user/list",active:!0,"row-key":"id","with-selection":!0,"selection-key":"name","model-value":U.value,"onUpdate:modelValue":a[16]||(a[16]=t=>U.value=t),"with-selection-cart":!0,"cart-row-key":"id",tools:{refresh:!0},onCartChange:a[17]||(a[17]=t=>J.value=t.length)},{toolbar:l(()=>[r("span",bl,"当前选中："+i(U.value.join("、")||"（空）"),1),e(f,{size:"small",onClick:re},{default:l(()=>[...a[49]||(a[49]=[o("设置预选（回显勾选）",-1)])]),_:1}),e(f,{size:"small",onClick:a[15]||(a[15]=t=>U.value=[])},{default:l(()=>[...a[50]||(a[50]=[o("清空选中",-1)])]),_:1}),r("span",fl,"已选购物车 "+i(J.value)+" 项",1),e(f,{size:"small",onClick:se},{default:l(()=>[...a[51]||(a[51]=[o("getCartList() 取购物车",-1)])]),_:1}),e(f,{size:"small",onClick:de},{default:l(()=>[...a[52]||(a[52]=[o("clearCart() 清空购物车",-1)])]),_:1}),e(f,{size:"small",onClick:ie},{default:l(()=>[...a[53]||(a[53]=[o("refresh() 刷新",-1)])]),_:1}),e(f,{size:"small",onClick:ne},{default:l(()=>[...a[54]||(a[54]=[o("search({ status: 1 }) 只看启用",-1)])]),_:1}),e(f,{size:"small",onClick:pe},{default:l(()=>[...a[55]||(a[55]=[o("resetSearch() 重置查询",-1)])]),_:1}),e(f,{size:"small",onClick:ue},{default:l(()=>[...a[56]||(a[56]=[o("getSelection() 取当前页选中",-1)])]),_:1}),e(f,{size:"small",onClick:me},{default:l(()=>[...a[57]||(a[57]=[o("clearSelection() 清空当前页选择",-1)])]),_:1})]),default:l(()=>[e(d,{prop:"name",label:"姓名","min-width":"120"}),e(d,{prop:"dept",label:"部门",width:"120"}),e(d,{prop:"status",label:"状态",width:"90"},{default:l(({row:t})=>[e(u,{type:t.status===1?"success":"info",size:"small"},{default:l(()=>[o(i(t.status===1?"启用":"禁用"),1)]),_:2},1032,["type"])]),_:1})]),_:1},8,["model-value"])]),_:1}),e(_,{title:"高度模式",desc:`两种高度模式：<br/>1. height='fix' - 贴合定高父容器：下方 .fix-box 为高 520px 的定高容器，表格 height='fix' 贴合其内容区，46 行数据超出容器高度，仅行区滚动、表头与工具栏保持固定<br/>2. 固定高度 - 不传 'fix' 传数字/CSS 长度时，表格整体取固定高度，行区内部滚动（此处 :height="420"）`,code:Vl},{default:l(()=>[r("div",wl,[e(v,{"data-source":P(te),height:"fix","row-key":"id",tools:{refresh:!0,size:!0}},{default:l(()=>[e(d,{prop:"id",label:"#",width:"60"}),e(d,{prop:"name",label:"迭代任务","min-width":"240","show-overflow-tooltip":""}),e(d,{prop:"owner",label:"负责人",width:"90"}),e(d,{prop:"dept",label:"所属组",width:"100"}),e(d,{prop:"priority",label:"优先级",width:"90"},{default:l(({row:t})=>[e(u,{type:k(t.priority),size:"small",effect:"plain"},{default:l(()=>[o(i(t.priority),1)]),_:2},1032,["type"])]),_:1}),e(d,{prop:"status",label:"状态",width:"100"},{default:l(({row:t})=>[e(u,{type:K(t.status),size:"small"},{default:l(()=>[o(i(Q(t.status)),1)]),_:2},1032,["type"])]),_:1})]),_:1},8,["data-source"])]),r("div",gl,[e(v,{"data-source":P(te),height:420,"row-key":"id",tools:{refresh:!0}},{default:l(()=>[e(d,{prop:"id",label:"#",width:"60"}),e(d,{prop:"name",label:"迭代任务","min-width":"240","show-overflow-tooltip":""}),e(d,{prop:"owner",label:"负责人",width:"90"}),e(d,{prop:"dept",label:"所属组",width:"100"}),e(d,{prop:"priority",label:"优先级",width:"90"},{default:l(({row:t})=>[e(u,{type:k(t.priority),size:"small",effect:"plain"},{default:l(()=>[o(i(t.priority),1)]),_:2},1032,["type"])]),_:1}),e(d,{prop:"status",label:"状态",width:"100"},{default:l(({row:t})=>[e(u,{type:K(t.status),size:"small"},{default:l(()=>[o(i(Q(t.status)),1)]),_:2},1032,["type"])]),_:1})]),_:1},8,["data-source"])])]),_:1}),e(_,{title:"批量操作条（batch-bar）",desc:"开启 batch-bar 后，勾选任意行自动在表格底部浮出一条操作条；插槽暴露 selectedRows（当前选中行）与 clearSelection（清空选中），未勾选任何行时自动隐藏。适用于「先勾选、再批量通过 / 驳回 / 删除」的轻量批量场景",code:_l},{default:l(()=>[e(v,{"data-source":D,border:"","row-key":"code","with-selection":!0,"batch-bar":"",height:420},{"batch-bar":l(({selectedRows:t,clearSelection:n})=>[r("span",vl,"已选 "+i(t.length)+" 项",1),e(f,{size:"small",type:"primary",onClick:O=>Y(t,"批量通过")},{default:l(()=>[...a[58]||(a[58]=[o("批量通过",-1)])]),_:1},8,["onClick"]),e(f,{size:"small",type:"danger",onClick:O=>Y(t,"批量驳回")},{default:l(()=>[...a[59]||(a[59]=[o("批量驳回",-1)])]),_:1},8,["onClick"]),e(f,{size:"small",link:"",onClick:n},{default:l(()=>[...a[60]||(a[60]=[o("清除选择",-1)])]),_:1},8,["onClick"])]),default:l(()=>[e(d,{type:"selection",width:"50"}),e(d,{prop:"code",label:"项目编号",width:"150"}),e(d,{prop:"name",label:"项目名称","min-width":"240","show-overflow-tooltip":""}),e(d,{prop:"owner",label:"负责人",width:"90"}),e(d,{prop:"priority",label:"优先级",width:"90"},{default:l(({row:t})=>[e(u,{type:k(t.priority),size:"small",effect:"plain"},{default:l(()=>[o(i(t.priority),1)]),_:2},1032,["type"])]),_:1}),e(d,{prop:"status",label:"状态",width:"100"},{default:l(({row:t})=>[e(u,{type:C(t.status),size:"small"},{default:l(()=>[o(i(V(t.status)),1)]),_:2},1032,["type"])]),_:1})]),_:1})]),_:1})]),N.value?(oe(),Me(Te,{key:0,"url-list":I.value?[I.value]:[],onClose:a[18]||(a[18]=t=>N.value=!1)},null,8,["url-list"])):Be("",!0)],64)}}}),Pl=Fe(jl,[["__scopeId","data-v-ef390884"]]);export{Pl as default};
