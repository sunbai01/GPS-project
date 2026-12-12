import React from 'react'
import DateDisplay from '../components/DateDisplay'
import Login from '../components/Login'

const HomePage: React.FC = () => {
    return (
        <div className="relative w-full flex flex-col items-center justify-center">
            <h1 className="text-7xl">HELLO,</h1>
            <h3 className="sub-title">欢迎使用  </h3><h3 className="sub-title management">设备管理平台</h3>
            <DateDisplay />
            <Login />
        </div>
    )
}

export default HomePage
