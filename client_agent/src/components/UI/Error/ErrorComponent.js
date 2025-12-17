import React, {useState, useEffect, useContext} from 'react';
import "../Notification/Information.css"
import '../Notification/Succses.css';
import {Context} from "../../../index";
import {observer} from "mobx-react-lite";

const ErrorComponent = ({message, onClose, state, key, index}) => {
    const {store} = useContext(Context)
    let r_message = ""
    for (const mess_data of message.split("|")) {
        r_message += mess_data
    }

    const [visible, setVisible] = useState(true);
    let timer1, timer2;

    useEffect(() => {

        const toast = document.querySelector(`#index_${index}`);
        const progress = document.querySelector(`#index_${index}.progress`);


        if (!timer1) {
            timer1 = setTimeout(() => {
                toast.classList.remove("active");
                if (!toast.classList.contains("disable")) {
                    toast.classList.add("disable")


                }

            }, 3000);
        }


        timer2 = setTimeout(() => {
            // toast.remove()
            setVisible(false)
            onClose()
        }, 4000);


        // closeIcon.addEventListener("click", () => {
        //
        //
        //
        //     clearTimeout(timer1);
        //     clearTimeout(timer2);
        // });

    }, [])

    function handleClickClose() {

        const toast = document.querySelector(`#index_${index}`);
        const progress = document.querySelector(`#index_${index}.progress`);
        toast.classList.remove("active");
        toast.classList.add("disable")

        clearTimeout(timer1)
        clearTimeout(timer2)

        setTimeout(() => {

            setVisible(false)
            onClose()
        }, 300);
    }

    return (
        <>
            {visible && (


                <div className="toast active" id={`index_${index}`}>

                    <div className="toast-content">
                        <i className="fas fa-regular fa-xmark check red"></i>

                        <div className="message text text-1" dangerouslySetInnerHTML={{__html: r_message}}>

                        </div>
                    </div>

                    <i className="fa-solid fa-xmark close hover_close" onClick={handleClickClose}></i>
                    <div className="progress red active"></div>
                </div>


            )}
        </>
    );
};

export default observer(ErrorComponent);