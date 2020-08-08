import React from 'react';
import { motion } from 'framer-motion';
import './Sidebar.scss'

export function Sidebar() {
    return (
        <motion.div className="sidebar">
            This is my sidebar menu!
            Coffee shop list appears here. 
        </motion.div>
    )
}

export default Sidebar;