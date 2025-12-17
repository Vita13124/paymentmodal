import { useContext, useState } from "react";
import styles from "./AproveOrder.module.css";
import ErrorComponent from "../../../../components/UI/Error/ErrorComponent";
import { Spin } from "antd";
import { Context } from "../../../..";
import OrderService from "../../../../service/OrderService";

function AproveOrder({ props, closeModal }) {
    const { store } = useContext(Context)
    const [fileName, setFileName] = useState("");
    const [load, setLoad] = useState(false);
    async function start_load(file) {
        try {


            setLoad(true);

            const response = await OrderService.set_check(file, props.uuid);

            props.closeModalHandle();
            closeModal();


        }
        catch (e) {
            store.add_message(e.response.data.error, ErrorComponent)
        }
        finally {
            setLoad(false)
        }

    }
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setFileName(file.name);

            start_load(file);

        }
    };
    if (load) {
        return <Spin />
    }
    return (
        <div className={styles.mainWrapper}>
            <div
                className={styles.main}
                onClick={() => document.getElementById("fileUpload").click()}
            >
                <i className="fa-solid fa-upload"></i>
                {props.status_load_file === "all"?<input
                    id="fileUpload"
                    type="file"
                    accept=".pdf, .jpg, .jpeg, .png"
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                />:(props.status_load_file === "pdf"?<input
                    id="fileUpload"
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                />:<input
                    id="fileUpload"
                    type="file"
                    accept="video/*"
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                />)}
                
            </div>
            {fileName ? (
                <div className={styles.fileName}>{fileName}</div>
            ) : (
                <div className={styles.text}>Нажмите, чтобы прикрепить чек (PDF,PNG)<br /><br /> ЛУЧШЕ ВСЕГО PDF</div>
            )}
            {load && <div className={styles.loading}>Загрузка файла...</div>}
        </div>
    );

}

export default AproveOrder;
