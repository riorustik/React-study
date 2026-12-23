const type = {
    addPost: 'ADD-POST', changeTitle: 'ON-CHANGE-TITLE',
}

export const reducerPost = (state, action) => {
    switch (action.type) {
        case type.addPost: {
            const date = new Date(); // 21 декабря 2026
            const formatted = date
                .toLocaleDateString('en-GB', {day: 'numeric', month: 'short'})
                .toUpperCase();

            state.posts.push({
                id: 555,
                title: state.onChangeTitleText,
                date: formatted,
                img: 'https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNmIyOTJhNWZjNWM4ODE5MWJhY2ZlZDY4YzIxNGFiNTY6ZmlsZV8wMDAwMDAwMDJjNzA4MWY0YjMzMjZmNTJjMjFiMDFkNyIsImdpem1vX2lkIjpudWxsLCJ3aWQiOm51bGwsIm9pZCI6bnVsbCwic2lkIjpudWxsLCJjcyI6bnVsbCwiZm4iOm51bGwsImNkIjpudWxsLCJ0cyI6IjIwODA4IiwicCI6InB5aSIsImNpZCI6IjEiLCJzaWciOiJjOGMxNDNhNTU3YzIzOTMwZTdiYTg2YTEwOGY3NmZjM2M2ZTczM2NiNzU1ODkzZjIyN2ZmNTQwNWM1MTlhYmEzIiwidiI6IjAiLCJjZG4iOm51bGwsImNwIjpudWxsLCJtYSI6bnVsbH0=',
                description: '«Фонари» — детектив, в котором супергероика не спешит выходить на первый план',
                text: '',
            });

            return state
        }
        case type.changeTitle: {
            state.onChangeTitleText = action.title;
            return state
        }
        default:
            return state;
    }
}


export const addPostAction = () => ({type: type.addPost})
export const changeTitleAction = (title) => ({type: type.changeTitle, title});