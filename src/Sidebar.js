import React from 'react';
import { motion } from 'framer-motion';
import Contribute from './Contribute';
import firebase from "firebase";
import {db} from "./firebase";
import './Sidebar.scss';

class Sidebar extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      shops: []
    }
  }
  async componentDidMount() {
    const snapshot = await db.collection("locations").get();
    const shops = snapshot.docs.map((shopData, key) => {
      const shop = shopData.data();
      console.log('shop', shop);
      return (
        <div className='coffeeShop' key={key}>
          <h3>{shop.shopName}</h3>
          <address>
            {shop.shopStreetAddress}
            <div className='neighborhood'>{shop.neighborhood}</div>
          </address>
          <div className='tel'>+1 {shop.shopPhone}</div>
          <div className='shopDescription'>{shop.shopDescription}</div>
          <a className='shopURL' href={shop.shopURL} target="_blank" rel="noreferrer">Go to There</a>
        </div>
      )
    })
    this.setState({shops: shops});
  }
  render() {
    return (
      <motion.div className="sidebar">
          <div className="header">
          <h1>Atlanta Coffee</h1>
            This is my sidebar menu!
            Coffee shop list appears here.
          </div>        
        <Contribute />
        <div className="coffeeShops">
            {this.state.shops}
        </div>
      </motion.div>
    )
  }
}
export default Sidebar;