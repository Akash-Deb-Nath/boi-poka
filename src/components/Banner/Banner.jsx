import React from 'react';
import bookImage from '../../assets/books.jpg';

const Banner = () => {
    return (
        <div className="hero bg-base-200 min-h-1 lg:px-20 mt-16 mb-5">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <img
                    src={bookImage}
                    className="max-w-sm rounded-lg shadow-2xl"
                />
                <div>
                    <p className="py-10 text-4xl font-bold ">
                        Books to freshen up your bookshelf
                    </p>
                    <button className="btn bg-[#23BE0A] text-[#FFFFFF] font">View The List</button>
                </div>
            </div>
        </div>
    );
};

export default Banner;