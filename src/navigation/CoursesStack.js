import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CoursesScreen from '../screens/CoursesScreen';
import CourseDetail from '../screens/CourseDetail';

const Stack = createNativeStackNavigator();

export default function CoursesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Courses" 
        component={CoursesScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="CourseDetail" 
        component={CourseDetail}
        options={{ 
          title: 'Détail du cours',
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      />
    </Stack.Navigator>
  );
}