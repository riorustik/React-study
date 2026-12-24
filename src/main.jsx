import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './assets/Fonts.css'
import App from './App/App.jsx'
import {store} from "./Storage/reduxStore.js";


const root = createRoot(document.getElementById('root'))

export const render = (state) => {
    root.render(
        <StrictMode>
            <App state={state} dispatch={store.dispatch.bind(store)}/>
        </StrictMode>,
    )
}

render(store.getState());

store.subscribe(() => render(store.getState()));