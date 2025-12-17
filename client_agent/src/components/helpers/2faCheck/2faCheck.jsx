import { useContext } from "react"
import styles from "./2faCheck.module.css"
import { Context } from "../../.."
function FaCheck({ setToken,handle }) {
    const {store} = useContext(Context)
    
    return (
        <form>
            <h1 className={styles.header_name}>Зайдите в Google Authenticator</h1>


            <input className={styles.input} type="text" onChange={e => setToken(e.target.value)}
                placeholder={"Введите код, пример: 123456"} />
            <div className={`${styles.button} skeleton-button`}onClick={async ()=>await handle()}>
                {store.dataLang["confirm_name"]}
            </div>


        </form>
    )
}
export default FaCheck