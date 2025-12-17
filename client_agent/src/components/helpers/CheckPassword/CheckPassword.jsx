import { useContext, useState } from "react"
import styles from "./CheckPassword.module.css"
import { Context } from "../../../.."
function CheckPassword({ setToken, handle }) {
    const { store } = useContext(Context)
    const [statePassword,setStatePassword] = useState(false);
    console.log(handle)
    return (
        <form>
            <h1 className={styles.header_name}>Введите пароль</h1>

            <div style={{ position: "relative" }}>
                <input className={`password ${styles.input}`} onChange={e => setToken(e.target.value)}
                    type={statePassword ? "text" : "password"}/>
                <i style={{ top: "16px" }} class={`fa-solid ${statePassword ? "fa-eye-slash" : "fa-eye"} eye_password`} onClick={() => setStatePassword(prev => !prev)}></i>
            </div>
            
            <div className={`${styles.button} skeleton-button`} onClick={async () => await handle()}>
                {store.dataLang["confirm_name"]}
            </div>


        </form>
    )
}
export default CheckPassword