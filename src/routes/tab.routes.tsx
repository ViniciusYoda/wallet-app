import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Tabs } from 'expo-router';
import { CreditCardIcon as CreditCard } from 'phosphor-react-native/src/icons/CreditCard';
import { ChartBarIcon as ChartBar } from 'phosphor-react-native/src/icons/ChartBar';
import { BellIcon as Bell } from 'phosphor-react-native/src/icons/Bell';
import { GearSixIcon as GearSix } from 'phosphor-react-native/src/icons/GearSix';
import theme from '../styles/theme';

const tabs = [
    { name: 'index', title: 'Home', Icon: CreditCard },
    { name: 'relatorio', title: 'Relatório', Icon: ChartBar },
    { name: 'notificacao', title: 'Notificação', Icon: Bell },
    { name: 'configuracoes', title: 'Configuração', Icon: GearSix },
];

export function TabRoutes() {
    const { bottom } = useSafeAreaInsets();
    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarInactiveTintColor: theme.COLORS.GRAY3,
            tabBarActiveTintColor: theme.COLORS.PURPLE_CARD,
            tabBarStyle: {
                backgroundColor: theme.COLORS.WHITE,
                height: 66 + bottom,
                paddingBottom: 8 + bottom,
                paddingTop: 4,
            },
            tabBarLabelStyle: { fontSize: 11 },
            sceneStyle: { backgroundColor: theme.COLORS.WHITE },
        }}>
            {tabs.map(({ name, title, Icon }) => (
                <Tabs.Screen
                    key={name}
                    name={name}
                    options={{
                        title,
                        tabBarIcon: ({ focused, color }) => (
                            <Icon size={25} weight={focused ? 'fill' : 'light'} color={typeof color === 'string' ? color : theme.COLORS.GRAY1} />
                        ),
                    }}
                />
            ))}
        </Tabs>
    );
}
