import React, { useContext } from 'react';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { View, Text, StyleSheet } from 'react-native';
import CoursesStack from './CoursesStack';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { UserContext } from '../context/UserContext';

const Drawer = createDrawerNavigator();

function CustomDrawerContent(props) {
  const { user, logout } = useContext(UserContext);
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{flex:1}}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Bonjour {user?.pseudo ?? ''}</Text>
      </View>

      
      <DrawerItem
        label="Produits / Cours"
        onPress={() => props.navigation.navigate('CoursesStack')}
      />
      <DrawerItem
        label="Profil"
        onPress={() => props.navigation.navigate('Profile')}
      />
      <DrawerItem
        label="Paramètres"
        onPress={() => props.navigation.navigate('Settings')}
      />

      <View style={{flex:1}} />

      <DrawerItem
        label="Déconnexion"
        onPress={() => {
          logout();
        }}
      />
    </DrawerContentScrollView>
  );
}

export default function MainDrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{ headerShown: true }}
    >
      <Drawer.Screen
        name="CoursesStack"
        component={CoursesStack}
        options={{ title: 'Cours' }}
      />
      <Drawer.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profil' }} />
      <Drawer.Screen name="Settings" component={SettingsScreen} options={{ title: 'Paramètres' }} />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  greeting: {
    fontSize: 18,
    fontWeight: '700',
  },
});
