import styles from './Btn.module.css'
import {NavLink} from "react-router";

export const Btn = ({href, onClick}) => {

    if (href) {
        return (
            <NavLink to={href}
                     className={`${styles.btn} ${styles.btnOne} `}>
                <span>ADD POST</span>
            </NavLink>
        )
    }
    return (
        <button type='button' onClick={onClick} id='btn-publish-post'
            className={`${styles.btn} ${styles.btnOne} `}>
            <span>publish</span>
        </button>
    );
}