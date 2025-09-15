import './Colecoes.css'

import verao from "../../assets/verao.jpg";
import bolsas from "../../assets/bolsas.jpg";
import scarpins from "../../assets/scarpins.jpg";



export default function Colecoes() {
    return (
        <section className='colecoes'>
            <div className='titulos'>
                <h2>Coleções 2026</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea, vero dolores! Asperiores quo soluta minima perferendis quam. Neque, voluptatibus praesentium. Distinctio dignissimos quod tenetur magnam ex eveniet beatae rem error.</p>
                <button className='btn'>Comprar agora</button>
            </div>

            <div className='grid-colecoes'>
                <div className='item'>
                    <img src={verao} alt='colecao verao'/>
                </div>

                <div className='item grande'>
                    <img src={bolsas} alt='colecao bolsas'/>
                </div>

                <div className='item'>
                    <img src={scarpins} alt='colecao scarpins'/>
                </div>

            </div>
        </section>
    )
}