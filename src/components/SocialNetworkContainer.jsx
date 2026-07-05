import { FaLinkedinIn, FaGithub, FaInstagram } from "react-icons/fa";

import "../styles/components/socialnetworkcontainer.sass";

const socialNetworks = [
  { 
    name: "linkedin", 
    icon: <FaLinkedinIn />, 
    link: "https://www.linkedin.com/in/alexandre-j-07713a3a1" 
  },
  { 
    name: "github", 
    icon: <FaGithub />, 
    link: "https://github.com/Alexandrewebdesign2005?tab=repositories" 
  },
  
];

const SocialNetworkContainer = () => {
  return (
    <section id="social-networks">
      {socialNetworks.map((network) => (
        <a 
          href={network.link} 
          className="social-btn" 
          id={network.name} 
          key={network.name}
          target="_blank"
          rel="noopener noreferrer"
        >
          {network.icon}
        </a>
      ))}
    </section>
  );
};

export default SocialNetworkContainer;