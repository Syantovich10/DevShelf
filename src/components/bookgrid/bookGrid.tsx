import "./bookgrid.scss"
import {useState, useEffect, useCallback} from "react";
import {Link} from "react-router";
import useGoogleBooks from "../../services/useGoogleBooks.ts";
import Spinner from "../spinner/Spinner.tsx";
import ErrorMessage from "../errorMessage/ErrorMessage";
import type {Book} from '../../types/types'

type Props = {
    search: string
}

const BookGrid = ({search}: Props ) => {
    const [bookList, setBookList] = useState<Book[] | []>([]);
    const [newItemLoading, setNewItemLoading] = useState<boolean>(false);
    const [offset, setOffset] = useState<number>(0);
    const [bookEnded, setBookEnded] = useState<boolean>(false);

    const {loading, error, getAllBooks, clearError} = useGoogleBooks();

    const onBookListLoaded = (newBookList: Book[]) => {
        let ended = false;
        if (newBookList.length < 8) {
            ended = true;
        }
        setBookList(bookList => [...bookList, ...newBookList]);
        setNewItemLoading(false);
        setOffset(offset => offset + 8);
        setBookEnded(ended);
    }

    const onRequest = useCallback((currentOffset: number, currentSearch: string, initial?: boolean) => {
        clearError();
        if (initial) {
            setNewItemLoading(false);
        } else {
            setNewItemLoading(true);
        }

        getAllBooks(currentSearch, 8, currentOffset)
            .then(onBookListLoaded);
    }, [getAllBooks]);


    useEffect(() => {
        setBookList([]);
        setOffset(0);
        setBookEnded(false);
        onRequest(0, search, true);
    }, [search]);



    const Content = (bookList: Book[]) => {
        const items = bookList.map((book: Book) => {
            return (
                <Link to={`/${book.id}`} key={book.id} className="book-link">
                    <article className="book-card" >
                        <div
                            className="book-card__cover"
                            style={{
                                backgroundImage: `url(${book.thumbnail})`
                            }}
                        >
                        </div>
                        <div className="book-card__info">
                            <h4 className="book-card__name">{book.title} {book.publishedDate}</h4>
                            {book.authors.map((author: string) => {
                                return (
                                    <p className="book-card__author">{author}</p>
                                )
                            })}
                        </div>
                    </article>
                </Link>
            )
        })
        return (
            <div className="book-grid">
                {items}
            </div>
        )
    }

    const items = Content(bookList);
    const errorMessage = error ? <ErrorMessage/> : null;
    const spinner = loading ? <Spinner/> : null;



    return (
        <section className="book-grid-container">
            {spinner}
            {errorMessage}
            {items}
            <div className="book-grid__actions">
                <button
                    className="btn-primary"
                    disabled={newItemLoading}
                    onClick={() => onRequest(offset, search)}
                    style={{'display':bookEnded ? 'none' : 'block'}}
                >
                    Load More
                </button>
            </div>
        </section>
    )
}

export default BookGrid;