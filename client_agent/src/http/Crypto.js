import axios from "axios";
import { NAME_HOST } from "../Utils/NAME_HOST";
const $api = axios.create({
    withCredentials: true,// куки цепляются автоматический
    baseURL:NAME_HOST+"/apicrypto"
})
export default $api