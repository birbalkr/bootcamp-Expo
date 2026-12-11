import Button from "@/components/ui/Button";
import useToggle from "@/hooks/useToggle";
import { Alert, Dimensions, Text, useWindowDimensions, View } from "react-native";
import "../../global.css";

export default function Index() {
  const windowWidth = Dimensions.get('window').width;
  const windowHeight = Dimensions.get('window').height;
  const { height, fontScale, scale, width } = useWindowDimensions()
  const { value, toggle, open, close } = useToggle();


  return (
    <View className="bg-orange-300">
      <Text className="text-2xl text-red-600">Edit src/app/index.tsx to edit this screen.</Text>
      <Text> {height} </Text>
      <Text> {width} </Text>
      <Text> {fontScale} </Text>
      <Text> {scale} </Text>
      <Text> {windowHeight} </Text>
      <Text> {windowWidth} </Text>

      <Text className={``} style={{ fontSize: 20 * fontScale }}>Hello</Text>

      <View style={{ padding: width < 400 ? 16 : 24 }}>
        <Text style={{ fontSize: width < 400 ? 16 : 20 }}>
          Responsive Expo UI
        </Text>
        <Button title="click me" onPress={() => {
          Alert.alert("click button",
            'This cannot be undone.',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Delete', style: 'destructive', onPress: () => console.log('Deleted') },
            ]
          )
        }} />
      </View>


      <Button title="Toggle" onPress={toggle} />
      <Text className={`text-2xl / ${fontScale}`}>{value ? "Visible" : "Hidden"}</Text>
    </View>
  );
}
