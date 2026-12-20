import styles from './DialogItem.module.css'
import {NavLink} from "react-router";
import React from "react";

export const DialogItem = ({name, img}) => {

    return (
        <li>
            <NavLink to='/MessagePage/dialog-1'
                     className={({isActive}) =>
                         isActive ? `${styles.link} ${styles.active}` : styles.link
                     }>
                <img src={img}
                     alt=""/>
                <span>{name}</span>
            </NavLink>
        </li>
    )
}