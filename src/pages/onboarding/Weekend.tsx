import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const weekendVibes = [
  { id: 'outdoors', label: 'Outdoor adventures', icon: '🌲' },
  { id: 'cozy', label: 'Cozy indoors', icon: '🛋️' },
  { id: 'cultural', label: 'Cultural exploration', icon: '🎭' },
  { id: 'active', label: 'Active & sporty', icon: '🏃' },
];

export default function WeekendScreen() {
  const navigation = useNavigation();
  const [selectedVibes, setSelectedVibes] = useState<string[]>([]);

  const toggleVibe = (vibeId: string) => {
    setSelectedVibes(prev =>
      prev.includes(vibeId)
        ? prev.filter(id => id !== vibeId)
        : [...prev, vibeId]
    );
  };

  const handleContinue = () => {
    navigation.navigate('OnboardingProfile' as never);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Weekend Vibes</Text>
        <Text style={styles.subtitle}>What do you enjoy on weekends?</Text>

        <View style={styles.optionsContainer}>
          {weekendVibes.map((vibe) => (
            <TouchableOpacity
              key={vibe.id}
              style={[
                styles.option,
                selectedVibes.includes(vibe.id) && styles.optionSelected
              ]}
              onPress={() => toggleVibe(vibe.id)}
            >
              <Text style={styles.optionIcon}>{vibe.icon}</Text>
              <Text style={[
                styles.optionText,
                selectedVibes.includes(vibe.id) && styles.optionTextSelected
              ]}>
                {vibe.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, selectedVibes.length === 0 && styles.buttonDisabled]}
          onPress={handleContinue}
          disabled={selectedVibes.length === 0}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#1C1C1E',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 40,
  },
  optionsContainer: {},
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E5EA',
    marginBottom: 12,
  },
  optionSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#F0F8FF',
  },
  optionIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  optionText: {
    fontSize: 16,
    color: '#1C1C1E',
    flex: 1,
  },
  optionTextSelected: {
    color: '#007AFF',
    fontWeight: '600',
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#C7C7CC',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
