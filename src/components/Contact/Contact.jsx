import "./Contact.css";

const Contact = (props) => {
    const { name, phone, email, photo } = props;
    return (
        <div className="contact-card">
            <img className="contact-card__image" src={photo} alt={name} />
            {/* <h3>{name}</h3>
            <p>{phone}</p>
            <p>{email}</p> */}
            <h3 className="contact-card__name">{name}</h3>
            <p className="contact-card__phone">{phone}</p>
            <p className="contact-card__email">{email}</p>
        </div>
    );
};

export default Contact;
