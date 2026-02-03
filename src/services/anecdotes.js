import axios from 'axios'

const baseUrl = 'http://localhost:3001/anecdotes'

const getAll = async () => {
  const response = await axios.get(baseUrl)
  return response.data
}

const postOne = async (data) => {
  return await axios.post(baseUrl, data)
}

const vote = async (id) => {
  const result = await axios.get(`${baseUrl}/${id}`)
  let anecdoteObject = result.data
  anecdoteObject.votes = anecdoteObject.votes + 1
  const res = await axios.put(`${baseUrl}/${id}`, anecdoteObject)
  return res
}

export default { getAll, postOne, vote }