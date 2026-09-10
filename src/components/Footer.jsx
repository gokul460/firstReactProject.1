import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faTwitter } from "@fortawesome/free-brands-svg-icons";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";


export default function Footer() { 
    return (
      <footer className="bg-[black] flex flex-row justify-center space-x-5 py-5 ">
        <FontAwesomeIcon icon={faTwitter} className="text-[#c6c1c1]" />
        <FontAwesomeIcon icon={faFacebook} className="text-[#c6c1c1]" />
        <FontAwesomeIcon icon={faInstagram} className="text-[#c6c1c1] " />
        <FontAwesomeIcon icon={faGithub} className="text-[#c6c1c1]" />
      </footer>
    );
}