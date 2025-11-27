import axios from 'axios'
import type { VideoRecommendation } from '@/types/video'

// 基础地址建议包含 /api
const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

export const VideoRecommendationService = {
  // 获取个性化推荐
  async getPersonalizedRecommendations(studentId: number): Promise<VideoRecommendation[]> {
    const response = await axios.get<VideoRecommendation[]>(
      `${API_BASE}/recommendations/videos/personalized/${studentId}`
    )
    return response.data
  },

  // 获取回放推荐
  async getReplayRecommendations(studentId: number): Promise<VideoRecommendation[]> {
    const response = await axios.get<VideoRecommendation[]>(
      `${API_BASE}/recommendations/videos/replay/${studentId}`
    )
    return response.data
  }
}
