import { Tabs } from 'expo-router';
import { StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: '#1A1A1A',
              borderTopColor: '#2E2E2E',
              borderTopWidth: 1,
              height: 65,
              paddingBottom: 10,
            },
            tabBarActiveTintColor: '#32CD32',
            tabBarInactiveTintColor: '#A0A0A0',
            tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: 'Home',
              tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
            }}
          />
          <Tabs.Screen
            name="pantry"
            options={{
              title: 'Pantry',
              tabBarIcon: ({ color, size }) => <Ionicons name="storefront" size={size} color={color} />,
            }}
          />
          <Tabs.Screen
            name="chefs"
            options={{
              title: 'Chefs',
              tabBarIcon: ({ color, size }) => <Ionicons name="restaurant" size={size} color={color} />,
            }}
          />
          <Tabs.Screen
            name="following"
            options={{
              title: 'Following',
              tabBarIcon: ({ color, size }) => <Ionicons name="heart" size={size} color={color} />,
            }}
          />
          <Tabs.Screen
            name="my-orders"
            options={{
              title: 'My Orders',
              tabBarIcon: ({ color, size }) => <Ionicons name="receipt" size={size} color={color} />,
            }}
          />
          <Tabs.Screen name="daily" options={{ href: null }} />
          <Tabs.Screen name="fuel" options={{ href: null }} />
          <Tabs.Screen name="plan-detail" options={{ href: null }} />
          <Tabs.Screen name="custom-plan" options={{ href: null }} />
          <Tabs.Screen name="chef-profile" options={{ href: null }} />
          <Tabs.Screen name="chef-application" options={{ href: null }} />
          <Tabs.Screen name="checkout" options={{ href: null }} />
          <Tabs.Screen name="profile" options={{ href: null }} />
        </Tabs>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
