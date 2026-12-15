import { useState } from 'react';
import { Button, View } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';

const source = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

export default function App() {
  const [show, setShow] = useState(true);
  const player = useVideoPlayer(source, (player) => {
    player.loop = true;
    player.play();
  });

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title={show ? 'Unmount' : 'Mount'} onPress={() => setShow(!show)} />
      {show && <VideoView player={player} style={{ width: 300, height: 200 }} />}
    </View>
  );
}
