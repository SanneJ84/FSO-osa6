// UseState ja useEffect eivät ole tarpeen tässä tiedostossa, koska
// notifikaatioiden tilanhallinta hoidetaan useReducer-hookilla ja Reactin Context API:lla.
// useReducer mahdollistaa tilan päivittämisen dispatch-funktiolla, ja Context jakaa tilan sekä dispatchin kaikille
// lapsikomponenteille ilman propseja tai erillisiä sivuvaikutuksia.

import { createContext, useReducer } from 'react'
import PropTypes from 'prop-types'

// Reducer-funktio: määrittelee miten notifikaatiotila muuttuu actionin perusteella
const notificationReducer = (state, action) => {
  switch (action.type) {
    case "SET_NOTIFICATION":
      // Asetetaan uusi notifikaatioviesti
      return action.payload
    case "CLEAR_NOTIFICATION":
      // Tyhjennetään notifikaatioviesti
      return ''
    default:
      return state
  }
}

// Luodaan uusi konteksti notifikaatioille
// Tämä konteksti mahdollistaa notifikaatioiden jakamisen eri komponenteissa ilman propsin läpivientiä
export const NotificationContext = createContext()

// Provider-komponentti: tarjoaa notifikaatiotilan ja dispatch-funktion lapsikomponenteille
export const NotificationContextProvider = ({ children }) => {
  // notification: nykyinen viesti, dispatch: funktio tilan muuttamiseen
  const [notification, dispatch] = useReducer(notificationReducer, '')

  return (
    // Tarjoaa contextin arvot (viesti ja dispatch) kaikille lapsikomponenteille
    <NotificationContext.Provider value={{ notification, dispatch }}>
      {children}
    </NotificationContext.Provider>
  )
}

NotificationContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
}