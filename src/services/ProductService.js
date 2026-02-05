import axios from "axios";

import { API_HOST } from "../constant/constant.js";

export async function getProductList() {
    try {
        console.log("1.요청시작");
        const response = await axios.get(`${API_HOST}/products`);
        console.log("2.응답 도착");
        return response.data;
    } catch (error) {
        console.log("3.에러 발생");
        throw error;
    }
}



