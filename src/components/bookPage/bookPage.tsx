import {useParams, useNavigate} from "react-router";
import {useEffect, useState} from "react";
import parse from 'html-react-parser';
import type {Book} from "../../types/types";
import Spinner from '../spinner/Spinner';
import useGoogleBooks from "../../services/useGoogleBooks.ts";
import './bookpage.scss'


const BookPage = () => {
    const {bookId} = useParams<{bookId: string}>();
    const [book, setBook] = useState<Book | null>(null);
    const {loading, getBook, clearError} = useGoogleBooks();

    const onBookLoaded = (book: Book) => {
        setBook(book);
    }

    const updateBook = () => {
        clearError();
        if(!bookId) return;
        getBook(bookId)
            .then(onBookLoaded)
            .catch(error => {console.log(error);});
    }
    useEffect(() => {
        updateBook();
    }, [bookId]);

    const spinner = loading ? <Spinner /> : null;
    const content = !(loading || !book) ? <View book={book} /> : null;


    return (
        <>
            {spinner}
            {content}
        </>
    )
}

const View = ({book} : {book: Book}) => {
    const {title,authors,publishedDate,description,pageCount,infoLink,averageRating, thumbnail,language} = book;
    const navigate = useNavigate();

    const addToAllBooks = () => {
        if (localStorage.getItem('setAllBooks')) {
            const books: Book[] = JSON.parse(localStorage.getItem('setAllBooks')!);
            const alreadyAdded = books.some(item => item.id === book.id);

            if (alreadyAdded) return;

            books.push(book);
            localStorage.setItem('setAllBooks', JSON.stringify(books));
            navigate('/profile');
        } else {
            localStorage.setItem('setAllBooks', JSON.stringify([book]));
            navigate('/profile');
        }
    }


    const rating = Array.from({length: averageRating ?? 0}).map((_,i) => {
        return (
            <div className="fill" key={i}>
                ★
            </div>
        )
    });

    const isHtml =(arg: string | 'This Book doesnt have description') => {
        if(arg === 'This Book doesnt have description') {
            return arg;
        } else {
            return parse(arg);
        }
    }

    return (
        <main className="container">
            <section className="book-hero">
                <div className="book-hero__cover">
                    <img
                        src={thumbnail}
                        alt={title}/>
                </div>

                <div className="book-hero__details">
                    <h1 className="book-title">{title}</h1>
                    {authors?.map((author: string) => {
                        return (
                            <p className="book-card__author">{author}</p>
                        )
                    })}
                    <p className="book-meta">{publishedDate} · {pageCount} pages</p>

                    <div className="tag-list">
                        <span className="tag">Programming</span>
                        <span className="tag">{language}</span>
                    </div>

                    <div className="rating">
                        {rating}
                    </div>

                    <div className="actions">
                        <button className="btn-primary" onClick={addToAllBooks}>
                            Add to List
                        </button>
                        <a href={infoLink} className="buy-link">
                            Read / Buy
                            <span className="material-symbols-outlined buy-link__icon">arrow_forward</span>
                        </a>
                    </div>
                </div>
            </section>
            <section className="book-description">
                <h2 className="section-title">About this book</h2>
                <p className="text-content">
                    {isHtml(description)}
                </p>
            </section>
        </main>
    )
}

export default BookPage;