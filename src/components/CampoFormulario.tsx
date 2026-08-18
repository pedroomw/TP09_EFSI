import { TextInput } from "react-native"

interface CampoFormularioProps {
  onChangeText1: (value : []) => void,
  text: string
}


const CampoFormulario = (({onChangeText1, text} : CampoFormularioProps) => {
    return (
        <TextInput
         onChangeText={onChangeText1}
         value={text}
        />
    )
}
)
export default CampoFormulario