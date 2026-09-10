import Footer from '../../components/Footer/Footer.jsx';
import AnimatedContent from '../../components/AnimatedContent/AnimatedContent.jsx';
import './Interests.css';
import E from '/pfps/E.png'
import J from '/pfps/J.png'
import N from '/pfps/N.png'
import PS from '/pfps/PhoneScreen.png'
import L from '/pfps/lullamoon.png'
import DD from '/pfps/DD.png'
import V from '/pfps/V.png'

const svg = (children) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
         strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
    </svg>
);

const ICONS = {
    os: svg(<>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
        <polyline points="7 8 10 11 7 14" />
        <line x1="12.5" y1="14" x2="16" y2="14" />
    </>),
    network: svg(<>
        <circle cx="18" cy="5" r="2.6" />
        <circle cx="6" cy="12" r="2.6" />
        <circle cx="18" cy="19" r="2.6" />
        <line x1="8.4" y1="13.4" x2="15.6" y2="17.6" />
        <line x1="15.6" y1="6.4" x2="8.4" y2="10.6" />
    </>),
    homelab: svg(<>
        <rect x="3" y="4" width="18" height="6" rx="2" />
        <rect x="3" y="14" width="18" height="6" rx="2" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
        <line x1="7" y1="17" x2="7.01" y2="17" />
    </>),
    ai: svg(<>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1.5" x2="9" y2="4" />
        <line x1="15" y1="1.5" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="22.5" />
        <line x1="15" y1="20" x2="15" y2="22.5" />
        <line x1="20" y1="9" x2="22.5" y2="9" />
        <line x1="20" y1="15" x2="22.5" y2="15" />
        <line x1="1.5" y1="9" x2="4" y2="9" />
        <line x1="1.5" y1="15" x2="4" y2="15" />
    </>),
    security: svg(<>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 11.5 11 13.5 15 9.5" />
    </>),
};

const interests = [
    {
        title: 'Operating Systems',
        tag: 'Systems',
        icon: ICONS.os,
        accent: '#a855f7',
        gradient: 'linear-gradient(135deg, #7c3aed, #a855f7)',
        description:
            "I have an interest in mostly unix-like OS'es but I also like how everything behaves and modify it in my own way",
    },
    {
        title: 'Networking',
        tag: 'Infrastructure',
        icon: ICONS.network,
        accent: '#a855f7',
        gradient: 'linear-gradient(135deg, #7c3aed, #a855f7)',
        description:
            'One of my all time favorite subjects, I have always wondered how the internet works, and how everything works so seamlessly. I also LOVE cables and cabling and connecting things together',
    },
    {
        title: 'Homelabs',
        tag: 'Self-Hosting',
        icon: ICONS.homelab,
        accent: '#a855f7',
        gradient: 'linear-gradient(135deg, #7c3aed, #a855f7)',
        description:
            'What I do in my spare time. I use my old Lenovo laptop to host this very website. I just like servers, configuring them, troubleshooting them, etc...',
    },
    {
        title: 'AI',
        tag: 'Machine Learning',
        icon: ICONS.ai,
        accent: '#a855f7',
        gradient: 'linear-gradient(135deg, #7c3aed, #a855f7)',
        description:
            "While I find it interesting, it's not at the same level as networks and OS'es. Still like how they work though, math heavy",
    },
    {
        title: 'Cybersecurity',
        tag: 'Security',
        icon: ICONS.security,
        accent: '#a855f7',
        gradient: 'linear-gradient(135deg, #7c3aed, #a855f7)',
        description:
            'You would think that viruses and "hacking into the mainframe" requires a lot technical knowhow, but the sad reality is that most "hacking" happens because some employee listened to the "nigerian prince" emails',
    },
];

const MAX_STARS = 5;

const star = (filled, key) => (
    <svg key={key} viewBox="0 0 24 24" aria-hidden="true" className={filled ? 'star filled' : 'star'}>
        <path d="M12 2l2.95 5.98 6.6.96-4.77 4.65 1.12 6.57L12 17.02 6.1 20.16l1.12-6.57L2.45 8.94l6.6-.96L12 2z" />
    </svg>
);

const testimonials = [
    {
        quote:"I've always been impressed by hala's creativity and how dedicated he is to his work. Every project in his portfolio shows the time and effort he puts into his work. It's very clear that he truly cares about what he creates and is always looking for different ways to improve and learn. If you're looking to get a feeling of his skills and passion, this portfolio is a amazing place to start. I'm so excited to see what upcoming project he plans to work on next in the future.",
        name:"vtiu",
        photo:V,
        rating: 5,
    },
    {
        quote:"I met hala through a mutual friend and quickly realized his blunt humor is part of his charm. He says what others won’t, always with a grin, and somehow makes everyone feel welcome into his jokes",
        name:"David David",
        photo: DD,
        rating: 5,
    },
    {
        quote:
            "Hala, a great friend I’ve known for many years, at times he can guide you in the right direction when needed. He’s done much good for the world, but he’s also done some bad that he probably wouldn’t admit to. I highly recommend him to almost anyone. Although he is may take the long route he will make sure his work is concise.",
        name: "Phone Screen",
        photo: PS,
        rating: 5,
    },
    {
        quote:
            "In the six years that I have come to know Hala, he has proven himself a quick-witted and reliable friend. He is resilient and willing to work both through a loss and towards a win, navigating goals with ease. Hala is dependable in the way that he is always there when you need him, making him solid candidate for any project.",
        name: "Lullamoon",
        photo: L,
        rating: 5,
    },
    {
        quote:
            "A very smart and insightful man",
        name: "Joesmother",
        photo: J,
        rating: 5,
    },
    {
        quote:
            "Big and janky, but gets the job done",
        name: "Natedog0330",
        photo: N,
        rating: 4,
    },
    {
        quote:
            "Idk what to say lmao",
        name: "Espresso",
        photo: E,
        rating: 4,
    },
    {
        quote:
            "👍",
        name: "Dad",
        photo: '',
        rating: 5,
    },
];

const TESTIMONIAL_COLUMNS = 3;

// Distribute testimonials round-robin across columns (card 1 -> col 1,
// card 2 -> col 2, card 3 -> col 3, card 4 -> col 1, ...) so columns stay
// evenly filled and a long quote only affects the height of its own column.
const distributeColumns = (array, columnCount) => {
    const columns = Array.from({ length: columnCount }, () => []);
    array.forEach((item, index) => {
        columns[index % columnCount].push(item);
    });
    return columns;
};

const initials = (name) =>
    name
        .split(' ')
        .map((word) => word[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

const testimonialColumns = distributeColumns(testimonials, TESTIMONIAL_COLUMNS);

function Interests() {
    return (
        <>
            <section className='interests-section'>
                <h1 className="page-title">My Interests</h1>

                <AnimatedContent distance={60} duration={1} ease="power3.out" threshold={0.15}>
                    <div className='interests-container'>
                        {interests.map((item) => (
                            <article
                                key={item.title}
                                className='interest-card'
                                style={{ '--accent': item.accent }}
                            >
                                <div className='interest-icon' style={{ background: item.gradient }}>
                                    {item.icon}
                                </div>
                                <span className='interest-tag'>{item.tag}</span>
                                <h3 className='interest-title'>{item.title}</h3>
                                <p className='interest-desc'>{item.description}</p>
                            </article>
                        ))}
                    </div>
                </AnimatedContent>

                <div className='testimonials-block'>
                    <span className='section-eyebrow'>Kind words from family and friends</span>
                    <h2 className='page-title testimonials-title'>What The People Say</h2>

                    <AnimatedContent distance={60} duration={1} ease="power3.out" threshold={0.15}>
                        <div className='testimonials-wall'>
                            {testimonialColumns.map((column, colIndex) => (
                                <div key={colIndex} className='testimonials-column'>
                                    {column.map((t) => (
                                        <figure key={t.name} className='testimonial-card'>
                                            <div className='testimonial-head'>
                                                {t.photo ? (
                                                    <img
                                                        className='avatar'
                                                        src={t.photo}
                                                        alt={t.name}
                                                        loading="lazy"
                                                        width="44"
                                                        height="44"
                                                    />
                                                ) : (
                                                    <span className='avatar avatar-fallback' aria-hidden="true">
                                                        {initials(t.name)}
                                                    </span>
                                                )}
                                                <figcaption className='testimonial-id'>
                                                    <span className='author-name'>{t.name}</span>
                                                    <div
                                                        className='stars'
                                                        role="img"
                                                        aria-label={`Rated ${t.rating} out of ${MAX_STARS}`}
                                                    >
                                                        {Array.from({ length: MAX_STARS }, (_, i) =>
                                                            star(i < t.rating, i)
                                                        )}
                                                    </div>
                                                </figcaption>
                                            </div>
                                            <blockquote className='testimonial-text'>{t.quote}</blockquote>
                                        </figure>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </AnimatedContent>
                </div>
            </section>
            <div style={{ textAlign: 'center' }}>
                <Footer />
            </div>
        </>
    );
}

export default Interests;
