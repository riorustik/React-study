const type = {
    addPost: 'ADD-POST', changeTitle: 'ON-CHANGE-TITLE',
}

const initialState = {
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
    }]
}

export const reducerPost = (state = initialState, action) => {
    switch (action.type) {
        case type.addPost: {
            const date = new Date(); // 21 декабря 2026
            const formatted = date
                .toLocaleDateString('en-GB', {day: 'numeric', month: 'short'})
                .toUpperCase();

            let stateCopy = structuredClone(state)

            stateCopy.posts.push({
                id: 555,
                title: state.onChangeTitleText,
                date: formatted,
                img: 'https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNmIyOTJhNWZjNWM4ODE5MWJhY2ZlZDY4YzIxNGFiNTY6ZmlsZV8wMDAwMDAwMDJjNzA4MWY0YjMzMjZmNTJjMjFiMDFkNyIsImdpem1vX2lkIjpudWxsLCJ3aWQiOm51bGwsIm9pZCI6bnVsbCwic2lkIjpudWxsLCJjcyI6bnVsbCwiZm4iOm51bGwsImNkIjpudWxsLCJ0cyI6IjIwODA4IiwicCI6InB5aSIsImNpZCI6IjEiLCJzaWciOiJjOGMxNDNhNTU3YzIzOTMwZTdiYTg2YTEwOGY3NmZjM2M2ZTczM2NiNzU1ODkzZjIyN2ZmNTQwNWM1MTlhYmEzIiwidiI6IjAiLCJjZG4iOm51bGwsImNwIjpudWxsLCJtYSI6bnVsbH0=',
                description: '«Фонари» — детектив, в котором супергероика не спешит выходить на первый план',
                text: '',
            });

            return stateCopy
        }
        case type.changeTitle: {
            let stateCopy = {...state}
            stateCopy.onChangeTitleText = action.title;
            return stateCopy
        }
        default:
            return state;
    }
}


export const addPostAction = () => ({type: type.addPost})
export const changeTitleAction = (title) => ({type: type.changeTitle, title});