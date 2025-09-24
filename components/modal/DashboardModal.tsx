import React, { useEffect, useState } from 'react'
import { Modal, View, Text, TextInput, TouchableOpacity, Platform } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import DateTimePicker from '@react-native-community/datetimepicker'

interface modalDataProps {
  title: string
  completed: boolean
  value: string
  category: string
}

interface DashboardModalProps {
  visible: boolean
  onClose: () => void
  onSave: (name: string) => void
  input: string
  modalData: modalDataProps
}

const DashboardModal: React.FC<DashboardModalProps> = ({
  visible,
  onClose,
  onSave,
  input,
  modalData,
}) => {
  const [inputvalue, setInputvalue] = useState<string>('')
  const [showDatePicker, setShowDatePicker] = useState(false)

  const [date, setDate] = useState(new Date())

  const onChangeDate = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || date
    setShowDatePicker(Platform.OS === 'ios')
    setDate(currentDate)
  }
  const showMode = () => {
    setShowDatePicker(true)
  }

  useEffect(() => {
    if (visible) {
      setInputvalue(input)
      console.log(modalData)
    }
  }, [visible])

  if (modalData.category === 'identification') {
    if (modalData.value === 'date') {
      return (
        <Modal visible={visible} transparent animationType='fade'>
          <View className='flex-1 bg-black/50 justify-center items-center'>
            <View className='bg-white w-[90%] rounded-xl p-5'>
              <Text className='text-lg font-semibold mb-4'>Date of Birth</Text>

              <TouchableOpacity
                onPress={() => showMode()}
                className='bg-purple-800 px-4 py-2 rounded-md flex flex-row items-center'
              >
                <Ionicons name='calendar-outline' size={20} color='white' />
                <Text className='text-white font-medium text-left pl-2'>
                  {date.getFullYear().toString() +
                    '/' +
                    (date.getMonth() + 1).toString() +
                    '/' +
                    date.getDate().toString()}
                </Text>
              </TouchableOpacity>

              {showDatePicker && (
                <DateTimePicker
                  value={date}
                  mode='date'
                  display='default'
                  onChange={onChangeDate}
                />
              )}

              <View className='flex-col justify-between gap-2 pt-4'>
                <TouchableOpacity
                  onPress={() => onSave(inputvalue)}
                  className='bg-teal-500 px-4 py-2 rounded-md'
                >
                  <Text className='text-white font-medium text-center'>Save</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={onClose}
                  className='px-4 py-2 rounded-md border border-gray-300'
                >
                  <Text className='text-gray-600 text-center'>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )
    } else if (modalData.value === 'ftn') {
      return (
        <Modal visible={visible} transparent animationType='fade'>
          <View className='flex-1 bg-black/50 justify-center items-center'>
            <View className='bg-white w-[90%] rounded-xl p-5'>
              <Text className='text-lg font-semibold mb-4'>{modalData.title}</Text>

              <Text className='text-sm text-gray-700 mb-1'>Name (First, Middle, Last)</Text>

              <TextInput
                className='border border-gray-300 rounded-md px-4 py-2 mb-2'
                placeholder='Enter your name as shown on certificate'
                value={inputvalue}
                onChangeText={(text) => setInputvalue(text)}
              />

              <Text className='text-xs text-gray-500 mb-4'>
                Format: First, Middle, Last (include commas)
              </Text>

              {modalData.value === 'ftn' ? (
                <TouchableOpacity
                  className='flex-row items-center mb-5 justify-center'
                  onPress={() => console.log('Camera coming soon!')}
                >
                  <Ionicons name='open-outline' size={20} color='black' />
                  <Text className='ml-2 text-base'>Capture Certificate Photo</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  className='flex-row items-center mb-5 justify-center'
                  onPress={() => console.log('Camera coming soon!')}
                >
                  <Ionicons name='camera-outline' size={20} color='black' />
                  <Text className='ml-2 text-base'>Capture Certificate Photo</Text>
                </TouchableOpacity>
              )}

              <View className='flex-col justify-between gap-2'>
                <TouchableOpacity
                  onPress={() => onSave(inputvalue)}
                  className='bg-teal-500 px-4 py-2 rounded-md'
                >
                  <Text className='text-white font-medium text-center'>Save</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={onClose}
                  className='px-4 py-2 rounded-md border border-gray-300'
                >
                  <Text className='text-gray-600 text-center'>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )
    } else {
      return (
        <Modal visible={visible} transparent animationType='fade'>
          <View className='flex-1 bg-black/50 justify-center items-center'>
            <View className='bg-white w-[90%] rounded-xl p-5'>
              <Text className='text-lg font-semibold mb-4'>Name as it appears on Certificate</Text>

              <Text className='text-sm text-gray-700 mb-1'>Name (First, Middle, Last)</Text>

              <TextInput
                className='border border-gray-300 rounded-md px-4 py-2 mb-2'
                placeholder='Enter your name as shown on certificate'
                value={inputvalue}
                onChangeText={(text) => setInputvalue(text)}
              />

              <Text className='text-xs text-gray-500 mb-4'>
                Format: First, Middle, Last (include commas)
              </Text>

              <TouchableOpacity
                className='flex-row items-center mb-5 justify-center'
                onPress={() => console.log('Camera coming soon!')}
              >
                <Ionicons name='camera-outline' size={20} color='black' />
                <Text className='ml-2 text-base'>Capture Certificate Photo</Text>
              </TouchableOpacity>

              <View className='flex-col justify-between gap-2'>
                <TouchableOpacity
                  onPress={() => onSave(inputvalue)}
                  className='bg-teal-500 px-4 py-2 rounded-md'
                >
                  <Text className='text-white font-medium text-center'>Save</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={onClose}
                  className='px-4 py-2 rounded-md border border-gray-300'
                >
                  <Text className='text-gray-600 text-center'>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )
    }
  }
}

export default DashboardModal
