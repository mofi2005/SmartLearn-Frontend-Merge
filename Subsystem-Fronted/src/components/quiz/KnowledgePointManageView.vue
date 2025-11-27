<!-- 该文件用于试卷与题库功能--曹雨荷 -->
<template>
  <div class="knowledge-point-manage-container">
    <!-- 页面头部 -->
    <div class="page-header">
      <h2 class="page-title">知识点管理</h2>
      <div class="header-actions">
        <el-button type="primary" @click="showCreateDialog = true" :icon="Plus">
          创建知识点
        </el-button>
        <el-button @click="loadKnowledgePoints(selectedCourseId!)" :loading="loading" :icon="Refresh">
          刷新
        </el-button>
      </div>
    </div>

    <!-- 课程信息提示 -->
    <el-alert
      v-if="selectedCourseId"
      :title="`当前课程：${getCourseName(selectedCourseId)}`"
      type="info"
      :closable="false"
      style="margin-bottom: 20px;"
    />
    <el-alert
      v-else
      title="课程ID未设置"
      type="warning"
      :closable="false"
      style="margin-bottom: 20px;"
    />

    <!-- 知识点列表 -->
    <div v-if="selectedCourseId">
      <el-table
        :data="knowledgePoints"
        v-loading="loading"
        stripe
        style="width: 100%"
      >
        <el-table-column prop="name" label="知识点名称" width="200" />
        <el-table-column prop="description" label="描述" show-overflow-tooltip />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button
              type="primary"
              size="small"
              @click="handleViewDetail(row)"
              :icon="View"
            >
              查看
            </el-button>
            <el-button
              type="warning"
              size="small"
              @click="handleEdit(row)"
              :icon="Edit"
            >
              编辑
            </el-button>
            <el-button
              type="danger"
              size="small"
              @click="handleDelete(row)"
              :icon="Delete"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 空状态 -->
      <el-empty
        v-if="knowledgePoints.length === 0 && !loading"
        description="该课程暂无知识点"
      >
        <el-button type="primary" @click="showCreateDialog = true">创建知识点</el-button>
      </el-empty>
    </div>

    <!-- 选择课程提示 -->
    <div v-else class="select-course-prompt">
      <div class="prompt-icon">📖</div>
      <div class="prompt-text">请选择课程查看知识点</div>
    </div>

    <!-- 知识点详情弹窗 -->
    <el-dialog
      v-model="showDetailModal"
      title="知识点详情"
      width="500px"
    >
      <el-descriptions :column="1" border>
        <el-descriptions-item label="知识点名称">
          {{ selectedPoint?.name }}
        </el-descriptions-item>
        <el-descriptions-item label="描述">
          {{ selectedPoint?.description || '暂无描述' }}
        </el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="showDetailModal = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- 创建/编辑知识点弹窗 -->
    <el-dialog
      v-model="showCreateDialog"
      :title="editingPoint ? '编辑知识点' : '创建知识点'"
      width="500px"
    >
      <el-form :model="pointForm" label-width="100px">
        <el-form-item label="知识点名称" required>
          <el-input v-model="pointForm.name" placeholder="请输入知识点名称" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input
            v-model="pointForm.description"
            type="textarea"
            :rows="4"
            placeholder="请输入知识点描述"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showCreateDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitting">
          {{ editingPoint ? '保存' : '创建' }}
        </el-button>
      </template>
    </el-dialog>

    <!-- 调试输出 -->
    <!-- <pre>{{ knowledgePoints }}</pre> -->
  </div>
</template>

<script setup lang="ts">
// 该文件用于试卷与题库功能--曹雨荷
import { ref, onMounted, computed, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Refresh, View, Edit, Delete } from '@element-plus/icons-vue'
import { knowledgePointService } from '../../services/knowledgePoint.service'
import { useKnowledgeGraphStore } from '@/stores/knowledgeGraphStore'
import { useAuthStore } from '@/stores/auth'
import courseService from '../../services/course.service'
import type { KnowledgePointResponse } from '../../types/knowledgePoint'
import type { Course } from '../../types/course'

// 接收课程ID prop（可选，如果没有传递则需要选择课程）
const props = defineProps<{
  courseId?: number
}>()

// 响应式数据
const courses = ref<Course[]>([])
const knowledgePoints = ref<KnowledgePointResponse[]>([])
// 课程ID固定为props传递的值
const selectedCourseId = computed(() => props.courseId || null)
const loading = ref(false)

// 弹窗控制
const showDetailModal = ref(false)
const showCreateDialog = ref(false)
const selectedPoint = ref<KnowledgePointResponse | null>(null)
const editingPoint = ref<KnowledgePointResponse | null>(null)
const submitting = ref(false)

// 知识点表单
const pointForm = ref({
  name: '',
  description: ''
})

// Store
const knowledgeGraphStore = useKnowledgeGraphStore()
const authStore = useAuthStore()
const teacherId = computed(() => authStore.user?.teacherId || 0)

// 方法
const loadCourses = async () => {
  try {
    courses.value = await courseService.getAllCourses()
  } catch (error) {
    console.error('加载课程失败:', error)
  }
}

const loadKnowledgePoints = async (courseId: number) => {
  try {
    loading.value = true
    const result = await knowledgePointService.getKnowledgePointsByCourse(courseId)
    knowledgePoints.value = Array.isArray(result.data) ? result.data : []
    console.log('知识点数据:', knowledgePoints.value)
  } catch (error) {
    console.error('加载知识点失败:', error)
    knowledgePoints.value = []
  } finally {
    loading.value = false
  }
}

const handleCourseChange = () => {
  // 课程ID已固定，直接加载知识点
  if (selectedCourseId.value) {
    loadKnowledgePoints(selectedCourseId.value)
  } else {
    knowledgePoints.value = []
  }
}

const getCourseName = (courseId: number) => {
  const course = courses.value.find((c) => c.courseId === courseId)
  return course?.name || '未知课程'
}

const handleViewDetail = (point: KnowledgePointResponse) => {
  selectedPoint.value = point
  showDetailModal.value = true
}

const handleEdit = (point: KnowledgePointResponse) => {
  editingPoint.value = point
  pointForm.value = {
    name: point.name,
    description: point.description || ''
  }
  showCreateDialog.value = true
}

const handleDelete = async (point: KnowledgePointResponse) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除知识点"${point.name}"吗？此操作不可恢复。`,
      '删除确认',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    // 调用删除接口
    if (teacherId.value && point.id) {
      await knowledgeGraphStore.deleteKnowledgePoint(teacherId.value, point.id)
      ElMessage.success('删除成功')
      // 重新加载知识点列表
      if (selectedCourseId.value) {
        await loadKnowledgePoints(selectedCourseId.value)
      }
    }
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除知识点失败:', error)
      ElMessage.error('删除失败')
    }
  }
}

const handleSubmit = async () => {
  if (!pointForm.value.name.trim()) {
    ElMessage.warning('请输入知识点名称')
    return
  }
  
  if (!selectedCourseId.value) {
    ElMessage.warning('课程ID未设置')
    return
  }
  
  submitting.value = true
  try {
    const pointData = {
      name: pointForm.value.name.trim(),
      description: pointForm.value.description.trim(),
      courseId: selectedCourseId.value,
      parentId: null // 暂时不支持父节点
    }
    
    if (editingPoint.value) {
      // 编辑功能（如果后端支持）
      ElMessage.info('编辑功能待后端支持')
      // TODO: 实现编辑接口调用
    } else {
      // 创建知识点
      await knowledgeGraphStore.createKnowledgePoint(teacherId.value, pointData)
      ElMessage.success('创建成功')
      showCreateDialog.value = false
      // 重置表单
      pointForm.value = { name: '', description: '' }
      editingPoint.value = null
      // 重新加载知识点列表
      await loadKnowledgePoints(selectedCourseId.value)
    }
  } catch (error) {
    console.error('操作失败:', error)
    ElMessage.error('操作失败，请稍后重试')
  } finally {
    submitting.value = false
  }
}

// 关闭创建对话框时重置表单
const resetForm = () => {
  pointForm.value = { name: '', description: '' }
  editingPoint.value = null
}

// 生命周期
onMounted(() => {
  loadCourses()
  // 如果courseId已固定，自动加载知识点
  if (props.courseId) {
    loadKnowledgePoints(props.courseId)
  }
})
</script>

<style scoped>
.knowledge-point-manage-container {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: #f5f5f5;
  border-radius: 8px;
  margin-bottom: 20px;
}

.filter-section {
  display: flex;
  gap: 8px;
  align-items: center;
}

.filter-select {
  padding: 8px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  min-width: 200px;
}

.info-section {
  display: flex;
  align-items: center;
}

.course-info {
  font-size: 14px;
  color: #666;
}

.knowledge-point-list {
  flex: 1;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  overflow: hidden;
}

.list-header {
  display: grid;
  grid-template-columns: 1fr 2fr 150px;
  gap: 16px;
  padding: 12px 16px;
  background: #fafafa;
  border-bottom: 1px solid #e8e8e8;
  font-weight: 500;
}

.list-content {
  max-height: 400px;
  overflow-y: auto;
}

.knowledge-point-item {
  display: grid;
  grid-template-columns: 1fr 2fr 150px;
  gap: 16px;
  padding: 12px 16px;
  border-bottom: 1px solid #f0f0f0;
  align-items: center;
}

.knowledge-point-item:hover {
  background: #f5f5f5;
}

.point-name {
  font-weight: 500;
  color: #333;
}

.point-description {
  color: #666;
  font-size: 14px;
}

.point-actions {
  display: flex;
  gap: 4px;
}

.action-btn {
  padding: 4px 8px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.view-btn {
  background: #1890ff;
  color: white;
}

.edit-btn {
  background: #52c41a;
  color: white;
}

.delete-btn {
  background: #ff4d4f;
  color: white;
}

.empty-state,
.loading-state,
.select-course-prompt {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
}

.empty-icon,
.loading-icon,
.prompt-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.empty-text,
.loading-text,
.prompt-text {
  font-size: 16px;
  color: #666;
  margin-bottom: 8px;
}

.empty-hint {
  font-size: 14px;
  color: #999;
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #e8e8e8;
}

.modal-header h3 {
  margin: 0;
  color: #333;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #999;
}

.modal-body {
  padding: 20px;
}

.detail-item {
  display: flex;
  margin-bottom: 16px;
}

.detail-item label {
  font-weight: 500;
  color: #333;
  min-width: 100px;
}

.modal-footer {
  padding: 16px 20px;
  border-top: 1px solid #e8e8e8;
  text-align: right;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.btn-primary {
  background: #1890ff;
  color: white;
}

.btn-secondary {
  background: #f5f5f5;
  color: #333;
  margin-right: 8px;
}
</style>
