import {configureStore} from '@reduxjs/toolkit'

const reducer = (state = true, action) => {
    switch (action.type) {
        case 'DARCTHEME':
            return state = true;
        case 'LIGHTTHEME':
            return state = false;
        default:
            return state;
    }
}

const store = configureStore({reducer: reducer});
export default store;