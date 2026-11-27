import axios, { AxiosRequestHeaders } from 'axios';

// Базовый URL для API. При сборке подставляется из VUE_APP_API_URL (например, /api)
axios.defaults.baseURL = process.env.VUE_APP_API_URL;

class ApiService {

  // Мы убрали логику CSRF, так как на бэкенде нет /csrf/
  
  static async getHeaders(extra: {[name: string]: string} = {}): Promise<AxiosRequestHeaders> {
    // Просто возвращаем переданные заголовки (например, Content-Type)
    return Object.assign({}, extra);
  }

  static get(url: string, params?: any) {
    return axios.get(url, { params }).then(r => r.data);
  }

  static async post(url: string, data?: any) {
    return axios.post(url, data, { headers: await this.getHeaders() }).then(r => r.data);
  }

  static async put(url: string, data?: any) {
    return axios.put(url, data, { headers: await this.getHeaders() }).then(r => r.data);
  }

  static async delete(url: string, data?: any) {
    return axios.delete(url, { headers: await this.getHeaders(), data }).then(r => r.data);
  }
}

export default ApiService;