type BadgeProps = {
  title: string;
  imgSource: string;
};

export function Badge({ title, imgSource }: BadgeProps) {
  return (
    <div className="border-ink bg-[#FAFAFA] text-base border-3 inline-block p-0.75 md:p-1.5 md:pr-2 hover:rotate-2">
      <div className="flex items-center md:gap-2">
        <img src={imgSource} alt={title} className="w-11" />
        <p className=" sr-only md:not-sr-only">{title}</p>
      </div>
    </div>
  );
}
