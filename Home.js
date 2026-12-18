import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  SafeAreaView,
  View,
  TextInput,
  Image,
  FlatList,
  Pressable,
  

} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function Home({ navigation }) {

  const [searchText, setSearchText] = useState("");

  const [items, setItems] = useState([]);

  async function loadFriendList(text) {

    const userJSONText = await AsyncStorage.getItem("user");
    const formData = new FormData();
    formData.append('userJSONText', userJSONText);
    formData.append('text', text);

    var request = new XMLHttpRequest();
    request.onreadystatechange = function () {
      if (request.readyState == 4 && request.status == 200) {
        setItems(JSON.parse(request.responseText));

      }
    };

    request.open("POST", 'http://10.0.2.2/react_chat/load_users.php', true);
    request.send(formData);
  }

  function start() {
    loadFriendList("");
  }

  useEffect(start, []);

  const ui = (
    <SafeAreaView style={styles.home}>
      <Text style={styles.hometext1}>Message</Text>
      <View style={styles.homeview1}>
        <TextInput style={styles.homeInput1}
          autoCorrect={false}
          placeholder={"Search..."}
          onChangeText={start2} />

          <Icon name="search"
            size={24} color="#900"
            style={styles.homeInputImage} />
       
      </View>

      <FlatList data={items} renderItem={itemUi} />
    </SafeAreaView>
  );

  return ui;

  function start2(text) {
    setSearchText(text);
    loadFriendList(text);
  }

  function itemUi({ item }) {

    const ui = (

      <Pressable onPress={friend}>
        <View style={styles.item} >
          <Image source={{ uri: "http://10.0.2.2/react_chat/" + item.pic }} style={styles.itemImage} />
          <View style={styles.itemView1}>
            <Text style={styles.itemText1}>{item.name}</Text>
            <Text style={styles.itemText2}>{item.msg}</Text>
          </View>
          <View style={styles.itemView2}>
            <Text style={styles.itemText3}>{item.time}</Text>

            <View style={styles.itemShape1}>
              <Text style={styles.itemText4}>{item.count}</Text>
            </View>

          </View>

        </View>
      </Pressable>

    );
    return ui;

    function friend() {
      //navigate to HOME 
      const obj = {
        "name": item.name,
        "id": item.id,
        "img": "http://10.0.2.2/react_chat/" + item.pic
      };
      navigation.navigate('Chat', obj);
    }

  }

}

const styles = StyleSheet.create({

  //home
  home: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: "#F7FEFF",
  },
  hometext1: {
    fontSize: 40,
    paddingVertical: 15,
    color: '#000099',
    fontFamily: "Courgette-Regular",
  },
  homeInput1: {
    height: 45,
    borderStyle: 'solid',
    borderWidth: 2,
    width: '90%',
    borderRadius: 20,
    fontSize: 20,
    paddingStart: 15,
    paddingEnd: 45,
    borderColor: 'blue',
    backgroundColor: '#FFFEE9',
  },
  homeview1: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  homeInputImage: {
    position: "absolute",
    right: 20,
    marginTop: -13,
  },
  item: {
    flexDirection: 'row',
    paddingVertical: 15,
  },
  itemImage: {
    width: 50,
    height: 50,
    borderRadius: 50,
  },
  itemText1: {
    color: 'black',
    fontSize: 18,
    fontWeight: 'bold',
  },
  itemText2: {
    fontSize: 16,
    color: '#9E9F9F',
  },
  itemText3: {
    fontSize: 12,
    color: '#6F6F6F',
  },
  itemText4: {
    fontSize: 13,
    color: 'white',
    fontWeight: 'bold',
  },
  view1: {
    justifyContent: 'center',
    paddingHorizontal: 20,
    width: '59%',
  },
  itemShape1: {
    width: 18,
    height: 18,
    backgroundColor: "#D20000",
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  itemView1: {
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  itemView2: {
    alignItems: "flex-end",
    justifyContent: "center",
  },

});