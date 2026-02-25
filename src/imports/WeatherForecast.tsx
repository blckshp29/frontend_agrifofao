import svgPaths from "./svg-16s1y4g41h";
import imgImages1 from "../assets/7ed65ef059cedd8f0db6dcac911ab55e221438c7.png";

function Svg() {
  return (
    <div className="h-[14px] relative shrink-0 w-[10.5px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 14">
        <g id="SVG">
          <path d={svgPaths.p14773500} fill="var(--fill-0, #F3F4F6)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Svg />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#f3f4f6] text-[14px] w-[142px]">
        <p className="leading-[20px] whitespace-pre-wrap">San Francisco Farm</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <Container3 />
      <Container4 />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[36px] justify-center leading-[0] not-italic relative shrink-0 text-[30px] text-white w-[164.42px]">
        <p className="leading-[36px] whitespace-pre-wrap">Heavy Rain</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#e5e7eb] text-[14px] w-[98.55px]">
        <p className="leading-[20px] whitespace-pre-wrap">Feels like 24°C</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="Container">
      <Container2 />
      <Heading />
      <Container5 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[60px] justify-center leading-[0] not-italic relative shrink-0 text-[60px] text-right text-white tracking-[-3px] w-[94.16px]">
        <p className="leading-[60px] whitespace-pre-wrap">22°</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 w-[292px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative w-full">
        <Container1 />
        <Container6 />
      </div>
    </div>
  );
}

function Svg1() {
  return (
    <div className="absolute left-0 size-[48px] top-[-4px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48.0069 48.0069">
        <g id="SVG">
          <path d={svgPaths.p14fcda00} fill="var(--fill-0, #FACC15)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Svg2() {
  return (
    <div className="absolute h-[60px] left-0 top-[16px] w-[75px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 75 60">
        <g id="SVG">
          <path d={svgPaths.p2dc19180} fill="var(--fill-0, #E5E7EB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Svg3() {
  return (
    <div className="relative shrink-0 size-[36px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 36">
        <g id="SVG">
          <path d={svgPaths.p3513c9aa} fill="var(--fill-0, #93C5FD)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute bottom-0 content-stretch flex flex-col items-start left-0 max-w-[390px] w-[390px]" data-name="Container">
      <Svg3 />
    </div>
  );
}

function AnimatedWeatherIconRepresentation() {
  return (
    <div className="relative shrink-0 size-[96px]" data-name="Animated Weather Icon Representation">
      <Svg1 />
      <Svg2 />
      <Container8 />
    </div>
  );
}

function Container7() {
  return (
    <div className="relative shrink-0 w-[292px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-center relative w-full">
        <AnimatedWeatherIconRepresentation />
      </div>
    </div>
  );
}

function Svg4() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="SVG">
          <path d={svgPaths.p3a1bc280} fill="var(--fill-0, #D1D5DB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container10() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[4px] items-center pl-[19.05px] pr-[19.06px] relative w-full">
          <Svg4 />
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[12px] text-center w-[32.55px]">
            <p className="leading-[16px] whitespace-pre-wrap">{` Wind`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[28px] leading-[0] not-italic relative shrink-0 text-center text-white w-full" data-name="Paragraph">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[28px] justify-center left-[calc(50%-14.26px)] text-[18px] top-[13.5px] w-[23.38px]">
        <p className="leading-[28px] whitespace-pre-wrap">{`12 `}</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center left-[calc(50%+11.68px)] text-[12px] top-[15.5px] w-[28.53px]">
        <p className="leading-[16px] whitespace-pre-wrap">km/h</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="relative shrink-0 w-[86.66px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative w-full">
        <Container10 />
        <Paragraph />
      </div>
    </div>
  );
}

function Svg5() {
  return (
    <div className="h-[12px] relative shrink-0 w-[9px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 12">
        <g id="SVG">
          <path d={svgPaths.p370c3c00} fill="var(--fill-0, #D1D5DB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0 w-[84.67px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center pl-[8.84px] pr-[8.86px] relative w-full">
        <Svg5 />
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[12px] text-center w-[53.97px]">
          <p className="leading-[16px] whitespace-pre-wrap">{` Humidity`}</p>
        </div>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[28px] relative shrink-0 w-[84.67px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid leading-[0] not-italic relative size-full text-center text-white">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[28px] justify-center left-[calc(50%-5.89px)] text-[18px] top-[13.5px] w-[26.44px]">
          <p className="leading-[28px] whitespace-pre-wrap">{`87 `}</p>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center left-[calc(50%+13.22px)] text-[12px] top-[15.5px] w-[11.8px]">
          <p className="leading-[16px] whitespace-pre-wrap">%</p>
        </div>
      </div>
    </div>
  );
}

function Border() {
  return (
    <div className="relative shrink-0 w-[86.67px]" data-name="Border">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-l border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start px-px relative w-full">
        <Container11 />
        <Paragraph1 />
      </div>
    </div>
  );
}

function Svg6() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="SVG">
          <path d={svgPaths.p13dc62c0} fill="var(--fill-0, #D1D5DB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[4px] items-center pl-[15.59px] pr-[15.6px] relative w-full">
          <Svg6 />
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[12px] text-center w-[39.47px]">
            <p className="leading-[16px] whitespace-pre-wrap">{` Precip`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[28px] leading-[0] not-italic relative shrink-0 text-center text-white w-full" data-name="Paragraph">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[28px] justify-center left-[calc(50%-10.53px)] text-[18px] top-[13.5px] w-[32.64px]">
        <p className="leading-[28px] whitespace-pre-wrap">{`8.2 `}</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center left-[calc(50%+16.3px)] text-[12px] top-[15.5px] w-[21.03px]">
        <p className="leading-[16px] whitespace-pre-wrap">mm</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0 w-[86.66px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative w-full">
        <Container13 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function WeatherDetailsGrid() {
  return (
    <div className="relative shrink-0 w-[292px]" data-name="Weather Details Grid">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-start justify-center pt-[25px] relative w-full">
        <Container9 />
        <Border />
        <Container12 />
      </div>
    </div>
  );
}

function CurrentWeatherSection() {
  return (
    <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.1)] left-[39px] rounded-[24px] top-[148px] w-[342px]" data-name="Current Weather Section">
      <div className="content-stretch flex flex-col gap-[32px] items-start overflow-clip pb-[23px] pt-[25px] px-[25px] relative rounded-[inherit] w-full">
        <div className="absolute bg-[rgba(250,204,21,0.3)] blur-[32px] h-[128px] left-px max-w-[390px] rounded-[9999px] top-[-39px] w-[390px]" data-name="Decorative glow" />
        <Container />
        <Container7 />
        <WeatherDetailsGrid />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function ArrowLeft() {
  return (
    <div className="absolute h-[38px] left-[12px] top-[49px] w-[48px]" data-name="Arrow left">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 38">
        <g id="Arrow left">
          <path d={svgPaths.p1b6a1580} id="Icon" stroke="var(--stroke-0, #F3F3F3)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function Svg7() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SVG">
          <path d={svgPaths.p34d75240} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Overlay() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] relative rounded-[9999px] shrink-0" data-name="Overlay">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[12px] relative">
        <Svg7 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[121.44px]">
        <p className="leading-[20px] whitespace-pre-wrap">Farming Advisory</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[59px] justify-center leading-[0] not-italic relative shrink-0 text-[#ecfdf5] text-[12px] w-[224.95px] whitespace-pre-wrap">
        <p className="leading-[19.5px] mb-0">Heavy rainfall expected. Pause fertilizer</p>
        <p className="mb-0">
          <span className="leading-[19.5px]">{`application on `}</span>
          <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] not-italic text-white">Rice Field A</span>
          <span className="leading-[19.5px]">{` to prevent`}</span>
        </p>
        <p className="leading-[19.5px]">runoff.</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative">
        <Heading1 />
        <Container15 />
      </div>
    </div>
  );
}

function FarmingInsightCardContextual() {
  return (
    <div className="absolute bg-gradient-to-r from-[#059669] left-[39px] right-[31px] rounded-[16px] to-[#0d9488] top-[547px]" data-name="Farming Insight Card (Contextual">
      <div className="content-stretch flex gap-[16px] items-start overflow-clip p-[17px] relative rounded-[inherit] w-full">
        <Overlay />
        <Container14 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(52,211,153,0.3)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white w-[58.3px]">
        <p className="leading-[28px] whitespace-pre-wrap">Hourly</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6ee7b7] text-[14px] w-[44.23px]">
        <p className="leading-[20px] whitespace-pre-wrap">See all</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pr-[24px] relative w-full">
          <Heading2 />
          <Container17 />
        </div>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white w-[26.08px]">
          <p className="leading-[16px] whitespace-pre-wrap">Now</p>
        </div>
      </div>
    </div>
  );
}

function Svg8() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SVG">
          <path d={svgPaths.p330945c0} fill="var(--fill-0, #93C5FD)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Margin() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-[12px] relative">
        <Svg8 />
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white w-[27.52px]">
          <p className="leading-[24px] whitespace-pre-wrap">22°</p>
        </div>
      </div>
    </div>
  );
}

function ActiveItem() {
  return (
    <div className="absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.2)] bottom-[16px] content-stretch flex flex-col items-center left-0 max-w-[366px] min-w-[70px] pl-[21.23px] pr-[21.25px] py-[13px] rounded-[16px] top-0" data-name="Active Item">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.3)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Container19 />
      <Margin />
      <Container20 />
    </div>
  );
}

function Container21() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[12px] w-[34.95px]">
          <p className="leading-[16px] whitespace-pre-wrap">10 AM</p>
        </div>
      </div>
    </div>
  );
}

function Svg9() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SVG">
          <path d={svgPaths.p2fc0db70} fill="var(--fill-0, #D1D5DB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Margin1() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-[12px] relative">
        <Svg9 />
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white w-[27.66px]">
          <p className="leading-[24px] whitespace-pre-wrap">23°</p>
        </div>
      </div>
    </div>
  );
}

function Items() {
  return (
    <div className="absolute backdrop-blur-[2px] bg-[rgba(0,0,0,0.2)] bottom-[16px] content-stretch flex flex-col items-center left-[82px] max-w-[366px] min-w-[70px] pl-[17.52px] pr-[17.53px] py-[13px] rounded-[16px] top-0" data-name="Items">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Container21 />
      <Margin1 />
      <Container22 />
    </div>
  );
}

function Container23() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[12px] w-[32.27px]">
          <p className="leading-[16px] whitespace-pre-wrap">11 AM</p>
        </div>
      </div>
    </div>
  );
}

function Svg10() {
  return (
    <div className="h-[20px] relative shrink-0 w-[25px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 20">
        <g id="SVG">
          <path d={svgPaths.p3eb3a100} fill="var(--fill-0, #D1D5DB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Margin2() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-[12px] relative">
        <Svg10 />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white w-[27.44px]">
          <p className="leading-[24px] whitespace-pre-wrap">24°</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorderOverlayBlur() {
  return (
    <div className="absolute backdrop-blur-[2px] bg-[rgba(0,0,0,0.2)] bottom-[16px] content-stretch flex flex-col items-center left-[164px] max-w-[366px] min-w-[70px] pl-[18.86px] pr-[18.87px] py-[13px] rounded-[16px] top-0" data-name="Overlay+Border+OverlayBlur">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Container23 />
      <Margin2 />
      <Container24 />
    </div>
  );
}

function Container25() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[12px] w-[34.08px]">
          <p className="leading-[16px] whitespace-pre-wrap">12 PM</p>
        </div>
      </div>
    </div>
  );
}

function Svg11() {
  return (
    <div className="h-[20px] relative shrink-0 w-[25px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.0003 20.0003">
        <g id="SVG">
          <path d={svgPaths.p21ae1b00} fill="var(--fill-0, #FDE047)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Margin3() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-[12px] relative">
        <Svg11 />
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white w-[27.83px]">
          <p className="leading-[24px] whitespace-pre-wrap">26°</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorderOverlayBlur1() {
  return (
    <div className="absolute backdrop-blur-[2px] bg-[rgba(0,0,0,0.2)] bottom-[16px] content-stretch flex flex-col items-center left-[246px] max-w-[366px] min-w-[70px] pl-[17.95px] pr-[17.97px] py-[13px] rounded-[16px] top-0" data-name="Overlay+Border+OverlayBlur">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Container25 />
      <Margin3 />
      <Container26 />
    </div>
  );
}

function Container27() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[12px] w-[26.77px]">
          <p className="leading-[16px] whitespace-pre-wrap">1 PM</p>
        </div>
      </div>
    </div>
  );
}

function Svg12() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.0029 20.0029">
        <g id="SVG">
          <path d={svgPaths.p2a190e00} fill="var(--fill-0, #FACC15)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Margin4() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-[12px] relative">
        <Svg12 />
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white w-[27.75px]">
          <p className="leading-[24px] whitespace-pre-wrap">28°</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorderOverlayBlur2() {
  return (
    <div className="absolute backdrop-blur-[2px] bg-[rgba(0,0,0,0.2)] bottom-[16px] content-stretch flex flex-col items-center left-[328px] max-w-[366px] min-w-[70px] pl-[21.13px] pr-[21.12px] py-[13px] rounded-[16px] top-0" data-name="Overlay+Border+OverlayBlur">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Container27 />
      <Margin4 />
      <Container28 />
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[126px] overflow-clip relative shrink-0 w-full" data-name="Container">
      <ActiveItem />
      <Items />
      <OverlayBorderOverlayBlur />
      <OverlayBorderOverlayBlur1 />
      <OverlayBorderOverlayBlur2 />
    </div>
  );
}

function HourlyForecast() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[13px] pl-[24px] right-[9px] top-[683px]" data-name="Hourly Forecast">
      <Container16 />
      <Container18 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white w-[103.79px]">
        <p className="leading-[28px] whitespace-pre-wrap">Next 7 Days</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="relative shrink-0 w-[64px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[16px] w-[47.39px]">
          <p className="leading-[24px] whitespace-pre-wrap">Today</p>
        </div>
      </div>
    </div>
  );
}

function Svg13() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SVG">
          <path d={svgPaths.p558a180} fill="var(--fill-0, #3B82F6)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Svg13 />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[12px] w-[31.5px]">
        <p className="leading-[16px] whitespace-pre-wrap">Rainy</p>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="max-w-[326px] relative shrink-0 w-[96px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center max-w-[inherit] relative w-full">
        <Container31 />
        <Container32 />
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[14px] w-[24.08px]">
        <p className="leading-[20px] whitespace-pre-wrap">22°</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] w-[20.77px]">
        <p className="leading-[20px] whitespace-pre-wrap">19°</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="max-w-[326px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.99px] items-center max-w-[inherit] relative">
        <Container34 />
        <Container35 />
      </div>
    </div>
  );
}

function DayRow() {
  return (
    <div className="relative shrink-0 w-full" data-name="Day Row">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[17px] pt-[16px] px-[16px] relative w-full">
          <Container29 />
          <Container30 />
          <Container33 />
        </div>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="relative shrink-0 w-[64px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[16px] w-[34.97px]">
          <p className="leading-[24px] whitespace-pre-wrap">Wed</p>
        </div>
      </div>
    </div>
  );
}

function Svg14() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SVG">
          <path d={svgPaths.p53c8720} fill="var(--fill-0, #60A5FA)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Svg14 />
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[12px] w-[49.94px]">
        <p className="leading-[16px] whitespace-pre-wrap">Showers</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="max-w-[326px] relative shrink-0 w-[96px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center max-w-[inherit] relative w-full">
        <Container38 />
        <Container39 />
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[14px] w-[24.02px]">
        <p className="leading-[20px] whitespace-pre-wrap">24°</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] w-[23.75px]">
        <p className="leading-[20px] whitespace-pre-wrap">20°</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="max-w-[326px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.99px] items-center max-w-[inherit] relative">
        <Container41 />
        <Container42 />
      </div>
    </div>
  );
}

function DayRow1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Day Row">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[17px] pl-[16px] pr-[16.01px] pt-[16px] relative w-full">
          <Container36 />
          <Container37 />
          <Container40 />
        </div>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="relative shrink-0 w-[64px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[16px] w-[30.16px]">
          <p className="leading-[24px] whitespace-pre-wrap">Thu</p>
        </div>
      </div>
    </div>
  );
}

function Svg15() {
  return (
    <div className="h-[16px] relative shrink-0 w-[20px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.0003 16.0003">
        <g id="SVG">
          <path d={svgPaths.p3ca0c480} fill="var(--fill-0, #EAB308)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Svg15 />
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[12px] w-[40.7px]">
        <p className="leading-[16px] whitespace-pre-wrap">Cloudy</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="max-w-[326px] relative shrink-0 w-[96px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center max-w-[inherit] relative w-full">
        <Container45 />
        <Container46 />
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[14px] w-[23.41px]">
        <p className="leading-[20px] whitespace-pre-wrap">27°</p>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] w-[23.47px]">
        <p className="leading-[20px] whitespace-pre-wrap">22°</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="max-w-[326px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.99px] items-center max-w-[inherit] relative">
        <Container48 />
        <Container49 />
      </div>
    </div>
  );
}

function DayRow2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Day Row">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[17px] pl-[16px] pr-[15.99px] pt-[16px] relative w-full">
          <Container43 />
          <Container44 />
          <Container47 />
        </div>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="relative shrink-0 w-[64px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[16px] w-[19.69px]">
          <p className="leading-[24px] whitespace-pre-wrap">Fri</p>
        </div>
      </div>
    </div>
  );
}

function Svg16() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.0023 16.0023">
        <g id="SVG">
          <path d={svgPaths.p15c6e000} fill="var(--fill-0, #EAB308)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Svg16 />
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[12px] w-[36.13px]">
        <p className="leading-[16px] whitespace-pre-wrap">Sunny</p>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="max-w-[326px] relative shrink-0 w-[96px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center max-w-[inherit] relative w-full">
        <Container52 />
        <Container53 />
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[14px] w-[24.34px]">
        <p className="leading-[20px] whitespace-pre-wrap">29°</p>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] w-[23.36px]">
        <p className="leading-[20px] whitespace-pre-wrap">23°</p>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="max-w-[326px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12.01px] items-center max-w-[inherit] relative">
        <Container55 />
        <Container56 />
      </div>
    </div>
  );
}

function DayRow3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Day Row">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[17px] pl-[16px] pr-[16.02px] pt-[16px] relative w-full">
          <Container50 />
          <Container51 />
          <Container54 />
        </div>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[64px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[16px] w-[25.25px]">
        <p className="leading-[24px] whitespace-pre-wrap">Sat</p>
      </div>
    </div>
  );
}

function Svg17() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.0023 16.0023">
        <g id="SVG">
          <path d={svgPaths.p15c6e000} fill="var(--fill-0, #EAB308)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Svg17 />
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[12px] w-[36.13px]">
        <p className="leading-[16px] whitespace-pre-wrap">Sunny</p>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="content-stretch flex gap-[8px] items-center max-w-[326px] relative shrink-0 w-[96px]" data-name="Container">
      <Container59 />
      <Container60 />
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f2937] text-[14px] w-[24.92px]">
        <p className="leading-[20px] whitespace-pre-wrap">30°</p>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] w-[23.47px]">
        <p className="leading-[20px] whitespace-pre-wrap">24°</p>
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="content-stretch flex gap-[12.01px] items-center max-w-[326px] relative shrink-0" data-name="Container">
      <Container62 />
      <Container63 />
    </div>
  );
}

function DayRow4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Day Row">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[16px] pr-[16.02px] py-[16px] relative w-full">
          <Container57 />
          <Container58 />
          <Container61 />
        </div>
      </div>
    </div>
  );
}

function OverlayShadowOverlayBlur() {
  return (
    <div className="backdrop-blur-[12px] bg-[rgba(255,255,255,0.9)] relative rounded-[24px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] shrink-0 w-full" data-name="Overlay+Shadow+OverlayBlur">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[8px] relative w-full">
          <DayRow />
          <DayRow1 />
          <DayRow2 />
          <DayRow3 />
          <DayRow4 />
        </div>
      </div>
    </div>
  );
}

function Component7DayForecastList() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[13px] pb-[96px] px-[24px] right-[9px] top-[856px]" data-name="7-Day Forecast List">
      <Heading3 />
      <OverlayShadowOverlayBlur />
    </div>
  );
}

export default function WeatherForecast() {
  return (
    <div className="bg-[#7ad05a] relative size-full" data-name="weather forecast">
      <div className="relative size-full">
        <div className="absolute h-[1290px] left-0 opacity-70 top-[-6px] w-[415px]" data-name="images 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImages1} />
        </div>
        <div className="absolute h-[1261px] left-[12px] top-[13px] w-[388px]" data-name="Subtract">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 388 1261">
            <path d={svgPaths.p4dc2700} fill="var(--fill-0, #1D1B20)" id="Subtract" />
          </svg>
        </div>
        <CurrentWeatherSection />
        <ArrowLeft />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[28px] justify-center leading-[0] left-[96px] not-italic text-[25px] text-white top-[70px] tracking-[0.45px] w-[247px]">
          <p className="leading-[28px] whitespace-pre-wrap">Weather Forecast</p>
        </div>
        <FarmingInsightCardContextual />
        <HourlyForecast />
        <Component7DayForecastList />
      </div>
      <div aria-hidden="true" className="absolute border-9 border-black border-solid inset-[-9px] pointer-events-none" />
    </div>
  );
}
