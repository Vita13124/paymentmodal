import React, { useState } from "react";
import { Select } from "antd";
import "./Select.css"
export default function TagSelect({ options, placeholder = "Выбери...", onChange }) {
    const OPTIONS = ['СБП', 'По номеру карты'];
    
    const [selectedItems, setSelectedItems] = useState([]);
    const filteredOptions = OPTIONS.filter(o => !selectedItems.includes(o));

    return (
        <div>
            <Select
                mode="multiple"
                value={selectedItems}
                onChange={setSelectedItems}
                theme="dark"
                style={{
                    width:"100%"
                }}
                options={filteredOptions.map(item => ({
                    value: item,
                    label: item,
                }))}
            />
        </div>
    );
}
