// Tämä määrittelee miten sovelluksen tila muuttuu kun erilaisia toimintoja suoritetaan
// Tila sisältää kolme laskuria: good, ok ja bad

const initialState = {
  good: 0,
  ok: 0,
  bad: 0
}

const counterReducer = (state = initialState, action) => {
  console.log(action)
  switch (action.type) {
    case 'GOOD':
      return { ...state, good: state.good + 1 }
    case 'OK':
      return { ...state, ok: state.ok + 1 }
    case 'BAD':
      return { ...state, bad: state.bad + 1 }
    case 'RESET':
      return initialState // Palautetaan alkuperäinen tila
    default:
      return state
  }
}

export default counterReducer