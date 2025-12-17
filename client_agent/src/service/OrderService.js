import $api from "../http"
import { AxiosResponse } from "axios";

export default class OrderService {
    static get_order(data) {
        return $api.post("/get_order", data)
    }
    static cancel_order(uuid) {
        return $api.post("/cancel_order_payin" , { uuid })
    }
    static set_check(file, uuid) {
        const data = new FormData();
        data.append("check", file);
        data.append("uuid", uuid); // сюда нужный id (например, от пользователя)
        return $api.post("/set_check", data, {
            headers: {
                "x-id": uuid,
                "type": "payin"
            }
        })
    }

}