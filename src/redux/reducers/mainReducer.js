import { GOODS_DOWNLOAD_ERROR, GOODS_DOWNLOAD_START, GOODS_DOWNLOAD_SUCCESS, LOGIN_ERROR, LOGIN_START, LOGIN_SUCCESS } from "../types"

const initialState = {
    goods: [],
    user: {},
    loading: false,
    error: false
}

export default (state = initialState, action) => {
    switch (action.type) {
        case LOGIN_START:
        case GOODS_DOWNLOAD_START:
            return {
                ...state,
                loading: true,
                error: false
            }
        case GOODS_DOWNLOAD_SUCCESS:
            return {
                ...state,
                loading: false,
                goods: action.payload,
                error: false
            }
        case LOGIN_ERROR:
        case GOODS_DOWNLOAD_ERROR:
            return {
                ...state,
                loading: false,
                goods: [],
                error: action.payload,
                user: {}
            }
        case LOGIN_SUCCESS:
            return {
                ...state,
                loading: false,
                error: false,
                user: action.payload
            }
        default:
            return state
    }
}