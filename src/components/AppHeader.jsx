import React from 'react'
import { Check, CheckSquare, CheckSquareIcon } from 'lucide-react'

const AppHeader = () => {
  return (
    <div className="mx-auto">
      {/* Top Banner with Red Accent */}
      <p className='p-1  text-center text-blue-400 bg-gray-500 text-2xl font-bold'>Task Management</p>
    

      {/* Main Navbar Header */}
      <header className='flex items-center justify-between p-4  bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-md  bg-opacity-80'>
        <div className='flex items-center gap-3 group cursor-pointer'>
            <div className="bg-blue-50 dark:bg-blue-950/40 transition-transform group-hover:scale-110 duration-200">
                <CheckSquare className='h-7 w-7 md:h-8 md:w-8 text-blue-600 dark:text-blue-400' />
            </div>
            
            <p className='text-2xl font-black bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent tracking-tight'>
              Task Flow
            </p>
            
        </div>
        
        <div className="flex items-center">
            <p className='text-xs md:text-sm font-medium text-gray-100 dark:text-gray-500 bg-gray-50 dark:bg-gray-800 px-3 py-1.5 rounded-lg border border-gray-100 dark:border-gray-700/50 shadow-inner'>
              Manage your tasks
            </p>
        </div>
      </header>
    </div>
  )
}

export default AppHeader
