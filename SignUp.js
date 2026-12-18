import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  SafeAreaView,
  View,
  TextInput,
  Image,
  Button,
  Alert,
  Pressable,

} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import SelectDropdown from 'react-native-select-dropdown';


//signup
export function SignUp({navigation}) {
  const [mobileNumber, setMobileNumber] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [verifyPassword, setVerifyPassword] = useState('');
  const [country, setCountry] = useState('');
  const [profileImage, setProfileImage] = useState(null);

  const [countries, setCountries] = useState([]);

  const ui = (
    <SafeAreaView style={styles2.signUpMain}>
      <View style={styles2.signUpView}>
        <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3845/3845868.png' }} style={styles2.signUpImage} />
        <Text style={styles2.signUpName}>FlashIn</Text>

      </View>


      <View style={styles2.view1}>
        <Text style={styles2.text1}>Mobile</Text>
        <TextInput style={styles2.input1}
          autoCorrect={false}
          maxLength={10}
          keyboardType={"numeric"}
          onChangeText={setMobileNumber} />
      </View>

      <View style={styles2.view1}>
        <Text style={styles2.text1}>Name</Text>
        <TextInput style={styles2.input1}
          autoCorrect={false}
          onChangeText={setName} />
      </View>

      <View style={styles2.view1}>
        <Text style={styles2.text1}>Password</Text>
        <TextInput style={styles2.input1}
          autoCorrect={false}
          secureTextEntry={true}
          onChangeText={setPassword}
        />

      </View>
      <View style={styles2.view1}>
        <Text style={styles2.text1}>Verify Password</Text>
        <TextInput style={styles2.input1}
          autoCorrect={false}
          secureTextEntry={true}
          onChangeText={setVerifyPassword}
        />
      </View>

      <View style={styles2.view1}>
        <Text style={styles2.text1}>Country</Text>

        <SelectDropdown
          data={countries}
          onSelect={setCountry}

        />
      </View>

    
      <Pressable style={styles2.signUpButton1} onPress={selectProfilePicture}>
      <Text style={styles2.ButtonText1}>select Profile Picture</Text>
    </Pressable>


      <Button title='Sign Up' onPress={signUpRequest} />

    </SafeAreaView>
  );

  function loadCountries() {

    var request = new XMLHttpRequest();
    request.onreadystatechange = function () {
      if (request.readyState == 4 && request.status == 200) {
        var countryArray = JSON.parse(request.responseText);
        setCountries(countryArray);
      }
    };
    request.open('GET', 'http://10.0.2.2/react_chat/load_countries.php', true);
    request.send();
  }
  loadCountries();

  async function selectProfilePicture() {
    const options = {
      mediaType: 'photo',
    };

    const result = await launchImageLibrary(options);

    if (result.didCancel) {
      Alert.alert("Message", "No Image");
    } else {
      const imageObject = {
        "uri": result.assets[0].uri.replace('file://', ''),
        "name": "profile.png",
        "type": "image/png",
      };
      setProfileImage(imageObject);
    }
  }

  function signUpRequest() {

    var form = new FormData();
    form.append('mobile', mobileNumber);
    form.append('name', name);
    form.append('password', password);
    form.append('verifyPassword', verifyPassword);
    form.append('country', country);
    form.append('profile_picture', profileImage);

    //form.append("profile_picture", profile_picture);
    var request = new XMLHttpRequest();
    request.onreadystatechange = function () {
      if (request.readyState == 4 && request.status == 200) {
        Alert.alert('Welcome', request.responseText);

         //navigate to SignIn 
         navigation.navigate('SignIn');
      }
    };
    request.open("POST", 'http://10.0.2.2/react_chat/signUp.php', true);
    request.send(form);
  }

  return ui;
}



const styles2 = StyleSheet.create(
  {
    signUpMain: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      gap: 25,
      backgroundColor: "#E5FBFF",
    },
    view1: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
      marginTop:-5,

    },
    text1: {
      fontSize: 18,
      color: 'black',
      marginRight:10,
    },
    input1: {
      width: "50%",
      height: 37,
      fontSize: 15,
      borderRadius: 10,
      borderColor: "#C2C2C2",
      //borderColor:"#E5FBFF",
      borderWidth: 1,
      paddingStart: 12,
    },
    signUpName: {
      fontFamily: "ToetheLineless",
      fontSize: 35,
      paddingVertical: 15,
      color: 'blue',
    },
    signUpView: {
      alignItems: 'center',
    },
    signUpImage: {
      width: 90,
      height: 90,
      borderRadius: 30,
    },
    signUpButton1: {
      width: "60%",
      height: 40,
      color: "white",
      backgroundColor: "#CFB203",
      borderRadius: 20,
      justifyContent: "center",
      alignItems: "center",
      marginTop:-5,
      marginBottom:-10,
    },
    ButtonText1: {
      color: "black",
      fontSize: 18,
    },
  
  }
);


