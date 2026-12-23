import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './assets/Fonts.css'
import App from './App/App.jsx'
import {onChangeTitle, addNewPost, state, subscriber} from "./Storage/State.js";


const root = createRoot(document.getElementById('root'))

export const render = (state) => {
    root.render(
        <StrictMode>
            <App state={state} funcAddNewPost={addNewPost} funcOnChangeTitle={onChangeTitle}/>
        </StrictMode>,
    )
}

render(state);

subscriber(render)