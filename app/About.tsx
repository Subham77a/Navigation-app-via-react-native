import React from "react";
import { View, Text } from "react-native";

const About=()=>{
    return (
        <View style={{
            flex:1,
            justifyContent:"center",
            alignItems:"center",
            backgroundColor:"green"
        }}>
            <Text style={{color:"black"}}>This is our about page and we are navigated here</Text>
        </View>
    )
}
export default About;