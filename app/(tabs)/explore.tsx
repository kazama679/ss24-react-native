import { ScrollView, Text, View } from 'react-native';
import { Button, Card } from 'react-native-paper';

export default function ExploreScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f7f7f7', padding: 10 }}>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 10 }}>
        Tiện ích cho bạn
      </Text>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {['Shop', 'Home & Car', 'Sticker', 'ZaloPay', 'Nạp ĐT', 'Fiza'].map((item) => (
          <Card key={item} style={{ width: '30%', padding: 10, alignItems: 'center' }}>
            <Text>{item}</Text>
          </Card>
        ))}
      </View>

      <Card style={{ marginTop: 20, padding: 15 }}>
        <Text style={{ fontWeight: 'bold' }}>Dò vé số</Text>
        <Text>Đà Lạt: 440765</Text>
        <Text>Tiền Giang: 864379</Text>
        <Text>Kiên Giang: 556519</Text>
        <Button mode="contained" style={{ marginTop: 10 }}>
          Dò ngay
        </Button>
      </Card>

      <Card style={{ marginTop: 20, padding: 15 }}>
        <Text style={{ fontWeight: 'bold' }}>Món ngon gần bạn</Text>
        <Text>Tìm món ăn trên Zalo Connect</Text>
      </Card>
    </ScrollView>
  );
}