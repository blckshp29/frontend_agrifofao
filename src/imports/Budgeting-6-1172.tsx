import svgPaths from "./svg-6oyg8npvta";
import imgImages2 from "../assets/7ed65ef059cedd8f0db6dcac911ab55e221438c7.png";
import imgImage4 from "../assets/83c1a8b5d149a5ad8ade7b8904c0aff3c3c15c11.png";

function ArrowLeft() {
  return (
    <div className="absolute h-[38px] left-px top-[47px] w-[48px]" data-name="Arrow left">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 38">
        <g id="Arrow left">
          <path d={svgPaths.p1b6a1580} id="Icon" stroke="var(--stroke-0, #F3F3F3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function ArrowDown() {
  return (
    <div className="absolute left-[73px] size-[16px] top-[228px]" data-name="Arrow down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Arrow down">
          <path d={svgPaths.p14089660} id="Icon" stroke="var(--stroke-0, #FF383C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
        </g>
      </svg>
    </div>
  );
}

function ArrowUp() {
  return (
    <div className="absolute left-[32px] size-[16px] top-[228px]" data-name="Arrow up">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Arrow up">
          <path d={svgPaths.p2b9ec400} id="Icon" stroke="var(--stroke-0, #253AC4)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
        </g>
      </svg>
    </div>
  );
}

function Plus() {
  return (
    <div className="absolute left-[325px] size-[48px] top-[798px]" data-name="Plus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <g id="Plus">
          <rect fill="var(--fill-0, #3DAF13)" height="48" rx="24" width="48" />
          <rect height="48" rx="24" stroke="var(--stroke-0, black)" width="48" />
          <path d="M24 10V38M10 24H38" id="Icon" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

export default function Budgeting() {
  return (
    <div className="bg-[#7ad05a] border-9 border-black border-solid relative size-full" data-name="budgeting">
      <div className="absolute h-[1075px] left-[-9px] opacity-70 top-[-9px] w-[415px]" data-name="images 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImages2} />
      </div>
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] left-[55px] not-italic text-[29px] text-white top-[47px]">Financials</p>
      <ArrowLeft />
      <div className="absolute bg-[#7ad05a] h-[186px] left-[15px] opacity-70 rounded-[26px] top-[106px] w-[376px]" />
      <p className="-translate-x-1/2 absolute font-['Segoe_UI:Bold',sans-serif] leading-[normal] left-[93.5px] not-italic text-[48px] text-center text-white top-[152px]">₱0.00</p>
      <p className="-translate-x-1/2 absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-[103.5px] not-italic text-[16px] text-center text-white top-[136px]">Net Profit (Season)</p>
      <p className="-translate-x-1/2 absolute font-['Segoe_UI:Regular',sans-serif] leading-[normal] left-[73.5px] not-italic text-[15px] text-center text-white top-[226px]">{` ₱0      ₱0`}</p>
      <div className="absolute bg-white h-[210px] left-[10px] rounded-[15px] top-[309px] w-[376px]" />
      <ArrowDown />
      <ArrowUp />
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] left-[21px] not-italic text-[20px] text-white top-[529px]">Transactions</p>
      <div className="-translate-x-1/2 absolute bg-[#d9d9d9] h-[63px] left-[calc(50%+1px)] rounded-[15px] top-[564px] w-[376px]" />
      <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-[calc(50%-109px)] not-italic text-[16px] text-black top-[584px]">No records yet. Tap + to add.</p>
      <Plus />
      <div className="-translate-x-1/2 absolute h-[183px] left-[calc(50%-2.5px)] top-[323px] w-[345px]" data-name="image 4">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
      </div>
      <div className="-translate-y-1/2 absolute aspect-[5.250002384185791/20.250003814697266] left-[calc(90.53%+7.3px)] right-[calc(7.28%-7.69px)] top-[calc(50%-469px)]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 35">
          <path d={svgPaths.pdb70700} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute h-[1039px] left-[3px] top-[4px] w-[388px]" data-name="Subtract">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 388 1039">
          <path d={svgPaths.p8ba1c00} fill="var(--fill-0, #1D1B20)" id="Subtract" />
        </svg>
      </div>
    </div>
  );
}
