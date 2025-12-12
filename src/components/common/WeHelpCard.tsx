type WeHelpCardProps = {
  heading?: string;
  subHeading?: string;
  img?:string;
  maxwidth?:string;
};

const WeHelpCard: React.FC<WeHelpCardProps> = ({ heading, subHeading,img ,maxwidth }) => {
  const cardBaseClasses =
    "group relative bg-[#141226] max-w-[500px] md:max-w-[800px] mx-auto md:mx-0 backdrop-blur-sm rounded-2xl border border-[#211E3E] transition-all duration-500 flex flex-col justify-between hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 overflow-hidden";
  return (
    <article className={`${cardBaseClasses} lg:col-span-2 lg:h-[395px]`}>
      <div className="bg-[url('/images/new-home/how-we-help-card.webp')] bg-cover pt-5 flex justify-center items-center">
        <img
          src={img}
          alt="UI/UX"
          className={`   ${maxwidth} object-contain`}
        />
      </div>

      <div className="relative z-10 w-full py-[29px] px-[23px]">
        <h3 className="text-xl font-quickSand font-semibold text-white mb-1.5">
          {heading}
        </h3>
        <p className="paragraph-text text-palladium! leading-[160%]">
          {subHeading}
        
        </p>
      </div>
    </article>
  );
};

export default WeHelpCard;
