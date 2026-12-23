import React from "react";
import {ProfilePage} from '../pages/ProfilePage/ProfilePage.jsx'
import {ProfilePostsPage} from "../pages/ProfilePostsPage/ProfilePostsPage.jsx";
import {MessagePage} from "../pages/MessagePage/MessagePage.jsx";
import {NavBar} from "./../components/NavBar/NavBar.jsx";
import {BrowserRouter, Route, Routes} from "react-router";
import {ProfileNewPostPage} from "../pages/ProfileNewPostPage/ProfileNewPostPage.jsx";
import {onChangeTitle} from "../Storage/State.js";

function App({state, funcAddNewPost, funcOnChangeTitle}) {
    return (
        <BrowserRouter>
            <NavBar/>
            <Routes>
                <Route path='/'
                       element={<ProfilePage/>}/>
                <Route path='/ProfilePage'
                       element={<ProfilePage/>}/>
                <Route path='/MessagePage/:dialogId?'
                       element={<MessagePage dialogsUser={state.messagePage.dialogsUser}
                                             messagesData={state.messagePage.messagesData}/>}/>
                {/*<Route path="/MessagePage/:id"*/}
                {/*       element={<MessagePage dialogsUser={state.dialogsUser} messagesData={state.messagesData}/>}/>*/}
                <Route path='/ProfilePostsPage'
                       element={<ProfilePostsPage posts={state.profilePage.posts}/>}/>
                <Route path='/ProfileNewPostPage'
                       element={<ProfileNewPostPage funcAddNewPost={funcAddNewPost}
                                                    funcOnChangeTitle={funcOnChangeTitle}
                                                    valueTitle={state.profilePage.onChangeTitleText}/>}/>
            </Routes>
        </BrowserRouter>
    )
}

export default App
