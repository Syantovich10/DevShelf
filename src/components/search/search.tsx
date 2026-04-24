import "./search.scss"
import {CiSearch} from "react-icons/ci";
import {useState} from "react";
import type { Dispatch, SetStateAction } from 'react';

type Props = {
    setSearch: Dispatch<SetStateAction<string>>;
}

const Search = ({setSearch} : Props) => {
    const [searchValue, setSearchValue] = useState<string>("");
    const searchSubmit = () => {
        setSearch(searchValue);
    }
    return (
        <div className="search-container">
            <span
                onClick={searchSubmit}
                className="search-icon"><CiSearch></CiSearch></span>
            <input
                className="search-input"
                placeholder="Search catalog..."
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                 />
        </div>

    )
}

export default Search;