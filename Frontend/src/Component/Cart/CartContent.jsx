import React from 'react'
import { RiDeleteBin3Line } from 'react-icons/ri'
import { useDispatch } from 'react-redux'
import { removeFromCart, updateCartItem } from '../../redux/Slice/cartSlice';


const CartContent = ({cart , userId ,guestId}) => {
    const dispatch = useDispatch();
    // heandleadding or substracting to cart 
    const handleAddToCart  = (productid ,delta ,quantity ,size ,color)=>{
        const newQuantity  = quantity + delta ;
        if(newQuantity>=1 ){
            dispatch(
                updateCartItem({
                    productid,
                    quantity : newQuantity,
                    guestId,
                    userId,size,color
                })
            )
        }
    };
    const handleRemoveFromCart = (productid ,size,color , ) =>{
        dispatch(removeFromCart({productid,guestId,userId,size,color}))
    }

    const cartProduct =[
        {
            productid: 1,
            name : "T-shirt",
            size: "M",
            Color: "Red",
            quantity:1,
            price:155 ,
            image: "https://picsum.photos/200?random=1"

        },
         {
            productid: 2,
            name : "jens",
            size: "M",
            Color: "Red",
            quantity:1,
            price:155 ,
            image: "https://picsum.photos/200?random=1"

        },
         {
            productid: 3,
            name : "Chasma",
            size: "M",
            Color: "Red",
            quantity:1,
            price:155 ,
            image: "https://picsum.photos/200?random=1"

        }
    ]
  return (
    <div>
{
    cart.products.map((product,index ) =>(
 <div key={index} className='flex items-start justify-between py-3 border-b-4'>
    <div className=' flex items-start'>
        <img src={product.image} alt={product.name}  className='w-20 h-24 object-cover  mr-4 rounded'/>

        <div>
            <h3>{product.name}</h3>
            <p className=' text-sm text-gray-500'>
                size:{product.size}|color:{product.Color}
            </p>
            <div className='flex items-center mt-3 '>
                <button className=' border roun px-2 py-1 text-xl font-medium' onClick={()=>handleAddToCart(product.productid , 1 ,product.quantity ,product.size,product.color)}>+</button>
                   <span className='mx-4'>{product.quantity}</span>
                <button className=' border roun px-2 py-1 text-xl font-medium'onClick={()=>handleAddToCart(product.productid , -1 ,product.quantity ,product.size,product.color)}>-</button>
            </div>
        </div>
    </div>
    <p >₹{product.price.toLocaleString()}</p>
    <button onClick={( )=> {handleRemoveFromCart (product.productid , product.size,product.color)}}>
     <RiDeleteBin3Line className='h-6 w-6 mt-2 text-red-600'/>
    </button>
 </div>
    ))
}
        
    </div>
  )
}

export default CartContent