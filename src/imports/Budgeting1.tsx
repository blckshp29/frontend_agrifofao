import svgPaths from "./svg-d00tie4p2e";
import imgImage4 from "../assets/83c1a8b5d149a5ad8ade7b8904c0aff3c3c15c11.png";

function ArrowLeft() {
  return (
    <div className="absolute h-[38px] left-px top-[47px] w-[48px]" data-name="Arrow left">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 38">
        <g id="Arrow left">
          <rect fill="#659E55" height="38" width="48" />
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

function Icon() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.0019 20.0019">
        <g id="Icon">
          <path clipRule="evenodd" d={svgPaths.p19965300} fill="var(--fill-0, #E8DEF8)" fillRule="evenodd" id="Track" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[10px] relative shrink-0" data-name="State-layer">
      <Icon />
      <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#49454f] text-[14px] tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[20px]">Expense</p>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="relative rounded-[5px] shrink-0" data-name="Content">
      <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cac4d0] border-solid inset-0 pointer-events-none rounded-[5px]" />
    </div>
  );
}

function ToggleButtonOutline() {
  return (
    <div className="absolute content-stretch flex h-[48px] items-center justify-center left-[224px] rounded-[5px] top-[253px]" data-name="Toggle button - outline">
      <Content />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.0019 20.0019">
        <g id="Icon">
          <path clipRule="evenodd" d={svgPaths.p19965300} fill="var(--fill-0, #E8DEF8)" fillRule="evenodd" id="Track" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[10px] relative shrink-0" data-name="State-layer">
      <Icon1 />
      <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#49454f] text-[14px] tracking-[0.1px] whitespace-nowrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[20px]">Income</p>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="relative rounded-[5px] shrink-0" data-name="Content">
      <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[inherit]">
        <StateLayer1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cac4d0] border-solid inset-0 pointer-events-none rounded-[5px]" />
    </div>
  );
}

function ToggleButtonOutline1() {
  return (
    <div className="absolute content-stretch flex h-[48px] items-center justify-center left-[54px] rounded-[5px] top-[253px]" data-name="Toggle button - outline">
      <Content1 />
    </div>
  );
}

function Separator() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="_Separator">
      <div aria-hidden="true" className="absolute border-[#e6e6e6] border-solid border-t inset-[-1px_0_0_0] pointer-events-none" />
    </div>
  );
}

function Contents() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start justify-center min-h-px min-w-px relative" data-name="Contents">
      <Separator />
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Medium',sans-serif] font-[510] justify-center leading-[0] min-h-px min-w-px relative text-[17px] text-[rgba(60,60,67,0.3)] tracking-[-0.43px] w-full" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[20px] whitespace-pre-wrap">e.g . Fertilizer, Seed</p>
      </div>
    </div>
  );
}

function TextField() {
  return (
    <div className="absolute content-stretch flex h-[46px] items-center left-[57px] px-[16px] rounded-[15px] top-[350px] w-[281px]" data-name="Text Field">
      <Contents />
    </div>
  );
}

function Separator1() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="_Separator">
      <div aria-hidden="true" className="absolute border-[#e6e6e6] border-solid border-t inset-[-1px_0_0_0] pointer-events-none" />
    </div>
  );
}

function Contents1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start justify-center min-h-px min-w-px relative" data-name="Contents">
      <Separator1 />
      <div className="flex flex-[1_0_0] flex-col font-['SF_Pro:Medium',sans-serif] font-[510] justify-center leading-[0] min-h-px min-w-px relative text-[17px] text-[rgba(60,60,67,0.3)] tracking-[-0.43px] w-full" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[20px] whitespace-pre-wrap">0.00</p>
      </div>
    </div>
  );
}

function TextField1() {
  return (
    <div className="absolute content-stretch flex h-[48px] items-center left-[57px] px-[16px] rounded-[15px] top-[472px] w-[281px]" data-name="Text Field">
      <Contents1 />
    </div>
  );
}

export default function Budgeting() {
  return (
    <div className="border-9 border-black border-solid relative size-full" data-name="budgeting1" style={{ backgroundImage: "url(\'data:image/svg+xml;utf8,<svg viewBox=\\'0 0 412 1069\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(1.2614e-15 53.45 -20.6 3.2729e-15 206 534.5)\\'><stop stop-color=\\'rgba(65,108,27,1)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(97,160,40,1)\\' offset=\\'0.23558\\'/><stop stop-color=\\'rgba(110,183,46,1)\\' offset=\\'0.93269\\'/><stop stop-color=\\'rgba(126,210,53,1)\\' offset=\\'1\\'/></radialGradient></defs></svg>\')" }}>
      <div className="absolute bg-gradient-to-b from-[#5d8954] from-[21.154%] h-[1075px] left-[-9px] opacity-70 to-[#31b417] top-[-9px] w-[415px]" data-name="images 2" />
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] left-[55px] not-italic text-[29px] text-white top-[47px]">Financials</p>
      <ArrowLeft />
      <div className="absolute bg-gradient-to-b from-[#5d8954] from-[21.154%] h-[186px] left-[10px] opacity-70 rounded-[26px] to-[#31b417] top-[107px] w-[376px]" />
      <p className="-translate-x-1/2 absolute bg-clip-text bg-gradient-to-b font-['Segoe_UI:Bold',sans-serif] from-[#5d8954] from-[21.154%] leading-[normal] left-[93.5px] not-italic text-[48px] text-center to-[#31b417] top-[152px]" style={{ WebkitTextFillColor: "transparent" }}>
        ₱0.00
      </p>
      <p className="-translate-x-1/2 absolute bg-clip-text bg-gradient-to-b font-['Inter:Light',sans-serif] font-light from-[#5d8954] from-[21.154%] leading-[normal] left-[103.5px] not-italic text-[16px] text-center to-[#31b417] top-[136px]" style={{ WebkitTextFillColor: "transparent" }}>
        Net Profit (Season)
      </p>
      <p className="-translate-x-1/2 absolute bg-clip-text bg-gradient-to-b font-['Segoe_UI:Regular',sans-serif] from-[#5d8954] from-[21.154%] leading-[normal] left-[73.5px] not-italic text-[15px] text-center to-[#31b417] top-[226px]" style={{ WebkitTextFillColor: "transparent" }}>{` ₱0      ₱0`}</p>
      <div className="absolute bg-gradient-to-b from-[#5d8954] from-[21.154%] h-[210px] left-[10px] rounded-[15px] to-[#31b417] top-[309px] w-[376px]" />
      <ArrowDown />
      <ArrowUp />
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] left-[21px] not-italic text-[20px] text-white top-[529px]">Transactions</p>
      <div className="-translate-x-1/2 absolute bg-[#d9d9d9] h-[63px] left-[calc(50%+1px)] rounded-[15px] top-[564px] w-[376px]" />
      <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-[calc(50%-109px)] not-italic text-[16px] text-black top-[584px]">No records yet. Tap + to add.</p>
      <div className="-translate-x-1/2 absolute h-[183px] left-[calc(50%-2.5px)] top-[323px] w-[345px]" data-name="image 4">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
      </div>
      <div className="absolute bg-white h-[547px] left-[10px] rounded-[35px] top-[151px] w-[376px]" />
      <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-[calc(50%-43px)] not-italic text-[16px] text-black top-[644px]">Cancel</p>
      <div className="-translate-x-1/2 absolute bg-[#238f0e] h-[63px] left-[calc(50%+0.5px)] rounded-[15px] top-[564px] w-[329px]" />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[normal] left-[29px] not-italic text-[#1d1a1a] text-[29px] top-[165px]">Add Record</p>
      <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-[40px] not-italic text-[16px] text-black top-[229px]">Type</p>
      <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-[40px] not-italic text-[16px] text-black top-[322px]">Description</p>
      <ToggleButtonOutline />
      <div className="absolute bg-[#d9d9d9] h-[49px] left-[57px] rounded-[15px] top-[351px] w-[281px]" />
      <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-[40px] not-italic text-[16px] text-black top-[443px]">Amount (₱)</p>
      <div className="absolute bg-[#d9d9d9] h-[49px] left-[57px] rounded-[15px] top-[472px] w-[281px]" />
      <div className="-translate-y-1/2 absolute flex flex-col font-['SF_Pro:Heavy',sans-serif] font-[860] justify-center leading-[0] left-[calc(50%-92px)] text-[24px] text-white top-[595px] tracking-[-0.43px] whitespace-nowrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[20px]">Add Transaction</p>
      </div>
      <ToggleButtonOutline1 />
      <TextField />
      <TextField1 />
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
