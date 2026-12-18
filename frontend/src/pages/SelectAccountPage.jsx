import {Link} from "react-router-dom";
import {Brand,RoleGrid} from "./LandingPage";
export default function SelectAccountPage(){
  return <div className="fs-home">
    <header><Brand/><Link className="fs-button" to="/login">Sign in</Link></header>
    <main id="join"><small>Create an account</small><h2>How would you like to help?</h2><RoleGrid/></main>
  </div>;
}
