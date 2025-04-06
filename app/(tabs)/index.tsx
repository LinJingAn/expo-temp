import React, { useState } from 'react'
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native'
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons'

import { sections } from '../../data/Personal'
import Section from '../../components/home/Section'

const HomeScreen = () => {
  const [completedTasks, setCompletedTasks] = useState(0)

  const totalTasks = sections.reduce((sum, section) => sum + section.items.length, 0)
  const completedCount = sections.reduce(
    (sum, section) => sum + section.items.filter((item) => item.completed).length,
    0
  )

  return (
    <ScrollView className='p-4 bg-gray-100'>
      <View className='flex-row justify-between items-center mb-4'>
        <View>
          <Text className='text-xl font-bold'>FAA Private Pilot Practical Test</Text>
          <Text className='text-xl font-bold'>Test // ASEL Checklist</Text>
          <Text className='text-gray-500 mb-4'>
            {completedCount} of {totalTasks} tasks completed
          </Text>
        </View>
        <TouchableOpacity className='bg-[#f59e0b] p-4 rounded-lg flex-row items-center justify-center'>
          <MaterialIcons name='save' size={16} color='white' />
          <Text className='text-white font-bold ml-2'>Save</Text>
        </TouchableOpacity>
      </View>

      <View className='flex flex-col gap-0 justify-center mb-4'>
        <TouchableOpacity className='bg-[#13d8c4] p-4 rounded-lg flex-row items-center justify-center'>
          <FontAwesome5 name='camera' size={16} color='white' />
          <Text className='text-white font-bold ml-2'>Capture Pilot Certificate</Text>
        </TouchableOpacity>
        <Text className='text-center text-sm text-[12px]'>
          Take one photo to complete all pilot certificate requirements
        </Text>
      </View>

      <View>
        <TouchableOpacity className='p-4 border border-gray-300 rounded-lg flex-row items-center justify-center'>
          <FontAwesome5 name='camera' size={16} color='black' />
          <Text className='font-bold ml-2'>Capture Medical Certificate</Text>
        </TouchableOpacity>
        <Text className='text-center text-sm text-[12px]'>
          Take one photo to complete all pilot certificate requirements
        </Text>
      </View>

      <View className='flex-1 bg-gray-100 p-4'>
        <FlatList
          data={sections}
          keyExtractor={(item) => item.title}
          renderItem={({ item }) => <Section section={item} />}
          scrollEnabled={false}
        />
      </View>
    </ScrollView>
  )
}

export default HomeScreen
