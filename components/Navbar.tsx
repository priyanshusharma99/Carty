import { assets } from '@/public/assets/assets'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between p-8'>
      <div className="left">
        <Link href='/'>
        <h1 className='text-3xl font-extrabold'>Carty</h1>
        </Link>
      </div>
      <div className="mid flex gap-5">
        <Link href='/home'> <h1>Home</h1> </Link>
        <Link href='/home'> <h1>Shop</h1> </Link>
        <Link href='/home'> <h1>About</h1> </Link>
        <Link href='/home'> <h1>Contact</h1> </Link>
      </div>
      <div className="right">
        <ul className='flex gap-2'>
            <button>
                <Image className='w-6' src={assets.search_icon} alt='search'/>
            </button>
            <button>
                <Image className='w-6' src={assets.heart_icon} alt='favorites'/>
            </button>
            <button>
                <Image className='w-6' src={assets.cart_icon} alt='cart' />
            </button>
            <button>
                <Image className='w-6' src={assets.user_icon} alt='user' />
            </button>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
