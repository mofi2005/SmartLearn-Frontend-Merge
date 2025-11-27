<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import CourseManagement from '@/components/course/CourseManagementView.vue'
import { useCourseStore } from '@/stores/course'
import { useAuthStore } from '@/stores/auth'
import Profile from './Profile.vue'

const courseStore = useCourseStore()
const authStore = useAuthStore()
const activeMenu = ref('courses') // 当前选中的菜单项
// 🆕 计算属性：获取教师姓名首字符
const teacherInitial = computed(() => {
  const name = authStore.user?.name || authStore.user?.name || '教师'
  return name.charAt(0) // 获取第一个字符
})

// 🆕 计算属性：获取教师完整姓名
const teacherName = computed(() => {
  return authStore.user?.name || authStore.user?.name || '教师'
})

// 在挂载时获取教师课程
onMounted(async () => {
  try {
    if (authStore.user?.teacherId) {
      await courseStore.loadTeacherCourses(authStore.user.teacherId)
    }
  } catch (error) {
    console.error('加载教师课程失败:', error)
  }
})
</script>

<template>
  <div class="teacher-dashboard">
    <div class="dashboard-header">
      <h1>教师工作台</h1>
      <div class="user-info">
        <div class="avatar">{{teacherInitial}}</div>
        <div class="name">{{teacherName}}</div>
      </div>
    </div>
    
    <div class="dashboard-content">
      <!-- 侧边导航菜单 -->
      <div class="sidebar">
        <nav>
          <a 
            :class="{ active: activeMenu === 'courses' }"
            @click="activeMenu = 'courses'"
          >
            <i class="icon-book"></i> 课程管理
          </a>
          <a :class="{ active: activeMenu === 'profile' }" @click="activeMenu = 'profile'">
            <i class="icon-assignment"></i> 个人中心
            </a>
        </nav>
      </div>
      
      <!-- 主内容区 - 显示课程管理 -->
      <div class="main-content">
        <CourseManagement v-if="activeMenu === 'courses'" />
        <Profile v-else-if="activeMenu === 'profile'"/>
      </div>
    </div>
  </div> 
</template>

<style scoped>
.teacher-dashboard {
  padding: 20px;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
  margin-bottom: 20px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #3498db;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

.dashboard-content {
  display: flex;
}

.sidebar {
  width: 220px;
  margin-right: 20px;
}

.sidebar nav {
  display: flex;
  flex-direction: column;
  background-color: #f8f9fa;
  border-radius: 8px;
  padding: 10px 0;
}

.sidebar a {
  padding: 12px 20px;
  text-decoration: none;
  color: #333;
  border-radius: 4px;
  transition: all 0.3s;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
}

.sidebar a:hover {
  background-color: #e9ecef;
}

.sidebar a.active {
  background-color: #e3f2fd;
  color: #0d6efd;
  font-weight: 500;
}

.main-content {
  flex: 1;
  min-height: 80vh;
}
</style>
