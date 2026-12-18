import React from "react";
import styles from "./NavBar.module.css";
import {Link} from "react-router";
import {ProfilePage} from "../../pages/ProfilePage/ProfilePage.jsx";
import {MessagePage} from "../../pages/MessagePage/MessagePage.jsx";

export const NavBar = () => {
    return (
        <nav className={styles.nav}>
            <Link to="/ProfilePage"
                  className={`${styles.navLink}`}><i className="fa-solid fa-house"></i></Link>
            <Link to="/MessagePage"
                  className={styles.navLink}><i className="fa-solid fa-comments"></i></Link>
            <Link to="News"
                  className={styles.navLink}><i className="fa-solid fa-newspaper"></i></Link>
            <Link to="Music"
                  className={styles.navLink}><i className="fa-solid fa-headphones"></i></Link>
            <Link to="Settings"
                  className={styles.navLink}><i className="fa-solid fa-gear"></i></Link>
        </nav>
    )
}