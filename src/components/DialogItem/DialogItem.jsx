import styles from './DialogItem.module.css'
import {NavLink} from "react-router";
import React from "react";

export const DialogItem = ({id, name, img}) => {

    return (
        <li>
            <NavLink to={`/MessagePage/dialog-${id}`}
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