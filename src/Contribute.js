import React from 'react';
import { motion } from "framer-motion";
// import SaveShopper from "./firestore";
import firebase from "firebase";
import 'firebase/firestore';
import {db} from './firebase';
import "./Contribute.scss";

class Contribute extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            // neighborhood: '',
            // shopName: '',
            // shopPhone: '',
            // shopAddress: '',
            // shopURL: '',
            // shopDescription: '',
            // shopZip: '',
            // value: 'Midtown'
        };

        this.handleChange = this.handleChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    handleChange(event) {
        this.setState({ value: event.target.value })
    }

    handleSubmit(event) {
        console.log("Form Submitted");
        event.preventDefault();
        const db = firebase.firestore();
        db.settings({
          timestampsInSnapshots: true
        });

        const userRef = db.collection("locations").add({
            neighborhood: this.state.neighborhood,
            shopName: this.state.shopName,
            shopPhone: this.state.shopPhone,
            shopStreetAddress: this.state.shopAddress,
            shopURL: this.state.shopURL,
            shopDescription: this.state.shopDescription,
            shopZip: this.state.shopZip,
          });  
    }


    //render the form
    render() {
        return (
            <div className="contribute">
                <form onSubmit={this.handleSubmit}>
                    <input type="text" className="shopName" placeholder="Coffee Shop Name" value={this.state.shopName} />
                    <label>
                        Choose a neighborhood:
                        <select className="neighborhood" name="neighborhood" value={this.state.value} onChange={this.handleChange}>
                            <option value="Midtown">Midtown</option>
                            <option value="West Midtown">West Midtown</option>
                            <option value="Old Fourth Ward">Old Fourth Ward</option>                    
                            <option value="Inman Park">Inman Park</option>
                            <option value="East Atlanta">East Atlanta</option>
                            <option value="Armour Yards">Armour Yards</option>
                            <option value="Atlantic Station">Atlantic Station</option>                                                            
                            <option value="Grant Park">Grant Park</option>
                            <option value="Kirkwood">Kirkwood</option>
                            <option value="Oakhurst">Oakhurst</option>
                            <option value="Avondale Estates">Avondale Estates</option>
                            <option value={this.setState.shop}>Decatur</option>
                        </select>
                    </label>
                    <input type="text" name="shopAddress" placeholder="Street Address" value={this.state.shopAddress} />
                    <input type="text" name="shopZip" placeholder="Zip" />
                    <input type="url" name="shopURL" placeholder="URL" value={this.state.shopURL} />
                    <input type="tel" name="shopPhone" placeholder="(___) - ____" />                    
                    <textarea rows="8" name="shopDescription" placeholder="Write a description..." value={this.state.shopDescription} ></textarea>
                    <motion.input type="submit" value="Submit" />           
                </form>
            </div>           
        )
    }
}
export default Contribute