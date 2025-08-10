
import React from 'react';
import { View, Text, Switch } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import PrimaryButton from '../../components/PrimaryButton';
import { toggleTheme } from '../../core/themeSlice';
import { RootState } from '../../core/store';

const SettingsScreen = () => {
  const dispatch = useDispatch();
  const isDarkMode = useSelector((state: RootState) => state.theme.isDarkMode);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Settings Screen</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 20 }}>
        <Text>Dark Mode</Text>
        <Switch value={isDarkMode} onValueChange={() => dispatch(toggleTheme())} />
      </View>
      <PrimaryButton onPress={() => {}} text="Logout" />
    </View>
  );
};

export default SettingsScreen;
