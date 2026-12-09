export default function HorSpacer({ tw }: { tw?: string }) {
  return (
    <div className="w-full h-fit flex flex-col items-center">
      <div className={`${tw} flex flex-col justify-center`}>
        <svg className={`h-1 w-full`}>
          <rect
            x="0"
            y="0"
            width="100%"
            height="1"
            stroke="#ffffffff"
            strokeWidth="1"
          />
        </svg>
      </div>
    </div>
  );
}
