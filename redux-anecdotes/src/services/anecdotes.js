import axios from 'axios'

const baseUrl = 'http://localhost:3001/anecdotes'

const getAll = async () => {
  const response = await axios.get(baseUrl)
  return response.data
}


// Päivitä anekdootin äänimäärä
const vote = async (id) => {
  const response = await axios.get(`${baseUrl}/${id}`)
  const anecdote = response.data
  const updatedAnecdote = { ...anecdote, votes: anecdote.votes + 1 }
  const putResponse = await axios.put(`${baseUrl}/${id}`, updatedAnecdote)
  return putResponse.data
}

// Päivitä anekdootin tärkeys
const toggleImportance = async (id) => {
  const response = await axios.get(`${baseUrl}/${id}`)
  const anecdote = response.data
  const updatedAnecdote = { ...anecdote, important: !anecdote.important }
  const putResponse = await axios.put(`${baseUrl}/${id}`, updatedAnecdote)
  return putResponse.data
}

// Tämä funktio luo uuden anekdootin backendissä ja palauttaa sen

const createNew = async (content) => {
    const object = { content, votes: 0, important: false }
    const response = await axios.post(baseUrl, object)
    return response.data
    }

export default { getAll, createNew, vote, toggleImportance }