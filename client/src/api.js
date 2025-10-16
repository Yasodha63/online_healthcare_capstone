import axios from 'axios';
const instance = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '',
});
instance.interceptors.request.use(cfg=>{
  const token = localStorage.getItem('token');
  if(token) cfg.headers.Authorization = 'Bearer '+token;
  return cfg;
});
export default instance;
