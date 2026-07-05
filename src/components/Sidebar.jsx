import SocialNetworkContainer from "./SocialNetworkContainer";
import InformationContainer from "./InformationContainer";

import Avatar from "../img/eu.png";

import "../styles/components/sidebar.sass";

const Sidebar = () => {
  return (
    <aside id="sidebar">
      <img src={Avatar} alt="Alexandre Joanci" />
      <p className="title">Desenvolvedor Full Stack | Full Stack Developer </p>
      <SocialNetworkContainer />
      <InformationContainer />
      <a href="https://www.linkedin.com/in/alexandre-j-07713a3a1" className="btn">
        Download currículo | Download resume
      </a>
    </aside>
  );
};

export default Sidebar;
