import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, FlatList, Alert } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'

import DashboardModal from '../modal/DashboardModal'
import { variable } from '../../data/Variable'

interface Item {
  title: string
  completed: boolean
  subItems?: Item[]
  value?: string
}

interface SectionProps {
  section: {
    title: string
    items: Item[]
    category: string
  }
}

interface personalDataProps {
  [key: string]: string | object
}

const Section: React.FC<SectionProps> = ({ section }) => {
  const [isExpanded, setIsExpanded] = useState(true)
  const [expandedItems, setExpandedItems] = useState<{ [key: string]: boolean }>({})
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false)
  const [personalData, setPersonalData] = useState<personalDataProps>(variable)
  const [modalData, setModalData] = useState<any>({})

  const toggleSubItems = (itemTitle: string, modal: string, item: object) => {
    setExpandedItems((prev) => ({
      ...prev,
      [itemTitle]: !prev[itemTitle],
    }))
    setModalData(item)
    setIsModalVisible(true)
  }

  const handleSave = (name: string) => {
    setPersonalData({ ...personalData, [modalData.value]: name })
    setIsModalVisible(false)
    Alert.alert('Name Saved', `Name saved as: ${name}`)
  }

  const completedCount = section.items.filter((item) => item.completed).length
  const completionPercentage = section.items.length
    ? Math.round((completedCount / section.items.length) * 100)
    : 0

  return (
    <View className='bg-white p-4 rounded-lg shadow-md mb-4'>
      <TouchableOpacity
        onPress={() => setIsExpanded(!isExpanded)}
        className='flex-row justify-between items-center'
      >
        <View className='text-lg font-bold flex flex-row gap-2'>
          <Text className='font-bold text-sm'>{section.title}</Text>
          <Text className='text-gray-400'>
            {completedCount}/{section.items.length}
          </Text>
        </View>
        <View className='flex-row items-center'>
          <Text className='text-gray-500 mr-2'>{completionPercentage}%</Text>
          <MaterialIcons
            name={isExpanded ? 'expand-less' : 'expand-more'}
            size={24}
            color='black'
          />
        </View>
      </TouchableOpacity>

      {isExpanded && (
        <FlatList
          data={section.items}
          keyExtractor={(item, index) => `${item.title}-${index}`}
          renderItem={({ item }) => (
            <View className='p-2 border-b border-gray-200 mt-2 w-full'>
              <TouchableOpacity
                className='flex flex-row items-center justify-between shadow-sm gap-2 w-full'
                onPress={() => {
                  if (item.subItems == null)
                    toggleSubItems(item.title, item.value ? item.value : '', item)
                  else
                    setExpandedItems((prev) => ({
                      ...prev,
                      [item.title]: !prev[item.title],
                    }))
                }}
              >
                <MaterialIcons
                  name={
                    item.value && personalData[item.value].toString().length > 0
                      ? 'check-circle'
                      : 'radio-button-unchecked'
                  }
                  size={20}
                  color={item.completed ? 'green' : 'gray'}
                />
                <View className='ml-2 gap-1 text-gray-700 font-semibold text-start flex-grow flex flex-col items-start w-[75%]'>
                  <Text>{item.title}</Text>
                  {item.value &&
                    personalData.hasOwnProperty(item.value) &&
                    personalData[item.value].toString().length !== 0 && (
                      <Text>{personalData[item.value].toString()}</Text>
                    )}
                  <Text className='bg-[#13d8c4] rounded-xl p-[2px]'>{section.category}</Text>
                </View>

                {item.subItems && item.subItems.length > 0 && (
                  <MaterialIcons
                    name={expandedItems[item.title] ? 'expand-more' : 'chevron-right'}
                    size={20}
                    color='black'
                    style={{ marginLeft: 'auto' }}
                  />
                )}
                <TouchableOpacity>
                  <MaterialIcons
                    name='more-vert'
                    size={20}
                    color='black'
                    style={{ marginLeft: 'auto' }}
                  />
                </TouchableOpacity>
              </TouchableOpacity>

              {expandedItems[item.title] && item.subItems && (
                <FlatList
                  data={item.subItems}
                  keyExtractor={(subItem, subIndex) => `${subItem.title}-${subIndex}`}
                  renderItem={({ item: subItem }) => (
                    <TouchableOpacity
                      className='m-6 flex-row items-center py-1 flex w-full'
                      onPress={() => {
                        toggleSubItems(subItem.title, subItem.value ? subItem.value : '', subItem)
                      }}
                    >
                      <MaterialIcons
                        name={
                          subItem.value && personalData[subItem.value].toString().length > 0
                            ? 'check-circle'
                            : 'radio-button-unchecked'
                        }
                        size={20}
                        color={subItem.completed ? 'green' : 'gray'}
                      />
                      <View className='ml-2 text-gray-700 font-semibold text-start flex-grow flex flex-col items-start'>
                        <Text>{subItem.title}</Text>
                        {subItem.value &&
                          personalData.hasOwnProperty(subItem.value) &&
                          personalData[subItem.value].toString().length !== 0 && (
                            <Text>{personalData[subItem.value].toString()}</Text>
                          )}
                        <Text className='bg-[#13d8c4] rounded-xl p-[2px]'>{section.category}</Text>
                      </View>
                      <TouchableOpacity>
                        <MaterialIcons
                          name='more-vert'
                          size={20}
                          color='black'
                          style={{ marginLeft: 'auto' }}
                        />
                      </TouchableOpacity>
                    </TouchableOpacity>
                  )}
                  scrollEnabled={false}
                />
              )}
            </View>
          )}
          scrollEnabled={false}
        />
      )}
      <DashboardModal
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onSave={handleSave}
        modalData={modalData}
        input={personalData[modalData.value] ? personalData[modalData.value].toString() : ''}
      />
    </View>
  )
}

export default Section
