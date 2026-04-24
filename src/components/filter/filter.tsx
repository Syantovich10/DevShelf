import "./filter.scss"
import type { Dispatch, SetStateAction } from 'react';

type Props = {
    setSearch: Dispatch<SetStateAction<string>>;
}

const Filter = ({setSearch} : Props) => {
    const languageSearch = (language: string) => {
        setSearch(language);
    }
    return (
        <>
            <div className="filters">
                <button className="filter-btn" onClick={()=> languageSearch("Programming language")}>All</button>
                <button className="filter-btn" onClick={()=> languageSearch("JavaScript")}>JavaScript</button>
                <button className="filter-btn" onClick={()=> languageSearch("TypeScript")}>TypeScript</button>
                <button className="filter-btn" onClick={()=> languageSearch("Python")}>Python</button>
                <button className="filter-btn" onClick={()=> languageSearch("Rust")}>Rust</button>
            </div>
        </>
    )
}

export default Filter;