import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  TouchableOpacity, 
  Modal, 
  Button, 
  FlatList, 
  Switch,
  SafeAreaView, 
  ScrollView
} from 'react-native';

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [isSwitchEnabled, setIsSwitchEnabled] = useState(false);

  const flatListData = [
    { id: '1', text: 'First item' },
    { id: '2', text: 'Second item' },
    { id: '3', text: 'Third item' },
    { id: '4', text: 'Fourth item' },
    { id: '5', text: 'Fifth item' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>UI Component Showcase</Text>

        {/* 1. Image */}
        <View style={styles.componentContainer}>
          <Text style={styles.componentTitle}>1. &lt;Image&gt;</Text>
          <Text style={styles.description}>The Image component is used to display different types of images.</Text>
          <Image
            style={styles.image}
            source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          />
        </View>

        {/* 2. TouchableOpacity */}
        <View style={styles.componentContainer}>
          <Text style={styles.componentTitle}>2. &lt;TouchableOpacity&gt;</Text>
          <Text style={styles.description}>A wrapper for making views respond properly to touches. On press down, the opacity of the wrapped view is decreased.</Text>
          <TouchableOpacity style={styles.touchable} onPress={() => alert('TouchableOpacity Pressed!')}>
            <Text style={styles.touchableText}>Press Me</Text>
          </TouchableOpacity>
        </View>

        {/* 3. Modal */}
        <View style={styles.componentContainer}>
          <Text style={styles.componentTitle}>3. &lt;Modal&gt;</Text>
          <Text style={styles.description}>The Modal component is a simple way to present content above an enclosing view.</Text>
          <Button title="Show Modal" onPress={() => setModalVisible(true)} />
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => setModalVisible(false)}
          >
            <View style={styles.centeredView}>
              <View style={styles.modalView}>
                <Text style={styles.modalText}>This is a modal!</Text>
                <Button title="Hide Modal" onPress={() => setModalVisible(false)} />
              </View>
            </View>
          </Modal>
        </View>

        {/* 4. Switch */}
        <View style={styles.componentContainer}>
          <Text style={styles.componentTitle}>4. &lt;Switch&gt;</Text>
          <Text style={styles.description}>A component that renders a boolean input, also known as a toggle switch.</Text>
          <Switch
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={isSwitchEnabled ? "#f5dd4b" : "#f4f3f4"}
            onValueChange={() => setIsSwitchEnabled(previousState => !previousState)}
            value={isSwitchEnabled}
          />
          <Text>Switch is {isSwitchEnabled ? 'ON' : 'OFF'}</Text>
        </View>

        {/* 5. FlatList */}
        <View style={styles.componentContainer}>
          <Text style={styles.componentTitle}>5. &lt;FlatList&gt;</Text>
          <Text style={styles.description}>A performant interface for rendering basic, flat lists. It only renders items that are currently on screen.</Text>
          <FlatList
            data={flatListData}
            renderItem={({ item }) => <Text style={styles.listItem}>{item.text}</Text>}
            keyExtractor={item => item.id}
            style={styles.list}
          />
        </View>

        <StatusBar style="auto" />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  componentContainer: {
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 8,
  },
  componentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  description: {
    textAlign: 'center',
    marginBottom: 10,
    color: '#555',
  },
  image: {
    width: 50,
    height: 50,
  },
  touchable: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 5,
  },
  touchableText: {
    color: '#fff',
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center"
  },
  list: {
    width: '100%',
  },
  listItem: {
    padding: 10,
    fontSize: 16,
    textAlign: 'center',
  },
});
