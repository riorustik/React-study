import React from "react";
import styles from './ProfilePostsPage.module.css'
import {PreviewPost} from '../../components/PreviewPost/PreviewPost.jsx'

export const ProfilePostsPage = () => {

    return (
        <main className={styles.grid}>
            <div className={styles.title}>
                <h1>
                    Posts
                </h1>
                <div className={`${styles.btn} ${styles.btnOne} `}>
                    <span>ADD POST</span>
                </div>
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