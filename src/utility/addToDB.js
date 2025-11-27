const getStoredBook = (list) => {
    const storedBookSTR = localStorage.getItem(list);
    if (storedBookSTR) {
        const storedBookData = JSON.parse(storedBookSTR);
        return storedBookData;
    }
    else {
        return [];
    }
}

const addToStoredDB = (id,list) => {
    const storedBookData = getStoredBook(list);
    if (storedBookData.includes(id)) {
        alert("This book already exist!");
    }
    else {
        storedBookData.push(id);
        const data = JSON.stringify(storedBookData);
        localStorage.setItem(list, data);
    }
}
export { addToStoredDB, getStoredBook };