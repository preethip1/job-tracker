import axios from 'axios'

const API = 'http://localhost:4000/jobs'

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`
  }
})

export const getJobs = () => axios.get(API, authHeader())
export const createJob = (data) => axios.post(API, data, authHeader())
export const updateJob = (id, data) => axios.put(`${API}/${id}`, data, authHeader())
export const deleteJob = (id) => axios.delete(`${API}/${id}`, authHeader())