import './Card.css';

function Card({ title, imgUrl, description }) {
    return (
        <div className='card-contain'>
            <h1 className='title'>{title}</h1>
            <img className='image' src={imgUrl} alt={title} />
            <hr className='hr' />
            <p className='description'>{description}</p>
        </div>
    );
}

export default Card;
