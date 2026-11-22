import { createSlice } from "@reduxjs/toolkit";

const favoriteSlice = createSlice({
    name: "favorites",
    initialState: {
        items: JSON.parse(localStorage.getItem("eventsphere-favorites")) || []
    },
    reducers: {
        toggalFavorites(state, action) {
            const event = action.payload
            const isEventExist = state.items.find(
                (e) => (e.id || e._id) === (event.id || event._id))
            if (isEventExist) {
                state.items = state.items.filter((e) =>
                    (e.id || e._id) !== (event.id || event._id)
                )
            } else {
                state.items.push(event)
            }
            localStorage.setItem("eventsphere-favorites",
                JSON.stringify(state.items))
        },

        removeFavorites(state) { },
        clearFavorites(state) {
            state.items = []
            localStorage.clear("eventsphere-favorites")
        }

    }
})

export const { toggalFavorites, removeFavorites, clearFavorites } =
    favoriteSlice.actions

export default favoriteSlice.reducer