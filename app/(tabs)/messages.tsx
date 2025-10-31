import { ScrollView, View } from 'react-native';
import { Divider, List } from 'react-native-paper';

const messages = [
  { name: 'Media Box', desc: 'Zing MP3: [APP] Hãy để KAKA hiện diện!', icon: 'music' },
  { name: 'Thời tiết', desc: 'Chất lượng không khí: Sao Gon 60', icon: 'cloud' },
  { name: 'Cộng đồng Game Online', desc: 'Thư Giãn Sảng Khoái', icon: 'gamepad' },
  { name: 'ZaloPay', desc: 'Giảm 50K cho hóa đơn', icon: 'wallet' },
  { name: 'Zalo Sticker', desc: 'ĐANG CHỜI DỊU TỰ NHIÊN KHẢI...', icon: 'sticker-emoji' },
];

export default function MessagesScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      {messages.map((item, index) => (
        <View key={index}>
          <List.Item
            title={item.name}
            description={item.desc}
            left={() => (
              <View
                style={{
                  width: 45,
                  height: 45,
                  borderRadius: 22,
                  backgroundColor: '#eee',
                  marginRight: 10,
                }}
              />
            )}
          />
          <Divider />
        </View>
      ))}
    </ScrollView>
  );
}