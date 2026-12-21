import styles from './ProfileNewPostPage.module.css';
import {Btn} from "../../components/Btn/Btn.jsx";

export const ProfileNewPostPage = () => {
    return (
        <main className={styles.main}>
            <div className={styles.header}>
                <input className={styles.input} placeholder='TITLE'></input>
                <Btn />
            </div>

            <textarea className={styles.textareaModern}></textarea>
        </main>
    )
}