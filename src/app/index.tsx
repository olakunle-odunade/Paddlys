import { View, Text, FlatList} from "react-native";
import { Image } from "expo-image";
import {useWindowDimensions} from "react-native";
import OnboardingDots from "./components/ui/onboardingsDots";
import FontFamily from "./constants/fontFamily"
import Colors from "./constants/colors";
import slidesData from "./constants/slidesData"
import CustomButton from "./components/ui/buttons/customButtons";


export default function Onboarding1(){

  const { width, height } = useWindowDimensions()

  const nextHandler = () => {
    return
  }


  
  return(
    <View className="flex-1">
        <FlatList horizontal pagingEnabled showsHorizontalScrollIndicator={false}  
         data={slidesData} 
         renderItem={({item}) => (

            <View className="flex justify-end items-center relative " style={{width: width}}  >
              
                <Image style={{width: "100%", height:"100%", position: "absolute", bottom: 100}}  source={item.image} contentFit="cover" />

                {
                  item.logo && (
                  <View  className="flex-row items-center absolute top-20 ">    
                    <Image style={{ width:50, height: 50 }} source={item.logo} contentFit="contain" cachePolicy={"memory-disk"} /><Text className="text-4xl" style={{fontFamily: FontFamily.bold, color: Colors.adireIndigo}}>addlys</Text>
                  </View>)
                }
        
              <View style={{ borderTopLeftRadius: 32, borderTopRightRadius: 32 }} className="items-center pb-20 bg-white p-[20px] h-[250px] gap-10" >
              
                <View>
                    <Text  className="text-center text-3xl" style={{fontFamily: FontFamily.heading, color: Colors.adireIndigo}}>{item.title}</Text>
                    <Text className=" text-center text-lg">{item.subText}</Text>
                </View>

                <View>
                  <View>
                    <OnboardingDots currentIndex={0} />
                  </View>
                  <CustomButton onpress={nextHandler}><Text>Get Started</Text></CustomButton>
                

                </View>

            
              </View>

              
            </View>
          )}
         keyExtractor={item => item.id}
       />
    </View>
    
  )
}