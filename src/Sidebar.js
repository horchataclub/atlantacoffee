import React from 'react';
import { motion } from 'framer-motion';
import './Sidebar.scss'
import Contribute from './Contribute';

export function Sidebar() {
    return (
        <motion.div className="sidebar">
            <div className="row">
                <h1>Atlanta Coffee</h1>
                This is my sidebar menu!
                Coffee shop list appears here.                
            </div>
            <div className="row">
                <Contribute />
            </div>            
        </motion.div>
    )
}

export default Sidebar;