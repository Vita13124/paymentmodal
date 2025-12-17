import React, { useContext ,useEffect , useState} from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { observer } from 'mobx-react-lite';


import "./vars_main.css"
import "./fonts_main.css"
import {Context} from "./index";
import {routes} from "./routes";
// index.js или App.js

const MainApp = observer(() => {
    const {store} = useContext(Context)
   
    // Пример асинхронной функции
    
    
    return (
        <BrowserRouter>
            {/* <Navbar /> */}
            
            {Object.keys(store.messages).length > 0 && (
                <div className="containerSuccsesMessages">
                    {Object.keys(store.messages).map((key,index) => {
                        const value = store.messages[key];
                        
                        
                        return (
                        

                        <value.type key={key} disappear={value.disappear} index={key} message={value.message}
                            onClose={() => store.delete_message(key)} />
                    )})}
                </div>
            )}
            

            
            <Routes>

               
                {routes.map(route=>
                    <Route path={route.path} element={route.component}/>

                )}






                {/*<Route path="/*" element={<Navigate to="/partner_dashboard />} />*/}

            </Routes>
            


        </BrowserRouter>
    );
});

export default MainApp;