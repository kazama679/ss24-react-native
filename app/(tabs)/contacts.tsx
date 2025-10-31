import { ScrollView, Text, View } from 'react-native';
import { Divider, List } from 'react-native-paper';

const contacts = [
  'Ái Vân',
  'Ba Nam',
  'Bảo Ngọc',
  'Bee',
  'Boss',
  'Cường',
];

export default function ContactsScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <Text style={{ fontSize: 22, fontWeight: '700', margin: 10 }}>Danh bạ</Text>

      {contacts.map((name, index) => (
        <View key={index}>
          <List.Item
            title={name}
            left={() => (
              <View
                style={{
                  width: 45,
                  height: 45,
                  borderRadius: 22,
                  backgroundColor: '#ccc',
                  marginRight: 10,
                }}
              />
            )}
            right={() => <Text style={{ color: 'gray', marginRight: 10 }}>📞</Text>}
          />
          <Divider />
        </View>
      ))}
    </ScrollView>
  );
}