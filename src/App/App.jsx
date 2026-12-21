import React from "react";
import {ProfilePage} from '../pages/ProfilePage/ProfilePage.jsx'
import {ProfilePostsPage} from "../pages/ProfilePostsPage/ProfilePostsPage.jsx";
import {MessagePage} from "../pages/MessagePage/MessagePage.jsx";
import {NavBar} from "./../components/NavBar/NavBar.jsx";
import {BrowserRouter, Route, Routes} from "react-router";

function App() {
    return (
        <BrowserRouter>
            <NavBar/>
            <Routes>
                <Route path='/ProfilePage'
                       element={<ProfilePage/>}/>
                <Route path='/MessagePage'
                       element={<MessagePage/>}/>
                <Route path="/MessagePage/:id"
                       element={<MessagePage/>}/>
                <Route path='/ProfilePostsPage'
                       element={<ProfilePostsPage/>}/>
            </Routes>
        </BrowserRouter>
    )
}

export default App
