import myphoto from "../assets/myphoto.png";       //not that 2 dots here is big one

export default function header() {
  return (
    <header>
      <div className="w-54 h-30 overflow-clip">
        <img src={myphoto} className="" />
      </div>
    </header>
  );
}
