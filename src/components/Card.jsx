const Card = ({ img, title, rarity, link}) => {
  const rarityClass = {
    Common: "rarity-common",
    Uncommon: "rarity-uncommon",
    Rare: "rarity-rare",
    Legendary: "rarity-legendary",
  }[rarity] || "rarity-common"

  return (
    <div className="card">
      <img src={img}/>
      <h3>{title}</h3>
      <span className={`rarity ${rarityClass}`}>{rarity}</span>
      <a href={link}>
        <button>
          Read More
        </button>
      </a>
    </div>
  )
}

export default Card;