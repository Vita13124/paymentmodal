import { useContext } from "react";
import styles from "./Order.module.css"
import { Context } from "../..";
import OrderService from "../../service/OrderService";
import SpinPage from "../../components/UI/Spin/Spin";
import { Spin } from "antd";
import checks from "./components/PdfReaders/ЧЕКИ.pdf"

import { useState } from "react";
import { useEffect } from "react";
import ErrorComponent from "../../components/UI/Error/ErrorComponent"
import { useParams } from "react-router";
import formatDateTimerMinute from "../../Utils/formatDateTimerMinute";
import formatCurrency from "../../Utils/formatCurrency"
import CopyClick from "../../components/helpers/CopyClick/CopyClick"
import Modal from "../../components/Modals/Modal"
import ApproveOrder from "./components/AproveOrder/AproveOrder"
import { NAME_HOST } from "../../Utils/NAME_HOST";
import PdfReader from "./components/PdfReaders/PdfReader";
function Order() {
    let { uuid } = useParams();


    const { store } = useContext(Context)
    const [stateLoad, setStateLoad] = useState(false)
    const [bill, setBill] = useState({})
    const [status_load_file, setStatus_load_file] = useState("all")
    const [amount, setAmount] = useState(0)
    const [dateEnd, setDateEnd] = useState(0)
    const [status_check, setStatus_check] = useState(null)
    const [modalPdfState, setModalPdfState] = useState(false)
    const [status, setStatus] = useState("")
    const [redirect_url, setRedirectUrl] = useState(null)
    const [statusCheck, setStatusCheck] = useState(0);
    const [dateEndAppeal, setDateEndAppeal] = useState(null)
    const [disableButtonCheck, setDisableButtonCheck] = useState(false);
    const [modalCheckState, setModalCheckState] = useState(false);
    const [typeOrder, setTypeOrder] = useState("")
    const [intervalT, setIntervalT] = useState(null);
    async function get_order(isLoad) {
        try {
            if (isLoad) {
                setStateLoad(true)
            }
            const response = await OrderService.get_order({ uuid });
            const data = response.data
            setDateEnd(data.dateEnd)
            setTypeOrder(data.type_order)
            setBill(data.bill)
            setAmount(data.amount)
            setStatus_check(data.status_check)
            setStatus(data.status)
            setRedirectUrl(data.redirect_url)
            setDateEndAppeal(data.dateEndAppeal)
            if (data.extra_info.check) {
                setStatusCheck(true)
                setDisableButtonCheck(true)
            }
            if (data.status_check >= 2) {

                setDisableButtonCheck(false)

            }
        }
        catch (e) {
            console.log(e)

            clearInterval(intervalT)
        }
        finally {
            if (isLoad) {
                setStateLoad(false)

            }
        }
    }
    useEffect(() => {
        get_order(true)
        const interval = setInterval(() => {
            get_order(false);
        }, 1000)
        setIntervalT(interval)
        return () => clearInterval(interval);
    }, [])
    useEffect(() => {
        console.log(statusCheck, "status_check")
    }, [statusCheck])

    return (<div className={styles.main}>
        <Modal ModelState={modalCheckState} setModelState={setModalCheckState} Component={ApproveOrder} name={"Прикрепить чек"} props={{
            status_load_file,
            uuid, closeModalHandle: () => {
                setDisableButtonCheck(true)
            }
        }} />
        {/* <Modal ModelState={modalPdfState} setModelState={setModalPdfState} Component={PdfReader} name={"Инструкиця"}
        /> */}


        {stateLoad ? <SpinPage /> : <div className={styles.mainContent}>
            {(bill || status === "SUCCSES") ?
                <>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <CopyClick text={uuid} component={<div className={styles.headerContent}>Платеж {uuid.slice(0, 12)} <i class="fa-solid fa-copy"></i></div>} />

                    </div>

                    <div className={styles.headerMain} style={{ justifyContent: status === "SUCCSES" && "center" }}>

                        <div className={styles.amount}>{formatCurrency(amount, "cost")}</div>
                        {status !== "SUCCSES" && <div className={styles.time}>{status !== "ERROR" ? (status_check < 2 ? formatDateTimerMinute(dateEnd) : formatDateTimerMinute(dateEndAppeal)) : "Заявка отменена"}</div>}
                    </div>
                    {((status === "ACCEPTED" || status === "PAID" || status === "APPEAL")) && <>
                        {status_check < 2 ? <>
                            {bill.sub_token === "SBPRUB" && <div className={styles.wrapper}>
                                <div className={styles.header}>Банк</div>
                                <CopyClick text={bill.bank} component={
                                    <div className={styles.value}>

                                        <div>{bill.bank}</div>
                                        <i class="fa-solid fa-copy"></i>

                                    </div>} />

                            </div>}

                            <div className={styles.wrapper}>
                                <div className={styles.header}>Реквизит</div>
                                <CopyClick text={bill.reciver} component={
                                    <div className={styles.value}>

                                        <div>{bill.reciver}</div>
                                        <i class="fa-solid fa-copy"></i>

                                    </div>} />

                            </div>
                            <div className={styles.wrapper}>
                                <div className={styles.header}>Сумма</div>
                                <CopyClick text={amount} component={
                                    <div className={styles.value}>

                                        <div>{formatCurrency(amount, "cost")}</div>
                                        <i class="fa-solid fa-copy"></i>

                                    </div>} />

                            </div>
                            <div className={styles.wrapper}>
                                <div className={styles.header}>Получатель перевода</div>
                                <div className={styles.value} style={{ justifyContent: "center" }}>{bill.fio}</div>

                            </div>
                        </> : <></>}
                        {status_check < 2 ? <><div className={styles.danger_info}>

                            <i style={{ fontSize: "30px" }} class="fa-solid fa-circle-exclamation"></i>

                            <div

                                dangerouslySetInnerHTML={{
                                    __html:
                                        typeOrder === "bt"
                                            ? `Совершите перевод <strong>не более чем тремя платежами</strong> на сумму ${formatCurrency(amount, "cost")}<br/>Иначе система не сможет подтвердить ваш перевод.`
                                            : `Совершите перевод <strong>одним платежом</strong> на сумму ${formatCurrency(amount, "cost")}<br/>Иначе средства могут быть утеряны.<br/>`,
                                }}
                            />



                        </div>
                            <div className={styles.danger_info}>

                                <i style={{ fontSize: "30px" }} class="fa-solid fa-circle-exclamation"></i>

                                <div
                                    style={{textTransform:"uppercase"}}
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            ` Прикрепите чек вовремя, иначе заявка отменится, вернуть средства будет невозможно `,
                                    }}
                                />



                            </div>
                            <div className={styles.danger_info}>

                                <i style={{ fontSize: "30px" }} class="fa-solid fa-circle-exclamation"></i>

                                <div

                                    dangerouslySetInnerHTML={{
                                        __html:
                                            `Может потребоваться доп подтверждения в виде видео\nОставайтесь пожайлуста на связи`,
                                    }}
                                />



                            </div>
                        </> : <>
                            <div className={styles.danger_info}>

                                <i style={{ fontSize: "30px" }} class="fa-solid fa-circle-exclamation"></i>

                                <div style={{ display: "flex", justifyContent: "center" }}

                                    dangerouslySetInnerHTML={{
                                        __html:
                                            `Не смогли найти ваш платеж`,
                                    }}
                                />



                            </div>
                            {status_check <= 2 ? <div className={styles.danger_info}>

                                <i style={{ fontSize: "30px" }} class="fa-solid fa-circle-exclamation"></i>

                                <div style={{ display: "flex", justifyContent: "center", fontSize: 17 }}

                                    dangerouslySetInnerHTML={{
                                        __html:
                                            `<strong>Прикрепите чек pdf или загрузите видео<strong/>`,
                                    }}
                                />



                            </div> : <div className={styles.danger_info}>

                                <i style={{ fontSize: "30px" }} class="fa-solid fa-circle-exclamation"></i>

                                <div style={{ display: "flex", justifyContent: "center", fontSize: 17 }}

                                    dangerouslySetInnerHTML={{
                                        __html:
                                            `<strong>Снимите, пожалуйста, видео: зайдите в личный кабинет вашего банка, откройте раздел с последними операциями, найдите нужный перевод и покажите его на видео.<strong/>`,
                                    }}
                                />



                            </div>}
                            <div className={styles.danger_info}>

                                <i style={{ fontSize: "30px" }} class="fa-solid fa-circle-exclamation"></i>

                                <div style={{ display: "flex", justifyContent: "center" }}

                                    dangerouslySetInnerHTML={{
                                        __html:
                                            `<strong>Иначе заявка будет отменена, средства вернуть не получится<strong/><br/>Осталось: ${formatDateTimerMinute(dateEndAppeal)} минут`,
                                    }}
                                />



                            </div>
                        </>}



                        {(!statusCheck || status_check === 2) && <a target="_blank" href="https://payyment24.ru/assets/checks/%D0%A7%D0%95%D0%9A%D0%98.pdf" style={{ color: "#fff",textAlign:"center", textDecoration: "none", background: "linear-gradient(135deg, #9600a8, #40007a)", boxShadow: "0 4px 12px rgb(119 0 168 / 30%)" }} onClick={() => { setModalPdfState(true) }} disabled={disableButtonCheck} className={`submitBtn ${styles.btn} ${disableButtonCheck && styles.disableBtn}`}>Как получить pdf</a>}

                        {(!statusCheck || status_check === 2) && <button onClick={() => { setModalCheckState(true); if (status_check >= 2) { setStatus_load_file("pdf") } }} disabled={disableButtonCheck} className={`submitBtn ${styles.btn} ${disableButtonCheck && styles.disableBtn}`}>{status_check < 2 ? "Прикрепить чек" : "Прикрепить pdf"}</button>}
                        {(status_check >= 2) && <button style={{ marginTop: 0 }} onClick={() => { setModalCheckState(true); setStatus_load_file("video") }} disabled={disableButtonCheck} className={`submitBtn ${styles.btn} ${disableButtonCheck && styles.disableBtn}`}>Загрузить видео</button>}

                        {/* {!statusCheck && <button onClick={async () => await OrderService.cancel_order(uuid)} disabled={disableButtonCheck} style={{ marginTop: 0 }} className={`submitBtn ${styles.btnCancel} `}>Отменить заявку</button>} */}

                        {(statusCheck && disableButtonCheck && status_check < 2) ? <div
                            style={{ cursor: "default", pointerEvents: "none" }}
                            className={`submitBtn ${styles.btn} ${styles.disableBtn}`}
                        >
                            Ожидайте поступление средств
                        </div> : <></>}
                    </>}
                    {(status === "SUCCSES") &&
                        <>
                            <div className={styles.block_succses}>
                                <div className={styles.round}><i class="fa-solid fa-check"></i></div>
                                <div className={styles.text}>Успешно</div>

                            </div>
                            {redirect_url && <button onClick={() => window.location.replace(redirect_url)} className={`submitBtn ${styles.btn}`}>Вернуться на сайт</button>}
                        </>
                    }
                    {(status === "ERROR") &&
                        <>
                            <div className={styles.block_succses}>
                                <div className={styles.round} style={{ background: "#a80c00", boxShadow: "0 0 20px rgb(168 0 0 / 50%)" }}><i class="fa-solid fa-xmark"></i></div>
                                <div className={styles.text}>Отмена</div>

                            </div>
                            {redirect_url && <button onClick={() => window.location.replace(redirect_url)} style={{ background: "linear-gradient(135deg, #004fa8, #007a4b)" }} className={`submitBtn ${styles.btn}`}>Вернуться на сайт</button>}
                        </>
                    }

                </>
                : <div className={styles.mainSearch} style={{ padding: "15px" }}>
                    <div>Ищем реквизит, ожидайте в течении 15 минут</div>
                    <Spin />
                </div>}


        </div>}


    </div>)
}
export default Order;