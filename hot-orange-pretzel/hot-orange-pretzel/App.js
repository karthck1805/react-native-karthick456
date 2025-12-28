import { StyleSheet,View,Image } from 'react-native';


export default function App() {
  return (
    <View style={styles.container}>
     <Image source = {{uri: "https://news.mit.edu/sites/default/files/styles/news_article__image_gallery/public/images/202311/GenAI-explain-01-press_0.jpg?itok=4UY2X38S"}} style= {{ height:150, width: 300}} />
     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
