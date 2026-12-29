import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import './assets/Fonts.css'
import App from './App/App.jsx'
import {store} from "./Storage/reduxStore.js";
import {Provider} from "react-redux";
import {BrowserRouter} from "react-router";


const root = createRoot(document.getElementById('root'))

export const render = () => {
    root.render(
        <StrictMode>
            <BrowserRouter>
                <Provider store={store}>
                    <App/>
                </Provider>
            </BrowserRouter>
        </StrictMode>,
    )
}

render(store.getState());

store.subscribe(() => render(store.getState()));