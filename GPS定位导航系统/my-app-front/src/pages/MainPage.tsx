import React from 'react'
import DateDisplay from '../components/DateDisplay'
import LeftMenu from '../components/leftMenu'
import RightTable from '../components/RightTable'
import './Main.css';

const HomePage: React.FC = () => {
    return (
        <div className="layout-container">
            {/* <div className="relative w-full flex flex-col items-center justify-center"> */}
            <aside className="left-panel">
                <LeftMenu />
            </aside>
            <main className="right-panel">
                <RightTable />
            </main>
        </div>
        
    )
}



export default HomePage