import React from 'react';
import styles from './MessagePage.module.css'
import {DialogItem} from "../../components/DialogItem/DialogItem.jsx";
import {MessageItem} from "../../components/MessageItem/MessageItem.jsx";


export const MessagePage = ({dialogsUser, messagesData}) => {
    return (
        <main className={styles.main}>
            <div className={styles.dialogs}>
                <h3>List of dialogs</h3>

                <ul>
                    {dialogsUser.length > 0
                        ? dialogsUser.map(item => <DialogItem key={item.id}
                                                              id={item.id}
                                                              name={item.name}
                                                              img={item.img}/>)
                        : 'нет диалогов, начните новый'}
                </ul>
            </div>
            <div className={styles.chat}>
                <h2>Chat</h2>
                <div>
                    {messagesData.length > 0
                        ? messagesData.map(item => <MessageItem key={item.id}
                                                                message={item.message}/>)
                        : 'Сообщений нет!'}
                </div>
            </div>
        </main>
    )
}