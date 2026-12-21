import React from 'react';
import styles from './MessagePage.module.css'
import {DialogItem} from "../../components/DialogItem/DialogItem.jsx";
import {MessageItem} from "../../components/MessageItem/MessageItem.jsx";


const dialogsUser = [
    {
        id: 1,
        name: 'Ann',
        img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf0lkusWxd0-MLzca79CPzQnXbF6nfzuUG2qOAaJF2bg&s=10'
    },
    {
        id: 2,
        name: 'Карина',
        img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT35bbUFXStneAnfhMndcukzR0oCTnqTKtrIyI3DcMp8TE-B2EnV_peCxw&s=10'
    },
    {
        id: 3,
        name: 'Ruslan',
        img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzULzUXPN1QJA_4xX4pYhrXlmxW7sJePoQkLwlZk30EOjj_ZERjrk1K7A&s=10'
    },
    {
        id: 4,
        name: 'Eric',
        img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgqx8_O29nPqdwktpnYiUSeOxKm99oO0mWER5kVKMNvA&s=10'
    },
];

const messagesData = [
    {
        id: 1, message: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor eaque est fuga maiores\n' +
            '                        praesentium repellendus similique suscipit tenetur! Doloremque ex omnis quaerat similique.\n' +
            '                        Dolore impedit laborum modi optio sapiente voluptatum!'
    },
    {id: 2, message: 'Hi'},
]


export const MessagePage = () => {
    return (
        <main className={styles.main}>
            <div className={styles.dialogs}>
                <h3>List of dialogs</h3>

                <ul>
                    {dialogsUser.length > 0
                        ? dialogsUser.map(item => <DialogItem id={item.id}
                                                              name={item.name}
                                                              img={item.img}/>)
                        : 'нет диалогов, начните новый'}
                </ul>
            </div>
            <div className={styles.chat}>
                <h2>Chat</h2>
                <div>
                    {dialogsUser.length > 0
                        ? messagesData.map(item => <MessageItem message={item.message}/>)
                        : 'Сообщений нет!'}
                </div>
            </div>
        </main>
    )
}