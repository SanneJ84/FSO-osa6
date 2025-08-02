// Täällä määritellään, miten  tila muuttuu eri toimintoja suoritettaessa
import { createSlice } from '@reduxjs/toolkit'

// Luodaan createSlice, joka yhdistää action creatorit ja reducerin
// Tämä tekee koodista siistimpää ja helpommin hallittavaa

const filterSlice = createSlice({                                         // Luodaan slice nimeltä filter
  name: 'filter',
  initialState: '',                                                       // Alkuperäinen tila on tyhjä merkkijono
  reducers: {                                                             // Sisältää sliceen kuuluvat reducer-funktiot, jotka määrittelevät miten tila muuttuu eri actioneissa
    setFilter(state, action) {                                            // Tämä reducer käsittelee setFilter-actionin ja päivittää filtterin tilan
      return action.payload                                               // Palautetaan actionin payload, joka on uusi suodatin
    }
  }
})

export const { setFilter } = filterSlice.actions                          // Viedään setFilter action creator, jotta sitä voidaan käyttää komponenteissa
export default filterSlice.reducer                                        // Viedään reducer, jotta se voidaan yhdistää storeen