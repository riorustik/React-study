import React from "react";
import styles from './ProfilePostsPage.module.css'
import {PreviewPost} from '../../components/PreviewPost/PreviewPost.jsx'
import {Link, NavLink} from "react-router";
import {ProfileNewPostPage} from "../ProfileNewPostPage/ProfileNewPostPage.jsx";
import {Btn} from "../../components/Btn/Btn.jsx";

export const ProfilePostsPage = ({posts}) => {

    return (
        <main className={styles.grid}>
            <div className={styles.title}>
                <h1>
                    Posts
                </h1>
                <Btn href='/ProfileNewPostPage'/>
            </div>
            {posts.map(item => <PreviewPost title={item.title}
                                            key={item.id}
                                            img={item.img}
                                            description={item.description}/>)}

            {/*<PreviewPost className={styles.post}*/}
            {/*             title='post 1'/>*/}
            {/*<PreviewPost className={styles.post}*/}
            {/*             title='post 2'/>*/}
            {/*<PreviewPost className={styles.post}*/}
            {/*             title='post 3'/>*/}
            {/*<PreviewPost className={styles.post}*/}
            {/*             title='post 3'/>*/}
            {/*<PreviewPost className={styles.post}*/}
            {/*             title='post 3'/>*/}
            {/*<PreviewPost className={styles.post}*/}
            {/*             title='post 3'/>*/}
            {/*<PreviewPost className={styles.post}*/}
            {/*             title='post 3'/>*/}
        </main>
    )
}