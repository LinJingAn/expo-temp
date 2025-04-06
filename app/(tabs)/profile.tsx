import React, { useState } from 'react'
import { View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native'
import { Card, IconButton } from 'react-native-paper'
import { User } from 'lucide-react'

const ProfileScreen = () => {
  const [medicalClass, setMedicalClass] = useState('Second Class')

  return (
    <ScrollView className='p-4 bg-[#f5f5f5]'>
      {/* Profile Section */}
      <Card className='mb-4'>
        <Card.Title
          title={<Text className='font-extrabold text-2xl'>Profile</Text>}
          left={() => <IconButton icon='account' />}
          right={() => (
            <TouchableOpacity
              onPress={() => console.log('press')}
              className='flex-row items-center'
            >
              <IconButton icon='pencil' />
              <Text>Edit</Text>
            </TouchableOpacity>
          )}
          className='font-extrabold text-lg'
        />
        <Card.Content>
          <Text className='font-bold'>Name</Text>
          <Text>Steven Morales</Text>
          <Text className='mt-3 font-bold'>Email</Text>
          <Text>damienstokes2444@gmail.com</Text>
          <Text className='mt-3 font-bold'>Preferences</Text>
          <Text>Subscribed to Flyber updates</Text>
          <Text className='mt-3 font-bold'>Training Method</Text>
          <Text>Not specified</Text>
        </Card.Content>
      </Card>

      {/* Current Pilot Certification */}
      <Card className='mb-4'>
        <Card.Title
          title='Current Pilot Certification'
          left={() => <IconButton icon='certificate' />}
          right={() => (
            <TouchableOpacity
              onPress={() => console.log('press')}
              className='flex-row items-center'
            >
              <IconButton icon='pencil' />
              <Text>Edit</Text>
            </TouchableOpacity>
          )}
        />
        <Card.Content>
          <Text className='italic text-slate-400'>
            No certification information added yet. Click 'Edit' to add your current pilot
            certification.
          </Text>
        </Card.Content>
      </Card>

      {/* Medical Certification */}
      <Card>
        <Card.Title title='Medical Certification' left={() => <IconButton icon='stethoscope' />} />
        <Card.Content>
          <Text className='font-bold mb-3'>Medical Class</Text>
          <TextInput
            className='border-2 border-slate-300 p-2 rounded-lg mb-2'
            value={medicalClass}
            editable={false}
          />
          <Text>Current medical: {medicalClass}</Text>
        </Card.Content>
      </Card>
    </ScrollView>
  )
}

export default ProfileScreen
