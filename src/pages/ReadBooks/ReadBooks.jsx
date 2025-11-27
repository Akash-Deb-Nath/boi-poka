import React from 'react';
import { IoLocationOutline } from "react-icons/io5";
import { FaStar, FaUserFriends } from "react-icons/fa";
import { GiOpenBook } from "react-icons/gi";
import { NavLink } from 'react-router';


const ReadBooks = ({ book }) => {
    console.log(book);
    const { bookId, bookName, author, image, totalPages, rating, category, tags, publisher, yearOfPublishing } = book;
    return (
        <div className="mx-auto card card-side bg-base-100 shadow-sm mt-16 grid grid-cols-1 lg:grid-cols-2">
            <figure className='p-5 max-h-64 bg-[#F3F3F3]' >
                <img
                    src={image}
                    className='rounded-md max-w-xs lg:max-w-sm object-contain'
                    alt="Movie" />
            </figure>
            <div className="card-body space-y-2">
                <h2 className="card-title">{bookName}</h2>
                <p>By : <span className="ml-2">{author}</span></p>
                <div className="grid gap-2 grid-cols-1 md:grid-cols-2">
                    <div className="flex">
                        <span className='font-bold mr-2'>Tag:</span>
                        {
                            tags && tags.map(tag => <div key={tag} className="badge badge-ghost mr-2 text-green-500 font-bold">#{tag}</div>)
                        }
                    </div>
                    <div className='flex items-center'>
                        <IoLocationOutline className='mr-1' />Year of Publishing: <span className='ml-2'>{yearOfPublishing}</span>
                    </div>
                </div>
                <div className="grid gap-2 grid-cols-1 md:grid-cols-2 md:gap-2">
                    <div className="flex items-center"><FaUserFriends className='mr-2' /> Publisher: <span className="ml-2">{publisher}</span></div>
                    <div className="flex items-center">
                        <GiOpenBook className='mr-2' /> Page: <span className='ml-2'>{totalPages}</span>
                    </div>
                </div>
                <hr className="border-t-2 border-gray-300" />
                <div className="grid grid-cols-3">
                    <div className='badge badge-xl badge-soft badge-info'>{category}</div>
                    <div className='badge badge-xl badge-soft bg-white font-bold'>
                        <span className='flex items-center'>
                            {rating} <FaStar className='ml-1 text-warning' />
                        </span></div>
                    <div className='badge badge-xl badge-success text-white font-bold'><NavLink to={`/bookDetails/${bookId}`}>Details</NavLink></div>
                </div>
            </div>
        </div >
    );
};

export default ReadBooks;