import React from "react";
import styles from './PreviewPost.module.css'
import {Link, NavLink} from "react-router";

function descriptionString(str) {
    if (str.trim().length === 0) return '...';
    let index = str.substring(0, 200).split('').indexOf('.');
    return index > -1 ? str.substring(0, index + 1) : '...';
}

export const PreviewPost = ({title, description, img, date}) => {
    return (
        <div className={styles.main}>
            <h4>{date}</h4>
            <h3>{title}</h3>
            <img src={img}
                 alt=""
                 className={styles.post}/>
            {/*<hr/>*/}
            {/*<p>{description}</p>*/}
            <NavLink href=""
                     className={styles.linkMore}>Read more</NavLink>
        </div>
    )
}