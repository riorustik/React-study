import React from "react";
import styles from './ProfilePage.module.css'
import {Link} from "react-router";
import {MagneticCircle} from "../../components/MagneticCircle/MagneticCircle.jsx";
import {ProfileNewPostPage} from "../ProfileNewPostPage/ProfileNewPostPage.jsx";

export const ProfilePage = () => {
    return (
        <main className={styles.grid}>
            <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWGCTslIncFlbxIsomC7bzyUUJeorqpQSV6-5kpiPg86eLULS5SLwHAso&s=10'
                 alt='Аватар профиля'
                 className={`${styles.avatar} ${styles.circle}`}/>

            <div className={styles.nickname}>
                <h1 className={styles.name}>William James Dafoe</h1>
                <p className={styles.status}>Your face can be stone, but your mind has to be flexible</p>
            </div>

            <MagneticCircle href='/ProfilePostsPage' className={styles.posts}>
                <h1> POSTS </h1>
            </MagneticCircle>

            <MagneticCircle href='/ProfileNewPostPage' className={styles.addPost}>
                <h1> add post </h1>
            </MagneticCircle>

            <MagneticCircle href="#posts" className={styles.info}>
               <span>INFORMATION</span>
            </MagneticCircle>
        </main>
    )
}