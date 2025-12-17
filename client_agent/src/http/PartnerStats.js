import axios from "axios";
const $api = axios.create({
    withCredentials: true,// куки цепляются автоматический
    baseURL:"https://snake.money/partnerAPI"
})
export default $api