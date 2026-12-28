import React from "react";
import {ProfilePostsPage} from "./ProfilePostsPage.jsx";

export const ContainerProfilePostsPage = ({posts}) => {
    let statePosts = posts

    return <ProfilePostsPage posts={statePosts}/>
}