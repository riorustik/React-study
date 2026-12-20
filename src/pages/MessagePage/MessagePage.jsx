import React from 'react';
import styles from './MessagePage.module.css'
import {DialogItem} from "../../components/DialogItem/DialogItem.jsx";

export const MessagePage = () => {
    return (
        <main className={styles.main}>
            <div className={styles.dialogs}>
                <h3>List of dialogs</h3>

                <ul>
                    <DialogItem name='Ann'
                                img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf0lkusWxd0-MLzca79CPzQnXbF6nfzuUG2qOAaJF2bg&s=10'/>
                    <DialogItem name='Карина'
                                img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT35bbUFXStneAnfhMndcukzR0oCTnqTKtrIyI3DcMp8TE-B2EnV_peCxw&s=10'/>
                    <DialogItem name='Ruslan'
                                img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzULzUXPN1QJA_4xX4pYhrXlmxW7sJePoQkLwlZk30EOjj_ZERjrk1K7A&s=10'/>
                    <DialogItem name='Eric'
                                img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgqx8_O29nPqdwktpnYiUSeOxKm99oO0mWER5kVKMNvA&s=10'/>
                </ul>
            </div>

            <div className={styles.chat}>
                <h2>Chat</h2>
                <div>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor eaque est fuga maiores
                        praesentium repellendus similique suscipit tenetur! Doloremque ex omnis quaerat similique.
                        Dolore impedit laborum modi optio sapiente voluptatum!
                    </p>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor eaque est fuga maiores
                        praesentium repellendus similique suscipit tenetur! Doloremque ex omnis quaerat similique.
                        Dolore impedit laborum modi optio sapiente voluptatum!
                    </p>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor eaque est fuga maiores
                        praesentium repellendus similique suscipit tenetur! Doloremque ex omnis quaerat similique.
                        Dolore impedit laborum modi optio sapiente voluptatum!
                    </p>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor eaque est fuga maiores
                        praesentium repellendus similique suscipit tenetur! Doloremque ex omnis quaerat similique.
                        Dolore impedit laborum modi optio sapiente voluptatum!
                    </p>
                    <br/>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor eaque est fuga maiores
                        praesentium
                        repellendus similique suscipit tenetur! Doloremque ex omnis quaerat similique. Dolore impedit
                        laborum modi optio sapiente voluptatum!
                    </p>

                </div>
            </div>
        </main>
    )
}