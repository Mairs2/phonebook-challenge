import { useEffect, useMemo, useState } from "react";
import "./App.css";
import gameBoyImage from  "./images/GameBoy.png";
import Contact from "./components/Contact/Contact";
const FALLBACK_CONTACTS = [
    {
        id: 1,
        name: "Ada Lovelace",
        phone: "(555) 010-0101",
        email: "ada@example.com",
        photo : gameBoyImage
    },
    {
        id: 2,
        name: "Alan Turing",
        phone: "(555) 010-0102",
        email: "alan@example.com",
        // photo: 
    },
    {
        id: 3,
        name: "Grace Hopper",
        phone: "(555) 010-0103",
        email: "grace@example.com",
    },
    {
        id: 4,
        name: "Margaret Hamilton",
        phone: "(929) 010-0010",
        email: "Hmargaret@outlook.com",
    },
    {
        id: 5,
        name: "Kami Johnson",
        phone: "(915) 040-0100",
        email: "kamiJ@yahoomail.com",
    },
    {
        id: 6,
        name: "Mary Jackson",
        phone: "(353) 410-0156",
        email: "mary128@outlook.com"
    },
    {
        id: 7,
        name: "Dorothy Vaughan",
        phone: "(515) 019-0127",
        email: "dory#2@hotmail.com"
    },
    {
        id: 8,
        name: "Julia Bueno",
        phone: "(345) 110-0108",
        email: "JuliaChild@gmail.com"
    },
    {
        id: 9,
        name: "Lizzie McGuire",
        phone: "(011) 557-0198",
        email: "Mcliz@gmail.com"
    },
    {
        id: 10,
        name: "Yemair Timberlands",
        phone: "(917) 005-2140",
        email: "YemairTims@outlook.com"
    }
];

const App = () => {
    const [contacts, setContacts] = useState(FALLBACK_CONTACTS);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {}, []);

    const [query, setQuery] = useState("");

    const [form, setForm] = useState({ name: "", phone: "", email: "" });
    function handleSubmit(e) {
        e.preventDefault();
        // Add contact submission logic here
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
                
                {/* <ul className="contacts__grid" data-testid="contacts-list">
                    {contacts.map((contact) => {
                        return (
                            <div className="contact-card">
                                <img src={gameBoyImage} alt="gameBoy Icon" className="contact-card__image"/>
                                <h3 className="contact-card__name">{contact.name}</h3>
                                <p className="contact-card__phone">{contact.phone}</p>
                                <p className="contact-card__email">{contact.email}</p>
                            </div>
                        );
                    })}
                </ul> */}
                <div className="contacts__grid" data-testid="contacts-list">
                    {contacts.map((contact) => (
                        <Contact
                            key={contact.id}
                            name={contact.name}
                            phone={contact.phone}
                            email={contact.email}
                            photo={contact.photo}
                        />
                    ))}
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
