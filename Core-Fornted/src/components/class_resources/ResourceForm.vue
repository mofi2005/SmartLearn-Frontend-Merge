<template>
  <div class="resource-form">
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="120px"
      label-position="top"
    >
      <!-- 关联课程（只读） -->
      <el-form-item label="关联课程">
        <div class="course-inline">
          <el-tag type="success" class="course-tag">
            {{ currentCourseName }}
          </el-tag>
        </div>
      </el-form-item>

      <!-- 资源名称 -->
      <el-form-item label="资源名称" prop="name">
        <el-input v-model="form.name" placeholder="输入资源名称" clearable />
      </el-form-item>

      <!-- 资源类型 -->
      <el-form-item label="资源类型" prop="type">
        <el-select v-model="form.type" placeholder="选择资源类型" :disabled="!!resource">
          <el-option label="PDF文档" value="pdf" />
          <el-option label="PPT演示稿" value="ppt" />
          <el-option label="视频文件" value="video" />
          <el-option label="Word文档" value="doc" />
        </el-select>

        <div v-if="resource" class="type-disabled-hint">
          <el-icon><InfoFilled /></el-icon>
          <span>资源类型不可更改</span>
        </div>
      </el-form-item>

      <!-- 文件上传（仅新增时） -->
      <el-form-item v-if="!resource" label="选择文件" prop="file">
        <el-upload
          class="upload-demo"
          drag
          :limit="1"
          :auto-upload="false"
          :on-change="handleFileChange"
        >
          <el-icon class="el-icon--upload"><UploadFilled /></el-icon>
          <div class="el-upload__text">
            将文件拖到此处，或<em>点击上传</em>
          </div>
          <template #tip>
            <div class="el-upload__tip">支持 PDF / PPT / Word / MP4，最大 100MB</div>
          </template>
        </el-upload>
      </el-form-item>

      <!-- 资源描述 -->
      <el-form-item label="资源描述" prop="description">
        <el-input
          v-model="form.description"
          type="textarea"
          :rows="3"
          placeholder="输入资源描述（可选）"
        />
      </el-form-item>

      <!-- 操作按钮 -->
      <el-form-item>
        <div class="form-actions">
          <el-button type="primary" @click="submitForm">
            {{ resource ? "保存修改" : "上传资源" }}
          </el-button>
          <el-button @click="$emit('cancel')">取消</el-button>
        </div>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from "vue";
import { UploadFilled, InfoFilled } from "@element-plus/icons-vue";
import type { Resource, ResourceType } from "@/types/resource";
import type { Course } from "@/types/course";
import { ElNotification } from "element-plus";

const props = defineProps({
  resource: { type: Object as () => Resource | null, default: null },
  courses: { type: Array as () => Course[], default: () => [] },
  courseId: { type: Number, required: true },
});

const emit = defineEmits(["submit", "cancel"]);

// 当前课程名
const currentCourseName = computed(() => {
  const course = props.courses.find((c) => c.courseId === form.courseId);
  return course ? course.name : "未知课程";
});

// 表单内容
const form = reactive({
  courseId: props.resource?.courseId || props.courseId,
  name: props.resource?.name || "",
  type: (props.resource?.type as ResourceType) || ("" as ResourceType),
  file: null as File | null,
  description: props.resource?.description || "",
});

// 表单校验
const rules = reactive({
  name: [
    { required: true, message: "请输入资源名称", trigger: "blur" },
    { min: 2, max: 50, message: "长度 2～50 字符", trigger: "blur" },
  ],
  type: [{ required: true, message: "请选择资源类型", trigger: "change" }],
  file: props.resource ? [] : [{ required: true, message: "请上传文件" }],
});

// 文件选择
const handleFileChange = (file: any) => {
  form.file = file.raw;
};

// 提交
const submitForm = () => {
  const data = { ...form };

  // 编辑模式
  if (props.resource) {
    emit("submit", {
      name: form.name,
      description: form.description,
      courseId: props.resource.courseId,
    });
  } else {
    // 上传模式
    if (!form.file) {
      ElNotification.error("请选择资源文件");
      return;
    }

    emit("submit", {
      ...form,
      file: form.file,
    });
  }
};

// Watch 处理编辑变化
watch(
  () => props.resource,
  (newResource) => {
    if (newResource) {
      form.name = newResource.name;
      form.type = newResource.type as ResourceType;
      form.description = newResource.description || "";
      form.courseId = newResource.courseId;
    } else {
      form.courseId = props.courseId;
    }
  },
  { immediate: true }
);
</script>

<style scoped>
/* 样式与你原来一致，我已保留 */
.course-inline {
  display: flex;
  align-items: center;
  gap: 12px;
}
.course-tag {
  font-size: 14px;
  padding: 4px 10px;
}
.resource-form {
  max-width: 700px;
  margin: 0 auto;
  padding: 20px;
}
.kp-tag {
  margin-top: 4px;
}
.form-actions {
  text-align: right;
}
.type-disabled-hint {
  margin-top: 4px;
  font-size: 12px;
  color: #909399;
  display: flex;
  align-items: center;
}
.upload-demo {
  width: 100%;          /* 让上传区域和输入框同宽 */
  display: block;
}

.upload-demo .el-upload-dragger {
  width: 100%;          /* 撑满容器 */
  height: 180px;        /* 高度更大，看起来更美观 */
}
</style>
