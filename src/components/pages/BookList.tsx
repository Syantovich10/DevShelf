import Header from "../header/header";
import Search from "../search/search";
import Filter from "../filter/filter";
import BookGrid from "../bookgrid/bookGrid";
import type {Dispatch, SetStateAction} from "react";

type Props = {
    search: string;
    setSearch: Dispatch<SetStateAction<string>>;
}

const BookList = ({setSearch, search} : Props) => {
    return (
        <>
            <Header></Header>
            <Search setSearch={setSearch}></Search>
            <Filter setSearch={setSearch}></Filter>
            <BookGrid search={search}></BookGrid>
        </>
    )
}

export default BookList;