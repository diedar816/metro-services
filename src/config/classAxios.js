import Axios from "axios";

class AxiosClient {
    constructor() {}
    async getAxios(identifier, hash, params, userInfo) {
        const { data } = await Axios.get(process.env.REACT_APP_API_URL);

        if (Array.isArray(data)) {

            const url = data.filter(item => item.id === identifier);
            let urlToSend = url[0].url + hash;
            for (let key in params) {
                urlToSend = urlToSend + `?${key}=${params[key]}`
            }
            console.log(urlToSend)
            const response = await Axios.get(url[0].url + hash, userInfo && ({ params: userInfo }))
            return response;

        } else {

            const response = await Axios.get(data[identifier] + hash, userInfo && ({ userInfo: userInfo }))
            return response;

        }
    }
    async postAxios(identifier, hash, info) {
        const { data } = await Axios.get(process.env.REACT_APP_API_URL);

        if (Array.isArray(data)) {

            const url = data.filter(item => item.id === identifier)
            const response = await Axios.post(url[0].url + hash, info)
            return response;

        } else {

            const response = await Axios.post(data[identifier] + hash, info)
            return response;

        }
    }
}

const axiosClient = new AxiosClient();

export default axiosClient;