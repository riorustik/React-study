import React from "react";
import {ProfilePage} from '../pages/ProfilePage/ProfilePage.jsx'
import {ProfilePostsPage} from "../pages/ProfilePostsPage/ProfilePostsPage.jsx";
import {MessagePage} from "../pages/MessagePage/MessagePage.jsx";
import {NavBar} from "./../components/NavBar/NavBar.jsx";
import {BrowserRouter, Route, Routes} from "react-router";
import {ProfileNewPostPage} from "../pages/ProfileNewPostPage/ProfileNewPostPage.jsx";
import {ContainerProfilePostsPage} from "../pages/ProfilePostsPage/ContainerProfilePostsPage.jsx";
import {ContainerProfileNewPostPage} from "../pages/ProfileNewPostPage/ContainerProfileNewPostPage.jsx";
import {ContainerMessagePage} from "../pages/MessagePage/ContainerMessagePage.jsx";

function App({state, dispatch}) {
    return (
        <BrowserRouter>
            <NavBar/>
            <Routes>
                <Route path='/'
                       element={<ProfilePage/>}/>
                <Route path='/ProfilePage'
                       element={<ProfilePage/>}/>
                <Route path='/MessagePage/:dialogId?'
                       element={<ContainerMessagePage state={state.messagePage}
                                             dispatch={dispatch}/>}/>
                <Route path='/ProfilePostsPage'
                       element={<ContainerProfilePostsPage posts={state.profilePage.posts}/>}/>
                <Route path='/ProfileNewPostPage'
                       element={<ContainerProfileNewPostPage dispatch={dispatch}
                                                    valueTitle={state.profilePage.onChangeTitleText}/>}/>
            </Routes>
        </BrowserRouter>
    )
}

export default App
