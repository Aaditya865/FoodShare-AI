import {Link} from "react-router-dom";
import {ArrowRight, ArrowUpRight, Bike, Store, HandHeart, House, ChartSpline, MapPin, BadgeCheck} from "lucide-react";
import LanguageSelector from "../components/LanguageSelector";

const roles = [
  ["business",Store,"Food businesses","Track stock and offer surplus meals before they go to waste."],
  ["ngo",HandHeart,"NGOs & shelters","Find nearby offers and reserve food for your community."],
  ["volunteer",Bike,"Volunteer riders","Choose a pickup and bring food to a local organisation."],
  ["individual",House,"Home donors","Share extra portions from your kitchen or an event."]
];

export function Brand(){
  return <Link className="fs-brand" to="/"><img src="/favicon.svg" alt=""/>FoodShare <b>AI</b></Link>;
}

export function RoleGrid(){
  return <div className="fs-roles">{roles.map(([role,Icon,title,description])=>
    <Link key={role} to={"/register/"+role}>
      <div><span><Icon size={25}/></span><ArrowUpRight size={21}/></div>
      <h3>{title}</h3><p>{description}</p>
    </Link>
  )}</div>;
}

export default function LandingPage(){
  return <div className="fs-home">
    <header><Brand/><nav><a href="#join">Who can join</a><a href="#how">How it works</a></nav>
      <div className="fs-actions"><LanguageSelector/><Link className="fs-button" to="/login">Sign in <ArrowUpRight size={17}/></Link></div>
    </header>
    <main>
      <section className="fs-hero">
        <div>
          <small>Community food rescue</small>
          <h1>More meals.<br/><em>Less waste.</em></h1>
          <p>Share surplus food with local shelters. FoodShare AI helps you plan donations, find a match and coordinate pickup.</p>
          <div className="fs-actions"><Link className="fs-button" to="/select-account">Get started <ArrowRight size={19}/></Link><a href="#how">How it works ↓</a></div>
        </div>
        <img src="/harvest.svg" alt="A green crate filled with fresh vegetables and bread"/>
      </section>
      <section id="join"><small>Find your role</small><h2>Join the food rescue network</h2><RoleGrid/></section>
      <section id="how"><small>How it works</small><h2>From kitchen to community</h2>
        <div>{[[ChartSpline,"Plan a donation","Use the seven-day surplus forecast and spoilage estimates to decide what to offer."],[MapPin,"Find a match","Share the amount, pickup window and location so a nearby NGO can accept."],[BadgeCheck,"Confirm delivery","A volunteer collects the food and verifies each handover with a one-time code."]].map(([Icon,title,text])=>
          <article key={title}><Icon/><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
    </main>
    <footer><Brand/><span>Maintained by <a href="https://github.com/Aaditya865">Aditya Pawar</a></span></footer>
  </div>;
}
