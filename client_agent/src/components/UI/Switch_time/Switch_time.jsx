import React, {useContext, useEffect, useState} from 'react';
import styles from './Switch.module.css';
import {Context} from "../../../index"; // Подключаем файл модульных стилей
import {observer} from "mobx-react-lite";
import {Space, DatePicker, ConfigProvider, theme} from "antd";

const {RangePicker} = DatePicker;

function SwitchTime() {
    const {store} = useContext(Context)
    const [state_picker, setState_picker] = useState(false)
    const [datasString,setDatasString] = useState([null,null])
    
    const handleDateChange = (dates, dateStrings) => {
        console.log(dateStrings)
        if (dateStrings === ['',''] || (dateStrings[0]==='' || dateStrings[1]==='0') ){
            setState_picker(false);
            store.set_date_stat("week")

        }
        else{
            store.set_date_stat(dateStrings)

        }
    };
    const handleStartDateChange = (date, dateString) => {
        setDatasString(prev => {
          const newRange = [...prev];
          newRange[0] = dateString;
          return newRange;
        });
      };
    
      const handleEndDateChange = (date, dateString) => {
        setDatasString(prev => {
          const newRange = [...prev];
          newRange[1] = dateString;
          return newRange;
        });
      };
    useEffect(()=>{
        if (datasString[0] && datasString[1]){
            store.set_date_stat(datasString)
            
        }
        
        
    }, [datasString])
    return (
        <div className={styles.switchContainer}>
            <div style={{display:"flex",flexDirection:"row"}}>

            
            
            </div>
            {/*<Space direction="vertical" size={1}>*/}
            <ConfigProvider
                theme={{

                    algorithm: theme.darkAlgorithm,
                    token: {
                        colorTextPlaceholder: '#ffffff',
                        colorBgBase: "#181c3d",

                    },
                    components: {
                        DatePicker: {
                            cellActiveWithRangeBg: "#00b96b",
                            hoverBg: "#181c3d",
                            addonBg: "#181c3d",
                            colorText: '#ffffff',
                            colorRangeBg: '#00b96b',
                            

                            activeBg: "#007bff",
                            multipleItemColorDisabled: "#ffffff",
                            multipleSelectorBgDisabled: "#ffffff"

                        }
                    },
                }}
            >
                
                    {!store.isPhone?
                    <Space direction="vertical" size={12}>
                    <RangePicker onChange={handleDateChange}
                    placeholder={['Дата от', 'Дата до']} // Custom placeholder text

                    onClick={() => setState_picker(true)}/></Space>:
                    
<div style={{display:"flex",gap:"10px"}}><DatePicker onChange={handleStartDateChange} placeholder='Дата от'/><DatePicker onChange={handleEndDateChange} placeholder='Дата до'/></div>
                    }
                    

                
            </ConfigProvider>
            );


            {/*</Space>*/}


        </div>
    );
}

export default observer(SwitchTime);