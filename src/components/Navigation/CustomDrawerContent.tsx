import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  DrawerContentScrollView,
  DrawerContentComponentProps,
} from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/contexts/AuthContext';
import { COLORS } from '@/constants/config';

// Map web icons to Expo icons
const iconMap: { [key: string]: any } = {
  'building': 'business',
  'file-text': 'document-text',
  'refresh-cw': 'refresh',
  'alert-triangle': 'alert-circle',
  'clipboard-check': 'clipboard',
  'key': 'key',
  'user': 'person',
  'list': 'list',
  'mail': 'mail',
  'calendar': 'calendar',
  'book': 'book',
  'credit-card': 'card',
  'file': 'document',
  'users': 'people',
  'user-cog': 'settings',
  'shield': 'shield',
  'home': 'home',
  'bell': 'notifications',
  'settings': 'settings-outline',
  'log-out': 'log-out',
};

const getIconName = (iconName: string): any => {
  return iconMap[iconName] || 'ellipse';
};

interface SubMenu {
  subMenuId: number;
  subMenuName: string;
  subMenuUrl: string;
  subMenuIcon: string;
}

interface Menu {
  menuId: number;
  menuName: string;
  menuUrl: string;
  menuIcon: string;
  subMenus: SubMenu[];
}

export default function CustomDrawerContent(props: DrawerContentComponentProps) {
  const { user, signOut } = useAuth();
  const [expandedMenus, setExpandedMenus] = useState<{ [key: number]: boolean }>({});

  const menus: Menu[] = user?.menuSubMenuDetails || [];

  const toggleMenu = (menuId: number) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuId]: !prev[menuId],
    }));
  };

  const handleSubMenuPress = (subMenu: SubMenu) => {
    // Extract screen name from URL
    const urlParts = subMenu.subMenuUrl.split('/');
    const screenName = urlParts[urlParts.length - 1];
    
    // Map URLs to actual screen names that exist in navigation
    const screenMapping: { [key: string]: string } = {
      // Station Operations
      'digital-logbook': 'DigitalLogbook',
      'moc': 'MOC',  // This maps to MOC tab
      'hse-incident': 'HSEIncident',
      'permit': 'PermitManagement',
      'gate-pass': 'GatePass',  // This maps to GatePass tab
      
      // HR & Admin
      'action-tracker': 'ActionTracker',
      'circulars': 'Circulars',
      'leave': 'Leave',  // This maps to Leave tab
      'training-planner': 'TrainingPlanner',
      'travel-expense': 'Travel',  // This maps to Travel tab
      'claim-management': 'ClaimManagement',
      
      // User Management
      'manage-user': 'ManageUser',
      'user-mapping': 'UserMapping',
      'roles-permissions': 'RolesPermissions',
    };

    const mappedScreen = screenMapping[screenName];
    
    if (!mappedScreen) {
      // Screen not yet implemented
      Alert.alert(
        'Coming Soon',
        `${subMenu.subMenuName} feature is under development and will be available soon.`,
        [{ text: 'OK' }]
      );
      return;
    }

    // Close the drawer
    props.navigation.closeDrawer();
    
    // Navigate to Home first, then to the specific tab
    try {
      props.navigation.navigate('Home', {
        screen: mappedScreen,
      });
    } catch (error) {
      console.log('Navigation error:', error);
      // If direct navigation fails, try alternative approach
      Alert.alert(
        'Coming Soon',
        `${subMenu.subMenuName} feature is under development and will be available soon.`,
        [{ text: 'OK' }]
      );
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await signOut();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>P</Text>
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.appName}>Petronet App</Text>
            <Text style={styles.stationName}>{user?.stationName}</Text>
          </View>
        </View>
      </View>

      {/* User Info */}
      <View style={styles.userInfo}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.firstName?.[0]}{user?.lastName?.[0]}
            </Text>
          </View>
          <View style={styles.userDetails}>
            <Text style={styles.userName}>
              {user?.firstName} {user?.lastName}
            </Text>
            <Text style={styles.userRole}>{user?.roleName}</Text>
          </View>
        </View>
      </View>

      {/* Menu Items */}
      <ScrollView style={styles.menuContainer} showsVerticalScrollIndicator={false}>
        {/* Dashboard */}
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => {
            props.navigation.closeDrawer();
            props.navigation.navigate('Home', { screen: 'Dashboard' });
          }}
        >
          <Ionicons name="home" size={20} color={COLORS.primary} />
          <Text style={styles.menuText}>Dashboard</Text>
        </TouchableOpacity>

        {/* Dynamic Menus from API */}
        {menus.map((menu) => (
          <View key={menu.menuId}>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => toggleMenu(menu.menuId)}
            >
              <Ionicons
                name={getIconName(menu.menuIcon)}
                size={20}
                color={COLORS.primary}
              />
              <Text style={[styles.menuText, { flex: 1 }]}>{menu.menuName}</Text>
              <Ionicons
                name={expandedMenus[menu.menuId] ? 'chevron-down' : 'chevron-forward'}
                size={16}
                color={COLORS.textSecondary}
              />
            </TouchableOpacity>

            {/* Sub Menus */}
            {expandedMenus[menu.menuId] && menu.subMenus && (
              <View style={styles.subMenuContainer}>
                {menu.subMenus.map((subMenu) => (
                  <TouchableOpacity
                    key={subMenu.subMenuId}
                    style={styles.subMenuItem}
                    onPress={() => handleSubMenuPress(subMenu)}
                  >
                    <Ionicons
                      name={getIconName(subMenu.subMenuIcon)}
                      size={18}
                      color={COLORS.textSecondary}
                    />
                    <Text style={styles.subMenuText}>{subMenu.subMenuName}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        ))}

        {/* Fixed Menu Items */}
        <View style={styles.divider} />

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => {
            props.navigation.closeDrawer();
            props.navigation.navigate('Notifications');
          }}
        >
          <Ionicons name="notifications" size={20} color={COLORS.primary} />
          <Text style={styles.menuText}>Notifications</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => {
            props.navigation.closeDrawer();
            props.navigation.navigate('Profile');
          }}
        >
          <Ionicons name="person" size={20} color={COLORS.primary} />
          <Text style={styles.menuText}>My Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => {
            props.navigation.closeDrawer();
            props.navigation.navigate('Settings');
          }}
        >
          <Ionicons name="settings" size={20} color={COLORS.primary} />
          <Text style={styles.menuText}>Settings</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Footer - Logout */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out" size={20} color={COLORS.error} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  headerInfo: {
    flex: 1,
  },
  appName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 2,
  },
  stationName: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  userInfo: {
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  avatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  userRole: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  menuContainer: {
    flex: 1,
    paddingVertical: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  menuText: {
    fontSize: 15,
    color: COLORS.text,
    marginLeft: 16,
    fontWeight: '500',
  },
  subMenuContainer: {
    backgroundColor: '#f8f9fa',
    paddingVertical: 4,
  },
  subMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingLeft: 56,
    paddingRight: 20,
  },
  subMenuText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginLeft: 12,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 8,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    padding: 16,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#fff5f5',
    borderRadius: 8,
  },
  logoutText: {
    fontSize: 15,
    color: COLORS.error,
    marginLeft: 16,
    fontWeight: '600',
  },
});