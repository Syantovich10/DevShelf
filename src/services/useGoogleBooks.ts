import {useHttp} from "../hooks/http.hook";
import {useCallback} from "react";
import type {BookResponse} from "../types/apiresponse.ts";


const useGoogleBooks = () => {
    const {loading, error, request, clearError} = useHttp();
    const _apiKey = "AIzaSyC_NFYol9YrWIdIrDkNPOWNwmClpgaOkIY";
    const _apiBase = "https://www.googleapis.com/books/v1/volumes";

    const _transformBook = useCallback((book: BookResponse) => {
        return {
            id: book.id,
            title: book.volumeInfo?.title || 'unknown',
            authors: book.volumeInfo.authors || ['Unknown Author'],
            publishedDate: book.volumeInfo.publishedDate,
            description: book.volumeInfo?.description || 'This Book doesnt have description',
            pageCount: book.volumeInfo.pageCount,
            averageRating: book.volumeInfo.averageRating,
            infoLink: book.volumeInfo.infoLink,
            thumbnail: book.volumeInfo.imageLinks?.thumbnail || "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8Zjxvpnbb3KqsJ3Wy5PlRKgpgUGxs_zysrA&s",
            language: book.volumeInfo.language,
            price: book.saleInfo.retailPrice
                ? `${book.saleInfo.retailPrice.amount} ${book.saleInfo.retailPrice.currencyCode}`
                : "Not for sale",
            progress: 0
        };
    }, []);

    const getAllBooks = useCallback(async (name: string, maxResults: number, startIndex: number) => {
        const response = await request(`${_apiBase}?q=${name}+subject:computers&startIndex=${startIndex}&maxResults=${maxResults}&key=${_apiKey}`);
        return response.items.map(_transformBook);
    }, [request, _transformBook]);

    const getBook = useCallback(async (bookId: string) => {
        const response = await request(`${_apiBase}/${bookId}?key=${_apiKey}`);
        return _transformBook(response);
    }, [request, _transformBook]);

    return {loading, error, clearError, getAllBooks, getBook};
}

export default useGoogleBooks;