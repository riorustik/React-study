import React from "react";
import styles from './ProfilePostPage.module.css'
import {Post} from '../../components/Post/Post.jsx'

export const ProfilePostPage = () => {

    return (
        <main className={styles.grid}>
            <div className={styles.title}>
                <h1>
                    Posts
                </h1>
            </div>
            {/*<div>*/}
            {/*    <textarea></textarea>*/}
            {/*    <button>Add post</button>*/}
            {/*</div>*/}
            <Post className={styles.post}
                  title='post 1'/>
            <Post className={styles.post}
                  title='post 1'/>
            <Post className={styles.post}
                  title='post 2'/>
            <Post className={styles.post}
                  title='post 3'/>
            <Post className={styles.post}
                  title='post 3'/>
            <Post className={styles.post}
                  title='post 3'/>
            <Post className={styles.post}
                  title='post 3'/>
            <Post className={styles.post}
                  title='post 3'/>
        </main>
    )
}