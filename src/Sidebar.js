import React from 'react';
import { motion } from 'framer-motion';
import Contribute from './Contribute';
import firebase from "firebase";
import {db} from "./firebase";
import './Sidebar.scss';


export function Sidebar() {    
    //wait til component renders the "coffeeShops" div 
    React.useEffect(
        () => {
            const coffeeShops = document.querySelector('.coffeeShops');
            db.collection("locations").get().then(function(querySnapshot) {
                querySnapshot.forEach(function(doc) {
                    coffeeShops.innerHTML += "<div class='coffeeShop'><h3>"+doc.data().shopName+"</h3><address>"+doc.data().shopAddress+"<div class='neighborhood'>"+doc.data().neighborhood+"</div></address><div class='tel'>"+doc.data().shopPhone+"</div></div>";
                });
            });            
        });
        return (
            <motion.div className="sidebar">            
                <h1>Atlanta Coffee</h1>
                This is my sidebar menu!
                Coffee shop list appears here.           
                <Contribute />
                <div className="coffeeShops"></div>            
            </motion.div>
        )
}

export default Sidebar;