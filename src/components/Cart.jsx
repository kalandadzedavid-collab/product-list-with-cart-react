import React from 'react'

const Cart = () => {
  return (
    <section className='p-6 w-81.75 bg-white rounded-4xl'>
        <h2 className='text-2xl
font-bold text-[#C73B0F] mb-6'>Your Cart (0)</h2>
    <div className='text-center gap-4 flex flex-col items-center py-4'>
    <img src="./assets/images/illustration-empty-cart.svg" alt="" />
    <p className='text-sm
font-semibold text-[#87635A]'>Your added items will appear here</p>
    </div>
    </section>
  )
}

export default Cart
