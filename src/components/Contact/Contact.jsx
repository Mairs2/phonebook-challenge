import "./Contact.css";

const Contact = (props) => {
    const { name, phone, email, photo, nameNode, phoneNode } = props;
    return (
        <div className="contact-card">
            {/* <img className="contact-card__image" src={photo} alt={name} /> */}
            {photo && (
                <img
                    className="contact-card__image"
                    src={photo}
                    alt={typeof name === "string" ? name : "contact photo"}
                />
            )}
            <h3 className="contact-card__name">{nameNode ? nameNode : name}</h3>
            <p className="contact-card__phone">{phoneNode ? phoneNode : phone}</p>
            <p className="contact-card__email">{email}</p>
        </div>
    );
};

export default Contact;
