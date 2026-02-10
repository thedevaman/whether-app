import React, { useState } from 'react'
import 'animate.css';
import { Button, Card, Form, Input, message } from 'antd';
import axios from 'axios';

function App() {

  const [weather, setWeather] = useState(null)
  const [loader, setLoader] = useState(false)

  const checkWeather = async (values) =>{
    try{
      setLoader(true)
     const url = `https://api.openweathermap.org/data/2.5/weather?q=${values.city}&appid=4b671069c4e43256afa42b4a0bc1ff0d`
       const {data} = await axios.get(url)
       
       const payload = {
        city:data.name,
        country:data.sys.country,
        temp:(data.main.temp - 273.15).toFixed(1),
        feels:(data.main.feels_like - 273.15).toFixed(1),
        humidity:data.main.humidity,
        wind:data.wind.speed,
        condition:data.weather[0].main,
        description:data.weather[0].description,
        icon:data.weather[0].icon
       }
    
       setWeather(payload)
    }
    catch(err) {
    message.error(err.response.data.message)
    }
    finally{
      setLoader(false)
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
          <Button size='large' type='primary' htmlType='submit' loading={loader}>Check</Button>
        </Form.Item>
      </Form>

      {
        weather && 
        <Card>
          <div className='flex items-center gap-4'>
            <img src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`} alt="weather"/>
            <div>
              <h1 className='text-xl font-bold'>
                {weather.city},{weather.country}
              </h1>
              <p className='capitalize text-gray-500'>{weather.description}</p>
            </div>
          </div>

        <div className='grid grid-cols-2 gap-4 mt-4 text-lg'>
          <p>🌡️ Temp: <b>{weather.temp}°C</b></p>
          <p>🤔 Feels: <b>{weather.feels}°C</b></p>
          <p>💧 Humidity: <b>{weather.humidity}%</b></p>
          <p>🌬️ Wind: <b>{weather.wind} km/h</b></p>
        </div>

        </Card>
      }

      </div>
    </div>
  )
}

export default App
