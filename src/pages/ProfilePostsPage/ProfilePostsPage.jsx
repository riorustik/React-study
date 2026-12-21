import React from "react";
import styles from './ProfilePostsPage.module.css'
import {PreviewPost} from '../../components/PreviewPost/PreviewPost.jsx'
import {Link, NavLink} from "react-router";
import {ProfileNewPostPage} from "../ProfileNewPostPage/ProfileNewPostPage.jsx";
import {Btn} from "../../components/Btn/Btn.jsx";

export const ProfilePostsPage = () => {

    return (
        <main className={styles.grid}>
            <div className={styles.title}>
                <h1>
                    Posts
                </h1>
                <Btn href='/ProfileNewPostPage'/>
            </div>

            {/*<div>*/}
            {/*    <textarea></textarea>*/}
            {/*    <button>Add post</button>*/}
            {/*</div>*/}
            <PreviewPost className={styles.post}
                         title='post 1'/>
            <PreviewPost className={styles.post}
                         title='post 1'/>
            <PreviewPost className={styles.post}
                         title='post 2'/>
            <PreviewPost className={styles.post}
                         title='post 3'/>
            <PreviewPost className={styles.post}
                         title='post 3'/>
            <PreviewPost className={styles.post}
                         title='post 3'/>
            <PreviewPost className={styles.post}
                         title='post 3'/>
            <PreviewPost className={styles.post}
                         title='post 3'/>
        </main>
    )
}