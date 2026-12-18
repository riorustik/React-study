import './ProfilePage.css'
import userAvatar from './../../assets/avatar.jpg'

export const ProfilePage = () => {
    return (
        <main className="profile-grid">
            {/* Круг 1: Главная аватарка (просто картинка) */}
            <img src={userAvatar}
                 alt='Аватар профиля'
                 className='profile__circle profile__circle_type_avatar' />

            <div className="profile__user-info">
                <h1 className="profile__name">Rustamushka</h1>
                <p className="profile__status">Saratov</p>
            </div>

            <a href="#posts"
               className={'profile__circle profile__circle_type_posts'}>
                <h1> POSTS </h1>
            </a>

            <a href="#posts"
               className='profile__circle profile__circle_type_info'>
                <span className="material-symbols-outlined">INFORMATION</span>
            </a>



        </main>
    )
}