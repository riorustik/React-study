import styles from './ProfilePage.module.css'
import userAvatar from './../../assets/avatar.jpg'

export const ProfilePage = () => {
    return (
        <main className={styles.grid}>
            {/* Круг 1: Главная аватарка (просто картинка) */}
            <img src={userAvatar}
                 alt='Аватар профиля'
                 className={`${styles.avatar} ${styles.circle}`}/>

            <div className={styles.nickname}>
                <h1 className={styles.name}>Rustamushka</h1>
                <p className={styles.status}>Saratov</p>
            </div>

            <a href="#posts"
               className={`${styles.posts} ${styles.circle}`}>
                <h1> POSTS </h1>
            </a>

            <a href="#posts"
               className={`${styles.info} ${styles.circle}`}>
                <span className="material-symbols-outlined">INFORMATION</span>
            </a>
        </main>
    )
}