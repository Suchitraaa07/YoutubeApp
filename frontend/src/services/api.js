import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1",
  withCredentials: true,
});

export function getApiError(error) {
  return error.response?.data?.message || error.message || "Something went wrong. Please try again.";
}

export const authApi = {
  login: (credentials) => api.post("/users/login", credentials),
  register: (formData) => api.post("/users/register", formData),
  logout: () => api.post("/users/logout"),
  currentUser: () => api.post("/users/getuser"),
};

export const videosApi = {
  list: () => api.get("/videos"),
  get: (videoId) => api.get(`/videos/${videoId}`),
  publish: (formData) => api.post("/videos", formData),
  update: (videoId, formData) => api.put(`/videos/${videoId}`, formData),
  remove: (videoId) => api.delete(`/videos/${videoId}`),
};

export const likesApi = {
  like: (videoId) => api.post(`/likes/${videoId}`),
  unlike: (videoId) => api.delete(`/likes/${videoId}`),
  likedVideos: () => api.get("/likes/likedVideos"),
  count: (videoId) => api.get(`/likes/${videoId}/likes`),
};

export const commentsApi = {
  list: (videoId) => api.get(`/comments/${videoId}`),
  add: (videoId, comment) => api.post(`/comments/${videoId}`, { comment }),
  remove: (commentId) => api.delete(`/comments/${commentId}`),
};

export const subscriptionsApi = {
  list: (channelId) => api.get(`/subscription/${channelId}`),
  subscribe: (channelId) => api.post(`/subscription/${channelId}`),
};

export const playlistsApi = {
  create: (title) => api.post("/playlist", { title }),
  get: (playlistId) => api.get(`/playlist/${playlistId}`),
  addVideo: (playlistId, videoId) => api.post(`/playlist/${playlistId}/${videoId}`),
  removeVideo: (playlistId, videoId) => api.delete(`/playlist/${playlistId}/${videoId}`),
};

export default api;
