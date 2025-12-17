import {makeAutoObservable, makeObservable} from "mobx";
import axios from "axios";
import {API_URL} from "../http";
import { v4 as uuidv4 } from 'uuid';



export default class Store{
    user={};
    isAuth = false;
    isLoading = false;
    isLoadingComponent = true;
    messages = {};
    action=false;
    action_bill=false;
    



    constructor() {
        makeAutoObservable(this)
        
        window.addEventListener("resize",()=>{

            this.isPhone = document.documentElement.clientWidth<=800;


        })
        this.isPhone = document.documentElement.clientWidth<=800;

    }
    active_action(){
        this.action = !this.action;
    }
    set_action_bill(){
        
        this.action_bill = !this.action_bill;
    }
    add_message(message, type,disappear=false) {
        this.messages[uuidv4()] = {message,type,disappear}
        
        
        
    }
    delete_message(id) {
        delete this.messages[id];

    }
    


}