import {combineReducers, createStore} from "redux";
import {reducerPost} from "./reducerPost.js";
import {reducerMessages} from "./reducerMessages.js";


let reducer = combineReducers({
    profilePage : reducerPost,
    messagePage : reducerMessages,
})

export let store = createStore(reducer)