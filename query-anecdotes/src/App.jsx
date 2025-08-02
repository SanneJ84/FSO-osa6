import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getAnecdotes, voteAnecdote } from './services/request'
import { NotificationContext } from './components/NotificationContext'
import { useContext } from 'react'

const App = () => {
  // Haetaan dispatch-funktio notifikaatiokontekstista
  const { dispatch } = useContext(NotificationContext)
  // React Query client mahdollistaa välimuistin päivityksen
  const queryClient = useQueryClient()

  // Määritellään mutaatio anekdootin äänestämistä varten
  const updateAnecdoteMutation = useMutation({
    mutationFn: voteAnecdote,
    // Onnistuneen äänestyksen jälkeen päivitetään välimuisti ja näytetään notifikaatio
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['anecdotes'] })
    }
  })

  // Äänestysfunktio: päivittää anekdootin äänestystuloksen ja näyttää notifikaation
  // dispatch-funktio päivittää notifikaation tilan 
  const handleVote = (anecdote) => {
    updateAnecdoteMutation.mutate(anecdote)
    dispatch({ type: 'SET_NOTIFICATION', payload: `you voted '${anecdote.content}'` })
    setTimeout(() => {
      dispatch({ type: 'CLEAR_NOTIFICATION' })
    }, 5000)
  }

  // Haetaan anekdootit palvelimelta React Queryn avulla
  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: getAnecdotes,
    retry: false,
  })

  // Näytetään lataus- ja virheilmoitukset
  if (result.isLoading) {
    return <div>loading data...</div>
  }

  if (result.isError) {
    return <div>anecdote service not available due to problems in server</div>
  }

  // Tallennetaan anekdootit muuttujaan
  const anecdotes = result.data

  return (
      <div>
        <h3>Anecdote app</h3>
        <Notification />
        <AnecdoteForm />
        {anecdotes.map(anecdote =>
          <div key={anecdote.id}>
            <div>
              {anecdote.content}
            </div>
            <div>
              has {anecdote.votes}
              <button onClick={() => handleVote(anecdote)}>vote</button>
            </div>
          </div>
        )}
      </div>
  )
}

export default App