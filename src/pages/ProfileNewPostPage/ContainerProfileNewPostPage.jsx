import React from "react";
import {addPostAction, changeTitleAction} from "../../Storage/reducerPost.js";
import {ProfileNewPostPage} from "./ProfileNewPostPage.jsx";
import {connect} from "react-redux";

const mapStateToProps = state => {
    return {
        valueTitle: state.profilePage.onChangeTitleText,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        updatePost: () => dispatch(addPostAction()), updateChangeTitle: (value) => dispatch(changeTitleAction(value)),
    }
}

export const ContainerProfileNewPostPage = connect(mapStateToProps, mapDispatchToProps)(ProfileNewPostPage)