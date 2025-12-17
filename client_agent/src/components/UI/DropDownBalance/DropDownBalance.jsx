import React, { useContext, useEffect, useState } from 'react';
import { ConfigProvider, Dropdown, Space, theme } from 'antd';
import { DownOutlined, UpOutlined } from '@ant-design/icons';
import styles from "./DropDownBalance.module.css";
import { Context } from "../../../index";
import { useSpring, animated } from '@react-spring/web';
import formatCurrency from '../../../Utils/formatCurrency';
import UserService from '../../../service/OrderService';
import { observer } from 'mobx-react-lite';

function DropDownBalance({balance}) {
    const { store } = useContext(Context);
    const [activeBalance,setActiveBalance] = useState(false);
    const [intervalId,setIntervalId] = useState(null)
    // Локальное состояние для предыдущего значения баланса
    const [prevBalance, setPrevBalance] = useState(balance);
    const [price_payout,setPrice_payout] = useState(0)
    const [price_payin, setPrice_payin] = useState(0)

    // Хук анимации
    const [props, api] = useSpring(() => ({
        number: prevBalance,
        config: { tension: 200, friction: 20 },
    }));
    async function update_balance(){
        const response = await UserService.update_balance();
        const {balance,balance_hold,price_payin,price_payout} = response.data;
        store.user.balance = balance;
        store.user.balance_hold = balance_hold;
        
        setPrice_payout(price_payout)
        setPrice_payin(price_payin)
    }
    // Отслеживаем изменения balance с помощью useEffect
    useEffect(() => {
        api.start({ number: store.user.balance });
        setPrevBalance(store.user.balance); // Обновляем предыдущее значение
    }, [store.user.balance, api]);
    useEffect(()=>{
        update_balance();

        const interval = setInterval(()=>{
            update_balance();
        },1000)
        setIntervalId(interval)
        return () => clearInterval(intervalId); // Очищаем интервал при размонтировании

        
    },[])

    

    return (
        <>
        {activeBalance&&<div className='backgroundMenuClose' onClick={()=>setActiveBalance(false)}></div>}
        <div className={styles.button} onClick={()=>setActiveBalance(true)}>{store.user.balance} USDT</div>
        <div className={styles.blockBalanceInfo + " "+(activeBalance?styles.active:"")}>
            <div style={{padding:"10px",paddingBottom:0}}>Ваш баланс</div>
            <div>

            
            <div className={styles.wrapper}>
                <div className={styles.header}>
                    Основной
                </div>
                <div className={styles.main}>{store.user.balance} USDT</div>

            </div>
            <div className={styles.wrapper}>
                <div className={styles.header}>
                    Замороженный
                </div>
                <div className={styles.main}>{store.user.balance_hold} USDT</div>

            </div>
            <div className={styles.wrapper}>
                <div className={styles.header}>
                    Курс Rapira
                </div>
                <div className={styles.main}>{formatCurrency(price_payin,"cost")}</div>

            </div>
            <div className={styles.wrapper}>
                <div className={styles.header}>
                    Курс вывода
                </div>
                <div className={styles.main}>{formatCurrency(price_payout,"cost")}</div>

            </div>
            </div>

        </div>
        </>
    );
}

export default observer(DropDownBalance);
