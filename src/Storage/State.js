const type = {
    addPost: 'ADD-POST', changeTitle: 'ON-CHANGE-TITLE', addMessage: 'ADD-MESSAGE', changeMessage: 'ON-CHANGE_MESSAGE',
}

export const store = {
    state: {
        profilePage: {
            onChangeTitleText: '',
            posts: [{
                id: 1,
                title: '& Lanterns (2026)',
                date: '24 jul',
                img: 'https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNmIyOTJhNWZjNWM4ODE5MWJhY2ZlZDY4YzIxNGFiNTY6ZmlsZV8wMDAwMDAwMDJjNzA4MWY0YjMzMjZmNTJjMjFiMDFkNyIsImdpem1vX2lkIjpudWxsLCJ3aWQiOm51bGwsIm9pZCI6bnVsbCwic2lkIjpudWxsLCJjcyI6bnVsbCwiZm4iOm51bGwsImNkIjpudWxsLCJ0cyI6IjIwODA4IiwicCI6InB5aSIsImNpZCI6IjEiLCJzaWciOiJjOGMxNDNhNTU3YzIzOTMwZTdiYTg2YTEwOGY3NmZjM2M2ZTczM2NiNzU1ODkzZjIyN2ZmNTQwNWM1MTlhYmEzIiwidiI6IjAiLCJjZG4iOm51bGwsImNwIjpudWxsLCJtYSI6bnVsbH0=',
                description: '«Фонари» — детектив, в котором супергероика не спешит выходить на первый план',
                text: '',
            }, {
                id: 2,
                title: '& Fallout (2024)',
                date: '24 jul',
                img: 'https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNmIyOTJlOWM2ZGRjODE5MTg4NTQ3YzViMDVhMzIxOTQ6ZmlsZV8wMDAwMDAwMDZhZTQ3MWY0OWI2OTZjNDExZWJkZjQ4YSIsImdpem1vX2lkIjpudWxsLCJ3aWQiOm51bGwsIm9pZCI6bnVsbCwic2lkIjpudWxsLCJjcyI6bnVsbCwiZm4iOm51bGwsImNkIjpudWxsLCJ0cyI6IjIwODA4IiwicCI6InB5aSIsImNpZCI6IjEiLCJzaWciOiIzNzI0Y2FiNGQ4MDZmZDhiOWI1ZDExMjE0Yjg5NmY5YTY3YTkyMTdjZDBhNzBhMjk5Y2FhZDMxNzNkM2M4ZmExIiwidiI6IjAiLCJjZG4iOm51bGwsImNwIjpudWxsLCJtYSI6bnVsbH0=',
                description: '«Фонари» — детектив, в котором супергероика не спешит выходить на первый план',
                text: '',
            },],
        }, messagePage: {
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
                message: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolor eaque est fuga maiores\n' + '                        praesentium repellendus similique suscipit tenetur! Doloremque ex omnis quaerat similique.\n' + '                        Dolore impedit laborum modi optio sapiente voluptatum!'
            }, {
                id: 2, date: '24 jul', message: 'Hi',
            },]
        },
    },

    getState() {
        return this.state;
    },

    appRender: null,

    subscriber(observer) {
        this.appRender = observer;
    },


    dispatch(action) {
        switch (action.type) {
            case type.addPost: {
                const date = new Date(); // 21 декабря 2026
                const formatted = date
                    .toLocaleDateString('en-GB', {day: 'numeric', month: 'short'})
                    .toUpperCase();

                this.state.profilePage.posts.push({
                    id: 555,
                    title: this.state.profilePage.onChangeTitleText,
                    date: formatted,
                    img: 'https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNmIyOTJhNWZjNWM4ODE5MWJhY2ZlZDY4YzIxNGFiNTY6ZmlsZV8wMDAwMDAwMDJjNzA4MWY0YjMzMjZmNTJjMjFiMDFkNyIsImdpem1vX2lkIjpudWxsLCJ3aWQiOm51bGwsIm9pZCI6bnVsbCwic2lkIjpudWxsLCJjcyI6bnVsbCwiZm4iOm51bGwsImNkIjpudWxsLCJ0cyI6IjIwODA4IiwicCI6InB5aSIsImNpZCI6IjEiLCJzaWciOiJjOGMxNDNhNTU3YzIzOTMwZTdiYTg2YTEwOGY3NmZjM2M2ZTczM2NiNzU1ODkzZjIyN2ZmNTQwNWM1MTlhYmEzIiwidiI6IjAiLCJjZG4iOm51bGwsImNwIjpudWxsLCJtYSI6bnVsbH0=',
                    description: '«Фонари» — детектив, в котором супергероика не спешит выходить на первый план',
                    text: '',
                });

                this.appRender(this.state);
            }
                break;
            case type.changeTitle: {
                this.state.profilePage.onChangeTitleText = action.title;
                this.appRender(this.state);
            }
                break;
            case type.addMessage: {
                const date = new Date(); // 21 декабря 2026
                const formatted = date
                    .toLocaleDateString('en-GB', {day: 'numeric', month: 'short'})
                    .toUpperCase();

                this.state.messagePage.messagesData.push({
                    id: 555, date: formatted, message: this.state.messagePage.onChangeMessage,
                });

                this.appRender(this.state);
            }
                break;
            case type.changeMessage: {
                this.state.messagePage.onChangeMessage = action.message;
                this.appRender(this.state);
            }
                break;
        }
    }
}


export const addPostAction = () => ({type: type.addPost})
export const changeTitleAction = (title) => ({type: type.changeTitle, title});

export const addMessageAction = () => ({type: type.addMessage})
export const changeMessageAction = (message) => ({type: type.changeMessage, message});

// fullDate
// const now = new Date();
//
// // Пример 1: ДД.ММ.ГГГГ (21.12.2026)
// console.log(now.toLocaleDateString('ru-RU'));
//
// // Пример 2: Гибкая настройка через опции
// const formatted = new Intl.DateTimeFormat('ru-RU', {
//     day: 'numeric',      // '2-digit' для 05, 'numeric' для 5
//     month: 'long',       // 'long' (декабря), 'short' (дек.), '2-digit' (12)
//     year: 'numeric',     // 'numeric' (2026), '2-digit' (26)
//     hour: '2-digit',
//     minute: '2-digit',
//     timeZone: 'Europe/Moscow' // Можно жестко задать часовой пояс
// }).format(now);
//
// console.log(formatted); // "21 декабря 2026 г. в 20:13"
//