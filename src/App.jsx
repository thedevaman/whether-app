import React from 'react'
import 'animate.css';
import { Button, Form, Input } from 'antd';
import axios from 'axios';

function App() {

  const checkWeather = async (values) =>{
    try{
     const url = `https://api.openweathermap.org/data/2.5/weather?q=${values.city}}&appid=4b671069c4e43256afa42b4a0bc1ff0d`
       const {data} = await axios.get(url)
       console.log(data)
    }
    catch(err) {
    console.log(err.response.data)
    }
  }

  return (
    <div className='bg-gray-200 min-h-screen py-12'>
      <div className='w-6/12 mx-auto rounded-xl shadow-lg p-8 bg-white'>
      <h1 className='text-3xl font-bold mb-4'>Wheather</h1>
      <Form onFinish={checkWeather}>
        <Form.Item 
        name="city"
        rules={[{required: true}]}
        >
          <Input
          size='large'
          placeholder='Enter city Name!'
          />
        </Form.Item>
        <Form.Item>
          <Button size='large' type='primary' htmlType='submit'>Check</Button>
        </Form.Item>
      </Form>
      </div>
    </div>
  )
}

export default App
