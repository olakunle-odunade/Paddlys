import { View } from "react-native"

interface PropsType {
    active : boolean
}

const OnboardingDot = ({active} : PropsType) => {

    return(
        <View className={`bg-red-500 h-3 w-5 rounded-md ${active ? "w-10" : "w-3" }`}  >
        </View>
    )
}

export default OnboardingDot

