
import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import styled from 'styled-components/native';

const ButtonContainer = styled(TouchableOpacity)`
  background-color: ${({ theme }) => theme.colors.primary};
  padding: ${({ theme }) => theme.spacing.medium}px;
  border-radius: 5px;
  align-items: center;
`;

const ButtonText = styled(Text)`
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.typography.body.fontSize}px;
`;

interface PrimaryButtonProps {
  onPress: () => void;
  text: string;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({ onPress, text }) => {
  return (
    <ButtonContainer onPress={onPress}>
      <ButtonText>{text}</ButtonText>
    </ButtonContainer>
  );
};

export default PrimaryButton;
