import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../../utility/addToDB';
import ReadBooks from '../ReadBooks/ReadBooks';

const ReadList = () => {
    const [readList, setReadList] = useState([]);
    const [wishList, setWishList] = useState([]);
    const [sort, setSort] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState(0);

    const books = useLoaderData();

    useEffect(() => {
        const readList = "readList";
        const storedBookData = getStoredBook(readList);
        const convertedStoredBooks = storedBookData.map(id => parseInt(id));
        const readBooks = books.filter(book => convertedStoredBooks.includes(book.bookId));
        setReadList(readBooks);

        const wishList = "wishList";
        const storedWishBook = getStoredBook(wishList);
        const convertedStoredWishBooks = storedWishBook.map(id => parseInt(id));
        const wishBooks = books.filter(book => convertedStoredWishBooks.includes(book.bookId));
        setWishList(wishBooks);
    }, [])

    const handleSort = (type) => {
        setSort(type);
        const targetList = activeTab === 0 ? readList : wishList;
        const setTarget = activeTab === 0 ? setReadList : setWishList;

        const sorted = [...targetList].sort((a, b) =>
            type === "pages" ? a.totalPages - b.totalPages : a.rating - b.rating
        );
        setTarget(sorted);
    };
    return (
        <div className='mt-20'>
            <div className="flex justify-center">
                <details
                    className="dropdown"
                    open={isOpen}
                    onToggle={(e) => setIsOpen(e.target.open)}
                >
                    <summary className="btn m-1 bg-green-500 text-white">Sort by: {sort ? sort : ""}</summary>
                    <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-32 p-2 shadow-sm">
                        <li><a onClick={() => {
                            handleSort("pages");
                            setIsOpen(false);
                        }}>Pages</a></li>
                        <li><a onClick={() => {
                            handleSort("ratings");
                            setIsOpen(false);
                        }}>Ratings</a></li>
                    </ul>
                </details>
            </div>
            <Tabs selectedIndex={activeTab} onSelect={setActiveTab}>
                <TabList>
                    <Tab>Read Books</Tab>
                    <Tab>Wishlist Books</Tab>
                </TabList>

                <TabPanel>
                    {
                        readList.map(book => <ReadBooks key={book.bookId} book={book}></ReadBooks>)
                    }
                </TabPanel>
                <TabPanel>
                    {
                        wishList.map(book => <ReadBooks key={book.bookId} book={book}></ReadBooks>)
                    }
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default ReadList;