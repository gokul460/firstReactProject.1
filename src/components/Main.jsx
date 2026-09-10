import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";

export default function Main() {
  return (
    <main className="bg-[#2d2b2b]">
      <div>
        <h1 className="text-white text-center text-md font-bold pt-2">
          Gokul krishnan k u
        </h1>
        <p className="text-[#cc7401] text-center text-[10px] pt-1 ">
          Aspiring full stack developer
        </p>
        <p className="text-white text-center pt-1 text-[8px]">
          <a href="#">For more</a>
        </p>
      </div>

      <div className="flex flex-row justify-center py-3">
        <button className="bg-[#b30b0b] text-white mr-5  rounded-lg flex flex-row items-center px-1">
          <a href="mailto:gokulkrishnan0036@gmail.com">
            <FontAwesomeIcon icon={faEnvelope} className="text-[12px]" />
            <span className=" text-[12px]">Email</span>
          </a>
        </button>
        <button className="bg-[#4293d6] text-white rounded-lg flex flex-row items-center px-1 ">
          <a href="https://www.linkedin.com/in/gokul-krishnan-021356304/">
            <FontAwesomeIcon icon={faLinkedin} className="text-[12px]" />
            <span className=" text-[12px] ">Linkedin</span>
          </a>
        </button>
      </div>

      <div class="text-white px-5   w-full h-34 wrap-break-word ">
        <h1 className="text-md">About Me</h1>
        <p className="text-[8px]">
          I’m a passionate Full Stack MERN Developer who enjoys building modern,
          responsive, and user-friendly web applications. I work with MongoDB,
          Express.js, React.js, and Node.js to create complete web solutions
          from frontend to backend. I love learning new technologies, solving
          problems, and turning ideas into functional and engaging digital
          experiences.
        </p>
      </div>

      <div className="text-white px-5 w-full h-28 wrap-break-word ">
        <h1>Interests</h1>
        <p className="text-[8px]">
          I enjoy exploring new technologies and building creative web
          applications. I’m interested in UI/UX design, problem-solving, and
          learning new development tools. I also enjoy working on personal
          projects and improving my coding skills.
        </p>
      </div>
    </main>
  );
}
