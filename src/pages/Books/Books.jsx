import React, { Suspense } from 'react';
import Book from '../Book/Book';

const Books = ({ books }) => {
    // const [allBooks, setAllBooks] = useState([]);

    // useEffect(() => {
    //     fetch("booksData.json")
    //         .then(response => response.json())
    //         .then(data => setAllBooks(data));
    // }, []);

    // const booksPromise = fetch('./booksData.json').then(res => res.json());
    return (
        <div className='grid grid-cols-1 mx-auto md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center'>
            {/* <h1>{allBooks.length}</h1> */}
            {/* <Suspense fallback={<span>Loading...</span>}>
                <Book booksPromise={booksPromise}></Book>
            </Suspense> */}
            {
                books.map(book => <Book key={book.bookId} book={book}></Book>)
            }
        </div>
    );
};

export default Books;