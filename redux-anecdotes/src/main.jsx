import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import App from './App'
import store from './store'
import anecdoteService from './services/anecdotes'
import { setAnecdotes } from './reducers/anecdoteReducer'


// Alustetaan Redux store ja haetaan anekdootit palvelimelta
anecdoteService.getAll().then(anecdotes => {                              // Haetaan kaikki anekdootit palvelimelta
  store.dispatch(setAnecdotes(anecdotes))                                 // Lähetetään anekdootit Redux-tilaan
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
)