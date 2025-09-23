const Card = (props) => {
  return (
    <div className="card">
      <img src={props.img}/>
      <h3>{props.title}</h3>
      <h4>{props.rarity}</h4>
      <a href={props.link}>
        <button>
          Read More
        </button>
      </a>
    </div>
  )
}

export default Card;