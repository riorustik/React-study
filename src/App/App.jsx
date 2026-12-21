import React from "react";
import {ProfilePage} from '../pages/ProfilePage/ProfilePage.jsx'
import {ProfilePostsPage} from "../pages/ProfilePostsPage/ProfilePostsPage.jsx";
import {MessagePage} from "../pages/MessagePage/MessagePage.jsx";
import {NavBar} from "./../components/NavBar/NavBar.jsx";
import {BrowserRouter, Route, Routes} from "react-router";

function App({state}) {
    return (
        <BrowserRouter>
            <NavBar/>
            <Routes>
                <Route path='/ProfilePage'
                       element={<ProfilePage/>}/>
                <Route path='/MessagePage/:dialogId?'
                       element={<MessagePage dialogsUser={state.dialogsUser} messagesData={state.messagesData}/>}/>
                {/*<Route path="/MessagePage/:id"*/}
                {/*       element={<MessagePage dialogsUser={state.dialogsUser} messagesData={state.messagesData}/>}/>*/}
                <Route path='/ProfilePostsPage'
                       element={<ProfilePostsPage/>}/>
            </Routes>
        </BrowserRouter>
    )
}

export default App
