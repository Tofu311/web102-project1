import Card from "./Card";
import mime from "../assets/mime.png"
import blackboard from "../assets/blackboard.png"
import baron from "../assets/baron.png"
import spareTrousers from "../assets/spare-trousers.png"
import sockAndBuskin from "../assets/sockAndBuskin.png"
import dna from "../assets/dna.png"
import cavendish from "../assets/cavendish.png"
import photograph from "../assets/photograph.png"
import luckyCat from "../assets/luckyCat.png"
import baseballCard from "../assets/baseballCard.png"
import raisedFist from "../assets/raisedFist.png"
import hangingChad from "../assets/hangingChad.png"

const CardGrid = () => {
  return(
    <div className="card-grid">
      <Card title="Mime" rarity="Uncommon" img={mime} link="https://balatrogame.fandom.com/wiki/Mime" />
      <Card title="Blackboard" rarity="Uncommon" img={blackboard} link="https://balatrogame.fandom.com/wiki/Blackboard"/>
      <Card title="Baron" rarity="Rare" img={baron} link="https://balatrogame.fandom.com/wiki/Baron"/>
      <Card title="Spare Trousers" rarity="Uncommon" img={spareTrousers} link="https://balatrogame.fandom.com/wiki/Spare_Trousers"/>
      <Card title="Sock and Buskin" rarity="Uncommon" img={sockAndBuskin} link="https://balatrogame.fandom.com/wiki/Sock_and_Buskin"/>
      <Card title="DNA" rarity="Rare" img={dna} link="https://balatrogame.fandom.com/wiki/DNA"/>
      <Card title="Cavendish" rarity="Common" img={cavendish} link="https://balatrogame.fandom.com/wiki/Cavendish" />
      <Card title="Photograph" rarity="Common" img={photograph} link="https://balatrogame.fandom.com/wiki/Photograph"/>
      <Card title="Lucky Cat" rarity="Uncommon" img={luckyCat} link="https://balatrogame.fandom.com/wiki/Lucky_Cat"/>
      <Card title="Baseball Card" rarity="Rare" img={baseballCard} link="https://balatrogame.fandom.com/wiki/Baseball_Card"/>
      <Card title="Raised Fist" rarity="Common" img={raisedFist} link="https://balatrogame.fandom.com/wiki/Raised_Fist"/>
      <Card title="Hanging Chad" rarity="Common" img={hangingChad} link="https://balatrogame.fandom.com/wiki/Hanging_Chad"/>
    </div>
  )
}

export default CardGrid;