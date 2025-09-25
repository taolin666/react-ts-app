import axios from 'axios'
import type{AxiosRequestConfig, AxiosResponse} from 'axios'
import store from '../stores';
import {message} from 'antd'
import { clearToken } from '../stores/modules/users';
import router from '../router'

const instance = axios.create({
    baseURL: 'http://api.h5ke.top/',
    timeout: 6000,
})
// 添加请求拦截器
instance.interceptors.request.use(function (config) {
    // 在发送请求之前做些什么
    if (config.headers) {
      config.headers.Authorization = store.getState().users.token
    }
    return config;
  }, function (error) {
    // 对请求错误做些什么
    return Promise.reject(error);
  });
// 添加响应拦截器
instance.interceptors.response.use(function (response) {
    // 对响应数据做点什么
    if (response.data.errmsg === 'token error') {
      message.error('token error')
      store.dispatch(clearToken())
      // store.commit('users/clearToken')
      setTimeout(() => {
        window.location.replace('/login')
      }, 1000)
    }
    else if(response.data.errmsg === 'error'){
      router.navigate('/500');
    }
    return response;
  }, function (error) {
    // 对响应错误做点什么
    return Promise.reject(error);
  });


  interface Data {
    [index: string]: unknown
  }

  interface Http {
    get:(url:string, data?:Data, config ?:AxiosRequestConfig) => Promise<AxiosResponse>
    put:(url:string, data?:Data, config ?:AxiosRequestConfig) => Promise<AxiosResponse>
    post:(url:string, data?:Data, config ?:AxiosRequestConfig) => Promise<AxiosResponse>
    patch:(url:string, data?:Data, config ?:AxiosRequestConfig) => Promise<AxiosResponse>
    delete:(url:string, data?:Data, config ?:AxiosRequestConfig) => Promise<AxiosResponse>
  }
  const http:Http = {
    get: (url, data,config) => {
        return instance.get(url, {
            params: data,
            ...config
        })
    },
    put: (url, data,config) => {
        return instance.put(url,data,config)
    },
    post: (url, data,config) => {
        return instance.post(url,data,config)
    },
    patch: (url, data,config) => {
        return instance.patch(url,data,config)
    },
    delete: (url, data,config) => {
        return instance.delete(url,{
          data,
          ...config
        })
    }
  }

  export default http
  