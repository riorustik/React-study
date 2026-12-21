import React from "react";
import styles from './PreviewPost.module.css'
import {Link, NavLink} from "react-router";


let str = 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores, quae, sunt. Beatae deleniti expedita facilis impedit incidunt maiores minus nulla, repellendus sapiente. Ad blanditiis eum magnam molestiae, mollitia officiis quo!'

function descriptionString (str) {
    if(str.trim().length === 0) return '...';
    let index = str.substring(0, 200).split('').indexOf('.');
    return index > -1 ? str.substring(0, index+1) : '...';

}

export const PreviewPost = ({title}) => {
    return (
        <div className={styles.main}>
            <h4>24 jule</h4>
            <h3>{title}</h3>
            <img src="https://live.staticflickr.com/8320/7930548534_483586062a_b.jpg"
                 alt=""
                className={styles.post}/>
            <hr/>
            <p>{descriptionString(str)}</p>
            <NavLink href="" className={styles.linkMore}>Read more</NavLink>
        </div>
    )
}