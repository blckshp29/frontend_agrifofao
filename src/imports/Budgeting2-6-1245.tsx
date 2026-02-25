import svgPaths from "./svg-7zifqnic3m";
import imgImages2 from "../assets/7ed65ef059cedd8f0db6dcac911ab55e221438c7.png";
import imgImage5 from "../assets/260622b10fcecb0fe06c26cc4a22f7b786d66ef2.png";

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

function ArrowDown() {
  return (
    <div className="absolute left-[119px] size-[16px] top-[228px]" data-name="Arrow down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Arrow down">
          <path d={svgPaths.p14089660} id="Icon" stroke="var(--stroke-0, #FF383C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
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
    <div className="bg-[#7ad05a] border-9 border-black border-solid relative size-full" data-name="budgeting2">
      <div className="absolute h-[1075px] left-[-9px] opacity-70 top-[-9px] w-[415px]" data-name="images 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImages2} />
      </div>
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] left-[55px] not-italic text-[29px] text-white top-[47px]">Financials</p>
      <ArrowLeft />
      <div className="absolute bg-[#7ad05a] h-[186px] left-[10px] opacity-70 rounded-[26px] top-[107px] w-[376px]" />
      <ArrowUp />
      <p className="-translate-x-1/2 absolute font-['Segoe_UI:Bold',sans-serif] leading-[normal] left-[150.5px] not-italic text-[48px] text-center text-white top-[152px]">₱75700.00</p>
      <p className="-translate-x-1/2 absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-[103.5px] not-italic text-[16px] text-center text-white top-[136px]">Net Profit (Season)</p>
      <div className="-translate-x-1/2 absolute font-['Segoe_UI:Regular',sans-serif] leading-[normal] left-[119px] not-italic text-[15px] text-center text-white top-[225px] w-[188px] whitespace-pre-wrap">
        <p className="mb-0">{` ₱80000.00    ₱4300.00`}</p>
        <p>&nbsp;</p>
      </div>
      <div className="absolute bg-white h-[210px] left-[10px] rounded-[15px] top-[309px] w-[376px]" />
      <ArrowDown />
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] left-[21px] not-italic text-[20px] text-white top-[529px]">Transactions</p>
      <div className="-translate-x-1/2 absolute bg-white h-[247px] left-[calc(50%+1px)] rounded-[15px] top-[564px] w-[376px]" />
      <Plus />
      <div className="absolute h-[177px] left-[42px] top-[327px] w-[314px]" data-name="image 5">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage5} />
      </div>
      <div className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] left-[33px] not-italic text-[0px] text-[rgba(30,30,30,0.8)] top-[585px] whitespace-nowrap">
        <p className="mb-0 text-[15px]">seeds</p>
        <p className="font-['Inter:Light',sans-serif] font-light text-[13px]">Expense • Today</p>
      </div>
      <div className="-translate-x-1/2 absolute flex h-0 items-center justify-center left-1/2 top-[624px] w-[330px]">
        <div className="flex-none rotate-180">
          <div className="h-0 relative w-[330px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 330 1">
                <line id="Line 1" stroke="var(--stroke-0, black)" x2="330" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="-translate-x-1/2 absolute font-['Segoe_UI:Bold',sans-serif] leading-[normal] left-[316.5px] not-italic text-[#e31616] text-[18px] text-center top-[591px]">- ₱1800.00</p>
      <div className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] left-[33px] not-italic text-[15px] text-[rgba(30,30,30,0.8)] top-[632px] whitespace-nowrap">
        <p className="mb-0">fertilizer</p>
        <p className="font-['Inter:Light',sans-serif] font-light">Expense • Today</p>
      </div>
      <div className="-translate-x-1/2 absolute flex h-0 items-center justify-center left-1/2 top-[671px] w-[330px]">
        <div className="flex-none rotate-180">
          <div className="h-0 relative w-[330px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 330 1">
                <line id="Line 1" stroke="var(--stroke-0, black)" x2="330" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="-translate-x-1/2 absolute font-['Segoe_UI:Bold',sans-serif] leading-[normal] left-[321.5px] not-italic text-[#e31616] text-[18px] text-center top-[638px]">- ₱500.00</p>
      <div className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] left-[33px] not-italic text-[15px] text-[rgba(30,30,30,0.8)] top-[682px] whitespace-nowrap">
        <p className="mb-0">labor</p>
        <p className="font-['Inter:Light',sans-serif] font-light mb-0">Expense • Today</p>
        <p>&nbsp;</p>
      </div>
      <div className="-translate-x-1/2 absolute flex h-0 items-center justify-center left-1/2 top-[721px] w-[330px]">
        <div className="flex-none rotate-180">
          <div className="h-0 relative w-[330px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 330 1">
                <line id="Line 1" stroke="var(--stroke-0, black)" x2="330" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="-translate-x-1/2 absolute font-['Segoe_UI:Bold',sans-serif] leading-[normal] left-[317.5px] not-italic text-[#e31616] text-[18px] text-center top-[688px]">- ₱2000.00</p>
      <div className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] left-[33px] not-italic text-[15px] text-[rgba(30,30,30,0.8)] top-[730px] whitespace-nowrap">
        <p className="mb-0">sacks</p>
        <p className="font-['Inter:Light',sans-serif] font-light">Income • Today</p>
      </div>
      <div className="-translate-x-1/2 absolute flex h-0 items-center justify-center left-1/2 top-[769px] w-[330px]">
        <div className="flex-none rotate-180">
          <div className="h-0 relative w-[330px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 330 1">
                <line id="Line 1" stroke="var(--stroke-0, black)" x2="330" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="-translate-x-1/2 absolute font-['Segoe_UI:Bold',sans-serif] leading-[normal] left-[308.5px] not-italic text-[#3daf13] text-[18px] text-center top-[736px]">+ ₱80000.00</p>
      <div className="-translate-y-1/2 absolute aspect-[5.250002384185791/20.250003814697266] left-[calc(90.53%+7.3px)] right-[calc(7.28%-7.69px)] top-[calc(50%-469px)]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 35">
          <path d={svgPaths.pdb70700} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="absolute h-[1044px] left-[3px] top-[4px] w-[388px]" data-name="Subtract">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 388 1044">
          <path d={svgPaths.p1768ef30} fill="var(--fill-0, #1D1B20)" id="Subtract" />
        </svg>
      </div>
    </div>
  );
}
