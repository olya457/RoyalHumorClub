import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Pressable,
  Image,
  ScrollView,
  Share,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BG = require('../assets/bg.png');
const ICON_SHARE = require('../assets/icon_share.png');
const ICON_TRASH = require('../assets/icon_trash.png');
const KEY_JOKES = 'my_jokes_v1';
const KEY_RATINGS = 'joke_ratings_v1';

export default function SettingsScreen() {
  const [vibration, setVibration] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const doShare = async () => {
    try {
      await Share.share({ message: 'Check out this awesome Joke App!' });
    } catch (e) {
      console.log(e);
    }
  };

  const clearHistoryEverywhere = async () => {
    try {
      await AsyncStorage.multiRemove([KEY_JOKES, KEY_RATINGS]);

      Alert.alert('Done', 'History has been cleared.');
    } catch (e) {
      console.log(e);
      Alert.alert('Error', 'Failed to clear data. Try again.');
    }
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear Data',
      'Are you sure you want to delete all saved history and ratings? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: clearHistoryEverywhere },
      ]
    );
  };

  return (
    <ImageBackground source={BG} style={styles.bg} resizeMode="cover">
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.settingsBox}>
            <View style={styles.innerBorder} />

            <View style={styles.row}>
              <Text style={styles.rowText}>Vibration</Text>
              <Switch
                value={vibration}
                onValueChange={setVibration}
                trackColor={{ false: '#767577', true: '#fff' }}
                thumbColor={vibration ? '#F2B300' : '#f4f3f4'}
              />
            </View>

            <View style={styles.separator} />

            <View style={styles.row}>
              <Text style={styles.rowText}>Notifications</Text>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: '#767577', true: '#fff' }}
                thumbColor={notifications ? '#F2B300' : '#f4f3f4'}
              />
            </View>

            <View style={styles.separator} />
            <View style={styles.row}>
              <Text style={styles.rowText}>Clear data</Text>

              <Pressable
                onPress={handleClearData}
                hitSlop={12}
                style={styles.iconBtn}
              >
                <Image source={ICON_TRASH} style={styles.rowIcon} />
              </Pressable>
            </View>

            <View style={styles.separator} />

            <Pressable style={styles.row} onPress={doShare}>
              <Text style={styles.rowText}>Share the app</Text>
              <Image source={ICON_SHARE} style={styles.rowIcon} />
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  safe: { flex: 1 },
  header: {
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '900',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  settingsBox: {
    width: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    borderWidth: 2,
    borderColor: '#F2B300',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 2,
  },
  innerBorder: {
    ...StyleSheet.absoluteFillObject,
    margin: 5,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 10,
  },
  rowText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  iconBtn: {
    padding: 2,
  },
  rowIcon: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
    tintColor: '#fff',
  },
  separator: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    marginHorizontal: 10,
  },
});
