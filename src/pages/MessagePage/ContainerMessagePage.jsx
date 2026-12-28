import React from 'react';
import {changeMessageAction, addMessageAction} from "../../Storage/reducerMessages.js";
import {MessagePage} from "./MessagePage.jsx";


export const ContainerMessagePage = ({dispatch, state}) => {

    let stateMessagePage = state;

    const addMessage = () => dispatch(addMessageAction())

    const onChangeMessage = (value) => dispatch(changeMessageAction(value))


    return <MessagePage updateMessage={addMessage} updateChangeMessage={onChangeMessage} state={stateMessagePage}/>
}