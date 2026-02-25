import svgPaths from "./svg-a8ekbww35h";
import imgImages2 from "../assets/7ed65ef059cedd8f0db6dcac911ab55e221438c7.png";
import imgImage2 from "../assets/f5fd34be78b5d894214c8a6302b558904126a4eb.png";

function Button() {
  return (
    <div className="absolute bg-[#31b417] h-[27px] left-[311px] rounded-[8px] top-[580px] w-[60px]" data-name="Button">
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip p-[12px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-none not-italic relative shrink-0 text-[#f5f5f5] text-[16px]">Done</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#2c2c2c] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function ArrowLeft() {
  return (
    <div className="absolute h-[38px] left-px top-[40px] w-[48px]" data-name="Arrow left">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 38">
        <g id="Arrow left">
          <path d={svgPaths.p1b6a1580} id="Icon" stroke="var(--stroke-0, #F3F3F3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="absolute h-[7px] left-[-2168px] top-[-619px] w-[108px]" data-name="Mask group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 108 7">
        <g id="Mask group">
          <path d={svgPaths.p2a832500} fill="var(--fill-0, #1D1B20)" id="handle" />
        </g>
      </svg>
    </div>
  );
}

export default function Scheduling() {
  return (
    <div className="bg-[#54811b] border-9 border-black border-solid relative size-full" data-name="Scheduling">
      <div className="absolute h-[1075px] left-[-9px] opacity-70 top-[-9px] w-[415px]" data-name="images 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImages2} />
      </div>
      <div className="absolute bg-[#d9d9d9] h-[1020px] left-[-9px] opacity-90 top-[145px] w-[412px]" />
      <div className="absolute bg-[#249f0b] h-[104px] left-[85px] rounded-[15px] top-[569px] w-[288px]" />
      <div className="absolute bg-[#d9d9d9] h-[104px] left-[95px] rounded-[15px] top-[432px] w-[287px]" />
      <p className="absolute font-['Times_New_Roman:Regular',sans-serif] leading-[1.2] left-[125px] not-italic text-[14px] text-black top-[489px]">
        Seedlings planted.
        <br aria-hidden="true" />
        Density: Standard.
      </p>
      <p className="absolute font-['Times_New_Roman:Bold',sans-serif] leading-[1.4] left-[123px] not-italic text-[20px] text-black top-[460px]">Transplanting</p>
      <p className="absolute font-['Times_New_Roman:Regular',sans-serif] leading-[1.4] left-[125px] not-italic text-[13px] text-black top-[446px]">NOV 10 - COMPLETED</p>
      <div className="absolute bg-[#d9d9d9] h-[104px] left-[95px] rounded-[15px] top-[564px] w-[287px]" />
      <p className="absolute font-['Times_New_Roman:Regular',sans-serif] leading-[1.2] left-[125px] not-italic text-[14px] text-black top-[632px]">Basal Application (Urea).</p>
      <p className="absolute font-['Times_New_Roman:Bold',sans-serif] leading-[1.4] left-[125px] not-italic text-[20px] text-black top-[597px]">1st Fertilizer</p>
      <p className="absolute font-['Times_New_Roman:Regular',sans-serif] leading-[1.4] left-[125px] not-italic text-[13px] text-black top-[578px]">NOV 24 - COMPLETED</p>
      <div className="absolute bg-[#d9d9d9] h-[115px] left-[95px] rounded-[15px] top-[701px] w-[287px]" />
      <div className="absolute font-['Times_New_Roman:Regular',sans-serif] leading-[1.2] left-[125px] not-italic text-[14px] text-black top-[747px] whitespace-nowrap">
        <p className="mb-0">{`Maintain 5cm flood depth for `}</p>
        <p>nutrient absorption.</p>
      </div>
      <p className="absolute font-['Times_New_Roman:Bold',sans-serif] leading-[1.4] left-[125px] not-italic text-[20px] text-black top-[720px]">Water Irrigation</p>
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[1.4] left-[125px] not-italic text-[#d3ba2b] text-[13px] top-[705px]">TODAY • NOV 28</p>
      <div className="absolute bg-[#d9d9d9] h-[104px] left-[95px] rounded-[15px] top-[836px] w-[287px]" />
      <div className="absolute font-['Times_New_Roman:Regular',sans-serif] leading-[1.2] left-[125px] not-italic opacity-60 text-[14px] text-black top-[892px] whitespace-nowrap">
        <p className="mb-0">{`Top Dressing stage. Pending `}</p>
        <p>weather check.</p>
      </div>
      <p className="absolute font-['Times_New_Roman:Bold',sans-serif] leading-[1.4] left-[125px] not-italic opacity-60 text-[20px] text-black top-[864px]">2nd Fertilizer</p>
      <p className="absolute font-['Times_New_Roman:Regular',sans-serif] leading-[1.4] left-[125px] not-italic opacity-60 text-[13px] text-black top-[848px]">DEC 10 (EST)</p>
      <div className="absolute bg-[#d9d9d9] h-[164px] left-[95px] rounded-[15px] top-[969px] w-[287px]" />
      <p className="absolute font-['Times_New_Roman:Regular',sans-serif] leading-[1.2] left-[125px] not-italic opacity-60 text-[14px] text-black top-[1026px]">Expected yield: 100 sacks.</p>
      <p className="absolute font-['Times_New_Roman:Bold',sans-serif] leading-[1.4] left-[125px] not-italic opacity-60 text-[20px] text-black top-[996px]">Harvesting</p>
      <p className="absolute font-['Times_New_Roman:Regular',sans-serif] leading-[1.4] left-[125px] not-italic opacity-60 text-[13px] text-black top-[981px]">FEB 15 (EST)</p>
      <p className="absolute font-['Times_New_Roman:Bold',sans-serif] h-[34px] leading-[1.4] left-[84px] not-italic text-[24px] text-white top-[23px] w-[222px] whitespace-pre-wrap">Farm Cycle Tracker</p>
      <p className="absolute font-['Times_New_Roman:Bold',sans-serif] leading-[1.4] left-[84px] not-italic opacity-80 text-[16px] text-white top-[49px]">Rice Field Sector A • Wet Season</p>
      <div className="absolute bg-[#d9d9d9] h-[114px] left-[-9px] top-[145px] w-[412px]" />
      <p className="absolute font-['Times_New_Roman:Bold',sans-serif] leading-[1.4] left-[78px] not-italic opacity-80 text-[#706868] text-[16px] top-[221px]">{`Current Phase: `}</p>
      <p className="-translate-x-1/2 absolute font-['ADLaM_Display:Regular',sans-serif] leading-[1.4] left-[calc(50%+0.5px)] not-italic text-[#54811b] text-[45px] text-center top-[158px]">0%</p>
      <p className="absolute font-['Times_New_Roman:Bold',sans-serif] leading-[1.4] left-[183px] not-italic opacity-80 text-[16px] text-black top-[221px]">Water Management</p>
      <p className="absolute font-['Times_New_Roman:Bold',sans-serif] leading-[1.4] left-[calc(50%-77px)] not-italic text-[16px] text-black top-[145px]">SEASON PROGRESS</p>
      <div className="absolute bg-[#d9d9d9] h-[104px] left-[94px] rounded-[15px] top-[300px] w-[288px]" />
      <Button />
      <div className="absolute font-['Times_New_Roman:Regular',sans-serif] leading-[1.2] left-[125px] not-italic text-[14px] text-black top-[356px] whitespace-nowrap">
        <p className="mb-0">{`Plowing and Harrowing finished. `}</p>
        <p>Soil condition: Ready.</p>
      </div>
      <p className="absolute font-['Times_New_Roman:Bold',sans-serif] leading-[1.4] left-[125px] not-italic text-[20px] text-black top-[328px]">Land Preparation</p>
      <p className="absolute font-['Times_New_Roman:Regular',sans-serif] leading-[1.4] left-[125px] not-italic text-[13px] text-black top-[316px]">NOV 01 - COMPLETED</p>
      <div className="absolute left-[7px] size-[70px] top-[317px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70 70">
          <circle cx="35" cy="35" fill="var(--fill-0, #54811B)" id="Ellipse 11" r="35" />
        </svg>
      </div>
      <div className="absolute left-[7px] size-[70px] top-[449px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70 70">
          <circle cx="35" cy="35" fill="var(--fill-0, #54811B)" id="Ellipse 11" r="35" />
        </svg>
      </div>
      <div className="absolute left-[7px] size-[70px] top-[581px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70 70">
          <circle cx="35" cy="35" fill="var(--fill-0, #54811B)" id="Ellipse 11" r="35" />
        </svg>
      </div>
      <div className="absolute left-[7px] size-[70px] top-[718px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70 70">
          <circle cx="35" cy="35" fill="var(--fill-0, #54811B)" id="Ellipse 11" r="35" />
        </svg>
      </div>
      <div className="absolute left-[7px] size-[70px] top-[853px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70 70">
          <circle cx="35" cy="35" fill="var(--fill-0, #54811B)" id="Ellipse 11" r="35" />
        </svg>
      </div>
      <div className="absolute left-[7px] size-[70px] top-[986px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70 70">
          <circle cx="35" cy="35" fill="var(--fill-0, #54811B)" id="Ellipse 11" r="35" />
        </svg>
      </div>
      <div className="absolute bg-[rgba(117,128,244,0.81)] h-[23px] left-[128px] rounded-[15px] top-[788px] w-[135px]" />
      <div className="-translate-x-1/2 absolute bg-[#cdc8c8] h-[51px] left-[calc(50%+26.5px)] rounded-[10px] top-[1063px] w-[227px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[1.4] left-[163px] not-italic text-[#54811b] text-[20px] top-[1075px]">🏁 Final Goal</p>
      <div className="-translate-y-1/2 absolute aspect-[5.250002384185791/20.250003814697266] left-[calc(90.53%+7.3px)] right-[calc(7.28%-7.69px)] top-[calc(50%-521.5px)]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 35">
          <path d={svgPaths.pdb70700} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[22.5/18.750242233276367] left-[calc(9.47%-7.3px)] right-[calc(73.06%+4.15px)] top-[calc(50%+714px)]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 72 60">
          <path d={svgPaths.pa45d880} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[16.5/17.25058937072754] left-[calc(10.92%-7.03px)] right-[calc(75.24%+4.54px)] top-[calc(50%+712px)]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 57 60">
          <path d={svgPaths.pffa3180} fill="var(--fill-0, black)" id="Vector" opacity="0.2" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[60px] left-[calc(50%+3.5px)] top-[calc(50%+714px)] w-[55px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 55 60">
          <path d={svgPaths.p26f41c00} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
      <div className="absolute left-[299px] size-[60px] top-[1262px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
      </div>
      <div className="-translate-y-1/2 absolute aspect-[21.751224517822266/17.255020141601562] left-[calc(8.01%-7.56px)] right-[calc(82.77%+5.9px)] top-[calc(50%-225px)]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 38 30">
          <path d={svgPaths.p28d9f200} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[22.500091552734375/17.999324798583984] left-[calc(8.01%-7.56px)] right-[calc(82.77%+5.9px)] top-[calc(50%-93px)]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 38 30">
          <path d={svgPaths.p33ad5980} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[16.5/21] left-[calc(9.22%-7.34px)] right-[calc(83.98%+6.12px)] top-[calc(50%+37.5px)]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 35">
          <path d={svgPaths.p13536bf0} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[16.5/21] left-[calc(9.22%-7.34px)] right-[calc(83.98%+6.12px)] top-[calc(50%+309.5px)]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 35">
          <path d={svgPaths.p13536bf0} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[45/48.75] left-[calc(6.8%-7.78px)] right-[calc(84.22%+6.16px)] top-[calc(50%+440px)]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37 40">
          <path d={svgPaths.p3798b800} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[22.500091552734375/17.999324798583984] left-[calc(10.44%-7.12px)] right-[calc(81.07%+5.59px)] top-[calc(50%+454px)]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35 28">
          <path d={svgPaths.p275ad800} fill="var(--fill-0, #D9D9D9)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[16.5/20.99979019165039] left-[calc(9.95%-7.21px)] right-[calc(83.25%+5.99px)] top-[calc(50%+176.5px)]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 35">
          <path d={svgPaths.p2c5500} fill="var(--fill-0, black)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[15/19.5] left-[calc(8.01%-7.56px)] right-[calc(85.44%+6.38px)] top-[calc(50%+170.5px)]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 35">
          <path d={svgPaths.p2a9ab280} fill="var(--fill-0, black)" id="Vector" opacity="0.2" />
        </svg>
      </div>
      <ArrowLeft />
      <MaskGroup />
      <div className="absolute h-[1144px] left-[3px] top-[4px] w-[388px]" data-name="Subtract">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 388 1144">
          <path d={svgPaths.p325f6ec0} fill="var(--fill-0, #1D1B20)" id="Subtract" />
        </svg>
      </div>
    </div>
  );
}
