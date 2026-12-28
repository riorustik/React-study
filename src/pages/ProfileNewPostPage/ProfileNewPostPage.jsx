import styles from './ProfileNewPostPage.module.css';
import {Btn} from "../../components/Btn/Btn.jsx";
import React from "react";

export const ProfileNewPostPage = ({updateChangeTitle, updatePost, valueTitle}) => {

    const addPost = () => updatePost()

    const onChangeTitle = (event) => updateChangeTitle(event.currentTarget.value)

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