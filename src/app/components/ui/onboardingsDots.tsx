import OnboardingDot from "./onboardingDot"
import { View } from "react-native"

interface PropsType {
    currentIndex : number
}

const OnboardingDots = ({currentIndex}: PropsType) => {

    return (
        <View className="flex-row gap-2">
            {Array.from({length: 3}).map((_, index) => ( <OnboardingDot active={currentIndex === index} key={index}/>))}
        </View>
    )
}


export default OnboardingDots