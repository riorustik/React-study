import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './assets/Fonts.css'
import App from './App/App.jsx'
import {store} from "./Storage/State.js";


const root = createRoot(document.getElementById('root'))

export const render = (state) => {
    root.render(
        <StrictMode>
            <App state={state} funcAddNewPost={store.addNewPost.bind(store)} funcOnChangeTitle={store.onChangeTitle.bind(store)}/>
        </StrictMode>,
    )
}

render(store.getState());

store.subscriber(render)