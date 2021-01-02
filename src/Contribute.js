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
            shopLong: '',
            shopLat: '',
            submitText: 'Submit'
        };
        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleChange = this.handleChange.bind(this);
    }

    handleChange(name, event) {
        console.log(event);
        this.setState({ [name]: event.target.value })
    }

    handleSubmit(event) {      
        event.preventDefault();
        const db = firebase.firestore();

        console.log(this.state);

        // write to firestore db      
        db.collection("locations").add({            
            shopPhone: this.state.shopPhone,
            shopURL: this.state.shopURL,
            shopDescription: this.state.shopDescription,
            shopZip: this.state.shopZip,
            shopName: this.state.shopName,
            shopStreetAddress: this.state.shopAddress,
            neighborhood: this.state.neighborhood,
            shopLong: this.state.shopLong,
            shopLat: this.state.shopLat,
            timePosted: Date.now(),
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
                    <input type="text" className="shopName" name="shopName" placeholder="Coffee Shop Name" value={this.state.shopName} onChange={(event) => this.handleChange('shopName', event)} />
                    <label>
                        Choose a neighborhood:
                        <select className="neighborhood" name="neighborhood" value={this.state.neighborhood} onChange={(event) => this.handleChange('neighborhood', event)}>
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
                    <input type="text" name="shopAddress" placeholder="Street Address" value={this.state.shopStreetAddress} onChange={(event) => this.handleChange('shopAddress', event)} />
                    <input type="text" name="shopZip" placeholder="Zip" maxLength="5" pattern="\d*" value={this.state.shopZip} onChange={(event) => this.handleChange('shopZip', event)} />
                    <input type="url" name="shopURL" placeholder="URL" value={this.state.shopURL} onChange={(event) => this.handleChange('shopURL', event)}  />
                    <input type="tel" name="shopPhone" placeholder="(___) - ____" maxLength="10" value={this.state.shopPhone} onChange={(event) => this.handleChange('shopPhone', event)} />                    
                    <div className="longLat">
                        <input type="text" placeholder="Longitude" value={this.state.shopLong} onChange={(event) => this.handleChange('shopLong', event)} />
                        <input type="text" placeholder="Latitude" value={this.state.shopLat} onChange={(event) => this.handleChange('shopLat', event)} />
                    </div>                    
                    <label htmlFor="shopDescription">What's great about this spot?</label>
                    <textarea rows="8" name="shopDescription" placeholder="Write a description..." value={this.state.shopDescription} onChange={(event) => this.handleChange('shopDescription', event)}></textarea>
                    <motion.input type="submit" value={this.state.submitText} />
                </form>
            </div>           
        )
    }
}
export default Contribute