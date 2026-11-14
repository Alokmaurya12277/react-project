import axios from "axios";


const api = axios.create({
    baseURL : "https://eventsphere-server-mfdb.onrender.com"
})


api.interceptors.request.use(
    (req)=>{
        req.headers.token = "pw earner"
        return req
    },
    (error) => {})


api.interceptors.request.use(
    (responce)=>{
        return responce.data.data
    },
    (error) => {})

export default api;