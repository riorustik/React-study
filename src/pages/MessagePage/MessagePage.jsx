import React from 'react';
import styles from './MessagePage.module.css'
import {DialogItem} from "../../components/DialogItem/DialogItem.jsx";
import {MessageItem} from "../../components/MessageItem/MessageItem.jsx";
import {Btn} from "../../components/Btn/Btn.jsx";
import {changeMessageAction, addMessageAction} from "../../Storage/State.js";


export const MessagePage = ({dialogsUser, messagesData, dispatch, valueMessage}) => {
    let newMessageText = React.createRef()

    const addMessage = () => dispatch(addMessageAction())

    const onChangeMessage = () => dispatch(changeMessageAction(newMessageText.current.value))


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
                <div className={styles.ss}>
                    <div>
                        {messagesData.length > 0
                            ? messagesData.map(item => <MessageItem key={item.id}
                                                                    message={item.message}/>)
                            : 'Сообщений нет!'}
                    </div>
                    <div className={styles.addMessage}>
                        <textarea ref={newMessageText} onChange={onChangeMessage}  className={styles.textareaModern} value={valueMessage}/>
                        <Btn onClick={addMessage}/>
                    </div>
                </div>
            </div>
        </main>
    )
}