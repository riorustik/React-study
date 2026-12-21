import styles from './Btn.module.css'
import {NavLink} from "react-router";


export const Btn = ({href}) => {
    return (
        <NavLink to={href}
                 className={`${styles.btn} ${styles.btnOne} `}>
            <span>ADD POST</span>
        </NavLink>
    )
}