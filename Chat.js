import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  SafeAreaView,
  View,
  TextInput,
  Image,
  FlatList,
  TouchableOpacity,

} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function Chat({ route, navigation }) {

  const [chatText, setChatText] = useState();
  const [chatHistory, setChatHistoy] = useState([]);

  async function sendRequest(){
    
    const form = new FormData();
    
    var userJsonText = await AsyncStorage.getItem('user');
    var userJSObject = JSON.parse(userJsonText);

    form.append("id1", userJSObject.id);
    form.append("id2", route.params.id);
  
    var request = new XMLHttpRequest();
    request.onreadystatechange = function () {
      if (request.readyState == 4 && request.status == 200) {
        var responseText = request.responseText;
        var responseArray = JSON.parse(responseText);
        setChatHistoy(responseArray);
      }
    };
    request.open('POST', 'http://10.0.2.2/react_chat/load_chat.php', true);
    request.send(form);
  }
 

  async function saveChat() {
    var userJsonText = await AsyncStorage.getItem('user');
    var formUserObject = JSON.parse(userJsonText);

    var requestObject = {
      "from_user_id": formUserObject.id,
      "to_usr_id": route.params.id,
      "message": chatText,
    };

    const formData = new FormData();
    formData.append('requestJSON', JSON.stringify(requestObject));

    var request = new XMLHttpRequest();
    request.onreadystatechange = function () {
      if (request.readyState == 4 && request.status == 200) {

      }
    };

    request.open('POST', 'http://10.0.2.2/react_chat/save_chat.php', true);
    request.send(formData);

  }

  const ui = (
    <SafeAreaView style={styles.chat} >
      <Text style={styles.chatText1}>Chat</Text>

      <View style={styles.nameView}>

        <Image source={{ uri: route.params.img }}
          style={styles.chatImage} />
        <Text style={styles.chatText2}>{route.params.name}</Text>
      </View>

      <FlatList data={chatHistory} renderItem={chatItem} />

      <View style={styles.chatSendView}>
        <TextInput style={styles.chatInput1}
          placeholder={"Type your message"}
          onChangeText={setChatText} />

        <TouchableOpacity onPress={saveChat}>
          <Icon name="send" style={styles.chatIcon1} />
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );

  function start(){
    setInterval(sendRequest,2000);
  }

  useEffect(start,[]);

  return ui;

}

function chatItem({ item }) {
  const itemUi = (
    <View style={item.side == "right" ? styles.chatViewRight : styles.chatViewLeft}>
      <Text>{item.msg}</Text>
      <View style={styles.chatView1}>
        <Text style={styles.chatText3}>{item.time}</Text>
        {item.side == "right" ? (
          <Icon name="check"
            size={13}
            style={item.status == "seen" ? styles.chatIconSeen : styles.chatIconSent}
          />
        ) : null}
      </View>
    </View>
  );
  return itemUi;
}

const styles = StyleSheet.create({
  //chat
  nameView: {
    flexDirection: "row",
    width: "100%",
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: -8,
  },
  chatSendView: {
    flexDirection: "row",
    width: "100%",
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  chatInput1: {
    width: '90%',
    height: 40,
    borderStyle: 'solid',
    borderWidth: 2,
    borderRadius: 10,
    fontSize: 18,
    paddingLeft: 10,
    borderColor: 'blue',
    
  },
  chatIcon1: {
    paddingHorizontal: 10,
    color: 'blue',
    fontSize: 25,
  },
  chatImage: {
    width: 50,
    height: 50,
    borderRadius: 50,
  },
  chatText4: {
    fontWeight: 'bold',
    color: 'black',
  },
  chatText3: {
    fontSize: 10,
    color: '#2b2b2b',
  },
  chatIconSeen: {
    paddingLeft: 10,
    color: '#2DBF2D',
  },
  chatIconSent: {
    paddingLeft: 10,
    color: '#FE8989',
  },
  chatList: {
    width: '100%',
    paddingVertical: 20,
  },
  chatViewRight: {
    backgroundColor: '#C1E8FF',
    paddingVertical: 5,
    paddingHorizontal: 10,
    alignSelf: 'flex-end',
    marginLeft: 5,
    marginTop: 5,
    borderRadius: 10,

  },
  chatViewLeft: {
    backgroundColor: '#FEF9CC',
    paddingVertical: 5,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
    marginLeft: 5,
    borderRadius: 10,
    marginTop: 5,
  },
  chat: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: "#F7FEFF",
  },
  chatText1: {
    fontSize: 43,
    paddingVertical: 15,
    color: '#000099',
    fontFamily: "Courgette-Regular",
  },
  chatText2: {
    fontSize: 27,
    color: '#2f3c3a',
    fontWeight: 'bold',
    paddingVertical: 10,
    marginLeft: 20,
  },
  chatView1: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});