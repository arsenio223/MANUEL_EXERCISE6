import React from 'react';
import {
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useThemeStore } from '../store/useThemeStore';

export default function ThemeSelector() {
  const { theme, currentTheme, setTheme } = useThemeStore();
  const [modalVisible, setModalVisible] = React.useState(false);

  const themesList = [
    { id: 'light', name: 'Light Mode', icon: '☀️', description: 'Bright and clean' },
    { id: 'dark', name: 'Dark Mode', icon: '🌙', description: 'Easy on the eyes' },
  ];

  const selectTheme = async (themeId: string) => {
    await setTheme(themeId);
    setModalVisible(false);
  };

  const styles = StyleSheet.create({
    container: {
      alignItems: 'center',
    },
    themeButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      borderRadius: theme.borderRadius.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    themeButtonText: {
      color: theme.colors.text,
      fontSize: 14,
      fontWeight: '600',
      marginRight: theme.spacing.sm,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.xl,
      padding: theme.spacing.lg,
      width: '85%',
      maxWidth: 400,
    },
    modalTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      color: theme.colors.text,
      textAlign: 'center',
      marginBottom: theme.spacing.md,
    },
    themeOption: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: theme.spacing.md,
      marginVertical: theme.spacing.xs,
      borderRadius: theme.borderRadius.lg,
      borderWidth: 2,
    },
    themeIcon: {
      fontSize: 32,
      marginRight: theme.spacing.md,
    },
    themeInfo: {
      flex: 1,
    },
    themeName: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.colors.text,
    },
    themeDescription: {
      fontSize: 12,
      color: theme.colors.textSecondary,
      marginTop: 2,
    },
    activeBadge: {
      backgroundColor: theme.colors.primary,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      borderRadius: theme.borderRadius.sm,
    },
    activeText: {
      color: '#FFFFFF',
      fontSize: 12,
      fontWeight: 'bold',
    },
    closeButton: {
      marginTop: theme.spacing.lg,
      backgroundColor: theme.colors.primary,
      padding: theme.spacing.md,
      borderRadius: theme.borderRadius.lg,
      alignItems: 'center',
    },
    closeButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },
  });

  const currentThemeObj = themesList.find(t => t.id === currentTheme);

  const getBorderColor = (themeId: string) => {
    return currentTheme === themeId ? theme.colors.primary : theme.colors.border;
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.themeButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.themeButtonText}>
          {currentThemeObj?.icon} {currentThemeObj?.name}
        </Text>
        <Text>🎨</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Choose Your Theme</Text>
            
            <FlatList
              data={themesList}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.themeOption,
                    { borderColor: getBorderColor(item.id) }
                  ]}
                  onPress={() => selectTheme(item.id)}
                >
                  <Text style={styles.themeIcon}>{item.icon}</Text>
                  <View style={styles.themeInfo}>
                    <Text style={styles.themeName}>{item.name}</Text>
                    <Text style={styles.themeDescription}>{item.description}</Text>
                  </View>
                  {currentTheme === item.id && (
                    <View style={styles.activeBadge}>
                      <Text style={styles.activeText}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              )}
            />
            
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}