import styles from './ProfileNewPostPage.module.css';
import {Btn} from "../../components/Btn/Btn.jsx";
import React from "react";
import {addPostAction, changeTitleAction} from "../../Storage/State.js";

export const ProfileNewPostPage = ({dispatch, valueTitle}) => {

    let newPostText = React.createRef()

    const addPost = () => dispatch(addPostAction())

    const onChangeTitle = () => dispatch(changeTitleAction(newPostText.current.value))

    return (
        <main className={styles.main}>
            <div className={styles.header}>
                <input onChange={onChangeTitle} ref={newPostText} className={styles.input}  value={valueTitle} placeholder='TITLE'></input>
                <Btn onClick={addPost}/>
            </div>

            <textarea className={styles.textareaModern} />
        </main>
    )
}