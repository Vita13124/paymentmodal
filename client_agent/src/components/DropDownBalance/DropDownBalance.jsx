import React from 'react';
import { ConfigProvider, Dropdown, Space,theme } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import styles from "./DropDownBalance.module.css"
import formatCurrency from "../../Utils/formatCurrency";
function DropDownBalance({ balance, balance_hold,currency }) {

    const items = [
        {
            label: <div>Замороженный баланс: {formatCurrency(balance_hold,"cost")}</div>,
            key: '0',
        }
    ];

    return (
        <ConfigProvider
            theme={{
                algorithm: theme.darkAlgorithm,
                token: {
                    colorTextPlaceholder: '#ffffff',
                    colorBgBase: '#181c3d',
                },
                components: {
                    Dropdown: {
                        zIndexPopup:100000
                    }
                },
            }}
        >
            <Dropdown
                menu={{
                    items,
                }}
                trigger={['click']}
            >
                <a onClick={(e) => e.preventDefault()} className={styles.button}>
                    <Space>
                        Баланс: {formatCurrency(balance,"cost")}
                        <DownOutlined />
                    </Space>
                </a>
            </Dropdown>
        </ConfigProvider>
    );
}

export default DropDownBalance;