import React from "react";
import {ProfilePostsPage} from "./ProfilePostsPage.jsx";
import {connect} from "react-redux";

const mapStateToProps = state => {
    return {
        posts: state.profilePage.posts
    }
}

export const ContainerProfilePostsPage = connect(mapStateToProps)(ProfilePostsPage)