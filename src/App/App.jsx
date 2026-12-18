import React from "react";
import './App.css'
import {ProfilePage} from '../pages/ProfilePage/ProfilePage.jsx'
import {ProfilePostPage} from "../pages/ProfilePostsPage/ProfilePostPage.jsx";
import {MessagePage} from "../pages/MessagePage/MessagePage.jsx";
import {NavBar} from "./../components/NavBar/NavBar.jsx";
import {BrowserRouter, Route, Routes} from "react-router";

function App() {
    return (
            <BrowserRouter>
                <NavBar/>
                <Routes>
                    <Route path='/ProfilePage' element={<ProfilePage/>}/>
                    <Route path='/MessagePage' element={<MessagePage/>}/>
                    <Route path='/ProfilePostPage' element={<ProfilePostPage/>}/>
                </Routes>
            </BrowserRouter>
    // <ProfilePage />
    // {/*<ProfilePostPage />*/}
    // <MessagePage />
)
}

export default App
