import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoredDB } from '../../utility/addToDB';

const BookDetails = () => {
    const { id } = useParams();
    const bookId = parseInt(id);
    const data = useLoaderData();
    const singleBook = data.find(book => book.bookId === bookId);
    const { bookName, author, image, review, totalPages, rating, category, tags, publisher, yearOfPublishing } = singleBook;

    const handleMarkAsRead = (id) => {
        const readList = "readList";
        addToStoredDB(id, readList);
    }
    const handleMarkAsWished = (id) => {
        const wishList = "wishList";
        addToStoredDB(id, wishList);
    }
    return (
        <div className=" mx-auto card card-side bg-base-100 shadow-sm mt-20 grid grid-cols-1 lg:grid-cols-2">
            <figure className='p-5 bg-[#F3F3F3]' >
                <img
                    src={image}
                    className='rounded-md max-w-xs lg:max-w-sm object-contain'
                    alt="Movie" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{bookName}</h2>
                <p>By : {author}</p>
                <hr className="border-t-2 border-gray-300" />
                <p>{category}</p>
                <hr className="border-t-2 border-gray-300" />
                <div className='text-justify'>
                    <span className='font-bold'>Review:</span> {review}
                </div>
                <div>
                    <div className="flex">
                        <span className='font-bold'>Tag:</span>
                        {
                            tags && tags.map(tag => <div key={tag} className="badge badge-ghost mr-2">{tag}</div>)
                        }
                    </div>
                </div>
                <hr className="border-t-2 border-gray-300" />
                <div>
                    <div className="overflow-x-auto">
                        <table className="table">
                            <tbody>
                                <tr>
                                    <th>Number of Pages:</th>
                                    <td>{totalPages}</td>
                                </tr>
                                <tr>
                                    <th>Publisher:</th>
                                    <td>{publisher}</td>
                                </tr>
                                <tr>
                                    <th>Year of Publishing:</th>
                                    <td>{yearOfPublishing}</td>
                                </tr>
                                <tr>
                                    <th>Rating:</th>
                                    <td>{rating}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="card-actions justify-end">
                    <button onClick={() => handleMarkAsRead(id)} className='btn btn-outline'>Mark as Read</button>
                    <button onClick={() => handleMarkAsWished(id)} className="btn btn-info text-white">Add to Wishlist</button>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;