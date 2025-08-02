// Komponentti uuden anekdootin luomiseen
// Käyttää React Queryn useMutation hookia anekdootin luomiseen ja contextia notifikaatioihin

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createAnecdote } from '../services/request'
import { useContext } from 'react'
import { NotificationContext } from './NotificationContext'
import React from 'react'

const AnecdoteForm = () => {
  // Haetaan dispatch-funktio notifikaatiokontekstista
  const { dispatch } = useContext(NotificationContext)
  // React Query client mahdollistaa välimuistin päivityksen
  const queryClient = useQueryClient()
  // Määritellään mutaatio uuden anekdootin luomista varten
  const newAnecdoteMutation = useMutation({
    mutationFn: createAnecdote,
    // Onnistuneen lisäyksen jälkeen päivitetään välimuisti ja näytetään notifikaatio
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['anecdotes'] })
      dispatch({ type: 'SET_NOTIFICATION', payload: `you created '${contentRef.current}'` })
      setTimeout(() => {
        dispatch({ type: 'CLEAR_NOTIFICATION' })
      }, 5000)
    },
    // Virheen sattuessa näytetään virheilmoitus notifikaatio
    onError: (error) => {
      dispatch({ type: 'SET_NOTIFICATION', payload: error.response?.data?.error || 'anecdote creation failed' })
      setTimeout(() => {
        dispatch({ type: 'CLEAR_NOTIFICATION' })
      }, 5000)
    }
  })
  
  // Ref tallentaa viimeksi lisätyn anekdootin sisällön notifikaatiota varten
  const contentRef = React.useRef('')

  // Lomakkeen lähetysfunktio
  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    contentRef.current = content                                              // Tallennetaan sisältö refiin notifikaatiota varten
    event.target.anecdote.value = ''
    newAnecdoteMutation.mutate({ content, votes: 0 })
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name='anecdote' />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm