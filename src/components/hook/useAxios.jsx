import axios from "axios"


const axiosinstance = axios.create({
  baseURL:'http://localhost:3000'
})

const useAxos = () => {
  return axiosinstance
}

export default useAxos;