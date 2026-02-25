import svgPaths from "./svg-tg961uz01i";
import imgImages2 from "../assets/7ed65ef059cedd8f0db6dcac911ab55e221438c7.png";
import imgImage6 from "../assets/07ef565980bcd7104f18952fb0c2ede698ce4076.png";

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

function Frame() {
  return <div className="absolute left-[19px] size-[100px] top-[918px]" />;
}

function CheckCircle() {
  return (
    <div className="absolute left-[41px] size-[20px] top-[273px]" data-name="Check circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Check circle">
          <g clipPath="url(#clip0_3_1771)">
            <rect fill="var(--fill-0, #3DAF13)" height="20" rx="10" width="20" />
            <path d={svgPaths.pf786a00} id="Icon" stroke="var(--stroke-0, #EBFFEE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_3_1771">
            <rect fill="white" height="20" rx="10" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

export default function Insight() {
  return (
    <div className="bg-[#7ad05a] border-9 border-black border-solid relative size-full" data-name="insight">
      <div className="absolute h-[1075px] left-[-9px] opacity-70 top-[-9px] w-[415px]" data-name="images 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImages2} />
      </div>
      <div className="absolute bg-[#123605] h-[77px] left-[14px] rounded-[20px] top-[841px] w-[363px]" />
      <div className="absolute bg-[#d9d9d9] h-[77px] left-[21px] rounded-[20px] top-[841px] w-[356px]" />
      <div className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[0] left-[29px] not-italic text-[0px] text-black top-[852px] w-[342px] whitespace-pre-wrap">
        <p className="mb-0">
          <span className="leading-[normal] text-[16px]">AI Insight:</span>
          <span className="font-['Inter:Light',sans-serif] font-light leading-[normal] not-italic text-[15px]">{` You are spending less on pesticides `}</span>
        </p>
        <p className="font-['Inter:Light',sans-serif] font-light leading-[normal] mb-0 text-[15px]">compared to the previous harvest. This suggests</p>
        <p className="font-['Inter:Light',sans-serif] font-light leading-[normal] text-[15px]">your pest management timing is improving!</p>
      </div>
      <ArrowLeft />
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] left-[69px] not-italic text-[32px] text-white top-[47px]">Insights</p>
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] left-[11px] not-italic text-[20px] text-white top-[104px]">Cycle Efficiency</p>
      <div className="absolute bg-[#1729a3] h-[186px] left-[10px] opacity-70 rounded-[26px] top-[146px] w-[376px]" />
      <div className="absolute bg-[#f6f8ff] h-[186px] left-[11px] opacity-70 rounded-[26px] top-[387px] w-[376px]" />
      <div className="absolute bg-[#f6f8ff] h-[186px] left-[11px] opacity-70 rounded-[26px] top-[611px] w-[376px]" />
      <Frame />
      <div className="-translate-x-1/2 absolute h-[150px] left-1/2 pointer-events-none top-[629px] w-[238px]" data-name="image 6">
        <img alt="" className="absolute inset-0 max-w-none object-cover size-full" src={imgImage6} />
        <div aria-hidden="true" className="absolute border border-black border-solid inset-0" />
      </div>
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[246px] not-italic opacity-80 text-[#3daf13] text-[16px] top-[485px]">₱1,450</p>
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[32px] not-italic text-[#123605] text-[15px] top-[404px]">Net Profit Comparison</p>
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[63px] not-italic opacity-80 text-[#fdefef] text-[16px] top-[460px]">Last Season</p>
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[218px] not-italic opacity-80 text-[#fdefef] text-[16px] top-[460px]">Current (Proj.)</p>
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[66px] not-italic opacity-80 text-[#f5fdf3] text-[16px] top-[485px]">₱1,250</p>
      <p className="-translate-x-1/2 absolute font-['Segoe_UI:Bold',sans-serif] leading-[normal] left-[104.5px] not-italic text-[48px] text-center text-white top-[191px]">₱0.00</p>
      <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-[39px] not-italic text-[16px] text-white top-[166px]">Total Expenses Since Land Prep</p>
      <p className="absolute font-['Inter:Light',sans-serif] font-light leading-[normal] left-[60px] not-italic text-[#53ff15] text-[16px] top-[274px]">{` 5% Lower than last season average`}</p>
      <CheckCircle />
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] left-[11px] not-italic text-[20px] text-white top-[351px]">Last Harvest vs Current</p>
      <div className="absolute bg-[#f3f3f3] h-[12px] left-[257px] rounded-[10px] top-[508px] w-[32px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[259px] not-italic opacity-80 text-[#4cfd0c] text-[10px] top-[508px]">+16%</p>
      <div className="absolute h-[1044px] left-[3px] top-[4px] w-[388px]" data-name="Subtract">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 388 1044">
          <path d={svgPaths.p1768ef30} fill="var(--fill-0, #1D1B20)" id="Subtract" />
        </svg>
      </div>
    </div>
  );
}
