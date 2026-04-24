import './profile.scss'
import {useState, useEffect} from 'react'
import {Link} from 'react-router'
import type {Book} from "../../types/types";

const Profile = () => {
    const [totalBook, setTotalBook] = useState<number>(0);
    const [totalRead, setTotalRead] = useState<number>(0);
    const [totalPages, setTotalPages] = useState<number>(0);
    const [inputValues, setInputValues] = useState<Record<string, string>>({});
    const [books, setBooks] = useState<Book[] | []>([]);

    const getProjects = () => {
        if(localStorage.getItem('setAllBooks')) {
            setBooks(JSON.parse(localStorage.getItem('setAllBooks')!));
        }
    }



    const CalcStatistic = (books: Book[]) => {
        setTotalBook(books.length);
    }

    const CalcBooksPages = (books: Book[]) => {
        setTotalPages(books.reduce((sum, item) => sum + Math.floor(item.progress * item.pageCount), 0))
    }

    const CalcTotalRead = (books: Book[]) => {
        const count = books.filter(item => item.progress === 1).length;
        setTotalRead(count)
    }

    const handleAddPages = (book: Book, value: string) => {
        const pagesToAdd = parseInt(value);
        if (isNaN(pagesToAdd)) return;
        let newProgress = Math.min(1, (book.progress * book.pageCount + pagesToAdd) / book.pageCount);
        if(newProgress < 0) {
            newProgress = 0;
        }
        const updatedBooks = books.map(item =>
            item.id === book.id ? {...item, progress: newProgress} : item
        );
        console.log(newProgress);
        setBooks(updatedBooks);
        localStorage.setItem('setAllBooks', JSON.stringify(updatedBooks));
        setInputValues(prev => ({...prev, [book.id]: ''}));
    };

    useEffect(() => {
        getProjects();
    }, []);

    useEffect(() => {
        CalcStatistic(books);
        CalcTotalRead(books);
        CalcBooksPages(books);
    }, [books]);

    const Content = () => {
        return books.map((book : Book) => {
            const {id, title, authors, pageCount, thumbnail, progress} = book;

            return (
                    <article className="book-item" key={id}>
                        <img
                            src={thumbnail}
                            alt={title} className="book-item__img"/>
                        <div className="book-item__details">
                            <div className="book-item__top">
                                <div>
                                    <Link to={`/${id}`} style={{textDecoration: 'none'}}><h3 className="book-item__name">{title}</h3></Link>
                                    {authors.map((author: string, i: number) => {
                                        return (
                                            <p key={i} className="book-card__author">{author}</p>
                                        )
                                    })}
                                </div>
                                <div className="book-item__counter">{Math.floor(progress * pageCount)} / {pageCount} p
                                </div>
                            </div>

                            <div className="progress">
                                <div className="progress__bar" style={{width: `${progress * 100}%`}}></div>
                            </div>

                            <div className="book-item__actions">
                                <input
                                    type="number"
                                    className="input-pp"
                                    placeholder="+pp"
                                    value={inputValues[id] || ''}
                                    onChange={e => setInputValues(prev => ({...prev, [id]: e.target.value}))}
                                />
                                <button
                                    className="btn-add"
                                    onClick={() => handleAddPages(book, inputValues[id])}
                                >Add
                                </button>
                            </div>
                        </div>
                    </article>
            )
        })
    }


    return (
        <>
            <main className="container">
                <header className="header">
                    <h1 className="header__title">My Shelf</h1>
                    <div className="stats">
                        <div className="stat-card">
                            <div className="stat-card__num">{totalBook}</div>
                            <div className="stat-card__label">Total Books</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-card__num">{totalRead}</div>
                            <div className="stat-card__label">Read</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-card__num">{totalPages}</div>
                            <div className="stat-card__label">Pages Read</div>
                        </div>
                    </div>
                </header>

                <section className="reading-list">
                    <div className="section-badge">
                        <span className="section-badge__dot"></span>
                        MY READING LIST
                    </div>

                    <div className="books">
                        {books.length > 0 ? Content() : <p style={{textAlign: 'center'}}>No books found.</p>}
                    </div>
                </section>
            </main>
        </>
    )
}


export default Profile;