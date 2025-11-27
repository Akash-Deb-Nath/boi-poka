import React from 'react';
import { FaStar } from "react-icons/fa";
import { NavLink } from 'react-router';


const Book = ({ book }) => {
    // const books = use(booksPromise);
    const { bookId, bookName, author, image, tags, category, rating } = book;
    return (
        <NavLink to={`/bookDetails/${bookId}`} >
            <div className="card bg-base-100 w-96 shadow-sm border border-gray-200">
                <figure className="p-5 h-48 w-9/10 bg-[#F3F3F3] rounded-xl mx-auto mt-5">
                    <img
                        src={image}
                        alt={bookName}
                        className="rounded-md max-h-full max-w-full object-contain" />
                </figure>
                <div className="card-body">
                    <div className="flex">
                        {
                            tags && tags.map(tag => <div key={tag} className="badge badge-ghost mr-2">{tag}</div>)
                        }
                    </div>
                    <h2 className="card-title">{bookName}</h2>
                    <p>By : {author}</p>
                    <hr className="border-t-2 border-dashed border-gray-300 my-2" />
                    <div className='flex justify-between items-center w-full'>
                        <span>{category}</span>
                        <span className='flex items-center font-bold'>
                            {rating} <FaStar className='ml-1 text-warning' />
                        </span>
                    </div>
                </div>
            </div>
        </NavLink >
    );
};

export default Book;