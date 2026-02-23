import { View, Text, ScrollView, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'

type usersType ={
  id : number;
  name : string;
  username: string;
  email: string;
  phone: string;
}

export default function index() {
  const [data, setData] = useState<usersType[]>([]);
  const colors = ['#4834d4', '#6ab04c', '#eb4d4b', '#f0932b', '#22a6b3'];

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then(result => {
        setData(result);
      });
  }, []);

  return (
    <ScrollView style={{ backgroundColor: '#f5f5f5', padding: 15, paddingTop: 40 }}>
      {data.map((user, index) => (
        <View 
          key={user.id} 
          style={{
            backgroundColor: colors[index % colors.length],
            padding: 20,
            borderRadius: 15,
            marginBottom: 15,
            elevation: 5,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 4,
          }}
        >
          <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'white', marginBottom: 2 }}>
            {user.name}
          </Text>
          
          <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: 12, fontStyle: 'italic' }}>
            @{user.username}
          </Text>

          <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.3)', marginBottom: 12 }} />

          <Text style={{ fontSize: 14, color: 'white', fontWeight: '500' }}>
            ✉️ {user.email}
          </Text>

          <Text style={{ fontSize: 14, color: 'white', fontWeight: '500', marginTop: 4 }}>
            📞 {user.phone}
          </Text>
        </View>
      ))}
    </ScrollView>
  )
}