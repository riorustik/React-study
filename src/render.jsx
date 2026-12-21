import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './assets/Fonts.css'
import App from './App/App.jsx'


export const render = (state, addNewPost) => {
    createRoot(document.getElementById('root')).render(
        <StrictMode>
            <App state={state} funcAddNewPost={addNewPost}/>
        </StrictMode>,
    )
}