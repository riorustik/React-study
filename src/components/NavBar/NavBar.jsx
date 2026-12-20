import React from "react";
import styles from "./NavBar.module.css";
import {Link, NavLink} from "react-router";
import {ProfilePage} from "../../pages/ProfilePage/ProfilePage.jsx";
import {MessagePage} from "../../pages/MessagePage/MessagePage.jsx";

export const NavBar = () => {
    return (
        <nav className={styles.nav}>
            <NavLink to="/ProfilePage"
                  className={`${styles.navLink}`}><i className="fa-solid fa-house"></i></NavLink>
            <NavLink to="/MessagePage"
                  className={styles.navLink}><i className="fa-solid fa-comments"></i></NavLink>
            <NavLink to="News"
                  className={styles.navLink}><i className="fa-solid fa-newspaper"></i></NavLink>
            <NavLink to="Music"
                  className={styles.navLink}><i className="fa-solid fa-headphones"></i></NavLink>
            <NavLink to="Settings"
                  className={styles.navLink}><i className="fa-solid fa-gear"></i></NavLink>
        </nav>
    )
}