import React from 'react';
import { motion } from "framer-motion";
import firebase from "firebase";
import {db} from "./firebase";
import "./Contribute.scss";

class Contribute extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            neighborhood: '',
            shopName: '',
            shopPhone: '',
            shopAddress: '',
            shopURL: '',
            shopDescription: '',
            shopZip: '',            
        };
        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleChange = this.handleChange.bind(this);
    }
    handleChange(event) {
        this.setState({ value: event.target.value })
    }

    handleSubmit(event) {        
        event.preventDefault();
        const db = firebase.firestore();
        db.settings({
          timestampsInSnapshots: true
        });

        // Add a new document in collection "cities"        
        db.collection("locations").add({
            shopName: this.state.shopName,
            shopPhone: this.state.shopPhone,
            shopStreetAddress: this.state.shopAddress,
            shopURL: this.state.shopURL,
            shopDescription: this.state.shopDescription,
            shopZip: this.state.shopZip,
        })
        // this.setState({
        //     shopName: '',
        //     shopPhone: '',
        //     shopAddress: '',
        //     shopURL: '',
        //     shopDescription: '',
        //     shopZip: '',     
        // })
        .then(function() {
            console.log("Document successfully written!");
        })
        .catch(function(error) {
            console.error("Error writing document: ", error);
        })
    }


    //render the form
    render() {
        return (
            <div className="contribute">
                <h1>Add a Location</h1>
                <form onSubmit={this.handleSubmit}>
                    <input type="text" className="shopName" placeholder="Coffee Shop Name" value={this.setState.shopName} />
                    <label>
                        Choose a neighborhood:
                        <select className="neighborhood" name="neighborhood" value={this.neighborhood} onChange={this.handleChange}>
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
                    <input type="text" name="shopAddress" placeholder="Street Address" value={this.setState.shopAddress} />
                    <input type="text" name="shopZip" placeholder="Zip" value={this.setState.shopZip} />
                    <input type="url" name="shopURL" placeholder="URL" value={this.setState.shopURL} />
                    <input type="tel" name="shopPhone" placeholder="(___) - ____" value={this.setState.shopPhone} />                    
                    <textarea rows="8" name="shopDescription" placeholder="Write a description..." value={this.setState.shopDescription} ></textarea>
                    <motion.input type="submit" value="Submit" />           
                </form>
            </div>           
        )
    }
}
export default Contribute