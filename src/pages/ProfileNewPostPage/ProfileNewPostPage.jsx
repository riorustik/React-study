import styles from './ProfileNewPostPage.module.css';
import {Btn} from "../../components/Btn/Btn.jsx";
import React from "react";

export const ProfileNewPostPage = ({funcAddNewPost}) => {

    let newPostText = React.createRef()

    const addPost = () => {
        funcAddNewPost({
            title: newPostText.current.value
        })
    }

    return (
        <main className={styles.main}>
            <div className={styles.header}>
                <input ref={newPostText}  className={styles.input} placeholder='TITLE'></input>
                <Btn onClick={addPost}/>
            </div>

            <textarea className={styles.textareaModern}></textarea>
        </main>
    )
}