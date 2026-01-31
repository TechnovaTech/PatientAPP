import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { DoctorStackParamList } from './types';
import DoctorListScreen from '../screens/doctors/DoctorListScreen';
import DoctorDetailsScreen from '../screens/doctors/DoctorDetailsScreen';
import ConsultationRequestScreen from '../screens/doctors/ConsultationRequestScreen';
import ConsultationStatusScreen from '../screens/doctors/ConsultationStatusScreen';
import VideoCallScreen from '../screens/doctors/VideoCallScreen';
import ConsultationCompleteScreen from '../screens/doctors/ConsultationCompleteScreen';

const Stack = createStackNavigator<DoctorStackParamList>();

const DoctorNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DoctorList" component={DoctorListScreen} />
      <Stack.Screen name="DoctorDetails" component={DoctorDetailsScreen} />
      <Stack.Screen name="ConsultationRequest" component={ConsultationRequestScreen} />
      <Stack.Screen name="ConsultationStatus" component={ConsultationStatusScreen} />
      <Stack.Screen name="VideoCall" component={VideoCallScreen} />
      <Stack.Screen name="ConsultationComplete" component={ConsultationCompleteScreen} />
    </Stack.Navigator>
  );
};

export default DoctorNavigator;