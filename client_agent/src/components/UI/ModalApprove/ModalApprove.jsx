import Spin from "../Spin/Spin";
import styles from "./ModalApprove.module.css"

function ModalApprove({closeModal,props}){
    const {component,handleFunction,status_load} = props
    if (status_load){
        return <Spin/>
    }
    return (
        <div className={styles.main}>
            <div>
                {component}
            </div>
            <div className={styles.buttons}>
                <button className="submitBtn cancel" onClick={()=>closeModal()}>Отклонить</button>
                <button className="submitBtn succses" onClick={async ()=> await handleFunction()}>Подтвердить</button>
            </div>
        </div>
    )
}
export default ModalApprove;