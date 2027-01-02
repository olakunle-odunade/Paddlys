import { Image } from "expo-image" 
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import {Baloo2_700Bold} from "@expo-google-fonts/baloo-2";
import {NunitoSans_400Regular,NunitoSans_500Medium, NunitoSans_600SemiBold,NunitoSans_700Bold} from "@expo-google-fonts/nunito-sans";
import { useEffect, useState, type ReactNode } from "react"

interface PropsType {
    children : ReactNode
}


export default function AppAssetsProvider({children} : PropsType){

    const [imageLoaded, setImageLoaded] = useState(false)

    const [fontsLoaded, fontsError] = useFonts({
        Baloo2_700Bold,
        NunitoSans_400Regular,
        NunitoSans_500Medium, 
        NunitoSans_600SemiBold,
        NunitoSans_700Bold

    })

  useEffect(() => {

    async function loadImages(){
        try{
            await Promise.all([
                Image.loadAsync(require("@/assets/images/onboarding1.webp")),
                Image.loadAsync(require("@/assets/images/onboarding2.webp")),
                Image.loadAsync(require("@/assets/images/onboarding2.webp")),
                Image.loadAsync(require("@/assets/images/logo.webp")),
            ])
        }catch(e){
            console.warn(e)
        }finally{   
            setImageLoaded(true)
        }
    }

    loadImages()
    

  }, [])

  const ready = imageLoaded && (fontsLoaded || fontsError !== null)

  useEffect(() => {
    if (ready) {
    SplashScreen.hideAsync()
  }
  }, [ready])

  if(!ready) return null


  return (
    <>{children}</>
  )
}