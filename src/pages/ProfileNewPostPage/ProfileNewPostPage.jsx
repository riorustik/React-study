import styles from './ProfileNewPostPage.module.css';
import {Btn} from "../../components/Btn/Btn.jsx";
import React from "react";

export const ProfileNewPostPage = ({funcAddNewPost, funcOnChangeTitle, valueTitle}) => {

    let newPostText = React.createRef()

    const addPost = () => {
        funcAddNewPost()
    }

    const onChangeTitle = () => {
        console.log(newPostText.current.value)
        funcOnChangeTitle(newPostText.current.value)
    }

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