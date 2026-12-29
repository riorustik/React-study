const type = {
    addMessage: 'ADD-MESSAGE', changeMessage: 'ON-CHANGE_MESSAGE',
}

const initialState = {
    onChangeMessage: '',
    dialogsUser: [{
        id: 1,
        name: 'Ann',
        img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf0lkusWxd0-MLzca79CPzQnXbF6nfzuUG2qOAaJF2bg&s=10',
    }, {
        id: 2,
        name: 'Карина',
        img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT35bbUFXStneAnfhMndcukzR0oCTnqTKtrIyI3DcMp8TE-B2EnV_peCxw&s=10',
    }, {
        id: 3,
        name: 'Ruslan',
        img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzULzUXPN1QJA_4xX4pYhrXlmxW7sJePoQkLwlZk30EOjj_ZERjrk1K7A&s=10',
    }, {
        id: 4,
        name: 'Eric',
        img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgqx8_O29nPqdwktpnYiUSeOxKm99oO0mWER5kVKMNvA&s=10',
    },],
    messagesData: [{
        id: 1,
        date: '24 jul',
        message: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor eaque est fuga maiores\n' + '                        praesentium repellendus similique suscipit tenetur! Doloremque ex omnis quaerat similique.\n' +
            'Dolore impedit laborum modi optio sapiente voluptatum!'
    }, {
        id: 2, date: '24 jul', message: 'Hi',
    },]
}

export const reducerMessages = (state = initialState, action) => {
    switch (action.type) {
        case type.addMessage: {
            const date = new Date(); // 21 декабря 2026
            const formatted = date
                .toLocaleDateString('en-GB', {day: 'numeric', month: 'short'})
                .toUpperCase();

            let stateCopy = structuredClone(state)

            stateCopy.messagesData.push({
                id: 555, date: formatted, message: state.onChangeMessage,
            });
            return stateCopy;
        }
        case type.changeMessage: {
            let stateCopy = {...state}
            stateCopy.onChangeMessage = action.message;
            return stateCopy;
        }
        default:
            return state;
    }
}

export const addMessageAction = () => ({type: type.addMessage})
export const changeMessageAction = (message) => ({type: type.changeMessage, message});
