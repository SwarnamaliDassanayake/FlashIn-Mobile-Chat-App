import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  SafeAreaView,
  View,
  TextInput,
  Image,
  Pressable,
  Alert,

} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';


export function SignIn({ navigation }) {

const [mobile, setMobile] = useState(null);
const [password, setPassword] = useState(null);

const ui = (
  <SafeAreaView style={styles.signInMain}>
    <View style={styles.signInView}>
      <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3845/3845868.png' }} style={styles.signInImage} />
      <Text style={styles.signInName}>FlashIn</Text>

    </View>

    <View style={styles.signInView1}>
      <Icon style={styles.signInIcon1} name="mobile" />
      <TextInput style={styles.signInInput}
        autoCorrect={false}
        inputMode={"numeric"}
        maxLength={10}
        placeholder={"Your Mobile"}
        placeholderTextColor="gray"
        onChangeText={setMobile}
      
      />
    </View>

    <View style={styles.signInView1}>
      <Icon style={styles.signInIcon1} name="lock" />
      <TextInput style={styles.signInInput}
        secureTextEntry={true}
        placeholder={"Your Password"}
        placeholderTextColor="gray" 
        onChangeText={setPassword}
      />
    </View>

    <Pressable style={styles.signInButton1} onPress={signInprocess}>
      <Text style={styles.ButtonText1}>Sign In</Text>
    </Pressable>

    <Pressable style={styles.signInButton2} >
      <Text style={styles.ButtonText1}>New User? Go To Sign Up</Text>
    </Pressable>
  </SafeAreaView>
);
return ui;


function signInprocess() {
  var jsRequestObject = { mobile: mobile, password: password };
  var jsonRequestText = JSON.stringify(jsRequestObject);

  var formData = new FormData();
  formData.append('jsonRequestText', jsonRequestText);

  var request = new XMLHttpRequest();
  request.onreadystatechange = function () {
    if (request.readyState == 4 && request.status == 200) {
      var jsonResponseText = request.responseText;
      var jsResponseObject = JSON.parse(jsonResponseText);

      if (jsResponseObject.msg == "Error") {
        Alert.alert('Message', 'Invalid Details');
      } else {
        var userObject = jsResponseObject.user;
        Alert.alert("Message", "Hello " + userObject.name);
        AsyncStorage.setItem('user', JSON.stringify(userObject));

        //navigate to HOME 
        navigation.navigate('Home');
      }
    }
  };
  request.open("POST", "http://10.0.2.2/react_chat/signIn.php", true);
  request.send(formData);
}
}

const styles = StyleSheet.create({
  //signIn
  ButtonText1: {
    color: "white",
    fontSize: 18,
  },
  signInButton1: {
    width: "80%",
    height: 40,
    color: "white",
    backgroundColor: "#303030",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  signInButton2: {
    width: "80%",
    height: 40,
    color: "white",
    backgroundColor: "#137909",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  signInView1: {
    flexDirection: "row",
    alignItems: "center",
  },
  signInIcon1: {
    fontSize: 20,
    position: "absolute",
    color:"gray",
    start: 15,
  },
  signInInput: {
    width: "80%",
    height: 45,
    fontSize: 15,
    color:"black",
    borderRadius: 10,
    borderBottomColor: "#C2C2C2",
    borderColor: "#E5FBFF",
    borderWidth: 1,
    paddingStart: 35,
  },
  signInMain: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 25,
    backgroundColor: "#E5FBFF",
  },
  signInName: {
    fontFamily: "ToetheLineless",
    fontSize: 45,
    paddingVertical: 15,
    color: 'blue',
  },
  signInImage: {
    width: 130,
    height: 130,
    borderRadius: 30,
  },
  signInView: {
    alignItems: 'center',
  },
});