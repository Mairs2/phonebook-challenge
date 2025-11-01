import { useEffect, useMemo, useState } from "react";
import "./App.css";
import gameboyImage from "./images/GameBoy.png";
import face1 from "./images/cryingFace.png";
import face2 from "./images/pixil1.png";
import face3 from "./images/pixil2.png";
import face4 from "./images/pixil3.png";
import face5 from "./images/pixil4.png";
import face6 from "./images/pixil5.png";
import face7 from "./images/pixil6.png";
import face8 from "./images/pixil7.png";
import face9 from "./images/pixil8.png";
import Contact from "./components/Contact/Contact";
const FALLBACK_CONTACTS = [
    {
        id: 1,
        name: "Ada Lovelace Smith",
        phone: "(555) 010-0101",
        email: "ada@example.com",
        photo : gameboyImage
    },
    {
        id: 2,
        name: "Alan Turing-Machine",
        phone: "(555) 010-0102",
        email: "alan@example.com",
        photo: face1
    },
    {
        id: 3,
        name: "Grace Hopper",
        phone: "(555) 010-0103",
        email: "grace@example.com",
        photo: face2
    },
    {
        id: 4,
        name: "Margaret Hamilton",
        phone: "(929) 010-0010",
        email: "Hmargaret@outlook.com",
        photo: face3
    },
    {
        id: 5,
        name: "Kami Johnson",
        phone: "(915) 040-0100",
        email: "kamiJ@yahoomail.com",
        photo: face4
    },
    {
        id: 6,
        name: "Maryland Jackson",
        phone: "(353) 410-0156",
        email: "mary128@outlook.com",
        photo: face5
    },
    {
        id: 7,
        name: "Dorothy Vaughan",
        phone: "(515) 019-0127",
        email: "dory#2@hotmail.com",
        photo: face6
    },
    {
        id: 8,
        name: "Julia Bueno",
        phone: "(345) 110-0108",
        email: "JuliaChild@gmail.com",
        photo: face7
    },
    {
        id: 9,
        name: "Lizzie McGuire",
        phone: "(011) 557-0198",
        email: "Mclizzie@gmail.com",
        photo: face8
    },
    {
        id: 10,
        name: "Yemair Timberlands",
        phone: "(917) 005-2140",
        email: "YemairTims@outlook.com",
        photo: face9
    }
];

const App = () => {
    const [contacts, setContacts] = useState(FALLBACK_CONTACTS);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [currentPage, setCurrentPage] = useState(0);

    useEffect(() => {}, []);

    const [query, setQuery] = useState("");

    const [form, setForm] = useState({ name: "", phone: "", email: "" });
    function handleSubmit(e) {
        e.preventDefault();
        // Add contact submission logic here
    }

    const currentContact = contacts[currentPage]; // Get the contact for the current page

    const handlePrevious = () => { //button for previous page math handler, calls setCurrentPage to update state
        setCurrentPage(prev => Math.max(prev - 1, 0));
    };
    const handleNext = () => { //button for next page math handler, calls setCurrentPage to update state
        setCurrentPage(prev => Math.min(prev + 1, contacts.length - 1));
    }

    return (
        <main className="page" data-testid="page-root">
            <header className="page__header">
                <h1 className="page__title">Mary's Phonebook</h1>
                <p className="page__subtitle">Find or Add a contact</p>
            </header>

            <section className="search" aria-labelledby="search-heading">
                <h2 id="search-heading">Search Contacts</h2>
                <div className="search__controls">
                    <label htmlFor="search-input">Search</label>
                    <input
                        id="search-input"
                        type="search"
                        placeholder="Search by name or phone"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        data-testid="search-input"
                    />
                </div>

                <p className="search__results" data-testid="results-count">
                    Showing {contacts.length}{" "}
                    {contacts.length === 1 ? "result" : "results"}
                    {loading ? " (loading...)" : ""}
                    {error ? ` (error: ${error})` : ""}
                </p>
            </section>

            <section className="contacts" aria-labelledby="contacts-heading">
                <h2 id="contacts-heading">Contacts</h2>

                <div className="contacts__grid" data-testid="contacts-list">
                    <Contact
                        key={currentContact.id}
                        name={currentContact.name}
                        phone={currentContact.phone}
                        email={currentContact.email}
                        photo={currentContact.photo}
                    />

                    {/* {contacts.map((contact) => {
                        return (
                            <Contact
                                key={contact.id}
                                name={contact.name}
                                phone={contact.phone}
                                email={contact.email}
                                photo={contact.photo}
                            />
                        );
                    })} */}
                </div>

                <div className="pagination_controls">
                    <button /*button for previous page */
                        onClick={handlePrevious}
                        disabled={currentPage === 0}
                        className="page_btn"
                    >
                        Previous
                    </button>
                    <span>
                        page {currentPage + 1} of {contacts.length} {/* pagination info */}
                    </span>
                    <button /*button for next page */
                        onClick={handleNext}
                        disabled={currentPage === contacts.length - 1}
                        className="page_btn"
                    >
                        Next
                    </button>
                </div>
            </section>

            <section className="form" aria-labelledby="form-heading">
                <h2 id="form-heading">Add a Contact</h2>
                <form className="form__body" onSubmit={handleSubmit} noValidate>
                    <div className="field">
                        <label htmlFor="name">Name</label>
                        <input
                            id="name"
                            name="name"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            required
                            minLength={2}
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="phone">Phone</label>
                        <input
                            id="phone"
                            name="phone"
                            inputMode="tel"
                            placeholder="(000) 000-0000"
                            value={form.phone}
                            onChange={(e) =>
                                setForm({ ...form, phone: e.target.value })
                            }
                            required
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                            }
                        />
                    </div>
                    <div className="form__actions">
                        <button className="btn" type="submit" data-testid="btn-add">
                            Add Contact
                        </button>
                    </div>
                </form>
            </section>

            <footer className="page__footer">
                <small>Mary Odetayo &copy; {new Date().getFullYear()}</small>
            </footer>
        </main>
    );
};

export default App;
