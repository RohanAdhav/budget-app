import { StyleSheet, TextInput, View } from "react-native";
import { colors } from "../constants/colors";
import { radius,spacing } from "../constants/theme";
import { fonts } from "../constants/fonts";

interface Props {
  value: string;
  onChangeText: (text: string) => void;
}

export default function SearchBox({value,onChangeText}:Props){
    return(
        <View>
            <TextInput
            style={styles.input}
            value={value}
            onChangeText={onChangeText}
            placeholder="Search entries"
            placeholderTextColor={colors.muted}
            />
        </View>
    )
}

const styles= StyleSheet.create({
    input:{
        backgroundColor:colors.surface,
        borderWidth:1,
        borderColor: colors.rule,
        borderRadius: radius.md,
        paddingVertical: 12,
        paddingHorizontal: 16,
        marginBottom: spacing.md,
        fontFamily: fonts.regular,
        fontSize: 16,
        color: colors.text,
    },
})