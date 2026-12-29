import React from "react";
import {ProfilePage} from '../pages/ProfilePage/ProfilePage.jsx'
import {NavBar} from "./../components/NavBar/NavBar.jsx";
import {Route, Routes} from "react-router";
import {ContainerProfilePostsPage} from "../pages/ProfilePostsPage/ContainerProfilePostsPage.jsx";
import {ContainerProfileNewPostPage} from "../pages/ProfileNewPostPage/ContainerProfileNewPostPage.jsx";
import {ContainerMessagePage} from "../pages/MessagePage/ContainerMessagePage.jsx";

function App() {
    return (
        <>
            <NavBar/>
            <Routes>
                <Route path='/'
                       element={<ProfilePage/>}/>
                <Route path='/ProfilePage'
                       element={<ProfilePage/>}/>
                <Route path='/MessagePage/:dialogId?'
                       element={<ContainerMessagePage/>}/>
                <Route path='/ProfilePostsPage'
                       element={<ContainerProfilePostsPage/>}/>
                <Route path='/ProfileNewPostPage'
                       element={<ContainerProfileNewPostPage/>}/>
            </Routes>
        </>
    )
}

export default App
