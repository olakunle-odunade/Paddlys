import { type ReactNode } from "react"
import { Pressable } from "react-native"

interface PropsType {
    children : ReactNode,
    onpress?: () => void,
}


const CustomButton = ({children, onpress} : PropsType) => {
    return (
        <Pressable  onPress={onpress}>
            {children}
        </Pressable>
    )
}


export default CustomButton