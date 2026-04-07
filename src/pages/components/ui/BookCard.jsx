import React from 'react'
import { FaRegStar } from "react-icons/fa";

const BookCard = ({book}) => {
  return (
    <div className="card bg-base-100  shadow-sm">
  <figure className='p-6'>
    <img className='rounded-xl h-[250px]'
      src={book.image}
      alt={book.bookname}/>
  </figure>
  <div className="card-body">
    <div className="flex items-center gap-2">
         {book.tags.map((tag,ind)=>(
        <div key={ind} className="badge text-green-500 bg-gray-100 text-center font-bold">{tag}</div>
    )
    
    )}
    </div>
   
     
    <h2 className="card-title text-2xl">{book.bookName}</h2>
    <p className='font-semibold text-xl'>{book.author}</p>
    <div className="card-actions justify-between border-t border-dashed pt-4 border-gray-300 text-xl">
      <div className="font-semibold">{book.category}</div>
      <div className="font-semibold flex items-center gap-2">{book.rating}<FaRegStar /></div>
    </div>
  </div>
</div>
  )
}

export default BookCard