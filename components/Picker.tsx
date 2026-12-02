import React, {useState} from 'react';
import {DimensionValue, FlatList, Modal, StyleSheet, TextInput, TouchableWithoutFeedback, View} from "react-native";
import {MaterialCommunityIcons} from "@expo/vector-icons";

import Button from './Button'
import Text from './Text'
import PickerItem, { PickerItemProps, PickerOption } from './PickerItem'
import { IconName } from './Icon'
import Screen from './Screen'
import useStyle from "../hooks/useStyle";

export interface PickerProps<T extends PickerOption> {
    icon?: IconName;
    items: T[];
    onSelectItem: (item: T) => void;
    PickerItemComponent?: React.ComponentType<PickerItemProps<T>>;
    placeholder?: string;
    selectedItem?: T | null;
    width?: DimensionValue;
    numColumns?: number;
}

function Picker<T extends PickerOption>({
   icon,
   items,
   onSelectItem,
   PickerItemComponent = PickerItem,
   placeholder,
   selectedItem,
   width = '100%',
   numColumns = 1
}: PickerProps<T>) {
    const [modalVisible, setModalVisible] = useState(false);
    const defaultStyles = useStyle();

    const style = StyleSheet.create({
        container: {
            backgroundColor: defaultStyles.formInput.backgroundColor,
            borderRadius: 25,
            flexDirection: 'row',
            width: '100%',
            padding: 15,
            marginVertical: 10,
        },
        icon: {
            marginRight: 10
        },
        modal: {
            flex: 1,
            padding: 15,
            backgroundColor: defaultStyles.backgroundColor,
            color: defaultStyles.text.color
        },
        placeholder: {
            flex: 1,
            color: defaultStyles.colors.medium
        },
        text: {
            flex: 1
        }
    })

    return (
        <View>
            <TouchableWithoutFeedback onPress={() => setModalVisible(true)}>
                <View style={[style.container, {width: width}]}>
                    {icon && <MaterialCommunityIcons name={icon} size={25} color={defaultStyles.colors.medium} style={style.icon} />}
                    <Text style={selectedItem ? [defaultStyles.text, style.text] : [defaultStyles.text, style.placeholder] } >
                        { selectedItem ? selectedItem.label : placeholder }
                    </Text>
                    <MaterialCommunityIcons name="chevron-down" size={25} color={defaultStyles.colors.medium} />
                </View>
            </TouchableWithoutFeedback>

            <Modal visible={modalVisible}  animationType="slide">
                <Screen style={style.modal}>
                    <Button title="Close" onPress={() => setModalVisible(false)}/>
                    <FlatList
                        data={items}
                        keyExtractor={item => String(item.value)}
                        numColumns={numColumns}
                        renderItem={({item}) =>
                            <PickerItemComponent
                                item={item}
                                label={item.label}
                                onPress={() => {
                                    setModalVisible(false);
                                    onSelectItem(item);
                                }}
                            />
                    } />
                </Screen>
            </Modal>
        </View>
    );
}

export default Picker;
