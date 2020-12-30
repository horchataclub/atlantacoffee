import firebase from "firebase";
import {db} from "./firebase";
import 'firebase/firestore';

export function SaveShopper() {    
    return (
        // Add a new document in collection "cities"        
        db.collection("locations").doc("location").set({
            shopName: "Los Angeles",
            shopPhone: "",
        })
        .then(function() {
            console.log("Document successfully written!");
        })
        .catch(function(error) {
            console.error("Error writing document: ", error);
        })
    )
}

export default SaveShopper