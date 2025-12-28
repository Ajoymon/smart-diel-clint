import axios from "axios"
import useAuth from "./useAuth"
import { useEffect } from "react";


const instance = axios.create({
  baseURL:'http://localhost:3000'
})

const useAxoisSecure = () => {
  const {user } = useAuth();

  useEffect(() => {
  const requestinterceptor =  instance.interceptors.request.use((config) => {
    console.log(config)
    config.headers.Authorization =`Bearea ${user.accessToken}`
    return config;
  })
    // Response interceptors
    instance.interceptors.response.use(res => {
      return res;
    }, err => {
      console.log('error insid the interceptor',err)
    })
    return () => {
      instance.interceptors.request.eject(requestinterceptor)
    }
 },[user])
  
}

export default useAxoisSecure;