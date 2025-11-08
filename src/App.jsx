import { useEffect, useMemo, useRef, useState } from "react";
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

const AVAILABLE_PHOTOS = [ // Array of available photos for random assignment
    gameboyImage,
    face1,
    face2,
    face3,
    face4,
    face5,
    face6,
    face7,
    face8,
    face9
];

const LOCAL_KEY = "contacts_data_v1";

const App = () => {
    const [contacts, setContacts] = useState(FALLBACK_CONTACTS); // State to hold contacts
    const [loading, setLoading] = useState(false); // State to track loading status
    const [error, setError] = useState(null); // State to track error status

    const [currentPage, setCurrentPage] = useState(0); // state to track current page
    const [query, setQuery] = useState(""); // state to track search query
     const [form, setForm] = useState({ name: "", phone: "", email: "" }); // state
     // to track form inputs

    const [formErrors, setFormErrors] = useState({}); // state to track form errors

    const isFirstRender = useRef(true); // Track first render to avoid overwriting localStorage

    // load contacts from local storage or fetch with fallback
  
    useEffect(() => {
         let mounted = true;
         const load = async () => {
             setLoading(true);
             setError(null);
             const stored = localStorage.getItem(LOCAL_KEY);
             if (stored) {
                 try {
                     const parsed = JSON.parse(stored);
                     if (mounted) {
                         setContacts(parsed);
                         setLoading(false);
                     }
                     // still attempt fetch to refresh in background (non-blocking)
                     try {
                         const res = await fetch("/data/contacts.json");
                         if (!res.ok) throw new Error(res.statusText);
                         const data = await res.json();
                         // Attach a photo fallback for items without photos
                         const enriched = data.map((c, i) => ({
                             ...c,
                             photo: gameboyImage,
                         }));
                         // don't overwrite localStorage if user has local edits — skip saving here
                     } catch {
                         // ignore background fetch errors when local data exists
                     }
                     return;
                 } catch (e) {
                     // corrupted local storage -> continue to fetch
                     console.warn("Failed to parse stored contacts:", e);
                 }
             }

             try {
                 const res = await fetch("/data/contacts.json");
                 if (!res.ok) throw new Error(res.statusText);
                 const data = await res.json();
                 const enriched = data.map((c) => ({ ...c, photo: gameboyImage }));
                 if (mounted) {
                     setContacts(enriched);
                     setLoading(false);
                     localStorage.setItem(LOCAL_KEY, JSON.stringify(enriched));
                 }
             } catch (err) {
                 if (mounted) {
                     setError(err.message || "Failed to fetch");
                     setContacts(FALLBACK_CONTACTS);
                     setLoading(false);
                 }
             }
         };
         load();
         return () => {
             mounted = false;
         };
    }, []);

    // persist contacts to local storage on change
    useEffect(() => {
        // Skip saving on first render to allow loading effect to restore data
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        try {
            localStorage.setItem(LOCAL_KEY, JSON.stringify(contacts));
        } catch (e) {
            console.warn("Failed to persist contacts:", e);
        }

    }, [contacts]);

    // Filter contacts based on search query using case sensitive matching on name OR with phone
    const filteredContacts = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (q === "") return contacts;
        return contacts.filter((c) =>{
            const name = (c.name || "").toLowerCase();
            const phone = (c.phone || "").toLowerCase();
            return name.includes(q) || phone.includes(q);

        });

    }, [contacts, query]);

    // make sure current page is valid when contacts or filter changes
    useEffect(() => {
        if (currentPage >= filteredContacts.length) {
            setCurrentPage(Math.max(0, filteredContacts.length - 1));
        }
    }, [filteredContacts, currentPage]);

    function validateForm(values) {
         const errs = {};
         if (!values.name || values.name.trim().length < 2) {
             errs.name = "Name is required (min 2 characters).";
         }
         if (!values.phone || values.phone.trim().length === 0) {
             errs.phone = "Phone is required.";
         }
         if (!values.email || !values.email.includes("@")) {
             errs.email = "Email is required and must include @.";
         }
         return errs;
    }

    function getRandomPhoto() { //function to get random photo from AVAILABLE_PHOTOS array
        const randomIndex = Math.floor(Math.random() * AVAILABLE_PHOTOS.length);
        return AVAILABLE_PHOTOS[randomIndex];
    }

    function handleSubmit(e) { //function to handle form submission
        e.preventDefault();
        // Add contact submission logic here
        const errs = validateForm(form);
        if (Object.keys(errs).length > 0) {
            setFormErrors(errs);
            return;
        }
        const newContact = {
            id: Date.now(),
            name: form.name.trim(),
            phone: form.phone.trim(),
            email: form.email.trim(),
            photo: getRandomPhoto(), //assign random photo to new contact
        };
        setContacts((prev) => [...prev, newContact]);
        setForm({ name: "", phone: "", email: "" });
        setFormErrors({});
        setCurrentPage(0); // reset to first page to show new contact
    }

    const currentContact = filteredContacts[currentPage]; // Get the contact for the current page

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
                        onChange={(e) => {
                            setQuery(e.target.value);
                            setCurrentPage(0);
                        }}
                        data-testid="search-input"
                    />
                </div>

                <p className="search__results" data-testid="results-count">
                    Showing {filteredContacts.length}{" "}
                    {filteredContacts.length === 1 ? "result" : "results"}
                    {loading ? " (loading...)" : ""}
                    {error ? ` (error: ${error})` : ""}
                </p>
            </section>

            <section className="contacts" aria-labelledby="contacts-heading">
                <h2 id="contacts-heading">Contacts</h2>

                <div className="contacts__grid" data-testid="contacts-list">
                    {currentContact ? (
                        <Contact
                            key={currentContact.id}
                            name={currentContact.name}
                            phone={currentContact.phone}
                            email={currentContact.email}
                            photo={currentContact.photo}
                        />
                    ) : (
                        <p>No contacts found.</p>
                    )}
                </div>

                <div className="pagination_controls">
                    <button /*button for previous page */
                        onClick={handlePrevious}
                        disabled={currentPage === 0 || filteredContacts.length === 0}
                        className="page_btn"
                    >
                        Previous
                    </button>
                    <span>
                        page {filteredContacts.length ? currentPage + 1 : 0} of{" "}
                        {filteredContacts.length} {/* pagination info */}
                    </span>
                    <button /*button for next page */
                        onClick={handleNext}
                        disabled={
                            filteredContacts.length === 0 ||
                            currentPage === filteredContacts.length - 1
                        }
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
                        {formErrors.name && (
                            <small className="error">{formErrors.name}</small>
                        )}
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
                        {formErrors.phone && (
                            <small className="error">{formErrors.phone}</small>
                        )}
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
                        {formErrors.email && 
                            <small className="error">{formErrors.email}</small>
                        }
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
