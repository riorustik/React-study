import React from 'react';
import {changeMessageAction, addMessageAction} from "../../Storage/reducerMessages.js";
import {MessagePage} from "./MessagePage.jsx";
import {connect} from "react-redux";

const mapStateToProps = state => {
    return {
        state: state.messagePage,
    }
}

const mapDispatchToProps = dispatch => {
    return {
        updateMessage: () => dispatch(addMessageAction()),
        updateChangeMessage: (value) => dispatch(changeMessageAction(value))
    }
}

export const ContainerMessagePage = connect(mapStateToProps, mapDispatchToProps)(MessagePage)
