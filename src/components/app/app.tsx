import NavBar from "../navbar/navBar";
import {BookList, BookPage, Profile} from "../pages"
import {useState} from "react";
import {BrowserRouter as Router, Route, Routes} from "react-router";
import "./app.scss"

const App = () => {
    const [search, setSearch] = useState<string>("Programming Language");

    return (
        <Router>
            <NavBar></NavBar>
            <main className="container">
                <Routes>
                    <Route path="/" element={<BookList search={search} setSearch={setSearch}/>}/>
                    <Route path="/:bookId" element={<BookPage/>}/>
                    <Route path="/profile" element={<Profile/>}/>
                </Routes>
            </main>
        </Router>
    )
}

export default App;