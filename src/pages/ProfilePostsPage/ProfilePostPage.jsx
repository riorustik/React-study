import React from "react";
import styles from './ProfilePostPage.module.css'
import {Post} from '../../components/Post/Post.jsx'

export const ProfilePostPage = () => {

    return (
        <div>
            <h1 className={styles.title}>
                My Posts
            </h1>
            <div>
                <textarea></textarea>
                <button>Add post</button>
            </div>
            <Post title='post 1'/>
            <Post title='post 2'/>
            <Post title='post 3'/>
            <Post title='post 4'/>

        </div>
    )
}