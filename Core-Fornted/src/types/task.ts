// 任务类型
export enum TaskType {
  HOMEWORK = 'HOMEWORK',
  QUIZ = 'QUIZ',
  REPORT = 'REPORT',
}

// 任务响应
export interface TaskResponse {
  id: number
  courseId: number
  courseName?: string
  title: string
  description?: string
  type: TaskType
  quizId?: number | null
  dueDate?: string | null
  createdAt: string
  expired: boolean
  submitted: boolean
}

// 任务详情响应
export interface TaskDetailResponse {
  id: number
  title: string
  coursename: string
  description: string
  type: string
  dueDate: string
  expired: boolean
  submitted: boolean
  resources: TaskResourceResponse[]
  grade?: number | null
  feedback?: string | null
}

// 任务资源响应
export interface TaskResourceResponse {
  id: number
  name: string
  fileType?: string | null
  filePath: string
  uploadDate: string
  uploaderId?: number | null
}

// 提交作业请求
export interface SubmitHomeworkRequest {
  taskId: number
  studentId: number
  content: string
}

// 提交报告请求
export interface SubmitReportRequest {
  taskId: number
  studentId: number
  files: File[]
}

// 任务知识点关联相关类型
export interface TaskKnowledgePointRecommendation {
  id: number
  taskId: number
  courseId: number
  kpId: number
  name: string
  score?: number
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED'
  createdAt?: string
}

export interface TaskKnowledgePointAssociation {
  id: number
  taskId: number
  knowledgePointId: number
  knowledgePointName: string
  createdAt: string
}

export interface TaskKnowledgePointBindRequest {
  taskId: number
  kpIds: number[]
}

// 在 TaskResponse 接口中添加知识点关联字段
export interface TaskResponse {
  id: number
  courseId: number
  courseName?: string
  title: string
  description?: string
  type: TaskType
  quizId?: number | null
  dueDate?: string | null
  createdAt: string
  expired: boolean
  submitted: boolean
  knowledgePoints?: TaskKnowledgePointAssociation[] // 新增：关联的知识点
  quizDetail?: QuizDetailResponse // 确保这个字段存在
}