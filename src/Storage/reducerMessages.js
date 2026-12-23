const type = {
    addMessage: 'ADD-MESSAGE', changeMessage: 'ON-CHANGE_MESSAGE',
}


export const reducerMessages = (state, action) => {
    switch (action.type) {
        case type.addMessage: {
            const date = new Date(); // 21 декабря 2026
            const formatted = date
                .toLocaleDateString('en-GB', {day: 'numeric', month: 'short'})
                .toUpperCase();

            state.messagesData.push({
                id: 555, date: formatted, message: state.onChangeMessage,
            });
            return state;
        }
        case type.changeMessage: {
            state.onChangeMessage = action.message;
            return state;
        }
        default:
            return state;
    }
}

export const addMessageAction = () => ({type: type.addMessage})
export const changeMessageAction = (message) => ({type: type.changeMessage, message});
