"use client"
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { PropsWithChildren } from "react";
import { Provider } from "react-redux";

const slice1 = createSlice({
  name: 'slice1',
  initialState: false, reducers: {
    toggle: (state) => {
      return !state
    }
  }
})

export const { toggle } = slice1.actions

const store = configureStore({
  reducer: {
    slice1: slice1.reducer
  }
})

export default function ReduxWrapper({ children }: PropsWithChildren) {
  return (<Provider children={children} store={store} />)
}


export type Appdispatch = typeof store.dispatch
export type appstate = ReturnType<typeof store.getState>
