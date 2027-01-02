import { Stack } from "expo-router";
import "../../global.css"
import * as SplashScreen from 'expo-splash-screen';
import AppAssetsProvider  from "./providers/AppAssetsProvider";


SplashScreen.preventAutoHideAsync();


export default function Layout() {

  const RootLayout = () => {
    return (
      <Stack>
        <Stack.Screen name="index" options={{headerShown: false}}/>
   
      </Stack>
    )

  } 

  return(
    <AppAssetsProvider>
        <RootLayout/>
    </AppAssetsProvider>
  
  )
}
