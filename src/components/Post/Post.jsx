import React from "react";
import styles from './Post.module.css'

export const Post = ({title}) => {
    return (
        <div>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-RVjMDQbkP-luNRQbxaG0JoE3BsAgK7csRs1Qv36y_KnsW98b8b1m8kE&s=10"
                 alt=""
                className={styles.post}/>
            <h3>{title}</h3>
        </div>
    )
}