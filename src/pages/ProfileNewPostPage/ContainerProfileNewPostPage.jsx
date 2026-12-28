import React from "react";
import {addPostAction, changeTitleAction} from "../../Storage/reducerPost.js";
import {ProfileNewPostPage} from "./ProfileNewPostPage.jsx";

export const ContainerProfileNewPostPage = ({dispatch, valueTitle}) => {

    let stateValueTitle = valueTitle

    const addPost = () => dispatch(addPostAction())

    const onChangeTitle = (value) => dispatch(changeTitleAction(value))

    return <ProfileNewPostPage updateChangeTitle={onChangeTitle} updatePost={addPost} valueTitle={stateValueTitle}/>
}