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
            submitText: 'Submit'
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

        // write to firestore db      
        db.collection("locations").add({            
            shopPhone: this.state.shopPhone,
            shopURL: this.state.shopURL,
            shopDescription: this.state.shopDescription,
            shopZip: this.state.shopZip,
            shopName: this.state.shopName,
            shopStreetAddress: this.state.shopAddress,
        })                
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
                <h1>Add a new location</h1>
                <form className="contributeForm" onSubmit={this.handleSubmit}>
                    <input type="text" className="shopName" name="shopName" placeholder="Coffee Shop Name" value="" onChange={this.handleChange} />
                    <label>
                        Choose a neighborhood:
                        <select className="neighborhood" name="neighborhood" value={this.state.neighborhood} onChange={this.handleChange}>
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
                            <option value="Decatur">Decatur</option>
                        </select>
                    </label>
                    <input type="text" name="shopAddress" placeholder="Street Address" value={this.setState.shopStreetAddress} onChange={this.handleChange} />
                    <input type="text" name="shopZip" placeholder="Zip" value={this.setState.shopZip} onChange={this.handleChange} />
                    <input type="url" name="shopURL" placeholder="URL" value={this.setState.shopURL} onChange={this.handleChange} />
                    <input type="tel" placeholder="(___) - ____" value={this.setState.shopPhone} onChange={this.handleChange} />                    
                    <textarea rows="8" name="shopDescription" placeholder="Write a description..." value={this.state.shopDescription} onChange={this.handleChange}></textarea>
                    <motion.input type="submit" value={this.state.submitText} />
                </form>
            </div>           
        )
    }
}
export default Contribute