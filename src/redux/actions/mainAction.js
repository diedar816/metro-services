import axiosClient from "../../config/classAxios";
import { GOODS_DOWNLOAD_ERROR, GOODS_DOWNLOAD_START, GOODS_DOWNLOAD_SUCCESS, LOGIN_ERROR, LOGIN_START, LOGIN_SUCCESS } from "../types";

// Get Goods
export function getGoodsAction() {
    return async(dispatch) => {
        dispatch(getGoods());

        try {
            const { data } = await axiosClient.getAxios(1, '/bienes', { id: '121312', name: 'Jhon' }, { id: '121312', name: 'Jhon' });
            dispatch(getGoodsSuccess(data));


        } catch (error) {
            dispatch(getGoodsError(error))
        }

    }
}

const getGoods = () => ({
    type: GOODS_DOWNLOAD_START
})

const getGoodsSuccess = (data) => ({
    type: GOODS_DOWNLOAD_SUCCESS,
    payload: data
})

const getGoodsError = (error) => ({
    type: GOODS_DOWNLOAD_ERROR,
    payload: error
})

// Login User
export function loginAction(user) {
    return async(dispatch) => {
        dispatch(login());

        try {
            dispatch(loginSuccess(user));
        } catch (error) {
            dispatch(loginError(error));
        }
    }
}

const login = () => ({
    type: LOGIN_START
});

const loginSuccess = (user) => ({
    type: LOGIN_SUCCESS,
    payload: user
});

const loginError = (error) => ({
    type: LOGIN_ERROR,
    payload: error
})