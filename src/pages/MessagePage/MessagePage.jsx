import React from 'react';
import styles from './MessagePage.module.css'
import {DialogItem} from "../../components/DialogItem/DialogItem.jsx";
import {MessageItem} from "../../components/MessageItem/MessageItem.jsx";
import {Btn} from "../../components/Btn/Btn.jsx";

export const MessagePage = ({updateChangeMessage, updateMessage, state}) => {

    const addMessage = () => updateMessage()

    const onChangeMessage = (event) => updateChangeMessage(event.currentTarget.value)

    return (
        <main className={styles.main}>
            <div className={styles.dialogs}>
                <h3>List of dialogs</h3>

                <ul>
                    {state.dialogsUser.length > 0
                        ? state.dialogsUser.map(item => <DialogItem key={item.id}
                                                                    id={item.id}
                                                                    name={item.name}
                                                                    img={item.img}/>)
                        : 'нет диалогов, начните новый'}
                </ul>
            </div>
            <div className={styles.chat}>
                <h2>Chat</h2>
                <div className={styles.ss}>
                    <div>
                        {state.messagesData.length > 0
                            ? state.messagesData.map(item => <MessageItem key={item.id}
                                                                          message={item.message}/>)
                            : 'Сообщений нет!'}
                    </div>
                    <div className={styles.addMessage}>
                        <textarea onChange={onChangeMessage}
                                  className={styles.textareaModern}
                                  value={state.onChangeMessage}/>
                        <Btn onClick={addMessage}/>
                    </div>
                </div>
            </div>
        </main>
    )
}