import styles from './ProfileNewPostPage.module.css';
import {Btn} from "../../components/Btn/Btn.jsx";
import React from "react";
import {addPostAction, changeTitleAction} from "../../Storage/reducerPost.js";

export const ProfileNewPostPage = ({dispatch, valueTitle}) => {

    const addPost = () => dispatch(addPostAction())

    const onChangeTitle = (event) => dispatch(changeTitleAction(event.currentTarget.value))

    return (
        <main className={styles.main}>
            <div className={styles.header}>
                <input onChange={onChangeTitle} className={styles.input}  value={valueTitle} placeholder='TITLE'></input>
                <Btn onClick={addPost}/>
            </div>

            <textarea className={styles.textareaModern} />
        </main>
    )
}